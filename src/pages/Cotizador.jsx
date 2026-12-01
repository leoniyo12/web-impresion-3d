import { useState } from 'react';
import { materiales } from '../Datoss/materiales';

export default function Cotizador({ agregarAlCarrito }) {
  const [nombrePieza, setNombrePieza] = useState('');
  const [materialId, setMaterialId] = useState('pla');
  const [gramos, setGramos] = useState(50);
  const [calidad, setCalidad] = useState('estandar');
  const [relleno, setRelleno] = useState(20);
  const [confirmacion, setConfirmacion] = useState('');

  // Buscar el objeto del material seleccionado
  const materialActual = materiales.find((m) => m.id === materialId) || materiales[0];

  // Multiplicadores según parámetros técnicos
  const factorCalidad = calidad === 'alta' ? 1.35 : calidad === 'borrador' ? 0.85 : 1.0;
  const factorRelleno = 1 + (relleno - 20) * 0.005; // +0.5% por cada 1% adicional sobre 20%
  const tarifaBaseArranque = 10; // Costo fijo de preparación de cama/máquina (Bs.)

  const precioEstimado = Math.round(
    tarifaBaseArranque + gramos * materialActual.precioGramo * factorCalidad * factorRelleno
  );

  // Tiempo estimado aproximado (ej. ~3.5 min por gramo ajustado por calidad)
  const minutosTotales = Math.round(gramos * 3.2 * factorCalidad);
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;

  const manejarAgregarCotizacion = (e) => {
    e.preventDefault();
    const titulo = nombrePieza.trim() || `Pieza personalizada (${materialActual.nombre})`;

    agregarAlCarrito({
      id: Date.now(),
      nombre: titulo,
      detalle: `${materialActual.nombre} • ${gramos}g • Relleno ${relleno}% • Calidad ${calidad}`,
      precio: precioEstimado,
    });

    setConfirmacion(`✓ Cotización "${titulo}" añadida al pedido por Bs. ${precioEstimado}`);
    setNombrePieza('');
    setTimeout(() => setConfirmacion(''), 3000);
  };

  return (
    <section className="page cotizador">
      <h1>Cotizador Instantáneo 3D</h1>
      <p className="subtitulo">
        Configura los parámetros de tu archivo STL/OBJ para calcular el costo y tiempo aproximado de impresión.
      </p>

      {confirmacion && (
        <div
          style={{
            backgroundColor: 'rgba(47, 111, 159, 0.12)',
            border: '1px solid var(--acento)',
            color: 'var(--acento)',
            padding: '0.75rem 1rem',
            borderRadius: '6px',
            marginBottom: '1.5rem',
            fontWeight: 600,
          }}
        >
          {confirmacion}
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}
      >
        {/* Formulario de configuración */}
        <form onSubmit={manejarAgregarCotizacion} className="card" style={{ gap: '1.1rem' }}>
          <div>
            <label htmlFor="nombrePieza" style={{ fontWeight: 600 }}>
              Nombre o referencia de tu pieza (opcional)
            </label>
            <input
              id="nombrePieza"
              type="text"
              placeholder="Ej. Engranaje motor, Carcasa proyecto..."
              value={nombrePieza}
              onChange={(e) => setNombrePieza(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="material" style={{ fontWeight: 600 }}>
              Material de impresión
            </label>
            <select id="material" value={materialId} onChange={(e) => setMaterialId(e.target.value)}>
              {materiales.map((mat) => (
                <option key={mat.id} value={mat.id}>
                  {mat.nombre} — Bs. {mat.precioGramo}/g ({mat.tecnologia})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label htmlFor="gramos" style={{ fontWeight: 600 }}>
                Peso estimado del modelo
              </label>
              <strong style={{ color: 'var(--acento)' }}>{gramos} gramos</strong>
            </div>
            <input
              id="gramos"
              type="range"
              min="10"
              max="500"
              step="5"
              value={gramos}
              onChange={(e) => setGramos(Number(e.target.value))}
              style={{ accentColor: 'var(--acento)', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--texto-secundario)' }}>
              <span>10g (llavero)</span>
              <span>250g (mediano)</span>
              <span>500g (grande)</span>
            </div>
          </div>

          <div>
            <label htmlFor="calidad" style={{ fontWeight: 600 }}>
              Altura de capa (Calidad superficial)
            </label>
            <select id="calidad" value={calidad} onChange={(e) => setCalidad(e.target.value)}>
              <option value="borrador">Borrador rápido (0.28 mm) — -15%</option>
              <option value="estandar">Estándar equilibrada (0.20 mm) — Base</option>
              <option value="alta">Alta precisión / Detalle fino (0.12 mm / Resina) — +35%</option>
            </select>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label htmlFor="relleno" style={{ fontWeight: 600 }}>
                Porcentaje de relleno (Infill)
              </label>
              <strong style={{ color: 'var(--acento)' }}>{relleno}%</strong>
            </div>
            <input
              id="relleno"
              type="range"
              min="10"
              max="100"
              step="10"
              value={relleno}
              onChange={(e) => setRelleno(Number(e.target.value))}
              style={{ accentColor: 'var(--acento)', cursor: 'pointer' }}
            />
          </div>

          <button type="submit" className="btn" style={{ marginTop: '0.5rem' }}>
            + Agregar Cotización al Pedido
          </button>
        </form>

        {/* Panel de resumen en tiempo real */}
        <div
          className="card"
          style={{
            background: 'linear-gradient(160deg, #eef3f8 0%, #dfeaf3 100%)',
            borderColor: 'var(--acento)',
          }}
        >
          <img
            src={materialActual.imagen}
            alt={`Visualización de ${materialActual.nombre}`}
            className="visualizador-material"
          />
          <h2 style={{ marginBottom: '1rem' }}>Resumen Estimado</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--texto-secundario)' }}>Tecnología:</span>
              <strong>{materialActual.tecnologia}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--texto-secundario)' }}>Material:</span>
              <strong>{materialActual.nombre}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--texto-secundario)' }}>Peso / Relleno:</span>
              <strong>{gramos} g / {relleno}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--texto-secundario)' }}>Tiempo de máquina:</span>
              <strong>~{horas}h {minutos}m</strong>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--borde)',
              marginTop: '1.5rem',
              paddingTop: '1.2rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Total estimado:</span>
            <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--acento)' }}>
              Bs. {precioEstimado}
            </span>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--texto-secundario)', marginTop: '1rem' }}>
            * El costo incluye preparación de archivo laminado (slicing), material y limpieza básica de soportes.
          </p>
        </div>
      </div>
    </section>
  );
}