# alcaan16.es · Portfolio SAP ABAP Developer

Código fuente del portfolio de Ángel Alférez Castro: sitio estático construido con Astro que
reúne cuatro proyectos SAP sobre un mismo hilo funcional (recepción → lote → FEFO → alerta de
caducidad) y la trayectoria de ocho años en industria cárnica que hay detrás.

🌐 **[alcaan16.es](https://alcaan16.es)**

## Proyectos que muestra

| Proyecto                                                                   | Qué es                                                                                            |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [`zgr-goods-receipt`](https://github.com/alcaan16/zgr-goods-receipt)       | RAP managed BO sobre SAP BTP: recepción de mercancía con lote y doble unidad de medida            |
| [`fiori-goods-receipt`](https://github.com/alcaan16/fiori-goods-receipt)   | Fiori Elements: interfaz de la entrada de mercancía, contra una réplica en CAP del servicio de P1 |
| [`cap-lot-traceability`](https://github.com/alcaan16/cap-lot-traceability) | CAP: trazabilidad de lote con consumo FEFO                                                        |
| [`cpi-expiry-alerts`](https://github.com/alcaan16/cpi-expiry-alerts)       | Integration Suite: alertas de caducidad conectadas a la recepción                                 |

## Stack

- [Astro 7](https://astro.build/) con `output: static`: HTML generado en build, sin framework de JS en runtime
- TypeScript
- CSS propio con variables de diseño, sin framework de utilidades
- `@astrojs/sitemap`: sitemap.xml generado en build
- `sharp` para optimización de imágenes

## Sistema de diseño: Obsidian × Joule

Fondo casi negro, tipografía Inter (texto) y JetBrains Mono (datos técnicos), un único acento violeta
y un resplandor suave solo detrás del hero. El ámbar queda reservado para el ticket de báscula y los
avisos. Con `prefers-reduced-motion` se paran el brillo del titular y el flujo del diagrama.

## Estructura

- `/`: portada corta (hero con el ticket, cifras, tarjetas de proyecto, certificaciones y stack,
  trayectoria, proyectos web y contacto).
- `/proyectos/fiori-goods-receipt/`, `/proyectos/zgr-goods-receipt/`, `/proyectos/cap-lot-traceability/`, `/proyectos/cpi-expiry-alerts/`:
  una página por proyecto, con la columna Kg/pieza interactiva en P4, simulador FEFO en P2 y el iFlow con y sin fallo en P3.
- Los enlaces antiguos `alcaan16.es/#p1`, `#p2` y `#p3` redirigen a la página de cada proyecto.

## Desarrollo local

Usa pnpm, impuesto por `preinstall`: no funciona con npm ni yarn:

```bash
pnpm install
pnpm dev       # servidor local
pnpm build     # build estático de producción
pnpm preview   # sirve el build de producción en local
pnpm check     # comprobación de tipos de Astro
```

Requiere Node ≥ 22.13 (lo fija `engines` en `package.json`).

## Imagen social

`public/og.png` es una captura del hero a 1200×630. Hay que regenerarla cuando cambie el hero:

```bash
pnpm build              # build con el hero nuevo
node scripts/og.mjs     # captura con Edge o Chrome sin interfaz y escribe public/og.png
pnpm build              # segundo build, para que dist/ incluya la imagen nueva
```

El script espera a que acabe la animación del ticket. Si el navegador no está en una ruta
habitual, indícalo con la variable `BROWSER` (ruta completa al ejecutable de Edge o Chrome).

---

📧 angelalferezcastro@gmail.com · 💼 [linkedin.com/in/alcaan-dev](https://linkedin.com/in/alcaan-dev)
