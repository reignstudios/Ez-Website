---
title: Keywords
description: Look up Ez declarations, ownership, control flow and error handling.
---
# Keywords

## Bindings and ownership

| Keyword | Description |
|---|---|
| [`var`{:.key}]({{ '/Docs/Ownership.html#owning-with-var' | relative_url }}) | Own a value until the end of the scope. |
| [`ref`{:.key}]({{ '/Docs/Ownership.html#borrowing' | relative_url }}) | Borrow a value without taking ownership. |
| [`out`{:.key}]({{ '/Docs/Ownership.html#moving-ownership' | relative_url }}) | Own a value that must be transferred or explicitly freed. |
| [`in`{:.key}]({{ '/Docs/Ownership.html#moving-ownership' | relative_url }}) | Receive ownership through a parameter. |
| [`take`{:.lifetime}]({{ '/Docs/Ownership.html#moving-ownership' | relative_url }}) | Move a value out of its current binding. |
| [`copy`{:.lifetime}]({{ '/Docs/Ownership.html#copies' | relative_url }}) | Duplicate a value and the objects it owns. |
| [`free`{:.lifetime}]({{ '/Docs/Ownership.html#free-scopes' | relative_url }}) | Release a value explicitly or group cleanup at the end of a block. |

## Data types

| Keyword | Description |
|---|---|
| [`enum`{:.key}]({{ '/Docs/Types.html#enums' | relative_url }}) | Define a set of named constants. |
| [`struct`{:.key}]({{ '/Docs/Types.html#structs' | relative_url }}) | Store fields inline as a value, such as a position or color. |
| [`object`{:.key}]({{ '/Docs/Types.html#objects' | relative_url }}) | Define a heap type with identity and a single owner. |
| [`piece`{:.key}]({{ '/Docs/Types.html' | relative_url }}) | Embed an owned part inline in a larger structure. |
| [`tuple`{:.key}]({{ '/Docs/Types.html' | relative_url }}) | Bundle temporary values on the stack. |
| `union`{:.key} | Share storage between alternative layouts. Details pending in the compiler docs. |

## Entities and aspects

| Keyword | Description |
|---|---|
| [`aspect`{:.key}]({{ '/Docs/ECS.html#declaring-aspects-and-entities' | relative_url }}) | Define a component such as position or health. |
| [`entity`{:.key}]({{ '/Docs/ECS.html#declaring-aspects-and-entities' | relative_url }}) | Combine aspects and ordinary fields into an entity type. |
| [`all`{:.action}]({{ '/Docs/ECS.html#systems-with-all' | relative_url }}) | Visit each matching set of aspects or each entity of one type. |

## Functions and iteration

| Keyword | Description |
|---|---|
| [`func`{:.key}]({{ '/Docs/Basics.html#functions' | relative_url }}) | Define a function. |
| [`init`{:.key}]({{ '/Docs/Types.html#objects' | relative_url }}) | Initialize a value or mark the program entry point. |
| [`fini`{:.key}]({{ '/Docs/Types.html#finalizers' | relative_url }}) | Run cleanup just before a value is destroyed. |
| [`return`{:.action}]({{ '/Docs/Basics.html#functions' | relative_url }}) | Exit a function and optionally send a result to the caller. |
| [`iter`{:.key}]({{ '/Docs/Basics.html#iterators' | relative_url }}) | Define an iterator. |
| [`yield`{:.action}]({{ '/Docs/Basics.html#iterators' | relative_url }}) | Supply the next value to the consuming loop. |
| [`for`{:.action}]({{ '/Docs/Basics.html#loops' | relative_url }}) | Repeat while a condition holds or consume an iterator. |

## Decisions

| Keyword | Description |
|---|---|
| [`if`{:.action}]({{ '/Docs/Basics.html#conditions' | relative_url }}) | Run a branch when its condition is true. |
| [`else`{:.action}]({{ '/Docs/Basics.html#conditions' | relative_url }}) | Run the alternative branch when the condition is false. |
| [`and`{:.action}]({{ '/Docs/Basics.html#conditions' | relative_url }}) | Require both conditions to be true. |
| [`or`{:.action}]({{ '/Docs/Basics.html#conditions' | relative_url }}) | Require at least one condition to be true. |
| [`match`{:.action}]({{ '/Docs/Basics.html#match' | relative_url }}) | Choose a branch by comparing a value with constants. |

## Error handling

| Keyword | Description |
|---|---|
| [`fail`{:.action}]({{ '/Docs/Errors.html#fail-and-' | relative_url }}) | Signal an expected failure that the caller must handle immediately. |
| [`fault`{:.action}]({{ '/Docs/Errors.html#fault-error-types-and-' | relative_url }}) | Report error details that can propagate to the caller. |
| [`fatal`{:.action}]({{ '/Docs/Errors.html#fatal' | relative_url }}) | Stop the program when execution cannot safely continue. |
