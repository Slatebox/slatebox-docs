# The Integrations page

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/integrations.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/integrations.md.
```

Choose **Integrations** in the side menu of the app to see everything you have connected and connect something new. Each tool shows its logo beside its name, or a plain tile with its initials where Slatebox has no logo it may use. Integrations are free for everyone, on Slatebox Cloud and on a self-hosted Slatebox.

## What is on the page

| Section | What it does |
| --- | --- |
| Google Drive and Docs | Save slates to Drive, export to Docs, bring Docs and Sheets in as notes. Choose **Connect Google** |
| Linear projects and issues | A live roadmap and cycle board from Linear. [Linear boards](linear-boards.md) |
| Your agents | Every agent you connected from the gallery, its sign-in and what it may change. [Invite an outside agent onto a slate](invite-agents.md) |
| Vanta evidence | Send a signed-off diagram to a Vanta document. Shows once your server's admin has set up Vanta |
| Compliance tools | Send a signed-off diagram to the control it is evidence for. [Signed-off diagram versions](signed-off-versions.md) |
| Recipes your connections power | For each tool you connected, the recipes it can run, each with **Set up**. [Recipes](recipes.md) |

## Tools you connect in one click

| Tool | What it brings onto a slate |
| --- | --- |
| Slack | Messages and threads; posts only the messages you approve. [Slack decision log](slack-decision-log.md) |
| Linear | Issues, projects and cycles |
| GitHub | Repositories, pull requests and releases. [Architecture diagrams from GitHub](architecture-diagrams-from-github.md) |
| Google Drive | Files you pick |
| Zoom | Past meetings turned into slates from their transcript or summary, and Slatebox Live inside meetings once Zoom approves the Slatebox app. [Slatebox for Zoom](zoom.md) |
| Asana | Tasks and projects |
| HubSpot | Contacts, companies and deals |
| Box | Files and folders |
| Microsoft 365 | Outlook, Teams, SharePoint and OneDrive, once your Microsoft 365 admin turns it on |
| Gamma | A Gamma deck, doc or webpage made from a slate's notes, with its link on the slate. Slatebox Cloud only. [Turn a slate into a Gamma deck](gamma.md) |

One click works once the tool's app is registered for your server. On Slatebox Cloud some of these apps are still waiting on the vendor's review. Until then, and on a server where the admin has not added the app, the tool shows **Not set up on this server yet**. The server's admin adds each app once, in **Admin › AI control › Integration apps**. On a self-hosted Slatebox the admin registers each app with the vendor first.

## Compliance tools

Each tool's **Connect** form links to the page in that tool where you make the key, and to the tool's own guide. The links open in a new tab.

| Tool | How you connect it | Where you make it |
| --- | --- | --- |
| Drata | A key you make in Drata | [Drata](https://app.drata.com) › Settings › API Keys › Create API Key (an admin). [Guide](https://help.drata.com/en/articles/6695964-drata-public-api) |
| Sprinto | A key you make in Sprinto | [Sprinto](https://app.sprinto.com) › Settings › Developer API › Generate API key (an Admin). [Guide](https://docs.sprinto.com/settings/developer-api) |
| Strike Graph | A client id and secret you make in Strike Graph | Integration Manager › Public Evidence API › Connect. [Guide](https://help.strikegraph.com/en/articles/12239042-evidence-api) |
| Oneleet | A service key you make in Oneleet | [Oneleet](https://app.oneleet.com/) › Settings › API › Manage API keys › New service key (a Tenant Admin). [Guide](https://docs.oneleet.com/api-and-mcp/service-keys-and-mcp/) |
| TrustCloud | A key you make in TrustCloud | [TrustCloud](https://app.trustcloud.ai/) › Integrations › API Access › Begin Setup › Configure API Key (a Compliance Admin). [Guide](https://community.trustcloud.ai/docs/trustcloud-api/guides/getting-started/) |
| Comp AI | A key you make in Comp AI, and your user id | Settings › API keys. [Guide](https://www.trycomp.ai/docs/api-reference/organization/create-api-key) |
| Probo | A token from Probo Cloud (`us.probo.com` or `eu.probo.com`) or your own Probo server | Your account menu › Create token. [Guide](https://www.probo.com/docs/developers/api/mcp/authentication) |
| Vanta | One click, where your server's admin has set up a Vanta app; otherwise download the PDF and upload it in Vanta | [Vanta regions and sign-in](https://help.vanta.com/en/articles/14667543-vanta-eu-and-aus-regions-sign-in-integrations-and-data-residency) |

Hyperproof, OneTrust, AuditBoard and Thoropass are built and are switched on once each is checked against a real account.

## Diagrams you can import

In the slate menu, open **Import and export** and choose **Import a diagram**. [Import from draw.io, Visio, Lucidchart and more](import-diagrams.md)

| Tool | File |
| --- | --- |
| draw.io | `.drawio`, `.xml`, `.drawio.svg`, `.drawio.png` |
| Lucid | Lucidchart and Lucidspark `.vsdx` or `.csv` exports |
| Visio | `.vsdx` |
| Excalidraw | `.excalidraw`, or a share link |
| Mermaid | `.mmd`, or Markdown with a Mermaid block |
| tldraw | `.tldr` |
| Graphviz | `.dot`, `.gv` |
| PlantUML | `.puml`, `.plantuml` |
| XMind | `.xmind` |
| FreeMind | `.mm` (also Freeplane) |

OPML outlines come in too.

Import from Miro appears in the same dialog where the server's admin has added the Miro app.

## Logos

Each logo is its maker's trademark, shown only to say Slatebox works with that tool. Slatebox is not affiliated with or endorsed by them. Where Slatebox has no logo it may use, it shows a plain tile with the tool's initials instead. Each logo's source, and the reason for each initials tile, is listed in the [logo credits](https://slatebox.com/assets/hubs/platform/logos/ATTRIBUTION.md).

## Questions

### Is connecting a tool free?

Yes. Every integration is free, on Slatebox Cloud and on a self-hosted Slatebox. Agent work an integration starts uses agent requests like any other.

### Why does a tool show initials instead of its logo?

Slatebox has no logo for it that it may use. Some makers allow their logo in another product only with a license or their permission, and some publish no logo files. The tool works the same.
