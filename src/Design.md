---
title: Design notes
description: The reasoning behind ownership, free scopes, regions and data-oriented programming in Ez.
---
# Designing with Ez

Think about a drawing editor. A document owns shapes, a selection points at some of them, and an undo history might need to keep a deleted shape alive. All three use the same data, but only one should decide when to destroy it.

## One owner, many links {#links}

Suppose you delete the selected shape. If the selection owned it too, deleting it from the document could leave an invisible object alive. Instead, let the document own the shape and give the selection a weak reference.

There’s a subtle problem with checking an address alone. Draw another shape and the allocator might reuse the same space. Should the new shape suddenly be selected?

Ez uses **GenerationIDs** to distinguish successive occupants of a slot. The weak link remembers the generation it saw. Once that generation is gone, the link tests as `nil`, even if the slot holds a new shape. There’s no need to count weak links to decide when the shape can go away.

## Make the handoff visible

Drawing a shape only needs a borrow. Moving it into undo history needs a change of owner. Compare these calls, assuming `history` accepts ownership through an `in` parameter:

```ez
out shape = Shape()
draw(shape)
history.push(take shape)
```

`out` makes the caller responsible for handing the value on or explicitly freeing it. `in` tells you the receiver accepts that responsibility. `take` marks the last use of this binding. The compiler can check the handoff without duplicating the shape. Ordinary calls stay short because borrowing is already the default for reference parameters.

[See a complete ownership example]({{ '/Docs/Ownership.html#moving-ownership' | relative_url }}).

## Choose a cleanup boundary {#cleanup}

Imagine exporting a thousand drawings. Each export creates temporary paths and buffers. A `free` scope around one export defers destruction of dropped objects until that export ends. The next iteration can reuse the space. Put the boundary around the entire loop instead and you may retain a thousand drawings’ worth of scratch data.

The distinction matters for safety: delaying destruction doesn’t give a moved binding back to its previous owner. Ownership still determines which names you can use.

The **`region` design** approaches lifetime from the allocation side. An arena for one export would group allocations by their intended lifetime. A document that survives the export must never depend on a pointer into that temporary arena. This is a design goal; the [documented free scopes]({{ '/Docs/Ownership.html#free-scopes' | relative_url }}) are the starting point for current code.

## Process the data you need

A canvas can contain labels, pictures and paths. A pass that moves everything needs positions, but it has no use for font names or image pixels. That’s the motivation for the entity component system: describe a shared piece of data as an aspect and work across the entities that have it.

The ECS is evolving. See [Entities and aspects]({{ '/Docs/ECS.html' | relative_url }}) for the current model.
