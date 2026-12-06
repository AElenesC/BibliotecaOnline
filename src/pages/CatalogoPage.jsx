import { useState } from 'react';
import { allBooks } from '../data/mocks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import SearchBar from '../components/SearchBar';
import BookList from '../components/BookList';

export default function CatalogoPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const [rentals] = useLocalStorage('rentals', []);

  const filteredBooks = allBooks.filter((book) => {
    const term = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.category.toLowerCase().includes(term) ||
      book.isbn10.toLowerCase().includes(term) ||
      book.isbn13.toLowerCase().includes(term) ||
      book.language.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <h1>Catálogo de Libros</h1>
      <SearchBar onSearch={setSearchTerm} />
      <BookList books={filteredBooks} rentals={rentals} />
    </div>
  );
}