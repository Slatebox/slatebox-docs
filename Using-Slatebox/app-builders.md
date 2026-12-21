# Use Slatebox in Lovable, Replit or Bolt

## Agent prompt

```text
Help me connect Slatebox to the app builder I use (Lovable, Replit or Bolt). Give me the exact steps to add https://app.slatebox.com/mcp as a custom MCP server with OAuth sign-in, and tell me what the Slatebox consent page will ask. Once connected, ask the builder's agent to list the Slatebox tools and draw the app's screens as a flowchart on a new slate, then give me the slate link. Never ask me to paste a token into chat.

Read https://docs.slatebox.com/Using-Slatebox/app-builders.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/app-builders.md.
```

Lovable, Replit and Bolt each let you add a remote MCP server to their agent. Add Slatebox's, `https://app.slatebox.com/mcp`, and sign in to Slatebox: while the builder's agent works on your app, it can read the plan your team keeps on a slate, and draw flows, screen maps and project plans back onto a slate your team edits with you, live. Slatebox and its MCP server are free and open source.

## Connect your builder

| Builder | Steps |
| --- | --- |
| Lovable | Open **Connectors**, choose **Add custom**, then **MCP server**. Name it Slatebox, enter `https://app.slatebox.com/mcp`, keep **OAuth** and choose **Add & authorize**. |
| Replit | Open the **Integrations** page and add an MCP server under **MCP Servers for Replit Agent**: display name Slatebox, endpoint `https://app.slatebox.com/mcp`. Or open the [Add to Replit link](https://replit.com/integrations?mcp=eyJkaXNwbGF5TmFtZSI6IlNsYXRlYm94IiwiYmFzZVVybCI6Imh0dHBzOi8vYXBwLnNsYXRlYm94LmNvbS9tY3AifQ==), which fills both in. |
| Bolt | Open **Settings → Connectors (MCP)** and choose **Custom MCP server**. Name it Slatebox, enter `https://app.slatebox.com/mcp`, choose transport **HTTP** and authentication **MCP OAuth**, then **Connect**. |

Each builder opens Slatebox in your browser. Sign in, check the permissions and choose **Allow**. A guest account cannot connect apps, so register first. Leave any header or API key field empty: Slatebox uses sign-in, never a token pasted into the builder. [What happens when you connect](../Developers/SlateboxAPI/mcp.md#what-happens-when-you-connect)

| Setting | Value |
| --- | --- |
| Server URL | `https://app.slatebox.com/mcp`, or `/mcp` on your own Slatebox |
| Transport | Streamable HTTP |
| Authentication | OAuth with dynamic client registration and PKCE |

On Lovable, a workspace admin can also add the public MCP registry, `https://registry.modelcontextprotocol.io/v0/servers`, under **MCP registries**. Slatebox is listed there as `com.slatebox/slatebox`, so members find it without pasting the address.

## Ask while you build

| Ask | You get |
| --- | --- |
| “Read the slate for this project and build the screens it lists.” | The agent reads the notes and lines on your slate and works from them. |
| “Draw the sign-up flow you just built as a flowchart on a new slate.” | Connected notes on a private slate, and its link to share. |
| “Plan the next two weeks of this app as a Gantt chart in Slatebox.” | A project plan your team can move and present. |
| “Add a comment to the Checkout note saying the payment step is done.” | A comment under your name on that note. |

When the agent changes a slate someone else is on, its edits arrive as suggestions anyone who can edit keeps or discards. [Keep or discard what agents suggest](agent-suggestions.md)

## Good to know

- The connection belongs to you: the agent reaches only the slates you can open, and it is told to ask you before deletes, large rewrites and wider sharing.
- The builders use Slatebox while you chat with their agent. The app you publish does not get your Slatebox connection.
- To disconnect, remove Slatebox in the builder's connector settings, and choose **Disconnect** beside it in Slatebox under **Profile → Developer access → Connected apps**.

## Questions

### Is Slatebox free in Lovable, Replit and Bolt?

Yes. The canvas and the MCP server are free. Tools that use Slatebox's own AI, such as `create_presentation` and `generate_shape`, come with Slatebox Pro or a balance on Slatebox Cloud; `generate_shape` can also be one of the [few free agent requests a day](pricing.md#free-agent-requests-every-day). [See pricing](https://slatebox.com/plans/)

### Does Slatebox work with other app builders?

Any builder or agent that can add a remote MCP server with OAuth sign-in connects the same way. [Connect Slatebox to Claude, ChatGPT or Cursor](use-from-your-agent.md)
