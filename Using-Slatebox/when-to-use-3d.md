# When to use 3D in Slatebox, and when not

## Agent prompt

```text
Read this page and tell me whether Slatebox suits the 3D job I describe. If another tool suits it better, say so and name the kind of tool. If Slatebox suits it, draw it on a new private slate, run solids.check, and give me the link that opens it in 3D.

Read https://docs.slatebox.com/Using-Slatebox/when-to-use-3d.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/when-to-use-3d.md.
```

Slatebox suits a drawing that several people and their agents change together, in 2D or 3D, from one link. It is free and open source (MIT). For one person's precise CAD work or a sculpted model, use another tool.

## Pick by the job

| You want to | Use Slatebox when | Use something else when |
| --- | --- | --- |
| Turn a diagram into 3D | People and agents keep editing it, and height means something, such as a layer or an owner | You work alone and want one picture kept on your own computer |
| Make a 3D presentation from a diagram | The talk should come from the slate your team edits, and play from a link | You present a finished 3D model: use a 3D viewer or a slide program that takes one |
| Make a 3D model from a drawing | The part is flat, and people must agree on it first | The shape is round or sculpted, or you start from a photo |
| Get a laser-cut file from a sketch | Several people settle the outline, the size and the holes | You already have a finished outline. Use a vector editor, or the cutter's own software for power, speed and the width of the cut |
| Let an agent make CAD files over MCP | A team changes the same flat part by hand | You need gears, threads, fillets or a part driven by numbers. Use a CAD program with an MCP server |
| Plan a room or a stand | You want a layout to discuss | You need construction documents |

## Stay in 2D when

- The drawing is a plain flowchart, a table diagram or a sequence of steps.
- People need to read many names at once.
- Nobody will turn it.

It is one slate, so you can go back to 2D at any time and nothing changes.

## Know the limits

- Flat parts. No bends, no toolpaths.
- A drawing does not become a round model.
- Words are not in files yet, and only GLB has the lines between notes.
- A layout to discuss, not construction documents.

## Start

[See a slate in 3D](see-a-slate-in-3d.md) · [Files for makers](files-for-makers.md) · [Present in 3D](present-in-3d.md) · [3D for agents and code](../Developers/SlateboxAPI/3d.md)
