# Slatebox for Zoom

## Agent prompt

```text
Help me use the Slatebox app for Zoom. Ask whether I want to start the agent inside a Zoom meeting, turn a past Zoom meeting into a slate, or remove the app. Walk me through connecting Zoom on the Slatebox Integrations page, opening Slatebox from Zoom's Apps panel, signing in, picking a slate and Start listening. Tell me that Slatebox posts a notice in the meeting chat before it hears anything, and how people opt out. If starting inside a meeting is not turned on for my account yet, tell me to use Listen to a call on the slate with Zoom in the browser.

Read https://docs.slatebox.com/Using-Slatebox/zoom.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/zoom.md.
```

The Slatebox app for Zoom lets the Slatebox agent build a slate from a Zoom meeting: a mind map of the topics, a decision log, action items with owners, open questions and a recap. It works two ways:

- **Slatebox Live in a meeting:** open Slatebox from Zoom's **Apps** panel, pick a slate and choose **Start listening**. No bot joins the call.
- **After the meeting:** turn a past Zoom meeting into a slate from its transcript or Zoom's meeting summary.

Everything the agent makes is a real note or board on the slate. People keep editing during the call, and their edits always win.

**Where it stands on Slatebox Cloud:** turning a past Zoom meeting into a slate works now. Starting the agent from inside a Zoom meeting turns on for everyone once Zoom approves the Slatebox app; until then, the panel says so, and **Listen to a call** on the slate works with Zoom in the browser ([Turn a call into a slate](call-to-slate.md)).

## Before you start

