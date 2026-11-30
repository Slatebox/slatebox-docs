# Architecture diagrams from GitHub that update themselves

## Agent prompt

```text
Help me keep an architecture diagram of my GitHub repository up to date with Slatebox. Ask whether I want it in Slatebox (the Living architecture and Pull request impact recipes, which need the Slatebox GitHub App on my repositories) or only as a pull request comment (the free Slatebox/architecture-action GitHub Action, no account needed). For the recipe, walk me through Add a recipe in a project and keeping the first run. For the Action, write the workflow file from the guide into .github/workflows/. Never grant a recipe permission to comment or open pull requests for me: tell me where I grant it myself.

Read https://docs.slatebox.com/Using-Slatebox/architecture-diagrams-from-github.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/architecture-diagrams-from-github.md.
```

Slatebox reads your repository and keeps its architecture diagram current: a service map, a module graph and an API surface, redrawn on every push to the default branch. Each pull request gets a slate of what it changes. The diagrams are real notes and lines your team marks up, and the recipes are free.

| You want | Use |
| --- | --- |
| A map that redraws on every merge | **Living architecture** recipe |
| A diagram of what each pull request changes | **Pull request impact** recipe, or the free GitHub Action |
| Mermaid files in the repo, in step with the canvas | **Diagrams as code** recipe |

## Redraw the map on every push

1. Open a project, then **Recipes → Add a recipe → Living architecture**.
2. Choose **Install Slatebox on GitHub** and pick the repositories.
3. Optional: turn off **Name modules with the agent**. Modules are then named by folder and the recipe asks the agent nothing.
4. Choose **Preview the first run**, **Turn on**, then **Keep all**.

You get three slates per repository: **Service map**, **Modules** and **API surface**, plus a **What changed** board. Every push to the default branch redraws them after a two-minute quiet time, and again each night.

It reads Docker Compose, Kubernetes, Helm, Terraform, serverless, JavaScript and TypeScript, Python, Go, Java, Rust, Ruby, OpenAPI, GraphQL, protobuf, routes and CODEOWNERS, and flags dependency cycles. A note a person renames or restyles is theirs: later runs leave it as it is.

## Draw each pull request

Add **Pull request impact** the same way. Each pull request gets a slate in the **Pull requests** folder: what it adds, removes and touches. To keep one diagram comment on the pull request, edited in place on each push, grant **Comment on pull requests** under **Changes outside Slatebox** on the recipe.

### Or use the GitHub Action, with no account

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

**Diagrams as code** keeps the slates you map as Mermaid files, by default in `docs/architecture/`:

1. **Add a recipe → Diagrams as code**, pick the repository, and map each slate to a file.
2. Under **Changes outside Slatebox**, grant **Open pull requests on slatebox/ branches**. Without it, each change waits as an approval card with the `.mmd` files to download.

Ten minutes after the last edit to a mapped slate, or on **Save to repo now**, the slate is committed to one open pull request on `slatebox/architecture`. Slatebox never pushes to the default branch, never merges and never force-pushes. A merged edit to the file updates the slate in place. Flowcharts sync; moving notes changes nothing in the file.

Coding agents such as Claude Code and Cursor then read the map before a change: the committed `.mmd` files, or `export_mermaid` over the Slatebox MCP server. [Connect Claude to a shared whiteboard](connect-claude-to-a-whiteboard.md)

## Questions

### How do I keep an architecture diagram up to date automatically?

Turn on the **Living architecture** recipe in a Slatebox project and install Slatebox on your GitHub repositories. Every push to the default branch redraws the service map, module graph and API surface from your code.

### Does it push to my repository?

Not by itself. A pull request comment, a check and a Mermaid pull request each need a permission you grant on the recipe. Mermaid files only ever go to a pull request on a `slatebox/` branch.

### Is it free?

Yes. The recipes and the GitHub Action are free, on Slatebox Cloud and on a self-hosted Slatebox. Naming modules with the agent is optional and uses Slatebox Pro credits, a balance or your own key on Slatebox Cloud. [See pricing](https://slatebox.com/plans/)

### Is the extractor open source?

Yes. The code that reads a repository and compares two versions is in the MIT-licensed core of [Slatebox/slatebox](https://github.com/Slatebox/slatebox), and the GitHub Action uses the same code.

### Which languages and files does it read?

Docker Compose, Kubernetes, Helm, Terraform, serverless, JavaScript and TypeScript, Python, Go, Java, Rust, Ruby, OpenAPI, GraphQL, protobuf, routes and CODEOWNERS.
