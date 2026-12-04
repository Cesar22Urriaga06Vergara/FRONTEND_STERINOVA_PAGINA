import type { MetadataRoute } from 'next';
import { sitio,indexable } from './contenido';
export default function robots():MetadataRoute.Robots {
  return {rules:{userAgent:'*',...(indexable?{allow:'/',disallow:'/api/'}:{disallow:'/'})},sitemap:sitio+'/sitemap.xml'};
}
