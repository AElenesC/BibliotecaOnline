import { Link } from 'react-router-dom';

export default function RentalCard({ rental, book }) {
  // Formatear fechas para mostrarlas mejor
  const startDate = new Date(rental.startDate).toLocaleDateString();
  const endDate = new Date(rental.endDate).toLocaleDateString();

  return (
    <div className="rental-card">
      <img className="rental-card__cover" src={book.cover} alt={book.title} />
      <div className="rental-card__info">
        <h3 className="rental-card__title">{book.title}</h3>
        <p className="rental-card__dates">
          <strong>Inicio:</strong> {startDate} <br />
          <strong>Vence:</strong> {endDate}
        </p>
        <Link to={`/alquileres/${rental.id}/extender`} className="button button--primary">
          Extender Plazo
        </Link>
      </div>
    </div>
  );
}