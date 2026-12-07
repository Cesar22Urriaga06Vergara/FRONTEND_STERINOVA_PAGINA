'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { servicios } from './contenido';

type Result = { estado?: 'enviada'; message?: string; errors?: Record<string, string> };

const intereses = [
  'esterilizacion-eto',
  'esterilizacion-vapor',
  'lavanderia-farmaceutica',
  'equipos-para-centrales',
  'catalogo',
];
const metodos = ['EtO', 'Vapor', 'Por definir'];

function validarCampos(datos: Record<string, string>, origen: 'contacto' | 'configurador') {
  const errors: Record<string, string> = {};
  const field = (name: string, max: number, required = true) => {
    const text = (datos[name] ?? '').trim();
    if ((required && !text) || text.length > max) errors[name] = 'Revisa este campo.';
    return text;
  };

  field('nombre', 120);
  const email = field('email', 254);
  const telefono = field('telefono', 35, false);
  field('empresa', 140, false);
  const servicio = field('servicio', 80, false);
  field('mensaje', 2500, origen === 'contacto');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Escribe un correo válido.';
  if (telefono && !/^[+\d ().-]{5,35}$/.test(telefono)) errors.telefono = 'Escribe un teléfono válido.';
  if (servicio && !intereses.includes(servicio)) errors.servicio = 'Selecciona un servicio disponible.';

  if (origen === 'configurador') {
    const metodo = field('metodo', 30);
    field('capacidad', 140);
    field('puertas', 80);
    field('automatizacion', 80);
    if (!metodos.includes(metodo)) errors.metodo = 'Selecciona un método disponible.';
  }

  return errors;
}

