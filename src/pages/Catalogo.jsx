import { useState } from 'react';
import { productos } from '../Datoss/productos';

export default function Catalogo({ agregarAlCarrito }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');
  const [mensajeAgregado, setMensajeAgregado] = useState('');

  const categorias = ['Todas', 'Vehículos', 'Gatos', 'Personajes', 'Componentes'];

  // Filtrado dinámico por categoría y texto
  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria = categoriaActiva === 'Todas' || prod.categoria === categoriaActiva;
    const coincideTexto =
      prod.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      prod.material.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideTexto;
  });

  const manejarAgregar = (producto) => {
    agregarAlCarrito({
      id: Date.now(), // ID único para permitir agregar varias unidades del mismo modelo
      nombre: producto.nombre,
      detalle: `${producto.material} (${producto.tiempo})`,
      precio: producto.precio,
    });
    setMensajeAgregado(`✓ "${producto.nombre}" añadido a tu pedido`);
    setTimeout(() => setMensajeAgregado(''), 2500);
  };

  return (
    <section className="page catalogo">
      <h1>Catálogo de Piezas 3D</h1>
      <p className="subtitulo">Modelos probados y listos para imprimir en el material que elijas.</p>

      {/* Alerta visual al agregar */}
      {mensajeAgregado && (
        <div
          style={{
            backgroundColor: 'rgba(47, 111, 159, 0.12)',
            border: '1px solid var(--acento)',
            color: 'var(--acento)',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            marginBottom: '1.2rem',
            fontWeight: 600,
          }}
        >
          {mensajeAgregado}
        </div>
      )}

      {/* Barra de búsqueda y botones de categoría */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Buscar por nombre o material (ej. PLA, ESP32, Resina)..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={categoriaActiva === cat ? 'btn' : 'btn btn-secundario'}
              style={{ padding: '0.45rem 0.9rem', fontSize: '0.9rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resultados */}
      {productosFiltrados.length === 0 ? (
        <p style={{ color: 'var(--texto-secundario)', textAlign: 'center', marginTop: '2rem' }}>
          No se encontraron piezas con ese filtro.
        </p>
      ) : (
        <div className="grid-cards">
          {productosFiltrados.map((prod) => (
            <div key={prod.id} className="card">
              <div>
                <img
                  src={prod.imagen}
                  alt={prod.nombre}
                  style={{
                    width: '100%',
                    height: '180px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                    marginBottom: '0.8rem',
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--acento)' }}>
                  <span>{prod.categoria}</span>
                  <span>⏱ {prod.tiempo}</span>
                </div>
                <h3 style={{ margin: '0.4rem 0' }}>{prod.nombre}</h3>
                <p style={{ color: 'var(--texto-secundario)', fontSize: '0.9rem', marginBottom: '0.8rem' }}>
                  {prod.descripcion}
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--borde)', paddingTop: '0.8rem', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--texto-secundario)' }}>
                    Material: <strong style={{ color: 'var(--texto-principal)' }}>{prod.material}</strong>
                  </span>
                  <strong style={{ fontSize: '1.2rem', color: 'var(--acento)' }}>Bs. {prod.precio}</strong>
                </div>
                <button onClick={() => manejarAgregar(prod)} className="btn" style={{ width: '100%' }}>
                  + Agregar al Pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}