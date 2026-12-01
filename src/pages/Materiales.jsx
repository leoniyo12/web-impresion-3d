import { useState } from 'react';
import { materiales } from '../Datoss/materiales';
import bannerFilamentos from '../assets/fialmentogeneral1.jpg';

export default function Materiales() {
  const [seleccionado, setSeleccionado] = useState(materiales[0]);
  const [colorElegido, setColorElegido] = useState(materiales[0].colores[0]);

  const cambiarMaterial = (mat) => {
    setSeleccionado(mat);
    setColorElegido(mat.colores[0]);
  };

  return (
    <section className="page materiales">
      <h1>Guía de Materiales y Filamentos</h1>
      <p className="subtitulo">
        Compara propiedades mecánicas, resistencia térmica y colores disponibles para tu proyecto.
      </p>

      <img
        src={bannerFilamentos}
        alt="Filamentos y resinas disponibles"
        className="banner-filamentos"
      />

      {/* Botones de selección (Tabs) */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {materiales.map((mat) => (
          <button
            key={mat.id}
            onClick={() => cambiarMaterial(mat)}
            className={seleccionado.id === mat.id ? 'btn' : 'btn btn-secundario'}
          >
            {mat.nombre}
          </button>
        ))}
      </div>

      {/* Ficha detallada del material seleccionado */}
      <div className="card" style={{ marginBottom: '2.5rem', padding: '1.8rem' }}>
        <img
          src={seleccionado.imagen}
          alt={`Imagen de ${seleccionado.nombre}`}
          className="material-imagen"
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderBottom: '1px solid var(--borde)',
            paddingBottom: '1rem',
            marginBottom: '1.2rem',
          }}
        >
          <div>
            <span style={{ color: 'var(--acento)', fontWeight: 700, fontSize: '0.85rem' }}>
              {seleccionado.tecnologia}
            </span>
            <h2 style={{ fontSize: '1.8rem' }}>{seleccionado.nombre}</h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: 'var(--texto-secundario)', fontSize: '0.85rem' }}>Tarifa referencia</span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--acento)' }}>
              Bs. {seleccionado.precioGramo} / gramo
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.2rem',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ backgroundColor: 'var(--bg-secundario)', padding: '1rem', borderRadius: '8px' }}>
            <span style={{ color: 'var(--texto-secundario)', fontSize: '0.85rem' }}>Resistencia mecánica</span>
            <p style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '0.2rem' }}>{seleccionado.resistencia}</p>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secundario)', padding: '1rem', borderRadius: '8px' }}>
            <span style={{ color: 'var(--texto-secundario)', fontSize: '0.85rem' }}>Flexibilidad</span>
            <p style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '0.2rem' }}>{seleccionado.flexibilidad}</p>
          </div>
          <div style={{ backgroundColor: 'var(--bg-secundario)', padding: '1rem', borderRadius: '8px' }}>
            <span style={{ color: 'var(--texto-secundario)', fontSize: '0.85rem' }}>Temperatura máxima</span>
            <p style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '0.2rem' }}>{seleccionado.temperaturaMax}</p>
          </div>
        </div>

        <p style={{ marginBottom: '1.5rem' }}>
          <strong>Usos recomendados:</strong>{' '}
          <span style={{ color: 'var(--texto-secundario)' }}>{seleccionado.usoIdeal}</span>
        </p>

        {/* Selector visual de muestras de color */}
        <div>
          <p style={{ fontWeight: 600, marginBottom: '0.6rem' }}>
            Colores en stock (Muestra seleccionada: <code>{colorElegido}</code>):
          </p>
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {seleccionado.colores.map((hex) => (
              <button
                key={hex}
                onClick={() => setColorElegido(hex)}
                aria-label={`Color ${hex}`}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: hex,
                  border: colorElegido === hex ? '3px solid var(--acento)' : '2px solid var(--borde)',
                  transform: colorElegido === hex ? 'scale(1.15)' : 'scale(1)',
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tabla comparativa rápida */}
      <h2>Tabla Comparativa General</h2>
      <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'var(--bg-tarjeta)',
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-secundario)', textAlign: 'left', borderBottom: '1px solid var(--borde)' }}>
              <th style={{ padding: '0.9rem' }}>Material</th>
              <th style={{ padding: '0.9rem' }}>Tecnología</th>
              <th style={{ padding: '0.9rem' }}>Resistencia</th>
              <th style={{ padding: '0.9rem' }}>Temp. Máx</th>
              <th style={{ padding: '0.9rem' }}>Precio/g</th>
            </tr>
          </thead>
          <tbody>
            {materiales.map((m) => (
              <tr key={m.id} style={{ borderBottom: '1px solid var(--borde)' }}>
                <td style={{ padding: '0.9rem', fontWeight: 700, color: 'var(--acento)' }}>{m.nombre}</td>
                <td style={{ padding: '0.9rem' }}>{m.tecnologia}</td>
                <td style={{ padding: '0.9rem' }}>{m.resistencia}</td>
                <td style={{ padding: '0.9rem' }}>{m.temperaturaMax}</td>
                <td style={{ padding: '0.9rem' }}>Bs. {m.precioGramo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}