---
title: Garbage "Catcher" Design
layout: Document_Memory
---
<p>Ez uses a unique semi-automatic memory-management strategy by combining explicit opt-in ownership transfer via the <code class="keyword">in</code>|<code class="keyword">out</code>|<code class="keyword">var</code> keywords along with a simple high-level <code class="action">free</code> scope mechanism to define areas where objects are automatically "caught" and freed at distinct execution points.</p>
<p>Before getting into how <code class="action">free</code> "catcher" scopes work (and why they're faster than a "collector"), it's important to understand what's going on "under the hood" with Ez's heap objects in general. All "catching" designs utilize the same core features.</p>
<!-- --- -->
<h3>Object memory overhead.</h3>
<p>Similar to allocators themselves, Ez uses an "object header" to store a 'next' pointer and ref-count. In addition to the per-type header, Ez adds two "global root" pointers for each type. One for "<i>dead</i> objects" and one for "<i>lost</i> objects" (more on that below).</p>
<p class="Note">The headers and roots can be automatically optimized away when unused, but for the sake of simplicity lets imagine these things are always present and we're only dealing with a single-threaded design.</p>
<p><b>Example:</b> The following Ez code will compile-to-C as illustrated.</p>
<div class="vs-dark">{% highlight ez %}{% include Docs/Memory/CatcherHeap/Example_1.ez  %}{% endhighlight %}</div>
<div class="vs-light">{% highlight c %}{% include Docs/Memory/CatcherHeap/Example_1.c %}{% endhighlight %}</div>
<p>An object can be on either the <i>dead</i> or <i>lost</i> list in a free-list style via it's 'next' pointer in the header. Ez uses these lists to "catch dropped objects" and free them in bulk at a user-defined places by using <code class="action">free</code> as a scope. This scope prevents stack use-after-free errors and the delayed-free mechanism and ref-counting prevent dangling-pointer errors.</p>
<p class="Note">Unlike garbage "collection" Ez trades a tiny runtime branch on "drop" (where destruction would normally occur) for the ability to walk through ONLY objects lost rather than "discover" them via expensive Mark-Sweep tracing of roots.</p>
<!-- --- -->
<h3>How <code class="action">free</code> scopes work under-the-hood.</h3>
<p>Defining a <code class="action">free</code> scope will set a global flag (once entered) indicating that all "dropped" objects should be added to the <i>lost</i> list instead of the <i>dead</i> one. At the end of the scope the flag is reset and all "lost" objects are freed in bulk and the entire lost-list itself is shifted to the dead-list, making those objects available to be reclaimed on future allocation of that type.</p>
<p><b>Example:</b> The following Ez code will compile-to-C as illustrated.</p>
<div class="vs-dark">{% highlight ez %}{% include Docs/Memory/CatcherHeap/Example_2.ez  %}{% endhighlight %}</div>
<div class="vs-light">{% highlight c %}{% include Docs/Memory/CatcherHeap/Example_2.c %}{% endhighlight %}</div>
<p>Ez's memory-management doubles as object pooling, making reallocations highly effecient: If there are available objects on the dead-list they are reclaimed before any more are allocated. Not only do we impliment memory-safety though this simple free-list mechanism, but we do so in a way that maximizes performance and provides developers a clear control over both lifetime and destruction cost.</p>
<p class="Note">Freelist style headers also mean Ez's objects work great with bump-allocators and are naturally able to reuse space even if the allocator itself doesn't track it. Using bump-allocators also means the header footprint is roughly equivalent (and often lower) than that of directly using <code class="call">malloc</code> in C, <code class="action">new</code> in C++, or <code class="type">Box</code> in Rust.</p>
<!-- --- -->
<h3>Where to use <code class="action">free</code> scopes?</h3>
<p>Given that all heap instances are kept alive within a <code class="action">free</code> scope, it's important to use them appropriately. Normally the best practice is to place your programs "update logic step" inside a <code class="action">free</code> scope so that interlinking heap mutations are "as easy as a garbage-collector" in terms of required developer bookkeeping. Leave other areas that you prefer "strict ownership" outside of the scope, and ensure that the application loop itself is NOT within the scope or you'll never free any memory at all.</p>
<div class="vs-dark">{% highlight ez %}{% include Docs/Memory/CatcherHeap/Example_3.ez  %}{% endhighlight %}</div>
<!-- --- -->
<h3>Handling the edge-cases.</h3>
<p>While <code class="action">free</code> scopes cover the bulk of heap safety and performance issues, there is still one edge-case we need to deal with: Temporary heap variables. Luckily we can use the same 'next' pointers and free-list style mechanism to do "catch" those as well, we just do it from the stack. Read the next section for an overview of how this same mechanism is used to automatically catch temporary heap locals.</p>