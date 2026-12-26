---
title: Overview
description: The ideas behind Ez - single ownership, generation IDs, pooled instances, a built-in ECS, and type categories that state intent.
nav_order: 100
---
# Ez Language Design

The fundamentals are single ownership and type category as intent. On top of them sits an approach to memory management that gives the *safety mechanism* of a garbage collector without its indeterminism and unpredictable run-time overhead.

These pages are the short version: what each idea is for, one example that compiles, and a link into the [documentation]({{ '/Docs/' | relative_url }}) for the details.

## Single ownership

Ownership in Ez is clear, with little syntax and few restrictions. Every value has one owner, and the keyword a name is declared with says what the name does with its value. Handing a value on is written where it happens, and borrowing is the default that needs nothing written.

[Ownership →](Ownership.md)

## Weak references that cannot dangle

Ez's types are *exclusively* single-ownership, and also have first-class weak references, written with `!`. A weak reference remembers the Generation ID of the instance it was aimed at, so it reads as `nil` once that instance is gone, even when something new lives at the same address.

[Generation IDs →](GenerationIDs.md)

## Pooled instances and free scopes

Heap instances live in fixed slots that are reused, type by type. A `free { }` scope turns a whole section of a program into a catch-and-drain area: what is dropped inside stays alive until the scope ends, and is then flushed in bulk.

Inside such a scope code feels like it runs under a garbage collector, because the safety principle is the same: freed instances remain valid until a drain point. The difference is that the drain point is chosen by the developer. Engine code gets exact control over lifetime (a weak reference can stay valid for a whole frame), and the code downstream of it, such as application logic and game scripts, gets the ease of a collected language. No heap tracing and no stop-the-world stack scan is involved.

[Pooling and free scopes →](Pooling.md)

## Type categories

A type is declared with a category (`struct`, `piece`, `object`, `entity` and others) and not with attributes. The category says where instances live, how they are passed, and who destroys them, so the common case needs no annotations.

[Type categories →](Categories.md)

## A first-class ECS

Entities, aspects and `all` loops are part of the language. Types are written and used like ordinary objects, and the compiler stores their aspects in packed arrays and writes the loops over them.

[ECS and `all` loops →](ECS.md)

## Prefabs: nodes and traits

One instance can be a tree of named parts, each with its own aspects. A loop can reach from a part to the part above it, and a trait gives several parts the same fields and functions.

[Nodes and traits →](Prefabs.md)

## Regions

Planned: grouping allocations by their intended lifetime.

[Regions →](Regions.md)
