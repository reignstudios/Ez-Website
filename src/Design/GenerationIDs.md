---
title: Generation IDs
description: Weak references that know when their target is gone, without counting anything.
nav_order: 300
---
# Generation IDs

A document owns its shapes. A selection points at one of them. If the selection owned the shape too, deleting it from the document would leave an invisible shape alive. So the selection holds a weak reference, written with `!`.

## The problem with an address

Checking an address alone is not enough. Delete the selected shape, draw another, and the allocator may put the new shape in the same place. Should the new shape suddenly be selected?

Every `object` and `entity` instance carries a **Generation ID**. A weak reference remembers the address and the generation it saw. When the instance is destroyed its slot moves to the next generation, so the reference tests as `nil` from then on, whatever lives in the slot later.

```ez
object Shape
{
	var me.name Text
	init(name Text) { me.name = name }
}

init main()
{
	out circle = Shape("circle")
	ref selected Shape! = circle        # A weak reference: it does not own the circle.

	if selected != nil { IO.print("Selected: `selected.name`") }

	free circle                         # The owner destroys it.
	var square = Shape("square")        # A new shape, which may take the circle's slot.

	if selected == nil { IO.print("Nothing is selected.") }
}
```

## What it costs

- A weak reference is two words: the address and the generation.
- A check compares one number. Nothing counts references, and destroying an instance does not need to find the references to it.
- The compiler requires the check before a weak reference is used, as it does for an optional value.

## Read more

- [Weak references]({{ '/Docs/Ownership/Weak.html' | relative_url }})
- [Optional values]({{ '/Docs/Ownership/Optional.html' | relative_url }})
