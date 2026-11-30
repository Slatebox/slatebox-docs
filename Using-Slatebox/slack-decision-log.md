# Slack decision log

## Agent prompt

```text
Help me turn on the Slatebox decision log for my Slack channels. Walk me through connecting Slack on the Integrations page, adding the Decision log recipe in a project, picking up to ten channels and a time zone, previewing the first run and keeping it. Ask whether I also want the Project timeline, Concept map or Weekly channel digest recipes. Never grant permission to post in Slack for me: tell me where I grant it myself.

Read https://docs.slatebox.com/Using-Slatebox/slack-decision-log.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/slack-decision-log.md.
```

Keep a board of what your Slack channels decided. Each card says what was decided, who decided and when, and links to the thread: “Use Adyen as the EU PSP · Ana · Nov 20”. When a thread reopens or walks a decision back, the card moves. The recipe is free.

## Turn it on

1. Open **Integrations** and **Connect** Slack. Recipes read Slack as you: only channels you are in.
2. Open a project, then **Recipes → Add a recipe → Decision log**.
3. Pick up to ten channels and your time zone.
4. Choose **Preview the first run**, **Turn on**, then **Keep all**.

The first run reads the last two weeks of each channel. After that it looks for new messages every half hour on weekdays during the working day, and once each evening.

## What you get

A board per channel, “Decision log — #proj-checkout”, with these lanes:

| Lane | A card goes here when |
| --- | --- |
| **Maybe** | The agent is less sure than your confidence setting |
| **Decided** | Someone made the decision |
| **Revisited** | The thread reopened |
| **Reversed** | The same thread walked it back; the card shows the new wording |

Move or rename a card and it is yours: the agent never moves it again, and a card you delete never comes back. After 30 days, decisions move to that month's slate in the **Decision archive** folder. With two or more channels you also get **All decisions**.

## Other Slack recipes

Add them the same way. Recipes that read the same channel share each look, so a second one costs Slack no more calls.

| Recipe | Keeps |
| --- | --- |
| **Project timeline** | The dates people commit to (“API frozen by Dec 5”) on a launch plan with owners, and a **Commitments** board of Open, Done and Slipped. A moved date shows the slip |
| **Concept map** | Every Monday, the channels' vocabulary as a mind map, each term linked to where it was defined |
| **Weekly channel digest** | Every Monday, last week on one slate and a presentation: decided, slipped, open questions. It can post the link to a channel you allow |

## What it keeps from Slack

Short extracts, never whole messages: decisions, dated commitments, open questions and terms, each linked to its message, kept for 180 days. Deleting the recipe deletes its extracts; its slates stay in the project. A recipe posts to Slack only with a permission you grant for one channel; without it, each post waits for your **Approve**.

## Questions

### How do I keep a decision log from Slack?

Connect Slack on the **Integrations** page, then add the **Decision log** recipe in a Slatebox project and pick your channels. A board of Maybe, Decided, Revisited and Reversed keeps itself current, each card linked to its thread.

### Does it read private channels or DMs?

Private channels you are in and pick: yes. Direct messages: no. It reads only the channels you pick, and only those you are in. A channel you leave is skipped from then on.

### Is it free?

Turning the recipe on is free on Slatebox Cloud and on a self-hosted Slatebox. Reading decisions uses the agent, through Slatebox Pro credits, a balance or your own key on Slatebox Cloud. [See pricing](https://slatebox.com/plans/)

### Can my own tools hear about new decisions?

Yes. The recipe sends signed `decision.recorded`, `decision.revisited` and `decision.reversed` webhooks to an address you add on its **Webhooks** tab. [Zapier and n8n](zapier-and-n8n.md)
