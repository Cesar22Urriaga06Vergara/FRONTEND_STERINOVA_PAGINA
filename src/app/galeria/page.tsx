import Image from 'next/image';
import Link from 'next/link';
import { servicios } from '../contenido';
import { anchosFoto } from '../fotos';
import { meta } from '../meta';
import VideoLavanderia from '../video-lavanderia';
import FiltroServicio from './filtro-servicio';
import PestanasGaleria from './pestanas';
import { categoriasFotos, fotosGaleria, imagenPortafolio } from './registro';
import VisorGaleria from './visor';

export const metadata = meta('Galería', 'Conoce las instalaciones, la operación, los equipos y el equipo humano de Sterinova.', '/galeria');

const categorias = [
  { slug: 'todas', nombre: 'Todas' },
  ...categoriasFotos,
  { slug: 'lavanderia', nombre: 'Lavandería' },
] as const;

const servicioLavanderia = 'lavanderia-farmaceutica';
const fotosDestacadas = ['operacion-eto', 'operacion-vapor', 'manejo-dotacion', 'sala-central'];

function urlGaleria(categoria: string, servicio: string, foto?: string) {
  const consulta = new URLSearchParams({ categoria });
  if (servicio) consulta.set('servicio', servicio);
  if (foto) consulta.set('foto', foto);
  return '/galeria?' + consulta;
}

export default async function Galeria({ searchParams }: PageProps<'/galeria'>) {
  const filtros = await searchParams;
  const servicio = servicios.find(opcion => opcion.slug === filtros.servicio)?.slug ?? '';
  const seleccion = fotosGaleria.find(foto => foto.id === filtros.foto && (!servicio || foto.servicio === servicio));
  const categoriaFoto = seleccion?.id === imagenPortafolio.id ? 'todas'
    : seleccion?.lectura ? 'lavanderia' : seleccion?.categoria;
  const categoria = categorias.find(opcion => opcion.slug === filtros.categoria)?.slug
    ?? categoriaFoto ?? 'todas';
  const lavanderia = categoria === 'lavanderia';
  const mostrarVideo = lavanderia && (!servicio || servicio === servicioLavanderia);

  const filtradas = fotosGaleria.filter(foto => {
    if (servicio && foto.servicio !== servicio) return false;
    if (lavanderia) return foto.servicio === servicioLavanderia && Boolean(foto.lectura);
    if (foto.lectura) return categoria === 'todas' && foto.id === imagenPortafolio.id;
    return categoria === 'todas' || foto.categoria === categoria;
  });
  const fotos = categoria === 'todas' ? [
    ...fotosDestacadas.flatMap(id => filtradas.filter(foto => foto.id === id)),
    ...filtradas.filter(foto => !fotosDestacadas.includes(foto.id)),
  ] : filtradas;

  if (seleccion) return <section className="contenedor pagina">
    <Link className="texto-link" href={urlGaleria(fotos.includes(seleccion) ? categoria : categoriaFoto ?? categoria, servicio)}>
      Volver a la galería
    </Link>
    <h1 className="galeria-titulo-ampliado encabezado-marca">{seleccion.titulo}</h1>
    <Image className="galeria-foto-ampliada" src={seleccion.src} alt={seleccion.alt}
      width={seleccion.ancho} height={seleccion.alto} sizes={anchosFoto.visor}/>
    <p>{seleccion.alt}</p>
    {seleccion.lectura?.map(parrafo => <p key={parrafo}>{parrafo}</p>)}
  </section>;

  const pestanas = categorias.map(opcion => ({
    ...opcion,
    href: urlGaleria(opcion.slug, opcion.slug === 'lavanderia' && servicio !== servicioLavanderia ? '' : servicio),
  }));

  return <section className="contenedor pagina galeria-compacta" aria-labelledby="galeria-titulo">
    <h1 className="encabezado-marca" id="galeria-titulo">Galería</h1>
    <div className="galeria-barra">
      <PestanasGaleria opciones={pestanas} activa={categoria}/>
      <div className="galeria-filtros">
        <FiltroServicio categoria={categoria} servicio={servicio}
          opciones={lavanderia ? servicios.filter(opcion => opcion.slug === servicioLavanderia) : servicios}/>
        {servicio && <Link className="texto-link" href={urlGaleria(categoria, '')} scroll={false}>Limpiar filtro</Link>}
      </div>
    </div>

    {categorias.map(({ slug }) => {
      const activo = slug === categoria;
      return <div key={slug} id={'galeria-panel-' + slug} role="tabpanel"
        aria-labelledby={'galeria-tab-' + slug} hidden={!activo}>
        {activo && <VisorGaleria fotos={fotos}>
          <p className="sr-only" role="status">{fotos.length} {fotos.length === 1 ? 'imagen' : 'imágenes'}</p>
          {fotos.length || mostrarVideo ? <ul className={lavanderia ? 'galeria-cuadricula galeria-cuadricula-lavanderia' : 'galeria-cuadricula'}>
            {mostrarVideo && <li><VideoLavanderia compacto/></li>}
            {fotos.map(foto => <li key={foto.id}>
              <a className="galeria-enlace" data-foto={foto.id} href={urlGaleria(categoria, servicio, foto.id)}
                aria-label={'Ampliar foto: ' + foto.tituloCorto}>
                <span className="galeria-miniatura">{lavanderia
                  ? <Image src={foto.src} alt="" width={foto.ancho} height={foto.alto} sizes={anchosFoto.galeriaLavanderia}/>
                  : <Image src={foto.src} alt="" fill sizes={anchosFoto.galeriaTarjeta}/>}</span>
                <span className="galeria-titulo-tarjeta">{foto.tituloCorto}</span>
              </a>
            </li>)}
          </ul> : <div className="estado">
            <h2>No hay imágenes para esta combinación</h2>
            <p>Selecciona otra pestaña o cambia el servicio.</p>
          </div>}
        </VisorGaleria>}
      </div>;
    })}
  </section>;
}
