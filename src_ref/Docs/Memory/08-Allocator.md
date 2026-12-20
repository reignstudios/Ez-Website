---
title: Faster Allocation Design
layout: Document_Memory
---
<h2>Fixed-Size Allocator</h2>
<p>The fixed-size allocator is used for all <code class="keyword">object</code> and <code class="keyword">entity</code> types. It's a simple bump-allocator design which depends on Ez's built-in free-list header (used for safety and automatic cleanup) to "refill" dead slots. Meaning, all heap-type instance in Ez not only safe, but are also naturally "pooled" within a light non-locking bump-allocator using less overhead than <code>ptalloc</code> usually takes adds.</p>
<p>Benefits of Ez's fixed-sized allocator over <code>ptalloc</code>:</p>
<ul>
	<li><b>No Headers</b>: It does not need dedicated allocator header blocks per-instance. It reuses Ez's built-in type header.</li>
	<li><b>No Locking</b>: It's thread-local and relies on Ez's high-level semantic-analysis for thread safety rather than internal locks.</li>
	<li><b>No Merging</b>: It never attempts to coalesce (merge) memory regions as every type inside it is fixed-size.</li>
	<li><b>Lightweight</b>: It does almost zero bookkeeping. Just stacks memory pages and bumps a cursor forward.</li>
</ul>
<figure class="terminal">
	<h4>Heap slots on <code class="command"><code class="type">Type</code><code class="ident">(...)</code></code>:</h4>
	<p>When an object is created it first looks for an existing one on the Type's free-list and returns that. If non exist, it bumps the allocator cursor forward by the type's exact size (no headers) and returns a pointer to that new slot.</p>
	<div class="heap">
		<pre class="draw">─ ─ ──┐┌──────┐┏━━━━━━━━━━━━━━┓<code class="type">╔══════════════════════════════╗</code>┏━━━━━━━━━━━━━━┓┌──────┐┌── ─ ─</pre>
		<pre class="draw">      ││>     │┃> -- XXXX --- ┃<code class="type">║>         Your Type           ║</code>┃> -- XXXX --- ┃│>     ││>     </pre>
		<pre class="draw">─ ─ ──┘└──────┘┗━━━━━━━━━━━━━━┛<code class="type">╚══════════════════════════════╝</code>┗━━━━━━━━━━━━━━┛└──────┘└── ─ ─</pre>
		<pre class="note">               └── Dead Here   ▲                               └── Dead Here                  </pre>
		<pre class="note">                               ┗━━ YourType pointer is here.                                  </pre>
	</div>
	<br>
	<h4>Heap slots on <code class="command"><code class="action">free</code> <code class="ident">...</code></code>:</h4>
	<p>When you free an object it simply tags that as the next item on the Type's free-list. Nothing is actually done to the existing memory slot, so cost is very cheap. Often the free-list chain itself only shifts head/tail references around from the lost/temp-list garbage "catching" process.</p>
	<div class="heap">
		<pre class="draw">─ ─ ──┐┌──────┐┏━━━━━━━━━━━━━━┓<code class="action">╔══════════════════════════════╗</code>┏━━━━━━━━━━━━━━┓┌──────┐┌── ─ ─</pre>
		<pre class="draw">      ││>     │┃> -- XXXX --- ┃<code class="action">║> ------- XXXX XXXX --------- ║</code>┃> -- XXXX --- ┃│>     ││>     </pre>
		<pre class="draw">─ ─ ──┘└──────┘┗━━━━━━━━━━━━━━┛<code class="action">╚══════════════════════════════╝</code>┗━━━━━━━━━━━━━━┛└──────┘└── ─ ─</pre>
		<pre class="note">                               ▲                                                              </pre>
		<pre class="note">                               ┗━━ YourType still here just LOST or DEAD now.                 </pre>
	</div>
