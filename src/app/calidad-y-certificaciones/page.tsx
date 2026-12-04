import { correoContacto } from '../contenido';
import { meta } from '../meta';
import { Encabezado, Foto } from '../ui';
import { SellosCertificacion } from '../certificacion';

export const metadata = meta(
  'Calidad y certificaciones',
  'Consulta la política, los objetivos de calidad y las certificaciones regulatorias y de gestión de Sterinova.',
  '/calidad-y-certificaciones',
);

function correoDocumentacion(certificado?: string) {
  const asunto = certificado ? 'Solicitud de certificado ' + certificado : 'Solicitud de documentación y certificados';
  return 'mailto:' + correoContacto + '?subject=' + encodeURIComponent(asunto);
}

export default function CalidadYCertificaciones() {
  return <section className="contenedor pagina">
    <Encabezado titulo="Calidad y certificaciones" texto="Consulta el alcance de nuestras certificaciones">
      <nav className="acciones" aria-label="En esta página">
        <a className="boton" href="#certificaciones">Ver certificaciones</a>
        <a className="boton secundario" href="#documentacion">Solicitar documentación</a>
      </nav>
    </Encabezado>

    <section className="scroll-mt-4" id="certificaciones" tabIndex={-1}>
      <h2>Certificaciones</h2>
      <div className="doble">
        <section className="panel panel-alcance">
          <h3>Certificados regulatorios</h3>
          <ul className="lista-clara">
            <li><strong>CCS</strong> · Certificado de Condiciones Sanitarias
              <div><a className="texto-link" href={correoDocumentacion('CCS')}>Solicitar CCS</a></div>
            </li>
            <li><strong>CCAA</strong> · Certificado de Capacidad de Almacenamiento y Acondicionamiento
              <div><a className="texto-link" href={correoDocumentacion('CCAA')}>Solicitar CCAA</a></div>
            </li>
          </ul>
        </section>
        <section className="panel panel-alcance">
          <h3>Certificaciones de sistemas de gestión</h3>
          <dl className="text-[var(--muted)] [&_dt]:font-bold [&_dd+dt]:mt-3">
            <dt>ISO 13485</dt>
            <dd>Esterilización industrial de dispositivos médicos y comercialización de dispositivos médicos destinados al monitoreo y empaque en procesos de esterilización.
              <div><a className="texto-link" href={correoDocumentacion('ISO 13485')}>Solicitar ISO 13485</a></div>
            </dd>
            <dt>ISO 9001</dt>
            <dd>Esterilización industrial de dispositivos médicos y de materias primas de los sectores farmacéutico y cosmético. Incluye la comercialización de dispositivos médicos destinados al monitoreo y empaque en procesos de esterilización.
              <div><a className="texto-link" href={correoDocumentacion('ISO 9001')}>Solicitar ISO 9001</a></div>
            </dd>
          </dl>
        </section>
      </div>
    </section>
    <section id="documentacion" className="bloque-asesoria mt-6 scroll-mt-4" aria-labelledby="documentacion-titulo" tabIndex={-1}>
      <div>
        <h2 id="documentacion-titulo">Documentación para evaluar a Sterinova</h2>
        <p>Indica qué certificado o servicio necesitas para consultar el alcance y la vigencia de la documentación aplicable.</p>
        <a className="boton mt-4" href={correoDocumentacion()}>Solicitar por correo</a>
      </div>
      <div className="w-36 max-w-full"><SellosCertificacion sizes="144px"/></div>
    </section>
    <div className="doble seccion">
      <section className="panel panel-alcance scroll-mt-4" id="politica-de-calidad">
        <h2>Política de calidad</h2>
        <p>Prestamos servicios de esterilización para productos médico-quirúrgicos y envases farmacéuticos, y comercializamos dispositivos médicos.</p>
        <p>Nos comprometemos a atender los requisitos, las necesidades y las expectativas de nuestros clientes. Para ello, disponemos de los recursos físicos y humanos necesarios, cumplimos los requisitos legales y trabajamos para mantener un sistema de gestión eficaz y en mejora continua.</p>
      </section>
      <section className="panel panel-alcance scroll-mt-4" id="objetivos-de-calidad">
        <h2>Objetivos de calidad</h2>
        <ul className="lista-clara">
          <li>Satisfacer las necesidades y expectativas de nuestros clientes.</li>
          <li>Mantener el compromiso con la calidad y la eficacia del sistema de gestión.</li>
          <li>Impulsar la mejora continua de la organización.</li>
        </ul>
      </section>
    </div>

    <div className="demo-ilustracion-calidad">
      <Foto src="/media/marca/09-trazabilidad.webp" alt="" sizes="220px" className="foto-panel"/>
    </div>
  </section>;
}
