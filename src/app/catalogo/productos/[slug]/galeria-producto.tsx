'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { anchosFoto } from '../../../fotos';
import type { ImagenGaleria } from '../../galerias';

export function GaleriaProducto({
  imagenes,
  nombre,
}: {
  imagenes: readonly ImagenGaleria[];
  nombre: string;
}) {
  const [indice, setIndice] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const botonAbrirRef = useRef<HTMLButtonElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  const total = imagenes.length;
  const actual = imagenes[indice] ?? imagenes[0];

  useEffect(() => {
    if (!abierto) return;
    botonCerrarRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        setAbierto(false);
        botonAbrirRef.current?.focus();
      } else if (e.key === 'ArrowRight' && total > 1) {
        e.preventDefault();
        setIndice(prev => (prev + 1) % total);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        e.preventDefault();
        setIndice(prev => (prev - 1 + total) % total);
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [abierto, total]);

  if (!actual) return null;

  function cerrar() {
    setAbierto(false);
    requestAnimationFrame(() => botonAbrirRef.current?.focus());
  }

  return (
    <div className="ficha-galeria">
      <div className="ficha-galeria-principal">
        <button
          ref={botonAbrirRef}
          type="button"
          className="ficha-galeria-marco"
          onClick={() => setAbierto(true)}
          aria-label={`Ampliar imagen: ${actual.alt}`}
        >
          <Image
            src={actual.src}
            alt={actual.alt}
            fill
            sizes={anchosFoto.fichaCatalogo}
            priority
            className="ficha-galeria-img"
          />
          <span className="ficha-galeria-lupa" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
              <path d="M11 8v6" />
              <path d="M8 11h6" />
            </svg>
            Ampliar
          </span>
        </button>
      </div>

      {total > 1 && (
        <div className="ficha-miniaturas" role="group" aria-label={`Imágenes de ${nombre}`}>
          {imagenes.map((img, i) => {
            const activa = i === indice;
            return (
              <button
                key={img.src}
                type="button"
                className={activa ? 'ficha-miniatura activa' : 'ficha-miniatura'}
                aria-pressed={activa}
                aria-label={`Ver imagen ${i + 1} de ${total}: ${img.alt}`}
                onClick={() => setIndice(i)}
              >
                <span className="ficha-miniatura-marco">
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="96px"
                    className="ficha-galeria-img"
                  />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {abierto && (
        <div
          className="visor-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada: ${actual.alt}`}
          onClick={e => {
            if (e.target === e.currentTarget) cerrar();
          }}
        >
          <div className="visor-contenido">
            <div className="visor-barra">
              <p className="visor-titulo">
                {actual.alt}
                {total > 1 ? ` (${indice + 1} / ${total})` : ''}
              </p>
              <button
                ref={botonCerrarRef}
                type="button"
                className="visor-cerrar"
                onClick={cerrar}
                aria-label="Cerrar imagen ampliada"
              >
                Cerrar ✕
              </button>
            </div>
            <div className="visor-imagen-caja">
              <Image
                src={actual.src}
                alt={actual.alt}
                fill
                sizes="95vw"
                className="visor-imagen"
              />
            </div>
            {total > 1 && (
              <div className="visor-controles">
                <button
                  type="button"
                  className="boton secundario"
                  onClick={() => setIndice(prev => (prev - 1 + total) % total)}
                  aria-label="Imagen anterior"
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  className="boton secundario"
                  onClick={() => setIndice(prev => (prev + 1) % total)}
                  aria-label="Imagen siguiente"
                >
                  Siguiente →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
