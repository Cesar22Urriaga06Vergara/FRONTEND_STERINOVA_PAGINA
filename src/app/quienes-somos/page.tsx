import Link from 'next/link';
import { CarruselOperacion } from '../carrusel-operacion';
import { sedes } from '../contenido';
import { meta } from '../meta';
import { Encabezado, Foto } from '../ui';
import { anchosFoto } from '../fotos';
import { fotosGaleria, imagenPortafolio } from '../galeria/registro';

const fotosOperacion = fotosGaleria.filter(foto =>
  ['operacion-eto', 'exterior-sede', 'manejo-dotacion'].includes(foto.id),
);

export const metadata = meta('Quiénes somos','Conoce el equipo, la misión, la visión y las sedes de Sterinova en Bogotá.','/quienes-somos','/media/marca/06-equipo.webp');

export default function Empresa() {
  const [primeraFoto, ...otrasFotos] = fotosOperacion;
  return <section className="contenedor pagina">
    <div className="detalle cabecera-vista cabecera-vista--marca">
      <Encabezado titulo="Quiénes somos" texto="Desde Bogotá prestamos servicios de esterilización a instituciones de salud, fabricantes y empresas farmacéuticas. También suministramos insumos y equipos para sus centrales.">
        <Link className="texto-link" href="/galeria?categoria=equipo-humano">Conoce al equipo en la galería</Link>
      </Encabezado>
      <Foto src="/media/marca/06-equipo.webp" alt="Personal de Sterinova reunido frente a la sede, con los vehículos al fondo" className="foto-panel foto-equipo-empresa" sizes={anchosFoto.fichaLateral}/>
    </div>
    <div className="doble seccion">
      <section className="panel panel-alcance">
        <h2>Misión</h2>
        <p>Aportamos valor a los productos de nuestros clientes mediante servicios de esterilización y la comercialización de dispositivos médicos. Trabajamos con tecnología adecuada y cumplimos los requisitos del producto, del cliente y de la regulación aplicable.</p>
        <small>D-GQ-01</small>
      </section>
      <section className="panel panel-alcance">
        <h2>Visión</h2>
        <p>Para 2028, aspiramos a liderar los servicios de esterilización para los sectores de salud y farmacéutico en Colombia. Buscamos ofrecer diversos métodos de esterilización y ser un aliado de nuestros grupos de interés mediante una gestión integrada y socialmente responsable.</p>
        <small>D-GQ-02</small>
      </section>
    </div>
    {primeraFoto && <section className="doble bloque-operacion seccion" aria-labelledby="operacion-empresa">
      <div>
        <h2 id="operacion-empresa">Nuestra operación</h2>
        <ul className="lista-clara mb-4">
          <li>Filtración HEPA en áreas de acondicionamiento.</li>
          <li>Flujos separados para producto estéril y no estéril.</li>
          <li>Seguimiento de los ciclos de esterilización.</li>
        </ul>
        <Link className="texto-link" href="/galeria">Explorar la galería</Link>
      </div>
      <CarruselOperacion fotos={[primeraFoto, ...otrasFotos]}/>
    </section>}
    <div className="doble bloque-operacion seccion">
      <Foto src="/media/empresa-operacion.jpg" alt="Integrantes de Sterinova revisan documentos en una sala de reuniones" className="foto-panel foto-apaisada" sizes={anchosFoto.mitad}/>
      <section>
        <h2>Valores corporativos</h2>
        <ul className="lista-clara">
          <li>Transparencia</li>
          <li>Puntualidad en las entregas</li>
          <li>Diligencia</li>
          <li>Adaptabilidad</li>
        </ul>
      </section>
    </div>
    <div className="doble seccion">
      <section className="panel panel-alcance">
        <h2>Sedes en Bogotá</h2>
        <ul className="lista-clara mb-4">
          {sedes.map(sede => <li key={sede.nombre}><strong>{sede.nombre}</strong> · {sede.direccion}</li>)}
        </ul>
        <Link className="texto-link" href="/contacto">Ver mapas y canales de atención</Link>
      </section>
      <section className="panel panel-alcance">
        <h2>Calidad y certificaciones</h2>
        <p>Consulta nuestra política, los objetivos de calidad y el alcance de las certificaciones.</p>
        <Link className="boton secundario" href="/calidad-y-certificaciones">Ver calidad y certificaciones</Link>
      </section>
    </div>
    <div className="doble bloque-operacion seccion">
      <div>
        <h2>Portafolio de Sterinova</h2>
        <p>Esterilización, lavandería farmacéutica, equipos e insumos para centrales.</p>
        <Link className="texto-link" href="/servicios">Ver servicios</Link>
      </div>
      <Foto src={imagenPortafolio.src} alt={imagenPortafolio.alt} className="foto-panel foto-portafolio" sizes={anchosFoto.mitad}/>
    </div>
  </section>;
}
