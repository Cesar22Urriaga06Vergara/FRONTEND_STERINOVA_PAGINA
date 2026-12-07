'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SellosCertificacion } from './certificacion';
import { useRef, useState } from 'react';

const enlaces = [
  { href: '/', texto: 'Inicio' },
  { href: '/servicios', texto: 'Servicios' },
  { href: '/catalogo', texto: 'Catálogo' },
  { href: '/quienes-somos', texto: 'Quiénes somos' },
  { href: '/galeria', texto: 'Galería' },
  { href: '/contacto', texto: 'Contacto' },
];

export default function Nav() {
  const [menuAbierto, setMenu] = useState(false);
  const hamburguesa = useRef<HTMLButtonElement>(null);
  const ruta = usePathname();
  const cerrar = () => setMenu(false);
  const links = enlaces.map(({ href, texto }) => {
    const activa = ruta === href || (href !== '/' && ruta.startsWith(href + '/'));
    const clase = [activa && 'nav-activa', href === '/contacto' && 'nav-contacto'].filter(Boolean).join(' ');
    return <Link key={href} href={href} onClick={cerrar} className={clase || undefined}
      aria-current={ruta === href ? 'page' : undefined}>{texto}</Link>;
  });

  return <header className="cabecera">
    <div
      className="contenedor cabecera-interior"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuAbierto) {
          cerrar();
          hamburguesa.current?.focus();
        }
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) cerrar(); }}
    >
      <div className="identidad">
      <Link className="marca" href="/" onClick={cerrar} aria-label="Sterinova · Inicio">
        <Image
          src="/brand/sterinova.png" width={950} height={270} alt="Sterinova"
          sizes="(max-width: 700px) clamp(113px, calc(36vw), 160px), (max-width: 1024px) 154px, 208px"
        />
      </Link>
      <SellosCertificacion/>
      </div>
      <button
        className="menu-movil" type="button" ref={hamburguesa}
        aria-expanded={menuAbierto} aria-controls="navegacion"
        onClick={() => setMenu(!menuAbierto)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          {menuAbierto ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6l-12 12" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
        <span>{menuAbierto ? 'Cerrar' : 'Menú'}</span>
      </button>
      <nav id="navegacion" aria-label="Navegación principal" className={menuAbierto ? 'nav abierto' : 'nav'}>
        {links}
      </nav>
      <noscript>
        <nav className="nav-respaldo" aria-label="Navegación principal">{links}</nav>
      </noscript>
    </div>
  </header>;
}

