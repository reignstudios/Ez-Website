---
title: Home
layout: Home
---
<section id="Intro">
	<div class="Content">
		<div id="Blurb">
			<h1><span>Ez</span> Language</h1>
			<p><b>#</b> A <b>fast</b> and <b>simple</b> language for<br><b>#</b> everyone and every domain.</p>
		</div>
		<div id="Download">
			<a id="GetStarted" href="/Docs/Start/Installation">GET STARTED</a>
			<a id="LatestVersion" href="/Download">Download v0.1.0</a>
		</div>
	</div>
</section>
<section id="WhyEz">
	<div class="Content">
		<!--<h2>Why choose Ez programming language?</h2>-->
		<!--<h2>Why should you <span><code class="keyword">use</code> <code class="type">Ez</code><code class="ident">.</code><code class="type">Programming</code><code class="ident">.</code><code class="type">Language</code></span> to write software?</h2>-->
		<h2>Why <span><code class="keyword">use</code> <code class="type">Ez</code><code class="keyword">.</code><code class="type">Programming</code><code class="keyword">.</code><code class="type">Language</code></span> to <span><code class="call">write</code><code class="ident">(</code><code class="text">"Software"</code><code class="ident">)</code></span> ?</h2>
		<div class="Cards">
			<div>
				<h3>Fast as C/C++</h3>
				<p>Lightning fast and memory-efficient. Compiles to native binary with no runtime or tracing garbage-collector.</p>
				<p>Ez has first-class support for <span class="hint" title="Ez has a built-in 'System of Arrays' types and iteration syntax.">data-oriented designs</span> and compact memory layout.</p>
				<ul>
					<li><a href="/Examples/Benchmarks">Language Benchmarks</a></li>
					<li><a href="/Docs/CompoundTypes">Compound Structures</a></li>
					<li><a href="/Docs/ECS">Built-in ECS and SoA</a></li>
				</ul>
			</div>
			<div>
				<h3>Safe by Default</h3>
				<p>Common errors such as use-after-free are not possible by default in normal safe code.</p>
				<p>Ez has unique <span class="hint" title="Automatically frees lost objects within user-defined scopes.">semi-automatic</span> memory-management plus <span class="hint" title="Hierarchical memory 'arenas' with compiler-time reference safety of raw pointers.">safe regions</span>, unsafe pointers and much more.</p>
				<ul>
					<li><a href="/Docs/Memory/Introduction">Memory Management</a></li>
					<li><a href="/Docs/Memory/OwnershipDesign">Ownership Overview</a></li>
					<li><a href="/Docs/Memory/OwnershipTransfer">Ownership Transfer</a></li>
				</ul>
			</div>
			<div>
				<h3>Easy as Script</h3>
				<p>Both low and high level software are easy to write.</p>
				<p>Ez makes building systems software safe and strict, while select sections of a program can use effecient automated memory-management.</p>
				<ul>
					<li><a href="/Docs/Memory/CatcherHeap">Garbage "Catcher"</a></li>
					<li><a href="/Docs/Memory/CatcherTemp">Temporary "Catcher"</a></li>
					<li><a href="/Docs/Memory/Regions">Safe Memory Regions</a></li>
				</ul>
			</div>
		</div>
	</div>
</section>
<section id="Examples">
	<div class="Content">
		<div class="Example Closed Blue">
			<h2>Made for App Developers</h2>
			<div class="CodeView">
				<div class="vs-dark">{% highlight ez %}{% include Home/Example_AppDev.ez %}{% endhighlight %}</div>
				<div class="CodeHint" onclick="toggle(this)">View Example Code</div>
			</div>
		</div>
		<div class="Example Closed Teal">
			<h2>Made for Game Developers</h2>
			<div class="CodeView">
				<div class="vs-dark">{% highlight ez %}{% include Home/Example_GameDev.ez %}{% endhighlight %}</div>
				<div class="CodeHint" onclick="toggle(this)">View Example Code</div>
			</div>
		</div>
		<div class="Example Closed Green">
			<h2>Made for Core Developers</h2>
			<div class="CodeView">
				<div class="vs-dark">{% highlight ez %}{% include Home/Example_CoreDev.ez %}{% endhighlight %}</div>
				<div class="CodeHint" onclick="toggle(this)">View Example Code</div>
			</div>
		</div>
		<div class="Example Closed Yellow">
			<h2>Made for Web Developers</h2>
			<div class="CodeView">
				<div class="vs-dark">{% highlight ez %}{% include Home/Example_WebDev.ez %}{% endhighlight %}</div>
				<div class="CodeHint" onclick="toggle(this)">View Example Code</div>
			</div>
		</div>
		<div class="Example Closed Purple">
			<h2>Made for IoT Developers</h2>
			<div class="CodeView">
				<div class="vs-dark">{% highlight ez %}{% include Home/Example_IoTDev.ez %}{% endhighlight %}</div>
				<div class="CodeHint" onclick="toggle(this)">View Example Code</div>
			</div>
		</div>
	</div>
</section>
<script>
	function toggle(element) { element.parentNode.parentNode.classList.toggle("Closed"); }
</script>