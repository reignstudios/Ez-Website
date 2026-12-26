---
title: ECS and all loops
description: Entities, aspects and all loops as language features.
nav_order: 600
---
# ECS and `all` loops

Ez has an entity component system built into the language.

- An **aspect** is a component: a small block of data such as a place or a health value.
- An **entity** is a type made of aspects, plus any ordinary fields it needs.
- An **`all` loop** is a system: it names the aspects it needs and runs once for everything that has them.

Entities read like ordinary objects, `ship.place.x` is a field access. Underneath, the compiler keeps the aspects of each entity type together in packed arrays, and an `all` loop walks those arrays directly. No registration, no queries built at run time, and no library to set up.

```ez
aspect Place
{
	var me.x Num
	init(x Num) { me.x = x }
}

aspect Motion
{
	var me.speed Num
	init(speed Num) { me.speed = speed }
}

aspect Life
{
	var me.health Int
	init(health Int) { me.health = health }
}

entity Ship
{
	var me.place Place
	var me.motion Motion
	var me.life Life
	init(x Num, speed Num) { me.place = Place(x)  me.motion = Motion(speed)  me.life = Life(3) }
}

entity Rock
{
	var me.place Place
	var me.motion Motion
	init(x Num) { me.place = Place(x)  me.motion = Motion(-1.0) }
}

entity Station
{
	var me.place Place
	var me.life Life
	init(x Num) { me.place = Place(x)  me.life = Life(0) }
}

init main()
{
	Ship(0.0, 2.0)
	Rock(9.0)
	Station(5.0)

	# Everything that has a place and a motion: ships and rocks.
	all place Place, motion Motion { place.x += motion.speed }

	# Has a place, and no life: rocks.
	all place Place, !Life { IO.print("A rock at `place.x`") }

	# The entity that owns the aspect, whatever its type. Here the station is freed.
	all owner Entity, life Life
	{
		if life.health <= 0 { free owner }
	}

	var left = 0
	all each Entity { left += 1 }
	IO.print("`left` entities left")
}
```

## What a loop can ask for

- **A set of aspects**: `all place Place, motion Motion`. A new entity type with the same aspects is picked up without touching the loop.
- **An exclusion**: `!Life` leaves out everything that has the aspect.
- **The owner**: `all owner Entity, life Life` also binds the entity the aspects belong to, whatever its type. The loop may free it.
- **One entity type as a whole**: `all ship Ship`.

The compiler checks what a loop body may do to the storage it is walking. Freeing the entity the loop is visiting is allowed; freeing some other entity that the loop might still reach needs a `free { }` scope around the loop, and the compiler says so.

## Read more

- [ECS overview]({{ '/Docs/ECS/' | relative_url }})
- [All loops]({{ '/Docs/ECS/AllLoops.html' | relative_url }})
- [Storage]({{ '/Docs/ECS/Storage.html' | relative_url }})
