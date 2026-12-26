---
title: Type categories
description: The category of a type states its intent - where it lives, how it is passed, and who destroys it.
nav_order: 500
---
# Type categories

In Ez a type is declared with a *category*. The category decides where instances live, how they are passed to functions, and who destroys them. That is the intent of the type, stated once, where the type is declared, and not repeated as attributes or at every use.

| Category | Use it for | Lives | Passed by |
|---|---|---|---|
| `struct` | Small plain data, such as a vector or a color | inline | copy |
| `piece` | An owned section of a larger structure | inline | reference |
| `object` | Something with identity, one owner and weak references | heap | reference |
| `entity` | An instance owned by the ECS, made of aspects | heap | reference |
| `aspect` | A component of an entity | packed arrays | reference |
| `trait` | A set of functions and fields that types take | | |

There are a few more (`enum`, `union`, `tuple`, `memory`, `error`), each for one job.

```ez
struct Color                # Copied freely: it owns nothing.
{
	var me.r Num
	var me.g Num
	var me.b Num
}

piece Palette               # Owns its list, and sits inline in whatever holds it.
{
	var me.colors List<Color>
}

object Document             # Has identity: other code can point at it weakly.
{
	var me.palette Palette
}
```

A `struct` cannot own anything, so copying it is always safe. A `piece` owns things and costs no allocation of its own. An `object` is the category to reach for only when something must be able to point at the instance.

## Read more

- [Types overview]({{ '/Docs/Types/' | relative_url }}), with every category and how to choose
