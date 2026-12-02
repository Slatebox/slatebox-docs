# Work offline and install Slatebox as an app

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/offline-and-install.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/offline-and-install.md.
```

Keep working on a slate on a plane, a train or a bad connection. Slatebox opens with no connection, your recent slates open from your device, and your changes are saved when you are back online. It is free, on Slatebox Cloud and on a self-hosted Slatebox.

## What works offline

| What | Offline |
| --- | --- |
| Open Slatebox | Yes, once you have opened it online in this browser |
| Open a slate | Yes: the last 12 slates you opened that are yours or your team's |
| Add, edit, move and delete notes and lines | Yes. Your changes are kept on your device, also through a reload or a closed laptop |
| Share, slate settings, comments, voting, presenting live, agents | No. They need a connection |
| Workshop slates, embeds, and slates another team shared with you | No. Open them online |

With no connection, **My slates** lists your slates under **On this device**. A slate with changes that are not saved yet says **Changes not saved yet**.

## Back online

1. Keep the page open, or open the slate again.
2. Your changes are saved. With the page open, they go out by themselves. If you closed the page, they are saved first the next time the slate opens.

Only your own changes are sent. A teammate's notes, words and moves made while you were offline stay as they are. If the same note's words were changed on both sides, one version wins on everyone's screen.

## Install Slatebox on a computer

1. Work on a slate in Chrome or Edge for a short while.
2. Choose **Install** on **Install Slatebox on this computer**. You can also install it from the browser's address bar.
3. Slatebox opens in its own window, from your dock, taskbar or Start menu.

Choose **Not now** to hide the offer for a while. On a phone, use the Slatebox mobile app.

## Privacy

Slates kept for offline use stay in this browser, for the account that opened them. Signing out removes every kept slate and every change that waits. Nothing is kept inside another site's page, such as an embed.

## On a self-hosted Slatebox

Offline works with no setup. To turn it off, set `"offline": false` under `public` in the server's settings. The next visit removes it from every browser.
