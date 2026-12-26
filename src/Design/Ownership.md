---
title: Ownership
description: One owner for every value, with the handoff written where it happens.
nav_order: 200
---
# Ownership

Every value that needs cleanup has exactly one owner, and is destroyed when that owner goes away. There is no garbage collector, no reference counting, and no lifetime annotation.

## The keyword says what the name does

| Keyword | The name |
|---|---|
| `var` | owns the value, and cleans it up when its scope ends |
| `ref` | borrows the value |
| `out` | owns the value and must hand it on |
| `in` | is a parameter that receives ownership |

A parameter of a reference type borrows unless it says `in`, so ordinary calls stay short.

## Make the handoff visible

Drawing a shape only needs a borrow. Moving it into an undo history needs a change of owner.

```ez
object Shape
{
	var me.name Text
	init(name Text) { me.name = name }
}

object History
{
	var me.shapes List<Shape>
	func me.push(in shape Shape) { me.shapes.add(take shape) }    # `in`: receives ownership.
}

func draw(shape Shape) { IO.print("Drawing a `shape.name`") }     # A plain parameter borrows.

init main()
{
	var history = History()     # `var` owns, and cleans up when `main` ends.
	out shape = Shape("circle") # `out` owns, and must hand the value on.

	draw(shape)                 # A borrow: nothing moves.
	history.push(take shape)    # A move: the history owns the circle now.

	# draw(shape)               # Compile error: `shape` was taken.
}
```

`out` makes the caller responsible for handing the value on. `in` says the receiver accepts that responsibility. `take` marks the last use of the name. All three are checked when the program is compiled, and nothing is copied or counted when it runs.

## Read more

- [Ownership overview]({{ '/Docs/Ownership/' | relative_url }})
- [In and out]({{ '/Docs/Ownership/InAndOut.html' | relative_url }})
- [Take]({{ '/Docs/Ownership/Take.html' | relative_url }})
