---
title: Manually Managing Memory
layout: Document_Memory
---
<p>As noted in the <a href="/Docs/Memory/Introduction">Overview and Motivation</a> page, Ez uses it's own allocators by default instead of <code><b>ptmalloc</b></code>.</p>
<p>You can explicitly opt-in to using <code>ptmalloc</code> with the <code class="command">--allocator:malloc</code> compiler argumen which will make all fixed and dynamic sized allocations use C's standard <code>malloc</code>/<code>free</code> operations.</p>
<p>Alternatively you can use C's standard lib calls directly yourself:</p>
<ul>
	<li><code class="type">C</code><code class="keyword">.</code><code class="type">Lib</code><code class="keyword">.</code><code class="call">malloc</code><code class="ident">(...)</code></li>
	<li><code class="type">C</code><code class="keyword">.</code><code class="type">Lib</code><code class="keyword">.</code><code class="call">realloc</code><code class="ident">(...)</code></li>
	<li><code class="type">C</code><code class="keyword">.</code><code class="type">Lib</code><code class="keyword">.</code><code class="call">free</code><code class="ident">(...)</code></li>
	<li><code class="type">C</code><code class="keyword">.</code><code class="type">Lib</code><code class="keyword">...</code></li>
</ul>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/Manual/Example_1.ez %}{% endhighlight %}</div>