# Install count and privacy

## Agent prompt

```text
Help me check what my self-hosted Slatebox sends to Slatebox, and turn the anonymous install count off if I want. Use the tables on this page; do not guess beyond them. If I want it off, give me the exact flag or setting for how I installed it.

Read the official guide at https://docs.slatebox.com/Installation/install-count-and-privacy.md first. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Installation/install-count-and-privacy.md.
```

A self-hosted Slatebox sends an anonymous install count, so we can tell whether people install it, which versions run and where installs fail. It never sends an email, a name, a host name, an address or anything about your slates. Turn it off with `--no-telemetry`.

The installer's plan says so before anything is sent:

> Privacy: Sends an anonymous install count (version, OS, a random id). Turn off: --no-telemetry.

A server started without the installer (`docker run`, or an install that updates itself to a release with the count) sees no plan. Its start log says `Install count: on`, and its first ping goes out an hour after it starts. Turn it off before then with `SLATEBOX_TELEMETRY=0`, or later in **Admin** › **Registration**.

## When it is sent

| Event | Sent by | When |
| --- | --- | --- |
| `install_previewed` | the installer (0.7.0 and later) | when the plan of `npx slatebox install` is shown, before you approve it; never for `--dry-run` or `slatebox plan`. Its id is kept only if you approve |
| `install_started` | the installer | after you approve the plan of `npx slatebox install` |
| `install_completed` | the installer | when the install ends: `ok`, or `fail` with the failing step's name |
| `upgrade_completed` | the installer | after `npx slatebox upgrade` changed something: `ok`, or `fail` with the step |
| `active` | your server | once a week while it runs |

## What is sent

One small JSON object per event, to `https://app.slatebox.com/api/install-ping`. These fields and nothing else:

| Field | Example | What it is |
| --- | --- | --- |
| `event` | `install_started` | one of the five events above |
| `version` | `2.50.0` | the Slatebox version installed or running |
| `installerVersion` | `0.7.12` | the installer's version (not in `active`) |
| `method` | `npx` | how it was installed: `npx`, `docker` or `compose` |
| `os`, `arch` | `linux`, `x64` | the operating system and processor type |
| `installId` | a UUID | random, made where it is sent from, never derived from your computer |
| `outcome`, `step` | `fail`, `health` | completed events only; `step` only when it failed |
| `seats` | `2-10` | `active` only: people with an account, as a range: `1`, `2-10`, `11-50` or `51+` |

A server's weekly ping looks like this:

```json
{"event":"active","version":"2.50.0","method":"npx","os":"linux","arch":"x64","installId":"1c8a4d5f-3e2b-4d6c-af90-2b3c4d5e6f70","seats":"2-10"}
```

The installer keeps its id in `~/.slatebox/installs/<name>/telemetry.json`; delete the file for a new one. Your server makes its own id and keeps it in its database.

## What Slatebox keeps

- The fields above, when each ping arrived, and the country Cloudflare names for the request, if any.
- No IP address. The app uses it in memory only, to limit requests. Like any request to app.slatebox.com, it passes through Cloudflare and our web server on the way.
- Each ping is deleted after 180 days.
- Only counts are read: installs started, finished and failed (by step), upgrades, and running installs by version, method, people range and country.

## Turn it off

| How | What stops |
| --- | --- |
| `npx slatebox install --no-telemetry`, or `telemetry: off` in an answers file | The installer sends nothing, and tells your server, which sends nothing either. Later runs and upgrades keep it off; `--telemetry` turns it back on. |
| `SLATEBOX_TELEMETRY=0` | In the installer's environment or the container's: nothing is sent. |
| `DO_NOT_TRACK=1` | The same, in either environment. |
| **Admin** › **Registration** › **Anonymous install count** | Your server's weekly ping. When `SLATEBOX_TELEMETRY` or `DO_NOT_TRACK` turned it off, the switch says so and stays off. |

## Never in the way

Each ping is sent once, with a timeout of a few seconds. A slow or unreachable Slatebox Cloud never slows, stops or fails an install or an upgrade. A weekly ping that fails is tried again a day later.

Registering an install, which sends your email, is separate and only happens when you choose it at the end of the install. [What stays on your server](what-stays-on-your-server.md)
