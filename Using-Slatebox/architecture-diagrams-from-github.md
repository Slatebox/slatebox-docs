---
title: "Architecture diagrams from GitHub that update themselves"
description: "Keep an architecture diagram current from your GitHub repository. Living architecture: code redraws System context, containers, components, data and the API surface on every push, puts a slate and a comment on each pull request, and keeps Mermaid files in the repo. Living architecture: infrastructure maps your Terraform, Kubernetes and clouds, with drift. Free."
agentPrompt: >-
  Help me keep an architecture diagram of my GitHub repository up to date with Slatebox.
  Ask whether I want it in Slatebox (Living architecture: code for code structure, Living architecture: infrastructure for what runs where; both need the Slatebox GitHub App on my repositories)
  or only as a pull request comment (the free Slatebox/architecture-action GitHub Action, no account needed).
  For a recipe, walk me through Add a recipe in a project and keeping the first run. For the Action, write the workflow file from the guide into .github/workflows/.
  Never grant a recipe permission to comment or open pull requests for me: tell me where I grant it myself.
---

# Architecture diagrams from GitHub that update themselves

Slatebox reads your repository and keeps its architecture current on linked slates, from the whole system down to each part, redrawn on every push to the default branch. Each pull request gets a slate of what it changes. The diagrams are real notes and lines your team works on together, and the recipes are free.

| You want | Use |
| --- | --- |
| Code structure that redraws on every merge | **Living architecture: code** |
| A diagram of what each pull request changes | **Comment on pull requests**, a switch in Living architecture: code, or the free GitHub Action |
| The views as Mermaid files in the repo too | **Keep Mermaid files in the repository in step**, a switch in Living architecture: code |
| What runs where, from Terraform, Kubernetes and your clouds, with drift | **Living architecture: infrastructure**. [Architecture from your infrastructure](architecture-from-infrastructure.md) |

## Redraw the map on every push

1. Open a project, then **Recipes → Add a recipe → Living architecture: code**.
2. Choose **Install Slatebox on GitHub** and pick up to 10 repositories.
3. The two switches, **Comment on pull requests** and **Keep Mermaid files in the repository in step**, are on to start with. Turn either off here or later in **Settings**.
4. Optional: turn off **Describe the architecture with the agent**. Parts are then named by their folders and the recipe asks the agent nothing. With it on, the agent sees names, file names and folder notes, never code.
5. Choose **Preview the first run**, **Turn on**, then **Keep all**.
6. The slate asks once: **Apply future updates automatically?** **Yes** lets later runs save on their own, each one undo. **Not now** keeps them as suggestions. Closing the question asks again later.

You get linked slates for each repository: **System context**, **Containers**, each container's **Components** and **Data**, **Modules** a level deeper for the larger parts, an **API surface**, and a **What changed** board of new flows, renamed parts and cycles. Every push to the default branch redraws them after a two-minute quiet time, and again each night at 03:00. **Run now** runs it at once.

Click through from part to part on the canvas. Agents do the same over MCP, the API and the command line: `architecture.drill` draws any part a level deeper, and later runs keep it.

Notes the recipe keeps are locked while it updates: people select, copy, connect and comment on them, and add their own notes beside them. To move or reword one, choose **Stop updating** on it; it is then yours and later runs work around it.

### On a self-hosted Slatebox

Your server needs its own GitHub App first. An admin sets it up once in **Admin › AI control › Integration apps › GitHub App**. Until then, the recipe's setup shows admins **Set up the GitHub App**, and tells everyone else: “Ask your admin to set up GitHub for Slatebox.”

It reads JavaScript and TypeScript, Python, Go, Java, Rust, Ruby, OpenAPI, GraphQL, protobuf, routes, Dockerfiles, Docker Compose, Kubernetes, Helm, Terraform, serverless and CODEOWNERS, and flags dependency cycles.

## Draw each pull request

With **Comment on pull requests** on, each pull request with 3 or more changed files gets a slate in the **Pull requests** folder: the parts it adds, removes and touches. A changed manifest or infrastructure file counts even below 3. Drafts and pull requests labeled `no-slatebox` are skipped; both are settings under **Pull requests**. To keep one diagram comment on the pull request, edited in place on each push, grant **Comment on pull requests** under **Changes outside Slatebox** on the recipe.

## Or use the GitHub Action, with no account

[Slatebox/architecture-action](https://github.com/Slatebox/architecture-action) is a free, MIT-licensed GitHub Action. On every pull request it posts one comment with a Mermaid diagram of what changes: services, data stores, queues, ingresses and their connections, plus modules, dependencies and endpoints. Save this as `.github/workflows/architecture.yml`:

<!-- tabs -->

```yaml YAML
on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]
permissions:
  contents: read
  pull-requests: write
jobs:
  diff:
    runs-on: ubuntu-latest
    steps:
      - uses: Slatebox/architecture-action@v1
```

<!-- /tabs -->

| Input | Does |
| --- | --- |
| `review-check: true` | Adds the status **Slatebox architecture review**, waiting until someone with write access who is not the author comments `/architecture reviewed` or `/architecture no-change <why>`. Needs `statuses: write` and the `issue_comment` and `pull_request_review` events |
| `slatebox-token` | Also draws the diagram on a private slate, kept up to date on later pushes. A token with `slates:write` from **Profile → Developer access** |
| `slatebox-url` | Your own Slatebox's address, for a self-hosted Slatebox |

Every input is in the Action's README.

## Keep Mermaid files in the repo

**Keep Mermaid files in the repository in step** is on for a new install of Living architecture: code; turn it off or on in the recipe's **Settings**. For each repository, Slatebox adds a **Sync to GitHub · owner/repo** that runs for you (on a slate's panel it shows under GitHub architect) and keeps these files in `docs/architecture/`:

