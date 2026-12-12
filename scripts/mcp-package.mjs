// The MCP server and the `slatebox` command the guides tell people to install, from npm. Both
// packages are published from Slatebox/slatebox by GitHub Actions with npm provenance; there is no
// separate download on this site. The guides pin these versions, and the checks install exactly
// them (npm verifies each archive against the registry's integrity hash), so a guide can never
// name a release that is not on npm, and never describes a surface the release does not serve.
//
// The versions live in scripts/package-versions.json, written by scripts/sync-package-versions.mjs
// from npm (npm run versions:sync), which also rewrites every guide's install line. npm test runs
// versions:check, so a guide can never fall behind a release again. Never edit a version by hand.
import {execFile} from 'node:child_process'
import {mkdtemp, rm} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {readFileSync} from 'node:fs'

export const VERSIONS_FILE = new URL('./package-versions.json', import.meta.url)
const versions = JSON.parse(readFileSync(VERSIONS_FILE, 'utf8'))
export const MCP_VERSION = versions['slatebox-mcp']
export const CLI_VERSION = versions.slatebox
// The one install line every guide uses.
export const INSTALL = `npm install slatebox-mcp@${MCP_VERSION} slatebox@${CLI_VERSION}`

/** Installs the pinned packages into a new project folder; returns its path and a cleanup. */
export async function installPackages(prefix = 'slatebox-mcp-docs-') {
  const project = await mkdtemp(path.join(tmpdir(), prefix))
  await new Promise((resolve, reject) => execFile('npm', ['init', '-y'], {cwd: project}, e => e ? reject(e) : resolve()))
  await new Promise((resolve, reject) => execFile('npm',
    ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--save-exact', `slatebox-mcp@${MCP_VERSION}`, `slatebox@${CLI_VERSION}`],
    {cwd: project, timeout: 180000}, (e, _out, err) => e ? reject(new Error('npm could not install the guides\' packages: ' + err)) : resolve()))
  return {project, cleanup: () => rm(project, {recursive: true, force: true})}
}
