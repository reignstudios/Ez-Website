// Colour Ez fences without interpreting example text as HTML.
const token = /"(?:\\.|[^"\\])*"|#[^\n]*|\b\w+\b/g;
function colour(word, next) {
  if (word.startsWith('#')) return 'comment';
  if (word.startsWith('"')) return 'text';
  if (/^(if|else|for|return|take|copy|free|fail|fault|fatal)$/.test(word)) return 'action';
  if (/^(init|func|var|ref|out|in|object|struct|enum|piece|tuple|entity|aspect|all|using|me|def|iter)$/.test(word)) return 'key';
  if (/^(nil|true|false|\d+)$/.test(word)) return 'value';
  if (/^[A-Z]/.test(word)) return 'type';
  if (next === '(') return 'call';
}
for (const block of document.querySelectorAll('code.language-ez, .language-ez pre code')) {
  const source = block.textContent;
  const fragment = document.createDocumentFragment();
  let start = 0;
  for (const match of source.matchAll(token)) {
    const end = match.index + match[0].length;
    const kind = colour(match[0], source[end]);
    if (!kind) continue;
    const span = document.createElement('span');
    span.className = kind;
    span.textContent = match[0];
    fragment.append(source.slice(start, match.index), span);
    start = end;
  }
  fragment.append(source.slice(start));
  block.replaceChildren(fragment);
}
