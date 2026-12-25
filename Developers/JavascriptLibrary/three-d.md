---
title: 2D and 3D slates from code
feature: solids
description: Draw a slate with SlateboxJS, open it in 3D in your own page, give notes height and holes, check it, and write STEP, DXF, SVG, 3MF, STL, GLB, OBJ or USDZ files. No account.
agentPrompt: >-
  Make a slate in 2D and 3D from code with SlateboxJS, with no Slatebox account. In a page, draw it with addNode and open it with
  mountSolidView from slateboxjs/solid/view. In Node.js, draw it with applyPlanToJSON, run check, put right what it says, then write
  the file. Ask me for one real width if I want a CAD, cutting or printing file. Run it, and tell me the size the check gave.
---

# 2D and 3D slates from code

Draw a slate with SlateboxJS, show it in 2D or 3D in your page, and write a file from it. It is one slate: a note moved in 3D moves in 2D. It runs in your page or in Node.js, with no account and no server.

## Library or API: which one

| You want to | Use |
| --- | --- |
| Show a slate in 3D in your own page | The library, on this page |
| Make a part or a file in Node.js with no account | The library, on this page |
| Draw on a slate your team has open in Slatebox | [The API, exec or the command line](../SlateboxAPI/3d.md) |
| Let an assistant such as Claude or ChatGPT draw in 3D | [The same methods, through MCP](../SlateboxAPI/3d.md) |

Both read the same plan: the `operations` you give `applyPlanToJSON` here are the ones `slates.applyOperations` takes there.

## Get the library

<!-- feature:!library-3d-npm -->
3D is in the library's source, and not yet in the package on npm. [Build the package from the source](readme.md#install-the-package), three commands, then install the archive in your project.
<!-- /feature:!library-3d-npm --><!-- feature:library-3d-npm -->
<!-- tabs -->

```sh Shell
npm install slateboxjs
```

<!-- /tabs -->
<!-- /feature:library-3d-npm -->

| Import | Gives you |
| --- | --- |
| `slateboxjs` | The slate in 2D |
| `slateboxjs/solid/view` | The 3D view for a page |
| `slateboxjs/solid` | Checks, files and pictures, in a page or in Node.js |
| `slateboxjs/operations` | Plans, and a slate from a plan without a page |
| `slateboxjs/solid/manifold.wasm` | The mesh kernel, a file some shapes need |

## Draw it, then open it in 3D

This draws last night's import as four notes. How thick a note is shows how many rows it handled. The button switches between 2D and 3D.

1. Put two boxes of the same size in your page, one over the other, and hide the 3D one:

   ```html
   <button id="toggle">2D or 3D</button>
   <div style="position: relative; height: 480px">
     <div id="flat" style="position: absolute; inset: 0"></div>
     <div id="solid" style="position: absolute; inset: 0" hidden></div>
   </div>
   ```

2. Copy `node_modules/slateboxjs/dist/manifold.wasm` to the folder your page serves its files from.
3. Draw the slate and mount the view:

<!-- tabs -->

```js JavaScript
import { Slate, SlateOperations } from 'slateboxjs'
import { loadKernel, solidEngine } from 'slateboxjs/solid'
import 'slateboxjs/style.css'

let view = null
const slate = new Slate('#flat', {
  name: 'Nightly import',
  events: { onSlateChanged: () => view?.refresh() }
})
const step = (id, x, y, text, solidThickness) =>
  slate.addNode({ id, x, y, width: 220, height: 100, text, solidThickness })
const fetched = step('fetch', 0, 100, 'Fetch orders', 50)
const checked = step('check', 320, 100, 'Check rows', 90)
const loaded = step('load', 640, 0, 'Load warehouse', 130)
const flagged = step('flag', 640, 200, '37 rows have no customer', 40)
await Promise.all([fetched, checked, loaded, flagged].map(note => note.ready))
fetched.relationships.addAssociation(checked, { showChildArrow: true })
checked.relationships.addAssociation(loaded, { showChildArrow: true })
checked.relationships.addAssociation(flagged, { showChildArrow: true })
slate.fitToContent()

const host = document.querySelector('#solid')
const engine = solidEngine({ kernel: () => loadKernel('/manifold.wasm') })

async function show3d() {
  const { mountSolidView } = await import('slateboxjs/solid/view')
  host.hidden = false
  view = mountSolidView(host, {
    get slate() { return JSON.parse(slate.exportJSON()) },
    engine,
    readOnly: false,
    phone: matchMedia('(max-width: 640px)').matches,
    onSelect: ids => console.log('Selected', ids),
    onEdit: plan => { SlateOperations.applySlateOperations(slate, plan) },
    onOpenIn2D: show2d,
    onProblem: code => console.warn('3D:', code)
  })
}
function show2d() {
  view?.destroy()
  view = null
  host.hidden = true
}
document.querySelector('#toggle').onclick = () => view ? show2d() : show3d()
```

