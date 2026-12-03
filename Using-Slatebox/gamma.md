# Turn a slate into a Gamma deck, doc or webpage

## Agent prompt

```text
Help me turn a Slatebox slate into a Gamma presentation, document or webpage. Walk me through connecting Gamma on the Integrations page (Connect, then Gamma's own sign-in and consent), inviting it onto my slate, and setting It may see on its chip to the notes I select or every note on the slate. Then tell me to ask "@Gamma turn this slate into a deck" in Ask Slatebox, approve the card, and wait for the link to land on the slate.

Read https://docs.slatebox.com/Using-Slatebox/gamma.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/gamma.md.
```

Connect Gamma once, invite it onto a slate and ask it for a deck. Slatebox sends the text of the notes you choose to Gamma, and the link to what Gamma made lands on the slate as a note.

| You ask | Gamma makes |
| --- | --- |
| **@Gamma turn this slate into a deck** | A presentation |
| **@Gamma make a doc from these notes** | A document |
| **@Gamma turn this into a webpage** | A webpage |
| **@Gamma find my pricing deck** | Your gammas, as linked notes |

## Before you start

| You need | Why |
| --- | --- |
| A Slatebox Cloud account, signed in (not a guest) | Gamma signs in Slatebox Cloud only. A self-hosted Slatebox shows Gamma as **Not set up on this server yet** |
| A Gamma account | Gamma makes the deck in your Gamma workspace, with your Gamma credits |
| A slate you can edit | Gamma's link lands there as a note |

## Connect Gamma

1. Choose **Integrations** in the side menu, then **Connect**, then **Gamma** under **Design**.
2. Choose **Sign in to Gamma**. Gamma's own page opens in a window.
3. Sign in to Gamma, pick your workspace and allow Slatebox. The window closes and Gamma shows as connected.

Connecting is free. Slatebox never sees your Gamma password.

## Make a deck from a slate

1. On the slate, invite Gamma from **+ Invite agent**.
2. Open Gamma's chip and set **It may see** to **What I ask, and every note on this slate**, or to **What I ask, and the notes I select**. Gamma sees only what you type until you change this.
3. In Ask Slatebox, type **@Gamma turn this slate into a deck**. To use only some notes, select them first.
4. A card lands on the slate: **Make Gamma presentation**, with the title, how many notes it sends (as they read when you asked) and a reminder that approving uses your Gamma credits. Choose **Approve**.
5. Gamma starts making it. The card says **Gamma is making it now**, and a note **Ready in Gamma** with the link lands on the slate when it is done, usually within a few minutes.

Say how you want it in the same message, such as **@Gamma turn this slate into a short deck for the board**. The card shows those words before you approve.

## What Gamma gets

- The text of the notes it may see, top to bottom: the selected notes when you selected some, otherwise every note on the slate. Email addresses, phone numbers and keys are removed first.
- The title and the words on the card. Nothing else leaves Slatebox.

Making a gamma uses your Gamma credits, so every make waits on a card you approve. Finding and reading your gammas does not use credits.

## Questions

### Why does Gamma say it has no notes to work from?

Its chip says **It sees only what you type**. Set **It may see** to the notes you select or every note on the slate, then ask again.

### The link did not land on the slate. Where is my deck?

Slatebox checks on Gamma for up to four minutes. If no link comes back, Gamma's note and the card say why: Gamma could not make it (with Gamma's reason), it was still working, or Slatebox lost its sign-in to Gamma. In the last two cases the deck is usually already in your Gamma workspace. Open Gamma to find it.

### Can Gamma make decks without asking each time?

No. Every deck, doc or webpage uses your Gamma credits, so Gamma always waits on a card you approve. Its chip shows **Gamma always asks first**.

[Invite an outside agent onto a slate](invite-agents.md)
