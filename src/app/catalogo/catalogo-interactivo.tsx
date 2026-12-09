'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Categoria, Producto } from '../api';
import { enlaceWhatsApp, sitio } from '../contenido';
import { anchosFoto } from '../fotos';
import { Foto } from '../ui';

type Orden = 'destacado' | 'nombre-asc' | 'nombre-desc';
const POR_PAGINA = 12;

function normalizar(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function CatalogoInteractivo({
  productos,
  familias,
  busquedaInicial = '',
  categoriaInicial = '',
  paginaInicial = 1,
  vistaFamilia,
}: {
  productos: Producto[];
  familias: Categoria[];
  busquedaInicial?: string;
  categoriaInicial?: string;
  paginaInicial?: number;
  vistaFamilia?: Categoria;
}) {
  const [q, setQ] = useState(busquedaInicial);
  const [categoria, setCategoria] = useState(vistaFamilia?.slug ?? categoriaInicial);
  const [orden, setOrden] = useState<Orden>('destacado');
  const [pagina, setPagina] = useState(paginaInicial);

  const nombresFamilias = useMemo(
    () => new Map(familias.map(f => [f.slug, f.nombre])),
    [familias],
  );

  const conteosPorFamilia = useMemo(() => {
    const mapa = new Map<string, number>();
    for (const p of productos) {
      mapa.set(p.categoria, (mapa.get(p.categoria) ?? 0) + 1);
    }
    return mapa;
  }, [productos]);

  const filtrados = useMemo(() => {
    const buscado = normalizar(q.trim().slice(0, 100));
    const palabras = buscado.match(/[a-z0-9]+/g) ?? [];
    const codigo = palabras.join('');
    const exactas: Producto[] = [];
    const parciales: Producto[] = [];

    for (const producto of productos) {
      if (categoria && producto.categoria !== categoria) continue;
      const referencia = normalizar(producto.referencia ?? '').replace(/[^a-z0-9]/g, '');
      const texto = normalizar([producto.nombre, producto.referencia].join(' '))
        .replace(/oxido de etileno/g, 'oxido de etileno eto');
      if (codigo && referencia === codigo) exactas.push(producto);
      else if (!buscado || (palabras.length && palabras.every(p => texto.includes(p)))) parciales.push(producto);
    }

    const base = [...exactas, ...parciales];
    if (orden === 'nombre-asc') {
      return [...base].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es-CO'));
    }
    if (orden === 'nombre-desc') {
      return [...base].sort((a, b) => b.nombre.localeCompare(a.nombre, 'es-CO'));
    }
    return base;
  }, [productos, q, categoria, orden]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = useMemo(() => {
    const inicio = (paginaActual - 1) * POR_PAGINA;
    return filtrados.slice(inicio, inicio + POR_PAGINA);
  }, [filtrados, paginaActual]);

  const hayFiltros = Boolean(q.trim() || (!vistaFamilia && categoria) || orden !== 'destacado');

  function limpiarFiltros() {
    setQ('');
    if (!vistaFamilia) setCategoria('');
    setOrden('destacado');
    setPagina(1);
  }

  return (
    <>
      <div className="filtros filtros-instantaneos" role="search" aria-label={vistaFamilia ? 'Buscar en esta familia' : 'Buscar en el catálogo'}>
        <label className="campo">
          {vistaFamilia ? 'Buscar en ' + vistaFamilia.nombre.toLocaleLowerCase('es-CO') : 'Buscar por producto o referencia'}
          <input
            name="q"
            type="search"
            value={q}
            onChange={e => {
              setQ(e.target.value);
              setPagina(1);
            }}
            placeholder={vistaFamilia ? 'Nombre o referencia' : 'Ej. cinta indicadora, BT96 o CT10'}
            maxLength={100}
          />
        </label>

        <label className="campo">
          Ordenar por
          <select
            name="orden"
            value={orden}
            onChange={e => {
              setOrden(e.target.value as Orden);
              setPagina(1);
            }}
          >
            <option value="destacado">Orden del catálogo</option>
            <option value="nombre-asc">Nombre (A–Z)</option>
            <option value="nombre-desc">Nombre (Z–A)</option>
          </select>
        </label>

        {hayFiltros && (
          <button
            type="button"
            className="boton secundario"
            onClick={limpiarFiltros}
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {!vistaFamilia && (
        <div className="catalogo-pills" role="group" aria-label="Filtrar por familia">
          <button
            type="button"
            className={categoria === '' ? 'catalogo-pill activa' : 'catalogo-pill'}
            aria-pressed={categoria === ''}
            onClick={() => {
              setCategoria('');
              setPagina(1);
            }}
          >
            Todas ({productos.length})
          </button>
          {familias.map(f => {
            const activa = categoria === f.slug;
            const conteo = conteosPorFamilia.get(f.slug) ?? 0;
            return (
              <button
                key={f.slug}
                type="button"
                className={activa ? 'catalogo-pill activa' : 'catalogo-pill'}
                aria-pressed={activa}
                onClick={() => {
                  setCategoria(activa ? '' : f.slug);
                  setPagina(1);
                }}
              >
                {f.nombre} ({conteo})
              </button>
            );
          })}
        </div>
      )}

      <div className="familia-resultados acciones">
        <p className="catalogo-conteo" aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
          {categoria && !vistaFamilia ? ` en ${nombresFamilias.get(categoria)}` : ''}
          {totalPaginas > 1 ? ` · Página ${paginaActual} de ${totalPaginas}` : ''}
        </p>
        {vistaFamilia && <Link className="texto-link" href="/catalogo">Ver todas las familias</Link>}
      </div>

      {visibles.length > 0 ? (
        <>
          <div className="rejilla rejilla-catalogo">
            {visibles.map((p, indice) => {
              const rutaFicha = '/catalogo/productos/' + p.slug;
              const mensajeWa =
                'Hola, quiero cotizar ' +
                p.nombre +
                (p.referencia ? ' (referencia ' + p.referencia + ')' : '') +
                '. Ficha: ' +
                sitio +
                rutaFicha;

              return (
                <article className="tarjeta producto tarjeta-vitrina" key={p.slug}>
                  {p.imagen && (
                    <Link href={rutaFicha} className="tarjeta-foto-link" aria-label={`Ver ficha de ${p.nombre}`}>
                      <Foto
                        src={p.imagen}
                        alt=""
                        sizes={anchosFoto.tarjetaCatalogo}
                        fetchPriority={indice === 0 ? 'high' : 'low'}
                      />
                    </Link>
                  )}
                  <div className="contenido-tarjeta">
                    <h2 className="nombre-producto">
                      <Link href={rutaFicha}>{p.nombre}</Link>
                    </h2>
                    {p.referencia && (
                      <p className="catalogo-referencia">
                        Ref. <strong>{p.referencia}</strong>
                      </p>
                    )}
                    {!vistaFamilia && (
                      <p className="catalogo-familia">
                        {nombresFamilias.get(p.categoria) ?? 'Familia por confirmar'}
                      </p>
                    )}
                    <div className="tarjeta-acciones">
                      <Link className="texto-link" href={rutaFicha}>
                        Ver ficha <span aria-hidden="true">→</span>
                      </Link>
                      <a
                        className="boton secundario tarjeta-cotizar"
                        href={enlaceWhatsApp(mensajeWa)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Cotizar ${p.nombre} por WhatsApp`}
                      >
                        Cotizar
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {totalPaginas > 1 && (
            <nav className="paginas" aria-label="Paginación del catálogo">
              <button
                type="button"
                className="boton secundario"
                disabled={paginaActual <= 1}
                onClick={() => setPagina(p => Math.max(1, p - 1))}
              >
                ← Anterior
              </button>
              <div className="paginas-numeros" role="group" aria-label="Páginas">
                {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map(num => (
                  <button
                    key={num}
                    type="button"
                    className={num === paginaActual ? 'catalogo-pill activa' : 'catalogo-pill'}
                    aria-current={num === paginaActual ? 'page' : undefined}
                    onClick={() => setPagina(num)}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="boton secundario"
                disabled={paginaActual >= totalPaginas}
                onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}
              >
                Siguiente →
              </button>
            </nav>
          )}
        </>
      ) : (
        <div className="estado">
          <h2>{q.trim() ? `No encontramos productos para «${q.trim()}»` : 'No hay productos para esta selección'}</h2>
          <p>Prueba con otro nombre, referencia o limpia los filtros.</p>
          <div className="acciones">
            <button
              type="button"
              className="boton"
              onClick={limpiarFiltros}
            >
              Ver todos los productos
            </button>
            <Link className="texto-link" href="/contacto#solicitud-comercial">Consultar a Comercial</Link>
          </div>
        </div>
      )}
    </>
  );
}
