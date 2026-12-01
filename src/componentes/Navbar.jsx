import { NavLink } from 'react-router-dom';

export default function Navbar({ cantidadCarrito }) {
  return (
    <nav className="navbar">
      <div className="logo">Gatito Studio</div>
      <ul className="nav-links">
        <li><NavLink to="/">Inicio</NavLink></li>
        <li><NavLink to="/catalogo">Catálogo</NavLink></li>
        <li><NavLink to="/cotizador">Cotizador</NavLink></li>
        <li><NavLink to="/materiales">Materiales</NavLink></li>
        <li><NavLink to="/galeria">Galería</NavLink></li>
        <li><NavLink to="/pedido">Pedido ({cantidadCarrito})</NavLink></li>
      </ul>
    </nav>
  );
}