```ts TypeScript
import { Slate, SlateOperations, type Node } from 'slateboxjs'
import { loadKernel, solidEngine, type SolidEngine } from 'slateboxjs/solid'
import type { SolidView } from 'slateboxjs/solid/view'
import 'slateboxjs/style.css'

let view: SolidView | null = null
const slate: Slate = new Slate('#flat', {
  name: 'Nightly import',
  events: { onSlateChanged: () => view?.refresh() }
})
const step = (id: string, x: number, y: number, text: string, solidThickness: number): Node =>
  slate.addNode({ id, x, y, width: 220, height: 100, text, solidThickness })
const fetched = step('fetch', 0, 100, 'Fetch orders', 50)
const checked = step('check', 320, 100, 'Check rows', 90)
const loaded = step('load', 640, 0, 'Load warehouse', 130)
const flagged = step('flag', 640, 200, '37 rows have no customer', 40)
await Promise.all([fetched, checked, loaded, flagged].map(note => note.ready))
fetched.relationships.addAssociation(checked, { showChildArrow: true })
checked.relationships.addAssociation(loaded, { showChildArrow: true })
checked.relationships.addAssociation(flagged, { showChildArrow: true })
slate.fitToContent()

const host = document.querySelector<HTMLElement>('#solid')!
const engine: SolidEngine = solidEngine({ kernel: () => loadKernel('/manifold.wasm') })

async function show3d(): Promise<void> {
  const { mountSolidView } = await import('slateboxjs/solid/view')
  host.hidden = false
  view = mountSolidView(host, {
    get slate() { return JSON.parse(slate.exportJSON()) },
    engine,
    readOnly: false,
    phone: matchMedia('(max-width: 640px)').matches,
    onSelect: ids => console.log('Selected', ids),
    onEdit: plan => { SlateOperations.applySlateOperations(slate, plan) },
    onOpenIn2D: show2d,
    onProblem: code => console.warn('3D:', code)
  })
}
function show2d(): void {
  view?.destroy()
  view = null
  host.hidden = true
}
document.querySelector<HTMLButtonElement>('#toggle')!.onclick = () => view ? show2d() : show3d()
```

<!-- /tabs -->

If Vite's build stops at `await`, set its [`build.target`](#move-the-work-off-the-page).

You get the four notes and their lines in 2D, and as blocks of four heights in 3D. Drag to turn it, drag a note to move it, or select one and pull its handle to make it thicker.

- `slate` is read again at each `refresh()`, so give a getter. Give it the parsed JSON, not the `Slate` and not the text.
- `onEdit` hands you what a person changed in 3D, as a plan. The line above puts it on the 2D slate.
- `readOnly: true` lets people turn the slate and change nothing.
- Give the 3D box its size before you mount the view.

| Call | Does |
| --- | --- |
| `view.refresh()` | Reads the slate again |
| `view.fit()` | Frames the whole slate |
| `view.view('corner')` | Looks from the `corner`, `top`, `front` or `side` |
| `view.select(ids)` | Shows a selection made elsewhere |
| `view.setLayers({ spread: 1 })` | Pulls the layers apart; `0` puts them together |
| `view.setPeers(people)` | Shows other people's pointers |
| `view.destroy()` | Removes the view. Call it when its element goes away |

## Give notes height and holes

Set these in `addNode`. Lengths are in slate units. A filled note with none of them stands up by itself.

| Option | In a plan | Means |
| --- | --- | --- |
| `solidKind` | `solid.kind` | `'add'` is a solid, `'cut'` a hole, `'flat'` a note that stays flat |
| `solidThickness` | `solid.thickness` | How thick a solid is |
| `solidDepth` | `solid.depth` | How deep a hole goes. Left out, it goes all the way through |
| `solidBase` | `solid.base` | How high the underside is. Left out, the note rests on what is under it |

`addNode` takes the first column and a plan takes the second. `addNode({ solid: { kind: 'cut' } })` does nothing.

