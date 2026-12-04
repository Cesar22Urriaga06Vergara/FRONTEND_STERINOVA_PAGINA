import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { apiGet, type Categoria, type Resultados } from '../api';
import { Encabezado, ErrorCatalogo, Foto } from '../ui';
import { guiaFamilias } from '../contenido';
import { anchosFoto } from '../fotos';

export type Filtros = { q?: string | string[]; categoria?: string | string[]; pagina?: string | string[] };

const ilustracionesFamilia: Record<string, string> = {
  'rollo-papel-grado-medico': '/media/marca/07-empaques.webp',
  'indicadores-biologicos': '/media/marca/08-monitoreo.webp',
};

const lineasCatalogo = [
  { nombre: 'Empaques', familias: ['rollo-papel-grado-medico', 'rollos-tyvek', 'tela-no-tejida-sms'] },
  { nombre: 'Monitoreo', familias: ['indicadores-quimicos', 'indicadores-biologicos', 'incubadoras-para-controles-biologicos'] },
] as const;

export async function Listado({filtros, slug}:{filtros:Filtros;slug?:string}) {
  const q=typeof filtros.q==='string'?filtros.q.trim().slice(0,100):'';
  const familiaSolicitada = slug || (typeof filtros.categoria === 'string' ? filtros.categoria : '');
  const pagina = typeof filtros.pagina === 'string' ? filtros.pagina : '1';
  const familias = await apiGet<Categoria[]>('/categorias');
  const seleccion = familias.data?.find(familia => familia.slug === familiaSolicitada);
  if (slug && familias.data && !seleccion) notFound();
  const familiaInvalida = Boolean(familias.data && familiaSolicitada && !seleccion);
  const categoria = seleccion?.slug ?? '';
  const resultado = familias.data
    ? await apiGet<Resultados>('/productos?' + new URLSearchParams({ q, categoria, pagina }))
    : null;
  const vistaFamilia = slug ? seleccion : undefined;
  const titulo = vistaFamilia?.nombre ?? 'Catálogo de insumos y equipos';
  const guia = vistaFamilia ? guiaFamilias[vistaFamilia.slug] : undefined;
  const ilustracion = vistaFamilia ? ilustracionesFamilia[vistaFamilia.slug] : undefined;
  const rutaListado = slug ? '/catalogo/categorias/' + slug : '/catalogo';
  const rutaSinBusqueda = categoria && !slug
    ? '/catalogo?' + new URLSearchParams({ categoria })
    : rutaListado;
  const linkPagina = (n: number) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (categoria && !slug) params.set('categoria', categoria);
    params.set('pagina', String(n));
    return rutaListado + '?' + params;
  };
  if (resultado?.data && !familiaInvalida && typeof filtros.pagina === 'string' &&
      Number(pagina) !== resultado.data.pagina) redirect(linkPagina(resultado.data.pagina));
  const nombresFamilias = new Map(familias.data?.map(familia => [familia.slug, familia.nombre]));
  const total = resultado?.data?.total;
  return <section className={vistaFamilia ? 'contenedor pagina listado-catalogo listado-familia' : 'contenedor pagina listado-catalogo'}>
    {vistaFamilia && <p className="migas"><Link href="/catalogo">← Volver al catálogo completo</Link></p>}
    <Encabezado titulo={titulo} texto={guia?.uso ?? 'Encuentra empaques, indicadores y equipos para esterilización.'}>
      {ilustracion && <Foto src={ilustracion} alt="" sizes="140px" className="familia-ilustracion"/>}
    </Encabezado>
    {familias.data && resultado?.data ? <>
      <form method="get" action={rutaListado} className="filtros" role="search" aria-label={vistaFamilia ? 'Buscar en esta familia' : 'Buscar en el catálogo'}>
        <label className="campo">{vistaFamilia ? 'Buscar en ' + vistaFamilia.nombre.toLocaleLowerCase('es-CO') : 'Producto o referencia'}
          <input name="q" type="search" placeholder={vistaFamilia ? 'Nombre o referencia' : 'Ej. cinta indicadora o CT10'} defaultValue={q} maxLength={100}/>
        </label>
        {!vistaFamilia && <label className="campo">Familia<select id="filtro-familia" name="categoria" defaultValue={seleccion?.slug||''}><option value="">Todas las familias</option>
          {familias.data.map(c=><option value={c.slug} key={c.slug}>{c.nombre}</option>)}</select></label>}
        <button className="boton" type="submit">Buscar</button>
      </form>
      {!slug && !familiaSolicitada && !q && resultado.data.pagina === 1 && (
        <nav className="catalogo-lineas" aria-label="Explorar por línea">
          {lineasCatalogo.map(linea => {
            const disponibles = linea.familias.filter(familia => nombresFamilias.has(familia));
            return disponibles.length > 0 && <details key={linea.nombre}>
              <summary>{linea.nombre}</summary>
              <ul role="list">
                {disponibles.map(familia => <li key={familia}>
                  <Link className="texto-link" href={'/catalogo/categorias/' + familia}>
                    {nombresFamilias.get(familia)}
                  </Link>
                </li>)}
              </ul>
            </details>;
          })}
        </nav>
      )}
      {familiaInvalida && <p className="catalogo-aviso">La familia solicitada no está disponible. Mostramos todas las familias.</p>}
      {vistaFamilia && <div className="familia-resultados acciones">
        <p className="catalogo-conteo">{total} {total === 1 ? 'producto' : 'productos'}</p>
        <Link className="texto-link" href="/catalogo#filtro-familia">Cambiar familia</Link>
      </div>}
      {(q || (seleccion && !vistaFamilia)) && <div className="catalogo-busqueda-activa acciones" aria-label="Filtros activos">
        {q && <p>Búsqueda: <strong>{q}</strong></p>}
        {seleccion && !vistaFamilia && <p>Familia: <strong>{seleccion.nombre}</strong></p>}
        {q && (!vistaFamilia || resultado.data.items.length > 0) && <Link className="texto-link" href={rutaSinBusqueda}>Limpiar búsqueda</Link>}
        {seleccion && !vistaFamilia && <Link className="texto-link" href="/catalogo">Quitar todos los filtros</Link>}
      </div>}
      {resultado.data.items.length ? <>
        {!vistaFamilia && <p className="catalogo-conteo">{total} {total === 1 ? 'producto' : 'productos'}</p>}
        <div className="rejilla rejilla-catalogo">{resultado.data.items.map((p, indice)=><Link className="tarjeta producto" href={'/catalogo/productos/'+p.slug} key={p.slug}>
          {p.imagen && <Foto src={p.imagen} alt="" sizes={anchosFoto.tarjetaCatalogo} fetchPriority={indice === 0 ? 'high' : 'low'}/>}
          <div className="contenido-tarjeta">
            <h2 className="nombre-producto">{p.nombre}</h2>
            {p.referencia && <p className="catalogo-referencia">Ref. <strong>{p.referencia}</strong></p>}
            {!vistaFamilia && <p className="catalogo-familia">{nombresFamilias.get(p.categoria) ?? 'Familia por confirmar'}</p>}
            <span className="texto-link">Ver ficha <span aria-hidden="true">→</span></span>
          </div>
        </Link>)}</div>
      </> : <div className="estado">
        <h2>{q ? 'No encontramos productos para «' + q + '»' : 'No hay productos para esta selección'}</h2>
        <p>Prueba con otro nombre o referencia.</p>
        <div className="acciones">
          {vistaFamilia && q && <Link className="boton" href={rutaSinBusqueda}>Limpiar búsqueda</Link>}
          <Link className={vistaFamilia && q ? 'boton secundario' : 'boton'} href="/catalogo">Ver catálogo completo</Link>
          <Link className="texto-link" href="/contacto#solicitud-comercial">Consultar a Comercial</Link>
        </div>
      </div>}
      {resultado.data.total>resultado.data.limite && <nav className="paginas" aria-label="Páginas del catálogo">
        {resultado.data.pagina>1 && <Link className="boton secundario" href={linkPagina(resultado.data.pagina-1)}>Anterior</Link>}
        <span>Página {resultado.data.pagina} de {Math.ceil(resultado.data.total/resultado.data.limite)}</span>
        {resultado.data.pagina*resultado.data.limite<resultado.data.total && <Link className="boton secundario" href={linkPagina(resultado.data.pagina+1)}>Siguiente</Link>}
      </nav>}
    </>:<ErrorCatalogo reintentar={linkPagina(Number(pagina) || 1)}/>}
  </section>;
}

