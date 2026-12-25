# Slatebox docs style guide

Every page answers three questions fast: what is this, how do I do it, what do I get.

## Writing

- Lead with the task. The first sentence says what the page or section lets you do.
- Short, plain sentences. One idea per paragraph. Two to four sentences per paragraph at most.
- Cut preambles ("In this guide…", "Slatebox lets you…", "Note that…"), repetition and asides.
- Prefer lists and tables to prose. Steps are numbered lists. Options are tables.
- Say what the reader gets after each step: the response, the screen, the file.
- Keep every fact that is true and needed. Do not invent features. Check the app, the exec package
  (`slatebox-mcp`) and the engine (`slateboxjs`) before you write a method, flag or field.
- Second person, present tense, active voice. "Run", not "You may want to run".
- Bold for UI labels (**Share**). Code font for code, paths, env vars, field names.
- One link per idea, at the end of the sentence or paragraph that needs it. No link walls.

## Greenfield

There is one Slatebox: the current one. Never write about earlier versions.

- Delete: older versions, 1.x/2.x, migrations, deprecated or retired endpoints, "previously",
  "no longer", "used to", "older examples", "compatibility interface", legacy keys, "if you are on an
  older release", former subscribers, release kits, historical images.
- Rephrase troubleshooting without time words: "`slatebox sso admin-password` shows the first
  generated password" (not "no longer works").
- Hardware limits are not version caveats ("a Raspberry Pi 4 cannot run it" is fine).
- Invisible redirect anchors in `scripts/legacy-routes.json` stay (they keep old links working). If you
  delete a page, delete its entry there too.
- A deleted page keeps its address: add it to `scripts/redirects.json` (old path → the page that now
  answers). The build writes a small page there with a canonical link and a meta refresh.

## Facts that must stay consistent

| Topic | Write |
| --- | --- |
| Self-host image | `ghcr.io/slatebox/slatebox`: one container with the app, the relay and MongoDB. All images are `ghcr.io/slatebox/*`. Never Docker Hub, never `timheckel/*`. |
| Single sign-on | Keycloak is built into the image, off until `SLATEBOX_SSO=keycloak`. |
| Price | Slatebox is free: MIT-licensed and open source, free for individuals and companies alike, integrations included. The app's `enterprise/` folder (integrations such as outside agents) is under the Slatebox Enterprise License, which allows free use in any Slatebox install, on Cloud or self-hosted (owner, 2026-11-26). No tiers. No feature is sold separately: integrations and outside agents (MCP, CLI, API) are free everywhere, with no Slatebox Pro, Business or license; never write that a license, a key or a fee from us is required for them. Single sign-on, SCIM 2.0 and the activity log are free on a self-hosted Slatebox from 2.2.1. One optional purchase for one person on Cloud: Slatebox Pro, monthly or yearly, plus tax where applicable, with "Pro credits" each month (drafts with a daily limit, voice and video, each its own allowance) for the AI and calls Slatebox pays for. Only AI and video/voice calls are metered, and top-ups work with or without Pro. Own AI and call keys work on every Slatebox server (owner, 2026-11-26): on Cloud they are optional, a request on one spends no Slatebox credits and needs no Pro, and an own address must be public https; on a self-hosted Slatebox, the keys people or the administrator add turn the agent on. Say "Slatebox Pro" or "Pro credits", never "the Pro plan", "upgrade" or "unlock". A self-hosted Slatebox is free, with no limits and no Slatebox Pro: its AI is whatever its people connect and calls use its own Daily account. Slatebox Pro and balances exist only on Slatebox Cloud, so no self-hosting page, install guide, agent prompt, option table, FAQ or troubleshooting row mentions Stripe, metering, top-ups, balances, price IDs or webhooks, or tells an operator how to switch payments or limits on (`scripts/check-selfhost-no-payments.mjs`). For a team on Cloud: Slatebox Business, priced per member, monthly or yearly, plus tax where applicable, with the team's shared pool of AI and calls; a team's owner or admin buys it in the app (**Manage team**, then **Slatebox Business**): checkout is on since 2026-11-24 (the app's `businessCheckout` figure as computed with Cloud's settings, in `scripts/pro-figures.json`; the `business-checkout` switch in `scripts/features.json`). For a contract, an invoice or a hands-on rollout, people talk to us ("Talk to us about Business", `https://slatebox.com/contact/?topic=business`). Write "How to start" so it is true with the switch on and off. On Cloud, single sign-on, SCIM 2.0 and the activity log are part of Slatebox Business (terms of 2026-11-30); on a self-hosted Slatebox they are free from 2.2.1. Say "activity log", not "audit log". Never "dedicated server", sizes, or "Slatebox Private". |
| Prices and amounts | Never write a price, a percentage, a money amount or a numbered allowance (drafts a day, hours or participant-minutes of calls, top-up limits, the margin) on a docs page. Prices change: the one place that states them is the site's pricing page, `https://slatebox.com/plans/` (and the terms). Say what something is in plain words and link "[See pricing](https://slatebox.com/plans/)". `scripts/check-pricing.mjs` refuses figures on any docs page and checks the pricing page states the app's (`scripts/pro-figures.json`). That file is the app's figures for Cloud, never edited by hand: `APP_DIR=<app worktree at community/main> npm run figures:check` says whether it still matches, and `npm run figures:sync` rewrites it (Cloud's settings from `APP_SETTINGS`, or the stand-in `scripts/cloud-settings.json`). |
| Agents | `exec` (plus `describe`) on every surface, always listed: API (`POST /api/v1/exec`), CLI (`slatebox exec`), MCP. On MCP there is also one typed tool per client method, generated from the same contract (`create_slate`, `import_mermaid`, `get_slate`, `edit_slate` and the rest); each is an exec script of one call. The server lists about ten core ones by default (`?tools=all` or `SLATEBOX_MCP_TYPED_TOOLS=all` lists every one); every one answers by name. Hosted MCP: `https://app.slatebox.com/mcp`, sign-in by OAuth or a personal token. |
| API base | `/api/v1` on your Slatebox origin; `https://app.slatebox.com` for Slatebox Cloud. OpenAPI at `/api/v1/openapi.json`. |
| Company | Slatebox LLC. MIT licensed app, engine and relay, except the app's `enterprise/` folder (Slatebox Enterprise License: free to use in any Slatebox install, on Cloud or self-hosted). |
| Vendors | Name a third party only when the instruction needs it (Docker; a provider you paste a key for; an identity provider you configure). No vendor comparisons, quotes or logos. |

