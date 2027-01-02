# Connect an assistant: Agents and MCP

## Agent prompt

```text
Help me connect my assistant to Slatebox through MCP. Use the hosted address https://app.slatebox.com/mcp (or /mcp on my own Slatebox) unless I ask to run the server on my machine. Tell me the exact steps for my client, and what the Slatebox consent page will ask. Once connected, list the tools and make one small mind map with import_mermaid to prove it works, then give me the slate link. Never ask me to paste a token into chat.

Read https://docs.slatebox.com/Developers/SlateboxAPI/mcp.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Developers/SlateboxAPI/mcp.md.
```

Add `https://app.slatebox.com/mcp` to your assistant as a remote MCP server. It sends you to Slatebox to sign in and choose what it may do, and then it can draw mind maps, flowcharts and project plans on your slates. On your own Slatebox, the address is `/mcp` on its origin.

## What your assistant gets

`exec` and `describe` are always listed. `exec` runs a short script against the typed Slatebox client, so one call can read a slate, decide and save; `describe` explains the client: with no input, a short index of its areas and their method names, then the full types for the area or words you ask about. [How exec works](exec.md) · [Learn the client with describe](#learn-the-client-with-describe)

There is one typed tool per client method, generated from the same contract as the client. Each typed tool is an exec script of one call, so it meets the same checks, holds and audit record as a script. By default the server lists eleven of them beside `exec` and `describe`, the core tools: `list_slates`, `get_slate`, `create_slate`, `edit_slate`, `show_slate`, `import_mermaid`, `create_presentation`, `list_components`, `search_icons`, `start_course_build` and `show_course`. Every tool in the tables below answers when your assistant calls it by name, listed or not, so nothing is out of reach: `exec` reaches every method and `describe` lists them. Listing every typed tool would take well over 100,000 tokens of your assistant's context before you type a word; the default list takes about 9,000. To list them all for one connection, add `?tools=all` to the address: `https://app.slatebox.com/mcp?tools=all`. [Which tools are listed](#which-tools-are-listed)

| Tool | Reads or writes | Needs | Does |
| --- | --- | --- | --- |
| `create_slate` | Writes | `slates:write` | Create a private flowchart from steps written as `A -> B`, or a decision map from a one-line question, and return its link |
| `import_mermaid` | Writes | `slates:write` | Draw a mind map, flowchart or project plan (Gantt chart) written in Mermaid as editable notes and lines |
| `import_diagram` | Writes | `slates:write` | Turn a diagram file from draw.io, Visio, Lucidchart, Excalidraw and other tools into editable notes, lines and frames on a slate, keeping where its shapes were drawn |
| `list_slates` | Reads | `slates:read` | List your slates, or your team's that you may open, newest first, with each one's link |
| `get_slate` | Reads | `slates:read` | Read a slate's notes, lines, boards, comments and revision |
| `edit_slate` | Writes | `slates:write` | Add, change, connect, lay out or remove notes and lines, and edit boards; `mode: "preview"` saves nothing |
| `undo_my_edit` | Writes | `slates:write` | On a self-hosted Slatebox whose admin turns on direct edits, and once a person lets the agent edit directly: take back your own newest canvas edit on a slate, never anyone else's; what someone changed since stays and is listed |
| `redo_my_edit` | Writes | `slates:write` | Make again the edit you last undid, if you have made no edit on that slate since |
| `decide_suggestions` | Writes | `slates:write` | Keep or discard what an agent suggested on a slate, or undo one agent action that was kept |
| `add_media_note` | Writes | `slates:write` | Add a YouTube, Vimeo or Loom video to a slate as a note that plays in place when pressed |
| `lookup_media` | Writes | `slates:write` | Read a YouTube, Vimeo or Loom link: its title, author and a poster stored by Slatebox, ready for a video note |
| `export_mermaid` | Reads | `slates:read` | Read a slate as Mermaid text |
| `copy_slate` | Writes | `slates:write` | Make a private copy of a slate you may edit, or of a public slate. To use something from the library, use `use_library_item` |
| `delete_slate` | Writes | `slates:delete` | Move one of your own slates to the trash for 30 days, with its sharing and comments (`restore_slate` brings it back). Only the owner can |
| `list_comments` | Reads | `slates:read` | Read the comments on a slate's notes, or on one note |
| `add_comment` | Writes | `slates:write` | Comment on a note, under your name, where the slate's sharing lets you comment. `@Slatebox ...` asks the Slatebox agent |
| `resolve_comments` | Writes | `slates:write` | Mark a note's comments resolved, or open them again, where you may comment |
| `remove_comment` | Writes | `slates:delete` | Remove a comment you wrote, or a Slatebox agent reply on a slate you may edit |
| `list_agent_tasks` | Reads | `slates:read` | See the agent tasks on a slate you may edit: open ones to claim, who is on each, what waits for a person, and each task's log |
| `ask_agent` | Writes | `slates:write` | Give the Slatebox agent, or any agent, a task on a slate you may edit. It works in the open and holds removals for a person |
| `update_agent_task` | Writes | `slates:write` | Claim an open agent task, add to its log, hand it on, or complete, fail or cancel it. Only a person approves |
| `generate_shape` | Writes | `slates:write` | Draw custom note outlines from a description, such as a rocket or a speech bubble. Uses AI |
| `list_shapes` | Reads | `slates:read` | List the custom note shapes you and your team saved |
| `apply_shape` | Writes | `slates:write` | Give notes a built-in or custom shape |
| `search_icons` | Reads | `slates:read` | Search The Noun Project for icons to use as note shapes, each with the credit to show |
| `create_presentation` | Writes | `slates:write` | Make a presentation from a slate you may edit, a topic, or an outline (one point per line): a topic or an outline is drawn as a mind map on a new private slate first, in the same call. Returns its steps, layouts and captions, and a link that plays it. Uses Slatebox's agent; `mode: "preview"` saves nothing |
| `get_presentation` | Reads | `slates:read` | Read a slate's presentation: its style and each step's layout and caption |
| `style_presentation` | Writes | `slates:write` | Switch a slate's presentation to another style, keeping its steps |
| `list_components` | Reads | `slates:read` | List the boards and starters you can add to a slate, such as pipeline and budget boards |
| `get_component` | Reads | `slates:read` | Read one board or starter in full |
| `check_board_move` | Reads | `slates:read` | Check whether a card may move to a lane, and why not, without moving it |
| `show_slate` | Reads | `slates:read` | Show a slate to you in the conversation, with a link that opens it in Slatebox |
| `send_feedback` | Writes | Any token | Send your idea, problem or question to the Slatebox team (on a self-hosted server, to its admin). Held until confirmed; the agent is told to ask you first |
| `draft_smart_component` | Writes | `slates:write` | Build a custom smart component (lanes, cards and drag rules) or a printable page from plain words, on a new private builder slate. Then change it with `edit_slate` and keep it with `save_library_draft` |
| `list_signed_off_versions` | Reads | `slates:read` | List a slate's signed-off versions: who signed each off and when, and whether the slate as saved now is signed off |
| `get_signed_off_version` | Reads | `slates:read` | Check one signed-off version: its hash, who signed it off and when, and whether its chain of sign-offs checks out |
| `watch_slate_live` | Reads | `slates:read` | Get a read-only seat in a slate's live room, with a short-lived token, to follow edits as people make them. Watching a slate live needs the right to edit it while a board on it keeps notes hidden |
| `draw_security_slate` | Writes | `slates:write` | Draw a threat model with STRIDE prompts, an EU Cyber Resilience Act Annex VII documentation slate, FDA premarket security architecture views, or a component architecture from a repository's model |
| `get_slate_security` | Reads | `slates:read` | Read what each note and line on a slate is in security terms, with plain checks, STRIDE prompts and tables |
| `set_slate_security` | Writes | `slates:write` | Say what notes and lines are in security terms: a service, data store or trust boundary, and what a line carries, its protocol, encryption and sign-in |
| `list_projects` | Reads | `projects:read` | List your projects (shareable drives of slates), owned and shared, with your role in each |
| `get_project` | Reads | `projects:read` | Read a project or folder: its folders, its place in the project and your role |
| `list_project_slates` | Reads | `projects:read` | List the slates in a project or folder, newest first, with each one's link |
| `create_project` | Writes | `projects:write` | Make a project, or a folder in one, and return its link |
| `update_project` | Writes | `projects:write` | Rename a project or folder, move a folder within its project, or pause its recipes |
| `move_slate_to_project` | Writes | `projects:write` | Put one of your slates in a project or folder, move it between them, or take it out |
| `delete_project` | Writes | `projects:write` | Delete a folder, or a whole project you own. It cannot be undone |
| `move_slates` | Writes | `projects:write` | Move up to 100 slates between the folders of one of your projects, all or none |
| `set_project_view` | Writes | `projects:write` | Choose grid, list or large pictures, the sort and the folder tree for one of your projects |
| `propose_project_organization` | Writes | `projects:write` | Ask the agent to propose folders and moves for one of your projects. Nothing moves until a person keeps it |
| `get_project_organization` | Reads | `projects:read` | Read a project's Auto-organize proposals, and whether a kept one can still be undone |
| `apply_project_organization` | Writes | `projects:write` | Keep all or some of an Auto-organize proposal: make its folders and move its slates. Held until confirmed; the agent is told to ask you first |
| `undo_project_organization` | Writes | `projects:write` | Put back the slates a kept Auto-organize moved, within 30 days, and remove the folders it made if empty |
| `get_project_sharing` | Reads | `projects:share` | See who can open a project, with each person's, team's and the link's role |
| `share_project` | Writes | `projects:share` | Share a project with a person, your team or anyone with the link, at a role, or take access away |
| `list_profile_facts` | Reads | `profile:read` | Read your About you facts, each with where it came from, and whether personalization is on |
| `get_profile_settings` | Reads | `profile:read` | Read whether personalization is on, and which sources may add to About you |
| `add_profile_fact` | Writes | `profile:write` | Add a fact to About you, in your words |
| `update_profile_fact` | Writes | `profile:write` | Change the words or the kind of one About you fact |
| `hide_profile_fact` | Writes | `profile:write` | Hide one About you fact so it is never used, or show it again |
| `remove_profile_fact` | Writes | `profile:write` | Remove one About you fact |
| `clear_profile_facts` | Writes | `profile:write` | Remove every About you fact, or those from one kind of source |
| `list_ideas_for_you` | Reads | `profile:read` | Read the smart components and printable pages suggested for your work, each with why it fits |
| `refresh_ideas_for_you` | Writes | `profile:write` | Ask the agent for new ideas made for your work, from About you and your connected tools |
| `build_idea_for_you` | Writes | `profile:write` | Build one idea: drafted from your words, saved as your private library draft and opened on a new private slate |
| `dismiss_idea_for_you` | Writes | `profile:write` | Turn down one idea, so it is not suggested again |
| `create_slate_invite` | Writes | `slates:share` | Turn on a slate's unlisted invitation link, or change its role |
| `revoke_slate_invite` | Writes | `slates:share` | Withdraw the invitation link and make the slate private again |
| `show_plan` | Writes | `slates:write` | Show the people on a slate a short checklist of what the assistant is about to do |
| `tick_plan_step` | Writes | `slates:write` | Mark a step of that checklist as doing, done or skipped |
| `keep_presentation_suggestion` | Writes | `slates:write` | Keep a presentation suggestion |
| `get_account` | Reads | — | Read your account: name, team and what you can use |
| `describe_instance` | Reads | — | Describe the Slatebox server: name, version and what it can do |
| `get_ai_settings` | Reads | `ai:settings` | Read your AI connections and which one each feature uses; keys are never returned |
| `update_ai_settings` | Writes | `ai:settings` (and `ai:admin` for a team or the server) | Add, change or remove AI connections, and choose one per feature |
| `check_ai_connection` | Reads | `ai:settings` (and `ai:admin` for a team or the server) | Test an AI connection before Slatebox drafts with it |
| `export_team` | Writes | `team:export` | For a team admin: a one-time download address for everything the team owns, to move it or keep a copy |
| `team_from_slate` | Writes | `team:import` | Add the people on a slate to your team |
| `start_team_import` | Writes | `team:import` | For a server administrator: a one-time address to upload a team export to |
| `list_team_imports` | Reads | `team:import` | List recent team imports, pending ones first |
| `get_team_import` | Reads | `team:import` | Read one team import and its report |
| `confirm_team_import` | Writes | `team:import` | Make a pending imported team live, and optionally email its people to claim their accounts |
| `invite_team_import_person` | Writes | `team:import` | Email one person from a confirmed import whose address you have checked |
| `discard_team_import` | Writes | `team:import` | Delete a pending imported team and everything the import wrote |

Every tool has a title and says whether it reads, deletes, repeats safely and reaches outside Slatebox, so your client can ask you before a change. `delete_slate` and `remove_comment` are held until they are confirmed, as any removal is, and the agent is told to ask you first. `update_agent_task` is marked as able to delete, because it can cancel someone else's task, but nothing on the slate is removed. [Agent tasks](slates.md#agent-tasks) `undo_my_edit` and `redo_my_edit` are marked as able to delete too, because taking back an edit can remove the notes it added. `check_ai_connection` saves nothing but reaches the AI provider or address it tests.

**AI settings on Slatebox Cloud.** The canvas is free. On Slatebox Cloud, everyone gets a few free agent requests a day; past them, agent features come with Slatebox Pro, or use your own model key and spend no Slatebox credits; on a self-hosted Slatebox, the administrator's keys or your own turn them on. So `update_ai_settings` and `check_ai_connection` take levels `me` and `team` on Cloud too; there an address must be public `https`. [Choose your AI](../../Using-Slatebox/choose-your-ai.md#set-it-up-with-an-agent)

**Needs** is the permission the tool uses ([permissions](#what-happens-when-you-connect)). An app that asks for nothing in particular is offered `slates:read`, `slates:write` and `slates:share`; a tool whose permission your connection lacks is refused at once with `insufficient_scope`, before anything is held. A signed-in app gets that refusal as HTTP 403 naming the permission to ask for, so it can send you back to the consent page for it; the refusal text asks you to reconnect the app and allow that permission. The 401 that starts sign-in asks for those three, and you can untick any of them on the consent page. The server's sign-in metadata lists every permission a tool can need: `slates:read`, `slates:write`, `slates:share`, `slates:delete`, `slates:add-photo`, `projects:read`, `projects:write`, `projects:share`, `classes:read`, `classes:write`, `profile:read`, `profile:write`, `ai:settings`, `ai:admin`, `ai:admin:read`, `audit:read`, `team:export`, `team:import`, `team:move` and `library:review`. Where the recipes and Slatebox Live features are installed it also offers `recipes:read`, `recipes:write`, `recipes:run`, `recipes:grant`, `live:read` and `live:write`, which are free on a self-hosted server. A tool that needs a permission you have not allowed is refused until you allow it. Deleting is its own permission: `slates:delete` is never part of `slates:write`. A personal token gets the refusal in the tool's result. `exec` uses the permissions of the calls its script makes.

**Prompts.** `mind_map`, `flowchart`, `project_plan` and `presentation` start the matching drawing from a topic, and `brainstorm` collects ideas on a topic as a mind map the team can add to live. `build_course` builds a public course on a topic with you, turn by turn, showing the draft and each change in the conversation. `install_slatebox` walks you through installing your own Slatebox on a machine you choose and ends with the `npx slatebox install` command to run there, which gives it a team address at `https://<name>.slatebox.team`; the local server offers it even before you have a token. [Run your own Slatebox](../../Installation/self-hosting.md)

**Resources.** `slatebox://client/slatebox.d.ts` (the client's types), `slatebox://client/guide.md` (its rules, errors, limits and examples), and any slate you can open as `slatebox://slates/{shareId}` (JSON) or `slatebox://slates/{shareId}/mermaid`.

### Which tools are listed

On Slatebox Cloud and a self-hosted Slatebox, one setting picks the list, with three values: `core` (the default, the core tools above), `all` (every typed tool) and `off` (only `exec` and `describe`). `exec` and `describe` stay in every case, and every typed tool answers by name in every case.

- **One connection:** add `?tools=all`, `?tools=core` or `?tools=off` to the address, such as `https://app.slatebox.com/mcp?tools=all`.
- **A self-hosted Slatebox:** set `SLATEBOX_MCP_TYPED_TOOLS=all` (or `core`, or `SLATEBOX_MCP_TYPED_TOOLS=off`) for its default.
- **The local server:** from `slatebox-mcp` 0.19.0 the package takes the same three values and lists the core tools by default. Start it with `--typed-tools all` (or set `SLATEBOX_MCP_TYPED_TOOLS=all`) to list every typed tool, or `--typed-tools off` for only `exec` and `describe`. With `--http`, one connection can ask for its own list: `http://127.0.0.1:3917/mcp?tools=all`. Earlier releases list every typed tool by default.

Each `/mcp?tools=` address has its own sign-in metadata that names that exact address, so a client that checks the address strictly signs in to `https://app.slatebox.com/mcp?tools=all` as it does to `/mcp`.

The server card at `/.well-known/mcp/server-card.json` lists the default list and says how to get the rest. The directory address, `/mcp/apps`, keeps its own list.

### Learn the client with describe

With no input, `describe` returns a short index: each area of the client with a one-line purpose and its method names, plus the rules, limits and a few recipes. The index takes about 4,600 tokens of your assistant's context. Ask for one part to get its full declarations and types:

| Call | Returns |
| --- | --- |
| `describe({})` | The index of areas and their method names |
| `describe({ area: "slates" })` | Every method in one area, with its declaration, types and the scope it needs |
| `describe({ q: "mermaid" })` | Up to 12 methods that match the words |
| `describe({ methods: ["slates.applyOperations"] })` | Up to 12 named methods |
| `describe({ include: ["instance"] })` | Adds this server's own block: its name, version and vocabularies |

A detailed answer stops at about 40,000 characters. What did not fit is named in `more`; ask for those with `methods`. An area name that does not exist returns the list of areas.

### The shared library's tools

The hosted server and the local package also list the shared library's tools, generated from the same contract: find, use, build and submit smart components, slates and presentations, and, for administrators, review them. [The shared library](library.md)

| Tool | Reads or writes | Needs | Does |
| --- | --- | --- | --- |
| `list_library` | Reads | `slates:read` | List published smart components, slates and presentations in the library, by kind, category or search words |
| `get_library_item` | Reads | `slates:read` | Read one library item with a version's content |
| `get_library_stats` | Reads | `slates:read` | Count the published components, slates and presentations, and the items in each category |
| `export_library` | Reads | `slates:read` | Read every published item with its content, a page at a time |
| `list_my_library` | Reads | `slates:read` | List your own library items with their status and review thread |
| `use_library_item` | Writes | `slates:write` | Copy a library slate or presentation, or add a component to a new slate or beside a slate's boards; `mode: "preview"` saves nothing |
| `branch_library_component` | Writes | `slates:write` | Start your own component on a private builder slate, from scratch or from a copy of another |
| `save_library_draft` | Writes | `slates:write` | Save the board on your builder slate as your own component |
| `submit_to_library` | Writes | `slates:share` | Send a component, slate or presentation for review. Held until confirmed; the agent is told to ask you first |
| `library_set_audience` | Writes | `slates:share` | Keep a library item to yourself, share it with your team, or send it for review. Held until confirmed; the agent is told to ask you first |
| `withdraw_library_item` | Writes | `slates:write` | Take back a submission, or take your published item out |
| `discard_library_draft` | Writes | `slates:write` | Delete one of your own drafts |
| `comment_on_library_item` | Writes | `slates:write` | Write in an item's review thread, as its author or a reviewer |
| `list_library_queue` | Reads | `library:review` | For administrators: the submissions waiting for review, oldest first |
| `open_library_review` | Writes | `library:review` | For administrators: make a private review copy of a submission |
| `refine_library_item` | Writes | `library:review` | For administrators: ask for a change in plain words; `mode: "preview"` shows it first. May use AI |
| `update_library_item` | Writes | `library:review` | For administrators: change an item's title, summary, description, category or search words |
| `approve_library_item` | Writes | `library:review` | For administrators: publish the review copy as a new version. Held until confirmed; the agent is told to ask you first |
| `request_library_changes` | Writes | `library:review` | For administrators: send a submission back to its author with a message |
| `reject_library_item` | Writes | `library:review` | For administrators: turn a submission down with the reason |
| `unpublish_library_item` | Writes | `library:review` | For administrators: take a published item out of the library, with a message |
| `feature_library_item` | Writes | `library:review` | Index, list or hide a published library item |
| `get_library_catalog` | Reads | `slates:read` | Browse the library catalog |
| `get_library_package` | Reads | `slates:read` | Download a library package |
| `import_library_package` | Writes | `slates:write` | Bring a library item into this server |
| `list_remote_library` | Reads | `slates:read` | Browse the Slatebox library from this server |
| `set_library_sync` | Writes | `library:review` | Turn getting more from the Slatebox library on or off |

`submit_to_library` and `approve_library_item` are held until they are confirmed, and the agent is told to ask you first: the first sends your work for review, the second publishes it for everyone. `refine_library_item` may use AI, from the connection chosen for **Library review and refinement**.

### More typed tools

These tools cover classes, courses, projects, rooms, embeds, versions, exports and the rest of the client. They are listed with `?tools=all` or `--typed-tools all`, and each one answers by name in every case. The **Does** column is the tool's title; `describe` with the tool's area, such as `describe({ area: "classes" })`, gives its full types.

Google Classroom rosters and grades work only on a self-hosted Slatebox whose admin turns Classroom on, not on Slatebox Cloud.

| Tool | Reads or writes | Needs | Does |
| --- | --- | --- | --- |
| `add_class_students` | Writes | `classes:write` | Add students to a class |
| `print_sign_in_cards` | Writes | A person | Refused for every app, agent and token (`person_required`): a class's teacher prints its sign-in cards, on the Classes page in Slatebox |
| `copy_class_forward` | Writes | `classes:write` | Copy a class to a new term |
| `add_class` | Writes | `classes:write` | Add a class. The teacher makes its class code on the Classes page |
| `get_class` | Reads | `classes:read` | Get a class |
| `list_classes` | Reads | `classes:read` | List your classes |
| `read_roster_photo` | Writes | `classes:write` | Read a roster picture |
| `remove_class_student` | Writes | `classes:write` | Remove a student from a class |
| `new_class_code` | Writes | A person | Refused for every app, agent and token (`person_required`): a class's teacher makes its code, on the Classes page in Slatebox |
| `set_group_work` | Writes | `classes:write` | Turn group work on or off |
| `list_classroom_classes` | Reads | `slates:read` | List the person's Google Classroom classes |
| `disconnect_classroom` | Writes | `slates:write` | Disconnect Google Classroom |
| `import_classroom_class` | Writes | `projects:write` | Bring a Google Classroom class into Slatebox |
| `post_to_classroom` | Writes | `slates:write` | Post a slate or Learn course to a Google Classroom class |
| `list_classroom_posts` | Reads | `slates:read` | List assignments Slatebox posted to Google Classroom |
| `send_classroom_grades` | Writes | `projects:write` | Send a Learn course's scores to Google Classroom as draft grades |
| `get_classroom_status` | Reads | `slates:read` | Read the Google Classroom connection |
| `answer_course_interview` | Writes | `slates:write` | Answer the course interview |
| `check_course_build` | Writes | `slates:write` | Check a course before publishing |
| `change_course_component` | Writes | `slates:write` | Change a course component |
| `discard_course_section` | Writes | `slates:write` | Discard a course section |
| `keep_course_section` | Writes | `slates:write` | Keep a course section |
| `preview_course_build` | Reads | `slates:read` | Preview a course as slates |
| `revise_course_section` | Writes | `slates:write` | Revise a course section |
| `make_course_preview` | Writes | `slates:write` | Preview a course on its slates |
| `start_course_build` | Writes | `slates:write` | Start a public course |
| `get_course_build` | Reads | `slates:read` | Read a course build |
| `try_course_component` | Writes | `slates:read` | Try a course component |
| `list_public_courses` | Reads | `slates:read` | List public courses |
| `export_indexable_courses` | Reads | `slates:read` | Export indexable courses |
| `feature_course` | Writes | `library:review` | Index or feature a course |
| `make_course_from_slate` | Writes | `slates:write` | Make a course from a slate |
| `list_my_courses` | Reads | `slates:read` | List your public courses |
| `get_public_course` | Reads | `slates:read` | Read a public course |
| `publish_public_course` | Writes | `slates:share` | Publish a public course |
| `rate_course` | Writes | `projects:read` | Rate a course |
| `list_course_recalls` | Reads | `projects:read` | List quick recalls |
| `answer_course_recall` | Writes | `projects:read` | Answer a quick recall |
| `report_course` | Writes | `projects:read` | Report a course |
| `set_course_visibility` | Writes | `slates:share` | Set course visibility |
| `list_course_shelves` | Reads | `slates:read` | List course shelves |
| `unpublish_course` | Writes | `slates:share` | Take a course down |
| `improve_course_build` | Writes | `slates:write` | Improve a course |
| `talk_course_build` | Writes | `slates:write` | Talk through a course build |
| `get_my_courses` | Reads | `projects:read` | Get my courses |
| `add_course_resource` | Writes | `slates:write` | Add a resource for a course |
| `show_course` | Reads | `slates:read` | Show a course |
| `get_education` | Reads | — | Read the person's teacher or staff status |
| `request_education_review` | Writes | `profile:write` | Ask Slatebox to check a school |
| `verify_education` | Writes | `profile:write` | Send a teacher or staff verification link |
| `set_educator_mode` | Writes | `profile:write` | Turn educator mode (staff preview) on or off |
| `get_embed` | Reads | `slates:read` | Embed a slate |
| `export_presentation` | Reads | `slates:read` | Export a presentation as PDF or PowerPoint |
| `export_slate` | Reads | `slates:read` | Export a slate as a file |
| `add_private_idea` | Writes | `slates:write` | Add a private idea |
| `clear_private_round` | Writes | `slates:write` | Clear a private round |
| `cluster_ideas` | Writes | `slates:write` | Group revealed ideas |
| `get_private_round` | Reads | `slates:read` | Read a private round |
| `reveal_private_round` | Writes | `slates:write` | Reveal a private round |
| `start_private_round` | Writes | `slates:write` | Start a private round |
| `create_infographic` | Writes | `slates:write` | Make an infographic on a slate |
| `export_infographic` | Writes | `slates:read` | Export an infographic as a file |
| `get_infographic` | Reads | `slates:read` | Read a slate's infographic |
| `make_infographic_hero` | Writes | `slates:write` | Make an infographic's hero picture |
| `plan_infographic` | Writes | `slates:write` | Plan an infographic (fact sheet and three looks) |
| `list_infographic_themes` | Reads | `slates:read` | List infographic looks and section kinds |
| `update_infographic` | Writes | `slates:write` | Change an infographic |
| `get_slate_facts` | Reads | `slates:read` | Read the facts on a slate |
| `update_slate_fact` | Writes | `slates:write` | Change a fact on a slate |
| `relayout_infographic` | Writes | `slates:write` | Re-lay out an infographic slate from its facts |
| `protect_slate_invite` | Writes | `slates:share` | Password or end date on a slate link |
| `invite_by_email` | Writes | `slates:share` | Invite someone to a slate by email (the owner sends it) |
| `answer_check` | Writes | `slates:read` | Answer a knowledge check |
| `assign_course` | Writes | `projects:write` | Assign a course |
| `list_check_attempts` | Reads | `slates:read` | List knowledge check attempts |
| `apply_course_suggestion` | Writes | `projects:write` | Keep a course suggestion |
| `draft_course_step` | Writes | `projects:write` | Draft a course step with the agent |
| `list_course_suggestions` | Reads | `projects:read` | Read course suggestions |
| `propose_course_outline` | Writes | `projects:write` | Plan a course with the agent |
| `review_course` | Reads | `projects:read` | Review a course before publishing |
| `revise_course_step` | Writes | `projects:write` | Revise a course step |
| `make_course_slates` | Writes | `projects:write` | Make a course into slates |
| `undo_course_suggestion` | Writes | `projects:write` | Undo a kept course suggestion |
| `list_certificates` | Reads | `projects:read` | List my certificates |
| `get_enrolled_course` | Reads | `projects:read` | Read a course you are taking |
| `get_course_results` | Reads | `projects:read` | Read course results |
| `mark_course_step` | Writes | `projects:read` | Open a course step |
| `enroll_in_course` | Writes | `projects:read` | Start a library course |
| `end_exercise` | Writes | `projects:write` | End a group exercise |
| `get_exercise` | Reads | `projects:read` | Read a group exercise |
| `add_exercise_idea` | Writes | `projects:read` | Add an idea to an exercise |
| `join_exercise` | Writes | `projects:read` | Join a group exercise |
| `next_inject` | Writes | `projects:write` | Reveal the next inject |
| `reveal_exercise_round` | Writes | `projects:write` | Reveal an exercise round |
| `start_exercise` | Writes | `projects:write` | Start a group exercise |
| `cast_exercise_vote` | Writes | `projects:read` | Vote in an exercise |
| `get_certificate` | Reads | `projects:read` | Read a certificate |
| `get_check_key` | Reads | `slates:write` | Read a knowledge check's answers |
| `mark_step_seen` | Writes | `projects:read` | Mark a course step seen |
| `list_my_learning` | Reads | `projects:read` | List my courses |
| `list_my_enrollments` | Reads | `projects:read` | List library courses I am taking |
| `get_course_progress` | Reads | `projects:read` | Read a course and your progress |
| `get_public_course_allowance` | Reads | `slates:read` | Public course allowance today |
| `publish_course` | Writes | `projects:write` | Publish a course |
| `course_report` | Reads | `projects:read` | Report on a course's learners |
| `answer_course_step` | Writes | `projects:read` | Answer a course question |
| `revoke_certificate` | Writes | `projects:write` | Revoke a certificate |
| `set_course` | Writes | `projects:write` | Make a project a course |
| `set_check_key` | Writes | `slates:write` | Set a knowledge check's answers |
| `start_check_attempt` | Writes | `slates:read` | Start a knowledge check |
| `submit_check` | Writes | `slates:read` | Submit a knowledge check |
| `get_course_tally` | Reads | `projects:read` | Read how the class answered |
| `unassign_course` | Writes | `projects:write` | Take back a course assignment |
| `update_course_path` | Writes | `projects:write` | Change a course's steps |
| `set_certificate_sharing` | Writes | `projects:write` | Choose how a badge is shared |
| `get_lti_class` | Reads | `projects:read` | Read an LMS class |
| `list_lti_classes` | Reads | `projects:read` | List your LMS classes |
| `sync_lti_class` | Writes | `projects:write` | Bring in an LMS class list |
| `end_live_presentation` | Writes | `slates:write` | End a live presentation |
| `get_live_presentation` | Reads | `slates:read` | Read a live presentation |
| `move_live_presentation` | Writes | `slates:write` | Move a live presentation |
| `start_live_presentation` | Writes | `slates:write` | Present a slate live |
| `set_speaker_notes` | Writes | `slates:write` | Write speaker notes |
| `add_library_item_to_project` | Writes | `projects:write` | Add a library item to a project |
| `list_project_items` | Reads | `projects:read` | List what a project holds |
| `ask_the_room` | Writes | `slates:write` | Ask the room |
| `list_room_asks` | Reads | `slates:read` | List questions for the room |
| `close_room_activity` | Writes | `slates:write` | Close answers |
| `end_room` | Writes | `slates:write` | End a room |
| `get_room` | Reads | `slates:read` | Read a room |
| `lock_room` | Writes | `slates:write` | Lock a room |
| `moderate_room_question` | Writes | `slates:write` | Moderate a question |
| `open_room` | Writes | `slates:write` | Open a room for phones |
| `open_room_activity` | Writes | `slates:write` | Ask the room |
| `list_room_people` | Reads | `slates:read` | List people in a room |
| `list_room_questions` | Reads | `slates:read` | List questions from a room |
| `remove_room_ask` | Writes | `slates:write` | Remove Ask the room |
| `remove_room_seat` | Writes | `slates:write` | Remove someone from a room |
| `get_room_results` | Reads | `slates:read` | Read room results |
| `reveal_room` | Writes | `slates:write` | Reveal room results |
| `rotate_room_code` | Writes | `slates:write` | New room code |
| `show_room_join_card` | Writes | `slates:write` | Show the join card |
| `unlock_room` | Writes | `slates:write` | Unlock a room |
| `delete_roster_student` | Writes | A person | Refused for every app, agent and token (`person_required`): whoever oversees a school roster deletes a student for good, on the Classes page in Slatebox |
| `disconnect_roster` | Writes | `classes:write` | Disconnect a school roster |
| `export_roster` | Reads | `classes:read` | Export a school roster |
| `upload_roster_file` | Writes | `classes:write` | Upload a OneRoster file |
| `set_classroom_policy` | Writes | `classes:write` | Set a school's classroom policy |
| `set_school_age_band` | Writes | `classes:write` | Set a school's age band |
| `roster_status` | Reads | `classes:read` | School roster status |
| `sync_roster` | Writes | `classes:write` | Sync a school roster |
| `update_slate_settings` | Writes | `slates:write` | Change a slate setting |
| `refine_smart_component` | Writes | `slates:write` | Change a board in words |
| `set_timer` | Writes | `slates:write` | Set the shared timer |
| `get_slate_trail` | Reads | `slates:read` | Read a slate's trail |
| `set_slate_parent` | Writes | `slates:write` | Set a slate's parent |
| `list_trash` | Reads | `slates:read` | List the trash |
| `delete_slate_for_good` | Writes | A person | Refused for every app, agent and token (`person_required`): only a person can delete a slate for good, on the Trash page in Slatebox |
| `empty_trash` | Writes | A person | Refused for every app, agent and token (`person_required`): only a person can delete every slate in the trash for good, on the Trash page in Slatebox |
| `restore_slate` | Writes | `slates:delete` | Bring a slate back from the trash, with its sharing and comments |
| `get_slate_version` | Reads | `slates:read` | Read an earlier version |
| `list_slate_versions` | Reads | `slates:read` | List a slate's recent versions |
| `restore_slate_version` | Writes | `slates:write` | Restore an earlier version |
| `cast_vote` | Writes | `slates:write` | Vote on a note |
| `clear_votes` | Writes | `slates:write` | Clear a dot vote |
| `get_votes` | Reads | `slates:read` | Read a dot vote |
| `reveal_votes` | Writes | `slates:write` | Reveal a dot vote |
| `start_vote` | Writes | `slates:write` | Start a dot vote |
| `summarize_votes` | Writes | `slates:write` | Summarize a dot vote |
| `delete_walkthrough` | Writes | `slates:write` | Delete a walkthrough |
| `get_walkthrough` | Reads | `slates:read` | Read a walkthrough |
| `list_walkthroughs` | Reads | `slates:read` | List walkthroughs |
| `apply_brand_kit` | Writes | `slates:write` | Apply the brand kit to a slate |
| `get_brand_kit` | Reads | `slates:read` | Read the brand kit |
| `request_evidence_send` | Writes | `slates:write` | Ask the person to send evidence |
| `get_huddle_link` | Reads | `slates:read` | Get the link to a slate's call |
| `request_sign_off` | Writes | `slates:write` | Ask the person to sign off a slate |

### Smart components, recipes, imports and Live

Agents can also build smart components from plain words, add and schedule recipes, import boards from other tools, read sign-offs and bring in past calls. [What else agents can do](agent-actions.md)


### 3D

Your assistant calls these through `exec` on `https://app.slatebox.com/mcp`: they have no tool of their own in the list. Ask `describe({ area: "solids" })`, or read [3D for agents and code](3d.md).

| Ask | Your assistant returns |
| --- | --- |
| “Draw our checkout in layers and show it in 3D.” | A link that opens the slate in 3D, no account needed once it is shared |
| “Make a bracket with two 5 mm holes and give me a STEP file.” | A checked part, and a private download address that lasts 15 minutes |
| “Present this in 3D.” | A presentation that starts flat, lifts into 3D and settles again |



### Designs

Your assistant calls these through `exec` on `https://app.slatebox.com/mcp`. They are in no tool list, `?tools=all` included. Ask `describe({ area: "designs" })`, or read [Designs for agents and code](designs.md).

| Ask | Your assistant returns |
| --- | --- |
| “Make a wedding invitation for Wren and Otis, June 6, in the orchard.” | A finished design with those words on a new private slate, its link, and what is missing |
| “Here is my resume. Lay it out on one page.” | Your jobs, schools and skills on a finished page, in your own words, and what is still a sample |
| “Make the June newsletter for Mill Lane from these two stories.” | A finished newsletter on Letter or A4, with both stories on it |
| “Is anything wrong with this flyer?” | Words that are too long, too faint or cut off, and how to put them right |


## See the slate in the conversation

In Claude, ChatGPT, VS Code and other assistants that show apps, `show_slate` draws the slate right in the conversation. Ask "Make a mind map of our Q1 launch ideas and show it to me."

- The view shows the notes and lines, and follows edits as people make them.
- **Open in Slatebox** opens the slate in your browser.
- Select a note to read it. If you may edit the slate, **Edit text** changes it. That change is your assistant's own edit, with the same checks, so it may arrive as a suggestion for people on the slate to keep.
- The view reads the slate with a key that only reads that one slate, lasts 15 minutes and is made for each call. Your assistant's model never sees the key. After 15 minutes, choose **Refresh**.
- The view loads nothing from anywhere and connects only to your Slatebox.

Assistants that do not show apps get the slate's name, link and note count instead.

## Connect Claude

1. In Claude, open **Settings → Connectors**.
2. Find **Slatebox** in [Claude's connector directory](https://claude.ai/directory?q=slatebox) and choose **Connect**.
3. Slatebox opens in your browser. Sign in, check the permissions and choose **Allow**. [What happens when you connect](#what-happens-when-you-connect)

The directory's Slatebox connector has the slate tools. For every tool, `exec` included, or for your own Slatebox, choose **Add custom connector** instead, enter `https://app.slatebox.com/mcp` (or `/mcp` on your own address), choose **Add**, then **Connect**.

You get the Slatebox tools in your conversations. Ask "Make a mind map of our Q1 launch ideas" and Claude replies with the slate link.

In Claude Code, add the server, then sign in from the `/mcp` menu:

<!-- tabs -->

```sh Shell
claude mcp add --transport http slatebox https://app.slatebox.com/mcp
```

<!-- /tabs -->

### The Slatebox plugin for Claude

The [Slatebox plugin](https://claude.ai/customize/plugins/id/60024c4a-0427-4e68-850c-b95535c21a3e%40anthropic-plugin-directory?via=directory) is in Claude's plugin directory, for Claude Code, Cowork and the Claude apps. It adds skills for mind maps, flowcharts, project plans, smart boards and presentations, and the `/slatebox:mindmap`, `/slatebox:flowchart` and `/slatebox:plan` commands.

The plugin holds skills and commands only, no server. Its skills are written for the tools on `https://app.slatebox.com/mcp/apps`, so add that address as the Slatebox connector first:

- In the Claude apps, add the Slatebox connector from [Claude's connector directory](https://claude.ai/directory?q=slatebox) (**Settings → Connectors**), then sign in. It connects to that address.
- In Claude Code, run `claude mcp add --transport http slatebox https://app.slatebox.com/mcp/apps`, then run `/mcp`, choose `slatebox` and sign in.

## Connect ChatGPT

1. In ChatGPT's settings, turn on developer mode for apps and connectors.
2. Create an app named Slatebox with the MCP server URL `https://app.slatebox.com/mcp` and OAuth authentication.
3. Slatebox opens in your browser. Sign in, check the permissions and choose **Allow**.

## Connect another client

Any client that supports remote MCP servers with OAuth connects the same way: give it `https://app.slatebox.com/mcp`. The first request answers 401 with the address of `/.well-known/oauth-protected-resource/mcp`; the client registers itself, opens the consent page, and exchanges the code with PKCE (S256).

| Client setting | Value |
| --- | --- |
| Server URL | `https://app.slatebox.com/mcp`, or `/mcp` on your own Slatebox |
| Transport | Streamable HTTP |
| Authentication | OAuth 2.1 with dynamic client registration |
| Redirect addresses | HTTPS, `http://localhost` or `http://127.0.0.1`, or the app's own scheme |

## Connect with a personal token

A client without sign-in sends a personal token instead. Create one in **Profile → Developer access** and keep it in your secret store.

<!-- tabs -->

```json JSON
{
  "mcpServers": {
    "slatebox": {
      "type": "http",
      "url": "https://app.slatebox.com/mcp",
      "headers": { "Authorization": "Bearer ${SLATEBOX_API_TOKEN}" }
    }
  }
}
```

<!-- /tabs -->

## What happens when you connect

1. The consent page asks you to sign in to Slatebox, with your password or an emailed link. A guest account cannot connect apps.
2. It names the app, says that Slatebox has not checked this app, and shows where you go back to afterwards.
3. It lists each permission the app asked for, with a sentence on what it allows. Untick any you do not want; you cannot add ones it did not ask for.
4. Choose **Allow** to go back to the app signed in, or **Deny** to refuse.

| Permission | Scope |
| --- | --- |
| **Read slates** | `slates:read` |
| **Create and edit slates** | `slates:write` |
| **Manage invitation links on slates I own** | `slates:share` |
| **Delete slates I own and remove comments** | `slates:delete` |
| **Read, change and test my own agent connections** | `ai:settings` |
| **Change and test the agent models for my team or this server (team admins and administrators only)** | `ai:admin` |
| **Export everything my team owns (team admins only)** | `team:export` |
| **Import a team export as a new team, and confirm or discard it (administrators only)** | `team:import` |
| **Review library submissions (administrators)** | `library:review` |
| **Read what Slatebox knows about me (About you)** | `profile:read` |
| **Add to and change what Slatebox knows about me (About you)** | `profile:write` |
| **See my projects and the slates in them** | `projects:read` |
| **Organize my projects** | `projects:write` |
| **Share projects I manage** | `projects:share` |
| **See the recipes in my projects and their runs** | `recipes:read` |
| **Add, change, pause and delete recipes, and their webhooks** | `recipes:write` |
| **Run and preview recipes, with my data** | `recipes:run` |
| **Let my recipes change things outside Slatebox, and approve their changes** | `recipes:grant` |
| **See my listening minutes, the calls the agent heard and their transcripts, and my recent Zoom meetings** | `live:read` |
| **Turn a past Zoom meeting into a slate I can edit** | `live:write` |

An app that asks for nothing in particular is offered **Read slates**, **Create and edit slates** and **Manage invitation links on slates I own**; untick any you do not want. Each access token lasts 1 hour and the app renews it itself; a connection unused for 30 days lapses, and the app asks you again. These sign-in tokens work on `/mcp` only and never open `/api/v1`.

The app acts as you: it reaches only the slates you can open, and it is told to ask you before deletes, large rewrites and wider sharing, as any script is. [Saves that wait for confirmation](exec.md#saves-that-wait-for-confirmation)

## Disconnect an app

Open **Profile → Developer access**. **Connected apps** lists each app with its permissions, when it connected and when it was last used. Choose **Disconnect**: the app's next request is refused, and it must ask you again.

An account can have 25 connected apps; they do not count against your personal tokens.

## Run it on your machine

Install `slatebox-mcp` when you want the server on your own computer, and `slatebox` for the `slatebox` command. It lists the same tools, prompts and resources, but scripts run in your own process with your rights and no sandbox. Install `slatebox-mcp@0.23.7` and `slatebox@0.9.37` from npm, then point your client at the executable. [Install the package and CLI](terminal-and-agents.md#install-the-package)

From `slatebox-mcp` 0.6.0, with a token set, the local server reads which methods your Slatebox serves when it starts (`GET /api/v1/client.json`). So it lists the recipe, board import, sign-off and Live tools wherever your Slatebox runs them, not only the tools its own release knew. If your Slatebox doesn't answer, the package uses its own list. Earlier releases list only their own tools.

To run Slatebox itself on your own machine, with its own address, use `npx slatebox install`. [Run your own Slatebox](../../Installation/self-hosting.md) · [The `slatebox` command](terminal-and-agents.md#the-slatebox-command)

## Guides on slatebox.com

Step-by-step pages for one client or one job: [a whiteboard for Claude](https://slatebox.com/how-to/whiteboard-for-claude/), [a whiteboard for Cursor](https://slatebox.com/how-to/whiteboard-for-cursor/) and [a presentation with Claude](https://slatebox.com/how-to/presentation-with-claude/).
