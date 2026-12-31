# Earlier versions of a slate

## Agent prompt

```text
Help me get an earlier version of my Slatebox slate back. Ask me for the slate's link and about when it was still right. List its recent versions (versions.list), read the one that fits (versions.get) and tell me what differs from the slate now. Restore it (versions.restore) only after I say yes. If I don't like the result, take your restore back with slates.undo. If Slatebox refuses your restore because you may only suggest, tell me to restore it myself: slate menu, Versions and sign-off, Versions, Recent.

Read https://docs.slatebox.com/Using-Slatebox/earlier-versions.md first. Ask for the inputs you need. Tell me what you verified and which steps I still need to do.

If your client cannot fetch the documentation, read the same published file at https://raw.githubusercontent.com/Slatebox/slatebox-docs/retype/Using-Slatebox/earlier-versions.md.
```

Get a slate back as it was, up to three days ago. Slatebox saves the versions by itself while people and agents work.

## Restore a version

1. Open the slate menu (the cog beside the slate's name), then **Versions and sign-off**, choose **Versions**, and then **Recent**.
2. Choose a version, by its picture and its time. It opens large.
3. Read the line beside the button: it says who has changed the slate since then.
4. Choose **Restore this version**. Everyone who has the slate open sees it.

The slate keeps its owner, its sharing and who can see it.

## Take a restore back

What was on the slate is saved first. It stands in **Recent** as **Before the restore**, for whoever restored, for three days. Restore that one to go back. If it can't be saved, nothing is restored.

Up to three of them stay for each person on a slate. Your first and your newest are among them.

## When a version is saved

| When | What is kept |
| --- | --- |
| While the slate is worked on | The slate as it was before the first save in every ten minutes |
| Someone removes all or most of the notes at once | The slate as it was just before. It says how many notes come back, and restoring it adds only those |
| The owner, or a manager of its project, undoes or redoes on a slate without a board | The slate at that moment, if enough has changed |

All versions of the last three hours stay, then one an hour. Each is gone three days after it was saved. A very large slate keeps fewer.

To keep a version longer, [sign it off](signed-off-versions.md).

## Who sees them

- The slate's owner, and the owner and managers of its project.
- For a student's slate in a class, the teacher. The student doesn't see the versions Slatebox saves by itself.
- Whoever takes a slate over sees the ones saved from then on.

## On a slate with a board

The notes beside the board become what they were. The board, with its lanes and cards, stays as it is now. To see who moved what on it, open **Changes** in the same window.

## With an agent

Tell Ask Slatebox "show the versions" or "restore yesterday's version". It restores after you confirm.

An agent you connected reads the versions you see. It can restore one where it may edit directly: on a self-hosted Slatebox whose admin turns it on, not on Slatebox Cloud. Elsewhere it is told to ask a person.

- `versions.list` lists the recent versions, newest first.
- `versions.get` reads one, to compare it with the slate now.
- `versions.restore` puts one back as one edit. In an exec script it is held until it is confirmed.
- `slates.undo` takes the agent's own restore back, for three days.

[What agents can do](../Developers/SlateboxAPI/agent-actions.md)

## Deleted words

Something you delete can stay in an earlier version for up to three days, where the people above can still read it. When a slate is deleted for good, its versions go with it. What people sent from their phones in a room, once removed, comes back with no version.

On your own server, you can turn the automatic versions off. [Versions of slates](../Installation/versions-and-updates.md#versions-of-slates)
