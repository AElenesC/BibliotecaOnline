import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__code">404</h1>
        <div className="not-found__icon">🔍</div>
        <h2 className="not-found__title">¡Vaya! Página no encontrada</h2>
        <p className="not-found__message">
          Parece que el libro o la página que estás buscando se ha perdido en los estantes de la biblioteca.
        </p>
        <Link to="/" className="button button--primary button--large">
          Volver a la Biblioteca
        </Link>
      </div>
    </div>
  );
}