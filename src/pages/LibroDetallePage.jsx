import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage'; // Importamos el hook
import BookDetail from '../components/BookDetail';

export default function LibroDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Usamos el custom hook para manejar los alquileres
  const [rentals, setRentals] = useLocalStorage('rentals', []);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const foundBook = allBooks.find((b) => b.id === parseInt(id));
      setBook(foundBook);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const handleRent = (selectedBook) => {
    const newRental = {
      id: Date.now().toString(), // ID único basado en la fecha
      bookId: selectedBook.id,
      startDate: new Date().toISOString(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString(), // 14 días después
    };

    // Guardamos el nuevo alquiler
    setRentals([...rentals, newRental]);
    
    alert(`Has alquilado: ${selectedBook.title}`);
    navigate('/alquileres');
  };

  if (loading) return <div className="loader">Cargando detalles del libro...</div>;
  if (!book) return <div className="error-message">Libro no encontrado.</div>;

  return <BookDetail book={book} onRent={handleRent} />;
}