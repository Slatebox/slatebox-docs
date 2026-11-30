// Copies the app's one shared vendor-logo set into assets/integration-logos/ and writes credits.json
// from the app's registry (owner, 2026-11-30: "all logos for all vendors please"). The app is the only
// source: web/app/public/integration-logos/ (each mark's source and license in its ATTRIBUTION.md) and
// web/app/imports/api/common/vendor-logos.mjs (which vendor gets which mark, and the monogram with the
// reason for each vendor with no mark Slatebox may use). Nothing is fetched from a vendor.
//
// usage: node scripts/sync-vendor-logos.mjs <app.slatebox.com checkout>
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const app = process.argv[2];
if (!app) { console.error('usage: node scripts/sync-vendor-logos.mjs <app.slatebox.com checkout>'); process.exit(2); }
const from = join(app, 'web/app/public/integration-logos');
const to = new URL('../assets/integration-logos/', import.meta.url).pathname;
const { LOGOS, MONOGRAMS, vendorMark } = await import(pathToFileURL(join(app, 'web/app/imports/api/common/vendor-logos.mjs')).href);
const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);

for (const file of readdirSync(to)) if (file.endsWith('.svg')) rmSync(join(to, file));
const marks = [];
for (const [slug, logo] of Object.entries(LOGOS)) {
  copyFileSync(join(from, slug + '.svg'), join(to, slug + '.svg'));
  const svg = readFileSync(join(to, slug + '.svg'), 'utf8');
  marks.push(logo.kit
    ? { slug, title: logo.title, kind: 'kit', source: logo.kit, file: logo.file, guidelines: logo.guidelines, fileSha256: sha(svg) }
    : { slug, title: logo.title, kind: 'simple-icons', hex: '#' + logo.hex, pathSha256: sha(svg.match(/ d="([^"]+)"/)[1]), ...(logo.wordmark && { wordmark: true }), ...(logo.tile && { tile: logo.tile }) });
}
copyFileSync(join(from, 'ATTRIBUTION.md'), join(to, 'ATTRIBUTION.md'));
const monograms = Object.keys(MONOGRAMS).map((id) => { const m = vendorMark(id); return { id, title: m.title, initials: m.initials, reason: MONOGRAMS[id].reason }; });
writeFileSync(join(to, 'credits.json'), JSON.stringify({
  about: 'Vendor marks in the Slatebox docs, copied unchanged from the app\'s one shared set (app.slatebox.com web/app/public/integration-logos, sources and licenses in ATTRIBUTION.md beside this file) by scripts/sync-vendor-logos.mjs. Simple Icons marks are CC0 1.0 path data in the brand\'s own color (pathSha256: the first 16 hex of the SHA-256 of the path data, so a changed mark shows); brand-kit marks are the vendor\'s own file (fileSha256). The marks are trademarks of their owners, shown only to say Slatebox works with each tool (nominative use): never on a sticky note, never shadowed, rotated or recolored, and never with "partner", "official", "certified" or "endorsed". A vendor with no mark Slatebox may use shows .is-plain: Slatebox\'s neutral tile with the vendor\'s initials (monograms, each with its reason).',
  simpleIcons: '16.39.0',
  marks,
  monograms,
  plain: monograms.map((m) => m.title),
}, null, 1) + '\n');
console.log(`${marks.length} marks, ${monograms.length} monograms`);
