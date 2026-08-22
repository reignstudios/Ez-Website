---
title: Writing your first program.
layout: Document_Start
---
<h3>Start by saying "Hello".</h3>
<p>After you've successfully <a href="/Docs/Start/Installation">installed the compiler</a>, it's time to write your first Ez program to test things out.</p>
<p>It's obligatory in the software development world to start with a "Hello World" program. Here it is in Ez:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Start/FirstProgram/Hello.ez  %}{% endhighlight %}</div>
<p class="Note">The <code class="type">Ez</code> module is imported by default, meaning all of it's child modules are accessable.<br><b># </b>That is why the <code class="type">IO</code> module can be used directly without needing to write <code class="keyword">use </code><code class="type">Ez</code><code class="keyword">.</code><code class="type">IO</code> beforehand.</p>
<p>Save that text as a file named <code class="command">Hello.ez</code> inside your project directory. Eg:</p>
<figure class="terminal">
	<!--<h4>MyProject Directory:</h4>-->
	<pre class="path">MyProject/       </pre>
	<pre class="path">└── Hello.ez</pre>
</figure>
<p>Then open a terminal and follow these instructions:</p>
<p class="Note">The <code class="call">-run</code> argument tells Ez to execute the program after it's built.</p>
<figure class="terminal">
	<h4>1. Change to <code class="command">MyProject</code> directory:</h4>
	<div class="cmd">
		<pre class="cmnd">cd MyProject<span class="carrot">|</span></pre>
	</div>
	<br>
	<h4>2. Compile and run the Ez program:</h4>
	<div class="cmd">
		<pre class="cold">cd MyProject</pre>
		<pre class="cmnd">ez Hello -run<span class="carrot">|</span></pre>
	</div>
	<br>
	<h4>3. You should then see the following result:</h4>
	<div class="cmd">
		<pre class="cold">cd MyProject</pre>
		<pre class="cold">ez Hello -run</pre>
		<pre class="line">Hello, World!</pre>
		<pre class="cmnd"><span class="carrot">|</span></pre>
	</div>
</figure>
<p><b>Congrats!</b> If you see the <code class="command">Hello, World!</code> message you're now officially an <b>Ez Programmer</b>. Which, in our opinion is pretty high praise, even if it's only by technicality. So give yourself a pat on the back and get ready to write more programs!</p>
<!-- --- -->
<h3>A bit more advanced.</h3>
<p>After you confirm things are working, it's time to get a bit more advanced than a simple message. Lets build off the original program and add a few more common things suchs as types, variables, and function calls</p>
<p>First, add a new <code class="command">Greet.ez</code> file to the <code class="command">MyProject</code> folder which contains:</p>
<div class="vs-dark">{% highlight ez %}{% include /Docs/Start/FirstProgram/Greet.ez  %}{% endhighlight %}</div>
<figure class="terminal">
	<h4>1. Compile and run with <code>French</code> selected:</h4>
	<div class="cmd">
		<pre class="cmnd">ez Greet -run lang=French<span class="carrot">|</span></pre>
	</div>
	<br>
	<h4>2. You'll then see this output and a prompt for input:</h4>
	<div class="cmd">
		<pre class="cold">ez Greet -run lang=French</pre>
		<pre class="line">Hi, what's your name?</pre>
		<pre class="note"><span class="carrot">|</span></pre>
	</div>
	<br>
	<h4>3. After entering your name the program will comlpete:</h4>
	<div class="cmd">
		<pre class="cold">ez Greet -run lang=French</pre>
		<pre class="line">Hi, what's your name?</pre>
		<pre class="read">John Smith</pre>
		<pre class="line">Bonjour, John Smith!</pre>
		<pre class="line">Que dirais-tu d'un bagel?</pre>
		<pre class="cmnd"><span class="carrot">|</span></pre>
	</div>
</figure>
<!-- --- -->
<h3>Strick naming for consistently clear APIs.</h3>
<p>You may have noticed that all <code class="type">Types</code> and <code class="type">Modules</code> start with upper-case and all <code class="keyword">var</code> and <code class="keyword">func</code> definitions start with lower-case. This is a strict rule in Ez and it helps the both developers and the compiler determin semantic situations with clarity. Internally Ez is able to optimize lookup and resolve generic situations due to this rule, and for developers it enforces a consistent API syntax.</p>
<p>This not only helps with readiblity, but also provides key semantic information "at a glance" without the need for any LSP (Language Server Provider) highlighting. Generally speaking an <code class="command"><code class="type">UpperName</code><code class="keyword">.</code>thing</code> chain is considered a "zero-overhead lookup" while a <code class="command">lowerName.thing</code> chain is doing pointer arithmatic. Meaning Ez provides the same level of semantic feedback "at a glance" as C/C++/Rust without the need for a dedicated <code class="command">::</code> operator.</p>
<!-- --- -->
<h3>Flexisble syntax to match your style.</h3>
<p>Another thing you might have noticed is the interchangable use of <code class="command">:</code> and <code class="command">{}</code> symbols to define scopes.</p>
<p>While Ez uses strick identifier conventions and generally seeks to minimize "language sugar" in general, this is perhaps the one area where we allow developer flexibility due to there being such a strong preference amoung various developer communities and Ez is designed for everyone.</p>
<ul>
	<li><code class="command">:</code> - Defines an indentation-sensitive scope.</li>
	<li><code class="command">{}</code> - Defines an indentation-insensitive scope.</li>
</ul>
<p>For example, these two Ez programs are identical to the compiler:</p>
<div class="Colums">
	<div class="vs-dark">{% highlight ez %}{% include /Docs/Start/FirstProgram/Example-indent.ez  %}{% endhighlight %}</div>
	<div class="vs-dark">{% highlight ez %}{% include /Docs/Start/FirstProgram/Example-curly.ez  %}{% endhighlight %}</div>
</div>
<p class="Note">You can restrict either style using the <code class="command">-noIndentScopes</code> or <code class="command">-noBraceScopes</code> compiler arguments. You can also place <code class="command">noIndexScopes = true</code> below the <code class="command">[Syntax]</code> section of any Ez config file to enforce the rule for all modules that configuration applies too.</p>