// The guides' install line comes from scripts/package-versions.json, which scripts/sync-package-versions.mjs writes
// from npm. These checks hold the rewrite to the pins alone and every guide to the file; npm run versions:check
// holds the file to npm.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {guideFiles, rewrite, stalePins, versionsJson, newestRelease, VERSIONS_FILE} from './sync-package-versions.mjs'
import {CLI_VERSION, MCP_VERSION, INSTALL} from './mcp-package.mjs'

const versions = JSON.parse(readFileSync(VERSIONS_FILE, 'utf8'))

test('the package versions are one exact release each, and mcp-package.mjs reads them from the file', () => {
  for (const name of ['slatebox-mcp', 'slatebox', 'image']) assert.match(versions[name], /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?$/, name)
  assert.equal(MCP_VERSION, versions['slatebox-mcp'])
  assert.equal(CLI_VERSION, versions.slatebox)
  assert.equal(INSTALL, 'npm install slatebox-mcp@' + MCP_VERSION + ' slatebox@' + CLI_VERSION)
  assert.equal(readFileSync(VERSIONS_FILE, 'utf8'), versionsJson(versions), 'write the file with npm run versions:sync')
})

test('the rewrite moves only pinned installs of the two packages', () => {
  const want = {'slatebox-mcp': '9.8.7', slatebox: '1.2.3'}
  const source = [
    'npm install slatebox-mcp@0.19.0 slatebox@0.5.1',
    'npx slatebox@0.5.1-beta.2 describe',
    'from `slatebox-mcp` 0.19.0 the package lists the core tools',
    '`slatebox-mcp@X.Y.Z` and @slatebox/other@1.0.0 and myslatebox@1.0.0',
  ].join('\n')
  assert.deepEqual(stalePins(source, want), ['slatebox-mcp@0.19.0', 'slatebox@0.5.1', 'slatebox@0.5.1-beta.2'])
  assert.equal(rewrite(source, want), [
    'npm install slatebox-mcp@9.8.7 slatebox@1.2.3',
    'npx slatebox@1.2.3 describe',
    'from `slatebox-mcp` 0.19.0 the package lists the core tools',
    '`slatebox-mcp@X.Y.Z` and @slatebox/other@1.0.0 and myslatebox@1.0.0',
  ].join('\n'))
  assert.deepEqual(stalePins(rewrite(source, want), want), [])
})

test('every guide installs the versions in scripts/package-versions.json', () => {
  const files = guideFiles()
  assert.ok(files.some(f => f.endsWith('terminal-and-agents.md')) && files.some(f => f.endsWith('mcp.md')))
  for (const file of files) assert.deepEqual(stalePins(readFileSync(file, 'utf8'), versions), [], file + ' names another release: npm run versions:sync')
})

test('example versions (the install count) move with the image and the installer, and nothing else does', () => {
  const want = {'slatebox-mcp': '9.8.7', slatebox: '1.2.3', image: '4.5.6'}
  const source = [
    '| `version` | `2.17.16` | the Slatebox version installed or running |',
    '| `installerVersion` | `0.6.0` | the installer\'s version |',
    '{"event":"active","version":"2.17.16","method":"npx"}',
    'shipped in 0.7.0 and the image 2.1.0',
  ].join('\n')
  assert.deepEqual(stalePins(source, want), ['example image 2.17.16', 'example image 2.17.16', 'example slatebox 0.6.0'])
  assert.equal(rewrite(source, want), [
    '| `version` | `4.5.6` | the Slatebox version installed or running |',
    '| `installerVersion` | `1.2.3` | the installer\'s version |',
    '{"event":"active","version":"4.5.6","method":"npx"}',
    'shipped in 0.7.0 and the image 2.1.0',
  ].join('\n'))
  assert.deepEqual(stalePins(rewrite(source, want), want), [])
})

test('the image version is the newest x.y.z tag, not latest or a minor tag', () => {
  assert.equal(newestRelease(['latest', '2.9.0', '2.26', '2.26.0', '2.10.1', 'sha-abc', '2.25.1']), '2.26.0')
  assert.equal(newestRelease(['latest']), undefined)
})

test('the install count page names the installer release that sends install_previewed', () => {
  const page = readFileSync('Installation/install-count-and-privacy.md', 'utf8')
  assert.match(page, /\| `install_previewed` \| the installer \(0\.7\.0 and later\) \|/, 'install_previewed shipped in slatebox 0.7.0 (cli.mjs:383, 2026-12-12)')
})
