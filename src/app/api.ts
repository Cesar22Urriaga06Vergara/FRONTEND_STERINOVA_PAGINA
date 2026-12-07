import { categorias, productos } from './catalog.data';

export type Categoria = { slug: string; nombre: string };
export type Producto = { slug: string; nombre: string; categoria: string; referencia: string | null; imagen: string | null };
export type Resultados = { items: Producto[]; total: number; pagina: number; limite: number };

function normalizar(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function buscarProductos(params: URLSearchParams): Resultados {
  const q = params.get('q') ?? undefined;
  const categoria = params.get('categoria') ?? undefined;
  const pagina = params.get('pagina') ?? undefined;
  const limite = params.get('limite') ?? undefined;

  const buscado = normalizar(typeof q === 'string' ? q.trim().slice(0, 100) : '');
  const palabras = buscado.match(/[a-z0-9]+/g) ?? [];
  const codigo = palabras.join('');
  const paginaSolicitada = Math.max(1, Math.floor(Number(pagina)) || 1);
  const porPagina = Math.min(50, Math.max(1, Math.floor(Number(limite)) || 12));
  const exactas: Producto[] = [];
  const parciales: Producto[] = [];

  for (const producto of productos) {
    if (categoria && producto.categoria !== categoria) continue;
    const referencia = normalizar(producto.referencia ?? '').replace(/[^a-z0-9]/g, '');
    const texto = normalizar([producto.nombre, producto.referencia].join(' '))
      .replace(/oxido de etileno/g, 'oxido de etileno eto');
    if (codigo && referencia === codigo) exactas.push(producto);
    else if (!buscado || (palabras.length && palabras.every(palabra => texto.includes(palabra)))) parciales.push(producto);
  }

  const coincidencias = [...exactas, ...parciales];
  const paginaActual = Math.min(paginaSolicitada, Math.max(1, Math.ceil(coincidencias.length / porPagina)));
  const offset = (paginaActual - 1) * porPagina;
  return {
    items: coincidencias.slice(offset, offset + porPagina),
    total: coincidencias.length,
    pagina: paginaActual,
    limite: porPagina,
  };
}

export async function apiGet<T>(path: string): Promise<{ status: number; data: T | null }> {
  const url = new URL(path, 'http://local');
  const pathname = url.pathname.replace(/\/$/, '');

  if (pathname === '/categorias') {
    return { status: 200, data: categorias as T };
  }

  if (pathname === '/productos') {
    return { status: 200, data: buscarProductos(url.searchParams) as T };
  }

  if (pathname.startsWith('/productos/')) {
    const slug = decodeURIComponent(pathname.slice('/productos/'.length));
    const slugActual = slug === 'control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96'
      ? 'indicador-biologico-peroxido-de-hidrogeno-bt96'
      : slug;
    const producto = productos.find(p => p.slug === slugActual) ?? null;
    if (!producto) return { status: 404, data: null };
    return { status: 200, data: producto as T };
  }

  return { status: 404, data: null };
}
