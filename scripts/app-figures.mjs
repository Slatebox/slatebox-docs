// The app's figures for Slatebox Cloud, as the docs state and check them: scripts/pro-figures.json is what the app's
// scripts/pro-figures.mjs computes with Cloud's settings. Shared by scripts/sync-pro-figures.mjs and check-pricing.mjs.
//   APP_DIR       a checkout of the app (default: one beside the docs). It must be a git checkout holding the app's
//                 community/main (a worktree at community/main, or a branch descending from it): a copy that is not a git
//                 checkout, or one behind community/main, is refused rather than compared.
//   APP_SETTINGS  Cloud's real settings (or just the parts the figures read). Without it, scripts/cloud-settings.json
//                 stands in: the few settings the public figures depend on, as Cloud has them.
import {existsSync, readFileSync} from 'node:fs'
import {join, resolve, dirname} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'

const here = dirname(fileURLToPath(import.meta.url))
export const FIGURES_FILE = join(here, 'pro-figures.json')
export const CLOUD_SETTINGS_FILE = join(here, 'cloud-settings.json')
const root = resolve(here, '..')

const git = (dir, ...args) => { try { return execFileSync('git', ['-C', dir, ...args], {stdio: 'pipe'}).toString().trim() } catch { return null } }

/** Why an app checkout cannot be compared with (null: it can): it must be a git checkout that holds community/main. */
export const staleApp = dir => {
  if (git(dir, 'rev-parse', '--is-inside-work-tree') !== 'true') return dir + ' is not a git checkout of the app, so it may be a stale copy: use a worktree at community/main'
  const tip = git(dir, 'rev-parse', '--verify', '--quiet', 'refs/remotes/community/main')
  if (!tip) return dir + ' has no community/main (the app\'s GitHub remote is named community): fetch it, or use a worktree at community/main'
  if (git(dir, 'merge-base', '--is-ancestor', tip, 'HEAD') === null) return dir + ' is behind community/main (' + git(dir, 'rev-list', '--count', 'HEAD..' + tip) + ' commits): use a worktree at community/main'
  return null
}

/** The first directory (env, then the defaults beside the docs) that holds marker, or undefined. */
export const beside = (env, candidates, marker) => [env, ...candidates].filter(Boolean)
  .map(dir => resolve(root, dir)).find(dir => existsSync(join(dir, marker)))

/** The app checkout holding marker: {app} (undefined when none is found) or {why} when the one found is stale. */
export const findApp = (marker = 'scripts/pro-figures.mjs') => {
  const app = beside(process.env.APP_DIR, ['../app', '../app.slatebox.com'], marker)
  const why = app && staleApp(app)
  return why ? {app, why} : {app}
}

const readJson = file => JSON.parse(readFileSync(file, 'utf8'))
export const cloudSettings = () => readJson(CLOUD_SETTINGS_FILE)
/** The settings to compute Cloud's figures with: APP_SETTINGS when set, else the stand-in. */
export const settingsSource = () => process.env.APP_SETTINGS
  ? {file: resolve(process.env.APP_SETTINGS), settings: readJson(resolve(process.env.APP_SETTINGS)), real: true}
  : {file: CLOUD_SETTINGS_FILE, settings: cloudSettings(), real: false}

/** The app's figures as its scripts/pro-figures.mjs computes them with the settings given and the values the app has
 * stored (web/app/imports/api/pro/pro-figures-stored.json: what Cloud has in its database, such as the Live try's
 * minutes). Without the stored values the copy said tryMinutes 0 while the app and its pages said 10 (claims P2-1, 12-14). */
export const appFigures = async (app, settings) => {
  const {figures, readStored} = await import(pathToFileURL(join(app, 'scripts/pro-figures.mjs')).href)
  return figures(undefined, {settings, stored: typeof readStored === 'function' ? readStored() : null})
}

/** The paths where two JSON values differ, for a short report. */
export const differences = (a, b, path = '') => {
  if (a && b && typeof a === 'object' && typeof b === 'object') return [...new Set([...Object.keys(a), ...Object.keys(b)])]
    .flatMap(key => differences(a[key], b[key], path ? path + '.' + key : key))
  return JSON.stringify(a) === JSON.stringify(b) ? [] : [(path || '(root)') + ': docs ' + JSON.stringify(a) + ', app ' + JSON.stringify(b)]
}
export const figuresJson = figures => JSON.stringify(figures, null, 2) + '\n'
