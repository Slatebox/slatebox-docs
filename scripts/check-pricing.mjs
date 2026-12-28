// Pricing in the docs: Slatebox is free, open source and free, integrations included (the app's enterprise/ folder is
// source-available and free to use in any Slatebox install: owner, 2026-11-26). On Slatebox Cloud, AI and calls come with
// Slatebox Pro (monthly or yearly plus tax, Pro credits sized by the app, on sale now) and top-ups; own AI and call keys work
// on every Slatebox server, optional on Cloud, where a request on one spends no Slatebox credits (owner, 2026-11-26, replacing
// the self-hosted-only rule of 2026-11-22; the app's own-keys.mjs); integrations and outside agents are free everywhere, with
// no Slatebox Pro, Business or license (owner, 2026-11-26); top-ups work with or without Pro; teams can choose Slatebox
// Business, priced per member, bought in the app once its checkout is on and by talking to us until then (owner,
// 2026-11-24), which on Cloud also brings single sign-on, SCIM 2.0 and the activity log (terms of 2026-11-30); on a
// self-hosted Slatebox those are free from 2.2.1.
//   node --test scripts/check-pricing.mjs        (after npm run build, so dist/ holds the built pages)
//   npm run check:cross                          the same, and the app and the site must be found (REQUIRE_APP, REQUIRE_SITE)
// No docs page states a price, a margin or a numbered allowance (owner, 2026-11-24: "link to the central pricing page instead
// of hardcoding the prices all over because they will change over time"). The one page that states them is the site's
// pricing page, https://slatebox.com/plans/ (and the terms); the docs say what things are and link "See pricing" there.
// Every figure is the app's: scripts/pro-figures.json is a copy of the app's web/app/imports/api/pro/pro-figures.json.
// APP_DIR is a checkout of the app (default: one beside the docs); the copy must equal what its scripts/pro-figures.mjs
// computes. The checkout must be a git checkout holding the app's community/main (a worktree at community/main, or a branch
// descending from it): a copy that is not a git checkout, or one behind community/main, is refused rather than compared,
// so the docs are never checked against stale app code. SITE_DIR is a checkout of the marketing site (default: one beside the docs); its pricing page must state the
// same figures. Where either is missing, that comparison is skipped and says so, unless REQUIRE_APP=1 / REQUIRE_SITE=1.
// APP_SETTINGS names Cloud's real settings for that comparison; without it scripts/cloud-settings.json stands in (the few
// settings the figures read, as Cloud has them), so REQUIRE_APP=1 needs only APP_DIR. `npm run figures:check` runs the same
// comparison alone, and `npm run figures:sync` writes the app's figures to the copy (scripts/sync-pro-figures.mjs).
import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {findApp, beside, settingsSource, cloudSettings, appFigures, differences, figuresJson, FIGURES_FILE} from './app-figures.mjs'
import {claimSwitchProblems, HEDGE} from './claim-switches.mjs'

const read = file => readFileSync(file, 'utf8')
const pages = {
  'Using-Slatebox/pricing.md': ['Pricing', '/using-slatebox/pricing/'],
  'Using-Slatebox/slatebox-pro.md': ['Slatebox Pro', '/using-slatebox/slatebox-pro/'],
  'Using-Slatebox/own-keys.md': ['Use your own keys', '/using-slatebox/own-keys/'],
  'Using-Slatebox/top-ups.md': ['Top-ups and refunds', '/using-slatebox/top-ups/'],
  'Installation/self-host-costs.md': ['Who pays for what on your own server', '/installation/self-host-costs/'],
  'Using-Slatebox/slatebox-business.md': ['Slatebox Business', '/using-slatebox/slatebox-business/'],
}
const walk = dir => readdirSync(dir).flatMap(name => statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)])
const docs = ['Using-Slatebox', 'Examples', 'Developers', 'Installation'].flatMap(walk).filter(file => file.endsWith('.md'))

test('the pricing pages exist, carry their titles and are in the built navigation', () => {
  const index = read('dist/using-slatebox/index.html') // every guide page carries the documentation navigation
  for (const [file, [title, url]] of Object.entries(pages)) {
    assert.ok(existsSync(file), file + ' is missing')
    assert.match(read(file), new RegExp('^# ' + title + '$', 'm'), file + ' should be titled ' + title)
    assert.ok(existsSync(join('dist', url, 'index.html')), url + ' was not built')
    assert.ok(index.includes('href="' + url + '" '), url + ' is not in the navigation')
  }
})

// The headline and subheading of the docs' pricing page. Restated (owner, 2026-11-26: integrations are
// free everywhere; the Slatebox Enterprise License allows free use of enterprise/ in any Slatebox install): there is no
// carve-out any more, so the subheading says integrations are included.
const HEADLINE = ['Slatebox is free', 'MIT-licensed and open source', 'free for individuals and companies alike']
// The plans page says the same in its own words: its heading, what a self-hosted Slatebox costs, and the license.
const SITE_HEADLINE = ['Slatebox is free', 'A self-hosted Slatebox is free, with no limits from us', 'Slatebox uses the MIT license']
// What Slatebox Pro costs and includes: one price for one person, plus tax, with Pro credits as the app meters them
// (scripts/pro-figures.json): separate allowances of AI, voice and video, sized to what full use costs Slatebox. These are
// stated on the central pricing page (the site's /plans/), never on a docs page.
const FIGURES = JSON.parse(read('scripts/pro-figures.json'))
const CREDITS = FIGURES.pro.credits
const half = hours => (hours % 1 ? (Math.floor(hours) || '') + '½' : String(hours))
const hoursWords = hours => 'about ' + half(hours) + ' ' + (hours === 1 ? 'hour' : 'hours')
const money = dollars => '$' + (Number.isInteger(dollars) ? dollars : dollars.toFixed(2))
const PRO = ['$' + FIGURES.pro.monthCents / 100 + ' a month', '$' + FIGURES.pro.yearCents / 100 + ' a year', 'two months free', 'plus tax where applicable',
  'about ' + money(CREDITS.costDollars), 'about ' + CREDITS.draftsPerMonth + ' drafts a month', 'up to ' + CREDITS.draftsPerDay + ' a day',
  hoursWords(CREDITS.voiceHours), hoursWords(CREDITS.videoHours)]
