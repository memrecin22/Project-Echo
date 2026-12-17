"""Beginner-friendly example: validate and summarize a small reading list."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Book:
    """A small immutable record for one book."""

    title: str
    pages: int


def summarize_reading(books: list[Book]) -> str:
    """Return a readable summary, validating data at the function boundary."""
    if not books:
        return "No books added yet."

    # Reject invalid values early so totals remain meaningful.
    for book in books:
        if not book.title.strip():
            raise ValueError("Every book needs a title.")
        if book.pages <= 0:
            raise ValueError(f"Page count must be positive: {book.title}")

    total_pages = sum(book.pages for book in books)
    return f"{len(books)} books, {total_pages} pages total."


def main() -> None:
    # This sample data is synthetic and safe to replace with user-provided data.
    reading_list = [Book("The Secret Garden", 256), Book("A Short History", 180)]
    print(summarize_reading(reading_list))


if __name__ == "__main__":
    main()
