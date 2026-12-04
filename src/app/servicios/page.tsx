import Link from 'next/link';
import { meta } from '../meta';
import { anchosFoto } from '../fotos';
import { Encabezado, TarjetasServicios } from '../ui';

export const metadata = meta(
  'Servicios',
  'Esterilización con óxido de etileno y vapor, lavandería farmacéutica y equipos para centrales.',
  '/servicios',
);

export default function Servicios() {
  return <section className="contenedor pagina directorio-servicios">
    <Encabezado titulo="Servicios" texto="Consulta opciones para esterilizar una carga, procesar dotación farmacéutica o equipar tu central."/>
    <TarjetasServicios sizes={anchosFoto.directorio}/>
    <section className="cierre-soluciones" aria-labelledby="orientacion-servicios">
      <div>
        <h2 id="orientacion-servicios">¿Necesitas ayuda para elegir?</h2>
        <p>Describe tu carga, tu dotación o el proyecto de tu central.</p>
      </div>
      <div className="acciones">
        <Link className="boton" href="/contacto#solicitud-comercial">Solicitar orientación</Link>
        <Link className="texto-link" href="/catalogo">Ver empaques e insumos de monitoreo</Link>
      </div>
    </section>
  </section>;
}
