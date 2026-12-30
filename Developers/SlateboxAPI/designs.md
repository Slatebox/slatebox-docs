# Designs for agents and code

## Agent prompt

```text
Use the slatebox client to make this design for me. Find finished designs with designs.starters, start one with designs.start in my own words, run designs.check, and give me the slate's link. Tell me what is missing as it was said to you, and never fill in a date, a price or a name I did not give.

Read https://docs.slatebox.com/Developers/SlateboxAPI/designs.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Developers/SlateboxAPI/designs.md.
```

An agent starts a finished design in its person's words and hands over a slate. Every page on it has a real size, and everything on a page is a note people can go on changing.

## Make one

<!-- tabs -->

```js JavaScript
const words = 'Wren and Otis are getting married, June 6 2027, 3 pm, in the orchard at Hollow Farm'
const { starters } = await slatebox.designs.starters({ kind: 'invitation', words })
const made = await slatebox.designs.start({ kind: 'invitation', starter: starters[0].starter, words })
const { ok, pages } = await slatebox.designs.check({ shareId: made.shareId })
return { say: made.message, missing: made.missing, open: made.url, ok, problems: pages.flatMap((page) => page.issues.map((issue) => issue.message)) }
```

```ts TypeScript
const words = 'Wren and Otis are getting married, June 6 2027, 3 pm, in the orchard at Hollow Farm'
const { starters } = await slatebox.designs.starters({ kind: 'invitation', words })
const made = await slatebox.designs.start({ kind: 'invitation', starter: starters[0].starter, words })
const { ok, pages } = await slatebox.designs.check({ shareId: made.shareId })
const problems: string[] = pages.flatMap((page) => page.issues.map((issue) => issue.message))
return { say: made.message, missing: made.missing, open: made.url, ok, problems }
```

<!-- /tabs -->

The person gets a new private slate with the design at each of its sizes. Here `missing` holds `who to reply to, and by when`: nobody said it, so it is not on the page.

**Posts and stories work the other way round.** Call `designs.starters` with the `kind` and no `words` to see the finished ones, start one by its `starter`, then change its example words with `slates.applyOperations`. With `words`, you get a plain look made of those words.

## Which way in

| Way | What works |
| --- | --- |
| [exec](exec.md) at `https://app.slatebox.com/mcp`, over HTTP or from the terminal | Every method below |
| `describe` | `describe({ area: "designs" })` gives the types. Plain words work too: `describe({ q: "wedding invitation" })` |
| By tool name on the same server | `list_design_starters`, `start_design`, `check_design`, `export_design`, `list_fonts` and `add_photo` answer when your client can call a tool by name |
| Tool lists | None of these is in a tool list, `?tools=all` included. If your client calls only what is listed, use `exec` |
| The Claude or ChatGPT directory connection | It serves a smaller set, without designs. Connect `https://app.slatebox.com/mcp` |

## The methods

| Method | Request | Does |
| --- | --- | --- |
| `designs.starters` | `GET /api/v1/designs/starters` | Finished designs for a `kind`, best match first: their pages, the words each takes, and every page size |
| `designs.start` | `POST /api/v1/designs` | Starts one in the words you give. A finished post or story opens with its example words |
| `designs.check` | `GET /api/v1/slates/{shareId}/design-check` | Looks for words that are too long, too faint, over something or cut off, and pictures too small for their size |
| `designs.export` | `GET /api/v1/slates/{shareId}/design-file` | The link where a person downloads the page |
| `slates.applyOperations` | `POST /api/v1/slates/{shareId}/operations` | Changes words, colors, sizes and notes |
| `slates.addPhoto` | `POST /api/v1/slates/{shareId}/photos` | Adds a photo from a public https address, or puts it in a note that is there |
| `fonts.list` | `GET /api/v1/fonts` | Finds a font by use, feeling or script |

Reading needs `slates:read`. Starting and changing need `slates:write`. No agent request is used by any of them.

## Start one over HTTP

<!-- tabs -->

