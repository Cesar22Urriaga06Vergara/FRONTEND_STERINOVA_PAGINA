import Link from 'next/link';
import { recursos } from '../contenido';
import { meta } from '../meta';
import { Encabezado, Foto } from '../ui';
import { anchosFoto } from '../fotos';
export const metadata=meta('Recursos técnicos','Artículos sobre esterilización y selección del servicio.','/recursos');
export default function Recursos(){return <section className="contenedor pagina"><Encabezado titulo="Recursos técnicos" texto="Información para preparar una consulta sobre esterilización."/><div className="rejilla">{recursos.map(r=><Link className="tarjeta" key={r.slug} href={'/recursos/'+r.slug}><Foto src={r.imagen} alt="" sizes={anchosFoto.tarjeta}/><div className="contenido-tarjeta"><h2>{r.titulo}</h2><p>{r.resumen}</p></div></Link>)}</div></section>;}
