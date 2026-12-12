#!/usr/bin/env node
// The engine stylesheet the docs' canvases need, as a copy in the docs' own assets (assets/vendor/slateboxjs.css),
// so pages load it by a content-hashed name with a one-year cache instead of blocking render on slatebox.com's
// copy (served with max-age=0). The canvases still import the engine script from slatebox.com, so the copy must
// stay equal to the stylesheet served beside it:
//   npm run engine-css:check   (node scripts/sync-engine-css.mjs --check) exit 1 when the copy differs
//   npm run engine-css:sync    (node scripts/sync-engine-css.mjs --write) write slatebox.com's stylesheet to the copy
// ENGINE_CSS_URL overrides https://slatebox.com/assets/engine/slateboxjs.css.
import {readFile, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'

export const COPY = fileURLToPath(new URL('../assets/vendor/slateboxjs.css', import.meta.url))
export const SOURCE = process.env.ENGINE_CSS_URL || 'https://slatebox.com/assets/engine/slateboxjs.css'

export async function served(url = SOURCE) {
  const res = await fetch(url, {headers: {'user-agent': 'Mozilla/5.0 (slatebox docs engine-css sync)'}})
  if (!res.ok) throw new Error(url + ' answered ' + res.status)
  if (!/text\/css/.test(res.headers.get('content-type') ?? '')) throw new Error(url + ' is not a stylesheet (' + res.headers.get('content-type') + ')')
  return res.text()
}

export async function check(url = SOURCE) {
  const [want, have] = await Promise.all([served(url), readFile(COPY, 'utf8').catch(() => null)])
  return {url, same: want === have, want}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let result
  try { result = await check() } catch (e) { console.error('cannot read the engine stylesheet: ' + e.message); process.exit(2) }
  if (result.same) console.log('assets/vendor/slateboxjs.css is ' + result.url)
  else if (process.argv.includes('--write')) { await writeFile(COPY, result.want); console.log('wrote assets/vendor/slateboxjs.css from ' + result.url + '; now npm run build && npm test') }
  else { console.error('assets/vendor/slateboxjs.css differs from ' + result.url + ': npm run engine-css:sync'); process.exit(1) }
}
