---
title: Connect Slatebox to Claude, ChatGPT or Cursor
description: Connect Slatebox to Claude, Claude Code, ChatGPT, Cursor, VS Code or any MCP client with one address, https://app.slatebox.com/mcp, then sign in and ask for a mind map, a flowchart or a project plan. Your team edits the slate with you, live. Free and open source.
agentPrompt: >-
  Help me connect Slatebox to the agent I am talking to. Find out which client I use (Claude, Claude Code, ChatGPT, Cursor, VS Code or another MCP client),
  give me the exact steps from this guide to add https://app.slatebox.com/mcp, and tell me what the Slatebox consent page will ask.
  Once connected, make one small mind map of a topic I choose and give me the slate link. Never ask me to paste a token into chat.
---

# Connect Slatebox to Claude, ChatGPT or Cursor

Every agent connects to Slatebox the same way: add one address, `https://app.slatebox.com/mcp`, as a remote MCP server and sign in to Slatebox. Then ask it for a mind map, a flowchart, a project plan or a presentation: it draws on a slate and replies with the link, and your team edits the slate with you, live. Slatebox is free and open source (MIT), and so is its MCP server.

| | |
| --- | --- |
| MCP server | `https://app.slatebox.com/mcp` (Streamable HTTP) |
| Sign-in | OAuth in your browser, or a personal token as a `Bearer` header |
| Who can connect | Any registered Slatebox account, free. A guest account cannot connect apps, so register first |
| On your own Slatebox | `/mcp` on its address, such as `https://boards.example.com/mcp` |

## Claude

