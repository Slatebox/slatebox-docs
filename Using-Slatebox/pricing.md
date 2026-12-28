---
title: Pricing
description: Slatebox is open source and free, integrations included. On Slatebox Cloud everyone gets a few free agent requests a day; past them, the agent and calls come with Slatebox Pro, from a balance you top up, or from your own key. Teams can choose Slatebox Business.
---

# Pricing

Slatebox is free. MIT-licensed and open source, free for individuals and companies alike, integrations included. [See pricing](https://slatebox.com/plans/)

The app's `enterprise/` folder, which holds integrations such as outside agents, is under the Slatebox Enterprise License: it is source-available, and free to use in any Slatebox install, on Slatebox Cloud or on your own server, with no key or license from us. Everything else in the app, the SlateboxJS engine and the relay is MIT licensed. [Licenses](../Developers/readme.md#licenses)

## Free for everyone

On Slatebox Cloud, every feature is free, with no limit on people or slates: unlimited slates, live editing, guests, teams of any size, comments, smart components, presenting, publishing, the API, the CLI, the MCP server and integrations<!-- feature:agents-invite -->, such as inviting outside agents onto your slates. [Invite an outside agent](invite-agents.md)<!-- /feature:agents-invite --><!-- feature:!agents-invite -->.<!-- /feature:!agents-invite --> No feature is ever sold separately.

Only the agent and the calls you start cost money. On Slatebox Cloud everyone, guests included, gets a few [free agent requests a day](#free-agent-requests-every-day); past them, the agent and calls you start come with Slatebox Pro, or from a balance you top up. Your own AI or call key is optional there: a request on it spends no Slatebox credits and needs no Pro. On a self-hosted Slatebox, the keys you connect turn the agent and calls on. [Use your own keys](own-keys.md)

## Free agent requests every day

On Slatebox Cloud everyone without Pro credits gets a few agent requests a day, paid by Slatebox, on Slatebox's own models. A guest gets a few; saving your work brings more at once, so the request you saved your work for runs; confirming your email brings more again. The pricing page on slatebox.com has today's numbers. [See pricing](https://slatebox.com/plans/)

- **What they cover:** asking the agent on a slate, drawing on the canvas, board drafts and their conversations, and custom shapes.
- **What they don't:** talking with the agent by voice, image search and image generation, presentation plans (they have their own, below), calls, recipes, outside agents and Slatebox Live.
- **The day** is the UTC day: they start again at 00:00 UTC. One count a person a day, whatever the account becomes that day.
- **When few are left,** the conversation says how many: "You have 2 free agent requests left today." **Credits**, in your profile, shows the same.
- **Past them,** Slatebox Pro, a balance or your own key. A guest saves their work first.
- **Fair use:** guests and new accounts in one place share a count, so making more accounts brings no more. Free agent requests can pause for the rest of a day (UTC) when all of Slatebox Cloud has used its share, and while the shared budget is paused. The message then says so, with no count.
- A request your own key serves never uses them. People with Pro credits use their credits.
- On a self-hosted Slatebox there is no meter, so none of this applies there.

## Slatebox Pro

Slatebox Pro is for one person, paid monthly or yearly, plus tax where applicable. It includes Pro credits each month for the AI and calls Slatebox pays for, sized to what the AI provider and Daily charge us. The pricing page on slatebox.com has the current price and what Pro credits hold. [See pricing](https://slatebox.com/plans/)

| | Pro credits each month |
| --- | --- |
| AI drafting | Drafts for the month, with a daily limit |
| Voice calls you start | Hours of four-person calls |
| Video calls you start | Hours of four-person video |

Each row is its own amount for the month: what you do not use of one does not add to another.

- Each person chooses Pro for themselves. A team that wants to pay for its members' AI and calls can choose [Slatebox Business](slatebox-business.md).
- Pro credits are for the calendar month (UTC). They start again on the 1st and do not carry over. The daily count resets at 00:00 UTC.
- In the month you start Pro, and the month it ends, you get the share of that month's Pro credits for the days Pro covers.
- **Credits**, in your profile, shows drafts left today and call hours left this month.
- Pro needs an account. You can pay before you confirm your email address.
- Cancel any time. Pro stays on until the end of the month or year you paid for.
- Need more? Top up, with or without Pro. [Top-ups and refunds](top-ups.md)

[Slatebox Pro](slatebox-pro.md)

## How we count

- **A draft is one request**: each message AI answers. Typed steps with arrows, pasted lines and named lanes are drawn without AI and cost nothing.
- **Images:** Image search and image generation use the month's AI from your Pro credits, not the daily count. An image search costs very little; a generated image uses much more.
- **The month's AI has a cost limit.** A very large request uses more of it. When it runs out, the profile says so, even with drafts left today.
- **Calls are counted in participant-minutes**: people on the call times minutes. Pro credits hold separate participant-minutes of voice and of video each month. A two-person call lasts twice as long as a four-person one.
- **When the month's video runs out, the call carries on as voice** on the same slate. Nobody rejoins.
- **Slatebox asks before a camera turns on**, because a camera makes the whole call a video call.
- **A daily limit** stops one account using a month in an afternoon. It never cuts a running call short.

## Who pays

- **AI:** the person who asks. A feature they chose their own connection for uses it and spends no Slatebox credits. Otherwise, without Pro, the day's free agent requests are used first; then their Pro credits, then their balance, then their team's balance.
- **Calls:** the person who starts the call. Joining a call uses nothing of yours. Guests never pay and need no account.
- Everyone else on the slate pays nothing.

## Two ways to pay for AI and calls

1. **Slatebox Pro**, with its Pro credits every month.
2. **A balance you top up**, with or without Pro, at what the AI provider or Daily charges us plus a small margin, shown on the pricing page on slatebox.com. The card fee shows as its own line before you pay. A team admin can top up a team balance that members draw on. [Top-ups and refunds](top-ups.md)

We never charge a card for anything you did not choose: a top-up you made, or Pro until you cancel it. When the balance runs out, paid use stops; there is no bill afterwards.

## Without Pro

Everything above stays free, and so are [a few agent requests a day](#free-agent-requests-every-day). Your balance pays for the agent and calls you start past them. Without Pro or a balance, the agent runs only within the day's free agent requests, and a call does not start. A message says what was free and how to go on: get Pro, top up or use your own key.

- Joining a call is always free.
- Presentation plans, the AI that lays out a slate for Present, stay free without Pro, up to a daily number for each person. Present still lays out a slate without AI when they run out.

## Limits on calls from Pro credits or a balance

Such a call holds up to 20 people and runs up to 3 hours. It ends when one person has been alone for 10 minutes, or when the Pro credits or balance paying for it run out; everyone sees a notice 2 minutes before either.

## The shared budget

Free agent requests and free presentation plans come from a shared monthly budget. If free use passes it, they pause until the 1st of the next month; Present still lays out a slate without AI. Pro credits never shrink or pause because of it, and your balance works at every stage.

## Price changes

We announce any change to the price of Slatebox Pro, or to what Pro credits include, 30 days ahead. A new price applies from your next renewal.

## Self-hosted Slatebox

A Slatebox you run yourself is free, with integrations, single sign-on, SCIM 2.0 and the activity log. People there use their own AI and call keys, for free: AI is whatever they connect, and calls use the server's own Daily account. Slatebox Pro and balances exist only on Slatebox Cloud. [Who pays for what on your own server](../Installation/self-host-costs.md) · [Choose your AI](choose-your-ai.md) · [Use your own keys](own-keys.md)

## Slatebox Business

Slatebox Business is for a team on Slatebox Cloud, the same shared, fully managed service, priced per member, monthly or yearly, plus tax where applicable. It includes the team's shared pool of AI and calls, with each member adding the same amount as Pro credits, and single sign-on, SCIM 2.0 and the activity log for the team. Every other feature, integrations included, stays free for every team without it. <!-- feature:business-checkout -->A team's owner or an admin buys it on the team's page in the app, or talks to us.<!-- /feature:business-checkout --><!-- feature:!business-checkout -->Talk to us to set your team up.<!-- /feature:!business-checkout --> [Slatebox Business](slatebox-business.md) · [Talk to us about Business](https://slatebox.com/contact/?topic=business) · [See pricing](https://slatebox.com/plans/)
