import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { indexable, sitio } from './contenido';
import Nav from './nav';
import { Pie } from './pie';
import './globals.css';

const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '700 800',
  variable: '--fuente-titulos',
  display: 'swap',
  preload: false,
});

const sourceSans = localFont({
  src: './fonts/source-sans-3-latin.woff2',
  weight: '400 700',
  variable: '--fuente-texto',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(sitio),
  icons: { icon: '/brand/icono.png' },
  title: { default: 'Sterinova | Esterilización y dispositivos médicos', template: '%s | Sterinova' },
  description: 'Servicios de esterilización, lavandería farmacéutica, equipos y dispositivos médicos en Bogotá.',
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: 'website', siteName: 'Sterinova', locale: 'es_CO', images: [{ url: '/media/marca/10-social.webp', width: 1200, height: 630, alt: 'Sterinova. Esterilización y soluciones para centrales.' }] },
};

export default function RootLayout({children}:{children:ReactNode}) {
  return <html lang="es-CO" className={`${archivo.variable} ${sourceSans.variable}`}><body>
    <a className="salto" href="#contenido">Ir al contenido</a>
    <Nav/>
    <main id="contenido" tabIndex={-1}>{children}</main>
    <Pie/>
  </body></html>;
}