</figure>
<br>
<h2>Flexible-Size Allocator</h2>
<p>The flexible-size allocator is used for all types with non-fixed sizes such as <code class="type">Text</code>, <code class="type">List</code>, <code class="type">Table</code>, etc. Unlike the fixed-size allocator, the flexible-sized one DOES coalesce (merge) memory upon destruction to reclaim gaps and prevent fragmentation leaks. However, it still has the advantage of repurposing Ez's flexible-type internal standards for bookkeeping. Eg, since all flexible-types need some form of <code class="ident">capacity</code> member for tracking reallocation thresholds the flexible-size allocator can reuse those for coalescing memory. Meaning the overhead for flexible-sized types is nearly identical to fixed-size ones, even if the booking mechanisms used differ.</p>
<p>Benefits of Ez's fixed-sized allocator over <code>ptalloc</code>:</p>
<ul>
	<li><b>No Headers</b>: It does not need dedicated allocator header blocks per-instance. It reuses Ez's built-in type details.</li>
	<li><b>No Locking</b>: It's thread-local and relies on Ez's high-level semantic-analysis for thread safety rather than internal locks.</li>
</ul>
<figure class="terminal">
	<h4>Heap slots on <code class="command"><code class="type">Text</code><code class="ident">(<code class="text">"..."</code>)</code></code>:</h4>
	<p>When an flexible object is created it finds the next available size large enough to contain it. The allocator does some internal size-list binning for optimization.</p>
	<div class="heap">
		<pre class="draw">─ ─ ──┐┌──────┐┏━━━━━━━━━━━━━━┓<code class="text">╔══════════════════════════════╗</code>┏━━━━━━━━━━━━━━┓┌──────┐┌── ─ ─</pre>
		<pre class="draw">     <││>    <│┃> -- XXXX -- <┃<code class="text">║>         Text Type          <║</code>┃> -- XXXX -- <┃│>    <││>     </pre>
		<pre class="draw">─ ─ ──┘└──────┘┗━━━━━━━━━━━━━━┛<code class="text">╚══════════════════════════════╝</code>┗━━━━━━━━━━━━━━┛└──────┘└── ─ ─</pre>
		<pre class="note">               └── Dead Here   ▲                               └── Dead Here                  </pre>
		<pre class="note">                               ┗━━ Text data pointer is here.                                 </pre>
	</div>
	<br>
	<h4>Heap slots on <code class="command"><code class="action">free</code> <code class="ident">...</code></code>:</h4>
	<p>When you free a flexible object it coalesces memory with adjacent dead slots to avoid fragmentation leaks. This also mean that, unliked fixed-size types, there is no "dead-list" for flexible-sized types, only lost/temp-lists used for the garbage "catching" process.</p>
	<div class="heap">
		<pre class="draw">─ ─ ──┐┌──────┐<code class="action">╔══════════════════════════════════════════════════════════════╗</code>┌──────┐┌── ─ ─</pre>
		<pre class="draw">     <││>    <│<code class="action">║> ----------------------- XXXX XXXX ------------------------ <║</code>│>    <││>     </pre>
		<pre class="draw">─ ─ ──┘└──────┘<code class="action">╚══════════════════════════════════════════════════════════════╝</code>└──────┘└── ─ ─</pre>
		<pre class="note">               ▲                                                              ▲               </pre>
		<pre class="note">               └─── Dead Chunks BEFORE and AFTER merged into combine chunk. ──┘               </pre>
	</div>
