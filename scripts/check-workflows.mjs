// The docs workflows: CI runs on a schedule so npm drift shows without a push, it checks the engine stylesheet copy, and
// Triage never uses pull_request_target (GitHub refuses it on public repositories by default: every Triage run from
// 2026-12-07 to 2026-12-14 was a startup_failure). posture 2026-12-14 P1-3, P2-4, I11.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import YAML from 'yaml'

const workflow = name => YAML.parse(readFileSync(new URL('../.github/workflows/' + name, import.meta.url), 'utf8'))

test('CI runs npm test every 6 hours, and checks the engine stylesheet copy', () => {
  const ci = workflow('ci.yml')
  const cron = (ci.on.schedule ?? []).map(s => s.cron)
  assert.ok(cron.some(c => /^\d+ \*\/6 \* \* \*$/.test(c)), 'ci.yml: a schedule every 6 hours (found ' + JSON.stringify(cron) + ')')
  const runs = ci.jobs.test.steps.map(s => s.run).filter(Boolean)
  assert.ok(runs.includes('npm test'), 'ci.yml runs npm test')
  assert.ok(runs.includes('npm run engine-css:check'), 'ci.yml runs npm run engine-css:check')
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.match(pkg.scripts.test, /^node scripts\/check-package-versions\.mjs --npm && /, 'npm test first holds the guides to npm (--npm)')
})

test('Triage runs on pull_request and issues, never pull_request_target, and labels only branches in this repository', () => {
  const text = readFileSync(new URL('../.github/workflows/triage.yml', import.meta.url), 'utf8')
  const triage = YAML.parse(text)
  assert.deepEqual(Object.keys(triage.on).sort(), ['issues', 'pull_request'])
  assert.ok(!Object.keys(triage.on).includes('pull_request_target'))
  assert.match(triage.jobs.label.if, /github\.event\.pull_request\.head\.repo\.full_name == github\.repository/, 'a fork\'s pull_request token cannot label: skip forks')
  assert.ok(!(triage.jobs.label.steps ?? []).some(s => /actions\/checkout/.test(s.uses ?? '')), 'nothing from the pull request is checked out')
})

test('Labels runs ghaction-github-labeler v7 with files (v7 ignores yaml-file), read through the API, no checkout', () => {
  const labels = workflow('labels.yml')
  const steps = labels.jobs.sync.steps
  const labeler = steps.find(s => /^crazy-max\/ghaction-github-labeler@/.test(s.uses ?? ''))
  assert.ok(labeler, 'labels.yml uses the labeler')
  assert.equal(labeler.with.files, '.github/labels.yml', 'v7 takes files; with yaml-file it falls back to the default and could delete labels')
  assert.ok(!('yaml-file' in labeler.with), 'no yaml-file (v6 input)')
  assert.equal(labeler.with['skip-delete'], true)
  assert.equal(labels.jobs.sync.permissions.contents, 'read', 'v7 reads the file through the API')
  assert.ok(!steps.some(s => /actions\/checkout/.test(s.uses ?? '')), 'v7 reads no checkout')
})
