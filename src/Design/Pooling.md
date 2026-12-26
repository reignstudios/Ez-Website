---
title: Pooling and free scopes
description: Instances in reused slots, and a scope that keeps everything dropped inside it alive until it ends.
nav_order: 400
---
# Pooling and free scopes

## Instances are pooled

Heap instances of a type live in fixed slots. A destroyed instance leaves its slot to the next one of that type, so a program that creates and destroys many short-lived instances settles into reusing the same memory. This is also what makes [Generation IDs](GenerationIDs.md) work: a slot is never handed to another type, so its generation number is always there to read.

## Choose the drain point

A `free { }` scope is a cleanup boundary. A heap instance that would be destroyed inside it is kept alive instead, and everything lost inside is destroyed together when the scope ends.

```ez
object Particle
{
	var me.id Int
	init(id Int) { me.id = id }
}

init main()
{
	ref last Particle!
	last = nil

	for frame = Int.countTo(3)
	{
		free
		{
			for i = Int.countTo(1000)
			{
				out spark = Particle(i)
				last = spark
				free spark              # Dropped, but kept alive until the scope ends.
			}

			if last != nil { IO.print("Frame `frame`: particle `last.id` is still readable.") }
		}                               # All 1000 are destroyed here, and their slots are reused next frame.

		if last == nil { IO.print("Frame `frame`: drained.") }
	}
}
```

Each particle is dropped at once, and is still readable until the frame's scope ends. Then all of them are destroyed, and the next frame reuses their slots.

## Why it matters

- **Safety that feels like a garbage collector.** Inside the scope a borrow or a weak reference cannot dangle, because nothing it could point at is destroyed before the scope ends. Code written inside it, by the function itself or by anything it calls, does not have to think about that.
- **Control that a garbage collector does not give.** The drain happens at a point the developer chose: the end of a frame, of a request, of one item of a batch. It costs what the destroyed instances cost, and nothing is traced or scanned.
- **A bounded spike.** Put the scope around one pass of a loop and the memory of a pass is reused by the next. Put it around the whole loop and everything waits until the end. That choice is visible in the source.

Deferring destruction does not give a moved name back to its previous owner. Ownership still decides which names can be used.

## Read more

- [Free scopes]({{ '/Docs/Ownership/FreeScopes.html' | relative_url }})
- [Free]({{ '/Docs/Ownership/Free.html' | relative_url }})
