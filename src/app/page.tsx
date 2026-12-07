import type { Metadata } from 'next';
import Link from 'next/link';
import { enlaceWhatsApp } from './contenido';
import { anchosFoto } from './fotos';
import { CapacidadEto, Foto } from './ui';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const accesos = [
  { titulo: 'Necesito apoyo para mi central', detalle: 'Consulta disponibilidad de vapor si tienes un mantenimiento, una falla o un pico de demanda.', href: '/servicios/esterilizacion-vapor' },
  { titulo: 'Busco esterilizar un producto', detalle: 'Revisa qué servicio consultar según el material, el empaque y la carga.', href: '/servicios' },
  { titulo: 'Busco insumos o equipos', detalle: 'Busca empaques, indicadores y equipos por familia o referencia.', href: '/catalogo' },
] as const;

export default function Home() {
  return <>
    <section className="portada">
      <div className="contenedor portada-grid">
        <div className="portada-texto">
          <span className="eyebrow-marca">ISO 9001 · ISO 13485 · Bogotá</span>
          <h1>Esterilización y soluciones para centrales</h1>
          <p>Esterilización con vapor y óxido de etileno, lavandería farmacéutica, equipos e insumos para clínicas y fabricantes.</p>
          <CapacidadEto>
            <Link className="texto-link" href="/servicios/esterilizacion-eto">Conoce nuestro servicio de EtO <span aria-hidden="true">→</span></Link>
          </CapacidadEto>
          <div className="acciones">
            <a className="boton" href={enlaceWhatsApp()}>Solicitar asesoría</a>
            <Link className="boton secundario" href="/servicios">Ver servicios</Link>
          </div>
        </div>
        <Foto src="/media/marca/01-operacion.webp" alt="Operario con protección respiratoria frente al panel de un esterilizador" className="portada-foto" sizes={anchosFoto.portada} priority/>
      </div>
    </section>

    <section className="banda-cifras" aria-label="Cifras de respaldo operativo">
      <div className="contenedor">
        <dl className="cifras-grid">
          <div className="cifra-item">
            <dd>21.300 L</dd>
            <dt>Capacidad instalada para esterilización con óxido de etileno</dt>
          </div>
          <div className="cifra-item">
            <dd>14.900</dd>
            <dt>Entregas realizadas en 2024</dt>
          </div>
          <div className="cifra-item">
            <dd>ISO 9001 · 13485</dd>
            <dt>Sistemas de gestión de calidad y dispositivos médicos</dt>
          </div>
        </dl>
      </div>
    </section>

    <section className="respaldo-inicio" aria-labelledby="operacion-titulo">
      <div className="contenedor respaldo-interior">
        <div className="seccion-encabezado">
          <span className="eyebrow-sutil">Respaldo operativo</span>
          <h2 id="operacion-titulo">Cómo respaldamos tu operación</h2>
        </div>
        <ul className="respaldo-fortalezas" role="list">
          <li>
            <span className="icono-fortaleza" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m13 6 6 6-6 6" />
              </svg>
            </span>
            <h3>Flujos unidireccionales</h3>
            <p>Separamos el recorrido del producto estéril y del no estéril.</p>
          </li>
          <li>
            <span className="icono-fortaleza" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v3" /><path d="M12 18v3" /><path d="M3 12h3" /><path d="M18 12h3" /><circle cx="12" cy="12" r="4" />
              </svg>
            </span>
            <h3>Ventilación mecánica y filtración HEPA</h3>
            <p>Las áreas de acondicionamiento cuentan con ventilación mecánica y filtración HEPA.</p>
          </li>
          <li>
            <span className="icono-fortaleza" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <h3>Monitoreo por CCTV</h3>
            <p>Monitoreamos áreas críticas para apoyar el control operativo y la trazabilidad.</p>
          </li>
        </ul>
        <div className="acciones">
          <Link className="boton secundario" href="/calidad-y-certificaciones">Calidad y certificaciones</Link>
          <Link className="texto-link respaldo-enlace" href="/quienes-somos">Conoce nuestra operación <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>

    <section className="contenedor seccion demo-soluciones" id="elige-solucion" aria-labelledby="titulo-soluciones">
      <div className="seccion-encabezado">
        <span className="eyebrow-sutil">Rutas rápidas</span>
        <h2 id="titulo-soluciones">¿Qué necesitas para tu operación?</h2>
      </div>
      <ul className="rejilla demo-accesos" role="list">
        {accesos.map(({titulo, detalle, href}) => <li key={href}>
          <Link className="demo-acceso" href={href}>
            <h3>{titulo}</h3>
            <p>{detalle}</p>
            <span className="demo-acceso-flecha" aria-hidden="true">Explorar →</span>
          </Link>
        </li>)}
      </ul>
      <div className="cierre-soluciones">
        <div>
          <h3>¿Tienes dudas sobre qué servicio elegir?</h3>
          <p>Describe tu carga, tu dotación o el proyecto de tu central.</p>
        </div>
        <div className="acciones">
          <Link className="boton boton-acento" href="/contacto#solicitud-comercial">Cuéntanos qué necesitas</Link>
          <Link className="texto-link cierre-link-claro" href="/recursos">Ver recursos técnicos</Link>
        </div>
      </div>
    </section>
  </>;
}
