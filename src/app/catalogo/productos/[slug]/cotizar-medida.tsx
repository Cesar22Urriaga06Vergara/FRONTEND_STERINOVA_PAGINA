'use client';

import { useState } from 'react';
import { enlaceWhatsApp } from '../../../contenido';

export function CotizarMedida({
  producto,
  referencia,
  fichaUrl,
  medidas,
  etiqueta = 'Medida del rollo',
}: {
  producto: string;
  referencia?: string | null;
  fichaUrl: string;
  medidas?: readonly string[];
  etiqueta?: string;
}) {
  const [medida, setMedida] = useState('');
  const [cantidadTexto, setCantidadTexto] = useState('1');

  const tieneMedidas = Boolean(medidas && medidas.length > 0);
  const cantidadNumerica = /^[1-9]\d*$/.test(cantidadTexto.trim())
    ? Number(cantidadTexto.trim())
    : null;
  const medidaValida = !tieneMedidas || Boolean(medida);
  const listo = Boolean(cantidadNumerica && medidaValida);

  const partes = [
    `Hola, quiero cotizar ${producto}`,
    referencia ? `(referencia ${referencia})` : null,
    medida ? `— Medida: ${medida}` : null,
    cantidadNumerica ? `— Cantidad: ${cantidadNumerica}` : null,
  ].filter(Boolean);

  const mensaje = `${partes.join(' ')}. Ficha: ${fichaUrl}`;
  const href = enlaceWhatsApp(mensaje);

  return (
    <div className="ficha-opciones">
      {tieneMedidas && medidas && (
        <label className="campo">
          {etiqueta}
          <select
            value={medida}
            onChange={event => setMedida(event.target.value)}
            aria-describedby="ayuda-medida"
          >
            <option value="">Selecciona una medida</option>
            {medidas.map(opcion => (
              <option key={opcion} value={opcion}>
                {opcion}
              </option>
            ))}
          </select>
        </label>
      )}

      <div className="ficha-cantidad-fila">
        <label className="campo ficha-cantidad-campo">
          Cantidad
          <input
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={cantidadTexto}
            onChange={event => setCantidadTexto(event.target.value)}
            aria-invalid={cantidadNumerica === null}
            aria-describedby={cantidadNumerica === null ? 'error-cantidad' : undefined}
          />
        </label>
        {listo ? (
          <a className="boton ficha-boton-wa" href={href} target="_blank" rel="noopener noreferrer">
            Cotizar por WhatsApp
          </a>
        ) : (
          <button className="boton ficha-boton-wa" type="button" disabled>
            Cotizar por WhatsApp
          </button>
        )}
      </div>

      {cantidadNumerica === null && (
        <p id="error-cantidad" className="ficha-error" role="alert">
          Ingresa una cantidad entera positiva (1 o más).
        </p>
      )}
      {tieneMedidas && (
        <p id="ayuda-medida">
          Elige una medida y la cantidad para incluirlas en tu consulta.
        </p>
      )}
    </div>
  );
}
