'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Categoria, Producto } from '../api';
import { anchosFoto } from '../fotos';
import { Foto } from '../ui';

function normalizar(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function CatalogoInteractivo({
  productos,
  familias,
  busquedaInicial = '',
  categoriaInicial = '',
  vistaFamilia,
}: {
  productos: Producto[];
  familias: Categoria[];
  busquedaInicial?: string;
  categoriaInicial?: string;
  vistaFamilia?: Categoria;
}) {
  const [q, setQ] = useState(busquedaInicial);
  const [categoria, setCategoria] = useState(vistaFamilia?.slug ?? categoriaInicial);

  const nombresFamilias = useMemo(
    () => new Map(familias.map(f => [f.slug, f.nombre])),
    [familias],
  );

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

    return [...exactas, ...parciales];
  }, [productos, q, categoria]);

  const hayFiltros = Boolean(q.trim() || (!vistaFamilia && categoria));

  return (
    <>
      <div className="filtros filtros-instantaneos" role="search" aria-label={vistaFamilia ? 'Buscar en esta familia' : 'Buscar en el catálogo'}>
        <label className="campo">
          {vistaFamilia ? 'Buscar en ' + vistaFamilia.nombre.toLocaleLowerCase('es-CO') : 'Buscar por producto o referencia'}
          <input
            name="q"
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder={vistaFamilia ? 'Nombre o referencia' : 'Ej. cinta indicadora, BT96 o CT10'}
            maxLength={100}
          />
        </label>
        {hayFiltros && (
          <button
            type="button"
            className="boton secundario"
            onClick={() => {
              setQ('');
              if (!vistaFamilia) setCategoria('');
            }}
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
            onClick={() => setCategoria('')}
          >
            Todas ({productos.length})
          </button>
          {familias.map(f => {
            const activa = categoria === f.slug;
            return (
              <button
                key={f.slug}
                type="button"
                className={activa ? 'catalogo-pill activa' : 'catalogo-pill'}
                aria-pressed={activa}
                onClick={() => setCategoria(activa ? '' : f.slug)}
              >
                {f.nombre}
              </button>
            );
          })}
        </div>
      )}

      <div className="familia-resultados acciones">
        <p className="catalogo-conteo" aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? 'producto' : 'productos'}
          {categoria && !vistaFamilia ? ` en ${nombresFamilias.get(categoria)}` : ''}
        </p>
        {vistaFamilia && <Link className="texto-link" href="/catalogo">Ver todas las familias</Link>}
      </div>

      {filtrados.length > 0 ? (
        <div className="rejilla rejilla-catalogo">
          {filtrados.map((p, indice) => (
            <Link className="tarjeta producto" href={'/catalogo/productos/' + p.slug} key={p.slug}>
              {p.imagen && <Foto src={p.imagen} alt="" sizes={anchosFoto.tarjetaCatalogo} fetchPriority={indice === 0 ? 'high' : 'low'} />}
              <div className="contenido-tarjeta">
                <h2 className="nombre-producto">{p.nombre}</h2>
                {p.referencia && <p className="catalogo-referencia">Ref. <strong>{p.referencia}</strong></p>}
                {!vistaFamilia && <p className="catalogo-familia">{nombresFamilias.get(p.categoria) ?? 'Familia por confirmar'}</p>}
                <span className="texto-link">Ver ficha <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="estado">
          <h2>{q.trim() ? `No encontramos productos para «${q.trim()}»` : 'No hay productos para esta selección'}</h2>
          <p>Prueba con otro nombre, referencia o limpia los filtros.</p>
          <div className="acciones">
            <button
              type="button"
              className="boton"
              onClick={() => {
                setQ('');
                if (!vistaFamilia) setCategoria('');
              }}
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
