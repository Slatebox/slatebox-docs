---
title: See a slate in 3D
feature: solids
description: Turn any slate into 3D and back, change it together in either view, and send a link that opens in 3D with no account.
agentPrompt: >-
  Help me show a slate of mine in 3D. Read it with slates.get, tell me which notes would say more with height or in layers,
  and suggest the change with slates.applyOperations. Then give me the link that opens it in 3D.
---

# See a slate in 3D

Every slate has two views: 2D and 3D. They are the same slate, so a note moved in one view moves in the other, for everyone on it.

## Switch views

1. Open a slate and choose **3D** beside the zoom control, or press Shift+3.
2. Drag to turn it. Scroll or pinch to come closer. The cube menu beside **3D** looks from the **Corner**, **Top**, **Front** or **Side**.
3. Choose **2D**, or press Shift+2, to go back.

![A system map in 3D: three frames, People, Services and Data, with their notes standing on them and lines between](/assets/3d/map.webp)

Notes with a fill color stand up as solids. Pictures and notes with no fill lie flat. A smart component lies as a plate with its name, and its lanes and cards show in 2D. Anyone who can open the slate can turn it, guests and readers included, and looking changes nothing.

## Send a link that opens in 3D

Share the slate, then add `?view=3d` to its link. It opens in 3D, no account needed when the slate is public or unlisted.

<!-- tabs -->

```text Link
https://app.slatebox.com/canvas/your-share-id?view=3d
```

<!-- /tabs -->

## Pull a system apart in layers

A diagram drawn in frames, such as web, services and data, becomes a stack with one layer for each frame.

1. Choose **3D**.
2. Choose **Layers**. The layers separate, and every line still joins its two notes. Choose it again to put them together.

![The same map with its three layers apart, one above another, still joined by their lines](/assets/3d/layers.webp)

It changes the view, not the slate. The button is there when the drawing has two to five layers that can be told apart.

## Change it together

One person can work in 2D while another is in 3D and an agent suggests a change. Everyone sees each move as it happens, and undo takes back only your own step.

In 3D, select a note to set its thickness or make it a hole. In 2D, the same card is under **More**, then **Thickness and holes**. Words, pictures and smart components are edited in 2D. [Files for makers](files-for-makers.md)

## Ask for it

An agent you connected can draw in layers, set a thickness, make a hole and give you the link or the file. [3D for agents and code](../Developers/SlateboxAPI/3d.md)

## What it does not do yet

- Every solid is a flat outline with a thickness. A drawing does not become a round model.
- Words show on the slate in 3D. They are not in files yet.
- The lanes and cards of a smart component show in 2D only.

[When to use 3D in Slatebox, and when not](when-to-use-3d.md)

## Troubleshooting

| You see | Do this |
| --- | --- |
| No **3D** beside the zoom control | On your own server, an administrator turns 3D on by starting Slatebox with `SLATEBOX_SETTINGS='{"solids":{"on":true}}'` |
| “This browser shows 3D as a picture, without the words.” | Turn on graphics acceleration in the browser, or open the link on another device. You can still download files |
| “Nothing stands up here yet” | Give a note a fill color in 2D |
