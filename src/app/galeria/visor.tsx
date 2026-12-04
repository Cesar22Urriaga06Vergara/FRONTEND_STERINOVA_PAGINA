'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { anchosFoto } from '../fotos';
import type { FotoGaleria } from './registro';

export default function VisorGaleria({ fotos, children }: {
  fotos: readonly FotoGaleria[];
  children: ReactNode;
}) {
  const [indice, setIndice] = useState<number | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);
  const origen = useRef<HTMLAnchorElement>(null);
  const foto = indice === null ? null : fotos[indice];
  const mover = (paso: number) => {
    setIndice(actual => actual === null ? null : (actual + paso + fotos.length) % fotos.length);
  };

  function abrir(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const enlace = event.target.closest<HTMLAnchorElement>('a[data-foto]');
    const posicion = fotos.findIndex(item => item.id === enlace?.dataset.foto);
    const modal = dialogo.current;
    if (!enlace || posicion < 0 || !modal || typeof modal.showModal !== 'function') return;

    event.preventDefault();
    origen.current = enlace;
    setIndice(posicion);
    modal.showModal();
  }

  function alCerrar() {
    setIndice(null);
    origen.current?.focus({ preventScroll: true });
    origen.current = null;
  }

  function usarTeclado(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'Tab') {
      const botones = event.currentTarget.querySelectorAll('button');
      const primero = botones[0];
      const ultimo = botones[botones.length - 1];
      if (event.shiftKey && document.activeElement === primero) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primero.focus();
      }
    } else if (fotos.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      mover(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return <>
    <div onClick={abrir}>{children}</div>
    <dialog ref={dialogo} className="visor-galeria" aria-labelledby="visor-titulo" onClose={alCerrar} onKeyDown={usarTeclado}>
      <header className="visor-cabecera">
        <h2 id="visor-titulo">{foto?.titulo ?? 'Vista ampliada'}</h2>
        <form method="dialog"><button className="boton secundario" type="submit">Cerrar visor</button></form>
      </header>
      {foto && <>
        <figure className="visor-figura">
          <Image key={foto.id} src={foto.src} alt="" width={foto.ancho} height={foto.alto}
            sizes={anchosFoto.visor} loading="eager"/>
          <figcaption aria-live="polite" aria-atomic="true">
            <p>{foto.alt}</p>
            {foto.lectura?.map(parrafo => <p key={parrafo}>{parrafo}</p>)}
            <span>Imagen {(indice ?? 0) + 1} de {fotos.length}</span>
          </figcaption>
        </figure>
        {fotos.length > 1 && <div className="visor-controles">
          <button className="boton secundario" type="button" onClick={() => mover(-1)}><span aria-hidden="true">←</span> Anterior</button>
          <button className="boton secundario" type="button" onClick={() => mover(1)}>Siguiente <span aria-hidden="true">→</span></button>
        </div>}
      </>}
    </dialog>
  </>;
}