export function Formulario({ origen = 'configurador', servicioInicial = '' }: {
  origen?: 'contacto' | 'configurador';
  servicioInicial?: string;
}) {
  const configurador = origen === 'configurador';
  const pendiente = useRef(false);
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<Result>({});
  const [resumen, setResumen] = useState({ metodo: '', capacidad: '', puertas: '', automatizacion: '' });
  const estadoRef = useRef<HTMLDivElement>(null);

  const errorCampo = (name: string) =>
    resultado.errors?.[name] ? (
      <small id={'error-' + name} className="form-error">{resultado.errors[name]}</small>
    ) : null;

  const relacion = (name: string, ayuda?: string) => {
    const error = resultado.errors?.[name] ? 'error-' + name : undefined;
    return {
      'aria-invalid': error ? true : undefined,
      'aria-describedby': [ayuda, error].filter(Boolean).join(' ') || undefined,
    };
  };

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendiente.current || resultado.estado) return;

    const formData = new FormData(event.currentTarget);
    const datos: Record<string, string> = {};
    for (const [k, v] of formData.entries()) {
      if (typeof v === 'string') datos[k] = v;
    }
    if (configurador) {
      datos.servicio = 'equipos-para-centrales';
      formData.set('servicio', 'equipos-para-centrales');
    }

    const errors = validarCampos(datos, origen);
    if (Object.keys(errors).length > 0) {
      setResultado({ message: 'Revisa los campos marcados.', errors });
      estadoRef.current?.focus();
      return;
    }

    pendiente.current = true;
    setEnviando(true);
    setResultado({});

    try {
      const r = await fetch('/api/solicitudes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...datos, origen }),
      });

      if (r.ok) {
        setResultado({ estado: 'enviada' });
      } else if (r.status === 503) {
        // Respaldo automático a Netlify Forms mientras se configura RESEND_API_KEY
        const body = new URLSearchParams();
        for (const [k, v] of formData.entries()) {
          if (typeof v === 'string') body.append(k, v);
        }
        const fallback = await fetch('/__forms.html', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
        if (fallback.ok) {
          setResultado({ estado: 'enviada' });
        } else {
          setResultado({ message: 'No pudimos enviar tu solicitud. Intenta de nuevo o usa el correo de contacto.' });
        }
      } else {
        const data = (await r.json().catch(() => ({}))) as Result;
        setResultado(data.message || data.errors ? data : { message: 'No pudimos enviar tu solicitud. Intenta de nuevo o usa el correo de contacto.' });
      }
    } catch {
      setResultado({ message: 'No pudimos conectar. Intenta de nuevo o usa el correo de contacto.' });
    } finally {
      pendiente.current = false;
      setEnviando(false);
      estadoRef.current?.focus();
    }
  }

  return (
    <form
      name={origen}
      method="POST"
      className="formulario"
      onSubmit={enviar}
      onChange={() => { if (resultado.estado) setResultado({}); }}
    >
      <input type="hidden" name="form-name" value={origen} />
      <input
        type="hidden"
        name="subject"
        value={configurador ? 'Nueva solicitud de configurador de equipos — Sterinova' : 'Nueva solicitud de contacto — Sterinova'}
      />
      <p hidden>
        <label>No llenar este campo: <input name="bot-field" /></label>
      </p>

      <label className="campo">Nombre<input name="nombre" autoComplete="name" maxLength={120} required {...relacion('nombre')}/>{errorCampo('nombre')}</label>
      <label className="campo">Correo electrónico<input name="email" type="email" autoComplete="email" maxLength={254} required {...relacion('email')}/>{errorCampo('email')}</label>
      <label className="campo">Teléfono (opcional)<input name="telefono" type="tel" autoComplete="tel" maxLength={35} {...relacion('telefono')}/>{errorCampo('telefono')}</label>
      <label className="campo">Empresa (opcional)<input name="empresa" autoComplete="organization" maxLength={140} {...relacion('empresa')}/>{errorCampo('empresa')}</label>

      {!configurador && (
        <label className="campo">Servicio de interés (opcional)
          <select name="servicio" defaultValue={servicioInicial} {...relacion('servicio')}>
            <option value="">Seleccionar</option>
            {servicios.map(servicio => <option key={servicio.slug} value={servicio.slug}>{servicio.nombre}</option>)}
            <option value="catalogo">Insumos del catálogo</option>
          </select>
          {errorCampo('servicio')}
        </label>
      )}

      {configurador && (
        <fieldset className="configurador-campos">
          <legend>Datos del equipo</legend>
          <div className="campo">
            <label htmlFor="equipo-metodo">Método de esterilización</label>
            <small id="ayuda-metodo">Elige «Por definir» si necesitas orientación sobre el método.</small>
            <select id="equipo-metodo" name="metodo" defaultValue="" required onChange={e => setResumen(r => ({ ...r, metodo: e.target.value }))} {...relacion('metodo', 'ayuda-metodo')}><option value="" disabled>Selecciona un método</option><option>EtO</option><option>Vapor</option><option>Por definir</option></select>
            {errorCampo('metodo')}
          </div>
          <div className="campo">
            <label htmlFor="equipo-capacidad">Capacidad o espacio disponible</label>
            <small id="ayuda-capacidad">Escribe la capacidad estimada o las medidas del espacio de instalación.</small>
            <input id="equipo-capacidad" name="capacidad" maxLength={140} required onChange={e => setResumen(r => ({ ...r, capacidad: e.target.value }))} {...relacion('capacidad', 'ayuda-capacidad')}/>
            {errorCampo('capacidad')}
          </div>
          <div className="campo">
            <label htmlFor="equipo-puertas">Número y tipo de puertas</label>
            <small id="ayuda-puertas">Ten en cuenta por dónde entrará y saldrá la carga en tu central.</small>
            <select id="equipo-puertas" name="puertas" defaultValue="" required onChange={e => setResumen(r => ({ ...r, puertas: e.target.value }))} {...relacion('puertas', 'ayuda-puertas')}><option value="" disabled>Selecciona una opción</option><option>Una puerta</option><option>Doble puerta</option><option>Por definir</option></select>
            {errorCampo('puertas')}
          </div>
          <div className="campo">
            <label htmlFor="equipo-automatizacion">Tipo de automatización</label>
            <small id="ayuda-automatizacion">Elige «Por definir» si aún estás evaluando el nivel de automatización.</small>
            <select id="equipo-automatizacion" name="automatizacion" defaultValue="" required onChange={e => setResumen(r => ({ ...r, automatizacion: e.target.value }))} {...relacion('automatizacion', 'ayuda-automatizacion')}><option value="" disabled>Selecciona una opción</option><option>Semiautomática</option><option>Automática</option><option>Por definir</option></select>
            {errorCampo('automatizacion')}
          </div>
          {(resumen.metodo || resumen.capacidad || resumen.puertas || resumen.automatizacion) && (
            <div className="resumen-configurador" aria-live="polite">
              <strong>Tu configuración actual</strong>
              <ul>
                {resumen.metodo && <li><span>Método:</span> {resumen.metodo}</li>}
                {resumen.capacidad && <li><span>Capacidad:</span> {resumen.capacidad}</li>}
                {resumen.puertas && <li><span>Puertas:</span> {resumen.puertas}</li>}
                {resumen.automatizacion && <li><span>Automatización:</span> {resumen.automatizacion}</li>}
              </ul>
            </div>
          )}
        </fieldset>
      )}

      <label className="campo">{configurador ? 'Información adicional (opcional)' : '¿En qué podemos ayudarte?'}<textarea name="mensaje" rows={4} maxLength={2500} required={!configurador} {...relacion('mensaje')}/>{errorCampo('mensaje')}</label>
      <p className="aviso">Usaremos tus datos para responder tu solicitud. Consulta la <Link href="/privacidad#datos-del-formulario">información sobre tratamiento de datos</Link>.</p>
      <div className="acciones"><button className="boton" type="submit" aria-busy={enviando || undefined} disabled={enviando || !!resultado.estado}>{enviando ? 'Enviando…' : resultado.estado === 'enviada' ? 'Solicitud enviada ✓' : 'Solicitar asesoría'}</button></div>

      <div ref={estadoRef} tabIndex={-1} aria-live="polite">
        {resultado.estado === 'enviada' && <p className="form-exito">Solicitud enviada correctamente. Nuestro equipo te responderá pronto.</p>}
        {resultado.message && <p className="form-error">{resultado.message}</p>}
      </div>
    </form>
  );
}
