'use client';

import { useRouter } from 'next/navigation';
import { useOptimistic, useTransition, type FormEvent } from 'react';

export default function FiltroServicio({ categoria, servicio, opciones }: {
  categoria: string;
  servicio: string;
  opciones: readonly { slug: string; nombre: string }[];
}) {
  const router = useRouter();
  const [pendiente, iniciarTransicion] = useTransition();
  const [seleccion, seleccionar] = useOptimistic(servicio);

  function filtrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valor = String(new FormData(event.currentTarget).get('servicio') ?? '');
    const consulta = new URLSearchParams();
    if (categoria) consulta.set('categoria', categoria);
    if (valor) consulta.set('servicio', valor);
    const destino = consulta.size ? '/galeria?' + consulta : '/galeria';
    iniciarTransicion(() => {
      seleccionar(valor);
      router.push(destino, { scroll: false });
    });
  }

  return <form className="galeria-filtro" action="/galeria" method="get" onSubmit={filtrar} aria-busy={pendiente}>
    {categoria && <input type="hidden" name="categoria" value={categoria}/>}
    <label className="campo">Filtrar por servicio
      <select name="servicio" value={seleccion} onChange={event => event.currentTarget.form?.requestSubmit()}>
        <option value="">Todos los servicios</option>
        {opciones.map(opcion => <option key={opcion.slug} value={opcion.slug}>{opcion.nombre}</option>)}
      </select>
    </label>
    <noscript><button className="boton" type="submit">Aplicar filtro</button></noscript>
  </form>;
}
