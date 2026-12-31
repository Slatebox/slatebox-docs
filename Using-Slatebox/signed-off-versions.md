# Signed-off diagram versions

## Agent prompt

```text
Help me keep a reviewed, auditable version of a Slatebox diagram. Walk me through Mark as reviewed in the slate menu, the review note and source links, then Versions: the check page, the evidence bundle and Send to compliance tool. Tell me how an auditor checks the hash of slate.json with shasum -a 256. Signing off is a person's step in the app: do not try to sign off for me.

Read https://docs.slatebox.com/Using-Slatebox/signed-off-versions.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/signed-off-versions.md.
```

Mark a diagram as reviewed, and Slatebox freezes that version with a record of the review: who reviewed it, when, what they checked, and a hash that proves the file an auditor sees is the one that was reviewed. Signed-off versions are free, on Slatebox Cloud and on a self-hosted Slatebox.

## Sign off a version

1. Open the slate menu (the cog beside the slate's name), then **Versions and sign-off**, and choose **Mark as reviewed**.
2. Write the review note: what you checked and why this version is right. It is required.
3. Add source links if you have them: a commit, a pull request, a ticket. Commit links on the slate's notes are added for you.
4. If Slatebox cannot tell whether you changed the slate yourself, it says so and offers a statement you may tick: "I made no changes since the last sign-off." It is optional.
5. Choose **Sign off this version**.

People who can edit the slate can sign off, and so can people in the slate's team who can open it, such as a security lead with view access. Guests, agents and tokens cannot: a sign-off is a person's review.

To sign off an imported diagram at once, choose **Mark as reviewed after the import** in **Import a diagram**. Its record names the file and its SHA-256 hash. [Import draw.io or Visio into a shared canvas](import-drawio-into-a-shared-canvas.md)

## What the record holds

- the reviewer's name, the date and time, the note and the source links;
- the slate's revision, and the SHA-256 hash of the version's canonical JSON;
- who saved the slate since its last sign-off;
- **Own change**: whether the reviewer also changed what is on the slate;
- the reviewer's own statement that they made no changes, when they made one;
- for an imported diagram, the file's name and its hash.

Each record's hash covers the record before it, so a changed or removed record breaks the chain, and Versions and the check page say so. Each sign-off is also written to the activity log as `diagram.attested`, where your plan includes the activity log.

### Did the reviewer change the slate?

| Own change | What it means |
| --- | --- |
| **Yes**, shown as **Reviewed own change** | The save log names the reviewer or their own agent. An auditor may ask for a second reviewer. |
| **No** | The save log leaves no doubt: nothing changed since the last sign-off, or every save was made by someone else's agent working on the slate itself, or by the server's own upkeep. |
| **Could not be confirmed** | Everything else. When people edit together, one person's save can carry a change another person just made. An agent can also put something on the slate that a teammate made, such as a shape from your team's shape library. |

Where it could not be confirmed, the record can hold the reviewer's own statement. It is shown as theirs: Slatebox did not check it, and it never turns the answer into No.

Older sign-offs show only **Reviewed own change**, or nothing. On those, "Own change" and "Changed by" come from a save log that could miss a change, or credit it to the wrong person, when people edited together. If a record doesn't show **Reviewed own change**, that doesn't prove the reviewer made no changes.

## Versions and the evidence bundle

**Versions**, under **Versions and sign-off** in the slate menu, lists the signed-off versions, newest first. For each one:

| Download or action | What you get |
| --- | --- |
| **Check page** | A public page at `/verify/<id>` with the hash, the reviewer, the date and whether the chain is unbroken |
| **evidence.zip** | `report.pdf`, `slate.json`, `picture.png`, `record.json`, `review-history.json` and a README on checking the hash |
| **PDF** | The record and the diagram |
| **PNG** | The diagram, drawn by the server from `slate.json` |
| **Send to compliance tool** | Puts the PDF (or the bundle) on a control in your compliance tool; see below |
| **Restore** | Puts that version back on the canvas, for people who can edit |

Download links work for an hour; open Versions again for new ones.

**Recent**, in the same window, has the versions Slatebox saves by itself for three days. [Earlier versions of a slate](earlier-versions.md)

## Send to your compliance tool

Send a signed-off version's PDF report straight to the control it is evidence for. Connect the tool once under **Integrations › Compliance tools**: paste a key you make in the tool. Slatebox checks it with the tool where the tool allows, keeps it encrypted on the server, and never shows it again. Then, under a version, choose **Send to compliance tool**, pick the tool and the control, and choose **Send**.

| Tool | Where the file goes | Files |
| --- | --- | --- |
| Drata | A control, picked from a list; added to the evidence library, renewed yearly | PDF or ZIP |
| Sprinto | A control or workflow check, by its PK; the first send checks the key | PDF or ZIP, up to 10 MB |
| Strike Graph | An evidence item, by its **API Route** | PDF |
| Oneleet | A control, picked from a list; the key needs **Write evidence** and **Read controls** | PDF |
| TrustCloud | A test, picked from a list | PDF |
| Comp AI | A task, picked from a list or pasted | PDF |
| Probo | An internal control, on Probo Cloud or your own Probo server | PDF |

Vanta connects in one click on a server whose admin has registered Slatebox's Vanta app; otherwise, download the PDF and upload it to the document in Vanta. Hyperproof, OneTrust, AuditBoard and Thoropass are built and switched on once each is checked against a real account. For any other tool (Secureframe, Scrut, Scytale and the rest), download the PDF and attach it to the control: it carries the address of the check page.

**Disconnect** forgets the key in Slatebox. Delete the key in the tool too. Files already sent stay in the tool. The activity log records each send: the slate, the version, the tool and where it went, never the key.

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

Choose **Versions and sign-off → Mark as reviewed** in the slate menu and write what you checked. Slatebox freezes that version with a SHA-256 hash, the reviewer and the time, and gives it a public check page and an evidence bundle with a PDF.

### Can an agent sign off a diagram?

No. Agents and tokens can draw and edit, but a sign-off is a person's review in the app. Signing off is not on the API, MCP or exec.

### Can I send a signed-off diagram to Drata, Sprinto or Vanta?

Yes for Drata and Sprinto, and for Strike Graph, Oneleet, TrustCloud, Comp AI and Probo: connect the tool with a key under **Integrations**, then choose **Send to compliance tool** under the version. The Connect form links to the page in each tool where the key is made; the list is under [Compliance tools](integrations.md#compliance-tools). For Vanta, download the PDF and upload it in Vanta, or send it in one click where your server's admin has set up Vanta.

### Is it free?

Yes, on Slatebox Cloud and on a self-hosted Slatebox.

### Can I sign off a diagram imported from Visio or draw.io?

Yes. Choose **Mark as reviewed after the import**, and the record names the imported file and its SHA-256 hash.
