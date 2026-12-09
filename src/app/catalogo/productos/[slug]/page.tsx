import Link from 'next/link';
import { notFound } from 'next/navigation';
import { apiGet, type Categoria, type Producto, type Resultados } from '../../../api';
import { guiaFamilias, sitio } from '../../../contenido';
import { anchosFoto } from '../../../fotos';
import { meta } from '../../../meta';
import { ErrorCatalogo, Foto } from '../../../ui';
import { obtenerGaleriaProducto } from '../../galerias';
import { CotizarMedida } from './cotizar-medida';
import { GaleriaProducto } from './galeria-producto';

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

type Props = { params: Promise<{ slug: string }> };

async function consultar(params: Props['params']) {
  const { slug } = await params;
  const r = await apiGet<Producto>('/productos/' + encodeURIComponent(slug));
  if (r.status === 404) notFound();
  return r.data;
}

export async function generateMetadata({ params }: Props) {
  const p = await consultar(params);
  return p
    ? meta(p.nombre, 'Ficha y solicitud de cotización de ' + p.nombre + '.', '/catalogo/productos/' + p.slug, p.imagen ?? undefined)
    : { title: 'Ficha no disponible' };
}

export default async function Ficha({ params }: Props) {
  const [p, categorias, listado] = await Promise.all([
    consultar(params),
    apiGet<Categoria[]>('/categorias'),
    apiGet<Resultados>('/productos?limite=50'),
  ]);
  if (!p) return <section className="contenedor pagina"><ErrorCatalogo /></section>;

  const familia = categorias.data?.find(x => x.slug === p.categoria);
  const guia = guiaFamilias[p.categoria];
  const fichaUrl = sitio + '/catalogo/productos/' + p.slug;
  const piloto = fichasDetalladas[p.slug];
  const imagenes = obtenerGaleriaProducto(p.slug, p.nombre, p.imagen);
  const relacionados = (listado.data?.items ?? [])
    .filter(item => item.categoria === p.categoria && item.slug !== p.slug)
    .slice(0, 4);

  const titulo = piloto?.titulo ?? p.nombre;
  const descripcion = piloto?.descripcion ?? guia?.uso ?? 'Dispositivo o insumo para procesos de esterilización.';

  return (
    <section className="contenedor pagina ficha-catalogo">
      <p className="migas">
        <Link href="/catalogo">Catálogo</Link>
        {familia && (
          <>
            {' / '}
            <Link href={'/catalogo/categorias/' + familia.slug}>{familia.nombre}</Link>
          </>
        )}
      </p>

      <div className={imagenes.length > 0 ? 'ficha-piloto ficha-piloto-con-foto' : 'ficha-piloto'}>
        <div className="ficha-piloto-titulo">
          {familia && (
            <p className="ficha-categoria-etiqueta">
              <Link href={'/catalogo/categorias/' + familia.slug}>{familia.nombre}</Link>
            </p>
          )}
          <h1>{titulo}</h1>
          {p.referencia && (
            <p className="ficha-piloto-referencia">
              {piloto?.etiquetaReferencia ?? 'Referencia'} <strong>{p.referencia}</strong>
            </p>
          )}
        </div>

        {imagenes.length > 0 && (
          <div className="ficha-piloto-foto-col">
            <GaleriaProducto imagenes={imagenes} nombre={titulo} />
          </div>
        )}

        <div className="ficha-piloto-detalle">
          <p>{descripcion}</p>
          {!piloto && guia?.consulta && (
            <p className="ficha-consulta-guia">{guia.consulta}</p>
          )}
          {piloto && piloto.datos.length > 0 && (
            <dl className="ficha-piloto-datos">
              {piloto.datos.map(({ etiqueta, valor }) => (
                <div key={etiqueta}>
                  <dt>{etiqueta}</dt>
                  <dd>{valor}</dd>
                </div>
              ))}
            </dl>
          )}
          <CotizarMedida
            producto={titulo}
            referencia={p.referencia}
            fichaUrl={fichaUrl}
            medidas={piloto?.medidas}
            etiqueta={piloto?.etiquetaMedida}
          />
          <p className="ficha-piloto-nota">
            Confirma disponibilidad, presentaciones y condiciones al cotizar con el equipo comercial.
          </p>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="ficha-relacionados" aria-labelledby="titulo-relacionados">
          <div className="ficha-relacionados-cabecera">
            <h2 id="titulo-relacionados">Productos relacionados</h2>
            {familia && (
              <Link className="texto-link" href={'/catalogo/categorias/' + familia.slug}>
                Ver toda la familia →
              </Link>
            )}
          </div>
          <div className="rejilla rejilla-relacionados">
            {relacionados.map(rel => (
              <Link className="tarjeta producto" href={'/catalogo/productos/' + rel.slug} key={rel.slug}>
                {rel.imagen && <Foto src={rel.imagen} alt="" sizes={anchosFoto.tarjetaCatalogo} />}
                <div className="contenido-tarjeta">
                  <h3 className="nombre-producto">{rel.nombre}</h3>
                  {rel.referencia && (
                    <p className="catalogo-referencia">
                      Ref. <strong>{rel.referencia}</strong>
                    </p>
                  )}
                  <span className="texto-link">
                    Ver ficha <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
