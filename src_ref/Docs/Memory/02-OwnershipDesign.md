---
title: Ownership Design
layout: Document_Memory
---
<p>In Ez memory-management is type-specific. Each type comes with various rules and restrictions to make each use case fast and safe by guidence. This gives Ez the ability to tailor memory-management per-type and enforce "best performance patterns" throughout the codebase. You can customize and remove these defaults via attributes for special conditions, but Ez will also automatically prune unnessisary memory-management overhead on a type-by-type basis.</p>
<p>Ez has 2 heap types and 2 inline types used to model various structures in a easy and safe way. These types have specific design intent and limits for safety and performance.</p>
<!-- --- -->
<h3>Heap Instance Types</h3>
<ul>
	<li><p>An <a href="/Docs/Keyword/object"><code class="keyword">object</code></a> type can have any number of "weak references" (non-owning pointers), but only a single owning reference. An object will automatically be destroyed along with it's owner, similar to RAII priniciples in C++.</p></li>
	<li><p>An <a href="/Docs/Keyword/entity"><code class="keyword">entity</code></a> type can have any number of "weak references" (non-owning pointers), but NO owning reference. It's instead owned by internal ECS-style lists. An entity will NEVER be automatically destroyed, and must be manually freed, usually from within ECS iteration.</p></li>
</ul>
<p class="Note">One key difference between an <code class="keyword">object</code> and an <code class="keyword">entity</code> is that objects can ONLY be transfered or freed via owned references, while entities can be freed from ANY reference. This means entities behave as persistent instances.</p>
<p>Example:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipDesign/Example_1.ez %}{% endhighlight %}</div>
<!-- --- -->
<h3>Continous Memory Types</h3>
<ul>
	<li><p>A <a href="/Docs/Keyword/struct"><code class="keyword">struct</code></a> is an inlined pass-by-value type which can ONLY contain other struct fields or unsafe pointers. It's used to model small data types and act as a C "POD" (Plain Old Data) for FFI with C/C++.</p></li>
	<li><p>A <a href="/Docs/Keyword/piece"><code class="keyword">piece</code></a> is an inlined pass-by-reference type whic CAN own heap objects (or any other) but can ONLY be a member of another heap instance and never exist as a copy on the stack. It's designed to model "zero overhead" sub-structure of objects, entities, and other peices of those.</p></li>
</ul>
<p>Example:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipDesign/Example_2.ez %}{% endhighlight %}</div>