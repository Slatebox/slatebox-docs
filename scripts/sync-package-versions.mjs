#!/usr/bin/env node
// Keeps the guides' install line equal to the released packages, so the docs cannot name an old release again
// (they said slatebox-mcp@0.19.0 and slatebox@0.5.1 long after 0.22.1 and 0.7.0 were on npm).
//   npm run versions:check   (node scripts/sync-package-versions.mjs --check) exit 1 and list what differs
//   npm run versions:sync    (node scripts/sync-package-versions.mjs --write) write the released versions to
//                            scripts/package-versions.json and to every guide that installs the packages
// The source is npm: slatebox@latest, and the exact slatebox-mcp it pins (installing both must give one copy of
// slatebox-mcp). The image version in examples (the install count's `version`) is the newest release tag of
// ghcr.io/slatebox/slatebox, read anonymously (GHCR_REGISTRY overrides https://ghcr.io), and the example
// `installerVersion` is slatebox@latest. When an app checkout is beside the docs (APP_DIR, as in scripts/app-figures.mjs), its
// packages/slatebox and packages/slatebox-mcp versions are reported too, so an unreleased bump is visible; the
// guides only ever name what npm serves. NPM_REGISTRY overrides https://registry.npmjs.org.
// After --write, run npm test: the checks install exactly these versions and hold the guides to what they serve.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs'
import {join, relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import {beside} from './app-figures.mjs'

export const VERSIONS_FILE = fileURLToPath(new URL('./package-versions.json', import.meta.url))
const root = fileURLToPath(new URL('..', import.meta.url))
const GUIDE_DIRS = ['Using-Slatebox', 'Examples', 'Developers', 'Installation']
const SEMVER = '\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.]+)?'
const PINS = {
  'slatebox-mcp': new RegExp('\\bslatebox-mcp@(' + SEMVER + ')', 'g'),
  slatebox: new RegExp('\\bslatebox@(' + SEMVER + ')', 'g'),
}
// Example values that name a release: [which version, pattern with the version as group 2 between groups 1 and 3].
const EXAMPLES = [
  ['image', /(\| `version` \| `)(\d+\.\d+\.\d+)(` \|)/g],
  ['image', /("version":")(\d+\.\d+\.\d+)(")/g],
  ['slatebox', /(\| `installerVersion` \| `)(\d+\.\d+\.\d+)(` \|)/g],
]

const walk = dir => readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])
/** Every Markdown file the site publishes that could name a package version. */
export const guideFiles = () => [join(root, 'readme.md'), ...GUIDE_DIRS.flatMap(d => walk(join(root, d)))].filter(f => f.endsWith('.md'))

/** source with every pinned install of the two packages moved to versions. */
export const rewrite = (source, versions) => EXAMPLES.reduce(
  (text, [name, pattern]) => versions[name] ? text.replace(pattern, (m, a, v, b) => a + versions[name] + b) : text,
  Object.entries(PINS).reduce((text, [name, pattern]) => text.replace(pattern, () => name + '@' + versions[name]), source))

/** Each pinned install in source that differs from versions, as "name@found". */
export const stalePins = (source, versions) => [
  ...Object.entries(PINS)
    .flatMap(([name, pattern]) => [...source.matchAll(pattern)].filter(m => m[1] !== versions[name]).map(m => name + '@' + m[1])),
  ...EXAMPLES.filter(([name]) => versions[name])
    .flatMap(([name, pattern]) => [...source.matchAll(pattern)].filter(m => m[2] !== versions[name]).map(m => 'example ' + name + ' ' + m[2])),
]

export const versionsJson = versions => JSON.stringify({'slatebox-mcp': versions['slatebox-mcp'], slatebox: versions.slatebox, image: versions.image}, null, 2) + '\n'

const semverOrder = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }
/** Each version in have that is older than the one released (as "name have (npm serves want)"); ahead or equal is not. */
export const trailing = (have, released) => ['slatebox-mcp', 'slatebox', 'image']
  .filter(name => released[name] && (!have[name] || semverOrder(String(have[name]).split('-')[0], String(released[name]).split('-')[0]) < 0))
  .map(name => name + ' ' + have[name] + ' (' + (name === 'image' ? 'ghcr' : 'npm') + ' serves ' + released[name] + ')')

/** The newest x.y.z tag among tags (other tags, such as latest or 2.26, are ignored). */
export const newestRelease = tags => tags.filter(t => /^\d+\.\d+\.\d+$/.test(t)).sort(semverOrder).at(-1)

