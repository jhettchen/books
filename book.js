const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const book = BOOKS.find(b => b.slug === slug);

if (book) {
  document.getElementById("page-title").textContent = book.title;
  if (book.cover) {
    const cover = document.getElementById("book-cover");
    const img = cover.querySelector("img");
    cover.hidden = false;
    dither(img);
    img.alt = book.title;
    img.src = book.cover;
  } else {
    document.getElementById("book-cover-placeholder").hidden = false;
  }
  document.getElementById("book-title").textContent = book.title;
  document.getElementById("book-author").textContent = book.author;
  document.getElementById("book-year").textContent = book.year || "";
  showNotes();
} else {
  document.querySelector("main").innerHTML = "<p>Book not found.</p>";
}

async function showNotes() {
  const response = await fetch(`notes/${book.slug}.md`);
  if (!response.ok) return;

  const { properties, body } = parseNote(await response.text());
  renderMarkdown(document.getElementById("book-notes"), body);
  if (properties.reference) {
    const reference = document.getElementById("book-reference");
    renderInline(reference, properties.reference);
    reference.hidden = false;
  }
}
