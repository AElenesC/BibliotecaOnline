import BookCard from './BookCard';

export default function BookList({ books, rentals }) {
  if (books.length === 0) {
    return <p className="book-list__empty">No se encontraron libros.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => {
        const isRented = rentals.some(
          (rental) => Number(rental.bookId) === Number(book.id)
        );

        return (
          <BookCard 
            key={book.id} 
            book={book} 
            isRented={isRented} 
          />
        );
      })}
    </div>
  );
}