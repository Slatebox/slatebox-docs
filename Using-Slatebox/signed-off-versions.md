# Signed-off diagram versions

## Agent prompt

```text
Help me keep a reviewed, auditable version of a Slatebox diagram. Walk me through Mark as reviewed in the slate menu, the review note and source links, then Versions: the check page and the evidence bundle. Tell me how an auditor checks the hash of slate.json with shasum -a 256. Signing off is a person's step in the app: do not try to sign off for me.

Read https://docs.slatebox.com/Using-Slatebox/signed-off-versions.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/signed-off-versions.md.
```

Mark a diagram as reviewed, and Slatebox freezes that version with a record of the review: who reviewed it, when, what they checked, and a hash that proves the file an auditor sees is the one that was reviewed. Signed-off versions are free, on Slatebox Cloud and on a self-hosted Slatebox.

## Sign off a version

1. Open the slate menu (the cog beside the slate's name) and choose **Mark as reviewed**.
2. Write the review note: what you checked and why this version is right. It is required.
3. Add source links if you have them: a commit, a pull request, a ticket. Commit links on the slate's notes are added for you.
4. Choose **Sign off this version**.

People who can edit the slate can sign off, and so can people in the slate's team who can open it, such as a security lead with view access. Guests, agents and tokens cannot: a sign-off is a person's review.

To sign off an imported diagram at once, choose **Mark as reviewed after the import** in **Import a diagram**. Its record names the file and its SHA-256 hash. [Import draw.io or Visio into a shared canvas](import-drawio-into-a-shared-canvas.md)

## What the record holds

- the reviewer's name, the date and time, the note and the source links;
- the slate's revision, and the SHA-256 hash of the version's canonical JSON;
- who changed the slate since its last sign-off, and **Reviewed own change** when the reviewer changed it too;
- for an imported diagram, the file's name and its hash.

Each record's hash covers the record before it, so a changed or removed record breaks the chain, and Versions and the check page say so. Each sign-off is also written to the activity log as `diagram.attested`, where your plan includes the activity log.

## Versions and the evidence bundle

**Versions** in the slate menu lists the signed-off versions, newest first. For each one:

| Download or action | What you get |
| --- | --- |
| **Check page** | A public page at `/verify/<id>` with the hash, the reviewer, the date and whether the chain is unbroken |
| **evidence.zip** | `report.pdf`, `slate.json`, `picture.png`, `record.json`, `review-history.json` and a README on checking the hash |
| **PDF** | The record and the diagram |
| **PNG** | The diagram, drawn by the server from `slate.json` |
| **Restore** | Puts that version back on the canvas, for people who can edit |

Download links work for an hour; open Versions again for new ones.

## Check a version

`slate.json` is canonical JSON, so its SHA-256 is the hash in the record:

<!-- tabs -->

```sh Shell
shasum -a 256 slate.json
```

<!-- /tabs -->

Or drop `slate.json` on the check page: it is checked in your browser and not uploaded. Scripts read `/verify/<id>.json` for the hash, the reviewer, the date and whether the chain checks out.

Records are kept for at least 24 months. On a self-hosted Slatebox, `SLATEBOX_REVIEW_RETENTION_DAYS` sets the days (730 or more), or `0` to keep them until you remove them. When a slate is deleted, its records stay without the frozen JSON, so a copy of the file can still be checked.

## Questions

### How do I prove which version of an architecture diagram was reviewed?

Choose **Mark as reviewed** in the slate menu and write what you checked. Slatebox freezes that version with a SHA-256 hash, the reviewer and the time, and gives it a public check page and an evidence bundle with a PDF.

### Can an agent sign off a diagram?

No. Agents and tokens can draw and edit, but a sign-off is a person's review in the app. Signing off is not on the API, MCP or exec.

### Is it free?

Yes, on Slatebox Cloud and on a self-hosted Slatebox.

### Can I sign off a diagram imported from Visio or draw.io?

Yes. Choose **Mark as reviewed after the import**, and the record names the imported file and its SHA-256 hash.
