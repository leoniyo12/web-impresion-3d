import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './componentes/Navbar';
import Footer from './componentes/Footer';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Cotizador from './pages/Cotizador';
import Materiales from './pages/Materiales';
import Galeria from './pages/Galeria';
import Pedido from './pages/Pedido';

export default function App() {
  // Inicializa el carrito leyendo localStorage si existe
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem('carrito_print3d');
    return guardado ? JSON.parse(guardado) : [];
  });

  // Guarda cada cambio en localStorage
  useEffect(() => {
    localStorage.setItem('carrito_print3d', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (item) => {
    setCarrito([...carrito, item]);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  return (
    <BrowserRouter>
      <Navbar cantidadCarrito={carrito.length} />
      <main className="contenido-principal">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/catalogo" element={<Catalogo agregarAlCarrito={agregarAlCarrito} />} />
          <Route path="/cotizador" element={<Cotizador agregarAlCarrito={agregarAlCarrito} />} />
          <Route path="/materiales" element={<Materiales />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route
            path="/pedido"
            element={
              <Pedido
                carrito={carrito}
                eliminarDelCarrito={eliminarDelCarrito}
                vaciarCarrito={vaciarCarrito}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}