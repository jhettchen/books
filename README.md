# Reading List Site

## Files

- `index.html` / `main.js` — home page, renders the ACTIVE/ARCHIVE/PLANNED grids from `books.js`
- `book.html` / `book.js` — detail page for a single book
- `books.js` — the list of books: title, author, year, cover, status
- `notes/` — one Markdown file per book, with its notes and quotes
- `markdown.js` — turns the Markdown into HTML
- `dither.js` — shows the covers in 1-bit black and white, and in 1-bit color on hover
- `style.css` — all styling
- `covers/` — cover images (WebP, about 640px wide)
- `.nojekyll` — keeps GitHub Pages from converting the notes itself; don't delete it

## Adding a book

1. Add an entry to `books.js`.
2. Put the cover in `covers/`, in color. The site makes the 1-bit version itself.
3. Create `notes/<slug>.md`, using the same slug as in `books.js`. It can be empty.

## Writing notes

Everything in `notes/` is public.

```markdown
---
reference: "Author, A. (Year). *Title of book*. Publisher."
---

## Chapter heading

### Subheading

A comment, with *italics*, **bold** and ==highlights==.

> “A quote.” (Author, Year, p. 1)

- A list item
```

The `reference` block is optional and appears at the bottom of the page. Notes copied from
Obsidian work as they are: other properties and the opening `# Title` line are skipped, and
`[[links]]` show as plain text. Images, tables and code blocks aren't supported.

## Previewing

Notes don't load, and covers stay in color, when the pages are opened directly as files.
Run this in the project folder, then open http://localhost:8000:

```bash
python3 -m http.server
```
