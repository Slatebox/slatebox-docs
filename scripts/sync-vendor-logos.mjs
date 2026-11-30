// Copies the app's one shared vendor-logo set into assets/integration-logos/ and writes credits.json
// from the app's registry (owner, 2026-11-30: "all logos for all vendors please"). The app is the only
// source: web/app/public/integration-logos/ (each mark's source and license in its ATTRIBUTION.md) and
// web/app/imports/api/common/vendor-logos.mjs (which vendor gets which mark, and the monogram with the
// reason for each vendor with no mark Slatebox may use). Nothing is fetched from a vendor.
//
// Identity stamp: credits.json records the app commit the set came from (app.sha, app.onMain);
// scripts/check-vendor-logos.mjs, given SLATEBOX_APP_DIR, fails while the set differs from the app's community/main.
//
// usage: node scripts/sync-vendor-logos.mjs <app.slatebox.com checkout>
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const app = process.argv[2];
if (!app) { console.error('usage: node scripts/sync-vendor-logos.mjs <app.slatebox.com checkout>'); process.exit(2); }
const from = join(app, 'web/app/public/integration-logos');
const to = new URL('../assets/integration-logos/', import.meta.url).pathname;
const { LOGOS, MONOGRAMS, vendorMark } = await import(pathToFileURL(join(app, 'web/app/imports/api/common/vendor-logos.mjs')).href);
const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16);

for (const file of readdirSync(to)) if (/\.(svg|png)$/.test(file)) rmSync(join(to, file));
const git = (...args) => execFileSync('git', ['-C', app, ...args], { encoding: 'utf8' }).trim();
if (git('status', '--porcelain', '--', 'web/app/public/integration-logos', 'web/app/imports/api/common/vendor-logos.mjs')) { console.error('the app checkout has uncommitted logo changes: commit them first, so the stamp names them'); process.exit(3); }
const appSha = git('rev-parse', 'HEAD');
let onMain = false;
try { git('merge-base', '--is-ancestor', appSha, 'community/main'); onMain = true; } catch { onMain = false; }
const marks = [];
for (const [slug, logo] of Object.entries(LOGOS)) {
  const file = slug + '.' + (logo.format || 'svg');
  copyFileSync(join(from, file), join(to, file));
  const bytes = readFileSync(join(to, file));
  marks.push(logo.kit
    ? { slug, file, title: logo.title, kind: 'kit', source: logo.kit, from: logo.file, guidelines: logo.guidelines, fileSha256: sha(bytes), ...(logo.tileHex && { tileHex: '#' + logo.tileHex }) }
    : { slug, file, title: logo.title, kind: 'simple-icons', hex: '#' + logo.hex, pathSha256: sha(bytes.toString('utf8').match(/ d="([^"]+)"/)[1]), ...(logo.guidelines && { guidelines: logo.guidelines }), ...(logo.wordmark && { wordmark: true }), ...(logo.tile && { tile: logo.tile }) });
}
copyFileSync(join(from, 'ATTRIBUTION.md'), join(to, 'ATTRIBUTION.md'));
const monograms = Object.keys(MONOGRAMS).map((id) => { const m = vendorMark(id); return { id, title: m.title, initials: m.initials, reason: MONOGRAMS[id].reason, ...(MONOGRAMS[id].ask && { ask: MONOGRAMS[id].ask }) }; });
writeFileSync(join(to, 'credits.json'), JSON.stringify({
  about: 'Vendor marks in the Slatebox docs, copied unchanged from the app\'s one shared set (app.slatebox.com web/app/public/integration-logos, sources and licenses in ATTRIBUTION.md beside this file) by scripts/sync-vendor-logos.mjs. Simple Icons marks are CC0 1.0 path data in the brand\'s own color (pathSha256: the first 16 hex of the SHA-256 of the path data, so a changed mark shows); brand-kit marks are the vendor\'s own file (fileSha256). The marks are trademarks of their owners, shown only to say Slatebox works with each tool (nominative use): never on a sticky note, never shadowed, rotated or recolored, and never with "partner", "official", "certified" or "endorsed". A vendor with no mark Slatebox may use shows .is-plain: Slatebox\'s neutral tile with the vendor\'s initials (monograms, each with its reason).',
  app: { repo: 'Slatebox/app.slatebox.com', sha: appSha, onMain },
  simpleIcons: '16.39.0',
  marks,
  monograms,
  plain: monograms.map((m) => m.title),
}, null, 1) + '\n');
console.log(`${marks.length} marks, ${monograms.length} monograms, from app ${appSha.slice(0, 8)}${onMain ? '' : ' (NOT on community/main yet)'}`);
