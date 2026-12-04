import Link from 'next/link';
import { correoContacto } from '../contenido';
import { meta } from '../meta';
import { Encabezado } from '../ui';

export const metadata=meta('Tratamiento de datos','Finalidad de los datos de contacto y canal de atención de Sterinova.','/privacidad');
export default function Privacidad() {
  return <section className="contenedor pagina">
    <Encabezado titulo="Tratamiento de datos" texto="Información para quienes consultan los servicios o envían una solicitud."/>
    {process.env.SOLICITUDES_HABILITADAS !== 'true' && <p>Versión de revisión. La política definitiva está pendiente de validación interna.</p>}
    <div className="doble">
      <section className="panel panel-alcance scroll-mt-4" id="datos-del-formulario" tabIndex={-1} aria-labelledby="finalidad-formulario">
        <h2 id="finalidad-formulario">Para qué usamos los datos del formulario</h2>
        <p>Los datos de contacto se solicitan para gestionar y responder tu consulta comercial. En el configurador, los datos del equipo ayudan a orientar la asesoría.</p>
        <p>Incluye únicamente información necesaria para la solicitud.</p>
      </section>
      <section className="panel panel-alcance">
        <h2>Consultas sobre tus datos</h2>
        <p>Puedes escribir a <a className="texto-link" href={'mailto:' + correoContacto}>{correoContacto}</a> para consultar cómo se tratan tus datos.</p>
        <Link href="/contacto" className="texto-link">Ver canales de contacto</Link>
      </section>
    </div>
  </section>;
}
