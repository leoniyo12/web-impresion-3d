import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Pedido({ carrito, eliminarDelCarrito, vaciarCarrito }) {
  const [cliente, setCliente] = useState({
    nombre: '',
    telefono: '',
    entrega: 'recojo',
    notas: '',
  });
  const [ordenConfirmada, setOrdenConfirmada] = useState(false);

  // Cálculo del total usando .reduce()
  const subtotal = carrito.reduce((acum, item) => acum + item.precio, 0);
  const costoEnvio = cliente.entrega === 'delivery' && carrito.length > 0 ? 15 : 0;
  const totalFinal = subtotal + costoEnvio;

  const manejarConfirmacion = (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;

    vaciarCarrito();
    setCliente({ nombre: '', telefono: '', entrega: 'recojo', notas: '' });
    setOrdenConfirmada(true);
  };

  return (
    <section className="page pedido">
      <h1>Resumen y Confirmación de Pedido</h1>
      <p className="subtitulo">Revisa tus piezas seleccionadas o cotizadas antes de enviar la orden al taller.</p>

      {/* Mensaje tras confirmar la orden */}
      {ordenConfirmada && (
        <div
          className="card"
          style={{
            borderColor: 'var(--acento)',
            backgroundColor: 'rgba(47, 111, 159, 0.12)',
            marginBottom: '2rem',
            textAlign: 'center',
            padding: '2rem',
          }}
        >
          <h2 style={{ color: 'var(--acento)' }}>¡Pedido con Éxito!</h2>
        </div>
      )}

      {!ordenConfirmada && (carrito.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <h3>Tu lista de pedido está vacía</h3>
          <p style={{ color: 'var(--texto-secundario)', margin: '0.6rem 0 1.5rem' }}>
            Agrega modelos listos desde el catálogo o calcula el costo de tu propio archivo STL.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/catalogo" className="btn">Ir al Catálogo</Link>
            <Link to="/cotizador" className="btn btn-secundario">Ir al Cotizador</Link>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* Lista de ítems en el pedido */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {carrito.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{ flexDirection: 'row', alignItems: 'center', gap: '1rem', padding: '1rem' }}
              >
                <div style={{ flex: 1 }}>
                  <h4 style={{ marginBottom: '0.2rem' }}>{item.nombre}</h4>
                  <span style={{ fontSize: '0.85rem', color: 'var(--texto-secundario)' }}>{item.detalle}</span>
                </div>
                <strong style={{ color: 'var(--acento)', fontSize: '1.1rem' }}>Bs. {item.precio}</strong>
                <button
                  onClick={() => eliminarDelCarrito(item.id)}
                  className="btn btn-secundario"
                  style={{ padding: '0.35rem 0.65rem', borderColor: '#ef4444', color: '#ef4444' }}
                  title="Eliminar ítem"
                >
                  ✕
                </button>
              </div>
            ))}

            <button
              onClick={vaciarCarrito}
              className="btn btn-secundario"
              style={{ alignSelf: 'flex-start', fontSize: '0.85rem' }}
            >
              Vaciar lista completa
            </button>
          </div>

          {/* Formulario de datos del cliente */}
          <form onSubmit={manejarConfirmacion} className="card" style={{ gap: '1rem' }}>
            <h3>Datos de Contacto y Entrega</h3>

            <div>
              <label htmlFor="clienteNombre" style={{ fontWeight: 600 }}>Nombre completo *</label>
              <input
                id="clienteNombre"
                type="text"
                required
                placeholder="Ej. Carlos Mendoza"
                value={cliente.nombre}
                onChange={(e) => setCliente({ ...cliente, nombre: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="clienteTel" style={{ fontWeight: 600 }}>Teléfono / WhatsApp *</label>
              <input
                id="clienteTel"
                type="tel"
                required
                placeholder="Ej. 71234567"
                value={cliente.telefono}
                onChange={(e) => setCliente({ ...cliente, telefono: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="entrega" style={{ fontWeight: 600 }}>Método de entrega</label>
              <select
                id="entrega"
                value={cliente.entrega}
                onChange={(e) => setCliente({ ...cliente, entrega: e.target.value })}
              >
                <option value="recojo">Recojo en taller (Sin costo)</option>
                <option value="delivery">Envío a domicilio (+ Bs. 15)</option>
              </select>
            </div>

            <div>
              <label htmlFor="notas" style={{ fontWeight: 600 }}>Color preferido o notas adicionales</label>
              <textarea
                id="notas"
                rows="3"
                placeholder="Ej. Imprimir en color negro mate o enviar enlace de Google Drive con el STL..."
                value={cliente.notas}
                onChange={(e) => setCliente({ ...cliente, notas: e.target.value })}
              />
            </div>

            <div style={{ borderTop: '1px solid var(--borde)', paddingTop: '1rem', marginTop: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ color: 'var(--texto-secundario)' }}>Subtotal piezas:</span>
                <span>Bs. {subtotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--texto-secundario)' }}>Envío:</span>
                <span>Bs. {costoEnvio}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 800 }}>
                <span>Total a pagar:</span>
                <span style={{ color: 'var(--acento)' }}>Bs. {totalFinal}</span>
              </div>
            </div>

            <button type="submit" className="btn" style={{ width: '100%', marginTop: '0.5rem' }}>
              Confirmar Pedido
            </button>
          </form>
        </div>
      ))}
    </section>
  );
}