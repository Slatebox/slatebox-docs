---
title: Import from draw.io, Visio, Lucidchart and more
description: Bring a diagram from another tool into Slatebox as notes, lines and frames you can edit. Free on every slate, in the app, over HTTP and from an exec script.
---

# Import from draw.io, Visio, Lucidchart and more

Bring a diagram from another tool into a slate. Its shapes become notes you can edit, with their words and colors, where they were drawn. Its connectors become lines with their labels, arrows and dashes. Containers, swimlanes, groups and clusters become frames. It is free, and no agent is involved.

To move a diagram onto a slate your team edits together, step by step: [Import draw.io or Visio into a shared canvas](import-drawio-into-a-shared-canvas.md)

Pictures come in too, as photo notes where they were drawn and at their size. Free-hand strokes and embeds are left out, and the import tells you how many.

## Pictures

A picture the file holds comes in as a photo note: draw.io image shapes, Excalidraw images from a `.excalidraw` file, tldraw images, pictures in a Visio file<!-- feature:miro-import -->, XMind topic images and Miro images<!-- /feature:miro-import --><!-- feature:!miro-import --> and XMind topic images<!-- /feature:!miro-import -->. An excalidraw.com share link brings the drawing without its pictures, and the import says how many it left out: to bring them, export the drawing from Excalidraw as a `.excalidraw` file and import that. A picture the file links to over `https` is fetched from its public address. Each picture is stored the way a photo from the phone app is: its location and other metadata are removed, and it is shrunk to fit 2,560 pixels. A picture the file uses more than once is stored once.

| What | Comes in |
| --- | --- |
| PNG, JPEG, GIF and WebP | Yes. A GIF comes in as its first frame |
| SVG | No. It can carry a script, so it is left out |
| A picture in an excalidraw.com share link | No. Export a `.excalidraw` file instead |
| A linked picture over plain `http`, on a private address, or in the drawing tool's own library | No |
| More than 50 pictures, a picture over 8 MB or 40 megapixels, or more than 16 MB of pictures in one import | The rest are left out |

The rest of the diagram still comes in, and the import names each picture it left out and why. When you delete a photo note, or the slate, its picture is removed from storage after the usual grace period.

## Import a file

1. Open **Import a diagram**: from the slate menu (under **Import and export**), from the **+** menu, or from **Create slate** (choose **Import a diagram** under the ways to start).
2. Drop a file on the dialog, or choose one. You can also paste the diagram's text (Mermaid, Graphviz, PlantUML, draw.io XML or an outline), or an excalidraw.com share link.
3. In a slate you can edit, choose **Add to this slate** or **New slate**.
4. Choose **Import**.

For a new slate you can also choose **Mark as reviewed after the import** and write what you checked: the slate is signed off as it was imported, and the record names the file and its SHA-256 hash. When something was left out, such as an SVG picture or a line with a loose end, the dialog says what before it closes.

A new slate is private to you and is named after the diagram. Added to an open slate, the diagram is drawn to the right of what the slate holds, and everyone on the slate sees it drawn. You can undo it in one step.

Slatebox finds the format from the file's name, or from what the file holds.

| Tool | Files | What comes in |
| --- | --- | --- |
| draw.io and diagrams.net | `.drawio`, `.xml`, `.drawio.svg`, `.drawio.png` | Every page side by side, compressed or not. Shapes with their fill, border and text colors, containers and swimlanes as frames, edge labels, arrows and dashes, image shapes as photo notes. From a `.svg` or `.png`, only the diagram saved inside it, so export with **Include a copy of my diagram** |
| Visio | `.vsdx` | Every page. Shapes with their master's size and colors, groups as frames, connectors glued at both ends, pictures as photo notes |
| Lucidchart and Lucidspark | `.vsdx` or `.csv` | Export as Visio (`.vsdx`) to keep where shapes are. The CSV export (**File › Export › CSV of shape data**) has no positions, so its shapes are laid out again, with containers as frames |
| Excalidraw | `.excalidraw`, or an excalidraw.com share link | Shapes with their fill and stroke, arrow labels, arrowheads, dashed and dotted lines, frames, images as photo notes. A share link brings no pictures. The link's key stays in your browser |
| tldraw | `.tldr` | Shapes, sticky notes, text and frames with tldraw's colors, arrows bound at both ends, images as photo notes, every page side by side |
| Graphviz | `.dot`, `.gv` | Nodes with their label, shape, fill and font color, edges with their label, direction and style, clusters as frames. Laid out again in the graph's `rankdir` |
| PlantUML | `.puml`, `.plantuml` | Component, use case, deployment, state and step-by-step activity diagrams, mind maps and work breakdowns. Laid out again. Sequence, class and Gantt diagrams are refused by name |
| Mermaid | `.mmd`, or Markdown with a Mermaid block | Flowcharts, mind maps and Gantt charts. [Export and import Mermaid](mermaid.md) |
| XMind | `.xmind` | The first sheet as a mind map, with its relationships as labeled lines and each topic's image as a photo note under it |
| FreeMind and Freeplane | `.mm` | The mind map, with node colors and arrow links |
| OPML | `.opml` | The outline as a mind map. MindNode, OmniOutliner and most outliners export it |
| Markdown or text | `.md`, `.txt` | Bullets, indentation and `#` headings as a mind map |

