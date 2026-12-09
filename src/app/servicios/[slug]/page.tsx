import Link from 'next/link';
import { notFound } from 'next/navigation';
import { enlaceWhatsApp, servicios } from '../../contenido';
import { anchosFoto } from '../../fotos';
import { fotosGaleria } from '../../galeria/registro';
import { meta } from '../../meta';
import { CapacidadEto, Encabezado, Foto } from '../../ui';
import VideoLavanderia from '../../video-lavanderia';

type Props = { params: Promise<{slug: string}> };
const rutaConfigurador = '/servicios/equipos-para-centrales/configurador';

const perfilesEto = [
  {
    id: 'instituciones', titulo: 'Instituciones de salud', accion: 'Consultar compatibilidad',
    mensaje: 'Hola, Sterinova. Escribo desde una institución de salud. Quisiera consultar la compatibilidad de nuestra carga con el servicio de esterilización con EtO.',
    datos: ['Tipo de carga, materiales y empaque.', 'Cantidad o volumen estimado.', 'Fecha en que necesitas el servicio.'],
  },
  {
    id: 'fabricantes', titulo: 'Fabricantes y farmacéuticas', accion: 'Consultar por mi producto',
    mensaje: 'Hola, Sterinova. Escribo desde una empresa fabricante o farmacéutica. Quisiera evaluar el servicio de esterilización con EtO para nuestro producto y consultar la documentación o validación que aplica.',
    datos: ['Producto, materiales, presentación y empaque.', 'Volumen estimado y fecha requerida.', 'Requisitos de documentación o validación, si ya los tienes definidos.'],
  },
] as const;

const consultasVapor = [
  {
    id: 'vapor-programado',
    titulo: 'Atención programada',
    accion: 'Consultar atención programada',
    datos: ['Tipo de carga y volumen estimado.', 'Frecuencia y fecha prevista.', 'Indica si estás programando un mantenimiento de tu central.'],
    mensaje: 'Hola, Sterinova. Quisiera consultar atención programada para esterilización con vapor. Puedo informarles el tipo de carga, el volumen, la frecuencia y la fecha prevista.',
  },
  {
    id: 'vapor-contingencia',
    titulo: 'Contingencia o pico de demanda',
    accion: 'Consultar disponibilidad',
    datos: ['Tipo de carga y volumen pendiente.', 'Fecha en que necesitas el apoyo.', 'Indica si se trata de una falla de autoclave o un pico de demanda.'],
    mensaje: 'Hola, Sterinova. Quisiera consultar disponibilidad de esterilización con vapor por una contingencia o un pico de demanda. Puedo informarles el tipo de carga, el volumen pendiente y la fecha requerida.',
  },
] as const;

const nivelesLavanderia = [
  { titulo: 'Lavado convencional', uso: 'Uniformes y dotación para áreas no estériles.', entrega: 'Prendas organizadas según lo acordado para su uso.' },
  { titulo: 'Lavado especial', uso: 'Dotación con requisitos específicos de acondicionamiento.', entrega: 'Presentación y empaque según la prenda y los requisitos del área.' },
  { titulo: 'Lavado especial con esterilización', uso: 'Prendas para áreas limpias o estériles que requieren esterilización.', entrega: 'Dotación acondicionada y esterilizada según el alcance acordado.' },
] as const;

const consultaLavanderia = enlaceWhatsApp('Hola, Sterinova. Quisiera consultar opciones de lavandería para nuestra dotación farmacéutica. Puedo indicar el tipo de prenda, el área de uso, la cantidad y la frecuencia.');

function buscarServicio(slug: string) {
  const servicio = servicios.find(s => s.slug === slug);
  if (!servicio) notFound();
  return servicio;
}

