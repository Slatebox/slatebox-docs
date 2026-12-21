# Work offline

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/offline-and-install.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/offline-and-install.md.
```

Keep working on a slate on a plane, a train or a bad connection. Slatebox opens with no connection, your recent slates open from your device, and your changes are saved when you are back online. It all works in your normal browser tab: there is nothing to install. It is free, on Slatebox Cloud and on a self-hosted Slatebox.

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

If the server is busy or has a fault when you come back, your changes stay on the slate and in this browser, and Slatebox keeps trying until they are saved. If you may no longer edit the slate, or it was deleted, the page says so and **Download** gives you a copy of what you wrote. A slate deleted for good stays deleted: nothing is saved at its address again.

## Installing is optional

Slatebox never asks you to install it, and offline works the same without it. If you want Slatebox in its own window, from your dock, taskbar or Start menu, open **Help and support** in Chrome or Edge on a computer and choose **Install app**. It is listed only when your browser can install Slatebox. You can also install from the browser's address bar. On a phone, use the Slatebox mobile app.

## Privacy

Slates kept for offline use stay in this browser, for the account that opened them. So that a recent slate shows its name at once, this browser also keeps the names of your last 12 slates, for at most 30 days.

Signing out saves changes that still wait first. If they cannot be saved, Slatebox asks before it deletes them. Then every kept slate and name is removed, also with no connection. When someone else signs in on the same browser without a sign-out before, your kept slates and names go; changes not saved yet stay for you alone. On a shared computer, sign out. Nothing is kept inside another site's page, such as an embed.

## On a self-hosted Slatebox

Offline works with no setup. To turn it off, set `"offline": false` under `public` in the server's settings. The next visit removes it from every browser.