One import takes a file of up to 20 MB, and up to 1,000 notes and 5,000 lines (a slate's own limits). A photo can be up to 80 MB: your browser makes one over 5 MB smaller before it is sent, and small handwriting stays readable. A PDF the agent reads can have up to 100 pages. A larger diagram, a longer PDF, or a screenshot more than ten times as long as it is wide is refused before anything is drawn or charged: split it, crop it, or import the pages that matter. An agent or a script sends a file of up to 5 MB as `data`, or a link to a picture or document of up to 20 MB as `url`.

Whimsical and FigJam have no diagram file export. Copy their text and paste it as an outline.

| Refusal | Why |
| --- | --- |
| `415 diagram_unsupported` | Another kind of file. An older Visio file (`.vsd`, `.vdx`): open it in Visio and save it as `.vsdx` |
| `413 diagram_too_large` | Over 20 MB (over 5 MB as `data`), a PDF of more than 100 pages, a picture too long to read in one piece, or more than a slate holds. The answer says the file's size or its pages |
| `503 busy` | Many large files, or many links of yours, are being read right now. Try again in a moment |
| `422 diagram_invalid` | A damaged file, or one that is not the format its name says |
| `422 diagram_empty` | Nothing to draw |

<!-- feature:miro-import -->
## Import from Miro

1. In **Import a diagram**, find **Import from Miro** and choose **Connect Miro**. Allow Slatebox on Miro's own page. Slatebox asks only to read your boards.
2. Pick a board, or paste its link (`https://miro.com/app/board/…/`).
3. Choose **Import from Miro**.

Sticky notes, shapes, text and cards come in where they sit on the board, with Miro's colors. Frames become frames. Connectors become lines with their captions, ends and dashes. Images come in as photo notes, read from Miro as you.

To stop, choose **Disconnect** under **Import from Miro**. Slates you already imported stay as they are.

On a self-hosted Slatebox, **Import from Miro** shows once an admin adds the Miro app in **Admin › AI control › Integration apps**.
<!-- /feature:miro-import -->

## Import from an exec script

Agents use the same call on every surface: the hosted MCP endpoint (the `import_diagram` tool), the `slatebox` command and `POST /api/v1/exec`. Save the script as `import.js`:

<!-- tabs -->

```js JavaScript
const drawn = await slatebox.slates.importDiagram({
  fileName: "services.dot",
  text: "digraph { rankdir=LR; web -> api -> db [label=\"SQL\"] }",
})
return { url: drawn.url, notes: drawn.notes, lines: drawn.lines, warnings: drawn.warnings }
```

```ts TypeScript
const drawn = await slatebox.slates.importDiagram({
  fileName: "services.dot",
  text: "digraph { rankdir=LR; web -> api -> db [label=\"SQL\"] }",
})
return { url: drawn.url, notes: drawn.notes, lines: drawn.lines, warnings: drawn.warnings }
```

<!-- /tabs -->

Preview it first. The Node.js and Python tabs use the `exec.mjs` and `exec.py` helpers from [Run a script](../Developers/SlateboxAPI/terminal-and-agents.md#run-a-script).

<!-- tabs -->

```sh Node.js
node exec.mjs import.js --preview
```

```sh Python
python3 exec.py import.js --preview
```

```sh CLI
npx --no-install slatebox exec import.js --remote --preview
```

<!-- /tabs -->

A preview says what would be drawn and saves nothing. Run it again without `--preview` to create the slate. Pass `shareId` to draw it on a slate you can edit.

| Call | Input | Returns |
| --- | --- | --- |
| `slatebox.slates.importDiagram` | `fileName`, and `data` (the file as base64) or `text`; `format` when the name does not say it; `shareId`, or `name` and `projectId` for a new slate | `shareId`, `url`, `format`, `notes`, `frames`, `lines`, `photos`, `created`, `fileSha256`, `warnings`, `message` |

## Import over HTTP

Send the file as base64 with a token that has `slates:write`:

```sh curl
jq -n --arg data "$(base64 < diagram.drawio | tr -d '\n')" '{fileName: "diagram.drawio", data: $data}' |
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer $SLATEBOX_API_TOKEN" -H 'Content-Type: application/json' \
  --data @- "$SLATEBOX_BASE_URL/api/v1/slates/import-diagram"
```

The answer holds the new slate's `url`. A new slate remembers the file's name and SHA-256.
