# Present in 3D

## Agent prompt

```text
Help me present one of my slates in 3D. Make a presentation with presentations.create and say "present it in 3D" in the brief, or lift the one I have with presentations.setLift. Tell me which steps are in 3D and give me the link.

Read https://docs.slatebox.com/Using-Slatebox/present-in-3d.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/present-in-3d.md.
```

A presentation starts flat, lifts into 3D for the steps where depth says something, and settles flat again. It is the same slate all the way through.

## While you present

1. Choose **Present** on a slate. It opens flat, on its first step.
2. Go to the step you want, then press **3D** in the presenter's bar. That step rises, and the first time, Slatebox also picks the others that gain from it.
3. Press **3D** again to settle that step flat.

The first step and title steps stay flat. Press **3D** on one of them, and Slatebox says which steps are in 3D.

![A step of a presentation in 3D: one order lit from Shopper app to Checkout, Payments, Orders and Ledger, the other notes darker](/assets/3d/talk.webp)

**More presenter options** has **Present in 3D** for the whole presentation, and **Calm motion**, which fades to the 3D picture instead of moving. On a phone, start 3D there.

People who follow a live presentation, or open a published one, see the 3D steps too.

## Ask for it

| Say in the conversation | You get |
| --- | --- |
| “Present this in 3D.” | A presentation with the right steps lifted |
| “Show step 3 in 3D.” | That step only |
| “Take the layers apart on step 4.” | The frames of the drawing separate |
| “Follow the links on step 3.” | Light runs along the lines |
| “Hold up the part on step 2.” | One part floats up to be seen |
| “Darker 3D lighting.” | The same presentation in a darker light |
| “Make it flat again.” | The flat presentation, with your choices kept |

## Round and shiny

In a presentation, a note can stand up as more than a slab. Select it in 3D and choose its **Shape**, such as a ball, a dome or a drum, and its **Surface**: matte, glossy, glass, metal or glowing. **Automatic** lets the outline decide.

It is a look for presenting. A file you download has the flat outline with its thickness.

## Which steps rise

A step rises when the camera comes in on it, its notes are joined by lines, its frames are layers, or it shows a part with a hole. When Slatebox picks the steps, the first and the last stay flat, and so do steps that are mostly words, or on a smart component. It lifts at most three steps in a row, with at least two flat ones before the next.

## Everyone can watch

- With reduced motion on, nothing travels. The 3D picture fades in.
- On a device that can't draw 3D, the presentation plays flat with every step and every word.
- Someone who follows along sees a change to the 3D steps the next time you start.
- A PDF or PowerPoint you download from the browser shows the 3D picture of each lifted step. A file an agent exports shows those steps flat.

[Present in 3D from code](../Developers/SlateboxAPI/3d.md#present-in-3d)
