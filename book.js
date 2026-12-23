const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const book = BOOKS.find(b => b.slug === slug);

// Adds text to an element, turning ==text== into highlights and *text* into italics
function addFormatted(el, text) {
  text.split("==").forEach((section, i) => {
    const parent = i % 2 ? el.appendChild(document.createElement("mark")) : el;
    section.split("*").forEach((part, k) => {
      if (k % 2) {
        parent.appendChild(document.createElement("em")).textContent = part;
      } else {
        parent.append(part);
      }
    });
  });
}

if (book) {
  document.getElementById("page-title").textContent = book.title;
  if (book.cover) {
    const img = document.getElementById("book-cover");
    img.src = book.cover;
    img.alt = book.title;
    img.hidden = false;
  } else {
    document.getElementById("book-cover-placeholder").hidden = false;
  }
  document.getElementById("book-title").textContent = book.title;
  document.getElementById("book-author").textContent = book.author;
  document.getElementById("book-year").textContent = book.year || "";
  document.getElementById("book-blurb").textContent = book.blurb;
  if (book.notes) {
    const notes = document.getElementById("book-notes");
    book.notes.trim().split(/\n\s*\n/).forEach(block => {
      const isHeading = block.startsWith("## ");
      const el = document.createElement(isHeading ? "h3" : "p");
      addFormatted(el, isHeading ? block.slice(3) : block);
      notes.appendChild(el);
    });
  }
  if (book.reference) {
    const reference = document.getElementById("book-reference");
    addFormatted(reference, book.reference);
    reference.hidden = false;
  }
} else {
  document.querySelector("main").innerHTML = "<p>Book not found.</p>";
}
