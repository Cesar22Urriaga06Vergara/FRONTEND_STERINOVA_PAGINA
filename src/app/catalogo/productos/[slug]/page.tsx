import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet, type Categoria, type Producto } from '../../../api';
import { enlaceWhatsApp, guiaFamilias, sitio } from '../../../contenido';
import { meta } from '../../../meta';
import { Encabezado, ErrorCatalogo, Foto } from '../../../ui';
import { anchosFoto } from '../../../fotos';
import { CotizarMedida } from './cotizar-medida';

// Presentaciones de consulta tomadas del formato comercial de Insumos.
const medidasPgm = ['5', '7,5', '10', '12', '15', '20', '25', '30', '35', '40', '50']
  .map(ancho => ancho + ' cm × 200 m');

const fichasDetalladas: Record<string, {
  titulo: string;
  descripcion: string;
  datos: ReadonlyArray<{ etiqueta: string; valor: string }>;
  medidas?: readonly string[];
  etiquetaMedida?: string;
  etiquetaReferencia?: string;
}> = {
  'rollos-pgm-plano': {
    titulo: 'Rollo plano de papel grado médico',
    descripcion: 'Empaque en rollo plano para preparar productos antes de la esterilización.',
    datos: [{ etiqueta: 'Marca', valor: 'Sterinova' }],
    medidas: medidasPgm,
  },
  'rollos-pgm-con-fuelle': {
    titulo: 'Rollo con fuelle de papel grado médico',
    descripcion: 'Empaque en rollo con fuelle. Elige el ancho y el fuelle para consultar la presentación.',
    datos: [{ etiqueta: 'Marca', valor: 'Sterinova' }],
    medidas: ['10 × 4', '15 × 5', '20 × 5', '25 × 6', '30 × 6', '35 × 6', '40 × 9']
      .map(medida => medida + ' cm × 100 m'),
  },
  'rollos-tyvek-para-esterilizacion': {
    titulo: 'Rollo Tyvek para esterilización',
    descripcion: 'Empaque en rollo. Consulta el ancho y la compatibilidad con el método de tu central.',
    datos: [{ etiqueta: 'Marca', valor: 'Sterinova' }],
    medidas: ['7,5', '10', '12', '15', '20', '25', '30', '35', '40'].map(ancho => ancho + ' cm × 100 m'),
  },
  'bolsas-precortadas-grado-medico': {
    titulo: 'Bolsas precortadas de grado médico',
    descripcion: 'Consulta el formato plano o con fuelle y la medida que necesita tu operación.',
    datos: [{ etiqueta: 'Marca', valor: 'Sterinova' }],
    etiquetaMedida: 'Formato y medida de la bolsa',
    medidas: [
      ...['50 × 120', '150 × 170', '150 × 280', '200 × 260', '250 × 280', '250 × 300', '250 × 350',
        '300 × 300', '300 × 400', '300 × 480', '400 × 490', '400 × 520', '400 × 560', '500 × 770']
        .map(medida => 'Plana · ' + medida + ' mm'),
      'Con fuelle · 400 × 710 mm',
    ],
  },
  'indicador-biologico-peroxido-de-hidrogeno-bt96': {
    titulo: 'Indicador biológico para peróxido de hidrógeno',
    descripcion: 'Referencia Terragene Bionova para el monitoreo de esterilización con peróxido de hidrógeno.',
    datos: [
      { etiqueta: 'Lectura indicada por el fabricante', valor: '30 minutos' },
    ],
  },
  'integrador-quimico-para-eto-it12': {
    titulo: 'Integrador químico para óxido de etileno',
    descripcion: 'Referencia Terragene Integron para el monitoreo de esterilización con EtO.',
    datos: [{ etiqueta: 'Tipo de indicador', valor: 'Integrador químico tipo 5' }],
  },
  'rollo-de-cinta-indicadora-oxido-de-etileno-ct10': {
    titulo: 'Cinta indicadora para óxido de etileno',
    descripcion: 'Cinta testigo para el monitoreo de procesos de esterilización.',
    datos: [
      { etiqueta: 'Método', valor: 'Óxido de etileno (EtO)' },
      { etiqueta: 'Presentación', valor: 'Rollo de 50 m' },
    ],
  },
  'selladora-automatica-kmn-100l': {
    titulo: 'Selladora automática',
    descripcion: 'Selladora con alimentación automática para papel grado médico y Tyvek.',
    datos: [],
    etiquetaReferencia: 'Modelo',
  },
};

