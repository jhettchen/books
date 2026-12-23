// Renders the Markdown used in notes/*.md, including Obsidian's ==highlights==
// and [[links]]. Supports headings, quotes, lists, dividers, links, **bold**
// and *italics*.

const INLINE = /==(.+?)==|\*\*(.+?)\*\*|\*(?=\S)(.+?)\*|\b_(.+?)_\b|\[\[(?:[^\]|]*\|)?([^\]]+)\]\]|\[([^\]]+)\]\(([^)\s]+)\)/s;
const HEADING = /^(#{1,6})\s+(.*)$/;
const DIVIDER = /^\s*(-{3,}|\*{3,})\s*$/;
const QUOTE = /^>\s?/;
const LIST_ITEM = /^([-*+]|\d+[.)])\s+/;

// Splits off the "---" properties block at the top of a note, if there is one,
// and drops an opening "# Title" line since the page already shows the title
function parseNote(source) {
  const text = source.replace(/\r\n/g, "\n");
  const match = text.match(/^---\n(.*?\n)?---(\n|$)/s);
  const withoutTitle = body => body.replace(/^\s*# .*(\n|$)/, "");
  if (!match) return { properties: {}, body: withoutTitle(text) };

  const properties = {};
  (match[1] || "").split("\n").forEach(line => {
    const property = line.match(/^(\w+):\s*(.+)$/);
    if (property) properties[property[1]] = property[2].trim().replace(/^(["'])(.*)\1$/, "$2");
  });
  return { properties, body: withoutTitle(text.slice(match[0].length)) };
}

function appendText(el, text) {
  // Keep "p. 205" on one line
  text.replace(/\b(pp?\.) (?=\d)/g, "$1\u00a0").split("\n").forEach((line, i) => {
    if (i) el.appendChild(document.createElement("br"));
    el.append(line);
  });
}

function renderInline(el, text) {
  let match;
  while ((match = text.match(INLINE))) {
    appendText(el, text.slice(0, match.index));
    const [whole, mark, bold, star, underscore, wikilink, label, url] = match;
    if (wikilink) {
      appendText(el, wikilink);
    } else {
      const tag = mark ? "mark" : bold ? "strong" : label ? "a" : "em";
      const child = el.appendChild(document.createElement(tag));
      if (label && /^(https?:|mailto:|[^:]*$)/i.test(url)) child.href = url;
      renderInline(child, mark || bold || star || underscore || label);
    }
    text = text.slice(match.index + whole.length);
  }
  appendText(el, text);
}

function renderMarkdown(el, source) {
  const lines = source.split("\n");
  let i = 0;

  // Collects lines for as long as the test passes
  const take = test => {
    const taken = [];
    while (i < lines.length && test(lines[i])) taken.push(lines[i++]);
    return taken;
  };

  while (i < lines.length) {
    const line = lines[i];
    const heading = line.match(HEADING);

    if (!line.trim()) {
      i++;
    } else if (heading) {
      // "#" and "##" are section headings, anything deeper is a subheading
      const tag = heading[1].length > 2 ? "h4" : "h3";
      renderInline(el.appendChild(document.createElement(tag)), heading[2]);
      i++;
    } else if (DIVIDER.test(line)) {
      el.appendChild(document.createElement("hr"));
      i++;
    } else if (QUOTE.test(line)) {
      const quote = take(l => QUOTE.test(l)).map(l => l.replace(QUOTE, ""));
      renderMarkdown(el.appendChild(document.createElement("blockquote")), quote.join("\n"));
    } else if (LIST_ITEM.test(line)) {
      const ordered = /^\d/.test(line);
      const list = el.appendChild(document.createElement(ordered ? "ol" : "ul"));
      if (ordered) list.start = parseInt(line, 10);
      while (i < lines.length && LIST_ITEM.test(lines[i]) && /^\d/.test(lines[i]) === ordered) {
        const item = list.appendChild(document.createElement("li"));
        renderInline(item, lines[i++].replace(LIST_ITEM, ""));
        // Indented lines belong to the item above, such as a nested list
        const nested = take(l => /^\s+\S/.test(l));
        if (nested.length) {
          const indent = Math.min(...nested.map(l => l.match(/^\s+/)[0].length));
          renderMarkdown(item, nested.map(l => l.slice(indent)).join("\n"));
        }
      }
    } else {
      i++;
      const rest = take(l => l.trim() && !HEADING.test(l) && !DIVIDER.test(l) && !QUOTE.test(l) && !/^[-*+]\s/.test(l));
      renderInline(el.appendChild(document.createElement("p")), [line, ...rest].map(l => l.trim()).join("\n"));
    }
  }
}