/** The newest release tag of ghcr.io/slatebox/slatebox, read without signing in. */
export async function imageVersion(registry = process.env.GHCR_REGISTRY || 'https://ghcr.io') {
  const base = registry.replace(/\/$/, '')
  const token = await fetch(base + '/token?scope=repository:slatebox/slatebox:pull').then(r => r.ok ? r.json() : Promise.reject(new Error('ghcr token answered ' + r.status)))
  const res = await fetch(base + '/v2/slatebox/slatebox/tags/list?n=10000', {headers: {authorization: 'Bearer ' + token.token}})
  if (!res.ok) throw new Error('ghcr answered ' + res.status + ' for the image tags')
  const tag = newestRelease((await res.json()).tags ?? [])
  if (!tag) throw new Error('ghcr.io/slatebox/slatebox has no x.y.z release tag')
  return tag
}

/** The released pair from npm: slatebox@latest and the slatebox-mcp it pins. */
export async function releasedVersions(registry = process.env.NPM_REGISTRY || 'https://registry.npmjs.org') {
  const latest = async name => {
    const res = await fetch(registry.replace(/\/$/, '') + '/' + name + '/latest', {headers: {accept: 'application/json'}})
    if (!res.ok) throw new Error('npm answered ' + res.status + ' for ' + name)
    return res.json()
  }
  const [cli, mcp, image] = await Promise.all([latest('slatebox'), latest('slatebox-mcp'), imageVersion()])
  const pinned = cli.dependencies?.['slatebox-mcp']
  if (!pinned || !new RegExp('^' + SEMVER + '$').test(pinned)) throw new Error('slatebox@' + cli.version + ' does not pin one exact slatebox-mcp (found ' + JSON.stringify(pinned) + ')')
  return {versions: {'slatebox-mcp': pinned, slatebox: cli.version, image}, mcpLatest: mcp.version}
}

/** The versions in an app checkout beside the docs, or null when there is none. */
export function appVersions() {
  const app = beside(process.env.APP_DIR, ['../app', '../app.slatebox.com'], 'packages/slatebox-mcp/package.json')
  if (!app) return null
  const read = name => JSON.parse(readFileSync(join(app, 'packages', name, 'package.json'), 'utf8')).version
  try { return {app, versions: {'slatebox-mcp': read('slatebox-mcp'), slatebox: read('slatebox')}} } catch { return null }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const write = process.argv.includes('--write')
  let released
  try { released = await releasedVersions() } catch (e) { console.error('cannot read the released versions from npm: ' + e.message); process.exit(2) }
  const want = released.versions
  if (released.mcpLatest !== want['slatebox-mcp']) console.log('note: slatebox-mcp@' + released.mcpLatest + ' is on npm, but slatebox@' + want.slatebox + ' pins slatebox-mcp@' + want['slatebox-mcp'] + ': the guides follow the pin')
  const local = appVersions()
  if (local) for (const name of Object.keys(PINS)) if (local.versions[name] !== want[name]) console.log('note: the app at ' + local.app + ' has ' + name + ' ' + local.versions[name] + ', npm serves ' + want[name] + ' (the guides name only what npm serves)')

  const diff = []
  const have = JSON.parse(readFileSync(VERSIONS_FILE, 'utf8'))
  for (const name of [...Object.keys(PINS), 'image']) if (have[name] !== want[name]) diff.push('scripts/package-versions.json: ' + name + ' ' + have[name] + ' -> ' + want[name])
  const pages = []
  for (const file of guideFiles()) {
    const source = readFileSync(file, 'utf8')
    const stale = stalePins(source, want)
    if (stale.length) { pages.push([file, source]); diff.push(relative(root, file) + ': ' + stale.join(', ')) }
  }

  const named = 'slatebox-mcp@' + want['slatebox-mcp'] + ' and slatebox@' + want.slatebox + ' (image ' + want.image + ')'
  if (!diff.length) console.log('the guides install ' + named + ', as npm serves')
  else if (write) {
    writeFileSync(VERSIONS_FILE, versionsJson(want))
    for (const [file, source] of pages) writeFileSync(file, rewrite(source, want))
    console.log('moved the guides to ' + named + ':\n  ' + diff.join('\n  ') + '\nnow run npm test')
  } else { console.error('the guides are behind npm (' + named + '): npm run versions:sync\n  ' + diff.join('\n  ')); process.exit(1) }
}
