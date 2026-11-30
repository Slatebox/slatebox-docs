# Linear roadmap and cycle boards

## Agent prompt

```text
Help me put my Linear roadmap or current cycle on a Slatebox board. Ask whether I want the Live roadmap, the Cycle board, or the Release map with GitHub, then walk me through adding that recipe in a project, Connect Linear and Authorize, picking teams, previewing the first run and keeping it. Never grant a recipe permission to change Linear for me: tell me where I grant it myself.

Read https://docs.slatebox.com/Using-Slatebox/linear-boards.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/linear-boards.md.
```

Put your Linear roadmap and current cycle on a canvas your team can plan on. The boards follow Linear by themselves. Move a card to propose the change back to Linear, and nothing changes there until you allow it. The Linear recipes are free.

## Turn one on

1. Open a project, then **Recipes → Add a recipe**, and pick a Linear recipe.
2. Choose **Connect Linear**. Linear opens its own page: choose **Authorize**. Slatebox reads Linear as you, with your access there.
3. Pick the teams.
4. Choose **Preview the first run**, **Turn on**, then **Keep all**.

## Live roadmap

Three slates, kept current when a project, a project update or an initiative changes in Linear, and each night:

| Slate | Shows |
| --- | --- |
| **Roadmap** | A board per team, initiative or project lead, with lanes Overdue, This quarter, Next quarter, Later and No target date. Each open project is a card: “Checkout v2 · Dec 19 · at risk · slipped +9d” |
| **Dependencies** | Each project colored by health, inside a frame for its team, with a line to each project it blocks |
| **Project health** | Each project's latest update, worst health first, marked **Stale update** after two weeks |

When a target date moves in Linear, that one card moves and says by how much it slipped. Move a card yourself to plan on the slate; it stays there until Linear changes that project again.

## Cycle board

Pick up to five teams. Each team's current cycle is a slate in the **Cycles** folder, such as “ENG cycle 48 (Nov 24 – Dec 7)”:

- a board with lanes To do, In progress, Done and Canceled, one card per issue: “ENG-212 Fix refunds · Ana · 3 pts · blocked”;
- each blocked issue in amber, with a line from each issue blocking it;
- a scope note: issues planned at the start, added after and removed.

A status change in Linear moves that one card. When the next cycle starts it gets its own slate.

## Release map

Pick GitHub repositories and Linear teams. Each published GitHub release becomes a frame holding the Linear issues its commits name (such as `ENG-123` in a commit message or a branch), with a board of what shipped but is still open in Linear. It never changes Linear or GitHub.

## Change Linear from the board

Moving a card proposes one change in Linear: the issue's status on the cycle board, or the project's target date on the roadmap. Without a permission, each proposal waits as an approval card on the recipe's status slate. To let it happen at once, grant **Move Linear issues to another status**, or **Change a project's target date**, on the recipe. For dates, first allow them once in **Integrations → Linear → Let recipes change project target dates**. Nothing but that one field ever changes, and Linear wins when both change.

## Questions

### How do I put my Linear roadmap on a whiteboard?

Add the **Live roadmap from Linear** recipe in a Slatebox project, choose **Connect Linear**, and pick your teams. You get a roadmap board by target date, a dependencies map and project health, kept current from Linear.

### Does moving a card change Linear?

Only with your approval. Each move waits as an approval card unless you granted the recipe permission to change issue status or project dates.

### Can I ask Linear questions from a slate?

Yes. Invite Linear's own agent from **+ Invite agent** on a slate, and ask it there. That is separate from the recipes, which run with nobody there. [Invite an outside agent](invite-agents.md)

### Is it free?

Yes. The Linear recipes are free on Slatebox Cloud and on a self-hosted Slatebox. The roadmap's optional weekly summary uses the agent, through Slatebox Pro credits, a balance or your own key on Slatebox Cloud. [See pricing](https://slatebox.com/plans/)
