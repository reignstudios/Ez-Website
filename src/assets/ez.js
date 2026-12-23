// Both Jekyll Markdown fences and homepage examples use this markup.
const examples = document.querySelectorAll('pre > code.language-ez, pre > code.language-Ez');
if (examples.length) {
  const [shiki, grammar] = await Promise.all([
    import('https://esm.sh/shiki@3.20.0'),
    fetch(new URL('./syntaxes/ez.tmLanguage.json', import.meta.url)).then(response => response.json())
  ]);
  const theme = 'dark-plus';
  const highlighter = await shiki.createHighlighter({ langs: [grammar], themes: [theme] });
  for (const code of examples) {
    const html = highlighter.codeToHtml(code.textContent.replace(/\n$/, ''), {
      lang: grammar.name, theme
    });
    code.parentElement.outerHTML = html;
  }
}
