import { allBooks  } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import RentalCard from '../components/RentalCard';
import { Link } from 'react-router-dom';

export default function AlquileresPage() {
  // Leemos los alquileres guardados
  const [rentals] = useLocalStorage('rentals', []);

  return (
    <div>
      <h1>Mis Alquileres</h1>
      
      {rentals.length === 0 ? (
        <div className="empty-state">
          <p>No tienes alquileres activos.</p>
          <Link to="/catalogo" className="button button--primary">Ir al catálogo</Link>
        </div>
      ) : (
        <div className="rental-list">
          {rentals.map((rental) => {
            const book = allBooks .find((b) => b.id === rental.bookId);
            if (!book) return null;
            return <RentalCard key={rental.id} rental={rental} book={book} />;
          })}
        </div>
      )}
    </div>
  );
}