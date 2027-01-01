# What else agents can do

## Agent prompt

```text
Use describe to list the methods my Slatebox serves, then help me with one of these: build a smart component from my words, add a recipe to a project and set when it runs, import a board, or turn a past Zoom meeting into a slate. Preview changes first.

Read https://docs.slatebox.com/Developers/SlateboxAPI/agent-actions.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Developers/SlateboxAPI/agent-actions.md.
```

| To | Read |
| --- | --- |
| Give a slate depth, check it and return a STEP, DXF, 3MF or GLB file | [3D for agents and code](3d.md) |
| Lift a presentation into 3D | [Present in 3D](3d.md#present-in-3d) |



Your agent can also start a newsletter, resume, certificate, flyer, invitation, menu or post from a finished design. [Designs for agents and code](designs.md)


Every action is declared once, so the API, the MCP server and `slatebox exec` get it together. This page lists the tools for smart components, recipes, imports, sign-offs and Slatebox Live. [Connect an assistant](mcp.md) · [How exec works](exec.md)

Agents can do what people do in these areas too. The tools come from the same contract. The recipes and Slatebox Live tools, with their `recipes:*` and `live:*` permissions, are there where those features are installed; both are free on a self-hosted server.

| Tool | Reads or writes | Needs | Does |
| --- | --- | --- | --- |
| `draft_smart_component` | Writes | `slates:write` | Build a custom smart component (lanes, cards and drag rules) or a printable page from plain words, on a new private builder slate. Then change it with `edit_slate` and keep it with `save_library_draft`. Uses your agent allowance and is refused first when today's smart components are used up; one draft a minute, shared with your own board builder |
| `refine_smart_component` | Writes | `slates:write` | Change a smart component or another board you can edit in plain words ("add a Blocked lane that holds three"). The board answers and its change is saved by the board's own rules. It removes nothing: anything it would remove comes back in `held`, unsaved. Maps are changed with `edit_slate` |
| `update_slate_settings` | Writes | `slates:write` | Turn a slate's agent conversation on or off, or set the files attached to it. Who can open the slate changes through sharing, not here |
| `list_slate_versions`, `get_slate_version` | Reads | `slates:read` | List a slate's recent versions and read one. Slatebox keeps versions for three days: as the slate was before the first save in every ten minutes of work, before a restore, when the slate's owner or a manager of its project undoes or redoes an edit on a slate without a board and enough has changed, and whenever all or most of the notes are removed at once. On a slate with a board, a version holds the notes beside it. You see the versions your person sees: the slate's owner, or a manager of its project |
| `restore_slate_version` | Writes | `slates:write` | Put an earlier version back as one edit. It replaces the notes there now, so a script is held until it is confirmed. The slate keeps its owner, sharing and visibility, and a board on it stays as it is. An agent can restore only where it may edit directly: on a self-hosted Slatebox whose admin turns it on, not on Slatebox Cloud. It takes its own restore back with `undo_my_edit` (`slates.undo`) for three days. [Earlier versions of a slate](../../Using-Slatebox/earlier-versions.md) |
| `start_live_presentation`, `move_live_presentation`, `end_live_presentation`, `get_live_presentation` | Writes, Reads | `slates:write`, `slates:read` | Present a slate's presentation live to everyone who has it open, move them from step to step, and end it. Only someone who can edit the slate presents it |
| `recipes_draft` | Drafts (saves nothing) | `recipes:write` | Turn plain words into a recipe: what it reads, what it keeps up to date, and when it runs |
| `recipes_create` | Writes | `recipes:write` | Add a recipe to a project you edit, as a draft |
| `recipes_update` | Writes | `recipes:write` | Change a recipe, including when it runs (its schedule) |
| `recipes_activate` | Writes | `recipes:write` (and `recipes:grant` for one that posts outside Slatebox or came from the library) | Turn a recipe on. Each change it would make outside Slatebox still waits for approval unless the recipe has a permission for it |
| `recipes_pause`, `recipes_resume`, `recipes_delete` | Writes | `recipes:write` | Pause, resume or delete a recipe |
| `recipes_pause_mine` | Writes | `recipes:write` | Pause or resume every recipe that runs for you at once |
| `recipes.team.get` (exec and API) | Reads | `recipes:read` | Whether your team allows recipes. Only a team admin changes that, in the app |
| `recipes_grant` | Writes | `recipes:grant` | Let a recipe make one kind of change outside Slatebox without asking, such as a Slack post or a pull request, through your own connected account |
| `recipes_decide_write` | Writes | `recipes:grant` | Approve or decline a change a recipe is waiting to make outside Slatebox. Approving makes it now |
| `recipes_revoke` | Writes | `recipes:write` | Take back a recipe's permission. The recipe pauses until it's resumed |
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

`get_account` also says how many agent requests are left today in your daily allowance and when it starts again (`ai.agentAllowance`, `resetsAt`).

The token form, and the permissions an app may ask for, list only what your Slatebox uses: a self-hosted server without recipes or Slatebox Live doesn't offer their permissions.

### Recipes: what your agent can do for you

Your agent can do anything with your recipes that you can do in the app, including recipes that post outside Slatebox. To let it turn on a recipe that posts to Slack or opens pull requests, give a recipe a standing permission, or approve the changes a recipe is waiting to make, its token needs **Let my recipes change things outside Slatebox, and approve their changes** (`recipes:grant`). You choose that when you make the token or allow the app. Without it, the agent gets 403 `insufficient_scope` and nothing reaches outside Slatebox.

- It never goes past you: only your own recipes, your role in the project, and your own connected accounts. Another person's agent can't touch your recipes.
- Your team's settings still decide. If a team admin turns recipes off for the team, your agent's grants, approvals and turn-ons are refused too. Only a team admin changes that setting, in the app.
- The activity log records every step as your agent's, for you, such as "Claude, for Ana".
- You can stop anything: pause a recipe or all your recipes, take a permission back, or switch auto updates off.
- An app connected over OAuth gets this only if it asked for it and you allowed it. Zapier, Make and a recipe's own runs never get it.

These stay with you in the app: connecting an integration, signing off a version, sending evidence to a compliance tool, and starting to listen to a call.

