import { Link, NavLink } from 'react-router-dom';

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          📚 Biblioteca Online
        </Link>

        {/* Enlaces */}
        <ul className="navbar__links">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "navbar__link navbar__link--active" : "navbar__link"}
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/catalogo" 
              className={({ isActive }) => isActive ? "navbar__link navbar__link--active" : "navbar__link"}
            >
              Catálogo
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/alquileres" 
              className={({ isActive }) => isActive ? "navbar__link navbar__link--active" : "navbar__link"}
            >
              Mis Alquileres
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}