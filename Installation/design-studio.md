# Turn on the design studio

## Agent prompt

```text
Help me turn on the design studio on my own Slatebox. Ask how I run it (npx slatebox install, Docker or Docker Compose) and what is in SLATEBOX_SETTINGS now. Add design.on to that same JSON object and keep everything else in it. Ask whether people here should search museum pictures, which is off until I turn it on. Show me the change first, then restart Slatebox and check that /new asks "What should we make?".

Read the official guide at https://docs.slatebox.com/Installation/design-studio.md first. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Installation/design-studio.md.
```

People on your server can then [make a design](../Using-Slatebox/make-a-design.md): newsletters, resumes, certificates, invitations, flyers, posts, menus and cards, changed by hand or by asking. It comes with the image and is off until you turn it on.

## Turn it on

Start Slatebox with this setting:

<!-- tabs -->

```sh Shell
SLATEBOX_SETTINGS='{"design":{"on":true}}'
```

<!-- /tabs -->

Open `/new` at your Slatebox address. It asks **What should we make?**

- `SLATEBOX_SETTINGS` is one JSON object. If you have settings in it, add `design` beside them, such as `{"solids":{"on":true},"design":{"on":true}}`.
- A change needs the container to run again with the new value. [Options](install-with-docker.md#options)

## Leave a part out

Both parts are on with the studio. Set one to `false` to leave it out.

| Setting | What is left out |
| --- | --- |
| `{"design":{"on":true,"starters":{"on":false}}}` | The finished designs in your library. The start page still offers them |
| `{"design":{"on":true,"drawings":{"on":false}}}` | Describing a drawing in words, in the shape pane, in Ask Slatebox and for agents |

## Add museum pictures

Set `SLATEBOX_PICTURE_SEARCH=on` as well. Signed-in people then find pictures from the Art Institute of Chicago, the Cleveland Museum of Art and The Metropolitan Museum of Art: **More → Picture** on a note, or "find a picture of a lighthouse" in Ask Slatebox. They are public domain or CC0, and the credit stays on the note.

- Your server asks the museums, over outbound https, only when someone searches or picks a picture. It sends the search words and nothing about the person.
- A picked picture is copied to your server.
- Student accounts cannot search them. Agents cannot until you allow it.
- `SLATEBOX_PICTURE_SEARCH=off` turns every picture search off.

## The agent's drafts

Finished designs, changes by hand, sharing and downloads need no model. When the agent drafts a design, it uses the model you set, and guests sign in first. [Connect AI](install-with-docker.md#connect-ai)

## Turn it off

Take `design` out of the settings and restart. Designs people made stay on their slates as ordinary notes you can open, change and share. The page's bar with its sizes and downloads is gone until you turn the studio on again.
