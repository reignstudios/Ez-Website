---
title: Overview and Motivation
layout: Document_Memory
---
<p>Most people in software development have heard that languages with garbage collectors are slow but easy, while languages using manual memory management are fast but cumbersome or unsafe. For the most part, this is generally true. However, many developers pushing for manual memory manage do not fully realize the cost behind general-purpose allocators (manual or otherwise), nor discuss the benefits of delayed-destruction and arena lifetimes.</p>
<p>Here we will breifly cover the overhead of allocators (C's <code class="call">malloc</code>/<code class="call">free</code>, C++'s <code class="action">new</code>/<code class="action">delete</code>, Rust's <code class="type">Box</code> type, etc) and contrast that against what the a Garbage Collector does along with each approaches pros and cons.</p>
<!-- --- -->
<h3>The overhead of allocators.</h3>
<p>Each time you allocate a new type on "the heap" you're using an Allocator. This is a system responsible for:</p>
<ol>
	<li>Mapping memory from the kernel (using <code class="call">mmap</code> and equavalent calls).</li>
	<li>Returning a pointer to a "chunk" of that memory reserved for the size of your type.</li>
</ol>
<p>People often have an assumption that ONLY the <b><i>exact size</i></b> of the type is used, but this is false (except for "bump allocators", but more on that later). Alignment aside, general-purpose allocators normally use an 8-16 byte "header" of memory for each allocation to keep track of type size and jump-lists internally. And while that is a tiny overhead, it is an important note to remember when comparing designs:</p>
<p>Even in C and Rust your objects have memory overhead.</p>
<figure class="terminal">
	<h4>How Allocators Handle Memory:</h4>
	<p>Allocators use Free-List pointer and size information in a "Header" before every allocation. This data allows them to find empty slots on allocate and coalesce (merge) adjacent unused chunks on free (preventing fragmentation).</p>
	<p>Here's a visual example of memory is layout when you allocate something in C/C++/Rust:</p>
	<br>
	<div class="heap">
		<pre class="draw">─ ─ ──┐┌──────┐<code class="val">┏━━━━━━━━━━━━━━┓</code><code class="type">╔══════════════════════════════╗</code>┏━━━━━━━━━━━━━━┓┌──────┐┌── ─ ─</pre>
		<pre class="draw">     <││>    <│<code class="val">┃>   HEADER   <┃</code><code class="type">║>         Your Type          <║</code>┃>            <┃│>    <││>     </pre>
		<pre class="draw">─ ─ ──┘└──────┘<code class="val">┗━━━━━━━━━━━━━━┛</code><code class="type">╚══════════════════════════════╝</code>┗━━━━━━━━━━━━━━┛└──────┘└── ─ ─</pre>
		<pre class="note">               ▲               │                                                              </pre>
		<pre class="note">               ┃               └── Allocator returns pointer to after header.                 </pre>
		<pre class="note">               ┃                                                                              </pre>
		<pre class="note">               ┗━━━━━━━━━━━ Allocator adds 8-16 byte header to each allocation.               </pre>
	</div>
</figure>
<p>These allocators are "general purpose" and have to deal with threading, fragmentation and the arbitrarily sized allocations. They can't make assumptions about any specific Type's size. Even though newer languages like Rust know the size, the Allocator itself still needs to perform some form of locking, bin-size matching and coalescing on free.</p>
<p>Given that the (likely) majority of a programs allocations are fixed-sized types known at compile-time living on a single thread, this is technically needless overhead for the sake of convenience.</p>
<p>Luckily with deeper language intergration Ez is able to use headers for both allocator bookeeping and memory-safety. Ez has smaller headers, avoids allocator locking entirely and only coalesces dynamic memory regions.</p>
<p class="Note">You can still use <code><b>ptmalloc</b></code> with the <code class="command">--allocator:malloc</code> compiler argument.</p>
<!-- --- -->
<h3>Manual management still cost time.</h3>
<p>Just because you have to manually manage memory in some languages doesn't mean those actions are free.</p>
<p>If the "rule of thumb" is that "every <code class="action">new</code> must have a <code class="action">delete</code>" then even with RAII in C++ you're still "unrolling" a potentially deeply nested chain of memory spawled across the heap any time an object is lost or explicitly freed. In langauges like C++ and Rust, where these operations are implicitly called upon exit of an instance's definition scope, the unroll can be a non-trivial cost (on memory-management scales) scattered throughout the program's execution stack.</p>
<p>By contrast, a "garbage collected" langauge usually has a different performance profile here. Instead of frees sprinkled into the execution, objects are simply forgetten about until a sporadic batch of larger destruction costs (eg, the "collection phase") is invoked at unpredictable moments.</p>
<p>Ignoring the other costs of garbage-collection for now (that's covered in more detail below), the "unconventional truth" here is that a garbage-collector can actually out-perform on throughput.. just at the very steep cost of unpredictable frametime hitches. For some software domains, those hitchest are deal-breakers, and Ez certainly isn't making a case that a garbage-collector is "just as fast" as manually managing meory. Just that it's important to understand the associative costs are not ONLY about the cumbersome bookkeeping required by developers.. but also about a shift in destructor cost.</p>
<!-- --- -->
<h3>The larger cost of garbage-collection.</h3>
<p>Garbage collectors may void needing destruction costs sprinkled thorughout a programs execution, but it comes a heavy cost. That cost is not just the unpredicatble nature of a GC's collection phase, but more importantly, about the "stop-the-world" flaw of a "collection" design itself.</p>
<p>Due to how "collecting" works to separate the weak from the dead, it fundamentally means the stack itself (and CPU registers!) need to be traced as "root pointers" into the heap. This not only means you need to walk the stack, but also that every thread needs to be stopped to do so.. and while there are many fancy implimentations of incremental collectors which spread such hits across the frame-time, the fact is the "collection" design itself fundamentally depends on this feature due to it's "trace from roots" nature.</p>
<!-- --- -->
<h2>Is there a better way?</h2>
<p>What if there was a way to get the "best of both worlds" somewhere between fully manual memory-management and fully automatic garbage-collection? A way where destruction could be "automated" within specific regions of the codebase so that no manual bookkeeping is not needed (such as program scripts where mental burden on developers is a key concern) as well as a way to maximize throughput of hot-loops with a deterministic bulk destruction.</p>
<p>Ez calls it a <a href="/Docs/Memory/CatcherHeap">Garbage "Catcher"</a>: A simple, effecient, deterministic alternative to Garbage "Collection".</p>
<p class="Note">The same design also minimizes the cost of the allocators by acting as a general-purpose object pool.</p>
<p>Before we get into how garbage "catching" works it's important to understand Ez's more general owernship design which applies to code both inside and outside of "caught" regions.</p>