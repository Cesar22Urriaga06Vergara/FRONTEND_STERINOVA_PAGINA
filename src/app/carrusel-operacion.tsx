'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { FotoGaleria } from './galeria/registro';
import { anchosFoto } from './fotos';

type FotoOperacion = Pick<FotoGaleria, 'src' | 'alt' | 'tituloCorto'>;

export function CarruselOperacion({ fotos }: { fotos: readonly [FotoOperacion, ...FotoOperacion[]] }) {
  const [indice, setIndice] = useState(0);
  const foto = fotos[indice];

  function mover(paso: number) {
    setIndice(actual => (actual + paso + fotos.length) % fotos.length);
  }

  return <div className="carrusel-operacion">
    <figure>
      <div className="foto foto-instalacion">
        <Image src={foto.src} alt={foto.alt} sizes={anchosFoto.mitad} fill/>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <span>{foto.tituloCorto}</span>
        <span className="carrusel-posicion">{indice + 1} de {fotos.length}</span>
      </figcaption>
    </figure>
    <div className="carrusel-controles" role="group" aria-label="Fotos de la operación">
      <button type="button" aria-label="Foto anterior" onClick={() => mover(-1)}>‹</button>
      <button type="button" aria-label="Foto siguiente" onClick={() => mover(1)}>›</button>
    </div>
  </div>;
}