- A frame with notes on it is a layer. A diagram drawn in frames stacks in layers by itself.
- Notes that share a `groupId` and touch are one part.
- For a real size, pass `space3d: { v: 1, mmPerUnit: 0.1, unit: 'mm' }` in the options of `new Slate`. One slate unit is then 0.1 mm.

## Make a part and its file in Node.js

This draws a bracket 60 × 40 mm and 3 mm thick with two 5 mm holes, checks it, and writes a STEP file. It needs no browser.

<!-- tabs -->

```js Node.js
import { writeFile } from 'node:fs/promises'
import { applyPlanToJSON } from 'slateboxjs/operations'
import { solidEngine } from 'slateboxjs/solid'

const { slate } = applyPlanToJSON({}, {
  message: 'Draw the bracket at its real size',
  operations: [
    { kind: 'update_slate', changes: { name: 'Bracket', space3d: { mmPerUnit: 0.1, unit: 'mm', thickness: 30 } } },
    { kind: 'add_nodes', count: 1, ids: ['foot'], shape: 'rectangle', text: 'Bracket', x: 0, y: 300, width: 600, height: 100, style: { solid: { kind: 'add' }, groupId: 'bracket' } },
    { kind: 'add_nodes', count: 1, ids: ['arm'], shape: 'rectangle', text: '', x: 0, y: 0, width: 100, height: 400, style: { solid: { kind: 'add' }, groupId: 'bracket' } },
    { kind: 'add_nodes', count: 1, ids: ['hole-1'], shape: 'ellipse', text: '', x: 25, y: 50, width: 50, height: 50, style: { solid: { kind: 'cut' } } },
    { kind: 'add_nodes', count: 1, ids: ['hole-2'], shape: 'ellipse', text: '', x: 500, y: 325, width: 50, height: 50, style: { solid: { kind: 'cut' } } }
  ]
})

const engine = solidEngine()
const check = await engine.check({ slate, for: 'cad' })
console.log(check.ok, check.size, check.issues.map(issue => issue.message))
if (check.ok) {
  const file = await engine.write({ slate, format: 'step', name: 'Bracket' })
  await writeFile(`bracket.${file.extension}`, file.bytes)
}
await writeFile('bracket.json', JSON.stringify(slate))
```

```ts TypeScript
import { writeFile } from 'node:fs/promises'
import { applyPlanToJSON, type StoredSlate } from 'slateboxjs/operations'
import { solidEngine, type CheckResult, type SolidEngine, type SolidFile } from 'slateboxjs/solid'

const { slate }: { slate: StoredSlate } = applyPlanToJSON({}, {
  message: 'Draw the bracket at its real size',
  operations: [
    { kind: 'update_slate', changes: { name: 'Bracket', space3d: { mmPerUnit: 0.1, unit: 'mm', thickness: 30 } } },
    { kind: 'add_nodes', count: 1, ids: ['foot'], shape: 'rectangle', text: 'Bracket', x: 0, y: 300, width: 600, height: 100, style: { solid: { kind: 'add' }, groupId: 'bracket' } },
    { kind: 'add_nodes', count: 1, ids: ['arm'], shape: 'rectangle', text: '', x: 0, y: 0, width: 100, height: 400, style: { solid: { kind: 'add' }, groupId: 'bracket' } },
    { kind: 'add_nodes', count: 1, ids: ['hole-1'], shape: 'ellipse', text: '', x: 25, y: 50, width: 50, height: 50, style: { solid: { kind: 'cut' } } },
    { kind: 'add_nodes', count: 1, ids: ['hole-2'], shape: 'ellipse', text: '', x: 500, y: 325, width: 50, height: 50, style: { solid: { kind: 'cut' } } }
  ]
})

const engine: SolidEngine = solidEngine()
const check: CheckResult = await engine.check({ slate, for: 'cad' })
console.log(check.ok, check.size, check.issues.map(issue => issue.message))
if (check.ok) {
  const file: SolidFile = await engine.write({ slate, format: 'step', name: 'Bracket' })
  await writeFile(`bracket.${file.extension}`, file.bytes)
}
await writeFile('bracket.json', JSON.stringify(slate))
```

<!-- /tabs -->

It prints `true`, the size `{ x: 60, y: 40, z: 3, unit: 'mm' }` and one warning, that words are not in files yet. You get `bracket.step`, and `bracket.json`, which `slate.loadJSON` opens in a page.

