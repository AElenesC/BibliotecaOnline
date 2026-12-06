import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import ExtendRentalForm from '../components/ExtendRentalForm';
import Modal from '../components/Modal'; // Importamos el Modal

export default function ExtenderPlazoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [rentals, setRentals] = useLocalStorage('rentals', []);
  const [rental, setRental] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingDate, setPendingDate] = useState(null);

  useEffect(() => {
    const foundRental = rentals.find((r) => r.id === id);
    setRental(foundRental);
    setLoading(false);
  }, [id, rentals]);

  const handleExtendSubmit = (rentalId, newDate) => {
    setPendingDate(newDate); // Guardamos la fecha temporalmente
    setIsModalOpen(true);    // Abrimos el modal
  };

  const confirmExtend = () => {
    const updatedRentals = rentals.map((r) => {
      if (r.id === id) {
        return { ...r, endDate: new Date(pendingDate).toISOString() };
      }
      return r;
    });

    setRentals(updatedRentals);
    setIsModalOpen(false);
    navigate('/alquileres');
  };

  if (loading) return <div className="loader">Cargando...</div>;
  if (!rental) return <div className="error-message">Alquiler no encontrado.</div>;

  const book = allBooks.find((b) => Number(b.id) === Number(rental.bookId));
  if (!book) return <div className="error-message">Libro no encontrado.</div>;

  return (
    <>
      <ExtendRentalForm rental={rental} book={book} onExtend={handleExtendSubmit} />
      
      <Modal
        isOpen={isModalOpen}
        title="Confirmar Extensión"
        message={`¿Estás seguro de que quieres extender el alquiler hasta el ${new Date(pendingDate).toLocaleDateString()}?`}
        onConfirm={confirmExtend}
        onCancel={() => setIsModalOpen(false)}
        confirmText="Sí, extender"
        cancelText="Cancelar"
      />
    </>
  );
}