export function generateStaticParams() {
  return servicios.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({params}: Props) {
  const s = buscarServicio((await params).slug);
  return meta(s.nombre, s.resumen, '/servicios/' + s.slug, s.imagen);
}

export default async function Servicio({params}: Props) {
  const s = buscarServicio((await params).slug);
  const equipos = s.slug === 'equipos-para-centrales';
  const eto = s.slug === 'esterilizacion-eto';
  const vapor = s.slug === 'esterilizacion-vapor';
  const lavanderia = s.slug === 'lavanderia-farmaceutica';
  const contacto = '/contacto?servicio=' + s.slug + '#solicitud-comercial';
  const fotoPrincipal = <Foto src={s.imagen} alt={s.alt} className="foto-panel foto-servicio-principal foto-instalacion" sizes={anchosFoto.fichaLateral}/>;

  return <section className="contenedor pagina">
    <p className="migas"><Link href="/servicios">Servicios</Link> / {s.corto}</p>
    <div className="detalle cabecera-vista cabecera-vista--marca">
      <Encabezado titulo={lavanderia ? 'Lavandería para dotación farmacéutica' : s.nombre} texto={vapor ? 'Apoyo para centrales durante mantenimientos, fallas de autoclave o picos de demanda' : s.resumen}>
        {lavanderia && <div className="acciones">
          <a className="boton" href="#consulta-lavanderia">Preparar mi consulta</a>
          <a className="boton secundario" href="#niveles-lavanderia">Comparar tipos de lavado</a>
        </div>}
        {equipos && <div className="acciones">
          <Link className="boton" href={rutaConfigurador}>Configurar un esterilizador</Link>
          <a className="boton secundario" href="#equipos-complementarios">Ver selladoras e incubadoras</a>
        </div>}
        {vapor && <div className="acciones">
          <a className="boton" href="#consulta-vapor">Consultar disponibilidad</a>
          <Link className="boton secundario" href="/calidad-y-certificaciones">Ver certificaciones</Link>
        </div>}
        {eto && <>
          <CapacidadEto/>
          <div className="acciones">
            <a className="boton" href="#consulta-eto">Preparar mi consulta</a>
            <Link className="boton secundario" href="/calidad-y-certificaciones">Ver certificaciones</Link>
          </div>
        </>}
      </Encabezado>
      {vapor ? <figure className="demo-foto-vapor">
        {fotoPrincipal}
        <figcaption>Operación de la puerta del esterilizador a vapor.</figcaption>
      </figure> : fotoPrincipal}
    </div>
    {eto ? <section className="seccion alcance-servicio scroll-mt-4" id="consulta-eto" aria-labelledby="consulta-eto-titulo" tabIndex={-1}>
      <h2 id="consulta-eto-titulo">Qué preparar para tu consulta</h2>
      <div className="opciones-consulta">
        {perfilesEto.map(perfil => <section key={perfil.id} className="panel panel-alcance opcion-consulta" aria-labelledby={perfil.id}>
          <h3 id={perfil.id} tabIndex={-1}>{perfil.titulo}</h3>
          <ul className="lista-clara">
            {perfil.datos.map(dato => <li key={dato}>{dato}</li>)}
          </ul>
          <a className="boton" href={enlaceWhatsApp(perfil.mensaje)}>{perfil.accion} por WhatsApp</a>
        </section>)}
      </div>
      <Link className="texto-link servicio-recurso" href="/recursos">Consultar recursos técnicos →</Link>
    </section> : vapor ? <section className="seccion alcance-servicio scroll-mt-4" id="consulta-vapor" aria-labelledby="consulta-vapor-titulo" tabIndex={-1}>
      <h2 id="consulta-vapor-titulo">Qué preparar para tu consulta</h2>
      <div className="opciones-consulta">
        {consultasVapor.map(consulta => <section key={consulta.id} className="panel panel-alcance opcion-consulta" aria-labelledby={consulta.id}>
          <h3 id={consulta.id}>{consulta.titulo}</h3>
          <ul className="lista-clara">
            {consulta.datos.map(dato => <li key={dato}>{dato}</li>)}
          </ul>
          <a className="boton" href={enlaceWhatsApp(consulta.mensaje)}>{consulta.accion} por WhatsApp</a>
        </section>)}
      </div>
      <Link className="texto-link servicio-recurso" href={contacto}>Enviar consulta por formulario →</Link>
    </section> : equipos ? <div className="seccion alcance-servicio equipos-recorridos">
      <div className="opciones-consulta">
        <section className="panel panel-alcance opcion-consulta" aria-labelledby="equipos-proyecto">
          <div>
            <h2 id="equipos-proyecto">Planea tu esterilizador</h2>
            <p>Si vas a instalar, renovar o ampliar tu central, prepara estos datos:</p>
          </div>
          <ul className="lista-clara">
            <li>Tipo de carga que necesitas procesar.</li>
            <li>Capacidad estimada o medidas del espacio disponible.</li>
            <li>Método de esterilización, si ya lo conoces.</li>
          </ul>
          <Link className="boton" href={rutaConfigurador}>Configurar un esterilizador</Link>
        </section>
        <section className="panel panel-alcance opcion-consulta scroll-mt-4" id="equipos-complementarios" aria-labelledby="equipos-complementarios-titulo" tabIndex={-1}>
          <h2 id="equipos-complementarios-titulo">Encuentra el equipo que buscas</h2>
          <p>Consulta las referencias de equipos para sellar empaques o leer controles biológicos compatibles.</p>
          <div className="acciones">
            <Link className="boton secundario" href="/catalogo/categorias/selladoras-para-papel-grado-medico">Ver selladoras</Link>
            <Link className="boton secundario" href="/catalogo/categorias/incubadoras-para-controles-biologicos">Ver incubadoras</Link>
          </div>
        </section>
      </div>
      <Link className="texto-link servicio-recurso" href={contacto}>Solicitar orientación sobre equipos →</Link>
    </div> : <>
      <section className="seccion alcance-servicio lavanderia-orientacion" aria-labelledby="niveles-lavanderia">
        <h2 className="scroll-mt-4" id="niveles-lavanderia" tabIndex={-1}>Tipos de lavado y entrega</h2>
        <p>Compara las opciones según la prenda, el área donde se usa y sus requisitos de acondicionamiento.</p>
        <ul className="niveles-lavanderia" role="list">
          {nivelesLavanderia.map(nivel => <li key={nivel.titulo}>
            <h3>{nivel.titulo}</h3>
            <dl>
              <dt>Para qué prendas</dt>
              <dd>{nivel.uso}</dd>
              <dt>Cómo se entregan</dt>
              <dd>{nivel.entrega}</dd>
            </dl>
          </li>)}
        </ul>
      </section>
      <section id="consulta-lavanderia" className="bloque-asesoria scroll-mt-4" aria-labelledby="consulta-lavanderia-titulo" tabIndex={-1}>
        <div>
          <h2 id="consulta-lavanderia-titulo">Qué preparar para tu consulta</h2>
          <ul className="lista-clara">
            <li>Tipo de prenda y área donde se usa.</li>
            <li>Cantidad aproximada y frecuencia del servicio.</li>
            <li>Requisitos de acondicionamiento, empaque o esterilización, si aplican.</li>
          </ul>
        </div>
        <div className="acciones">
          <a className="boton" href={consultaLavanderia}>Consultar por WhatsApp</a>
          <Link className="boton secundario" href={contacto}>Enviar consulta</Link>
        </div>
      </section>
      <VideoLavanderia/>
    </>}
    <div className="seccion galeria-servicio">
      <div className="seccion-cabecera">
        <h2>Instalaciones y equipos</h2>
        <Link className="texto-link" href={'/galeria?servicio=' + s.slug}>Ver galería del servicio</Link>
      </div>
      <div className="doble">
        {fotosGaleria.filter(foto => foto.servicio === s.slug && !foto.soloGaleria).map(foto =>
          <Foto key={foto.id} src={foto.src} alt={foto.alt} className="foto-panel foto-instalacion" sizes={anchosFoto.mitad}/>)}
      </div>
    </div>
    {eto && <div className="bloque-asesoria">
      <div><h2>¿Prefieres escribirnos por formulario?</h2><p>Comparte los detalles de tu carga o proyecto y te responderá el equipo comercial.</p></div>
      <Link className="boton" href={contacto}>Enviar consulta</Link>
    </div>}
  </section>;
}