```js Node.js
const res = await fetch(`${process.env.SLATEBOX_BASE_URL}/api/v1/designs`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.SLATEBOX_API_TOKEN}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': crypto.randomUUID(),
  },
  body: JSON.stringify({ kind: 'flyer', words: 'Open day at Harbor Makers, October 3, 10 to 4, 12 Dock Street' }),
})
console.log(res.status, await res.json())
```

```python Python
import os, uuid, requests

res = requests.post(
    f"{os.environ['SLATEBOX_BASE_URL']}/api/v1/designs",
    headers={
        "Authorization": f"Bearer {os.environ['SLATEBOX_API_TOKEN']}",
        "Idempotency-Key": str(uuid.uuid4()),
    },
    json={"kind": "flyer", "words": "Open day at Harbor Makers, October 3, 10 to 4, 12 Dock Street"},
)
print(res.status_code, res.json())
```

```sh curl
curl --fail-with-body --silent --show-error \
  -X POST "$SLATEBOX_BASE_URL/api/v1/designs" \
  -H "Authorization: Bearer $SLATEBOX_API_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{"kind":"flyer","words":"Open day at Harbor Makers, October 3, 10 to 4, 12 Dock Street"}'
```

```sh CLI
npx --no-install slatebox exec -e 'return slatebox.designs.start({ kind: "flyer", words: "Open day at Harbor Makers, October 3, 10 to 4, 12 Dock Street" })'
```

<!-- /tabs -->

A new slate answers `201` with `shareId`, `url`, `pages`, `missing`, `left`, `ours` and `message`.

| Field you send | Values |
| --- | --- |
| `kind` | `invitation`, `flyer`, `poster`, `menu`, `card`, `business-card`, `post` or `story` |
| `starter` | A name from `designs.starters`. Left out, the best match for the words |
| `words` | Everything that goes on it, as somebody would say it, up to 1,200 characters. A finished post or story does not take them: change its words with `slates.applyOperations` |
| `parts` | The words by part, such as `{ "names": ["Wren", "Otis"], "day": "Sunday, June 6" }`. They win over `words` |
| `shareId` | Puts the pages beside what a slate holds. Left out, a new private slate |
| `pages` | `asked` (one size) or `all` |
| `mode` | `preview` answers the operations and saves nothing |

| Field you get | Tell your person |
| --- | --- |
| `message` | As it is: what is missing, and a weekday that does not match its date |
| `missing` | What was not said. Ask for it; never fill it in |
| `left` | Words you gave that had no place on the design |
| `ours` | Sample words of Slatebox's own that are still on it |

For a finished post or story, `missing`, `left` and `ours` are empty although every word on it is still an example. Say so, and change them.

## Change it

A page is a note with `page`. Everything on it names that page in `design.page`, and says what it is in `design.part`, such as `Time` or `Place`. This sets the hours on every size of a flyer at once:

<!-- tabs -->

```js JavaScript
const shareId = 'your-share-id'
const { revision, nodes } = await slatebox.slates.get({ shareId })
const times = nodes.filter((node) => node.design?.part === 'Time')
const changed = await slatebox.slates.applyOperations({
  shareId,
  expectedRevision: revision,
  plan: {
    message: 'Open until 5',
    operations: [{ kind: 'update_nodes', target: { ids: times.map((node) => node.id) }, changes: { text: '10 to 5' } }],
  },
})
return { outcome: changed.outcome, onPages: times.map((node) => node.design.page) }
```

```ts TypeScript
const shareId = 'your-share-id'
const { revision, nodes } = await slatebox.slates.get({ shareId })
const times = nodes.filter((node) => node.design?.part === 'Time')
const changed = await slatebox.slates.applyOperations({
  shareId,
  expectedRevision: revision,
  plan: {
    message: 'Open until 5',
    operations: [{ kind: 'update_nodes', target: { ids: times.map((node) => node.id) }, changes: { text: '10 to 5' } }],
  },
})
return { outcome: changed.outcome, onPages: times.map((node) => node.design.page) }
```

<!-- /tabs -->

