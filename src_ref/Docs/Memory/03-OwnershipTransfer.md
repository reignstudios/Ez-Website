---
title: Ownership Transfer
layout: Document_Memory
---
<p>Objects in Ez are single-owner (by default) for a reason: Ownership transfer has zero runtime overhead, just like C. Given single-owner is by far the most common graph-pattern used on heap types, this design means the "common thing" is simple, clear, safe, and "as fast as C/C++" in most cases.</p>
<p>First, lets define a few types which will be the baseline structure for all other examples on this page:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipTransfer/Example_1.ez %}{% endhighlight %}</div>
<!-- --- -->
<h3>Transfering Owned Heap References</h3>
<p>Ez provides a few commands for transfering ownership of owned objects around.</p>
<ul>
	<li>
		<div>The <a href="/Docs/Actions/copy"><code class="regx">copy</code></a> command is used to duplicate (deep-copy) an object.</div>
		<div class="Comment">It can be used with both owned and unowned references.</div>
	</li>
	<li>
		<div>The <a href="/Docs/Actions/take"><code class="regx">take</code></a> command is used to transfer one owned member to another.</div>
		<div class="Comment">It can ONLY be used on optional owned references.</div>
	</li>
	<li>
		<div>The <a href="/Docs/Actions/swap"><code class="regx">swap</code></a> command is used to swap two owned refernece.</div>
		<div class="Comment">It works on both optional and non-optional owned references.</div>
	</li>
	<li>
		<div>The <a href="/Docs/Actions/free"><code class="regx">free</code></a> command is used to explicitly free an owned reference.</div>
		<div class="Comment">It can ONLY be used on owned references.</div>
		<div class="Comment">It can be used on any owned stack variables or optional heap members.</div>
	</li>
</ul>
<p>Examples:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipTransfer/Example_2.ez %}{% endhighlight %}</div>
<!-- --- -->
<h3>Understanding <code class="keyword">var</code> and <code class="keyword">out</code> definitions.</h3>
<p>Variables defined with the <code class="keyword">var</code> keyword are <b><i>bound to their definition scope</i></b>! This is a critical rule to understand:</p>
<ul>
	<li>A <code class="keyword">var</code> within a <code class="keyword">object</code> dies with that object.</li>
	<li>A <code class="keyword">var</code> within a <code class="keyword">func</code> dies with that function.</li>
</ul>
<p>Developers must <i>explicitly</i> handle ownership using the <code class="keyword">out</code> keyword to define "owned" variables which are intended to escape thier scope. These "owned" variables MUST be explicitly transferred to another owner, returned from the function, or freed.</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipTransfer/Example_3.ez %}{% endhighlight %}</div>
<!-- --- -->
<h3>Transfering ownership through <code class="keyword">in</code> and <code class="keyword">out</code> parameters.</h3>
<p>In addition to using <code class="keyword">out</code> as a way to define owned locals, you can use the <code class="keyword">in</code> and <code class="keyword">out</code> keywords on parameters to explicitly transfer owernship into and out of functions.</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipTransfer/Example_4.ez %}{% endhighlight %}</div>
<!-- --- -->
<h3>Transfering ownership via <code class="keyword">tuple</code> types.</h3>
<p>There are times when passing around ownership of many parameters can be teadious and bug prone if the intent is to transfer them as a "cohesive package" through many calls. Ez provides a special type to handle these situations:</p>
<p>The <code class="keyword">tuple</code> type!</p>
<p>A <code class="keyword">tuple</code> is the ONLY type which can define variables using the <code class="keyword">out</code> keyword, as it is the only type which is fundamentally transient by design. That is, it can NOT be stored within another <code class="keyword">struct</code>, <code class="keyword">piece</code>, <code class="keyword">object</code> or <code class="keyword">entity</code> type but is instead bound to the stack and it's strict ownership rules.</p>
<p class="Note">A <code class="keyword">tuple</code> is a zero-overhead pass-by-value type with specific <code class="keyword">out</code> rules to enforce that developers handle ownership transfer of all of it's members explicitly (eg, no runtime overhead).</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Memory/OwnershipTransfer/Example_5.ez %}{% endhighlight %}</div>