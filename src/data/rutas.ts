// Rutas de las páginas de proyecto, P4 va detrás de P1 porque es su interfaz
export const rutas = {
  p1: { href: '/proyectos/zgr-goods-receipt/', nombre: 'zgr-goods-receipt', etiqueta: 'P1' },
  p4: { href: '/proyectos/fiori-goods-receipt/', nombre: 'fiori-goods-receipt', etiqueta: 'P4' },
  p2: { href: '/proyectos/cap-lot-traceability/', nombre: 'cap-lot-traceability', etiqueta: 'P2' },
  p3: { href: '/proyectos/cpi-expiry-alerts/', nombre: 'cpi-expiry-alerts', etiqueta: 'P3' },
};
export type ClaveProyecto = keyof typeof rutas;
export const ordenProyectos: ClaveProyecto[] = ['p1', 'p4', 'p2', 'p3'];