type Props={params:Promise<{slug:string}>};
async function consultar(params:Props['params']){
  const {slug}=await params;
  const r=await apiGet<Producto>('/productos/'+encodeURIComponent(slug));
  if(r.status===404) notFound();
  return r.data;
}

export async function generateMetadata({params}:Props){
  const p=await consultar(params);
  return p ? meta(p.nombre,'Ficha y solicitud de cotización de '+p.nombre+'.','/catalogo/productos/'+p.slug,p.imagen??undefined) : {title:'Ficha no disponible'};
}

export default async function Ficha({params}:Props) {
  const [p, categorias]=await Promise.all([consultar(params),apiGet<Categoria[]>('/categorias')]);
  if(!p) return <section className="contenedor pagina"><ErrorCatalogo/></section>;
  const familia=categorias.data?.find(x=>x.slug===p.categoria);
  const guia = guiaFamilias[p.categoria];
  const ficha=sitio+'/catalogo/productos/'+p.slug;
  const mensaje='Hola, quiero cotizar '+p.nombre+(p.referencia?' (referencia '+p.referencia+')':'')+'. Ficha: '+ficha;
  const piloto = fichasDetalladas[p.slug];
  if (piloto) {
    const opciones = piloto.medidas?.map(medida => ({
      medida,
      enlace: enlaceWhatsApp('Hola, quiero cotizar ' + piloto.titulo + ' (' + medida + '). Ficha: ' + ficha),
    }));
    return <section className="contenedor pagina ficha-catalogo">
      <p className="migas"><Link href="/catalogo">Catálogo</Link>{familia && <> / <Link href={'/catalogo/categorias/' + familia.slug}>{familia.nombre}</Link></>}</p>
      <div className={p.imagen ? 'ficha-piloto ficha-piloto-con-foto' : 'ficha-piloto'}>
        <div className="ficha-piloto-titulo">
          <h1>{piloto.titulo}</h1>
          {p.referencia && <p className="ficha-piloto-referencia">{piloto.etiquetaReferencia ?? 'Referencia'} <strong>{p.referencia}</strong></p>}
        </div>
        {p.imagen && <Foto src={p.imagen} alt={p.nombre} sizes={anchosFoto.fichaCatalogo}
          className="ficha-piloto-foto" priority/>}
        <div className="ficha-piloto-detalle">
          <p>{piloto.descripcion}</p>
          {piloto.datos.length > 0 && <dl className="ficha-piloto-datos">
            {piloto.datos.map(({ etiqueta, valor }) => <div key={etiqueta}>
              <dt>{etiqueta}</dt><dd>{valor}</dd>
            </div>)}
          </dl>}
          {opciones ? <CotizarMedida opciones={opciones} etiqueta={piloto.etiquetaMedida}/> : <a className="boton" href={enlaceWhatsApp(mensaje)}>Cotizar por WhatsApp</a>}
          <p className="ficha-piloto-nota">Confirma disponibilidad y condiciones al cotizar.</p>
        </div>
      </div>
      {familia && <Link className="texto-link" href={'/catalogo/categorias/' + familia.slug}>Ver más productos de esta familia →</Link>}
    </section>;
  }
  return <section className="contenedor pagina ficha-catalogo">
    <p className="migas"><Link href="/catalogo">Catálogo</Link>{familia && <> / <Link href={'/catalogo/categorias/'+familia.slug}>{familia.nombre}</Link></>}</p>
    <Encabezado titulo={p.nombre} texto={familia?.nombre??'Dispositivo para esterilización'}>
      {guia && <p className="ficha-aplicacion"><strong>Aplicación de la familia.</strong> {guia.uso}</p>}
      <div className="acciones ficha-cotizacion">
        {p.referencia && <p className="catalogo-referencia ficha-referencia">Referencia <strong>{p.referencia}</strong></p>}
        <a className="boton" href={enlaceWhatsApp(mensaje)}>Cotizar por WhatsApp</a>
      </div>
    </Encabezado>
    <div className={p.imagen ? 'detalle producto ficha-cuerpo' : 'ficha-cuerpo'}>
      {p.imagen && <Foto src={p.imagen} alt={p.nombre} sizes={anchosFoto.fichaCatalogo}/>}
      <div className="panel">
        <h2>Qué confirmar al cotizar</h2>
        {guia && <p>{guia.consulta}</p>}
        <p>Consulta las presentaciones disponibles y solicita la ficha técnica de esta referencia al equipo comercial.</p>
      </div>
    </div>
    {familia && <Link className="texto-link" href={'/catalogo/categorias/'+familia.slug}>Ver más productos de esta familia →</Link>}
  </section>;
}

