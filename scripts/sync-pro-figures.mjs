#!/usr/bin/env node
// Keeps scripts/pro-figures.json equal to the app's figures for Slatebox Cloud, so the docs' copy cannot drift.
//   npm run figures:check    (node scripts/sync-pro-figures.mjs --check) exit 1 and list what differs
//   npm run figures:sync     (node scripts/sync-pro-figures.mjs --write) write the app's figures to the copy
// APP_DIR and APP_SETTINGS as in scripts/app-figures.mjs. After --write, update any page whose words the new figures
// change (the docs state no prices: see STYLE.md) and run npm test.
import {readFileSync, writeFileSync} from 'node:fs'
import {FIGURES_FILE, findApp, settingsSource, appFigures, differences, figuresJson} from './app-figures.mjs'

const write = process.argv.includes('--write')
const {app, why} = findApp()
if (!app) { console.error('no app checkout beside the docs: set APP_DIR to a worktree at community/main'); process.exit(2) }
if (why) { console.error('the app checkout cannot be used: ' + why); process.exit(2) }
const {file, settings, real} = settingsSource()
const want = await appFigures(app, settings)
const text = readFileSync(FIGURES_FILE, 'utf8')
const have = JSON.parse(text)
// Same values written another way (such as ½ escaped as \u00bd) count too, so a sync is always a no-op afterwards.
const diff = differences(have, want)
if (!diff.length && text !== figuresJson(want)) diff.push('(form): not written as figures:sync writes it, such as a character escaped')
const from = 'the app at ' + app + ' with ' + (real ? 'the settings in ' + file : 'the stand-in Cloud settings (scripts/cloud-settings.json)')
if (!diff.length) console.log('scripts/pro-figures.json is ' + from)
else if (write) { writeFileSync(FIGURES_FILE, figuresJson(want)); console.log('wrote scripts/pro-figures.json from ' + from + ':\n  ' + diff.join('\n  ')) }
else { console.error('scripts/pro-figures.json differs from ' + from + ' (npm run figures:sync):\n  ' + diff.join('\n  ')); process.exit(1) }
