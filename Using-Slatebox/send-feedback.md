# Send feedback

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/send-feedback.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/send-feedback.md.
```

Every Slatebox has a **Feedback** button: Slatebox Cloud and every self-hosted Slatebox. Use it for an idea, a problem or a question. A person reads each one.

## Send it from the app

1. Choose **Feedback** in the header (on a slate, in the toolbar), or open the menu and choose **Help and support**, then **Send feedback**.
2. Write what you want to say. Optionally pick **Idea**, **Problem** or **Question**.
3. Optionally tick **Attach a picture of this slate** (on a slate only). You see the picture before it goes.
4. Optionally tick **OK to contact me**. Your account's email is filled in; you can change it.
5. Choose **Send to Slatebox**.

You get a line saying where it went. Nothing is sent until you press the button, and nothing you send is posted anywhere on its own.

Not signed in? It works the same way. When you press **Send to Slatebox**, you become a guest, and the slate you are on stays open. If the server takes no guests, the dialog says so and links the [contact form](https://slatebox.com/contact/), which reaches the same people.

## Say it to Ask Slatebox

Type it in Ask Slatebox, or in a workshop's chat, with a clear opener:

| Type | You get |
| --- | --- |
| `send feedback: export to PDF, please` | A card with your words, ready to send |
| `feature request: …`, `bug report: …`, `report a bug …` | The same card, with its kind picked |
| `feedback: …`, `idea: …`, `bug: …` | The same card, unless you asked for a drawing ("idea: a mind map of our launch plan" is drawn) |
| `I wish Slatebox could …` | The same card |
| `send feedback` or `I have some feedback` | **Send feedback**, empty |

The card has **Send**, **Edit** (opens **Send feedback** with your words, to add a picture or your email), **Dismiss** and **No, do it on the slate** (your words go to the slate as a request instead). No agent call is made.

## Let your agent send it

Connected agents have the `send_feedback` tool on the hosted server, `slatebox.feedback.send` in an exec script, and `POST /api/v1/feedback`. Every call is held until it is confirmed, and the agent is told to ask you first. An agent sends text only: never a picture. [Agents and MCP](../Developers/SlateboxAPI/mcp.md)

```json Request
{ "text": "A legend for the line colors", "kind": "idea", "contactOk": false }
```

## On a self-hosted Slatebox

You choose where it goes:

| Button | Where it goes |
| --- | --- |
| **Send to Slatebox** | The Slatebox team, not your admin. Your server sends it in one request. |
| **Send to my admin** | Your server's **Admin › Feedback**. It stays on your server. |

The dialog says what goes to Slatebox: your words and their kind, the app version, your browser and the part of the app you were in; the picture and your email only if you added them; and the install ID while the install is [registered](https://slatebox.com/privacy/#registration). Never a slate, an account or a host name. An agent on a self-hosted Slatebox sends to the admin only.

If Slatebox can't be reached, the dialog offers **Send to my admin** instead.

### For administrators

- **Admin › Feedback** lists what people sent you: search, status (New, Planned, Done, Won't do), tags, a weekly summary, and **Reply** by email to people who ticked **OK to contact me** (it needs your server's email set up).
- **Send feedback to Slatebox** on that page turns the **Send to Slatebox** button off for everyone on your server.
- To keep it off for good, set `selfHosted.feedback.central` to `false` in your server's settings. The switch is then locked off.

## What is kept

| What | How long |
| --- | --- |
| Feedback | 24 months |
| A picture sent with it | 12 months |

Deleting your account deletes the feedback you sent from it. To have other feedback deleted, [contact us](https://slatebox.com/contact/). [Privacy: Feedback you send](https://slatebox.com/privacy/#feedback)
