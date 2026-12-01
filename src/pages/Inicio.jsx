import { Link } from 'react-router-dom';
import { productos } from '../Datoss/productos';
import gatoPrincipal from '../assets/gatoprincipal.jpg';

export default function Inicio() {
  const destacados = productos.slice(0, 3);

  return (
    <section className="page inicio">
      {/* Banner Principal (Hero) */}
      <div className="card hero-inicio">
        <div className="hero-inicio-texto">
          <span style={{ color: 'var(--acento)', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '1px' }}>
            IMPRESIÓN 3D FDM & RESINA SLA
          </span>
          <h1 style={{ fontSize: '2.4rem', marginTop: '0.5rem' }}>
            Transformamos tus ideas digitales en piezas físicas
          </h1>
          <p className="subtitulo" style={{ maxWidth: '650px', margin: '0.8rem 0 1.8rem' }}>
            Prototipos funcionales, carcasas electrónicas, repuestos mecánicos y figuras de alta precisión con entrega rápida.
          </p>
          <div className="hero-acciones">
            <Link to="/catalogo" className="btn">
              Explorar Catálogo
            </Link>
            <Link to="/cotizador" className="btn btn-secundario">
              Calcular Cotización
            </Link>
          </div>
        </div>

        <div className="hero-inicio-imagen">
          <img src={gatoPrincipal} alt="Figura de gato impresa en 3D" />
        </div>
      </div>

      {/* Ventajas del servicio */}
      <h2>¿Por qué imprimir con nosotros?</h2>
      <div className="grid-cards" style={{ marginBottom: '3rem' }}>
        <div className="card">
          <h3>Precisión Milimétrica</h3>
          <p style={{ color: 'var(--texto-secundario)', marginTop: '0.5rem' }}>
            Calibración estricta en filamento (hasta 0.12 mm) y resina UV 8K (0.03 mm) para encajes exactos.
          </p>
        </div>
        <div className="card">
          <h3>Materiales Técnicos</h3>
          <p style={{ color: 'var(--texto-secundario)', marginTop: '0.5rem' }}>
            Trabajamos con PLA+, PETG resistente al calor, TPU flexible y resinas tipo ABS.
          </p>
        </div>
        <div className="card">
          <h3>Cotización Transparente</h3>
          <p style={{ color: 'var(--texto-secundario)', marginTop: '0.5rem' }}>
            Calcula al instante el costo estimado según peso, material y porcentaje de relleno.
          </p>
        </div>
      </div>

      {/* Vista previa de destacados */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Modelos Destacados</h2>
        <Link to="/catalogo" style={{ color: 'var(--acento)', textDecoration: 'none', fontWeight: 600 }}>
          Ver todos →
        </Link>
      </div>

      <div className="grid-cards">
        {destacados.map((item) => (
          <div key={item.id} className="card">
            <div>
              <img
                src={item.imagen}
                alt={item.nombre}
                style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.8rem' }}
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--acento)', fontWeight: 600 }}>
                {item.categoria} • {item.material}
              </span>
              <h3 style={{ margin: '0.3rem 0' }}>{item.nombre}</h3>
              <p style={{ color: 'var(--texto-secundario)', fontSize: '0.9rem' }}>{item.descripcion}</p>
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '1.1rem' }}>Bs. {item.precio}</strong>
              <Link to="/catalogo" className="btn btn-secundario" style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
                Ver detalle
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