## Code examples and the language picker

The site is built by `scripts/build.mjs` (marked), not Retype. `retype.yml` is unused by the build.

Every fenced block gets a label bar. Put a label after the language in the info string:

````md
```js Node.js
```
````

Without a label the bar shows a default (`sh` → Shell, `js` → JavaScript, `json` → JSON …).

### Picker groups

Wrap alternatives in HTML comments. The comments are invisible on GitHub and in the agent
Markdown mirror; on the site they become tabs.

````md
<!-- tabs -->

```js Node.js
…
```

```python Python
…
```

```sh curl
…
```

<!-- /tabs -->
````

- The reader's pick is remembered in this browser and applied to every picker on every page, and
  across open tabs. With no pick yet, the first tab shows. Node.js is first, so Node.js is the default.
- Tab order (enforced by `scripts/check-style.mjs`): Node.js › JavaScript › TypeScript › React ›
  React + TypeScript › Python › curl › CLI › Docker › Docker Compose. Use only the ones that apply.
- Every tab must do the same thing and give the same result. Same names, same values.
- Without JavaScript all tabs show, each with its label.

### Which tabs each kind of example gets

| Example | Tabs |
| --- | --- |
| HTTP API call | **Node.js** (built-in `fetch`, Node 22+, no install) · **Python** (`requests`) · **curl** |
| HTTP call that also has a CLI form | Node.js · Python · curl · **CLI** (`npx --no-install slatebox exec …`) |
| Exec script (the code an agent runs) | **JavaScript** · **TypeScript** (the exec tool runs JS or TS only, so no Python) |
| Running an exec script | **Node.js** (`createClient` from `slatebox-mcp/client`, or `fetch` to `POST /api/v1/exec`) · Python · curl · CLI |
| Browser library (SlateboxJS) code | **JavaScript** · **TypeScript** (types ship in `dist/*.d.ts`). React samples: React · React + TypeScript |
| Pure model code that runs in Node (`slateboxjs/workshops/model`, `node:fs`) | **Node.js** · TypeScript |
| Serve a downloaded HTML file locally | **Node.js** (`npx --yes http-server -p 8000 -a 127.0.0.1`) · Python (`python3 -m http.server 8000 --bind 127.0.0.1`) |
| Self-host commands | **Docker** (`docker run …`) · Docker Compose (an exact translation of the same flags) when it helps; otherwise a single labeled Shell block |
| HTML markup, JSON bodies and responses, log output | Single labeled block (HTML, JSON, Output). One honest form, no picker. |

Never add a language that is not real for the task (no Python exec scripts, no Python browser code).
If a single form is the only honest option, use one labeled block and do not explain why in prose.

### Code conventions

- Node.js examples are ES modules with top-level `await`; read `SLATEBOX_API_TOKEN` and
  `SLATEBOX_BASE_URL` from `process.env`; use `crypto.randomUUID()` for idempotency keys.
- Python examples read `os.environ`, use `uuid.uuid4()` and `requests`.
- curl examples use `--fail-with-body --silent --show-error` and `$(uuidgen)`.
- Placeholders are lowercase prose (`your-share-id`), never ALL-CAPS tokens.
- Show the response shape (status and key fields) once, after the picker, in a sentence or a JSON block.

## Page shape

1. `# Title` that names the task ("Run your own Slatebox").
2. One or two sentences: what it is and what you get.
3. The shortest working path (often one command or one picker).
4. `##` sections for options, details and troubleshooting, each leading with the task.
5. Troubleshooting as a table: symptom | fix.

## Gate

`npm run build && npm test` must pass. `node scripts/check-style.mjs --strict` lists remaining
examples outside a picker and old-version wording; it must be clean before publishing.
