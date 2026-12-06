import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import BookDetail from '../components/BookDetail';
import Modal from '../components/Modal';

export default function LibroDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rentals, setRentals] = useLocalStorage('rentals', []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookToRent, setBookToRent] = useState(null);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const foundBook = allBooks.find((b) => Number(b.id) === Number(id));
      setBook(foundBook);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const isAlreadyRented = rentals.some(
    (rental) => Number(rental.bookId) === Number(id)
  );

  const handleRentClick = (selectedBook) => {
    if (isAlreadyRented) return; // Protección extra
    setBookToRent(selectedBook);
    setIsModalOpen(true);
  };

  const confirmRent = () => {
    if (!bookToRent) return;

    const newRental = {
      id: Date.now().toString(),
      bookId: bookToRent.id,
      startDate: new Date().toISOString(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString(),
    };

    setRentals([...rentals, newRental]);
    setIsModalOpen(false);
    navigate('/alquileres');
  };

  if (loading) return <div className="loader">Cargando detalles del libro...</div>;
  if (!book) return <div className="error-message">Libro no encontrado.</div>;

  return (
    <>
      <BookDetail 
        book={book} 
        onRent={handleRentClick} 
        isAlreadyRented={isAlreadyRented} 
      />
      
      <Modal
        isOpen={isModalOpen}
        title="Confirmar Alquiler"
        message={`¿Estás seguro de que quieres alquilar "${bookToRent?.title}" por 14 días?`}
        onConfirm={confirmRent}
        onCancel={() => setIsModalOpen(false)}
        confirmText="Sí, alquilar"
        cancelText="Cancelar"
      />
    </>
  );
}