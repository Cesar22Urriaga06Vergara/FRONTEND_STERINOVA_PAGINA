import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { enlaceWhatsApp, indexable, sitio } from './contenido';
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
    <a
      className="whatsapp-flotante"
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Sterinova por WhatsApp"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="currentColor">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42Zm-8.46 18.32h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
      </svg>
      <span>WhatsApp</span>
    </a>
  </body></html>;
}

