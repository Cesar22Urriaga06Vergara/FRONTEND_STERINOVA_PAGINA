'use client';

import { useState } from 'react';

export function CotizarMedida({ opciones, etiqueta = 'Medida del rollo' }: {
  opciones: ReadonlyArray<{ medida: string; enlace: string }>;
  etiqueta?: string;
}) {
  const [medida, setMedida] = useState('');
  const seleccion = opciones.find(opcion => opcion.medida === medida);

  return <div className="ficha-opciones">
    <label className="campo">
      {etiqueta}
      <select value={medida} onChange={event => setMedida(event.target.value)} aria-describedby="ayuda-medida">
        <option value="">Selecciona una medida</option>
        {opciones.map(opcion => <option key={opcion.medida}>{opcion.medida}</option>)}
      </select>
    </label>
    <p id="ayuda-medida">Elige una medida para incluirla en tu consulta.</p>
    {seleccion
      ? <a className="boton" href={seleccion.enlace}>Cotizar por WhatsApp</a>
      : <button className="boton" type="button" disabled>Cotizar por WhatsApp</button>}
  </div>;
}
