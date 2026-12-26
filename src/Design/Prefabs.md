---
title: Nodes and traits
description: One instance made of named parts, loops that reach upward, and traits that give parts a shared shape.
nav_order: 700
---
# Nodes and traits

A game object is rarely one flat thing. A ship has a hull, turrets on the hull, a barrel on each turret. Scene trees build that from many small heap nodes that find each other at run time.

When the shape is known as the program is written, none of that is needed. In Ez the ship is **one type**, and its parts are **nodes**: declared in place, reached by a fixed path such as `cruiser.bow.gun`, and stored inside the one instance. Each node has its own aspects, and an `all` loop visits nodes, so "everything with a place" finds a turret as readily as the ship.

## A shared shape, without a new type

A **trait** names functions, and may also declare fields and default bodies. A node declared `as Turret` gets all of it as its own. Both turrets below share one description, and each writes only what differs.

```ez
aspect Place
{
	var me.x Num
	init() { me.x = 0.0 }
	init(x Num) { me.x = x }
}

aspect Gun
{
	var me.heat Int
	init() { me.heat = 0 }
}

# What a turret is: these fields and this function, for every node declared `as Turret`.
trait Turret
{
	var me.place Place
	var me.gun Gun

	func me.name() Text
	func me.fire() { me.gun.heat += 1  IO.print("`me.name()` fires") }
}

# What a turret reports to.
trait Deck
{
	func me.shotFired()
}

entity Cruiser
{
	var me.place Place
	var me.shots Int

	impl as Deck { func me.shotFired() { me.shots += 1 } }

	var me.bow as Turret { func it.name() Text { return "Bow" } }
	var me.stern as Turret { func it.name() Text { return "Stern" } }

	init(x Num)
	{
		me.place = Place(x)
		me.shots = 0
		me.bow.place.x = 2.0
		me.stern.place.x = -2.0
	}
}

init main()
{
	ref cruiser = Cruiser(10.0)

	# Each gun, as the turret it belongs to, with the nearest deck above it.
	all gun Gun, turret Turret, up deck Deck
	{
		turret.fire()
		deck.shotFired()
	}

	# Each place that has a place above it: the two turrets, seen from the ship.
	all place Place, up parent Place
	{
		IO.print("A turret at `parent.x + place.x`")
	}

	IO.print("`cruiser.shots` shots")
}
```

## Reaching upward

- `up parent Place` binds an aspect of the nearest node above the one the loop is visiting. This is how a transform hierarchy is written: each place is read in the frame of the place above it.
- `up deck Deck`, with a trait, binds the nearest node above that implements it, so a part can tell whatever carries it that something happened.
- `turret Turret`, a trait without `up`, binds the visited node itself as that trait.

All of it is resolved when the program is compiled. The path from a turret to its ship is a fixed offset, not a lookup.

## Read more

- [Prefabs]({{ '/Docs/ECS/Prefabs.html' | relative_url }})
- [Nodes]({{ '/Docs/Types/Nodes.html' | relative_url }})
- [Traits]({{ '/Docs/Types/Trait.html' | relative_url }})
