// Rutas de las páginas de proyecto, en el orden del hilo P1 → P2 → P3
export const rutas = {
  p1: { href: '/proyectos/zgr-goods-receipt/', nombre: 'zgr-goods-receipt', etiqueta: 'P1' },
  p2: { href: '/proyectos/cap-lot-traceability/', nombre: 'cap-lot-traceability', etiqueta: 'P2' },
  p3: { href: '/proyectos/cpi-expiry-alerts/', nombre: 'cpi-expiry-alerts', etiqueta: 'P3' },
};
export type ClaveProyecto = keyof typeof rutas;
export const ordenProyectos: ClaveProyecto[] = ['p1', 'p2', 'p3'];
