import { useState } from 'react';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import RentalCard from '../components/RentalCard';
import Modal from '../components/Modal';
import { Link } from 'react-router-dom';

export default function AlquileresPage() {
  const [rentals, setRentals] = useLocalStorage('rentals', []);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rentalToReturn, setRentalToReturn] = useState(null);

  const handleReturnClick = (rentalId) => {
    setRentalToReturn(rentalId);
    setIsModalOpen(true);
  };

  const confirmReturn = () => {
    if (!rentalToReturn) return;
    
    const updatedRentals = rentals.filter((r) => r.id !== rentalToReturn);
    setRentals(updatedRentals);
    setIsModalOpen(false);
    setRentalToReturn(null);
  };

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
            const book = allBooks.find((b) => Number(b.id) === Number(rental.bookId));
            if (!book) return null;
            return (
              <RentalCard 
                key={rental.id} 
                rental={rental} 
                book={book} 
                onReturn={handleReturnClick} 
              />
            );
          })}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        title="Regresar Libro"
        message="¿Estás seguro de que quieres regresar este libro? Desaparecerá de tu lista de alquileres."
        onConfirm={confirmReturn}
        onCancel={() => setIsModalOpen(false)}
        confirmText="Sí, regresar"
        cancelText="Cancelar"
      />
    </div>
  );
}