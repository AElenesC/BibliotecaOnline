import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ExtendRentalForm from '../components/ExtendRentalForm';

export default function ExtenderPlazoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [rentals, setRentals] = useLocalStorage('rentals', []);
  const [rental, setRental] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Buscamos el alquiler por su ID
    const foundRental = rentals.find((r) => r.id === id);
    setRental(foundRental);
    setLoading(false);
  }, [id, rentals]);

  const handleExtend = (rentalId, newDate) => {
    // Actualizamos el alquiler con la nueva fecha
    const updatedRentals = rentals.map((r) => {
      if (r.id === rentalId) {
        return { ...r, endDate: new Date(newDate).toISOString() };
      }
      return r;
    });

    setRentals(updatedRentals);
    alert('Plazo extendido correctamente.');
    navigate('/alquileres');
  };

  if (loading) return <div className="loader">Cargando...</div>;
  if (!rental) return <div className="error-message">Alquiler no encontrado.</div>;

  const book = allBooks.find((b) => b.id === rental.bookId);
  if (!book) return <div className="error-message">Libro no encontrado.</div>;

  return <ExtendRentalForm rental={rental} book={book} onExtend={handleExtend} />;
}