![The bracket in 3D: an L-shaped plate with a hole near each end](/assets/3d/agent-picture.webp)

## Check it

`engine.check({ slate, for })` takes `cut`, `cad`, `print`, `game` or `any`, and answers:

| Field | Holds |
| --- | --- |
| `ok` | `false` when an issue stops a file |
| `size` | `x`, `y`, `z` and `unit`; `null` with no real size |
| `parts`, `bodies` | Each part with its size and volume, and how many separate pieces they make |
| `issues` | Each with `code`, `level` (`stop` or `warn`), `noteIds`, `message` and often a `fix` with `operations` |
| `cannot` | Each format that would be refused, and why |

`engine.write` throws an error named `SolidRefusal` when a file would come out wrong. Its `issues` say what to change.

## Choose a file or a picture

| `format` | For | Needs a real size |
| --- | --- | --- |
| `step` | CAD: exact solids | Yes |
| `dxf` | A laser, router or water jet. `purpose: 'workshop'` adds a layer for each depth; `inch: true` uses inches | Yes |
| `svg` | A true-size outline | Yes |
| `3mf` | A color 3D print | Yes |
| `stl` | A 3D print in one color | Yes |
| `glb` | The web and games, with the lines between notes | No |
| `obj` | Modeling tools: a zip | No |
| `usdz` | iPhone and Mac use this kind | No |

`engine.write` answers `bytes`, `mimeType`, `extension`, `size`, `bodies` and `warnings`. `engine.picture({ slate, view: 'corner', width: 1200, height: 900 })` answers a PNG in `png`, in Node.js too. Words are not in files or in that picture.

## Save it and open it again

