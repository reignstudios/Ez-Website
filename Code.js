// ------------------------------------------------------------------------------------- //
// NOTE: This code is designed to match the output of Jekyll's `{% highlight %}` syntax.
// ------------------------------------------------------------------------------------- //
// 
// This following jekyll syntax..
// 
// <div class="vs-dark">
//   {% highlight ez %}...{% endhighlight %}
// </div>
// 
// ..converts into this HTML..
// 
// <div class="vs-dark">
//   <figure class="highlight">
//     <pre>
//       <code data-lang="ez">...</code>
//     </pre>
//   </figure>
// </div>
//
import { createHighlighter } from "https://esm.sh/shiki"
import { transformerRenderWhitespace } from "https://esm.sh/@shikijs/transformers"

const darkTheme = "dark-plus" // "github-dark"
const lightTheme = "light-plus" // "github-light"

async function loadLanguage(path)
{
	const fileResponse = await fetch(path)
	return await fileResponse.json() // TextMate JSON file.
}

async function loadHighlighter(ezSyntax)
{
	return await createHighlighter({
		langs: [ezSyntax, "c"], // Languages used website.
		themes: [darkTheme, lightTheme]
	})
}

const transformerFixEmptyLines = {
	name: 'fix-empty-lines',
	line(line, index) {
		const firstChild = line.children?.[0]
		if (!firstChild || firstChild.type !== 'element') return
		
		const textChild = firstChild.children?.[0]
		if (textChild && textChild.value === "\t") {
			line.children = [{
				type: 'element',
				tagName: 'span',
				properties: { className: ['tab'] },
				children: [{ type: 'text', value: '\t' }]
			}]
		}
	}
}

// Load Ez Language and code highlither.
const ezLanguage = await loadLanguage("/assets/syntaxes/ez.tmLanguage.json")
const highlighter = await loadHighlighter(ezLanguage)

// Find and highlight every 'Code' element.
const ezCodeElements = document.getElementsByClassName("highlight")
for (const element of ezCodeElements)
{
	const code = element.children[0].children[0] // Find `<figure><pre><code data-lang="c">...`
	const lang = code.getAttribute("data-lang") ?? "ez"
	
	const light = element.parentNode.classList.contains("vs-light") // Find `<div class="vs-dark"><figure>...`
	const theme = (light) ? lightTheme : darkTheme
	
	element.innerHTML = highlighter.codeToHtml(element.textContent, {
		lang: lang,
		theme: theme,
		transformers: [
			transformerFixEmptyLines,
			transformerRenderWhitespace()
		]
	})
}
