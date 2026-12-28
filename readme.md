# Slatebox documentation

[![Publish](https://github.com/Slatebox/slatebox-docs/actions/workflows/build-for-retype.yml/badge.svg)](https://github.com/Slatebox/slatebox-docs/actions/workflows/build-for-retype.yml)
[![CI](https://github.com/Slatebox/slatebox-docs/actions/workflows/ci.yml/badge.svg)](https://github.com/Slatebox/slatebox-docs/actions/workflows/ci.yml)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/Slatebox/slatebox-docs/badge)](https://scorecard.dev/viewer/?uri=github.com/Slatebox/slatebox-docs)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Slatebox](https://slatebox.com) is the free, open-source (MIT) team canvas for people and agents: an online whiteboard and diagram canvas where people and agents draw, sort and present together. This repository is the source of its documentation. The app is [Slatebox/slatebox](https://github.com/Slatebox/slatebox) and the canvas engine is [Slatebox/slateboxjs](https://github.com/Slatebox/slateboxjs).

Found a mistake or a missing page? [Open a docs issue](https://github.com/Slatebox/slatebox-docs/issues/new/choose) or send a pull request: [CONTRIBUTING.md](CONTRIBUTING.md) explains how, and [SUPPORT.md](SUPPORT.md) where to ask questions about Slatebox itself. The docs follow the live app: `main` is what is published.

## Working on the docs

Source for https://docs.slatebox.com. Guides live in `Using-Slatebox`, `Installation` and `Developers`; runnable recipes in `Examples`. Folder and file names set the public URLs. Write to [STYLE.md](STYLE.md).

| Task | Command |
| --- | --- |
| Install | `npm ci` |
| Build the site into `dist/` | `npm run build` |
| Check links, style and pricing facts | `npm test` |
| Move the guides to the released packages and image | `npm run versions:sync` |
| Copy slatebox.com's engine stylesheet into `assets/vendor/` (the canvases import the engine from there) | `npm run engine-css:sync` |
| List examples outside a language picker | `node scripts/check-style.mjs --strict` |
| Preview locally | `npx --yes http-server dist -p 8000 -a 127.0.0.1` |

The build also writes `llms.txt` (the agent index: free and open-source positioning first, every guide, what Slatebox Cloud sells last), `llms-full.txt` (every guide in one file), `robots.txt` (every crawler welcome, the AI crawlers named) and schema.org JSON-LD on every page (a page with a `## Questions` section of `### …?` headings is also a FAQPage). `scripts/check.mjs` checks all four. Task-shaped guides, phrased as the questions people and agents ask, are listed in `tasks` in `scripts/build.mjs`: they lead the docs home and the agent index under **Common tasks**.

Pushing `main` publishes the site: a GitHub Action builds `dist/` and pushes it to the `retype` branch.

Features written before they can be published are switched in `scripts/features.json`, one `true` or `false` each:

- `"pro-checkout": true`: the Slatebox Pro page carries the steps to buy it in **Credits** (Pro is on sale from 2026-11-22, with no notice period). Turned off, it says only that Pro is not on sale yet; turn it off if these docs publish before the app that sells Pro, and keep it in step with the marketing site's `pro-checkout` switch.
- `"auto-updates": true`: the "Automatic updates" section of `Installation/versions-and-updates.md` is published. Its commands (`slatebox updates`, `--no-auto-updates`) are in the installer `slatebox` 0.3.0 and the image 2.1.0, and both are published (the release npm serves is in `scripts/package-versions.json`). Turned off, the section is held; `scripts/check.mjs` fails while it is off and `npm view slatebox version` is 0.3.0 or newer, since that would hide a shipped feature.
- `"miro-import": false`: the Miro part of `Using-Slatebox/import-diagrams.md` is held. The import is built, but it shows only where the server has a Miro app set up. Turn it on once Import a diagram on Slatebox Cloud shows the Connect Miro row (an owner check; no script can see it).
- `"vendor-logos-in-app": true` (on since 2026-11-30, app train 25 on prod): the Integrations page says the app shows each tool's logo or its initials. Off, that sentence is held. To turn it on: sync the set from the app's `community/main` (`node scripts/sync-vendor-logos.mjs <app checkout on main>`, so `credits.json` says `"onMain": true`), set it to `true`, and run `SLATEBOX_APP_DIR=<app> node --test scripts/check-vendor-logos.mjs`, which fails while the docs' set differs from the app's main.
- `"phone-app-stores": false`: the Slatebox phone app is in neither the App Store nor Google Play yet, so the phone pages (`Installation/phones-for-your-own-server.md`, `phones-on-a-private-network.md`, `install-with-docker.md`, `own-cloudflare-tunnel.md`) say it is coming (on the two phones pages, before they first name the app) and to open the address in the phone's browser until then. To turn it on once both listings are live: put the App Store and Google Play links in a `<!-- feature:phone-app-stores -->` block beside each note, and set it to `true`. `scripts/check.mjs` then fails unless the phones page links both stores and each link answers 200.
- `"design-studio": true`: the design pages (`Using-Slatebox/make-a-design.md`, `Using-Slatebox/design-rights.md`, `Developers/SlateboxAPI/designs.md`, `Installation/design-studio.md`), their pictures (`assets/design/`) and every link to them are published. They are written for app 2.88.0 and go online with it. Off, all of it is held.
- `"self-host": true`: the install guide (`Installation/install-with-docker.md`) and the single sign-on guide (`Installation/single-sign-on.md`) are published, because their first command needs the npm installer `slatebox` and the image `ghcr.io/slatebox/slatebox`, and both are published (slatebox 0.2.1 and image 0.2.1, 2026-11-25). Turned off, both guides are held and their addresses redirect to `Installation/self-hosting.md`, which then shows its stand-in text. Links to the guides sit in `<!-- feature:self-host -->` blocks, with the stand-in link in `<!-- feature:!self-host -->` blocks beside them.

A page with `feature: <name>` in its front matter is built only while that switch is on, and `feature: "!<name>"` only while it is off; a page that is not built has no address and is in no navigation, search, sitemap, agent index or Markdown mirror. A held page with `whileHeld: /address/` keeps its old address as a redirect to that page. Text between `<!-- feature:<name> -->` and `<!-- /feature:<name> -->` in any page is kept only while the switch is on; between `<!-- feature:!<name> -->` and `<!-- /feature:!<name> -->`, only while it is off. `scripts/check-pricing.mjs` and `scripts/check-installer-docs.mjs` check whichever state the switches are in.

### Publishing the install guide

The publish workflow runs `scripts/check-image-published.mjs` and `scripts/check-installer-published.mjs` after the tests. While `"self-host"` is off they pass without a network call, since the guide is not built. To publish the guide, set `"self-host": true` once `slatebox` is on npm and `ghcr.io/slatebox/slatebox:latest` can be pulled without signing in (amd64 and arm64). That one change builds both guides, drops the coming-soon page and its redirects, and re-arms both checks: the Action then fails unless the installer and the image are really published. The guides lead with `npx slatebox install` and a team address (`Installation/team-addresses.md`), so both checks also need the releases that give one: `slatebox` 0.2.0 or newer on npm (its description names slatebox.team) and the image tag `0.2.0`. Publish the docs only after those, and after Slatebox Cloud opens team-address claims.

After changing a downloadable HTML example, run `node scripts/check-downloads.mjs` with Playwright installed. It downloads each file through the public guide, serves it from localhost, and checks editing, saving and workshop handoff. Set `PLAYWRIGHT_MODULE` to use an existing Playwright, or pass a documentation origin as the first argument to check a preview.

## License

[MIT](LICENSE), the same as the app and the engine. Third-party files keep their own licenses, stated next to them: the Archivo Narrow font is under the SIL Open Font License (`assets/ArchivoNarrow-LICENSE.txt`) and the bundled engine under its MIT license (`assets/vendor/slateboxjs-LICENSE.txt`). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md); security reports go through [SECURITY.md](SECURITY.md).
