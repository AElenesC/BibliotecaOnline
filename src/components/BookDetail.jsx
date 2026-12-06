import { Link } from 'react-router-dom';

export default function BookDetail({ book, onRent, isAlreadyRented }) {
  return (
    <div className="book-detail">
      <div className="book-detail__image-container">
        <img className="book-detail__cover" src={book.cover} alt={book.title} />
      </div>
      
      <div className="book-detail__content">
        <h1 className="book-detail__title">{book.title}</h1>
        <h2 className="book-detail__author">{book.author}</h2>
        
        <div className="book-detail__meta">
          <p><strong>Año:</strong> {book.year}</p>
          <p><strong>Categoría:</strong> {book.category}</p>
          <p><strong>Idioma:</strong> {book.language}</p>
          <p><strong>ISBN-13:</strong> {book.isbn13}</p>
        </div>

        <p className="book-detail__synopsis">{book.synopsis}</p>

        <div className="book-detail__actions">
          {isAlreadyRented ? (
            <button className="button button--warning" disabled>
              Ya tienes este libro alquilado
            </button>
          ) : book.available ? (
            <button className="button button--primary" onClick={() => onRent(book)}>
              Alquilar Libro
            </button>
          ) : (
            <button className="button button--disabled" disabled>
              No disponible (Sin stock)
            </button>
          )}
          
          <Link to="/catalogo" className="button button--secondary">
            Volver al catálogo
          </Link>
        </div>

        <div className="book-detail__reviews">
          <h3>Críticas</h3>
          <ul>
            {book.reviews.map((review, index) => (
              <li key={index}>{review}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}