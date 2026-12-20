---
title: Keywords
description: Look up Ez declarations, ownership, control flow and error handling.
---
# Keywords

## Bindings and ownership

[`var`]({{ '/Docs/Ownership.html#owning-with-var' | relative_url }}) owns a value until scope exit. [`ref`]({{ '/Docs/Ownership.html#borrowing' | relative_url }}) borrows it. Use `Type!` for a [weak link]({{ '/Docs/Ownership.html#weak-references' | relative_url }}) that can become `nil`.

For a [handoff]({{ '/Docs/Ownership.html#moving-ownership' | relative_url }}), declare the outgoing value with `out`, move it with `take`, and receive it through an `in` parameter.

[`copy`]({{ '/Docs/Ownership.html#copies' | relative_url }}) creates an independent duplicate. `free` releases a value explicitly, while a [free scope]({{ '/Docs/Ownership.html#free-scopes' | relative_url }}) batches cleanup.

## Data types

| Declaration | Use it for |
|---|---|
| [`enum`]({{ '/Docs/Types.html#enums' | relative_url }}) | Named constants |
| [`struct`]({{ '/Docs/Types.html#structs' | relative_url }}) | Inline values such as positions and colors |
| [`object`]({{ '/Docs/Types.html#objects' | relative_url }}) | Heap values with identity and a single owner |
| `piece` | An owned part stored inline |
| `tuple` | A temporary bundle of values on the stack |
| `union` | Alternative layouts sharing storage; details pending in the compiler docs |

In the [ECS]({{ '/Docs/ECS.html' | relative_url }}), an `aspect` defines a component. An `entity` combines components. Use `all` to visit matching sets of aspects.

## Functions and iteration

[`func`]({{ '/Docs/Basics.html#functions' | relative_url }}) defines a function. `return` sends a result back to the caller. In `IO.print(msg)`, `IO` names the module and `print()` is the call.

`init` initializes a value or marks the program entry point. [`fini`]({{ '/Docs/Types.html#finalizers' | relative_url }}) runs when a value is destroyed.

[`for`]({{ '/Docs/Basics.html#loops' | relative_url }}) repeats while a condition holds or consumes an iterator. Define an [iterator]({{ '/Docs/Basics.html#iterators' | relative_url }}) with `iter` and produce each value with `yield`.

## Decisions and errors

Combine [conditions]({{ '/Docs/Basics.html#conditions' | relative_url }}) with `and` and `or`. Use `if` and `else` for two paths, or [`match`]({{ '/Docs/Basics.html#match' | relative_url }}) to select among constants.

- [`fail`]({{ '/Docs/Errors.html#fail-and-' | relative_url }}) requires the caller to handle the failure immediately.
- [`fault`]({{ '/Docs/Errors.html#fault-error-types-and-' | relative_url }}) carries details and can propagate to the caller.
- [`fatal`]({{ '/Docs/Errors.html#fatal' | relative_url }}) stops the program.
