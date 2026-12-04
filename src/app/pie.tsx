import Image from 'next/image';
import Link from 'next/link';
import { SellosCertificacion } from './certificacion';
import { correoContacto, enlaceWhatsApp, sedes, telefonos } from './contenido';

export function Pie() {
  return <footer className="pie">
    <div className="contenedor">
      <div className="pie-grid">
        <section className="pie-identidad" aria-label="Marca y certificaciones">
          <div className="pie-marca-panel">
            <Link className="marca-pie" href="/" aria-label="Sterinova · Inicio">
              <Image src="/brand/sterinova.png" width={950} height={270} alt="Sterinova, aseguramiento en esterilización" sizes="174px"/>
            </Link>
            <div className="pie-certificaciones">
              <SellosCertificacion sizes="128px"/>
            </div>
          </div>
          <p className="pie-respaldo">Sistemas de gestión ISO 9001 e ISO 13485.</p>
          <ul className="pie-redes" aria-label="Redes sociales de Sterinova">
            <li>
              <a href="https://www.facebook.com/profile.php?id=61572570583856" aria-label="Sterinova en Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor">
                  <path d="M22 12.06a10 10 0 1 0-11.56 9.88V15h-2.54v-2.94h2.54V9.82c0-2.54 1.5-3.95 3.82-3.95 1.1 0 2.25.2 2.25.2v2.48h-1.27c-1.25 0-1.64.78-1.64 1.57v1.94h2.8L15.95 15H13.6v6.94A10 10 0 0 0 22 12.06Z"/>
                </svg>
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/sterinovacol/" aria-label="Sterinova en Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
            </li>
          </ul>
        </section>
        <nav aria-labelledby="pie-soluciones">
          <h2 id="pie-soluciones">Soluciones</h2>
          <ul className="pie-enlaces">
            <li><Link href="/">Inicio</Link></li>
            <li><Link href="/servicios">Servicios</Link></li>
            <li><Link href="/catalogo">Catálogo</Link></li>
            <li><Link href="/recursos">Recursos técnicos</Link></li>
          </ul>
        </nav>
        <nav aria-labelledby="pie-empresa">
          <h2 id="pie-empresa">Empresa</h2>
          <ul className="pie-enlaces">
            <li><Link href="/quienes-somos">Quiénes somos</Link></li>
            <li><Link href="/calidad-y-certificaciones">Calidad y certificaciones</Link></li>
            <li><Link href="/galeria">Galería</Link></li>
            <li><Link href="/contacto">Contacto y sedes</Link></li>
            <li><Link href="/privacidad">Tratamiento de datos</Link></li>
          </ul>
        </nav>
        <section className="pie-contacto" aria-labelledby="pie-contacto">
          <h2 id="pie-contacto">Contacto directo</h2>
          <address>
            <ul className="pie-enlaces pie-canales">
              <li><a href={enlaceWhatsApp()}>WhatsApp comercial</a></li>
              <li><a href={telefonos.fijo.href}>{telefonos.fijo.texto}</a></li>
              <li><a href={telefonos.movil.href}>{telefonos.movil.texto}</a></li>
              <li><a href={'mailto:' + correoContacto}>{correoContacto}</a></li>
            </ul>
          </address>
        </section>
        <section aria-labelledby="pie-sedes">
          <h2 id="pie-sedes">Sedes en Bogotá</h2>
          <dl className="pie-direcciones">
            {sedes.map(({nombre, direccion, mapa}) => <div key={nombre}>
              <dt>{nombre}</dt>
              <dd><a href={mapa} aria-label={nombre + ', ' + direccion + ', ver en Google Maps'}>{direccion}</a></dd>
            </div>)}
          </dl>
        </section>
      </div>
      <p className="pie-legal">© {new Date().getFullYear()} Sterinova S.A.S. · Todos los derechos reservados.</p>
    </div>
  </footer>;
}
