import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <img className="book-card__cover" src={book.cover} alt={`Portada de ${book.title}`} />
      <div className="book-card__info">
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">{book.author}</p>
        <Link to={`/libro/${book.id}`} className="book-card__link">
          Ver detalles
        </Link>
      </div>
    </div>
  );
}