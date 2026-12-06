import { useState } from 'react';
import { allBooks } from '../data/mocks';
import SearchBar from '../components/SearchBar';
import BookList from '../components/BookList';

export default function CatalogoPage() {
  const [searchTerm, setSearchTerm] = useState('');

  // Lógica de búsqueda
  const filteredBooks = allBooks.filter((book) => {
    const term = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.category.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <h1>Catálogo de Libros</h1>
      <SearchBar onSearch={setSearchTerm} />
      <BookList books={filteredBooks} />
    </div>
  );
}