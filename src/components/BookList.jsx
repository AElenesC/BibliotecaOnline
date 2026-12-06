import BookCard from './BookCard';

export default function BookList({ books }) {
  if (books.length === 0) {
    return <p className="book-list__empty">No se encontraron libros.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}