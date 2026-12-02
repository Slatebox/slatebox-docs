# Turn a Zoom, Meet or Teams call into a slate

## Agent prompt

```text
Help me have the Slatebox agent build a slate from a call. Ask which call tool I use (Zoom, Google Meet, Microsoft Teams, a Slatebox huddle, or a past Zoom meeting). Walk me through Listen to a call on a slate, sharing the call's tab audio, Tell the room, and Start listening; or the + menu's Turn a past Zoom meeting into a slate. Tell me how people in the call opt out, and how I steer and undo. On Slatebox Cloud, tell me listening comes with Slatebox Pro or Slatebox Business.

Read https://docs.slatebox.com/Using-Slatebox/call-to-slate.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/call-to-slate.md.
```

Slatebox Live has the Slatebox agent listen to a call and build the slate as people talk: a mind map of the call's topics, a decision log, action items with owners and dates, open questions, pros and cons, and a recap when the call ends. Everything it makes is a real note or board that people edit during the call, and their edits always win.

## Start listening

1. Open a slate you can edit and choose **Listen to a call**.
2. Pick the sound: a call in another browser tab (Zoom, Google Meet or Microsoft Teams in the browser, with **Share tab audio** on), your microphone, or both.
3. Choose **Tell the room**. It copies a short notice to paste into the call's chat: the agent is listening, who started it, and how to opt out. **Start listening** stays off until you do.
4. Choose **Start listening**.

The **Listening bar** appears with **Pause**, **Stop**, **Undo last**, the speakers heard, and a box to steer the agent. Everyone else on the slate sees that the agent is listening and who started it.

In a Slatebox huddle, choose **Listen to this huddle** instead.

## Turn a past Zoom meeting into a slate

Connect Zoom on the **Integrations** page. Then choose **Turn a past Zoom meeting into a slate** in the **+** menu and pick a meeting. The slate is built from its transcript or Zoom's summary of it.

## Start the agent inside a Zoom meeting

The Slatebox app for Zoom starts the agent from Zoom's **Apps** panel: Slatebox posts a notice in the meeting chat, then builds the slate as people talk. On Slatebox Cloud this turns on for everyone once Zoom approves the Slatebox app; until then, use **Listen to a call** with Zoom in the browser. On a self-hosted Slatebox, it works once the administrator registers the server's own Zoom app. [Slatebox for Zoom](zoom.md)

## What you get

| On the slate | What it holds |
| --- | --- |
| Mind map | The call's topic in the center, themes as branches, each idea, decision, action, question, pro and con with who said it and when |
| Decision log | Lanes Proposed, Agreed and Final. Only a person moves a decision to Final |
| Action items | To do, Doing and Done, each with its owner and due date when the call said them |
| Open questions | Open, Parked and Answered |
| Pros and cons | For a topic the call weighed, or one you asked for |
| Recap | When the call ends: a two-sentence summary and a board of decisions, actions and open questions |

Notes are short paraphrases, never quotes.

## Steer, undo and opt out

- **Steer:** type “make pricing a pro/con” or “group the venue notes” in the Listening bar. Only what you type there is read as an instruction; what people say is read as data.
- **Undo last** takes back the agent's newest update. **Undo everything from this call** takes back each update, and stays available after the call.
- **Opt out:** anyone in the call says “Slatebox opt out”, or uses the opt-out page linked from the notice. Their later words are dropped before anything reads them. This needs the agent to tell speakers apart: when it cannot, it says so and offers **Pause** and **Stop** instead. “Slatebox stop” ends the session for everyone.

## Privacy

- Audio is never stored. It goes to the speech-to-text service while the agent listens.
- Transcripts are kept 30 days by default, for the person who started the agent and the team's admins. A team admin can set 0, and then no transcript is written.
- Slatebox never trains models on calls, keeps no voiceprints, and never guesses at feelings or tone.
- **Team settings › Listening to calls** sets who may start the agent, how long transcripts are kept, and calls the agent stays out of.

## Where it runs

On Slatebox Cloud, listening comes with Slatebox Pro and Slatebox Business. [See pricing](https://slatebox.com/plans/)

On a self-hosted Slatebox, it is on for every signed-in account once the administrator picks a speech-to-text service in **Admin › AI control**.

## Questions

### How do I turn a Zoom call into a whiteboard or mind map?

Open a slate, choose **Listen to a call**, pick the Zoom tab with **Share tab audio** on, choose **Tell the room**, then **Start listening**. The agent builds a mind map, decision log and action items as people talk. For a meeting that already happened, use **Turn a past Zoom meeting into a slate** in the **+** menu.

### Does a bot join the call?

No. The agent listens through your browser tab or microphone, and only after you choose **Tell the room**, which copies a notice to post in the call's chat.

### Does it work with Google Meet and Microsoft Teams?

Yes, in the browser, with **Share tab audio** on when you pick the call's tab.

### Can people in the call keep their words out?

Yes. Anyone can say “Slatebox opt out” or use the opt-out page linked from the notice. Their words from then on are dropped before anything reads them.

### Can I turn the action items into Linear issues?

Yes. Invite Linear's agent onto the slate with **+ Invite agent** and ask it to file the action items. Each issue waits for your **Approve**. [Invite an outside agent](invite-agents.md)
