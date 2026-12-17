// Beginner-friendly example: summarize a small, synthetic reading list.

function summarizeReading(books) {
  if (!Array.isArray(books)) {
    throw new TypeError("books must be an array");
  }
  if (books.length === 0) {
    return "No books added yet.";
  }

  // Validate each record before using it in the total.
  for (const book of books) {
    if (typeof book.title !== "string" || book.title.trim() === "") {
      throw new Error("Every book needs a title.");
    }
    if (!Number.isInteger(book.pages) || book.pages <= 0) {
      throw new Error(`Page count must be a positive whole number: ${book.title}`);
    }
  }

  const totalPages = books.reduce((total, book) => total + book.pages, 0);
  return `${books.length} books, ${totalPages} pages total.`;
}

// Keep the example runnable directly with Node.js and free of dependencies.
const readingList = [
  { title: "The Secret Garden", pages: 256 },
  { title: "A Short History", pages: 180 },
];
console.log(summarizeReading(readingList));
