import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { enlaceWhatsApp, servicios } from './contenido';

export function Foto({src, alt, sizes, className = '', priority = false, fetchPriority}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fetchPriority?: 'high' | 'low';
}) {
  return <div className={'foto '+className}>
    <Image src={src} alt={alt} fill sizes={sizes} preload={priority}
      loading={fetchPriority === 'high' ? 'eager' : undefined} fetchPriority={fetchPriority}/>
  </div>;
}
export function Encabezado({titulo, texto, children}: {titulo:string; texto:string; children?:ReactNode}) {
  return <div className="encabezado encabezado-marca"><h1>{titulo}</h1><p>{texto}</p>{children}</div>;
}
export function CapacidadEto({ children }: { children?: ReactNode }) {
  return <div className="portada-capacidad">
    <dl>
      <dt>Capacidad instalada para esterilización con óxido de etileno</dt>
      <dd>21.300 L</dd>
    </dl>
    {children}
  </div>;
}

export function TarjetasServicios({ sizes }: { sizes: string }) {
  return <div className="rejilla servicios">{servicios.map((s, indice) => (
    <Link className="tarjeta servicio" href={'/servicios/' + s.slug} key={s.slug}>
      <div className="contenido-tarjeta">
        <h2>{s.slug === 'lavanderia-farmaceutica' ? 'Lavandería para dotación farmacéutica' : s.nombre}</h2>
        <p>{s.detalleDirectorio}</p>
        <span className="texto-link">{s.accionDirectorio} <span aria-hidden="true">→</span></span>
      </div>
      <Foto src={s.imagen} alt="" sizes={sizes} fetchPriority={indice === 0 ? 'high' : 'low'}/>
    </Link>
  ))}</div>;
}
export function ErrorCatalogo({ reintentar }: { reintentar?: string }) {
  return <div className="estado">
    <h2>Catálogo temporalmente indisponible</h2>
    <p>Puedes consultar un producto con nuestro equipo comercial.</p>
    <div className="acciones">
      {reintentar && <a href={reintentar} className="boton">Reintentar</a>}
      <a href={enlaceWhatsApp('Hola, Sterinova. Quisiera consultar un producto de su catálogo.')} className={reintentar ? 'boton secundario' : 'boton'}>Contactar a Sterinova</a>
    </div>
  </div>;
}

