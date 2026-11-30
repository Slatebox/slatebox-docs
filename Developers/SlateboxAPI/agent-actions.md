# What else agents can do

## Agent prompt

```text
Use describe to list the methods my Slatebox serves, then help me with one of these: build a smart component from my words, add a recipe to a project and set when it runs, import a board, or turn a past Zoom meeting into a slate. Preview changes first.

Read https://docs.slatebox.com/Developers/SlateboxAPI/agent-actions.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Developers/SlateboxAPI/agent-actions.md.
```

Every action is declared once, so the API, the MCP server and `slatebox exec` get it together. This page lists the tools for smart components, recipes, imports, sign-offs and Slatebox Live. [Connect an assistant](mcp.md) · [How exec works](exec.md)

Agents can do what people do in these areas too. The tools come from the same contract.

| Tool | Reads or writes | Needs | Does |
| --- | --- | --- | --- |
| `draft_smart_component` | Writes | `slates:write` | Build a custom smart component (lanes, cards and drag rules) or a printable page from plain words, on a new private builder slate. Then change it with `edit_slate` and keep it with `save_library_draft`. Uses your agent allowance and is refused first when today's smart components are used up; one draft a minute, shared with your own board builder |
| `recipes_draft` | Drafts (saves nothing) | `recipes:write` | Turn plain words into a recipe: what it reads, what it keeps up to date, and when it runs |
| `recipes_create` | Writes | `recipes:write` | Add a recipe to a project you edit, as a draft |
| `recipes_update` | Writes | `recipes:write` | Change a recipe, including when it runs (its schedule) |
| `recipes_activate` | Writes | `recipes:write` | Turn a recipe on. If it would change anything outside Slatebox, you approve that yourself in the app first |
| `recipes_pause`, `recipes_resume` | Writes | `recipes:write` | Pause or resume a recipe |
| `recipes_run`, `recipes_preview` | Writes, Reads | `recipes:run` | Run a recipe now, or see what it would change |
| `recipes_list`, `recipes_get`, `recipes_runs` | Reads | `recipes:read` | Read a project's recipes, one recipe, and its runs |
| `recipes_hooks_add`, `recipes_hooks_list` | Writes, Reads | `recipes:write`, `recipes:read` | Add or list the webhooks that start a recipe |
| `list_miro_boards`, `import_miro_board` | Reads, Writes | `slates:read`, `slates:write` | List your Miro boards and draw one as editable notes, lines and frames. You connect Miro yourself first |
| `list_signed_off_versions`, `get_signed_off_version` | Reads | `slates:read` | List a slate's signed-off versions and check one. Only a person signs off |
| `live_status`, `live_usage` | Reads | `live:read` | Whether the agent may listen to your calls here, and your listening minutes this month |
| `list_listened_calls`, `get_call_transcript` | Reads | `live:read` | The calls the agent listened to, and a call's kept transcript |
| `list_zoom_meetings`, `import_zoom_meeting` | Reads, Writes | `live:read`, `live:write` and `slates:write` | List your recent Zoom meetings and turn a past one into a slate you can edit |

Calls, transcripts and your Zoom meetings are read only by you, your agents and your own tokens. An app connected to Slatebox (signed in with OAuth) is refused them, even with `live:read` or `live:write`; it may still ask `live_status`.

Recipes, Miro, sign-offs and Slatebox Live are on Slatebox Cloud and on self-hosted servers where they are turned on. The MCP `describe` tool lists every method your Slatebox serves.

These stay with you in the app: connecting an integration, letting a recipe change anything outside Slatebox, signing off a version, sending evidence to a compliance tool, and starting to listen to a call.

