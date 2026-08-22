---
title: Documentation
layout: default
---
<h1>Documentation</h1>
<p>Getting started with Ez is simple, and understanding how it's memory-management model works is critical to writing programs.</p>
<p>Here is a walkthrough of installing and using the compiler, and an overview of how to work with variables and ownership. While working with memory in Ez is simple and safe, the language works around a few unique features not common in other languages. So we recommend reading the 'Memory Management' section even if low-level allocators are not your interest.</p>
<div class="Colums">
	<div>
		<h2>Getting Started</h2>
		{% assign docs_start_path = page.dir | append: "Start/" %}
		{% assign docs_start_pages = site.pages | where_exp: "item","item.path contains docs_start_path" | sort: "name" %}
		<ol>
			{% for page in docs_start_pages %}<li><a href="{{ page.url }}">{{ page.title }}</a></li>{% endfor %}
		</ol>
		<!--<ol>
			<li><a href="/Docs/Start/01-Installation">Download and install Ez.</a></li>
			<li><a href="/Docs/Start/02-FirstProgram">Writing your first program.</a></li>
			<li><a href="/Docs/Start/03-FilesAndModules">Using Files and Modules.</a></li>
			<li><a href="/Docs/Start/04-FilesAsTypes">Using Files as Types.</a></li>
			<li><a href="/Docs/Start/05-DefinitionAccess">Understanding definition access.</a></li>
		</ol>-->
	</div>
	<div>
		<h2>Memory Management</h2>
		{% assign docs_memory_path = page.dir | append: "Memory/" %}
		{% assign docs_memory_pages = site.pages | where_exp: "item","item.path contains docs_memory_path" | sort: "name" %}
		<ol>
			{% for page in docs_memory_pages %}<li><a href="{{ page.url }}">{{ page.title }}</a></li>{% endfor %}
		</ol>
	</div>
	<div>
		<h2>Supported Patterns</h2>
		<ul>
			<li><a href="/Docs/Misc/OOP">Object-Oriented Programming.</a></li>
			<li><a href="/Docs/Misc/DOD">Data-Oriented Programming.</a></li>
			<li><a href="/Docs/Misc/ECS">Entity Component System.</a></li>
			<li><a href="/Docs/Misc/CompountTypes">Using Compound Structures.</a></li>
			<li><a href="/Docs/Misc/Prefabs">Using Prefab Structures.</a></li>
		</ul>
	</div>
</div>
<hr>
<p>Ez has a simple set of definition keywords and a familiar set of control keywords. These are used to declare types, variables, and functions with various allocation patterns, ownership requirements and compositional restrictions. These definitions provide the base for it's memory safety, ownership transfer rules, and lifetime management.</p>
<div class="Colums">
	<div>
		<h3>Structural Types</h3>
		<ul>
			<li><a href="/Docs/Keyword/module"><code class="keyword">module</code> keyword</a></li>
			<li><a href="/Docs/Keyword/struct"><code class="keyword">struct</code> keyword</a></li>
			<li><a href="/Docs/Keyword/object"><code class="keyword">object</code> keyword</a></li>
			<li><a href="/Docs/Keyword/entity"><code class="keyword">entity</code> keyword</a></li>
			<li><a href="/Docs/Keyword/aspect"><code class="keyword">aspect</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>Special Types</h3>
		<ul>
			<li><a href="/Docs/Keyword/enum"><code class="keyword">enum</code> keyword</a></li>
			<li><a href="/Docs/Keyword/union"><code class="keyword">union</code> keyword</a></li>
			<li><a href="/Docs/Keyword/piece"><code class="keyword">piece</code> keyword</a></li>
			<li><a href="/Docs/Keyword/tuple"><code class="keyword">tuple</code> keyword</a></li>
			<li><a href="/Docs/Keyword/trait"><code class="keyword">trait</code> keyword</a></li>
			<li><a href="/Docs/Keyword/region"><code class="keyword">region</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>State Defines</h3>
		<ul>
			<li><a href="/Docs/Keyword/use"><code class="keyword">use</code> keyword</a></li>
			<li><a href="/Docs/Keyword/def"><code class="keyword">def</code> keyword</a></li>
			<li><a href="/Docs/Keyword/var"><code class="keyword">var</code> keyword</a></li>
			<li><a href="/Docs/Keyword/out"><code class="keyword">out</code> keyword</a></li>
			<li><a href="/Docs/Keyword/in"><code class="keyword">in</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>Functions</h3>
		<ul>
			<li><a href="/Docs/Keyword/func"><code class="keyword">func</code> keyword</a></li>
			<li><a href="/Docs/Keyword/proc"><code class="keyword">proc</code> keyword</a></li>
			<li><a href="/Docs/Keyword/init"><code class="keyword">init</code> keyword</a></li>
			<li><a href="/Docs/Keyword/fini"><code class="keyword">fini</code> keyword</a></li>
			<li><a href="/Docs/Keyword/iter"><code class="keyword">iter</code> keyword</a></li>
		</ul>
	</div>
</div>
<div class="Colums color-vs-acts">
	<div>
		<h3>Branch Controls</h3>
		<ul>
			<li><a href="/Docs/Actions/if"><code class="action">if</code> keyword</a></li>
			<li><a href="/Docs/Actions/or"><code class="action">or</code> keyword</a></li>
			<li><a href="/Docs/Actions/and"><code class="action">and</code> keyword</a></li>
			<li><a href="/Docs/Actions/else"><code class="action">else</code> keyword</a></li>
			<li><a href="/Docs/Actions/match"><code class="action">match</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>Control Flow</h3>
		<ul>
			<li><a href="/Docs/Actions/for"><code class="action">for</code> keyword</a></li>
			<li><a href="/Docs/Actions/all"><code class="action">all</code> keyword</a></li>
			<li><a href="/Docs/Actions/break"><code class="action">break</code> keyword</a></li>
			<li><a href="/Docs/Actions/continue"><code class="action">continue</code> keyword</a></li>
			<li><a href="/Docs/Actions/return"><code class="action">return</code> keyword</a></li>
			<li><a href="/Docs/Actions/yield"><code class="action">yield</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>Error Handling</h3>
		<ul>
			<li><a href="/Docs/Actions/try"><code class="action">try</code> keyword</a></li>
			<li><a href="/Docs/Actions/catch"><code class="action">catch</code> keyword</a></li>
			<li><a href="/Docs/Actions/error"><code class="action">error</code> keyword</a></li>
			<li><a href="/Docs/Actions/fatal"><code class="action">fatal</code> keyword</a></li>
			<li><a href="/Docs/Actions/assert"><code class="action">assert</code> keyword</a></li>
		</ul>
	</div>
	<div>
		<h3>Owner Controls</h3>
		<ul>
			<li><a href="/Docs/Actions/take"><code class="action">take</code> keyword</a></li>
			<li><a href="/Docs/Actions/copy"><code class="action">copy</code> keyword</a></li>
			<li><a href="/Docs/Actions/swap"><code class="action">swap</code> keyword</a></li>
			<li><a href="/Docs/Actions/free"><code class="action">free</code> keyword</a></li>
		</ul>
	</div>
</div>