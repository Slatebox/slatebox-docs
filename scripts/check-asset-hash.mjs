// Every page loads its stylesheets, scripts, fonts and images by content-hashed name, each such file exists with the
// hash of what it holds, and _headers caches exactly those files for a year (scripts/asset-hash.mjs). Run after
// `npm run build`.
import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp, mkdir, readFile, readdir, rm, stat, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {HASHABLE, HASHED, IMMUTABLE, hashAssets, hashOf} from './asset-hash.mjs'

const out = 'dist'
async function walk(dir) {
  const entries = await readdir(dir, {withFileTypes: true})
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)))).flat()
}
const exists = file => stat(file).then(() => true, () => false)
const pages = (await walk(out)).filter(f => f.endsWith('.html'))
// Every src/href a page gives that is on this site (root-relative, or relative to the page) and names an asset file.
function assetRefs(doc, page) {
  const from = '/' + path.relative(out, page).split(path.sep).join('/')
  return [...doc.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m => m[1].replace(/[?#].*$/, ''))
    .filter(ref => !/^(?:[a-z]+:|\/\/|#|$)/i.test(ref))
    .map(ref => ref.startsWith('/') ? ref : path.posix.join(path.posix.dirname(from), ref))
    .filter(ref => HASHABLE.test(ref))
}
const rules = new Map()
{
  let current
  for (const line of (await readFile(path.join(out, '_headers'), 'utf8')).split('\n')) {
    if (/^\S/.test(line)) rules.set(current = line.trim(), [])
    else if (line.trim() && current) rules.get(current).push(line.trim())
  }
}
const referenced = new Set()

test('every page loads only hashed assets, and each one exists with the hash of its content', async () => {
  assert.ok(pages.length > 80, 'the build wrote the pages')
  for (const page of pages) {
    const doc = await readFile(page, 'utf8')
    for (const ref of assetRefs(doc, page)) {
      assert.match(ref, HASHED, page + ' loads ' + ref + ' by an unhashed name')
      const file = path.join(out, ref)
      assert.ok(await exists(file), page + ' loads ' + ref + ', which the build did not write')
      assert.equal(ref.match(/\.([0-9a-f]{10})\.[a-z0-9]+$/i)[1], hashOf(await readFile(file)), ref + ' holds content of a different hash')
      referenced.add(ref)
    }
  }
})

test('every documentation page loads the hashed docs stylesheet, script and logo', async () => {
  const laidOut = []
  for (const page of pages) {
    const doc = await readFile(page, 'utf8')
    if (!doc.includes('<header class="mast">')) continue
    laidOut.push(page)
    assert.match(doc, /<link rel="stylesheet" href="\/assets\/docs\.[0-9a-f]{10}\.css">/, page)
    assert.match(doc, /<script defer src="\/assets\/docs\.[0-9a-f]{10}\.js"><\/script>/, page)
    assert.match(doc, /<link rel="icon" href="\/assets\/slatebox\.[0-9a-f]{10}\.svg">/, page)
    assert.doesNotMatch(doc, /"\/assets\/(?:docs\.(?:css|js)|slatebox\.svg|outage-preview\.mjs|museum-loans\.mjs|canvas\.mjs)"/, page)
  }
  assert.ok(laidOut.length > 80, 'the documentation layout is on the pages')
})

test('what a hashed file loads is hashed too and exists', async () => {
  const seen = new Set(), queue = [...referenced]
  assert.ok(queue.some(r => /\/docs\.[0-9a-f]{10}\.css$/.test(r)))
  while (queue.length) {
    const ref = queue.shift()
    if (seen.has(ref) || !/\.(?:css|m?js)$/.test(ref)) continue
    seen.add(ref)
    const text = await readFile(path.join(out, ref), 'utf8')
    const specs = /\.css$/.test(ref)
      ? [...text.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map(m => m[1])
      : [...text.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["']([^"']+)["']/g)].map(m => m[1])
    for (const spec of specs) {
      if (/^(?:[a-z]+:|\/\/|#)/i.test(spec) || !HASHABLE.test(spec)) continue
      const target = spec.startsWith('/') ? spec : path.posix.join(path.posix.dirname(ref), spec)
      assert.match(target, HASHED, ref + ' loads ' + spec + ' by an unhashed name')
      assert.ok(await exists(path.join(out, target)), ref + ' loads ' + target + ', which the build did not write')
      referenced.add(target); queue.push(target)
    }
  }
  assert.ok([...referenced].some(r => /ArchivoNarrow-Bold\.[0-9a-f]{10}\.ttf$/.test(r)), 'the font in docs.css is hashed')
  assert.ok([...referenced].some(r => /workshop-model\.[0-9a-f]{10}\.mjs$/.test(r)), 'the model museum-loans.mjs imports is hashed')
})

test('_headers caches every hashed asset for a year and nothing else', () => {
  for (const ref of referenced) assert.deepEqual(rules.get(ref), ['Cache-Control: ' + IMMUTABLE], ref + ' has no immutable rule')
  for (const [rule, headers] of rules) {
    if (!headers.some(h => /^cache-control:/i.test(h))) continue
    assert.match(rule, /^\/assets\/[^*]+$/, rule + ': only single asset files set Cache-Control (pages keep the short default)')
    assert.match(rule, HASHED, rule + ' is cached long under a name that can change content')
    assert.ok(referenced.has(rule), rule + ' is cached but no page loads it')
  }
})

test('the publish step keeps earlier hashed assets, so an open page still loads its own', async () => {
  const workflow = await readFile('.github/workflows/build-for-retype.yml', 'utf8')
  assert.match(workflow, /rsync -a --delete --exclude=\.git --filter="P \/assets\/\*\*\.\$H\.\*" dist\//)
  assert.match(workflow, /H='(?:\[0-9a-f\]){10}'/)
})

test('a change in a file a stylesheet loads changes the stylesheet name', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'docs-asset-hash-'))
  try {
    const build = async font => {
      await rm(path.join(dir, 'site'), {recursive: true, force: true})
      await mkdir(path.join(dir, 'site', 'assets', 'vendor'), {recursive: true})
      await writeFile(path.join(dir, 'site', 'assets', 'f.ttf'), font)
      await writeFile(path.join(dir, 'site', 'assets', 'a.css'), '@font-face{src:url(/assets/f.ttf)}')
      await writeFile(path.join(dir, 'site', 'assets', 'vendor', 'm.mjs'), 'export const m = 1')
      await writeFile(path.join(dir, 'site', 'assets', 'a.mjs'), "import {m} from './vendor/m.mjs'\nexport default m")
      await writeFile(path.join(dir, 'site', 'index.html'), '<link rel="stylesheet" href="/assets/a.css"><script type="module" src="/assets/a.mjs"></script><a href="/assets/page.html">x</a>')
      const names = await hashAssets(path.join(dir, 'site'))
      return {names, page: await readFile(path.join(dir, 'site', 'index.html'), 'utf8')}
    }
    const one = await build('font one'), two = await build('font two')
    assert.equal(one.names.length, 4)
    const css = r => r.page.match(/\/assets\/a\.[0-9a-f]{10}\.css/)[0]
    const js = r => r.page.match(/\/assets\/a\.[0-9a-f]{10}\.mjs/)[0]
    assert.notEqual(css(one), css(two))
    assert.equal(js(one), js(two))
    assert.ok(one.page.includes('href="/assets/page.html"'), 'linked documents keep their names')
    const module = await readFile(path.join(dir, 'site', js(two)), 'utf8')
    assert.match(module, /from '\/assets\/vendor\/m\.[0-9a-f]{10}\.mjs'/)
  } finally {
    await rm(dir, {recursive: true, force: true})
  }
})

// Posture audit 2026-12-13 (speed P2-5): the home page and the canvas examples blocked render on
// https://slatebox.com/assets/engine/slateboxjs.css, served with max-age=0. No page may block on a stylesheet from
// another origin; the engine stylesheet is a copy in assets/vendor/ (npm run engine-css:sync), hashed like the rest.
test('no page blocks render on a stylesheet from another origin, and the engine stylesheet is a hashed copy', async () => {
  let engine = 0
  for (const page of pages) {
    if (page.startsWith(path.join(out, 'assets') + path.sep)) continue // downloadable examples run on their own, from any folder
    const doc = await readFile(page, 'utf8')
    const head = doc.split('</head>')[0]
    for (const [tag] of head.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)) {
      const href = tag.match(/\bhref="([^"]+)"/)?.[1] ?? ''
      assert.ok(!/^(?:[a-z]+:)?\/\//i.test(href), page + ' blocks render on ' + href + ', a stylesheet from another origin')
      if (/\/assets\/vendor\/slateboxjs\./.test(href)) { engine++; assert.match(href, HASHED, page + ' loads the engine stylesheet by an unhashed name') }
    }
  }
  assert.ok(engine >= 2, 'the home page and the canvas examples load the engine stylesheet copy (found ' + engine + ')')
})

test('the engine stylesheet copy is what slatebox.com serves', async t => {
  const {check} = await import('./sync-engine-css.mjs')
  const result = await check().catch(e => ({error: e.message}))
  if (result.error) {
    assert.notEqual(process.env.REQUIRE_NET, '1', 'REQUIRE_NET=1 and slatebox.com could not be read: ' + result.error)
    return t.skip('slatebox.com could not be read (' + result.error + '): the copy was not compared')
  }
  assert.ok(result.same, 'assets/vendor/slateboxjs.css differs from ' + result.url + ': run npm run engine-css:sync')
})