1. In Claude on the web or the desktop app, open **Settings → Connectors**.
2. Find **Slatebox** in [Claude's connector directory](https://claude.ai/directory?q=slatebox) and choose **Connect**.
3. Slatebox opens in your browser. Sign in, check the permissions and choose **Allow**.

The directory's Slatebox connector has the slate tools. For every tool, `exec` included, or for your own Slatebox, choose **Add custom connector** instead, enter `https://app.slatebox.com/mcp` (or `/mcp` on your own address), choose **Add**, then **Connect**.

Ask “Draw a flowchart of our refund process” and Claude replies with the slate link; `show_slate` also draws the slate inside the conversation.

## Claude Code

Add the server, then sign in from the `/mcp` menu:

<!-- tabs -->

```sh Shell
claude mcp add --transport http slatebox https://app.slatebox.com/mcp
```

<!-- /tabs -->

## The Slatebox plugin for Claude

The [Slatebox plugin](https://claude.ai/customize/plugins/id/60024c4a-0427-4e68-850c-b95535c21a3e%40anthropic-plugin-directory?via=directory) is in Claude's plugin directory, for Claude Code, Cowork and the Claude apps. It adds skills for mind maps, flowcharts, project plans, smart boards and presentations.

The plugin holds skills and commands only, no server. Its skills are written for the tools on `https://app.slatebox.com/mcp/apps`, so add that address as the Slatebox connector first:

- In the Claude apps, add the Slatebox connector from [Claude's connector directory](https://claude.ai/directory?q=slatebox) (**Settings → Connectors**), then sign in. It connects to that address.
- In Claude Code, run `claude mcp add --transport http slatebox https://app.slatebox.com/mcp/apps`, then run `/mcp`, choose `slatebox` and sign in.

To share it with everyone who works in a repository, add `--scope project`, which writes the project's `.mcp.json`. More on Claude and Claude Code: [Connect Claude to a shared whiteboard](connect-claude-to-a-whiteboard.md)

## ChatGPT

1. In ChatGPT's settings, turn on developer mode for apps and connectors.
2. Create an app named Slatebox with the MCP server URL `https://app.slatebox.com/mcp` and OAuth authentication.
3. Slatebox opens in your browser. Sign in, check the permissions and choose **Allow**.

Ask “Draw our customer onboarding as a flowchart and show it to me.” ChatGPT draws the slate and shows it in the conversation, with **Open in Slatebox**.

## Cursor

Add a server named `slatebox` to `.cursor/mcp.json` in your project, or to `~/.cursor/mcp.json` for every project, then sign in when Cursor asks:

<!-- tabs -->

```json JSON
{
  "mcpServers": {
    "slatebox": {
      "url": "https://app.slatebox.com/mcp"
    }
  }
}
```

<!-- /tabs -->

Ask “Draw this repo's services and how they talk as a slate.” The agent reads the code, draws notes and labeled lines, and replies with the link.

## VS Code

Add a server named `slatebox` of type `http` to `.vscode/mcp.json`, then sign in when VS Code asks:

<!-- tabs -->

```json JSON
{
  "servers": {
    "slatebox": {
      "type": "http",
      "url": "https://app.slatebox.com/mcp"
    }
  }
}
```

<!-- /tabs -->

## Other clients

| Client | Steps |
| --- | --- |
| Lovable, Replit or Bolt | Add `https://app.slatebox.com/mcp` as a custom MCP server with OAuth sign-in. [Steps for each builder](app-builders.md) |
| Any other MCP client | Add `https://app.slatebox.com/mcp` as a remote server (Streamable HTTP, OAuth). A client without sign-in sends a personal token from **Profile → Developer access** as `Authorization: Bearer`, or runs `npx -y slatebox-mcp` with that token. |

Each client opens Slatebox in your browser. Sign in, check the permissions and choose **Allow**. [What happens when you connect](../Developers/SlateboxAPI/mcp.md#what-happens-when-you-connect)

## Ask for a drawing

| Ask | You get |
| --- | --- |
| “Make a mind map of our Q1 launch ideas.” | A mind map on a new private slate, and its link. |
| “Draw a flowchart of our refund process: request, review, approve or decline.” | Connected notes, with the decision as a branch. |
| “Turn this Mermaid into a slate.” | Real notes and lines from a flowchart, mind map or Gantt chart. |<!-- feature:solids -->
| “Draw our checkout as layers and give me the 3D link.” | A diagram that stacks in 3D, and a link that opens it there once you share it. [See a slate in 3D](see-a-slate-in-3d.md) |
| “Make a bracket with two 5 mm holes and give me a STEP file.” | A checked part at its real size, and a private download address. [3D for agents and code](../Developers/SlateboxAPI/3d.md) |
| “Present this in 3D.” | A presentation that starts flat, lifts into 3D and settles again. [Present in 3D](present-in-3d.md) |<!-- /feature:solids --><!-- feature:design-studio -->
| “Make a flyer for our open day, October 3, 10 to 4, 12 Dock Street.” | A finished design with your words on it, on a new private slate, and what you did not say. [Designs for agents and code](../Developers/SlateboxAPI/designs.md) |
| “Here is my resume. Lay it out on one page.” | Your own jobs, schools and skills on a finished page you can go on editing. |
| “A forklift safety certificate for Omar Haddad, March 12, 2027, Harbor Logistics.” | A certificate on Letter or A4, with a line to sign on. |<!-- /feature:design-studio -->
| “Plan a launch as a Gantt chart.” | A project plan you can move and present. |
| “Add a retro board to this slate.” | Lanes for Went well, Change and Try. |

Open the link and share it: your teammates edit the slate with you, live. When your agent changes a slate someone else is on, its edits arrive as suggestions anyone who can edit keeps or discards. [Keep or discard what agents suggest](agent-suggestions.md)

## What your agent can do

`exec` runs a short script against the typed Slatebox client and reaches everything Slatebox does. Beside it sit the core typed tools: `create_slate`, `import_mermaid`, `edit_slate`, `show_slate`, `create_presentation` and more. Every other typed tool, such as `export_mermaid`, answers when your agent calls it by name. The prompts `mind_map`, `flowchart`, `project_plan` and `presentation` start a drawing from a topic. [Every tool](../Developers/SlateboxAPI/mcp.md#what-your-assistant-gets)

Your agent acts as you: it reaches only the slates you can open, and it is told to ask you before deletes, large rewrites and wider sharing. On the slate it shows up as a named pointer with its plan as a checklist.

## Run it on your own Slatebox

A self-hosted Slatebox serves the same endpoint at `/mcp` on its own address. Give your agent that address instead. <!-- feature:self-host -->[Run your own Slatebox](../Installation/install-with-docker.md)<!-- /feature:self-host --><!-- feature:!self-host -->[Run your own Slatebox](../Installation/self-hosting.md)<!-- /feature:!self-host -->

## Questions

### How do I connect Claude to Slatebox?

In Claude, open **Settings → Connectors**, find Slatebox in [Claude's connector directory](https://claude.ai/directory?q=slatebox), choose **Connect**, and allow it in Slatebox. For every tool, choose **Add custom connector** with `https://app.slatebox.com/mcp` instead. In Claude Code, run `claude mcp add --transport http slatebox https://app.slatebox.com/mcp` and sign in from the `/mcp` menu.

### How do I connect ChatGPT to Slatebox?

Turn on developer mode for apps and connectors in ChatGPT's settings, create an app named Slatebox with the MCP server URL `https://app.slatebox.com/mcp` and OAuth authentication, then sign in to Slatebox and choose **Allow**.

### How do I connect Cursor to Slatebox?

Add a server named `slatebox` with the URL `https://app.slatebox.com/mcp` to `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` for every project, and sign in when Cursor asks.

### Is the Slatebox MCP server free?

Yes. The MCP server, the command line and the HTTP API are free on Slatebox Cloud and on a self-hosted Slatebox. Tools that use Slatebox's own AI, such as `create_presentation` and `generate_shape`, come with Slatebox Pro or a balance on Slatebox Cloud; `generate_shape` can also be one of the [few free agent requests a day](pricing.md#free-agent-requests-every-day). [See pricing](https://slatebox.com/plans/)

### Which agents work with Slatebox?

Any MCP client that supports remote servers, such as Claude, Claude Code, ChatGPT and Cursor, and the app builders Lovable, Replit and Bolt. A client without OAuth sign-in can send a personal token from **Profile → Developer access**.

### Is Slatebox open source?

Yes. The app, the SlateboxJS engine and the relay are MIT licensed, except the app's `enterprise/` folder of outside-agent connections. [Licenses](../Developers/readme.md#licenses)

### How do I disconnect an agent?

Open **Profile → Developer access** and choose **Disconnect** beside the app under **Connected apps**. Its next request is refused.
