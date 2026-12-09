'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { anchosFoto } from './fotos';
import { pestanasServicios, type IconoPestana } from './inicio.data';
import { Foto } from './ui';

function IconoServicio({ tipo }: { tipo: IconoPestana }) {
  switch (tipo) {
    case 'eto':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      );
    case 'vapor':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 16c0-2 2-3 2-5s-2-3-2-5" />
          <path d="M12 16c0-2 2-3 2-5s-2-3-2-5" />
          <path d="M16 16c0-2 2-3 2-5s-2-3-2-5" />
          <path d="M5 20h14" />
        </svg>
      );
    case 'empaques':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M4 10h16" />
          <path d="M10 4v16" />
        </svg>
      );
    case 'monitoreo':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h4l3-7 4 14 3-7h4" />
        </svg>
      );
    case 'lavanderia':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-7-5Z" />
          <circle cx="12" cy="14" r="3" />
        </svg>
      );
    case 'equipos':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 9h4" />
          <path d="M7 13h2" />
          <circle cx="16" cy="12" r="2.5" />
        </svg>
      );
  }
}

export function PestanasServicios() {
  const [activa, setActiva] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const actual = pestanasServicios[activa] ?? pestanasServicios[0];

  function seleccionar(indice: number, enfocar = false) {
    setActiva(indice);
    if (enfocar) {
      refs.current[indice]?.focus();
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, indice: number) {
    const total = pestanasServicios.length;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seleccionar((indice + 1) % total, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seleccionar((indice - 1 + total) % total, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      seleccionar(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      seleccionar(total - 1, true);
    }
  }

  return (
    <section className="contenedor seccion inicio-pestanas" aria-labelledby="titulo-servicios-inicio">
      <div className="seccion-encabezado">
        <span className="eyebrow-sutil">Soluciones integrales</span>
        <h2 id="titulo-servicios-inicio">Nuestros servicios y líneas</h2>
      </div>

      <div className="pestanas-barra" role="tablist" aria-label="Servicios y líneas de Sterinova">
        {pestanasServicios.map((item, indice) => {
          const seleccionada = indice === activa;
          return (
            <button
              key={item.id}
              ref={el => {
                refs.current[indice] = el;
              }}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={seleccionada}
              aria-controls={`panel-${item.id}`}
              tabIndex={seleccionada ? 0 : -1}
              className={seleccionada ? 'pestana-boton activa' : 'pestana-boton'}
              onClick={() => seleccionar(indice)}
              onKeyDown={e => onKeyDown(e, indice)}
            >
              <span className="pestana-icono" aria-hidden="true">
                <IconoServicio tipo={item.icono} />
              </span>
              <span className="pestana-etiqueta">{item.etiqueta}</span>
            </button>
          );
        })}
      </div>

      <div
        id={`panel-${actual.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${actual.id}`}
        className="pestana-panel"
        tabIndex={0}
      >
        <Foto
          src={actual.foto}
          alt={actual.alt}
          sizes={anchosFoto.mitad}
          className="pestana-foto"
        />
        <div className="pestana-contenido">
          <h3>{actual.titulo}</h3>
          {actual.parrafos.map(p => (
            <p key={p}>{p}</p>
          ))}
          <ul className="pestana-lista">
            {actual.puntos.map(punto => (
              <li key={punto}>{punto}</li>
            ))}
          </ul>
          <Link className="boton" href={actual.enlace}>
            {actual.textoEnlace} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
