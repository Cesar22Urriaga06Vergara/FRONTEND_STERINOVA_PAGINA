import galeriasJson from '../../../public/media/productos/galerias.json';

export type ImagenGaleria = {
  src: string;
  alt: string;
};

// Mapeo explícito entre slugs locales de catalog.data.ts y los identificadores del inventario galerias.json
const aliasInventario: Record<string, string> = {
  'indicador-biologico-peroxido-de-hidrogeno-bt96':
    'control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96',
};

const porProducto = new Map<string, string[]>(
  galeriasJson.map(entry => [
    entry.product,
    entry.images.map(img => `/media/productos/${img.file}`),
  ]),
);

const etiquetasAltPorProducto: Record<string, readonly string[]> = {
  'rollos-pgm-plano': [
    'Vista del empaque de Rollos PGM Plano',
    'Fotografía de los Rollos PGM Plano',
    'Tabla de tamaños y cantidades por caja de Rollos PGM Plano',
  ],
};

export function obtenerGaleriaProducto(
  slug: string,
  nombre: string,
  portadaFallback?: string | null,
): ImagenGaleria[] {
  const clave = aliasInventario[slug] ?? slug;
  const rutas = porProducto.get(clave);

  if (!rutas || rutas.length === 0) {
    return portadaFallback ? [{ src: portadaFallback, alt: nombre }] : [];
  }

  const alts = etiquetasAltPorProducto[slug];
  return rutas.map((src, indice) => ({
    src,
    alt: alts?.[indice] ?? `${nombre} — imagen ${indice + 1} de ${rutas.length}`,
  }));
}
