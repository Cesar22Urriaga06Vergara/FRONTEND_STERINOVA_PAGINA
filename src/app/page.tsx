import type { Metadata } from 'next';
import Link from 'next/link';
import { CarruselRespaldo } from './carrusel-respaldo';
import { enlaceWhatsApp } from './contenido';
import { anchosFoto } from './fotos';
import { PestanasServicios } from './pestanas-servicios';
import { Foto } from './ui';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return <>
    <section className="portada">
      <div className="contenedor portada-grid">
        <div className="portada-texto">
          <span className="eyebrow-marca">Esterilización e insumos · Bogotá</span>
          <h1>Esterilización y soluciones para centrales</h1>
          <p>Esterilización con vapor y óxido de etileno, lavandería farmacéutica, equipos e insumos para clínicas y fabricantes.</p>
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

    <PestanasServicios />

    <section className="respaldo-inicio" aria-labelledby="operacion-titulo">
      <div className="contenedor respaldo-interior">
        <div className="seccion-encabezado">
          <span className="eyebrow-sutil">¿Por qué elegirnos?</span>
          <h2 id="operacion-titulo">Cómo respaldamos tu operación</h2>
        </div>
        <CarruselRespaldo />
        <div className="acciones">
          <Link className="boton secundario" href="/calidad-y-certificaciones">Calidad y certificaciones</Link>
          <Link className="texto-link respaldo-enlace" href="/quienes-somos">Conoce nuestra operación <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>

    <section className="contenedor seccion" aria-labelledby="titulo-cierre-inicio">
      <div className="cierre-soluciones">
        <div>
          <h2 id="titulo-cierre-inicio">¿Tienes dudas sobre qué servicio elegir?</h2>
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
