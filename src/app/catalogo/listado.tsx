import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet, type Categoria, type Resultados } from '../api';
import { Encabezado, ErrorCatalogo, Foto } from '../ui';
import { guiaFamilias } from '../contenido';
import { CatalogoInteractivo } from './catalogo-interactivo';

export type Filtros = { q?: string | string[]; categoria?: string | string[]; pagina?: string | string[] };

const ilustracionesFamilia: Record<string, string> = {
  'rollo-papel-grado-medico': '/media/marca/07-empaques.webp',
  'indicadores-biologicos': '/media/marca/08-monitoreo.webp',
};

export async function Listado({ filtros, slug }: { filtros: Filtros; slug?: string }) {
  const q = typeof filtros.q === 'string' ? filtros.q.trim().slice(0, 100) : '';
  const paginaInicial = Math.max(1, Math.floor(Number(typeof filtros.pagina === 'string' ? filtros.pagina : '1')) || 1);
  const familiaSolicitada = slug || (typeof filtros.categoria === 'string' ? filtros.categoria : '');
  const [familias, resultado] = await Promise.all([
    apiGet<Categoria[]>('/categorias'),
    apiGet<Resultados>('/productos?limite=50'),
  ]);
  const seleccion = familias.data?.find(familia => familia.slug === familiaSolicitada);
  if (slug && familias.data && !seleccion) notFound();
  const vistaFamilia = slug ? seleccion : undefined;
  const titulo = vistaFamilia?.nombre ?? 'Catálogo de insumos y equipos';
  const guia = vistaFamilia ? guiaFamilias[vistaFamilia.slug] : undefined;
  const ilustracion = vistaFamilia ? ilustracionesFamilia[vistaFamilia.slug] : undefined;

  return (
    <section className={vistaFamilia ? 'contenedor pagina listado-catalogo listado-familia' : 'contenedor pagina listado-catalogo'}>
      {vistaFamilia && <p className="migas"><Link href="/catalogo">← Volver al catálogo completo</Link></p>}
      <Encabezado titulo={titulo} texto={guia?.uso ?? 'Encuentra empaques, indicadores y equipos para esterilización.'}>
        {ilustracion && <Foto src={ilustracion} alt="" sizes="140px" className="familia-ilustracion" />}
      </Encabezado>
      {familias.data && resultado.data ? (
        <CatalogoInteractivo
          productos={resultado.data.items}
          familias={familias.data}
          busquedaInicial={q}
          categoriaInicial={seleccion?.slug ?? ''}
          paginaInicial={paginaInicial}
          vistaFamilia={vistaFamilia}
        />
      ) : (
        <ErrorCatalogo reintentar={slug ? '/catalogo/categorias/' + slug : '/catalogo'} />
      )}
    </section>
  );
}
