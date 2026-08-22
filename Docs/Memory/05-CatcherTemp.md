---
title: Temporary "Catcher" Design
layout: Document_Memory
---
<p>Using the same core mechanism outlined in the <a href="/Docs/Memory/CatcherHeap">Garbage "Catcher" Design</a> Ez uses the same "next pointer" object-header to deal with temporary heap instances bound to the execution stack.</p>
<p>As we learned in <a href="/Docs/Memory/OwnershipTransfer">Ownership Transfer</a> variables defined with <code class="keyword">var</code> have a lifetime bound to their definition scope, while variables defined with <code class="keyword">out</code> MUST be explicitly passed out by the developer before the scope ends. Giving us a clear distinction bewteen "auto cleaned-up temporaries" (with small bookkeeping overhead) and explicitly handled owned varaibles (with ZERO overhead).</p>
<p class="Note">This makes detecting which functions actually generate temporary garabge very easy:<br># Simply look for any local <code class="keyword">var</code> which is assigned to an <code class="keyword">out</code> and it's generating temporary heap objects.</p>
<!-- --- -->
<h3>How temporary heap variables are caught.</h3>
<p>Given that an object can only ever be on one list at a time (<i>dead</i> or <i>lost</i>), we simply need to provide another "root" variable associated with the relavent stack-frame (called <i>temp</i>). To do this, we inject a "hidden root" into functions as nessisary (those detected to generate temporary heap items) and cleanup everything on that list at the end of the function. This uses the existing memory-catching mechanism as the normal garbage-catcher but for temporary locals in a way that works for unpredicatable conditions and loops.</p>
<p><b>Example:</b> The following Ez code will compile-to-C as illustrated.</p>
<div class="vs-dark">{% highlight ez %}{% include Docs/Memory/CatcherTemp/Example_1.ez  %}{% endhighlight %}</div>
<div class="vs-light">{% highlight c %}{% include Docs/Memory/CatcherTemp/Example_1.c %}{% endhighlight %}</div>