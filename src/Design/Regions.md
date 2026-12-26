---
title: Regions
description: Planned - grouping allocations by their intended lifetime.
nav_order: 800
---
# Regions

**Under construction.** Regions are a design goal and are not part of the language yet.

A [free scope](Pooling.md) approaches lifetime from the side of destruction: what is dropped inside waits until the scope ends. A `region` approaches it from the side of allocation. An arena for one export, one level or one request groups everything allocated for it, and releases it in one step.

The rule that makes it safe is the one to design carefully: something that outlives the region must never depend on a pointer into it.

Until then, [free scopes]({{ '/Docs/Ownership/FreeScopes.html' | relative_url }}) are the tool for bounding the lifetime of temporary work.
