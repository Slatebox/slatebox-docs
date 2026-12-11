# Slatebox Business

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/slatebox-business.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/slatebox-business.md.
```

Slatebox Business is for a team on Slatebox Cloud, the same shared, fully managed service everyone uses. It is priced per member, monthly or yearly, plus tax where applicable. [See pricing](https://slatebox.com/plans/). Every other feature, integrations included, stays free for every team without it; Business pays for the team's AI and calls in one place, and adds single sign-on, SCIM 2.0 and the activity log. [Talk to us about Business](https://slatebox.com/contact/?topic=business)

## What it includes

- **A shared pool of AI and calls for the team.** Each member adds the same amount as Pro credits to the pool each month, with the same daily limit on drafts for each person. Anyone on the team draws on it. [Slatebox Pro](slatebox-pro.md)
- **Single sign-on, SCIM 2.0 and the activity log.** On Slatebox Cloud they are part of Slatebox Business: people sign in with the company account, your identity provider adds and removes them, and the activity log records what people, guests, agents and scripts do in the team. A team owner or admin sets them up on the team's page. On a self-hosted Slatebox they are free from version 2.2.1, with no license. [Single sign-on](../Installation/single-sign-on.md)
- **Integrations, free for every team.** Anyone can invite an outside agent, such as Linear, GitHub or Exa, onto a slate they can edit, with or without Business. [Invite an outside agent](invite-agents.md)
- **Hands-on help for large teams.**
- **Moving in from a Slatebox you run yourself:** `npx slatebox migrate --to cloud` (slates, files, accounts and sign-in settings; nobody is invited until you say so). [Move your team](../Installation/move-your-team.md)

## AI and calls

- **Own keys are optional.** AI and calls come from the pool, then a balance. A member's own AI or call key, or the team's, spends nothing from either. [Use your own keys](own-keys.md)
- **When the pool runs out,** a team balance a team admin tops up can take over, at what the provider charges us plus the same small margin as any top-up. [Top-ups and refunds](top-ups.md)
- Calls and AI are counted as in [Pricing](pricing.md#how-we-count).

## How to start


A team's owner or an admin buys Slatebox Business in the app: open your team's page (**Manage team** in the menu) and, under **Slatebox Business**, choose **Get Business monthly** or **Get Business yearly** and pay by card. The price is per member; as people join or leave the team, the number of members on the bill follows. Stop renewing, change the card or get receipts on the same page. [Get Business monthly](https://app.slatebox.com/business?plan=monthly) · [Get Business yearly](https://app.slatebox.com/business?plan=yearly)

Need a contract, an invoice or a hands-on rollout? Talk to us instead. [Talk to us about Business](https://slatebox.com/contact/?topic=business) · [See pricing](https://slatebox.com/plans/)



## Run it yourself instead

A Slatebox you run on your own server is free, with your own AI and calls and every feature: integrations, single sign-on, SCIM 2.0 and the activity log included. [Install with Docker](../Installation/install-with-docker.md)

[Pricing](pricing.md) · [See pricing](https://slatebox.com/plans/)
