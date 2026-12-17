// The self-host page leads with the one-command installer, for people and agents, and keeps
// Slatebox untethered from any AI provider. node --test scripts/check-installer-docs.mjs
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, readdirSync as fsReaddir, statSync as fsStat} from 'node:fs'
const require_fs = () => ({readdirSync: fsReaddir, statSync: fsStat})

const page = readFileSync(new URL('../Installation/install-with-docker.md', import.meta.url), 'utf8')
const body = page.replace(/^---\n[\s\S]*?\n---\n/, '')
const front = page.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? ''
const section = heading => body.split(/^## /m).find(s => s.startsWith(heading + '\n')) ?? ''
const headings = [...body.matchAll(/^## (.+)$/gm)].map(m => m[1])

test('the first command on the page is the installer', () => {
  const first = body.match(/```[^\n]*\n([\s\S]*?)```/)?.[1].trim()
  // Restated (owner, 2026-11-24: "the pages that talk about self hosting should now show this one command"): the first
  // command is npx slatebox install, which gives a team address; your own domain is the next section after the agent's.
  assert.equal(first, 'npx slatebox install')
  assert.equal(headings[0], 'Install with one command')
  assert.equal(headings[1], 'Let an agent install it')
  assert.equal(headings[2], 'Your own domain')
  assert.match(body, /https:\/\/<name>\.slatebox\.team/)
  // Restated (owner decision 2026-11-24): nobody can sign up on a new self-hosted Slatebox until its first admin uses the
  // one-time setup link the installer prints; the old "create your account right away" race is gone.
  assert.match(body, /one-time setup link/, 'the guide says the first account comes from the setup link')
  assert.match(body, /Nobody can sign up before that/)
  assert.match(body, /slatebox setup-link/)
  assert.doesNotMatch(body, /create your account right away|anyone who has the address can sign up/)
})

test('your own domain is the upgrade: --domain, your own proxy, --local and your own tunnel', () => {
  const part = section('Your own domain')
  for (const flag of ['--team-address', '--domain', '--url', '--local', '--sso']) assert.ok(part.includes(flag), flag)
  assert.match(part, /### Your own tunnel/)
  assert.match(part, /SLATEBOX_TUNNEL_TOKEN/)
  assert.match(part, /--env-file/, 'the tunnel token is passed in a file, never on the command line')
  assert.doesNotMatch(part, /-e SLATEBOX_TUNNEL_TOKEN/)
})

test('Team addresses: how the tunnel works, the release numbers, rename, rotate, release, abuse and how to leave', () => {
  const page = readFileSync(new URL('../Installation/team-addresses.md', import.meta.url), 'utf8')
  assert.match(page, /^feature: self-host$/m)
  assert.equal(page.replace(/^---\n[\s\S]*?\n---\n/, '').match(/```[^\n]*\n([\s\S]*?)```/)?.[1].trim(), 'npx slatebox install --team-address acme')
  // Restated (owner decision 2026-12-01, team-address reuse guard): an address that stays offline is suspended after
  // 24 hours and held for its owner, released only after 120 days with an email, and a name is never given to another
  // account (the old 60/90-day release and the 30-day hold after a release are gone).
  for (const words of ['connects out to Cloudflare', 'Your address is public; your slates are not', '24 hours', 'suspended', '451', '120 days', 'the owner gets an email', 'never given to another account', 'up to 3', '100 MB', 'abuse@slatebox.com', 'slatebox rename', 'slatebox address rotate', 'slatebox address release', '--domain', 'your own Cloudflare account', 'one-time setup link', 'Nobody can sign up before that', 'slatebox setup-link']) assert.ok(page.includes(words), words)
  assert.doesNotMatch(page, /create your account right away|anyone who has the address can sign up/)
  assert.match(readFileSync(new URL('../Installation/self-hosting.md', import.meta.url), 'utf8'), /\(team-addresses\.md\)/, 'the short page links Team addresses')
})

test('the install section has a tab for each target', () => {
  const part = section('Install with one command')
  for (const label of ['Docker', 'Remote server', 'Kubernetes', 'Files only']) assert.match(part, new RegExp('^```sh ' + label + '$', 'm'), 'tab ' + label)
  assert.match(part, /install ssh /)
  assert.match(part, /install k8s /)
  assert.match(part, /install export --format/)
})

test('agents get the brief, a plan before a yes, and the exit codes', () => {
  const part = section('Let an agent install it')
  assert.match(part, /agent-prompt/)
  assert.match(part, /plan --answers slatebox\.yaml --json/)
  assert.match(part, /install --answers slatebox\.yaml --yes --json/)
  for (const code of [0, 2, 3, 4, 5, 6, 7]) assert.match(part, new RegExp('^\\| ' + code + ' \\|', 'm'), 'exit ' + code)
  assert.match(front, /^agentPrompt:/m, 'the page has its own agent prompt')
  assert.match(front, /agent-prompt/)
  assert.match(front, /no default AI provider/)
})

test('the AI step names no default and keeps keys out of flags and files', () => {
  const part = section('Choose the AI when you install')
  assert.match(part, /never picks one/)
  assert.match(part, /--ai none/)
  for (const kind of ['openai', 'anthropic', 'deepinfra', 'ollama', 'lmstudio', 'openai-compatible']) assert.ok(part.includes('`' + kind + '`'), kind)
  for (const spec of part.matchAll(/--ai-provider "([^"]+)"|ai add "([^"]+)"/g)) {
    const key = (spec[1] || spec[2]).match(/key=([^,]+)/)?.[1]
    if (key) assert.match(key, /^(env:[A-Z_]+|file:.+|prompt)$/, 'a key is a reference: ' + key)
  }
})

test('the page says where the key encryption key lives on each target', () => {
  const part = section('Where the encryption key lives')
  for (const where of ['~/.slatebox/installs/<name>/secrets.env', '/opt/slatebox/secrets.env', '<name>-env']) assert.ok(part.includes(where), where)
  assert.match(part, /Backups do not contain it/)
  assert.match(part, /--new-encryption-key/)
})

test('upgrade, back up and move each start with the installer', () => {
  assert.match(section('Upgrade'), /^```sh Shell\nnpx slatebox upgrade/m)
  assert.match(section('Back up and restore'), /npx slatebox backup/)
  const move = section('Move to another server')
  assert.match(move, /secrets\.env/)
  assert.match(move, /npx slatebox restore/)
})

// The guide is held until the installer and the image are published (scripts/features.json "self-host"). While it is
// held, it and the single sign-on guide have no page of their own: their addresses redirect to the coming-soon page,
// and no built page, search entry, sitemap or agent index names them. Switching it on reverses all of that.
//   (after npm run build)
test('the install guide is built only while the self-host switch is on', () => {
  const on = JSON.parse(readFileSync(new URL('./features.json', import.meta.url), 'utf8'))['self-host'] === true
  const dist = file => new URL('../dist/' + file, import.meta.url)
  const built = file => { try { return readFileSync(dist(file), 'utf8') } catch { return '' } }
  for (const file of ['Installation/install-with-docker.md', 'Installation/single-sign-on.md']) {
    assert.match(readFileSync(new URL('../' + file, import.meta.url), 'utf8'), /^feature: self-host$/m, file + ' is held by the self-host switch')
  }
  const index = ['llms.txt', 'search.json', 'sitemap.xml'].map(built).join('\n')
  for (const url of ['installation/install-with-docker/', 'installation/single-sign-on/']) {
    const page = built(url + 'index.html')
    if (on) { assert.ok(page && !page.includes('http-equiv="refresh"'), url + ' is built'); continue }
    assert.ok(page.includes('<meta http-equiv="refresh" content="0; url=/installation/self-hosting/">'), url + ' redirects to the coming-soon page while held')
    assert.ok(!index.includes(url) && !index.includes(url.replace('installation/', 'Installation/').replace(/\/$/, '')), url + ' is in an index while held')
  }
  // The same address carries the coming-soon text while held, and the short install page once published.
  const soon = built('installation/self-hosting/index.html')
  if (on) {
    assert.doesNotMatch(soon, /coming soon|being published/i, 'no stand-in text once the guide is published')
    assert.match(soon, />npx slatebox install</, 'the short page leads with npx slatebox install')
  } else {
    // Restated (owner decision 2026-11-24): the held page says the installer is being published, never "coming soon".
    assert.match(soon, /The installer is being published/)
    assert.doesNotMatch(soon, /coming soon/i)
  }
})

// "Run your own Slatebox" (Installation/self-hosting.md) is the short page: what you get, `npx slatebox` on the
// machine of your choice, or ask your agent through the Slatebox MCP, what you need, and a link to troubleshooting.
// Its published text sits between <!-- feature:self-host --> markers; the coming-soon text only while the switch is off.
const shortPage = readFileSync(new URL('../Installation/self-hosting.md', import.meta.url), 'utf8')
const kept = (text, on) => text.replace(/<!-- feature:(!?[a-z][a-z0-9-]*) -->([\s\S]*?)<!-- \/feature:\1 -->/g, (whole, spec, inner) => (spec.startsWith('!') ? !on : on) ? inner : '')

test('Run your own Slatebox, published: short, npx slatebox first, the MCP route, requirements, troubleshooting', () => {
  assert.doesNotMatch(shortPage.match(/^---\n([\s\S]*?)\n---\n/)[1], /^feature:/m, 'the page has an address whichever way the switch is set')
  const on = kept(shortPage, true)
  const body = on.replace(/^---\n[\s\S]*?\n---\n/, '')
  assert.doesNotMatch(on, /coming soon|not published yet|being published/i)
  // Restated (owner, 2026-11-24): the one command is npx slatebox install, what you get is the team address, and your
  // own domain is the upgrade path.
  assert.equal(body.match(/```[^\n]*\n([\s\S]*?)```/)?.[1].trim(), 'npx slatebox install')
  assert.deepEqual([...body.matchAll(/^## (.+)$/gm)].map(m => m[1]), ['What you get', 'Install', 'Your own domain', 'Or ask your agent', 'What you need'])
  for (const words of ['https://<name>.slatebox.team', 'HTTPS', 'Live collaboration', 'Starts on boot', 'one-time setup link', 'Nobody can sign up before that', 'slatebox setup-link', '--domain']) assert.ok(body.includes(words), words)
  assert.doesNotMatch(body, /create your account right away|anyone who has the address can sign up/)
  assert.ok(body.split(/\s+/).filter(Boolean).length < 450, 'short: under 450 words')
  assert.match(body, /--dry-run/)
  assert.match(body, /Connect an assistant\]\(\.\.\/Developers\/SlateboxAPI\/mcp\.md\)/)
  assert.match(body, /\(install-with-docker\.md#troubleshooting\)/)
  assert.match(body, /Single sign-on, free/)
  // Restated (owner, 2026-11-26: integrations are free everywhere): outside agents are free on every install, with no license.
  assert.match(body, /\*\*Outside agents\*\* \(GitHub, Linear, Exa\), free, with no license\./)
  assert.doesNotMatch(body, /on-prem licen[cs]e/)
  assert.doesNotMatch(body, /\$\d/, 'no prices: the pricing page holds them')
  assert.match(on, /^agentPrompt:/m)
})

// Restated (owner decision 2026-11-24): held, the page says the installer is being published, and never "coming soon".
test('Run your own Slatebox, held: the installer is being published, use Slatebox Cloud, and no npx slatebox command', () => {
  const off = kept(shortPage, false)
  assert.match(off, /The installer is being published/)
  assert.match(off, /use Slatebox Cloud\]\(https:\/\/app\.slatebox\.com\/start\)/)
  assert.doesNotMatch(off, /coming soon/i)
  assert.doesNotMatch(off, /\$\d/, 'no prices: the pricing page holds them')
  assert.doesNotMatch(off, /npx slatebox/)
})

// Restated (owner decision 2026-11-24, round-2 review finding 4): "coming soon" is gone from every page, whichever
// way the self-host switch is set (Developers/readme.md's table link said it while held).
test('no page says "coming soon" about self-hosting, held or published', () => {
  const {readdirSync, statSync} = require_fs()
  const walk = dir => readdirSync(dir).flatMap(name => statSync(dir + '/' + name).isDirectory() ? walk(dir + '/' + name) : [dir + '/' + name])
  const root = new URL('..', import.meta.url).pathname
  const pages = ['Using-Slatebox', 'Examples', 'Developers', 'Installation'].flatMap(dir => walk(root + dir)).filter(file => file.endsWith('.md'))
  pages.push(root + 'readme.md')
  const found = pages.filter(file => /coming soon/i.test(readFileSync(file, 'utf8'))).map(file => file.slice(root.length))
  assert.deepEqual(found, [])
  const dev = readFileSync(new URL('../Developers/readme.md', import.meta.url), 'utf8')
  assert.match(kept(dev, false), /\[Being published: use Slatebox Cloud until then\]\(\.\.\/Installation\/self-hosting\.md\)/)
})

test('Phones for your own server: free, an https address, pairing at /mobile, invite-only by default, every way to stop access', () => {
  const read = name => readFileSync(new URL('../Installation/' + name, import.meta.url), 'utf8')
  const phones = read('phones-for-your-own-server.md')
  for (const words of ['free', '/mobile', '--mobile on', '--signup invite', 'slatebox phones on', 'slatebox phones off', 'slatebox phones qr', 'slatebox phones status', 'Admin** › **Phones', 'Account** › **Devices', 'slatebox tunnel off', '421', '1033', '530', '7844', 'Cloudflare Access', 'SLATEBOX_URL']) assert.ok(phones.includes(words), words)
  const tunnel = read('own-cloudflare-tunnel.md')
  for (const words of ['--cloudflare-tunnel <hostname>', '--cloudflare-tunnel-token-file', '--cloudflare-api-token-env', 'used once', 'never saved', 'HTTP Host Header', 'localhost:7070', 'slatebox tunnel status', 'slatebox tunnel token', 'SLATEBOX_SSO_ADMIN_PUBLIC']) assert.ok(tunnel.includes(words), words)
  assert.doesNotMatch(tunnel, /SLATEBOX_TUNNEL_TOKEN=\S/, 'no token in a command line')
  // The approved disclosure (owner 2026-12-01), word for word, wherever a tunnel is explained.
  const disclosure = 'HTTPS ends at Cloudflare; your slates, files and database stay on your server.'
  for (const name of ['own-cloudflare-tunnel.md', 'what-stays-on-your-server.md']) assert.ok(read(name).includes(disclosure), name)
  assert.match(read('phones-on-a-private-network.md'), /private certificate authority/)
  // The Cloudflare Access bypass recipe stays unpublished until it is checked on a test zone.
  for (const name of readdirSync(new URL('../Installation/', import.meta.url))) assert.doesNotMatch(read(name), /bypass|service token/i, name)
  for (const flag of ['SLATEBOX_MOBILE', 'SLATEBOX_SIGNUP', 'SLATEBOX_SSO_ADMIN_PUBLIC']) assert.ok(section('Options').includes('`' + flag + '`'), flag)
  assert.match(front, /--mobile/)
  assert.match(front, /--cloudflare-tunnel <hostname>/)
})

// posture 2026-12-14 P0-1: npm slatebox@0.7.3 pinned image 2.31.0 while 2.36.0 was out, so "pin the newest published
// image" was untrue between installer releases. The installer pins a recent signed image; the updater catches up.
test('versions-and-updates says the installer pins a recent signed image, and the updater moves to the newest', () => {
  const versions = readFileSync(new URL('../Installation/versions-and-updates.md', import.meta.url), 'utf8')
  assert.doesNotMatch(versions, /pins? the newest (published )?image/i, 'the installer pins a recent image, not always the newest')
  assert.match(versions, /pin a recent signed image by its digest/)
  assert.match(versions, /the updater moves you to the newest release in your update window/)
})

test('When the installer stops: one entry per reason code the installer links to (packages/slatebox/src/failure.mjs)', () => {
  // The installer prints https://docs.slatebox.com/installation/install-with-docker/#<code> for each of these.
  const REASONS = ['docker_missing', 'docker_not_running', 'docker_permission', 'pull_timeout', 'pull_denied', 'disk_full', 'arch_unsupported', 'cpu_unsupported', 'network', 'port_in_use', 'image_invalid', 'unknown']
  const part = section('Troubleshooting')
  assert.match(part, /^### When the installer stops$/m)
  const codes = [...part.matchAll(/^#### `([a-z_]+)`$/gm)].map(m => m[1])
  assert.deepEqual(codes, REASONS)
  for (const code of REASONS) {
    const entry = part.split(/^#### /m).find(s => s.startsWith('`' + code + '`')) ?? ''
    assert.ok(entry.split('\n').slice(1).join(' ').trim().length > 40, code + ' says what to do')
  }
  assert.match(part, /SLATEBOX_PULL_TIMEOUT_MINUTES/)
})
