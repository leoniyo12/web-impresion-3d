import { useState } from 'react';
import { productos } from '../Datoss/productos';

export default function Galeria() {
  const [trabajoSeleccionado, setTrabajoSeleccionado] = useState(null);

  // Enriquecemos los modelos existentes con datos técnicos de taller para la galería
  const trabajosRealizados = productos.map((item, index) => {
    const esResina = item.material.includes('Resina');
    return {
      ...item,
      impresora: esResina ? 'Elegoo Saturn 3 Ultra (12K)' : 'Creality Ender 3 V3 / CoreXY',
      capa: esResina ? '0.03 mm' : index % 2 === 0 ? '0.16 mm' : '0.20 mm',
      cliente: index % 2 === 0 ? 'Prototipo Académico / Ingeniería' : 'Coleccionismo & Diseño Personalizado',
    };
  });

  return (
    <section className="page galeria">
      <h1>Galería de Trabajos Realizados</h1>
      <p className="subtitulo">
        Haz clic en cualquier pieza para inspeccionar los parámetros de impresión utilizados en nuestro taller.
      </p>

      <div className="grid-cards">
        {trabajosRealizados.map((trabajo) => (
          <div
            key={trabajo.id}
            className="card"
            onClick={() => setTrabajoSeleccionado(trabajo)}
            style={{ cursor: 'pointer', padding: '0', overflow: 'hidden' }}
          >
            <img
              src={trabajo.imagen}
              alt={trabajo.nombre}
              style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1.1rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--acento)', fontWeight: 700 }}>
                {trabajo.material} • Capa {trabajo.capa}
              </span>
              <h3 style={{ marginTop: '0.3rem', fontSize: '1.1rem' }}>{trabajo.nombre}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--texto-secundario)', marginTop: '0.4rem' }}>
                Clic para ver ficha técnica →
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Lightbox al seleccionar una imagen */}
      {trabajoSeleccionado && (
        <div
          onClick={() => setTrabajoSeleccionado(null)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.82)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1.5rem',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card"
            style={{
              maxWidth: '560px',
              width: '100%',
              backgroundColor: 'var(--bg-secundario)',
              borderColor: 'var(--acento)',
            }}
          >
            <img
              src={trabajoSeleccionado.imagen}
              alt={trabajoSeleccionado.nombre}
              style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '6px', marginBottom: '1rem' }}
            />
            <h2>{trabajoSeleccionado.nombre}</h2>
            <p style={{ color: 'var(--texto-secundario)', margin: '0.5rem 0 1rem' }}>
              {trabajoSeleccionado.descripcion}
            </p>

            <div
              style={{
                backgroundColor: 'var(--bg-principal)',
                padding: '0.9rem',
                borderRadius: '6px',
                fontSize: '0.9rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                marginBottom: '1.2rem',
              }}
            >
              <div><strong>Equipo utilizado:</strong> {trabajoSeleccionado.impresora}</div>
              <div><strong>Material y capa:</strong> {trabajoSeleccionado.material} ({trabajoSeleccionado.capa})</div>
              <div><strong>Tiempo total:</strong> {trabajoSeleccionado.tiempo}</div>
              <div><strong>Aplicación:</strong> {trabajoSeleccionado.cliente}</div>
            </div>

            <button onClick={() => setTrabajoSeleccionado(null)} className="btn" style={{ width: '100%' }}>
              Cerrar vista previa
            </button>
          </div>
        </div>
      )}
    </section>
  );
}