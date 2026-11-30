# Use your own keys

## Agent prompt

```text
Help me complete my task in Slatebox using the official app guide. Ask which outcome I want, then walk me through the relevant steps and verify it on my slate.

Read https://docs.slatebox.com/Using-Slatebox/own-keys.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/own-keys.md.
```

Own AI and call keys work on every Slatebox server. Your own AI connection is free: the provider bills you directly, or nobody does for a model you run. Slatebox charges nothing for it and sets no limit on it.

On Slatebox Cloud they are optional: without them, the agent comes with a few free requests a day, and past them the agent and calls come with Slatebox Pro credits and top-ups. On a self-hosted Slatebox, your keys or the ones its administrator adds turn the agent on. [Slatebox Pro](slatebox-pro.md) · [Top-ups and refunds](top-ups.md)

## On Slatebox Cloud

- **Profile → AI** connects your own AI and chooses it for every feature or only some. A team admin connects the team's under **Your team's**. [Choose your AI](choose-your-ai.md)
- **Credits**, in your profile, has **Add an AI key** and **Add a Daily key**; a team admin adds the team's keys in the team settings.
- A request served by your own key spends no Pro credits and no balance, and needs no Slatebox Pro.
- On Cloud, an own connection must be a public `https` address. Private and local addresses are for a self-hosted Slatebox.
- An administrator's off switches win: a part of Slatebox, all AI, or own AI for everyone.
- An agent can do the same with `slatebox.ai.update` (or `PUT /api/v1/ai`), and `slatebox.ai.get` lists what you saved. [Set it up with an agent](choose-your-ai.md#set-it-up-with-an-agent)

## Connect your own AI

Open **Profile → AI** and choose **Connect a model**: a cloud provider with your key (OpenAI, Anthropic or DeepInfra), or any OpenAI-compatible endpoint with its address, a key if it needs one and a model name. Choose it for every feature or only some. [Choose your AI](choose-your-ai.md)

A team admin connects AI for the whole team under **Your team's** in the same tab. Your own choice is used before your team's.

## Calls

On Slatebox Cloud, a Daily key you add under **Credits** pays for the calls you start, with Daily's limits and none of ours; it never falls back to Slatebox's. On a self-hosted Slatebox, every call uses the server's Daily account. The operator adds its key in `SLATEBOX_SETTINGS`, such as `{"daily":{"apiKey":"your-daily-key"}}`. Calls then run on that Daily domain, with Daily's limits and none of ours. [Who pays for what on your own server](../Installation/self-host-costs.md)

## What your own AI covers

| Yours | Pays for |
| --- | --- |
| Your own AI connection | Each AI feature you choose it for: conversation and edits, drafts and layouts, presentation planning, reading images and diagrams, and generating images when the model makes images. |

Your own connections are free, and nobody needs Slatebox Pro for them. Image search always uses the server's own image service. Image generation does too, unless you choose a connection that makes images for **Generating images**.

## How keys are kept

- Keys are encrypted at rest with AES-256-GCM and bound to their owner; a key copied to another account cannot be read.
- A saved key is never shown again. An AI connection says "key saved".
- A server with no encryption key set refuses AI keys. An endpoint that needs no key still works.

## Remove a key

Choose **Remove** beside the AI connection in **Profile → AI**. Slatebox stops using it and deletes it at once.
