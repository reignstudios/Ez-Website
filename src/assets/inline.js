// Standalone words lack the surrounding syntax expected by the TextMate grammar.
function inlineClass(word, next) {
	if (/^(var|ref|in|out|enum|union|struct|object|entity|aspect|tuple|piece|func|init|fini|iter)$/.test(word)) return 'key';
	if (/^(all|for|if|else|and|or|match|return|yield|fail|fault|fatal)$/.test(word)) return 'action';
	if (/^(copy|take|free)$/.test(word)) return 'lifetime';
	if (/^[A-Z]/.test(word)) return 'type';
	if (next === '(') return 'call';
}

for (const code of document.querySelectorAll('main :not(pre) > code')) {
	const source = code.textContent;
	const fragment = document.createDocumentFragment();
	let start = 0;
	for (const {0: word, index} of source.matchAll(/\b[A-Za-z]\w*/g)) {
		const end = index + word.length;
		const kind = inlineClass(word, source[end]);
		if (!kind) continue;
		const span = document.createElement('span');
		span.className = kind;
		span.textContent = word;
		fragment.append(source.slice(start, index), span);
		start = end;
	}
	fragment.append(source.slice(start));
	code.replaceChildren(fragment);
}