| You need | Why |
| --- | --- |
| A Slatebox account, signed in (not a guest) with a confirmed email address | The agent builds slates as you |
| On Slatebox Cloud, Slatebox Pro or Slatebox Business | Listening to calls, and turning past meetings into slates, come with them. [See pricing](https://slatebox.com/plans/) |
| A slate you can edit | The agent saves to it as you |
| A Zoom account, and the Zoom app 6.5.5 or later | Starting inside a meeting runs in Zoom's **Apps** panel |
| Your Zoom admin's approval, where your Zoom account requires it | Some Zoom accounts let people add only apps an admin allowed. Zoom may also ask the meeting host to allow the app to use the meeting's audio |
| Your Slatebox team's permission | A team's owner or admin chooses in **Team settings › Listening to calls** whether the agent may listen to the team's calls and who may start it |

On a self-hosted Slatebox, listening is on for every signed-in account. Your server's administrator registers its own Zoom app: see [On a self-hosted Slatebox](#on-a-self-hosted-slatebox).

## Add the app

### From Slatebox

1. Open **Integrations** in Slatebox and choose **Connect** on the **Zoom** card.
2. Sign in to Zoom and allow Slatebox. It asks to read your meetings, meeting summaries and cloud recordings, which the past-meeting import uses.
3. Back in Slatebox, the Zoom card shows as connected.

### From the Zoom App Marketplace

Slatebox is not listed in the Zoom App Marketplace yet: Zoom is reviewing it. Until it is, add it from Slatebox as above. Once it is listed:

1. In the Zoom App Marketplace, find **Slatebox** and choose **Add**.
2. Allow the permissions Zoom shows. Zoom then sends you to Slatebox.
3. Signed in to Slatebox: it asks **Connect Zoom to this account?** and names your account. Choose **Connect**. Not signed in: choose **Create an account** or **Sign in**, and Slatebox brings you back to the same page to choose **Connect**.
4. Choose **Choose what Zoom may read**. **Integrations** opens on the Zoom card's last step: keep the tools you want and choose **Connect Zoom**.

Finish in the same browser within 10 minutes of allowing Slatebox in Zoom. Slatebox never connects Zoom to an account until you choose **Connect**, so a link someone else sends you connects nothing. In Slatebox, **Add Slatebox to Zoom** under **Listen to a call › Zoom** starts the same steps.

Connecting Zoom in Slatebox and adding Slatebox in the Zoom App Marketplace authorize the same Slatebox app.

## Start Slatebox Live in a meeting

1. In a Zoom meeting, open **Apps** and choose **Slatebox**.
2. Sign in. Three ways work:
   - **Sign in** with your email and password, or a passkey.
   - **A code from your browser**, for Google or single sign-on, which Zoom's window may not allow: choose **Open Slatebox in my browser**, sign in there, choose **Get a code for Zoom**, and type the code into Slatebox in Zoom. Slatebox asks **This signs Zoom in as** your email, then **Continue**. A code works once, for 10 minutes. Never type a code someone else gave you: it signs Zoom in as them.
   - **Signed in before:** once you used a code, Slatebox in Zoom signs you in by itself for 90 days.
3. Pick the slate: **A new slate for this meeting**, or one of your recent slates.
4. Choose **Start listening**. Slatebox first posts a notice in the meeting chat. Then Zoom starts sharing the meeting's audio with Slatebox, and asks the host to allow it where your Zoom account requires that.
5. The Listening bar shows the agent is listening, with **Pause**, **Stop**, **Undo last**, **Undo everything from this call**, the speakers heard, and a box to tell the agent what to change.

If Zoom does not post the notice, nothing starts: copy the notice Slatebox shows into the meeting chat yourself, then choose **I posted it: start listening**.

To stop, choose **Stop**, or anyone says “Slatebox stop”. The agent adds a recap and the slate stays as the record. If Zoom's audio stream drops, the agent adds a “Gap in listening” note; choose **Start listening** again and it carries on in the same slate.

## Turn a past Zoom meeting into a slate

1. Connect Zoom on the **Integrations** page (see [Add the app](#add-the-app)).
2. On a slate, open **+ › Turn a past Zoom meeting into a slate**.
3. Choose **Find meetings** to list your Zoom meetings from the last 90 days, or type a meeting ID or words from its title.
4. Build it from **The transcript** or **Zoom's meeting summary**, then choose **Build the slate**.

Zoom keeps a transcript when the meeting was recorded to the cloud with audio transcripts on, and a summary when meeting summaries are on. If the one you picked is missing, Slatebox uses the other and says so.

## What the agent builds

| On the slate | What it holds |
| --- | --- |
| Mind map | The meeting's topic in the center, themes as branches, each idea, decision, action, question, pro and con with who said it and when |
| Decision log | Lanes Proposed, Agreed and Final. Only a person moves a decision to Final |
| Action items | To do, Doing and Done, each with its owner and due date when the meeting said them |
| Open questions | Open, Parked and Answered |
| Pros and cons | For a topic the meeting weighed, or one you asked for |
| Recap | When the meeting ends: a two-sentence summary and a board of decisions, actions and open questions |

Notes are short paraphrases, never quotes. The agent never moves a note it placed, and never changes or deletes a note a person changed.

## Who sees what

| Who | Sees |
| --- | --- |
| Everyone in the Zoom meeting | The notice in the meeting chat: the agent is listening, the first name of who started it, a link to the notice page, a link to the slate, and how to opt out |
| The person who started the agent | The Listening bar in Zoom's panel and on the slate. Only they can pause or stop it there |
| People with the slate open | The slate as the agent builds it, and a badge: the agent is listening, since when, and who started it. Never who else spoke |
| The person who started it and their team's admins | The transcript, while the team keeps transcripts |

The slate link in the notice opens only for people the slate is shared with.

## Consent and opting out

- **Never unannounced.** In Zoom, Slatebox posts the notice in the meeting chat before Zoom shares any audio. In the browser, **Start listening** stays off until you choose **Tell the room**.
- **Notice page.** The link in the notice opens a page that says what is captured, by whom, how long it is kept, and how to keep out.
- **Opt out.** Anyone in the meeting can say “Slatebox opt out”, or use the opt-out page from the notice (no account needed). Their later words are dropped before anything reads them. The person who started the agent can also choose **Opt out** beside a speaker. When the agent cannot tell speakers apart, it says so and offers **Pause** and **Stop** instead.
- **Stop for everyone.** Anyone says “Slatebox stop”.
- **Your own switch.** In your Slatebox profile, turn off **Let the agent listen in my calls**, and no one can start the agent as you.

## Your data

- **Audio is never stored.** It goes to a speech-to-text service while the agent listens, then is gone.
- **Transcripts are kept 30 days by default**, so the person who started the agent and their team's admins can check what it heard. A team admin can set fewer days, or none, in **Team settings › Listening to calls**, and delete a call's transcript there.
- **The slate is the record.** It stays until its owners delete it. Deleting a slate deletes its calls' records; deleting your account deletes every call you started.
- **No training, no voiceprints, no feelings.** Slatebox never uses a meeting to train models, never learns voices, and never guesses at mood or tone.
- **The activity log** records that a call started and ended, how long, and that someone opted out (never who): never what was said.

## Remove the app

### Uninstall in Zoom

1. Sign in to the Zoom App Marketplace and open **Manage › Added Apps**.
2. Find **Slatebox** and choose **Remove**.

When you remove the app, Zoom tells Slatebox, and Slatebox:

- ends any listening you started in a Zoom meeting, at once;
- disconnects your Zoom connection and forgets its sign-in;
- deletes everything kept from your Zoom meetings: transcripts, the agent's working notes and undo records, and the opt-out pages, for meetings heard inside Zoom and past meetings you imported;
- ends every Zoom sign-in paired with your account;
- records the removal in the activity log.

Your slates stay, with the notes and boards the agent made: they are yours. Delete any slate you no longer want. Each call's entry in the activity log (who started it, when, how long, never anything said) is kept for the log.

### Disconnect in Slatebox

On **Integrations**, choose **Disconnect** on the **Zoom** card. Slatebox revokes its access to your Zoom account and forgets the sign-in. Transcripts follow your team's setting; a team admin deletes one in **Team settings › Listening to calls**.

### End a Zoom sign-in

In your Slatebox profile, **Listening to calls › Signed in inside Zoom** lists each Zoom account that signs in as you, with **Remove**. Inside Zoom, **Not you? Sign out and forget this Zoom** does the same. Resetting or changing your password ends every pairing too.

## Troubleshooting

| You see | Do this |
| --- | --- |
| “Starting the agent from inside Zoom is not turned on yet” | Starting inside a meeting is waiting on Zoom's approval of the Slatebox app. Open the slate in your browser and use **Listen to a call** with Zoom in the browser ([how](call-to-slate.md)) |
| “Listening from inside Zoom needs Zoom 6.5.5 or later” | Update Zoom (your picture › **Check for updates**), then open Slatebox again |
| “Open Slatebox from the Apps panel in a Zoom meeting” | Join the meeting first, then open **Apps › Slatebox** |
| “This page runs inside Zoom” | You opened the panel's address in a browser. Open it from Zoom's **Apps** panel, or use this page to get a sign-in code |
| Google or single sign-on does not open in Zoom | Choose **Open Slatebox in my browser**, sign in there, then **Get a code for Zoom** |
| “That code did not work” | Get a new code in your browser. A code works once, for 10 minutes. After ten wrong codes, wait ten minutes |
| “Waiting for Zoom to share the meeting audio” | Zoom is asking the host to allow it. Ask the host to approve |
| “Zoom did not post the notice in the meeting chat” | Copy the notice into the chat yourself, then choose **I posted it: start listening** |
| “Zoom did not confirm this meeting” | Close Slatebox and open it again from the **Apps** panel |
| “Someone else already has the agent listening to this meeting” | One person starts the agent per meeting. Ask them to share the slate |
| “The stream from Zoom dropped” | Choose **Start listening** again; the slate carries on where it left off |
| A message about your team | Your team turned listening off, limited who may start it, or keeps the agent out of calls with some organizations. Ask a team admin |
| “Zoom has no transcript or summary for that meeting” | Record to the cloud with audio transcripts on, or turn on meeting summaries in Zoom, for the next meeting |
| “Connect Zoom on the Integrations page first” | Connect Zoom, then try the import again |
| “That install took too long to finish” or “This install link was already used” | Add Slatebox again from the Zoom App Marketplace, and choose **Connect** within 10 minutes |
| “This install link is not valid here” | Finish in the browser Zoom sent you to, or add Slatebox again from this browser |
| On a Mac, the Zoom desktop app's sound is not heard by **Listen to a call** | Join the meeting from the browser, or use your microphone |

## On a self-hosted Slatebox

The administrator registers the server's own Zoom app. **Admin › Listening to calls** shows the steps with your server's addresses:

1. In the Zoom App Marketplace, build a **General App**, managed by each user.
2. Set the OAuth redirect address to `<your Slatebox address>/connectors/oauth/callback`, and the home address to `<your Slatebox address>/zoom/panel`, with your domain on the allow list. For a published listing, the direct install address is `<your Slatebox address>/connectors/oauth/install/zoom`.
3. Turn on the **Meetings** surface and the Zoom Apps features `startRTMS`, `stopRTMS`, `getMeetingContext`, `getMeetingUUID`, `getAppContext`, `sendMessageToChat` and `openUrl`.
4. Set the event notification endpoint, and the deauthorization endpoint, to `<your Slatebox address>/integrations/zoom/events`, with the events `meeting.rtms_started` and `meeting.rtms_stopped`.
5. Add the scope `meeting:read:meeting_audio`, and the Zoom card's read scopes for the past-meeting import.
6. Enter the app's client ID, client secret and secret token in **Admin › AI control › Integration apps › Zoom**, then set `live.zoom.rtms` and `live.zoom.panel` to `true` in the settings file and restart.

Without these, people still use **Listen to a call** with Zoom in the browser.

## Support

Questions or problems: [slatebox.com/support](https://slatebox.com/support/). For privacy questions, see the [privacy policy](https://slatebox.com/privacy/).

## Questions

### Does a bot join my Zoom meeting?

No. Slatebox runs in Zoom's **Apps** panel, and Zoom shares the meeting's audio with it only after you choose **Start listening** and Slatebox posts its notice in the meeting chat.

### Does everyone in the meeting need Slatebox?

No. Only the person who starts the agent needs Slatebox and the app. Everyone else sees the notice in the chat, and anyone can opt out without an account.

### What happens to my data when I remove the app from Zoom?

Slatebox ends your listening, disconnects Zoom, and deletes the transcripts and working records of your Zoom meetings. Your slates stay until you delete them.