`slate.exportJSON()` keeps the heights, the holes and the real size with the notes. `await slate.loadJSON(saved)` brings them back. [Save and load](readme.md#save-and-load)

An open 3D view does not see a load by itself. Tell it, then frame the new slate:

<!-- tabs -->

```js JavaScript
await slate.loadJSON(saved)
view?.refresh()
view?.fit()
```

<!-- /tabs -->

Slatebox has no call that takes that JSON. To put a drawing on a slate in Slatebox, keep the plan that drew it and send its `operations` with [`slates.applyOperations`](../SlateboxAPI/3d.md#make-a-part-and-return-the-file).

## Move the work off the page

Working out a small slate in the page is quick. For a large one, run the engine in a worker, so the page stays smooth. The worker does the work:

<!-- tabs -->

```js JavaScript
import { loadKernel, solidEngine } from 'slateboxjs/solid'

const engine = solidEngine({ kernel: () => loadKernel('/manifold.wasm') })

self.onmessage = async ({ data: { id, op, request } }) => {
  try {
    self.postMessage({ id, answer: await engine[op](request) })
  } catch (error) {
    self.postMessage({ id, error: { name: error.name, message: error.message, issues: error.issues } })
  }
}
```

```ts TypeScript
import { loadKernel, solidEngine } from 'slateboxjs/solid'

const engine = solidEngine({ kernel: () => loadKernel('/manifold.wasm') })

self.onmessage = async ({ data: { id, op, request } }: MessageEvent) => {
  try {
    self.postMessage({ id, answer: await (engine as any)[op](request) })
  } catch (error: any) {
    self.postMessage({ id, error: { name: error.name, message: error.message, issues: error.issues } })
  }
}
```

<!-- /tabs -->

Save it as `solid.worker.js` or `solid.worker.ts`. In the page, this engine asks the worker. Pass it to `mountSolidView` in place of `solidEngine()`:

<!-- tabs -->

```js JavaScript
export function workerEngine() {
  const worker = new Worker(new URL('./solid.worker.js', import.meta.url), { type: 'module' })
  const waiting = new Map()
  let ids = 0
  worker.onmessage = ({ data }) => {
    const call = waiting.get(data.id)
    waiting.delete(data.id)
    if (data.error) call.reject(Object.assign(new Error(data.error.message), data.error))
    else call.resolve(data.answer)
  }
  const ask = op => request => new Promise((resolve, reject) => {
    const id = ++ids
    waiting.set(id, { resolve, reject })
    worker.postMessage({ id, op, request })
  })
  return { build: ask('build'), check: ask('check'), write: ask('write'), picture: ask('picture'), destroy: () => worker.terminate() }
}
```

```ts TypeScript
import type { SolidEngine } from 'slateboxjs/solid'

export function workerEngine(): SolidEngine {
  const worker = new Worker(new URL('./solid.worker.ts', import.meta.url), { type: 'module' })
  const waiting = new Map<number, { resolve(answer: any): void, reject(error: Error): void }>()
  let ids = 0
  worker.onmessage = ({ data }) => {
    const call = waiting.get(data.id)
    waiting.delete(data.id)
    if (data.error) call?.reject(Object.assign(new Error(data.error.message), data.error))
    else call?.resolve(data.answer)
  }
  const ask = (op: string) => (request: any) => new Promise<any>((resolve, reject) => {
    const id = ++ids
    waiting.set(id, { resolve, reject })
    worker.postMessage({ id, op, request })
  })
  return { build: ask('build'), check: ask('check'), write: ask('write'), picture: ask('picture'), destroy: () => worker.terminate() }
}
```

<!-- /tabs -->

With Vite, set three things in `vite.config.js`:

<!-- tabs -->

```js JavaScript
export default {
  worker: { format: 'es' },
  build: { target: 'es2022' },
  optimizeDeps: { include: ['slateboxjs/solid', 'slateboxjs/solid/view'] }
}
```

<!-- /tabs -->

The first lets the worker fetch the engine's parts, the second allows `await` at the top of a file, and the third stops the dev server from reloading the page when 3D is first opened.

## The .wasm file

Some shapes need the mesh kernel, `manifold.wasm`: a hole that runs over a note's edge, for example. `solidEngine` loads it only for those. In Node.js, pass its bytes:

<!-- tabs -->

```js Node.js
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { loadKernel, solidEngine } from 'slateboxjs/solid'

const wasm = fileURLToPath(import.meta.resolve('slateboxjs/solid/manifold.wasm'))
const engine = solidEngine({ kernel: async () => loadKernel(new Uint8Array(await readFile(wasm)).buffer) })
```

```ts TypeScript
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { loadKernel, solidEngine, type SolidEngine } from 'slateboxjs/solid'

const wasm: string = fileURLToPath(import.meta.resolve('slateboxjs/solid/manifold.wasm'))
const engine: SolidEngine = solidEngine({ kernel: async () => loadKernel(new Uint8Array(await readFile(wasm)).buffer) })
```

<!-- /tabs -->

## Size and browsers

Measured with Vite, for the page in “Draw it, then open it in 3D”, after gzip:

- The 3D code is about 230 KB. Nearly all of it loads when a person first opens 3D, not with the page.
- `manifold.wasm` is about 226 KB. The page fetches it only when a solid needs it, such as a hole that crosses an edge.

- The view needs WebGL2. Without it, `onProblem` gets `no_webgl`: keep the 2D slate on screen, or show `engine.picture`.
- Tried in Chromium. Not yet tried in Safari and Firefox.

## Limits

- Every solid is a flat outline with a thickness. No bends, no toolpaths.
- For gears, threads, fillets or a sculpted shape, use another tool. [When to use 3D, and when not](../../Using-Slatebox/when-to-use-3d.md)

## Troubleshooting

| You see | Do this |
| --- | --- |
| An empty 3D view and `load_failed` | Read the warning in the console. Often `manifold.wasm` is not at the address you gave `loadKernel` |<!-- feature:!library-3d-npm -->
| An empty 3D view and `e.nodes is not iterable` in the console | Pass `JSON.parse(slate.exportJSON())` as `slate`, not the `Slate` or the text |<!-- /feature:!library-3d-npm --><!-- feature:library-3d-npm -->
| An empty 3D view and “This is not a saved slate” in the console | Pass `JSON.parse(slate.exportJSON())` as `slate`, not the `Slate` or the text |<!-- /feature:library-3d-npm --><!-- feature:!library-3d-npm -->
| Only a dot in the 3D view | The box had no height when you mounted the view. Show it first, then mount |<!-- /feature:!library-3d-npm -->
| The 3D view still shows the slate from before `loadJSON` | Call `view.refresh()` after it |
| The build stops with “Top-level await is not available” | Set `build.target` to `'es2022'` |
| A hole stands up as a solid | In `addNode`, write `solidKind: 'cut'` |
| A file is refused with `scale_needed` | Set `space3d.mmPerUnit`. Ask for one real width; do not guess it |
| Vite stops with “UMD and IIFE output formats are not supported” | Set `worker.format` to `'es'` |
