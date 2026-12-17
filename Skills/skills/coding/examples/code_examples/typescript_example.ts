// Beginner-friendly example: use types to make expected data explicit.

type Book = {
  title: string;
  pages: number;
};

type SummaryResult =
  | { ok: true; message: string }
  | { ok: false; error: string };

function summarizeReading(books: Book[]): SummaryResult {
  if (books.length === 0) {
    return { ok: true, message: "No books added yet." };
  }

  // Runtime checks still matter: values can come from untyped input.
  for (const book of books) {
    if (!book.title.trim()) {
      return { ok: false, error: "Every book needs a title." };
    }
    if (!Number.isInteger(book.pages) || book.pages <= 0) {
      return { ok: false, error: `Invalid page count for ${book.title}.` };
    }
  }

  const totalPages = books.reduce((total, book) => total + book.pages, 0);
  return {
    ok: true,
    message: `${books.length} books, ${totalPages} pages total.`,
  };
}

// Synthetic data demonstrates the shape without exposing personal information.
const result = summarizeReading([
  { title: "The Secret Garden", pages: 256 },
  { title: "A Short History", pages: 180 },
]);
console.log(result.ok ? result.message : result.error);
