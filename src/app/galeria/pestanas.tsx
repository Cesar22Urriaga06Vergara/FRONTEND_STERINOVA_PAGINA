'use client';

import Link from 'next/link';
import type { KeyboardEvent } from 'react';

export default function PestanasGaleria({ opciones, activa }: {
  opciones: readonly { slug: string; nombre: string; href: string }[];
  activa: string;
}) {
  function navegar(event: KeyboardEvent<HTMLDivElement>) {
    const pestanas = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('[role=tab]'));
    const indice = pestanas.findIndex(pestana => pestana === event.target);
    if (indice < 0) return;
    switch (event.key) {
      case 'ArrowRight':
        pestanas[(indice + 1) % pestanas.length].focus();
        break;
      case 'ArrowLeft':
        pestanas[(indice + pestanas.length - 1) % pestanas.length].focus();
        break;
      case 'Home':
        pestanas[0].focus();
        break;
      case 'End':
        pestanas.at(-1)?.focus();
        break;
      case ' ':
        pestanas[indice].click();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return <div role="tablist" aria-label="Categorías de la galería" className="galeria-pestanas" onKeyDown={navegar}>
    {opciones.map(({ slug, nombre, href }) => <Link role="tab" key={slug} id={'galeria-tab-' + slug}
      aria-selected={slug === activa} aria-controls={'galeria-panel-' + slug}
      tabIndex={slug === activa ? 0 : -1} href={href} scroll={false} prefetch={false}>{nombre}</Link>)}
  </div>;
}
