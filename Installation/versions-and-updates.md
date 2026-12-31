# Versions and updates

## Agent prompt

```text
Help me keep my own Slatebox current. First run npx slatebox status (or docker exec slatebox slatebox version on a container I run myself) and tell me the version it runs and the newest release on https://github.com/Slatebox/slatebox/releases. If a newer release exists, show me its release notes and the plan of npx slatebox upgrade before anything changes, and run it only after I say yes. Never delete the volume, a backup or the encryption key.

Read the official guide at https://docs.slatebox.com/Installation/versions-and-updates.md first. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Installation/versions-and-updates.md.
```

Every part of Slatebox has its own version number, its own changelog and release notes for each version. A self-hosted Slatebox moves to a new version only when its admin chooses, after a backup, and goes back if the new version fails its health check.

## What has a version

| Part | Published as | Tag | Notes |
| --- | --- | --- | --- |
| The app and the self-host image | `ghcr.io/slatebox/slatebox:X.Y.Z` | `vX.Y.Z` | [Releases](https://github.com/Slatebox/slatebox/releases) |
| The installer and CLI | npm [`slatebox`](https://www.npmjs.com/package/slatebox) | `slatebox@X.Y.Z` | [Changelog](https://github.com/Slatebox/slatebox/blob/main/packages/slatebox/CHANGELOG.md) |
| The MCP server and its CLI | npm [`slatebox-mcp`](https://www.npmjs.com/package/slatebox-mcp) | `slatebox-mcp@X.Y.Z` | [Changelog](https://github.com/Slatebox/slatebox/blob/main/packages/slatebox-mcp/CHANGELOG.md) |
| The SlateboxJS engine | npm [`slateboxjs`](https://www.npmjs.com/package/slateboxjs) | `vX.Y.Z` in [Slatebox/slateboxjs](https://github.com/Slatebox/slateboxjs) | [Changelog](https://github.com/Slatebox/slateboxjs/blob/main/CHANGELOG.md) |

All of them follow [Semantic Versioning](https://semver.org/): a major version changes or removes something people rely on, a minor version adds features, a patch fixes. Changelogs are written from the commit messages ([Conventional Commits](https://www.conventionalcommits.org/)), one section per version.

Each image is built and signed by GitHub from its release tag (cosign, with build provenance), for `linux/amd64` and `linux/arm64`. Slatebox Cloud always runs the newest build.

## Which version you run

Installer 0.3.0 and later pin a recent signed image by its digest, so every install of the same installer version runs the same bytes. With automatic updates on, the updater moves you to the newest release in your update window. To see the version:

<!-- tabs -->

```sh Shell
npx slatebox status                    # address, version, health, AI, single sign-on, last backup
docker exec slatebox slatebox version  # on a container you run yourself
```

<!-- /tabs -->

A server on 2.1.0 or later also shows it in **Admin › Updates**, with the newest release for your channel, and can update itself. An older install runs `npx slatebox@latest upgrade` once, after installer 0.3.0 is on npm, to get there.

## Move to a new version

<!-- tabs -->

```sh Shell
npx slatebox@latest upgrade
```

<!-- /tabs -->

It takes a backup, starts the new image, waits for it to be healthy, and on a failure puts the previous image and the backup back. The plan shows the new image and the backup before anything changes. [Upgrade without the installer](install-with-docker.md#upgrade)


## Automatic updates

From installer 0.3.0, `npx slatebox install` and `npx slatebox upgrade` set up a small updater on the host (a launchd agent, a systemd timer or a cron line that runs every five minutes). It applies only a release Slatebox signed, pulled by its digest, through the same backup, health check and rollback as `npx slatebox upgrade`.

Choose in **Admin › Updates**:

- **Apply updates automatically**: on, minor and patch releases are applied in a weekly window you set (days, start time, hours, time zone), optionally after a wait once a release is out; off, you are told about each release and choose when.
- **Channel**: stable, or preview (early releases, for a test server).
- **Major releases**: whether they join the window; each one still needs your approval first.
- **How you are told**: the notifications bell, and email when mail is set up.

A release Slatebox withdraws is never installed, and a server on it is told to move on.

| Command | What it does |
| --- | --- |
| `npx slatebox updates check` | Shows the newest release for your channel and whether it applies |
| `npx slatebox updates apply` | Applies it now, with the backup and rollback |
| `npx slatebox updates auto off` | Stops applying updates on their own; you are still told about each release |
| `npx slatebox updates disable` | Removes the updater from the host (`updates enable` sets it up again) |
| `npx slatebox install --no-auto-updates` | Installs without the updater |

The list of releases (the update feed) and each release's manifest are signed with the Slatebox release key and published with the [GitHub releases](https://github.com/Slatebox/slatebox/releases). The updater refuses anything they do not name.


## Versions of slates

From 2.100.0, your server saves earlier versions of each slate while people work on it, and before someone restores one. Each stays for three days, so a version can hold deleted words that long. [Earlier versions of a slate](../Using-Slatebox/earlier-versions.md)

In our test, three days of versions of 20 busy slates with 60 notes each took about 16 MB more on the disk and about 6 MB more in each of the 14 daily backups. Slates with large drawings take more.

To turn this off, start Slatebox with this setting:

<!-- tabs -->

```sh Shell
SLATEBOX_SETTINGS='{"slateVersions":false}'
```

<!-- /tabs -->

- `SLATEBOX_SETTINGS` is one JSON object. If you have settings in it, add `slateVersions` beside them, such as `{"daily":{"apiKey":"your-daily-key"},"slateVersions":false}`.
- A change needs the container to run again with the new value. [Options](install-with-docker.md#options)
- `{"slateVersions":{"on":false}}` does the same.
- With it off, a version is still saved when all or most of a slate's notes are removed at once, and when its owner or a manager of its project undoes or redoes.

## Security fixes

Security fixes go into the newest release of each part. Staying on the newest image is how you get them. Report a problem privately, as described in the [security policy](https://github.com/Slatebox/slatebox/blob/main/SECURITY.md).
