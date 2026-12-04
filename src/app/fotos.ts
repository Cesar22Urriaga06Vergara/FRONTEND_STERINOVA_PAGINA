// Anchos de las cuadrículas y los paneles de globals.css, incluidos márgenes y bordes.
// Usar calc() para los vw internos mantiene las variantes pequeñas en el srcset de Next.
export const anchosFoto = {
  portada: '(max-width: 700px) calc(100vw - 34px), calc((min(calc(100vw - 56px), 1220px) - clamp(24px, calc(4vw), 64px)) * 0.5122 - 2px)',
  servicioInicio: '(max-width: 700px) calc(100vw - 34px), calc((min(calc(100vw - 56px), 1220px) - 38px) / 3)',
  directorio: '(max-width: 520px) clamp(72px, calc(21vw), 104px), (max-width: 700px) calc((100vw - 34px) * 0.4), (max-width: 800px) calc((100vw - 58px) * 0.4), calc((min(calc(100vw - 56px), 1220px) - 20px) * 0.2)',
  tarjeta: '(max-width: 400px) calc(100vw - 34px), (max-width: 700px) calc((100vw - 47px) / 2), calc((min(calc(100vw - 56px), 1220px) - 38px) / 3)',
  tarjetaCatalogo: '(max-width: 700px) clamp(72px, calc(23vw), 104px), calc((min(calc(100vw - 56px), 1220px) - 38px) / 3)',
  mitad: '(max-width: 700px) calc(100vw - 32px), calc((min(calc(100vw - 56px), 1220px) - 32px) / 2)',
  panel: '(max-width: 700px) calc(100vw - 78px), calc((min(calc(100vw - 56px), 1220px) - 124px) / 2)',
  fichaPrincipal: '(max-width: 700px) calc(100vw - 32px), calc((min(calc(100vw - 56px), 1220px) - 24px) * 0.5349)',
  fichaCatalogo: '(max-width: 310px) calc(100vw - 34px), (max-width: 700px) 276px, calc((min(calc(100vw - 56px), 1220px) - 24px) * 0.5349 - 2px)',
  fichaLateral: '(max-width: 700px) calc(100vw - 32px), calc((min(calc(100vw - 56px), 1220px) - clamp(18px, calc(3.5vw), 42px)) / 2.15)',
  galeriaTarjeta: '(max-width: 700px) calc((100vw - 44px) / 2), calc((min(calc(100vw - 56px), 1220px) - 48px) / 4)',
  galeriaLavanderia: '(max-width: 700px) calc((100vw - 44px) / 2), calc((min(calc(100vw - 56px), 1220px) - 32px) / 3)',
  visor: '(max-width: 884px) calc(100vw - 58px), 826px',
} as const;