**Your change waits for a person.** `outcome` is `suggested` and the slate is unchanged until someone who can edit it presses **Keep**. A design you start on a new slate is saved at once; one you put beside other notes with `shareId` waits too. [How an agent's edit lands](agents-on-the-canvas.md#how-an-agents-edit-lands)

`designs.check` looks at your own changes while they wait, and `includesWaiting` counts them. Check first, put right what it finds, then ask your person to press **Keep**. Each issue names its notes; where it has a `fix`, the `label` says what would help. You make the change with `slates.applyOperations`.

## Draw a page of your own

<!-- tabs -->

```js JavaScript
const shareId = 'your-share-id'
const { revision } = await slatebox.slates.get({ shareId })
const added = await slatebox.slates.applyOperations({
  shareId,
  expectedRevision: revision,
  plan: {
    message: 'A page for the notice board',
    operations: [
      { kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['notice'], x: 6000, y: 0, width: 816, height: 1056,
        style: { page: { w: 8.5, h: 11, unit: 'in', name: 'Notice' }, backgroundColor: '#ffffff' } },
      { kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['notice-title'], x: 6080, y: 120, width: 656, height: 200, text: 'Open day',
        style: { design: { page: 'notice' }, fontFamily: 'Abril Fatface', fontSize: 96, foregroundColor: '#1f2933', backgroundColor: 'transparent' } },
    ],
  },
})
return { outcome: added.outcome }
```

```ts TypeScript
const shareId = 'your-share-id'
const { revision } = await slatebox.slates.get({ shareId })
const added = await slatebox.slates.applyOperations({
  shareId,
  expectedRevision: revision,
  plan: {
    message: 'A page for the notice board',
    operations: [
      { kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['notice'], x: 6000, y: 0, width: 816, height: 1056,
        style: { page: { w: 8.5, h: 11, unit: 'in', name: 'Notice' }, backgroundColor: '#ffffff' } },
      { kind: 'add_nodes', count: 1, shape: 'rectangle', ids: ['notice-title'], x: 6080, y: 120, width: 656, height: 200, text: 'Open day',
        style: { design: { page: 'notice' }, fontFamily: 'Abril Fatface', fontSize: 96, foregroundColor: '#1f2933', backgroundColor: 'transparent' } },
    ],
  },
})
return { outcome: added.outcome }
```

<!-- /tabs -->

- 96 units are one inch, and one unit is one pixel on a page for a screen. `designs.starters` lists every size in `sizes`.
- `fonts.list({ q: 'a wedding card' })` answers fonts and what goes with each. Two families on a design are enough.
- `drawings.create` makes a drawing from words and `drawings.place` puts it on a page. It uses one agent request.

## Hand it over

Give your person the slate's `url`. The file is made in their browser: they press the page, then **Download**, and choose PNG, JPEG or PDF. `designs.export` answers that link and what to press, with `file: null`, so do not promise a file. A page that waits is downloaded once it is kept.

- Say what `unchecked` names when `designs.check` could not look at something. Never call it fine.
- A PDF has each page at its real size, and its words can be selected and searched.
- For a file you can fetch yourself, call `exports.slate` with `format: 'pdf'` and leave out `layout` and `paper`: a page for each page of the design at its real size, at an address that works for 15 minutes. Photos and shadows are not in it. Pass on what `warnings` says.
- The slate is private to your person. `links.share` makes one link anyone can open, with the slate as a PNG and a PDF. It always waits for your person's yes, and shows the whole slate, not one page at its exact size.

## Troubleshooting

| Answer | Do this |
| --- | --- |
| `501 not_available` | This server has designs off. Its administrator can [turn on the design studio](../../Installation/design-studio.md) |
| `409 no_page` or `404 page_not_found` | The slate has no such page. The message names the pages there are |
| `202` on a design you started before | It is on the slate already and waits. No second one was made |
| `400 invalid_request` on `starter` or `parts` | The message lists the names there are |
| `423 agents_paused` | People paused agents on this slate. Ask them, or start a new slate |

[Make a design](../../Using-Slatebox/make-a-design.md) · [What you may use a design for](../../Using-Slatebox/design-rights.md)
