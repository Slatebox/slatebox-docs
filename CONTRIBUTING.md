# Contributing to the Slatebox docs

Thanks for helping. This repository is the source of https://docs.slatebox.com. A fixed typo, a
clearer step or a new example helps everyone who reads the docs, people and agents alike.

- [Code of Conduct](#code-of-conduct)
- [Ways to help](#ways-to-help)
- [Where things live](#where-things-live)
- [Setup and tests](#setup-and-tests)
- [Writing a change](#writing-a-change)
- [Pull requests](#pull-requests)
- [How changes land](#how-changes-land)
- [Licensing of contributions](#licensing-of-contributions)

## Code of Conduct

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report
unacceptable behavior through https://slatebox.com/contact/?topic=conduct.

## Ways to help

- **A page is wrong, missing or unclear**: open a
  [docs issue](https://github.com/Slatebox/slatebox-docs/issues/new/choose) with the page link.
- **Questions about Slatebox itself** go to [Slatebox support](https://support.slatebox.com), our
  [GitHub Discussions](https://github.com/Slatebox/slatebox/discussions). See [SUPPORT.md](SUPPORT.md).
- **Bugs in the app** go to the [app repository](https://github.com/Slatebox/slatebox/issues/new/choose).
- **Security problems**: never in public. See [SECURITY.md](SECURITY.md).
- **Fixes and new pages**: small fixes can go straight to a pull request. For a new guide or a
  restructure, open an issue first so we can agree on the shape before you spend time on it.
  Issues labeled [`good first issue`](https://github.com/Slatebox/slatebox-docs/labels/good%20first%20issue)
  and [`help wanted`](https://github.com/Slatebox/slatebox-docs/labels/help%20wanted) are good places to start.

## Where things live

| Path | What it is |
| --- | --- |
| [`Using-Slatebox`](Using-Slatebox) | Guides for people using the app |
| [`Installation`](Installation) | Self-hosting: the one-container image, single sign-on, updates |
| [`Developers`](Developers) | The engine (SlateboxJS), the HTTP API and the MCP server |
| [`Examples`](Examples) | Runnable recipes |
| [`scripts`](scripts) | The build, the checks, and the feature switches (`features.json`) |
| [`assets`](assets) | Styles, scripts and downloads used by the pages |

Folder and file names set the public URLs, so renaming a page changes its address. If you move or
delete a page, add the old path to `scripts/redirects.json` (see [STYLE.md](STYLE.md)).

The docs describe the app in [Slatebox/slatebox](https://github.com/Slatebox/slatebox) and the
engine in [Slatebox/slateboxjs](https://github.com/Slatebox/slateboxjs). Check a method, flag or
field against their source before you document it.

## Setup and tests

You need Node 22 and Git.

```sh
git clone https://github.com/Slatebox/slatebox-docs.git
cd slatebox-docs
npm ci
npm run build   # builds the site into dist/
npm test        # links, style, pricing facts and the agent index
npx --yes http-server dist -p 8000 -a 127.0.0.1   # preview at http://127.0.0.1:8000
```

`npm test` must pass before a change lands. A failing check is fixed in the page, or in the check
only when the check itself is wrong. Never loosen a check to make it pass.

Some pages are written before the feature they describe can be published. They are switched in
`scripts/features.json`; the [README](readme.md) explains each switch. Leave the switches alone
unless your change is about one.

## Writing a change

Write to [STYLE.md](STYLE.md). The short version:

- Second person, present tense, active voice, American spelling.
- Say "agent" rather than "AI" where it reads naturally.
- Describe the current Slatebox only: no earlier versions, no "previously" or "no longer".
- No prices, percentages or numbered allowances on a page: link to https://slatebox.com/plans/.
- Bold for labels in the app (**Share**), code font for code, paths and field names.

## Sign your commits

Every commit in a pull request carries a `Signed-off-by` line with your name and the email of the
commit's author. It says you agree to the [Developer Certificate of Origin](https://developercertificate.org)
(DCO 1.1): that you wrote the change, or otherwise have the right to submit it under the project's
license. Git adds the line for you:

```sh
git commit -s -m "fix: ..."
git rebase --signoff main   # signs off commits you already made, then push with --force-with-lease
```

The `Sign-off (DCO)` check runs on each pull request. It is not a required check, but a maintainer
will ask for the sign-off before landing a change. There is no separate agreement (CLA) to sign.
Pull requests from Dependabot are exempt. This is the same rule as the
[Slatebox app repository](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md#sign-your-commits).

## Pull requests

- Branch from the latest `main` and keep your branch rebased on it (no merge commits from `main`).
- Keep a pull request to one change. Small pull requests land faster.
- Use a short, plain title, for example `docs: fix the SSO redirect URL`.
- Fill in the template: what changes, why, and how you checked it. A screenshot of the built page
  helps for layout changes.
- [CI](.github/workflows/ci.yml) runs `npm ci`, `npm run build` and `npm test` on every pull
  request. A maintainer reads the result before landing the change.

We aim to give every new issue and pull request a first reply within a week. If you hear nothing
after two weeks, a comment on the pull request is welcome.

## How changes land

Pushing `main` publishes the site, so `main` only moves through a maintainer:

1. A maintainer reviews your pull request and runs `npm test` on it.
2. The maintainer lands it by rebasing your commits onto the current `main` and pushing a
   fast-forward. Your authorship is kept: either your commits land as they are, or a squashed
   commit credits you with a `Co-authored-by:` line.
3. If your commits land unchanged, GitHub marks the pull request as merged. Otherwise the
   maintainer closes it with a thank-you and a link to the commit that landed.
4. The [publish workflow](.github/workflows/build-for-retype.yml) builds the site, runs the checks
   again and publishes it to docs.slatebox.com within a few minutes.

The docs follow the live app and are not versioned or released separately: `main` is what is live.

## Licensing of contributions

This repository is under the [MIT license](LICENSE), the same license as the app and the engine.
Third-party files keep their own licenses, stated next to them (for example
`assets/ArchivoNarrow-LICENSE.txt`, under the SIL Open Font License).

You contribute under the MIT license ("inbound = outbound", as GitHub's Terms of Service,
section D.6, also provide) and keep your copyright.

**DCO sign-off, no CLA.** Your `Signed-off-by` line ([Sign your commits](#sign-your-commits))
certifies, under the Developer Certificate of Origin, that you have the right to submit the change
under these terms, the same as in the
[Slatebox app repository](https://github.com/Slatebox/slatebox/blob/main/CONTRIBUTING.md#licensing-of-contributions).
There is no separate contributor license agreement.
