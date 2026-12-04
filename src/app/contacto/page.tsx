import Link from 'next/link';
import { meta } from '../meta';
import { Encabezado } from '../ui';
import { correoContacto, enlaceWhatsApp, sedes, servicios, telefonos } from '../contenido';
import { Formulario } from '../solicitud-form';

export const metadata = meta('Contacto','Encuentra las sedes y los canales de atención de Sterinova en Bogotá.','/contacto','/media/equipo-humano.jpg');
export default async function Contacto({ searchParams }: { searchParams: Promise<{ servicio?: string | string[] }> }) {
  const { servicio } = await searchParams;
  const servicioInicial = servicios.find(opcion => opcion.slug === servicio)?.slug ?? '';
  return <section className="contenedor pagina pagina-contacto">
    <Encabezado titulo="Contacto" texto="Encuentra el canal para cotizar, entregar producto o solicitar documentación."/>
    <nav className="acciones mb-6" aria-label="Motivos de contacto">
      <a className="boton secundario" href="#solicitud-comercial">Cotizaciones y asesoría</a>
      <a className="boton secundario" href="#sedes-bogota">Recepción de producto y sedes</a>
      <Link className="boton secundario" href="/calidad-y-certificaciones#documentacion">Solicitar certificados</Link>
    </nav>
    <section className="contacto-atencion" aria-labelledby="atencion-comercial">
      <div>
        <h2 className="scroll-mt-4" id="atencion-comercial" tabIndex={-1}>Atención comercial</h2>
        <p>Consulta servicios, equipos e insumos para tu operación.</p>
        <a className="boton" href={enlaceWhatsApp()}>Hablar con Comercial por WhatsApp</a>
      </div>
      <dl className="contacto-canales">
        <div><dt>Teléfono fijo</dt><dd><a className="texto-link" href={telefonos.fijo.href}>{telefonos.fijo.texto}</a></dd></div>
        <div><dt>Correo electrónico</dt><dd><a className="texto-link" href={'mailto:' + correoContacto}>{correoContacto}</a></dd></div>
      </dl>
    </section>
    <section className="seccion scroll-mt-4" id="solicitud-comercial" aria-labelledby="titulo-solicitud-comercial">
      <h2 id="titulo-solicitud-comercial">Solicitar asesoría</h2>
      <Formulario origen="contacto" servicioInicial={servicioInicial}/>
    </section>
    <section className="contacto-sedes" aria-labelledby="sedes-bogota">
      <h2 className="scroll-mt-4" id="sedes-bogota" tabIndex={-1}>Sedes en Bogotá</h2>
      <ul className="contacto-sedes-lista">
        {sedes.map(({nombre, direccion, mapa}) => <li key={nombre}>
          <h3>{nombre}</h3>
          <p>{direccion}</p>
          <a className="texto-link" href={mapa} aria-label={'Ver en Google Maps: ' + nombre}>Ver en Google Maps <span aria-hidden="true">↗</span></a>
        </li>)}
      </ul>
    </section>
  </section>;
}