</figure>
<p class="Note">Linked-List types (such as <code class="type">Chain</code>, <code class="type">Tree</code>, etc) are NOT allocated on the Flexible-Size Allocator as each node in those data-structures is a fixed-size type.</p>
<!--
# Drawing symbols:
╭─────╮ ╭─╮ ╶╮ ╭╴ ╾╮ ╭╼
│ XXX │ │ │  ├─┤   ├─┤ 
╰─────╯ ╰─╯ ╶╯ ╰╴ ╾╯ ╰╼
┌─────┐ ┌─┐ ╶─┬─┬─┬─╴ ┌╌╌╌╌╌┐ ┌┄┄┄┄┄┐ ┌┈┈┈┈┈┐
│ XXX │ │ │ ╷ ├─┤ ╵╷  ╎ XXX ╎ ┆ XXX ┆ ┊ XXX ┊
└─────┘ └─┘ └─┴─┴──┴╴ └╌╌╌╌╌┘ └┄┄┄┄┄┘ └┈┈┈┈┈┘
┏━━━━━┓ ┏━┓ ╺━┳━┳━┳━╸ ┏╍╍╍╍╍┓ ┏┅┅┅┅┅┓ ┏┉┉┉┉┉┓
┃ XXX ┃ ┃ ┃ ╻ ┣━┫ ╹╻  ╏ XXX ╏ ┇ XXX ┇ ┋ XXX ┋
┗━━━━━┛ ┗━┛ ┗━┻━┻━━┻╸ ┗╍╍╍╍╍┛ ┗┅┅┅┅┅┛ ┗┉┉┉┉┉┛
╔═════╗ ╔═╗ ╶═╦═╦═╗
║ XXX ║ ║ ║ ╷ ╠═╣ ╵
╚═════╝ ╚═╝ ╚═╩═╩═╴
╓─────╖ ╓─╖ ╶─╥─╥─╖
║ XXX ║ ║ ║ ╷ ╟─╢ ╵
╙─────╜ ╙─╜ ╙─╨─╨─╴
╒═════╕ ╒═╕ ╶═╤═╤═╕ ╭╼
│ XXX │ │ │   ╞═╡ ╘═╪╴
╘═════╛ ╘═╛ ╘═╧═╧═╾─╯
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
╌╎┄┆┅┇┈┊┉┋╍╏
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
╷ ─┮━┯━┱─ ─┰─ ━┿━ ─╁─ ┟─┧ ─╆━╅─ ─╁─╁─ ─┾━╈━╋━┽─
│  │ │ ┃   ┃   │  ─╂─ ┠─┨ ─┨ ┠─  ┃ ┃   │ ┃ ┃ │ 
╵ ─┶━┷━┹─ ─┸─ ━┿━ ─╀─ ┞─┦ ─╄━╃─ ─╀─╀─ ─┾━╇━╋━┽─
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
╷ ╿  ╷    ╿  ╷
│ ╰╮ ╰─╮╭─╯ ╭╯
╵  ╰╼  ╽╵  ╾╯ 
╷ ╿  ╷    ╿  ╷
│ └┐ └─┐┌─┘ ┌┘
╵  └╼  ╽╵  ╾┘ 
╷  ╿   ╷ 
│ ─┼─ ─┼─
╵  ╽   ╵ 
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
◄►▲▼
⇐⇒
◻◼
╷  ╱╲  ╳╲ ╱╱ ╲╲╲╱╱╱ ╲╲╲╳╳╱╱╱ ╲╲╲╳╳╳╱╱╱ ╲╲╲╳╱╲╳╱╱╱
│ ╱  ╲╱ ╲╳╱   ╲╳╳╱   ╲╳╱╲╳╱   ╲╳╳╳╳╳╱   ╲╳╱  ╲╳╱ 
│ ╲  ╱╲ ╱╳╲   ╱╳╳╲   ╱╳╲╱╳╲   ╱╳╳╳╳╳╲   ╱╳╲  ╱╳╲ 
╵  ╲╱  ╳╱ ╲╲ ╱╱╱╲╲╲ ╱╱╱╳╳╲╲╲ ╱╱╱╳╳╳╲╲╲ ╱╱╱╳╲╱╳╲╲╲
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
   ┌─────────────┐
   │  Some Tab ◄─│───────────────╮
╭──┴─────────────┴────────────╮  ├─ Can do something.
│                             │  ├─ Is really cool too.
│    Some folder content is   │  ├─ Was made for description.
│    available to be put in   │  ╰─ And even does nothing!
│    this section here.       │
│                             │
╰─────────────────────────────╯
-->