import Link from 'next/link';
import { Formulario } from '../../../solicitud-form';
import { meta } from '../../../meta';
import { Encabezado, Foto } from '../../../ui';
import { anchosFoto } from '../../../fotos';

export const metadata = meta('Configurar esterilizador','Comparte los requisitos de un esterilizador para recibir asesoría.','/servicios/equipos-para-centrales/configurador');
export default function Configurador() {
  return <section className="contenedor pagina"><p className="migas"><Link href="/servicios/equipos-para-centrales">Equipos para centrales</Link> / Configurador</p>
    <Encabezado titulo="Configura tu esterilizador" texto="Comparte los datos de tu proyecto para recibir asesoría sobre el equipo."/>
    <div className="doble">
      <aside className="panel panel-alcance configurador-apoyo">
        <h2>Qué preparar</h2>
        <ul className="lista-clara mb-4">
          <li><strong>Capacidad o espacio:</strong> indica los litros estimados o las medidas disponibles, con sus unidades.</li>
          <li><strong>Carga e instalación:</strong> anota el tipo de carga y las restricciones del espacio en «Información adicional».</li>
          <li><strong>Decisiones pendientes:</strong> elige «Por definir» en método, puertas o automatización si necesitas orientación.</li>
        </ul>
        <Foto src="/media/marca/05-equipos.webp" alt="Equipamiento para centrales de esterilización" className="foto-panel foto-instalacion" sizes={anchosFoto.panel}/>
      </aside>
      <Formulario/>
    </div>
  </section>;
}

