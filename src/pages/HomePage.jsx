import { Link } from 'react-router-dom';
import { books } from '../data/mocks';
import BookCard from '../components/BookCard';

export default function HomePage() {
  // Tomamos solo los primeros 4 libros para mostrarlos como destacados
  const featuredBooks = books.slice(0, 4);

  return (
    <div className="home">
      {/* Sección Hero */}
      <section className="home__hero">
        <h1 className="home__title">Bienvenido a la Biblioteca Online</h1>
        <p className="home__subtitle">
          Explora nuestro catálogo, alquila tus libros favoritos y extiende tus plazos de lectura de forma sencilla.
        </p>
        <Link to="/catalogo" className="button button--primary button--large">
          Explorar Catálogo
        </Link>
      </section>

      {/* Sección de Destacados */}
      <section className="home__featured">
        <h2 className="home__section-title">Libros Destacados</h2>
        <div className="book-list">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}