| Slate | Page to browse | Mermaid file |
| --- | --- | --- |
| System context | `README.md` | `c4/context/<repo>.mmd` |
| Containers | `containers.md` | `c4/containers/<repo>.mmd` |
| Each part's Components, at any depth | `components/<part>.md` | `c4/components/<part>.mmd` |
| A larger part's Modules, one level deeper | `modules/<part>.md` | `c4/modules/<part>.mmd` |
| Data | `data.md` | `c4/data/<repo>.mmd` |
| API surface | `api.md` | `api.mmd` |

`SPEC.md` beside them describes the architecture in words.

### Browse it on GitHub

Open `docs/architecture/README.md` in the repository on GitHub. Each page draws one view as a Mermaid diagram that GitHub renders, says in one line what each part does, and links **Up** to the view above and **Drill into** the views inside it, down to the deepest level Living architecture draws. **Open the live slate** on each page opens the same view in Slatebox, where you can click through and change it. The links are relative, so they work on the pull request's branch, after you merge, and in a fork. The `.mmd` files hold the same diagrams for tools and coding agents; GitHub shows a bare `.mmd` file as text, so browse the pages.

- **Made to read on GitHub:** a page draws its view without the slate's title and legend card (the page says the same in words), and sets boxes that no line touches in rows, so a store with many collections or a library with many parts stays readable at the page's width. The API surface page also lists its routes in words, group by group. The `.mmd` files keep the slate exactly as it is.
- **Your own files stay:** a page never replaces a file Slatebox did not write. If `docs/architecture/` already has a `README.md` of your own, it stays as it is and that page is left out. **Run now** looks again, for example after you move your file.

- **How it lands:** one open pull request from the `slatebox/architecture` branch. Slatebox updates it after each run. A person merges it. Nothing is written to your default branch.
- **The permission:** turning the switch on yourself lets Slatebox open and update that pull request on its own, only on that branch and only in `docs/architecture/`. Take it back in that Sync to GitHub's **Settings** and each update waits as an approval card with the `.mmd` files to download.
- **When it starts:** after you keep the first diagrams. A slate with no notes is never written.
- **On demand:** every Living architecture run (a push, the schedule or **Run now**) updates the slates and then the pull request. **Run now** on the Sync to GitHub checks every file against its slate; **Save to repo now** on a slate writes that slate's file and page. When nothing changed, nothing is committed.
- **Files it no longer draws:** a file Slatebox kept for a part that is gone is taken out in the same pull request.
- **One way:** the files are a copy of the slates. Change the code, not the files: an edit merged into one of them is replaced by the next update.
- **Limits:** at most 40 diagrams per repository: System context, Containers and Data first, then each part's Components, the API surface, then deeper levels.
- **Off:** turning the switch off, or dropping a repository, removes its Sync to GitHub. Its pull request stays on GitHub for a person to merge or close.

## Map the infrastructure too

**Living architecture: infrastructure** is the second recipe: what runs where, from Terraform, Kubernetes, Helm, docker-compose, GitHub Actions deploy workflows and Dockerfiles, checked against the clouds you connect, with drift on its own board. It only reads. [Architecture from your infrastructure](architecture-from-infrastructure.md)

Coding agents such as Claude Code and Cursor read the map before a change: the committed Mermaid files, or `architecture_drill` and `export_mermaid` over the Slatebox MCP server. [Connect Claude to a shared whiteboard](connect-claude-to-a-whiteboard.md)

## Questions

### How do I keep an architecture diagram up to date automatically?

Turn on **Living architecture: code** in a Slatebox project and install Slatebox on your GitHub repositories. Every push to the default branch redraws System context, Containers, Components, Data and the API surface from your code.

### Does it push to my repository?

Never to your default branch. A pull request comment, a check and the Mermaid pull request each need a permission; turning on **Keep Mermaid files in the repository in step** is that permission for the `slatebox/architecture` pull request and `docs/architecture/`. A person merges it.

### Where are Pull request impact and Diagrams as code (now Sync to GitHub)?

They are switches of Living architecture: code: **Comment on pull requests** and **Keep Mermaid files in the repository in step**, which adds a Sync to GitHub for each repository. Add a recipe no longer lists them on their own; installs made before keep running.

### Is it free?

Yes. The recipes and the GitHub Action are free, on Slatebox Cloud and on a self-hosted Slatebox. Describing the parts with the agent is optional; on Slatebox Cloud it starts on your free agent allowance, then Slatebox Pro credits, a balance or your own key. The infrastructure recipe uses no agent work. [See pricing](https://slatebox.com/plans/)

### Is the extractor open source?

Yes. The code that reads a repository and compares two versions is in the MIT-licensed core of [Slatebox/slatebox](https://github.com/Slatebox/slatebox), and the GitHub Action uses the same code.

### Which languages and files does it read?

JavaScript and TypeScript, Python, Go, Java, Rust, Ruby, OpenAPI, GraphQL, protobuf, routes, Dockerfiles, Docker Compose, Kubernetes, Helm, Terraform, serverless and CODEOWNERS.
