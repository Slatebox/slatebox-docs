// Content-hashed asset names for docs.slatebox.com.
//
// After the build writes every page, hashAssets() gives each stylesheet, script, font and image that a page loads from
// /assets/ a name carrying its content hash (docs.css -> docs.3f2a1b9c0d.css) and points every page at that name. A
// hashed file never changes, so _headers serves it with a one-year immutable cache; pages keep Netlify's default
// (max-age=0, must-revalidate), so a new build reaches readers on their next page view. Files that a hashed file
// loads (the font in docs.css, the workshop model museum-loans.mjs imports) are hashed first and rewritten into it, so
// a change anywhere below changes the hash above. The unhashed originals stay published for old cached pages and
// outside links. Linked documents (/assets/examples/*.html) are pages, not assets: they keep their names.
import {createHash} from 'node:crypto'
import {readFile, readdir, writeFile} from 'node:fs/promises'
import path from 'node:path'

export const HASHABLE = /\.(?:css|js|mjs|svg|ttf|otf|woff2?|png|jpe?g|webp|gif|ico)$/i
// name.<10 hex>.ext
export const HASHED = /\.[0-9a-f]{10}\.[a-z0-9]+$/i
// A page's src/href pointing into /assets/.
export const PAGE_REF = /\b(src|href)="(\/assets\/[^"?#]+)"/g
export const IMMUTABLE = 'public, max-age=31536000, immutable'

async function walk(dir) {
  const entries = await readdir(dir, {withFileTypes: true})
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)))).flat()
}

export const hashOf = buf => createHash('sha256').update(buf).digest('hex').slice(0, 10)
export const hashedName = (url, hash) => url.replace(/(\.[a-z0-9]+)$/i, '.' + hash + '$1')

export async function hashAssets(out) {
  const done = new Map() // '/assets/x.css' -> '/assets/x.<hash>.css'
  const resolve = (from, spec) => spec.startsWith('/') ? spec : path.posix.join(path.posix.dirname(from), spec)
  async function hashed(url, trail = []) {
    if (done.has(url)) return done.get(url)
    if (trail.includes(url)) throw new Error('asset import cycle: ' + [...trail, url].join(' -> '))
    const file = path.join(out, url)
    let body = await readFile(file)
    if (/\.css$/i.test(url)) {
      let text = body.toString('utf8')
      for (const m of [...text.matchAll(/url\(\s*(["']?)([^"')]+)\1\s*\)/g)]) {
        const spec = m[2]
        if (/^(?:[a-z]+:|\/\/|#)/i.test(spec) || !HASHABLE.test(spec)) continue
        const target = resolve(url, spec)
        if (!target.startsWith('/assets/')) continue
        text = text.split(m[0]).join('url(' + await hashed(target, [...trail, url]) + ')')
      }
      body = Buffer.from(text)
    } else if (/\.m?js$/i.test(url)) {
      let text = body.toString('utf8')
      // Static and dynamic imports of a relative or /assets/ module.
      const imports = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])(\.{1,2}\/[^"']+|\/assets\/[^"']+)\2/g
      for (const m of [...text.matchAll(imports)]) {
        const target = resolve(url, m[3])
        if (!target.startsWith('/assets/') || !HASHABLE.test(target)) continue
        text = text.split(m[0]).join(m[1] + m[2] + await hashed(target, [...trail, url]) + m[2])
      }
      body = Buffer.from(text)
    }
    const name = hashedName(url, hashOf(body))
    await writeFile(path.join(out, name), body)
    done.set(url, name)
    return name
  }
  const pages = (await walk(out)).filter(f => f.endsWith('.html'))
  for (const page of pages) {
    const doc = await readFile(page, 'utf8')
    let next = doc
    for (const m of [...doc.matchAll(PAGE_REF)]) {
      if (!HASHABLE.test(m[2]) || HASHED.test(m[2])) continue
      next = next.split(m[0]).join(m[1] + '="' + await hashed(m[2]) + '"')
    }
    if (next !== doc) await writeFile(page, next)
  }
  return [...done.values()].sort()
}

// Netlify _headers lines: one rule per hashed file, so no rule overlaps a page's (pages keep the default).
export const immutableHeaders = names => names.map(n => n + '\n  Cache-Control: ' + IMMUTABLE + '\n').join('')
