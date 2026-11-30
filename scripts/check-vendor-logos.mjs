// The vendor logos in the docs are the app's one shared set (scripts/sync-vendor-logos.mjs), stamped with the app
// commit they came from. With SLATEBOX_APP_DIR (an app.slatebox.com checkout), the set must be the one on the app's
// shipped community/main, so a set copied from an unshipped branch, or a main that changed since, fails here.
// Also: the Integrations page says the app shows logos only while "vendor-logos-in-app" is on, and never says a
// maker refuses its logo (most initials tiles are "no kit found" or "could not check", not a refusal).
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { existsSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const dir = new URL('../assets/integration-logos/', import.meta.url)
const credits = JSON.parse(readFileSync(new URL('credits.json', dir), 'utf8'))
const features = JSON.parse(readFileSync(new URL('features.json', import.meta.url), 'utf8'))
const page = readFileSync(new URL('../Using-Slatebox/integrations.md', import.meta.url), 'utf8')

test('every mark is a file here, and the set names the app commit it came from', () => {
  assert.match(credits.app?.sha || '', /^[0-9a-f]{40}$/)
  assert.equal(typeof credits.app.onMain, 'boolean')
  for (const m of credits.marks) assert.ok(existsSync(new URL(m.file, dir)), m.file)
  for (const m of credits.monograms) assert.ok(m.reason.length > 10, m.id)
})

test('the Integrations page describes the app\'s logos only once they ship, and pins no refusal on a maker', () => {
  assert.equal(typeof features['vendor-logos-in-app'], 'boolean')
  const claim = /Each tool shows its logo beside its name/
  assert.match(page, /<!-- feature:vendor-logos-in-app -->[^<]*Each tool shows its logo beside its name[^<]*<!-- \/feature:vendor-logos-in-app -->/, 'the app claim is switched')
  assert.equal((page.match(claim) || []).length, 1)
  if (features['vendor-logos-in-app']) assert.ok(credits.app.onMain, 'switched on, but the set was copied from an app commit not on community/main: sync again from main')
  assert.doesNotMatch(page, /does not allow its logo|maker does not allow/, 'say Slatebox has no logo it may use, not that the maker refuses')
  assert.match(page, /still waiting on the vendor's review/, 'the one-click table says some apps are pending')
})

test('with SLATEBOX_APP_DIR: the set is the one on the app\'s community/main', { skip: !process.env.SLATEBOX_APP_DIR && 'set SLATEBOX_APP_DIR to compare' }, () => {
  const app = process.env.SLATEBOX_APP_DIR
  const git = (...args) => execFileSync('git', ['-C', app, ...args], { maxBuffer: 1 << 26 })
  const at = 'web/app/public/integration-logos/'
  const shipped = git('ls-tree', '--name-only', 'community/main', at).toString().trim().split('\n').map((f) => f.slice(at.length)).filter((f) => /\.(svg|png)$/.test(f)).sort()
  assert.deepEqual(credits.marks.map((m) => m.file).sort(), shipped, 'the docs\' marks are not the set on the app\'s community/main')
  for (const m of credits.marks) assert.ok(git('show', `community/main:${at}${m.file}`).equals(readFileSync(new URL(m.file, dir))), `${m.file} differs from community/main`)
})
