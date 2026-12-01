import filamento1 from '../assets/filamento1.jpeg';
import filamento2 from '../assets/filamento2.jpeg';
import filamento3 from '../assets/filamento3.jpeg';
import resina1 from '../assets/resina3d1.jpeg';

export const materiales = [
  {
    id: "pla",
    nombre: "PLA / PLA+",
    tecnologia: "FDM (Filamento)",
    precioGramo: 0.8,
    resistencia: "Media",
    flexibilidad: "Rígido",
    temperaturaMax: "55 °C",
    usoIdeal: "Figuras decorativas, prototipos visuales, maquetas y organizadores.",
    imagen: filamento1,
    colores: ["#10b981", "#ef4444", "#3b82f6", "#f59e0b", "#ffffff", "#111827"]
  },
  {
    id: "petg",
    nombre: "PETG",
    tecnologia: "FDM (Filamento)",
    precioGramo: 1.0,
    resistencia: "Alta",
    flexibilidad: "Semi-flexible",
    temperaturaMax: "80 °C",
    usoIdeal: "Piezas mecánicas, carcasas electrónicas, soportes expuestos al sol o humedad.",
    imagen: filamento2,
    colores: ["#111827", "#ffffff", "#3b82f6", "#f97316"]
  },
  {
    id: "tpu",
    nombre: "TPU 95A (Flexible)",
    tecnologia: "FDM (Filamento)",
    precioGramo: 1.3,
    resistencia: "Muy Alta al impacto",
    flexibilidad: "Elástico / Goma",
    temperaturaMax: "75 °C",
    usoIdeal: "Fundas protectoras, amortiguadores, ruedas de robótica y juntas.",
    imagen: filamento3,
    colores: ["#111827", "#ef4444", "#10b981"]
  },
  {
    id: "resina",
    nombre: "Resina Estándar / ABS-Like",
    tecnologia: "SLA / MSLA (Fotopolímero)",
    precioGramo: 1.8,
    resistencia: "Media-Alta (detalle fino)",
    flexibilidad: "Rígido",
    temperaturaMax: "60 °C",
    usoIdeal: "Miniaturas de colección, joyería, piezas odontológicas y detalles microscópicos.",
    imagen: resina1,
    colores: ["#9ca3af", "#e5e7eb", "#1f2937"]
  }
];