const BUSINESS = ['$' + FIGURES.business.monthCentsPerSeat / 100 + ' per member per month', '$' + FIGURES.business.yearCentsPerSeat / 100 + ' per member per year']
const PRICING_URL = 'https://slatebox.com/plans/'
const SEE_PRICING = '[See pricing](' + PRICING_URL + ')'
const BUSINESS_LINK = '[Talk to us about Business](' + FIGURES.business.contactUrl + ')'
const section = (source, heading) => source.split(/^## /m).find(s => s.startsWith(heading)) ?? ''
// Restated (owner, 2026-11-26; the app's 1dcf4a08 "bring your own AI keys on Slatebox Cloud too"): the app no longer
// refuses own keys on Cloud, so there is no refusal to quote. Its rule (imports/api/common/own-keys.mjs) says own keys
// work on every Slatebox server, and the docs say the old refusal nowhere (OLD_REFUSAL). The MCP listing line is the app's
// README and packages/slatebox-mcp/README.md, quoted word for word in mcp.md; check:cross compares both with the app.
const OLD_REFUSAL = 'Own AI and call keys are for self-hosted Slatebox'
const LISTING = "The canvas is free. On Slatebox Cloud, everyone gets a few free agent requests a day; past them, agent features come with Slatebox Pro, or use your own model key and spend no Slatebox credits; on a self-hosted Slatebox, the administrator's keys or your own turn them on."
// The app checkout to compare with, refused (a failing assertion) when it is stale (scripts/app-figures.mjs).
const appCheckout = marker => {
  const {app, why} = findApp(marker)
  assert.ok(!why, 'the app checkout cannot be compared with: ' + why)
  return app
}

test('scripts/pro-figures.json is the app\'s own figures', async t => {
  const app = appCheckout('scripts/pro-figures.mjs')
  if (!app) {
    assert.notEqual(process.env.REQUIRE_APP, '1', 'REQUIRE_APP=1 and no app checkout found: set APP_DIR')
    return t.skip('no app checkout beside the docs (set APP_DIR): the figures were not compared with the app')
  }
  // Restated (owner, 2026-11-24: Business is sold in the app): businessCheckout is true only where Cloud's settings name
  // both Business prices, so the copy is what the app computes with Cloud's settings (its
  // `node scripts/pro-figures.mjs --settings <file>`). Restated 2026-12-11: APP_SETTINGS names Cloud's real settings; without
  // it, scripts/cloud-settings.json stands in (only the settings the figures read, as Cloud has them), so REQUIRE_APP=1
  // compares the copy with the app on any machine. `npm run figures:check` / `figures:sync` are the same comparison.
  const {file, settings, real} = settingsSource()
  const want = await appFigures(app, settings)
  assert.deepEqual(differences(FIGURES, want), [], 'scripts/pro-figures.json differs from the app at ' + app + ' with the settings in ' + file + ': run npm run figures:sync and update the pages')
  // With the real settings, the stand-in must give the same figures, so it cannot drift from Cloud either.
  if (real) assert.deepEqual(differences(await appFigures(app, cloudSettings()), want), [], 'scripts/cloud-settings.json gives other figures than Cloud\'s settings in ' + file + ': copy the settings that differ into it')
})
test('scripts/pro-figures.json is written exactly as figures:sync writes it (½ as ½, as the app and the pages have it)', () => {
  const text = read(FIGURES_FILE)
  assert.equal(text, figuresJson(JSON.parse(text)), 'scripts/pro-figures.json is not in the form figures:sync writes: run npm run figures:sync')
  assert.ok(!/\\u[0-9a-f]{4}/i.test(text), 'scripts/pro-figures.json escapes a character the copy writes plainly (such as ½ as \\u00bd)')
  assert.match(FIGURES.pro.credits.sentence, /\d½ hours|\d hours?|½ hour/, 'the voice hours read as a number with ½, never 1/2')
  assert.ok(!/\d\s?1\/2\b/.test(text), 'scripts/pro-figures.json writes 1/2 where the copy has ½')
})
test('scripts/cloud-settings.json holds only the settings the figures read, with stand-in IDs', () => {
  const {note, ...settings} = cloudSettings()
  assert.ok(note, 'scripts/cloud-settings.json says what it is')
  const allowed = ['payments.business', 'metering.agentAllowance', 'public.agents', 'classroom', 'live', 'public.mobile']
  const leaves = (value, path = '') => value && typeof value === 'object' && !allowed.includes(path) ? Object.entries(value).flatMap(([k, v]) => leaves(v, path ? path + '.' + k : k)) : [path]
  for (const path of leaves(settings)) assert.ok(allowed.includes(path), 'scripts/cloud-settings.json: ' + path + ' is not a setting the figures read (no secrets, keys or other settings here)')
  const business = settings.payments?.business ?? {}
  for (const id of Object.values(business)) assert.match(String(id), /^price_cloud_business_(monthly|yearly)$/, 'scripts/cloud-settings.json: Business price IDs are stand-ins, never the real IDs')
  assert.equal(Boolean(business.monthly && business.yearly), FIGURES.business.businessCheckout, 'scripts/cloud-settings.json names both Business prices exactly when the copy reports businessCheckout')
  const site = beside(process.env.SITE_DIR, ['../site', '../../slatebox-home'], 'site/cloud-business.json')
  if (site) assert.deepEqual(JSON.parse(read(join(site, 'site/cloud-business.json'))).payments, settings.payments, 'the site\'s site/cloud-business.json and scripts/cloud-settings.json disagree on Cloud\'s payments')
})
test('Slatebox is free, Slatebox Pro and its credits are stated, and match the pricing page', () => {
  const pricing = read('Using-Slatebox/pricing.md'), pro = read('Using-Slatebox/slatebox-pro.md')
  for (const words of [...HEADLINE, 'plus tax where applicable']) assert.ok(pricing.toLowerCase().includes(words.toLowerCase()), 'pricing.md does not say ' + words)
  for (const words of ['participant-minutes', 'Each row is its own amount for the month', 'the share of that month\'s Pro credits', 'carries on as voice', 'Joining a call', 'never pay', 'own key', 'top up', 'with or without Pro', 'Pro credits never shrink or pause', 'a daily number for each person', 'do not carry over', 'Cancel any time', '30 days ahead', '(slatebox-business.md)', BUSINESS_LINK, SEE_PRICING])
    assert.ok(pricing.includes(words), 'pricing.md does not say ' + words)
  // Restated (owner, 2026-11-26): own keys are optional on Cloud, and a request on one spends no Slatebox credits.
  assert.match(pricing, /Your own AI or call key is optional there: a request on it spends no Slatebox credits and needs no Pro/, 'pricing.md: own keys are optional on Cloud and spend no Slatebox credits')
  assert.match(pricing, /A feature they chose their own connection for uses it and spends no Slatebox credits/, 'pricing.md, Who pays: an own connection is used first and spends no Slatebox credits')
  assert.doesNotMatch(pricing, /## Three ways to pay|\*\*Your own key\.\*\*/, 'pricing.md: own keys are not a way to pay on Cloud')
  assert.match(section(pricing, 'Self-hosted Slatebox'), /own AI and call keys, for free/, 'pricing.md: a self-hosted Slatebox keeps own keys, free')
  // Restated (owner, 2026-11-26: integrations are free everywhere): every feature is free on Cloud, integrations included,
  // with no exception, whether the agents-invite switch is on or off; no feature is sold separately.
  assert.match(pricing, /On Slatebox Cloud, every feature is free, with no limit on people or slates:[^\n]*the MCP server and integrations/, 'pricing.md: every feature is free on Cloud, integrations included')
  assert.match(pricing, /No feature is ever sold separately\./, 'pricing.md: no feature is sold separately')
  assert.doesNotMatch(pricing, /every feature but one|The one exception is inviting outside agents/i, 'pricing.md: inviting outside agents is no exception')
  // The app's enterprise/ folder is source-available, and its license allows free use in any Slatebox install (the app's LICENSING.md).
  assert.match(pricing, /`enterprise\/` folder[^.]*Slatebox Enterprise License[^.]*free to use in any Slatebox install/, 'pricing.md: enterprise/ is under the Slatebox Enterprise License, free to use in any install')
  // The subscription page: price, credits, canceling, failed payments, refunds as the terms say, deleting the account.
  assert.doesNotMatch(pricing + pro, /in any mix/i, 'Pro credits are separate allowances, not one pool')
  for (const words of ['plus tax where applicable', 'monthly or yearly', SEE_PRICING, 'counted in participant-minutes', 'the share of that month\'s Pro credits', 'Cancel any time', 'Monthly to yearly', 'Yearly to monthly', 'end of the year', 'do not carry over', 'no cash value', 'Pro credits pause', 'pro rata', '30 days of your notice', 'Deleting your account ends Pro at once', 'Your unused top-up balance is refunded first; then Pro ends', 'Pro stays on and nothing is removed', 'Credits', 'confirm', '30 days\' notice'])
    assert.ok(pro.toLowerCase().includes(words.toLowerCase()), 'slatebox-pro.md does not say ' + words)
  // Buying Pro: the app sells it only once its Pro date is set, so the steps are held by the pro-checkout switch.
  const proCheckoutOn = JSON.parse(read('scripts/features.json'))['pro-checkout'] === true
  assert.match(pro, /<!-- feature:pro-checkout -->\n1\. Confirm your email address[\s\S]*?pay by card\.[\s\S]*?<!-- \/feature:pro-checkout -->/, 'the steps to buy Pro are held by the pro-checkout switch')
  assert.match(pro, /<!-- feature:!pro-checkout -->\nSlatebox Pro is not on sale in your profile yet\./, 'while the switch is off, the page says Pro is not on sale yet')
  const builtPro = read('dist/using-slatebox/slatebox-pro/index.html')
  assert.equal(builtPro.includes('pay by card'), proCheckoutOn, 'the built Pro page carries the steps to buy only while pro-checkout is on')
  assert.equal(builtPro.includes('not on sale in your profile yet'), !proCheckoutOn, 'the built Pro page says Pro is not on sale only while pro-checkout is off')
  assert.match(pricing, /\(slatebox-pro\.md\)/, 'the pricing page links Slatebox Pro')
  const site = beside(process.env.SITE_DIR, ['../site', '../../slatebox-home'], 'plans/index.html')
  if (!site) {
    assert.notEqual(process.env.REQUIRE_SITE, '1', 'REQUIRE_SITE=1 and no marketing site found: set SITE_DIR')
    return console.log('SKIPPED: no marketing site beside the docs (set SITE_DIR)')
  }
  // The central pricing page holds the amounts the docs leave out: Pro, its credits, Business and the top-up margin.
  const text = read(join(site, 'plans/index.html')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase()
  for (const words of [...SITE_HEADLINE, ...PRO, ...BUSINESS]) assert.ok(text.includes(words.toLowerCase()), 'the site pricing page at ' + site + ' does not say ' + words)
  // the site keeps its own copy of the figures: it must be the same file
  const siteFigures = join(site, 'site/pro-figures.json')
  assert.ok(existsSync(siteFigures), 'the site has no site/pro-figures.json')
  // The site adds two site-only keys, held by its tests/integrations.mjs: integrations (which vendor apps are registered for
  // its "One click" gate) and pendingVendorApproval (which wait for the vendor). Every figure the two share must be equal.
  const { integrations: _registered, pendingVendorApproval: _pending, ...shared } = JSON.parse(read(siteFigures))
  assert.deepEqual(shared, FIGURES, 'the site\'s pro-figures.json differs from the docs\'')
  assert.ok(text.includes('plus 5%'), 'the site pricing page states the top-up margin ("plus 5%")')
  assert.ok(existsSync(join(site, '_redirects')) && /^\/pricing\/? \/plans\/ 301$/m.test(read(join(site, '_redirects'))), 'the site sends /pricing to /plans/, the page the docs link')
})

// No docs page states a price (owner, 2026-11-24): the amounts live on the central pricing page only, and the pages about
// money link it. A money amount, a percentage or a numbered allowance of Pro credits on any page fails. Money in a worked
// example (the $600 pilot budget a team splits) is the example's, not a price, and may stay where it says nothing of Slatebox.
const EXAMPLE_MONEY = new Set(['Examples/startup-experiments.md', 'Using-Slatebox/readme.md'])
// A worked example's money says nothing of Slatebox: a line that also names Pro (bare or not), credits, top-ups, Business,
// a balance, a price, a subscription, or a period (a month, a year, monthly, per person, /mo) is a price, example file or not.
const MONEY_WORDS = /\bPro\b|credits|top.?up|Business|balance|price|subscri|\b(a|per|each|every) (month|year|person|member|user|seat)\b|\bmonthly\b|\byearly\b|\bannual|\/\s?(mo|month|yr|year)\b/i
const NUMBER_WORDS = '(?:\\d[\\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|hundred|thousand|half a)'
const priceFigures = [
  [/[$€£¥]\s?\d/, 'a money amount', (file, line) => !(EXAMPLE_MONEY.has(file) && /\$\s?\d/.test(line) && !/[€£¥]\s?\d/.test(line) && !MONEY_WORDS.test(line))],
  [/\b(USD|EUR|GBP|CAD|AUD|NZD|CHF|JPY|INR)\s?\d|\d\s?(USD|EUR|GBP|CAD|AUD|NZD|CHF|JPY|INR)\b/, 'a money amount in a currency code'],
  [new RegExp('\\b' + NUMBER_WORDS + '\\s+(US |American |Canadian |Australian )?(dollars?|bucks|euros?|pounds?( sterling)?|cents?|pence)\\b', 'i'), 'a money amount in words'],
  [/\b\d+(\.\d+)?\s?%/, 'a percentage', (file, line) => !/zoom/i.test(line)],
  [new RegExp('\\b' + NUMBER_WORDS + '[\\s-]*(percent|per cent|pct)\\b', 'i'), 'a percentage in words'],
  [/\b\d[\d,]*\s+(AI\s+)?drafts\b|\bup to \d+ a day|\b\d+ a day for each/i, 'a number of drafts'],
  [/\b[\d,½]+\s+(participant-)?minutes of (voice|video)|[\d,]+ participant-minutes|\b[\d½]+ hours? of four-person/i, 'call hours or minutes'],
  [/two months free|\b(a|per|each) (person|member|user|seat|head),? (a|per|each) (month|year)\b|a member a (month|year)/i, 'a price'],
  // the free agent allowance's daily numbers (FIGURES.freeAgent) are the pricing page's too
  [/\b\d+ (free )?agent requests? a day\b|\b\d+ once you save your work\b|\b\d+ as a guest\b/i, 'a numbered free agent allowance'],
]
const prose = line => line.replace(/\]\([^)]*\)/g, '] ').replace(/https?:\/\/\S+/g, ' ') // a link's address is not prose (%20)
const priceHits = (file, text) => text.split('\n').map(prose).flatMap((line, index) => priceFigures
  .filter(([pattern, , allowed]) => pattern.test(line) && (!allowed || allowed(file, line)))
  .map(([, what]) => file + ':' + (index + 1) + ' ' + what + ': ' + line.trim().slice(0, 100)))
test('no docs page hardcodes a price, a margin or an allowance; the pages about money link the pricing page', () => {
  const found = [...docs, 'STYLE.md', 'readme.md'].flatMap(file => priceHits(file, read(file)))
  assert.deepEqual(found, [], 'state prices only on ' + PRICING_URL + ' and link it: "' + SEE_PRICING + '"')
  // the built pages, the search index and the agent index carry none either
  const built = ['dist/using-slatebox/pricing/index.html', 'dist/using-slatebox/slatebox-pro/index.html', 'dist/using-slatebox/top-ups/index.html', 'dist/using-slatebox/slatebox-business/index.html', 'dist/llms.txt'].map(read).join('\n')
  for (const words of [...PRO.slice(0, 2), ...BUSINESS, 'plus 5%', money(CREDITS.costDollars)]) assert.ok(!built.includes(words), 'a built page or the agent index states ' + words)
  for (const file of Object.keys(pages).filter(file => file.startsWith('Using-Slatebox/'))) if (file !== 'Using-Slatebox/own-keys.md') assert.ok(read(file).includes(SEE_PRICING), file + ' does not link ' + SEE_PRICING)
  // the guard itself catches the old words
  for (const old of ['Slatebox Pro is $5 a month or $50 a year (two months free).', '| AI drafting | About 180 drafts a month, up to 30 a day |', 'Pro credits hold 1,380 participant-minutes of voice.', 'at what the provider charges us plus 5%.', 'It costs $6 a person a month.', 'From $10, with or without Pro, a top-up.', '| Voice calls you start | About 5½ hours of four-person calls a month |', '5 a day for each person.',
    // round-1 review: words, currency codes, other currencies, percent words, per-user prices, /mo, a bare "Pro is $5"
    '5 dollars a month.', 'Five dollars a month.', 'USD 5 a month.', '10 USD a month.', '€6 per person per month.', '£6 a member a month.', 'plus five percent.', 'plus 5 percent.',
    'It costs $6 per user per month.', '$5/mo.', '$5/month.', '$5 monthly.', 'Slatebox Business is priced per member per month.'])
    assert.notDeepEqual(priceHits('Using-Slatebox/pricing.md', old), [], 'the guard misses: ' + old)
  // the worked-example files are no shelter for a price: a line that names Pro, a period or a price fails there too
  for (const old of ['Pro is $5 a month.', 'Slatebox Pro is $5.', 'The pilot costs $5/mo.', 'A team pays €6.'])
    assert.notDeepEqual(priceHits('Using-Slatebox/readme.md', old), [], 'the guard misses, in a worked-example file: ' + old)
  assert.deepEqual(priceHits('Examples/startup-experiments.md', 'Drag **Second $200** to **Concierge onboarding**.'), [], 'a worked example\'s budget is not a price')
  assert.deepEqual(priceHits('Using-Slatebox/readme.md', 'For a budget, try moving $200 of the $600 pilot from a newsletter placement to concierge onboarding.'), [], 'a worked example\'s budget is not a price')
  assert.deepEqual(priceHits('Using-Slatebox/pricing.md', 'Each member adds the same amount as Pro credits to the pool each month.'), [], 'plain words about Pro credits are not a price')
})

// The old promise is gone everywhere: Slatebox Pro is a subscription, so no page may say there are none. Pro is on sale
// now (owner, 2026-11-22: no notice period), so no page promises free amounts until an emailed date or a trial.
test('no docs page promises "no subscriptions", a free monthly amount for everyone, or free amounts until a date', () => {
  for (const file of docs) {
    const text = read(file)
    assert.doesNotMatch(text, /No feature or seat subscriptions|we will not add one|free amount each month|Free this month|Admin → Free budget/i, file + ' still describes the old free amounts')
    assert.doesNotMatch(text, /date we email|Until the date above|free trial|trial until/i, file + ' still promises free amounts until a switch date')
  }
})

// Slatebox Private (a dedicated server billed yearly by size) is replaced by Slatebox Business (owner, 2026-11-22): a team
// inside the shared Cloud, priced per member (owner, 2026-11-24), bought in the app once its checkout is on, by talking to us until then.
test('Slatebox Business replaces Slatebox Private, and is sold in the app or by talking to us', () => {
  const biz = read('Using-Slatebox/slatebox-business.md')
  // Restated (terms of 2026-11-30): on Cloud, single sign-on, SCIM 2.0 and the activity log are part of Business now, and
  // free on a self-hosted Slatebox from 2.2.1; own keys are optional (owner, 2026-11-26).
  for (const words of ['priced per member', 'plus tax where applicable', 'shared, fully managed', 'shared pool of AI and calls', 'same amount as Pro credits', 'Single sign-on, SCIM 2.0 and the activity log', 'part of Slatebox Business', 'free from version 2.2.1', 'Integrations, free for every team', 'Hands-on help for large teams', 'npx slatebox migrate --to cloud', 'Own keys are optional', BUSINESS_LINK, SEE_PRICING])
    assert.ok(biz.includes(words), 'slatebox-business.md does not say ' + words)
  // How to start (owner, 2026-11-24: Business is sold in the app). The steps to buy in the app are held by the
  // business-checkout switch, which may be on only once the app reports businessCheckout (its Business price IDs are set);
  // until then, and after, talking to us is a way in, with no "not on sale" and a link to the pricing page.
  const start = section(biz, 'How to start')
  const checkoutOn = JSON.parse(read('scripts/features.json'))['business-checkout']
  assert.equal(typeof checkoutOn, 'boolean', 'scripts/features.json switches business-checkout')
  assert.ok(!checkoutOn || FIGURES.business.businessCheckout === true, 'business-checkout is on, but the app does not report businessCheckout: its Business price IDs are not set')
  assert.match(start, /^How to start\n\n<!-- feature:business-checkout -->\nA team's owner or an admin buys Slatebox Business in the app[\s\S]*?\(https:\/\/app\.slatebox\.com\/business\?plan=monthly\)[\s\S]*?<!-- \/feature:business-checkout -->/, 'slatebox-business.md, How to start: the steps to buy in the app are held by the business-checkout switch')
  assert.match(start, /<!-- feature:!business-checkout -->\nTalk to us to choose Slatebox Business for your team/, 'slatebox-business.md, How to start: while the switch is off, talking to us is the action')
  assert.ok(start.includes(BUSINESS_LINK) && start.includes(SEE_PRICING), 'slatebox-business.md, How to start: links Talk to us about Business and See pricing')
  const builtBiz = read('dist/using-slatebox/slatebox-business/index.html')
  assert.equal(builtBiz.includes('app.slatebox.com/business?plan='), checkoutOn, 'the built Business page links the app\'s Business sheet only while business-checkout is on')
  for (const file of docs) assert.doesNotMatch(read(file), /not on sale in the app|Until it is, write to us|sold by talking to us for now/i, file + ': Business is for sale: say "Talk to us", not that it is not on sale')
  // Restated (terms of 2026-11-30): single sign-on, SCIM 2.0 and the activity log are on Cloud now, as part of Business, so
  // no page says they are not on Cloud yet or promises them for when they come, and none says they are free for every Cloud team.
  for (const file of [...docs, 'STYLE.md']) assert.doesNotMatch(read(file), /not on (Slatebox )?Cloud yet|when they come to Cloud|free when they come|Enterprise features, free for every team on Cloud anyway|audit log are not sold separately/i, file + ' says single sign-on and the activity log are not on Cloud, or free for every Cloud team')
  assert.match(read('Using-Slatebox/pricing.md'), /Slatebox Business[^\n]*single sign-on, SCIM 2\.0 and the activity log for the team/, 'pricing.md: Business includes single sign-on, SCIM 2.0 and the activity log')
  // the Business link is the app's (an email while the site's contact form is off), never a page that does not exist yet
  for (const file of docs) if (FIGURES.business.contactUrl.startsWith('mailto:')) assert.doesNotMatch(read(file), /slatebox\.com\/contact\//, file + ' links the contact form, which is not live')
  // Restated (owner, 2026-11-24: Business is sold in the app): the one buying link is the app's Business sheet, inside the
  // business-checkout switch; no page links Stripe or any other payment page.
  const outsideSwitch = biz.replace(/<!-- feature:business-checkout -->[\s\S]*?<!-- \/feature:business-checkout -->/g, '').replace(/<!--[\s\S]*?-->/g, '')
  assert.doesNotMatch(outsideSwitch, /app\.slatebox\.com\/(buy|business)|checkout/i, 'slatebox-business.md: the app\'s Business sheet is linked only inside the business-checkout switch')
  assert.doesNotMatch(biz, /stripe|app\.slatebox\.com\/buy/i, 'slatebox-business.md: no Stripe or other payment link')
  assert.equal(JSON.parse(read('scripts/redirects.json'))['/using-slatebox/slatebox-private/'], '/using-slatebox/slatebox-business/', 'the old Private address redirects to Business')
  const built = ['dist/using-slatebox/index.html', 'dist/using-slatebox/pricing/index.html', 'dist/search.json', 'dist/sitemap.xml', 'dist/llms.txt'].map(read).join('\n')
  assert.doesNotMatch(built, /Slatebox Private|\$6,000|\$24,000|\$60,000|dedicated server/i, 'a built page, the search index, the sitemap or the agent index still mentions Private')
  for (const file of [...docs, 'STYLE.md', 'readme.md']) {
    const text = read(file).replace(/Never "dedicated server", sizes, or "Slatebox Private"\./, '')
    assert.doesNotMatch(text, /Slatebox Private|slatebox-private\.md|dedicated server|\$6,000|Billed yearly by size|by size, never by person|No seat plans|feature:private/i, file + ' still describes Slatebox Private')
  }
  assert.ok(!('private' in JSON.parse(read('scripts/features.json'))), 'scripts/features.json has no Private switch')
})

test('top-ups, own keys and self-host say what builder A built', () => {
  const top = read('Using-Slatebox/top-ups.md'), keys = read('Using-Slatebox/own-keys.md'), host = read('Installation/self-host-costs.md')
  for (const words of ['card fee', 'a small margin', SEE_PRICING, 'smallest top-up', 'never expires', 'Refund my balance', '**Credits**', 'You do not need Pro to top up', 'Your Pro credits are used first if you have Slatebox Pro, then your balance']) assert.ok(top.includes(words), 'top-ups.md does not say ' + words)
  // Restated (owner, 2026-11-26; the app's own-keys.mjs): own keys work on every Slatebox server. On Cloud they are
  // optional, spend no Slatebox credits, need no Pro, and an own address must be public https; an administrator's off switches win.
  assert.match(keys, /^# Use your own keys$/m, 'own-keys.md: the title is Use your own keys, for every server')
  assert.match(keys.split('\n## ')[0], /Own AI and call keys work on every Slatebox server\.[\s\S]*On Slatebox Cloud they are optional/, 'own-keys.md: the intro says own keys work on every server and are optional on Cloud')
  for (const words of ['spends no Pro credits and no balance', 'needs no Slatebox Pro', 'public `https` address', "An administrator's off switches win", 'Add an AI key', 'Add a Daily key']) assert.ok(section(keys, 'On Slatebox Cloud').includes(words), 'own-keys.md, On Slatebox Cloud, does not say ' + words)
  // A person's or team's own Daily key needs the meter (the Credits tab and team keys show only where metered), and a
  // self-hosted Slatebox has none: its calls use the server's Daily account (owner, 2026-11-24).
  for (const words of ['**Credits**', 'DeepInfra', 'OpenAI-compatible', 'Daily', 'Remove', 'encrypted']) assert.ok(keys.includes(words), 'own-keys.md does not say ' + words)
  // Restated (feat/any-ai-selfhost): the image writes the operator's AI to settings.ai (ai-config.mjs).
  // Slatebox Pro and balances are Slatebox Cloud's only (owner, 2026-11-24): the self-host page says who pays, never how to meter.
  // Restated (owner, 2026-11-24, prices in one place): Daily's free allowance is Daily's figure and drifts, so the page links
  // Daily's pricing instead of stating "10,000" participant-minutes.
  for (const words of ['settings.ai', "[Daily's pricing](https://www.daily.co/pricing/)", 'Slatebox Pro exists only on Slatebox Cloud', 'needs Slatebox Pro']) assert.ok(host.includes(words), 'self-host-costs.md does not say ' + words)
  // Restated (owner, 2026-11-26): integrations are on in every self-hosted install, with no license and no fee.
  assert.match(host, /\| Integrations, such as outside agents \| Nobody\. They are on in every install, with no license\. \|/, 'self-host-costs.md: integrations cost nobody anything and need no license')
  assert.doesNotMatch(host, /on-prem|yearly fee|license from Slatebox/i, 'self-host-costs.md: no on-prem license or fee')
  assert.match(read('Installation/install-with-docker.md'), /\(self-host-costs\.md\)/, 'the Docker guide links the who-pays page')
  assert.match(read('Using-Slatebox/readme.md'), /\(pricing\.md\)/, 'the user guide links the pricing page')
})

// The old plans, in words a person reads. Software upgrades of a release kit and operation plans of the API are not plans.
// Slatebox Pro (owner, 2026-11-22) is one personal subscription, not a plan: pages say "Slatebox Pro" or "Pro credits".
// A bare "Pro" is for the pages about Pro and money only, and "subscription" for the Slatebox Pro page only.
const PRO_PAGES = ['Using-Slatebox/pricing.md', 'Using-Slatebox/slatebox-pro.md', 'Using-Slatebox/top-ups.md', 'Using-Slatebox/slatebox-business.md']
const named = line => line.replace(/Slatebox Pro\b|\bPro credits\b|Admin → Budget and Pro\*\*/g, '')
const banned = [
  [/\bPro\b(?![-/]Con)/, 'a bare "Pro"', (file, line) => !PRO_PAGES.includes(file) && /\bPro\b(?![-/]Con)/.test(named(line))],
  [/\bPro plans?\b|\bPro tier\b/i, 'the Pro plan'], [/\bTeam plans?\b/i, 'the Team plan'], [/\b(paid|free) (hosted )?plan\b/i, 'a plan'],
  [/\bplan chooser\b|\bPlans →|app\.slatebox\.com\/plans/i, 'the plan chooser'], [/\bguest (day )?pass|\bday pass/i, 'guest passes'],
  [/\bper seat\b/i, 'seats'], [/\$8\b|\$12\b/, 'the old prices'], [/\bupgrade (to|now|today)\b|\bget Pro now\b|\bunlock (AI|video|more|features)/i, 'upgrade prompts'],
  [/Compare (the )?plans/i, 'plan comparison'],
  [/\bsubscri/i, 'subscriptions', (file, line) => file !== 'Using-Slatebox/slatebox-pro.md' && /\bsubscri/i.test(line)],
  [/\b(AI|image|video|call) credits?\b/i, 'credits'], [/\btiers?\b/i, 'tiers'],
]
test('no docs page speaks of plans, passes, seats or upgrade prompts, and Pro is named as Slatebox Pro', () => {
  const found = []
  for (const file of docs) read(file).split('\n').forEach((line, index) => {
    for (const [pattern, what, hit] of banned) {
      if (!(hit ? hit(file, line) : pattern.test(line))) continue
      found.push(file + ':' + (index + 1) + ' ' + what + ': ' + line.slice(0, 100))
    }
  })
  assert.deepEqual(found, [])
})

test('Developers links to the app source on GitHub only when that repository answers anonymously', () => {
  let open = false
  try {
    execFileSync('git', ['-c', 'credential.helper=', '-c', 'core.askPass=/usr/bin/false', 'ls-remote', 'https://github.com/Slatebox/slatebox', 'HEAD'],
      {env: {...process.env, GIT_TERMINAL_PROMPT: '0', GIT_ASKPASS: '/usr/bin/false'}, stdio: 'pipe', timeout: 20000})
    open = true
  } catch {}
  const linked = /github\.com\/Slatebox\/slatebox[)\s#"]/.test(read('Developers/readme.md'))
  assert.equal(linked, open, open ? 'the app repository is public: link it' : 'the app repository is not public: do not link it')
})

// What the docs say about money must be what the app does (the metering in the app's feat/pricing branch).
test('the money claims match the app: own keys, images, the card fee, refunds, call limits and self-host settings', () => {
  const pricing = read('Using-Slatebox/pricing.md'), top = read('Using-Slatebox/top-ups.md')
  const keys = read('Using-Slatebox/own-keys.md'), host = read('Installation/self-host-costs.md')
  // Restated (feat/any-ai, connections.mjs): image search is always the built-in service, so it uses Pro credits,
  // then the balance. Image generation does too, unless the person chose for Generating images an own connection that
  // makes images (capabilities.images true); an own key saved before choices existed never makes images (fromLegacy).
  const ai = keys.split('\n').find(line => line.startsWith('| Your own AI')) || ''
  assert.doesNotMatch(ai, /image search/i, 'own-keys.md: own AI does not pay for image search')
  assert.doesNotMatch(keys, /Your (free amount|Pro credits) and your balance are left untouched\./, 'own-keys.md: images still use Pro credits and the balance')
  assert.match(keys, /Image search always uses the server's own image service/, 'own-keys.md: say image search always uses the server\'s own service, never an own AI key')
  assert.match(keys, /Image generation[^.]*unless you choose[^.]*makes images[^.]*\*\*Generating images\*\*/, 'own-keys.md: image generation is yours only with a connection that makes images, chosen for Generating images')
  // Images are not drafts (holds.mjs: a draft is kind ai): they use the month's AI of Pro credits.
  assert.doesNotMatch(pricing, /each image search and each image generation is one draft/i, 'pricing.md: images are not drafts')
  assert.doesNotMatch(pricing, /\| AI drafting and image search \|/, 'pricing.md: image search is not in the 30 drafts a day')
  assert.match(pricing, /Image search and image generation use the month's AI from your Pro credits, not the daily count/, 'pricing.md: images use the month\'s AI of Pro credits')
  // The dialog shows the card fee on its own line (ledger.mjs cardFeeCents); the docs give no example amounts.
  assert.match(top, /the dialog shows the whole amount: the balance you add, and the card fee on its own line/, 'top-ups.md: the dialog shows the card fee on its own line')
  // A refund waits while the balance is in use. The docs carry no former-subscriber notice (greenfield).
  assert.doesNotMatch(top, /refunded to your card at any time/, 'top-ups.md: the refundable part is not fixed')
  assert.doesNotMatch(top, /former subscriber|1\.5 times/i, 'top-ups.md: no former-subscriber notice')
  assert.match(top, /while a call or a request is being paid from it/, 'top-ups.md: a refund waits while the balance is in use')
  // Call limits apply to calls we pay for; an own Daily key has Daily's limits (calls.mjs, own-keys.md).
  assert.doesNotMatch(pricing, /## Limits on every call/, 'pricing.md: the limits are not on every call: own Daily keys have none of ours')
  assert.doesNotMatch(pricing, /Everyone sees a notice 2 minutes before a call ends\./, 'pricing.md: the 3-hour end has no notice')
  // Self-host: no meter to turn on, no budget page, no payments (owner, 2026-11-24); own keys need the encryption key.
  assert.doesNotMatch(host, /metering|Budget and Pro|top-?ups?|Stripe/i, 'self-host-costs.md: a self-hosted Slatebox has no meter, budget or payments to set up')
  assert.match(host, /SLATEBOX_KEY_ENCRYPTION_KEY/, 'self-host-costs.md: own keys need the encryption key')
})

// Every subscription was canceled with no conversion and no balance, so there is nothing for a
// former subscriber to read: the top-ups page carries no hidden former-subscribers anchor either.
test('the top-ups page has no former-subscribers anchor', () => {
  const legacy = JSON.parse(read('scripts/legacy-routes.json'))
  assert.ok(!Object.values(legacy).flat().includes('former-subscribers'), 'scripts/legacy-routes.json keeps a former-subscribers anchor')
  assert.doesNotMatch(read('dist/using-slatebox/top-ups/index.html'), /id="former-subscribers"/, 'the built top-ups page has a former-subscribers anchor')
})

// The image accepts SLATEBOX_KEY_ENCRYPTION_KEY (self-host configure.mjs: 32 bytes of base64, written to
// the app's environment only), so the install page lists it and no page says the image refuses it.
test('the image takes SLATEBOX_KEY_ENCRYPTION_KEY, and the docs say so', () => {
  const install = read('Installation/install-with-docker.md')
  assert.match(install, /^\| `SLATEBOX_KEY_ENCRYPTION_KEY` \|.*openssl rand -base64 32/m, 'install-with-docker.md: the Options table lists the key and how to make it')
  for (const file of docs) assert.doesNotMatch(read(file), /does not accept that variable|runs without own keys/, file + ': the image accepts SLATEBOX_KEY_ENCRYPTION_KEY')
})

// Restated (owner, 2026-11-26, replacing the self-hosted-only rule of 2026-11-22): own AI and call keys work on every
// Slatebox server. Slatebox Cloud accepts them, optional, and a request on one spends no Slatebox credits. So no sentence may
// say own keys are for a self-hosted Slatebox only, that Cloud refuses or does not offer them, or that nobody brings one there.
const OWN_KEYS_SELF_HOSTED_ONLY = [
  /own (AI (and|or) call )?keys are for self-hosted/i,
  /(connections|keys|own AI) (are|is) for self-hosted Slatebox( only)?/i,
  /for self-hosted Slatebox only/i,
  /Nobody brings (their|your) own (AI |call )?key/i,
  /No own keys on (Slatebox )?Cloud/i,
  /Not offered: own AI/i,
  /Cloud (answers `?403`?|refuses)|refuses? levels `me`/i,
  /nobody has personal or team connections/i,
]
const sentences = text => text.replace(/<!--[\s\S]*?-->/g, ' ').split(/(?<=[.!?])\s+|\n+/)
test('no page says own AI or call keys are for a self-hosted Slatebox only, or refused on Slatebox Cloud', () => {
  const found = []
  for (const file of [...docs, 'STYLE.md', 'readme.md'])
    for (const sentence of sentences(read(file)))
      for (const pattern of OWN_KEYS_SELF_HOSTED_ONLY) if (pattern.test(sentence)) found.push(file + ': ' + sentence.trim().slice(0, 140))
  assert.deepEqual(found, [])
  for (const file of [...docs, 'STYLE.md', 'readme.md']) assert.ok(!read(file).includes(OLD_REFUSAL), file + ' quotes the old Cloud refusal')
  // the guard itself catches the old words
  for (const old of ['Own AI and call keys are for self-hosted Slatebox.', 'Nobody brings their own AI or call key on Cloud: own keys are for self-hosted Slatebox, where they are free.', 'Personal and team connections are for self-hosted Slatebox only.', '**No own keys on Cloud.**', '| Not offered: own AI is for self-hosted Slatebox |', 'Slatebox Cloud answers `403` to adding, changing, choosing or testing them.', 'So on Cloud, `update_ai_settings` and `check_ai_connection` refuse levels `me` and `team`.', 'On Slatebox Cloud, only the last two apply: nobody has personal or team connections there.'])
    assert.ok(OWN_KEYS_SELF_HOSTED_ONLY.some(p => p.test(old)), 'the guard misses: ' + old)
  // the pages that speak of Cloud money say own keys are optional there, and mcp.md quotes the app's listing line
  for (const [file, words] of [['Using-Slatebox/slatebox-pro.md', 'your own AI or call key is optional'], ['Using-Slatebox/slatebox-business.md', 'Own keys are optional'], ['Using-Slatebox/choose-your-ai.md', 'your own connections are optional'], ['Developers/SlateboxAPI/mcp.md', LISTING]])
    assert.ok(read(file).includes(words), file + ' does not say ' + words)
  assert.doesNotMatch(read('Developers/SlateboxAPI/mcp.md'), /so is AI on your own key|AI on your own key is free|AI comes with Slatebox Pro; a self-hosted Slatebox can use its own AI key/i, 'mcp.md: an old listing line')
})

// Integrations and outside agents (MCP, CLI, API) are free everywhere (owner, 2026-11-26): no Slatebox Pro, Business, on-prem
// license or fee, on Cloud or on any self-hosted install. The app's enterprise/ license allows free use in any install.
const AGENTS_GATED = [
  /on-prem licen[cs]e/i,
  /every feature but one/i,
  /(inviting|invite) (outside )?agents?[^.]*(comes? with|part of|needs?|with) Slatebox (Pro|Business)/i,
  /(outside[- ]agent connections|outside agents|integrations)[^.]*(needs? an? |unlock with|switch(es|ed)? on with)[^.]*licen[cs]e/i,
  /switched off[^.]*until[^.]*licen[cs]e/i,
  /402 pro_required/,
  /except outside-agent connections/i,
]
test('no page says integrations or outside agents need Slatebox Pro, Business or a license', () => {
  const found = []
  for (const file of [...docs, 'STYLE.md', 'readme.md'])
    for (const sentence of sentences(read(file)))
      for (const pattern of AGENTS_GATED) if (pattern.test(sentence)) found.push(file + ': ' + sentence.trim().slice(0, 140))
  assert.deepEqual(found, [])
  for (const old of ['**Outside agents** (GitHub, Linear, Exa) unlock with an on-prem license.', 'On Slatebox Cloud, inviting agents is part of Slatebox Pro, and of Slatebox Business for every member.', 'Outside-agent connections are in the image, switched off, until an on-prem license from Slatebox switches them on.', 'Without it they answer `402 pro_required`.', 'It is MIT-licensed and open source, except outside-agent connections.', 'On Cloud, every feature but one is free.'])
    assert.ok(AGENTS_GATED.some(p => p.test(old)), 'the guard misses: ' + old)
  for (const [file, words] of [['Using-Slatebox/invite-agents.md', 'Inviting agents is free for everyone'], ['Installation/self-hosting.md', 'free, with no license'], ['Developers/readme.md', 'a self-hosted install needs no key or license for it'], ['Developers/SlateboxAPI/agents-on-the-canvas.md', 'It is free, with no Slatebox Pro, Business or license']])
    assert.ok(read(file).includes(words), file + ' does not say ' + words)
})

test('own keys and the MCP listing line are as the app has them', t => {
  const app = appCheckout('web/app/imports/api/common/own-keys.mjs')
  if (!app) {
    assert.notEqual(process.env.REQUIRE_APP, '1', 'REQUIRE_APP=1 and no app checkout with own-keys.mjs found: set APP_DIR')
    return t.skip('no app checkout beside the docs (set APP_DIR): own keys and the listing line were not compared with the app')
  }
  const source = read(join(app, 'web/app/imports/api/common/own-keys.mjs'))
  assert.match(source, /work on every\s+(\/\/\s*)?Slatebox server/, 'the app at ' + app + ': own-keys.mjs does not say own keys work on every Slatebox server, as the docs say')
  assert.ok(!source.includes(OLD_REFUSAL), 'the app at ' + app + ' still refuses own keys on Cloud, which the docs no longer say')
  // The MCP package's README carries the listing line whole. The app's root README (rewritten for its first screen,
  // app 6a767b6c4, 2026-12-05) says it under "The agent costs money to run." without the opening "The canvas is free."
  // (its hero says that already), so it must carry the rest of the line word for word.
  assert.ok(read(join(app, 'packages/slatebox-mcp/README.md')).includes(LISTING), app + '/packages/slatebox-mcp/README.md does not carry the listing line the docs quote')
  const rest = LISTING.replace(/^The canvas is free\. /, '')
  assert.notEqual(rest, LISTING, 'the listing line no longer opens with "The canvas is free."')
  assert.ok(read(join(app, 'README.md')).includes(rest), app + '/README.md does not carry the listing line the docs quote (after "The canvas is free.")')
})

// THE FREE AGENT ALLOWANCE (owner, 2026-11-30: "yes free agent allowance for everyone"; the app's
// web/app/server/metering/agent-allowance.mjs, its figures in scripts/pro-figures.json freeAgent). On Slatebox Cloud everyone
// without Pro credits, guests included, gets a few agent requests a day: a guest a few, more once they save their work, more
// again once they confirm their email; past them, Slatebox Pro, a balance or an own key. The docs say "a few" and link the
// pricing page, which states the numbers; no page still says the agent does not run at all without Pro or a balance.
test('the free agent allowance: a few agent requests a day on Cloud, the numbers on the pricing page only', () => {
  const fa = FIGURES.freeAgent
  assert.ok(fa && [fa.guestPerDay, fa.unconfirmedPerDay, fa.memberPerDay].every(n => Number.isInteger(n) && n > 0) && fa.guestPerDay < fa.unconfirmedPerDay && fa.unconfirmedPerDay < fa.memberPerDay,
    'scripts/pro-figures.json: freeAgent (the app\'s scripts/pro-figures.mjs) gives a guest, a saved account and a confirmed member their requests a day, each more than the last')
  const pricing = read('Using-Slatebox/pricing.md')
  const day = section(pricing, 'Free agent requests every day')
  assert.ok(day, 'pricing.md has a "Free agent requests every day" section')
  for (const words of ['everyone without Pro credits gets a few agent requests a day', 'saving your work brings more at once', 'confirming your email brings more again', SEE_PRICING,
    'asking the agent on a slate, drawing on the canvas, board drafts and their conversations, and custom shapes', 'Slatebox Live', 'start again at 00:00 UTC',
    'Slatebox Pro, a balance or your own key', 'with no count', 'On a self-hosted Slatebox there is no meter'])
    assert.ok(day.includes(words), 'pricing.md, Free agent requests every day, does not say: ' + words)
  assert.match(pricing, /On Slatebox Cloud everyone, guests included, gets a few \[free agent requests a day\]\(#free-agent-requests-every-day\); past them, the agent and calls you start come with Slatebox Pro/, 'pricing.md: a few free agent requests a day, then Pro or a balance')
  assert.match(read('Using-Slatebox/slatebox-pro.md'), /without Pro everyone still gets \[a few free agent requests a day\]\(pricing\.md#free-agent-requests-every-day\)/, 'slatebox-pro.md: without Pro, a few free agent requests a day')
  // the old words: the agent needs Pro or a balance outright
  const OLD = [/Without Pro or a balance, AI does not run/, /^Only the agent and the calls you start cost money\. On Slatebox Cloud they come with Slatebox Pro, or from a balance you top up\./m,
    /Slatebox Cloud is free\. AI and calls come with Slatebox Pro/, /(^|\. )AI drafts and calls you start come with Slatebox Pro, or from a balance\./m, /without them, AI comes with Slatebox Pro credits and top-ups/,
    /without them, the agent and calls come with Slatebox Pro credits and top-ups/, /(^|\. )On Slatebox Cloud, agent features come with Slatebox Pro/m]
  for (const file of docs) for (const old of OLD) assert.doesNotMatch(read(file), old, file + ' says the agent needs Slatebox Pro or a balance, with no word of the free agent requests a day')
  // the guard catches a numbered free agent allowance and lets "a few" through
  assert.notDeepEqual(priceHits('Using-Slatebox/pricing.md', '15 free agent requests a day once you confirm your email.'), [], 'the guard misses a numbered free agent allowance')
  assert.deepEqual(priceHits('Using-Slatebox/pricing.md', 'Everyone gets a few free agent requests a day.'), [], '"a few" is not a number')
  // the central pricing page states the app's numbers
  const site = beside(process.env.SITE_DIR, ['../site', '../../slatebox-home'], 'plans/index.html')
  if (!site) {
    assert.notEqual(process.env.REQUIRE_SITE, '1', 'REQUIRE_SITE=1 and no marketing site found: set SITE_DIR')
    return console.log('SKIPPED: no marketing site beside the docs (set SITE_DIR)')
  }
  const text = read(join(site, 'plans/index.html')).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  assert.ok(text.includes(fa.memberPerDay + ' free agent requests a day once you confirm your email, ' + fa.unconfirmedPerDay + ' once you save your work, and ' + fa.guestPerDay + ' as a guest'),
    'the site pricing page at ' + site + ' does not state the app\'s free agent requests a day')
})

// THE CLAIM SWITCHES (posture 2026-12-14 claims P2-3; the site's claimSwitchProblems, ported in scripts/claim-switches.mjs).
// scripts/pro-figures.json says what is off on Slatebox Cloud (Classroom rosters and grades, agents editing directly, the
// phone store links) and how long the Live try is; no docs page may say otherwise, and a page that lists the Classroom
// roster and grade tools says, in that section, that they work only on a self-hosted Slatebox with Classroom on.
test('no docs page claims what the figures switch off on Slatebox Cloud (claimSwitchProblems)', () => {
  const found = []
  for (const file of [...docs, 'readme.md']) for (const problem of claimSwitchProblems(read(file), FIGURES)) found.push(file + ': ' + problem)
  assert.deepEqual(found, [])
})

test('mcp.md hedges the Classroom roster and grade tools, and the hedge is what lets them through', () => {
  assert.equal(FIGURES.classroom.enabled, false, 'Classroom is off on Cloud in the figures (if it turns on, drop the hedge and this test)')
  const page = read('Developers/SlateboxAPI/mcp.md')
  const hedge = 'Google Classroom rosters and grades work only on a self-hosted Slatebox whose admin turns Classroom on, not on Slatebox Cloud.'
  assert.ok(section(page.replace(/^### /gm, '## '), 'More typed tools').includes(hedge), 'mcp.md, More typed tools: the Classroom hedge sits above the table')
  assert.ok(HEDGE(hedge))
  // without the hedge, the rows for import_classroom_class and send_classroom_grades are refused
  const bare = claimSwitchProblems(page.replace(hedge, ''), FIGURES)
  assert.ok(bare.some(p => p.includes('import_classroom_class')), 'without the hedge, bringing a Google Classroom class in is refused')
  assert.ok(bare.some(p => p.includes('send_classroom_grades')), 'without the hedge, sending scores to Google Classroom is refused')
  // a hedge covers its own section only
  assert.notDeepEqual(claimSwitchProblems('## A\n\n' + hedge + '\n\n## B\n\nSend scores to Google Classroom as grades.', FIGURES), [])
})

test('the ported rules refuse what the site refuses, and the docs additions (classes brought in, the Live try)', () => {
  const off = {classroom: {enabled: false, gradePassback: false}, agentsEditDirectly: false, live: {tryMinutes: 10}, mobile: {appStoreUrl: null, playStoreUrl: null}}
  for (const bad of ['Send check scores to its grade column.', 'Slatebox sends scores to Google Classroom.', 'Bring a Google Classroom class into Slatebox.',
    'Import rosters from Google Classroom in one click.', 'Agents edit directly on every slate.', 'Start a 5-minute try of Live.', 'Download on the App Store.', 'Get it on Google Play.'])
    assert.notDeepEqual(claimSwitchProblems(bad, off), [], 'missed: ' + bad)
  for (const ok of ['Share to Classroom works everywhere.', 'Slatebox has no gradebook.', 'Start a 10-minute try of Live.',
    'Agents edit directly only on a self-hosted Slatebox whose admin turns it on.'])
    assert.deepEqual(claimSwitchProblems(ok, off), [], 'refused: ' + ok)
  assert.notDeepEqual(claimSwitchProblems('Start a 10-minute try of Live.', {...off, live: {tryMinutes: 0}}), [], 'no try at all while tryMinutes is 0')
  // the edit-directly hedge covers its page: agent-suggestions.md says it once, in Let one agent edit directly
  const suggestions = read('Using-Slatebox/agent-suggestions.md')
  const editHedge = 'The switch is there only on a self-hosted Slatebox whose admin turns it on, with `settings.public.agents.editDirectly: true`, not on Slatebox Cloud.'
  assert.ok(suggestions.includes(editHedge), 'agent-suggestions.md says the Edit directly switch is self-hosted only, not on Cloud')
  assert.notDeepEqual(claimSwitchProblems(suggestions.replace(editHedge, ''), FIGURES), [], 'without that sentence, the page\'s "edit directly" is refused')
  const on = {classroom: {enabled: true, gradePassback: true}, agentsEditDirectly: true, live: {tryMinutes: 10}, mobile: {appStoreUrl: 'x', playStoreUrl: 'y'}}
  assert.deepEqual(claimSwitchProblems('Bring a Google Classroom class into Slatebox. Send scores to Google Classroom as grades. Agents edit directly.', on), [])
})

test('the docs copy of the figures carries the app\'s stored Live try (10 minutes, stored), not the code default', () => {
  assert.equal(FIGURES.live.tryMinutes, 10, 'scripts/pro-figures.json: live.tryMinutes is the value Cloud stores (npm run figures:sync with the app beside the docs)')
  assert.match(FIGURES.sources['live.tryMinutes'], /^stored: /, 'the try minutes come from the app\'s pro-figures-stored.json, read by scripts/app-figures.mjs')
})
