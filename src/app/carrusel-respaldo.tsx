'use client';

import { useState } from 'react';
import { diapositivasRespaldo, type IconoDiapositiva } from './inicio.data';

function IconoCarrusel({ tipo }: { tipo: IconoDiapositiva }) {
  switch (tipo) {
    case 'capacidad':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="16" height="10" rx="2" />
          <path d="M21 10v4" />
          <path d="M7 11v2" />
          <path d="M11 11v2" />
          <path d="M15 11v2" />
        </svg>
      );
    case 'flujos':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case 'hepa':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v3" />
          <path d="M12 18v3" />
          <path d="M3 12h3" />
          <path d="M18 12h3" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case 'cctv':
      return (
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

export function CarruselRespaldo() {
  const [indice, setIndice] = useState(0);
  const total = diapositivasRespaldo.length;
  const actual = diapositivasRespaldo[indice] ?? diapositivasRespaldo[0];

  function anterior() {
    setIndice(prev => (prev - 1 + total) % total);
  }

  function siguiente() {
    setIndice(prev => (prev + 1) % total);
  }

  return (
    <div
      className="carrusel-respaldo"
      role="region"
      aria-roledescription="carrusel"
      aria-label="¿Por qué elegirnos?"
    >
      <div className="carrusel-marco">
        <button
          type="button"
          className="carrusel-flecha"
          onClick={anterior}
          aria-label="Diapositiva anterior"
        >
          <span aria-hidden="true">←</span>
        </button>

        <article className="carrusel-tarjeta" aria-live="polite" aria-atomic="true">
          <span className="icono-fortaleza carrusel-icono" aria-hidden="true">
            <IconoCarrusel tipo={actual.icono} />
          </span>
          <div className="carrusel-texto">
            <p className="carrusel-paso">
              {indice + 1} / {total}
            </p>
            <h3>{actual.titulo}</h3>
            <p>{actual.texto}</p>
          </div>
        </article>

        <button
          type="button"
          className="carrusel-flecha"
          onClick={siguiente}
          aria-label="Diapositiva siguiente"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className="carrusel-puntos" role="group" aria-label="Seleccionar diapositiva">
        {diapositivasRespaldo.map((item, i) => {
          const activa = i === indice;
          return (
            <button
              key={item.id}
              type="button"
              className={activa ? 'carrusel-punto activo' : 'carrusel-punto'}
              aria-label={item.etiquetaPunto}
              aria-pressed={activa}
              onClick={() => setIndice(i)}
            />
          );
        })}
      </div>
    </div>
  );
}
