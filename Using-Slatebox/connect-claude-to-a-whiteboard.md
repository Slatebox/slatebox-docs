---
title: "Connect Claude to a shared whiteboard"
description: "Add Slatebox to Claude from its connector directory, or https://app.slatebox.com/mcp to Claude Code, sign in, and Claude draws mind maps, flowcharts and diagrams on a slate your team edits with it, live. Free and open source."
agentPrompt: >-
  Help me connect Claude to Slatebox, the free, open-source shared whiteboard. Ask whether I use Claude (web or desktop) or Claude Code.
  For Claude, walk me through Settings, Connectors, finding Slatebox in the connector directory and choosing Connect.
  For Claude Code, give me the exact claude mcp add command from the guide, then tell me to sign in from the /mcp menu.
  Once connected, draw one small flowchart of a process I name and give me the slate link. Never ask me to paste a token into chat.
---

# Connect Claude to a shared whiteboard

Add Slatebox from Claude's connector directory, or give Claude Code one address, `https://app.slatebox.com/mcp`, and sign in to Slatebox. Claude then draws mind maps, flowcharts, architecture diagrams and project plans on a slate, replies with its link, and your team edits the same slate with Claude, live. Slatebox and its MCP server are free and open source.

## Claude on the web or the desktop app

1. Open **Settings → Connectors**.
2. Find **Slatebox** in [Claude's connector directory](https://claude.ai/directory?q=slatebox) and choose **Connect**.
3. Slatebox opens in your browser. Sign in, check the permissions and choose **Allow**. A guest account cannot connect apps, so register first.

The directory's Slatebox connector has the slate tools. For every tool, `exec` included, or for your own Slatebox, choose **Add custom connector** instead, enter `https://app.slatebox.com/mcp` (or `/mcp` on your own address), choose **Add**, then **Connect**.

You get the Slatebox tools in every conversation. Ask “Draw a flowchart of our refund process” and Claude replies with the slate link. In Claude, `show_slate` also draws the slate inside the conversation. [See the slate in the conversation](../Developers/SlateboxAPI/mcp.md#see-the-slate-in-the-conversation)

## Claude Code

Add the server, then sign in from the `/mcp` menu:

<!-- tabs -->

```sh Shell
claude mcp add --transport http slatebox https://app.slatebox.com/mcp
```

<!-- /tabs -->

To share the server with everyone who works in a repository, add it to the project's `.mcp.json` instead. Each person signs in as themselves:

<!-- tabs -->

```sh Shell
claude mcp add --transport http --scope project slatebox https://app.slatebox.com/mcp
```

<!-- /tabs -->

On a machine with no browser, such as CI, send a personal token from **Profile → Developer access** instead of signing in. Keep the token in your secret store:

<!-- tabs -->

```sh Shell
claude mcp add --transport http slatebox https://app.slatebox.com/mcp \
  --header "Authorization: Bearer $SLATEBOX_API_TOKEN"
```

<!-- /tabs -->

## Ask for a diagram

| Ask Claude | You get |
| --- | --- |
| “Make a mind map of our Q1 launch ideas.” | A mind map on a new private slate, and its link |
| “Draw the services in this repo and what each one talks to.” | A flowchart of connected notes you can rearrange |
| “Turn this Mermaid into a slate.” | Real notes and lines from a flowchart, mind map or Gantt chart |
| “Import `docs/payments.drawio` onto a new slate.” | The draw.io diagram as editable notes, lines and frames (`import_diagram`) |
| “Read the slate I just shared and list the open questions.” | Claude reads the notes, lines, boards and comments (`get_slate`) |
| “Export that slate as Mermaid into `docs/architecture.md`.” | The slate as Mermaid text (`export_mermaid`), ready to commit |

## Work on it with your team

Open the link and share the slate. Teammates edit it with Claude at the same time. Claude shows up as a named pointer with its plan as a checklist. When Claude changes a slate someone else has open, its changes arrive as suggestions that anyone who can edit keeps or discards. [Keep or discard what agents suggest](agent-suggestions.md)

Claude acts as you: it reaches only the slates you can open, and it is told to ask you before deletes, large rewrites and wider sharing.

On your own Slatebox, use `/mcp` on its address instead, such as `https://boards.example.com/mcp`. <!-- feature:self-host -->[Self-host a whiteboard with single sign-on](../Installation/self-hosted-whiteboard-with-sso.md)<!-- /feature:self-host --><!-- feature:!self-host -->[Run your own Slatebox](../Installation/self-hosting.md)<!-- /feature:!self-host -->

Using ChatGPT, Cursor or another client? [Connect Slatebox to Claude, ChatGPT or Cursor](use-from-your-agent.md)

## Questions

### How do I connect Claude to a whiteboard?

In Claude, find Slatebox in [Claude's connector directory](https://claude.ai/directory?q=slatebox) (**Settings → Connectors**) and choose **Connect**, or run `claude mcp add --transport http slatebox https://app.slatebox.com/mcp` in Claude Code. Then sign in to Slatebox and choose **Allow**.

### Is it free?

Yes. Slatebox, its MCP server and every drawing tool are free and open source (MIT). Tools that use Slatebox's own agent, such as `create_presentation`, come with Slatebox Pro, a balance or your own key on Slatebox Cloud. [See pricing](https://slatebox.com/plans/)

### Can my team watch and edit while Claude draws?

Yes. A slate is a live canvas: everyone with the link and access sees Claude's notes arrive and edits beside it. Claude's changes to a slate someone else has open arrive as suggestions to keep or discard.

### Can Claude Code keep an architecture diagram up to date?

Claude Code can read a slate with `get_slate` or `export_mermaid` before a change and redraw it after. To redraw the map on every merge with no prompt at all, turn on Living architecture: code; Claude Code can then drill into any part with `architecture_drill`. [Architecture diagrams from GitHub](architecture-diagrams-from-github.md)

### Can I run the server myself?

Yes. Install `slatebox-mcp` from npm to run it on your machine, or run your own Slatebox, which serves the same endpoint at `/mcp`. [Draw diagrams over MCP](../Developers/SlateboxAPI/mcp-diagram-server.md)
