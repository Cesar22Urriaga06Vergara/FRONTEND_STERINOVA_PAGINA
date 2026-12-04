import Link from 'next/link';
import { notFound } from 'next/navigation';
import { recursos } from '../../contenido';
import { meta } from '../../meta';
import { Encabezado, Foto } from '../../ui';
import { anchosFoto } from '../../fotos';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return recursos.map(({slug})=>({slug}));}
async function recurso(params:Props['params']) {
  const {slug}=await params;
  const r=recursos.find(x=>x.slug===slug);
  if(!r) notFound();
  return r;
}
export async function generateMetadata({params}:Props){const r=await recurso(params);return meta(r.titulo,r.resumen,'/recursos/'+r.slug,r.imagen);}
export default async function Articulo({params}: Props) {
  const r = await recurso(params);
  return <article className="contenedor pagina">
    <p className="migas"><Link href="/recursos">Recursos técnicos</Link></p>
    <Encabezado titulo={r.titulo} texto={r.resumen}/>
    <div className="doble">
      <section className="panel panel-alcance">
        <h2>Qué incluir en tu consulta</h2>
        <ul className="lista-clara">
          {r.puntos.map(punto => <li key={punto}>{punto}</li>)}
        </ul>
        <Link className="boton mt-4" href="/servicios/esterilizacion-eto#consulta-eto">Consultar el servicio de EtO</Link>
      </section>
      <Foto src={r.imagen} alt="" className="foto-panel foto-apaisada" sizes={anchosFoto.mitad}/>
    </div>
  </article>;
}
