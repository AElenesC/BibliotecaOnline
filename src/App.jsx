import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import CatalogoPage from './pages/CatalogoPage';
import LibroDetallePage from './pages/LibroDetallePage';
import AlquileresPage from './pages/AlquileresPage';
import ExtenderPlazoPage from './pages/ExtenderPlazoPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <main style={{ padding: '2rem' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogo" element={<CatalogoPage />} />
          <Route path="/libro/:id" element={<LibroDetallePage />} />
          <Route path="/alquileres" element={<AlquileresPage />} />
          <Route path="/alquileres/:id/extender" element={<ExtenderPlazoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;