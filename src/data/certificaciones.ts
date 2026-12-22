// Certificaciones SAP.
export interface Certificacion {
  codigo: string;
  nombre: string;
  anio: string;
  // Opcional: Joule Studio todavía no tiene proyecto propio publicado.
  proyecto?: { etiqueta: string; ancla: string };
}

export const certificaciones: Certificacion[] = [
  {
    codigo: 'C_ABAPD',
    nombre: 'SAP Certified Associate · Back-End Developer, ABAP Cloud',
    anio: '2026',
    proyecto: { etiqueta: 'P1 · zgr-goods-receipt', ancla: '/proyectos/zgr-goods-receipt/' },
  },
  {
    codigo: 'C_CPE',
    nombre: 'SAP Certified Associate · Backend Developer, SAP Cloud Application Programming Model',
    anio: '2026',
    proyecto: { etiqueta: 'P2 · cap-lot-traceability', ancla: '/proyectos/cap-lot-traceability/' },
  },
  {
    codigo: 'C_CPI',
    nombre: 'SAP Certified Associate · Integration Developer',
    anio: '2026',
    proyecto: { etiqueta: 'P3 · cpi-expiry-alerts', ancla: '/proyectos/cpi-expiry-alerts/' },
  },
  {
    codigo: 'C_FIORD',
    nombre: 'SAP Certified Associate · Fiori Application Developer',
    anio: '2026',
    proyecto: {
      etiqueta: 'P4 · fiori-goods-receipt',
      ancla: 'https://github.com/alcaan16/fiori-goods-receipt',
    },
  },
  {
    codigo: 'C_JSD',
    nombre: 'SAP Certified · Joule Studio Developer',
    anio: '2026',
  },
];

export const certificacionesFormato =
  'Las tres primeras en formato System-Based Assessment: no son tipo test, se resuelven ejecutando tareas en un sistema SAP en vivo. SAP retiró la opción múltiple del C_ABAPD en la versión 2601 (2026). La de Fiori usa un formato distinto: una entrevista con una IA, de pregunta y respuesta. La de Joule Studio es un examen práctico: crear agentes de IA y skills con Joule Studio sobre SAP BTP y defenderlos en un roleplay con un avatar de IA.';

export const certificacionesNota =
  'Las cuatro primeras, cada una con un proyecto publicado detrás. Joule Studio todavía no tiene proyecto propio.';
