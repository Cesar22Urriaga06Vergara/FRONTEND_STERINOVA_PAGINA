import type { MetadataRoute } from 'next';
import { recursos, servicios, sitio } from './contenido';
import { apiGet, type Categoria, type Resultados } from './api';

export const dynamic='force-dynamic';

export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const [categorias,productos]=await Promise.all([apiGet<Categoria[]>('/categorias'),apiGet<Resultados>('/productos?limite=50')]);
  return ['/', '/servicios','/catalogo','/contacto','/quienes-somos','/calidad-y-certificaciones','/galeria','/privacidad','/recursos',
    '/servicios/equipos-para-centrales/configurador',
    ...servicios.map(s=>'/servicios/'+s.slug),
    ...recursos.map(r=>'/recursos/'+r.slug),
    ...(categorias.data??[]).map(c=>'/catalogo/categorias/'+c.slug),
    ...(productos.data?.items??[]).map(p=>'/catalogo/productos/'+p.slug),
  ].map(path=>({url:sitio+path}));
}
