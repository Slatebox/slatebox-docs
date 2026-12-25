# Files for makers

## Agent prompt

```text
Help me turn a drawing on my slate into a part I can cut or 3D print. Ask me its real width and the thickness of the material, suggest the thickness and holes with slates.applyOperations, run solids.check for cutting or printing, tell me what it says in plain words, then give me the file from solids.export.

Read https://docs.slatebox.com/Using-Slatebox/files-for-makers.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/files-for-makers.md.
```

Draw a part from ordinary notes, set its real size, and download the file.

## Make the part

1. Draw the outline from shapes. Select notes that touch and choose **Make one part**.
2. In 3D, select a note. Choose **Solid**, **Hole** or **Flat**.
3. Give a solid its **Thickness**. A hole goes **All the way through**, or has a **Depth**. **Raised by** lifts a note off what is under it.
4. Choose **No real size yet**, at the top left, and answer “How wide is this in real life?”. Every length then shows in your unit.

![A bracket in 3D with two holes, and the question: How wide is this in real life?](/assets/3d/how-wide.webp)

![The same bracket, 60 by 47 by 3 mm, with its thickness set to 3 mm](/assets/3d/sized.webp)

**Take apart** makes a part ordinary notes again.

## Check it before you send it

**Ready to make?** looks the part over and says what would go wrong: a wall too thin, a hole that breaks an edge, two parts that do not touch. **Show me** takes you to the note, and most issues come with a fix you can choose.

![The answer for the bracket: Ready. One solid piece, 60 by 47 by 3 mm, with a Download files button](/assets/3d/ready.webp)

## Choose a file

Choose **Download files** in that answer, or open **Export** and find **3D and fabrication**.

![The list 3D and fabrication, in three groups: Make a part, 3D print it, Show it](/assets/3d/files.webp)

| Under | Choose | For |
| --- | --- | --- |
| **Make a part** | **CAD solid (STEP)** | A CAD program, to keep working on the solid |
| **Make a part** | **Cut a flat part (DXF)** | A laser, router or water jet |
| **Make a part** | **Flat part with pockets (DXF)** | A workshop: every pocket on a layer named by its depth |
| **Make a part** | **True-size drawing (SVG)** | A drawing at its real size, to print or cut |
| **3D print it** | **Color 3D print (3MF)** | A printer with more than one color |
| **3D print it** | **3D print, one color (STL)** | A printer with one color |
| **Show it** | **Web or game (GLB)** | A web page or a game engine |
| **Show it** | **iPhone and Mac (USDZ)** | The kind of 3D file iPhone and Mac use |
| **Show it** | **Older 3D tools (OBJ)** | A tool that opens none of the others |

STEP, DXF, SVG, 3MF and STL need the real size, and Slatebox asks for it. GLB, OBJ and USDZ work without it. A file that would come out wrong is not made: Slatebox names the note and says what to change.

Files are for people who can edit the slate, with a free account. If you can only look, make your own copy first, where the owner allows copies.

Before you order or cut, open the file in the tool you will use and check its size.

## What it does not do yet

- Flat parts. No bends, no toolpaths.
- A drawing does not become a round model.
- Words are not in files yet, and only GLB has the lines between notes.

[When to use 3D in Slatebox, and when not](when-to-use-3d.md)

An agent can do all of this and hand you the file. [3D for agents and code](../Developers/SlateboxAPI/3d.md)
