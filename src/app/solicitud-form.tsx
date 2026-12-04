'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { servicios } from './contenido';
type Result = {estado?:string; id?:string; message?:string; errors?:Record<string,string>};

export function Formulario({ origen = 'configurador', servicioInicial = '' }: {
  origen?: 'contacto' | 'configurador';
  servicioInicial?: string;
}) {
  const configurador = origen === 'configurador';
  const pendiente=useRef(false);
  const intento=useRef<{body:string;key:string}|null>(null);
  const [enviando,setEnviando]=useState(false);
  const [resultado,setResultado]=useState<Result>({});
  const estadoRef=useRef<HTMLDivElement>(null);
  const errorCampo=(name:string)=>resultado.errors?.[name] ?
    <small id={'error-'+name} className="form-error">{resultado.errors[name]}</small>:null;
  const relacion = (name: string, ayuda?: string) => {
    const error = resultado.errors?.[name] ? 'error-' + name : undefined;
    return {
      'aria-invalid': error ? true : undefined,
      'aria-describedby': [ayuda, error].filter(Boolean).join(' ') || undefined,
    };
  };
  async function enviar(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(pendiente.current||resultado.estado) return;
    const campos = Object.fromEntries(new FormData(event.currentTarget));
    const body = JSON.stringify({ ...campos, origen, servicio: configurador ? 'equipos-para-centrales' : campos.servicio });
    if(intento.current?.body!==body) intento.current={body,key:crypto.randomUUID()};
    pendiente.current=true;
    setEnviando(true);
    setResultado({});
    try {
      const r=await fetch('/api/solicitudes',{method:'POST',body,headers:{'content-type':'application/json','idempotency-key':intento.current.key}});
      const data=await r.json() as Result;
      setResultado(data);
    } catch {setResultado({message:'No pudimos conectar. Intenta de nuevo o usa el correo de contacto.'});}
    finally {
      pendiente.current=false;
      setEnviando(false);
      estadoRef.current?.focus();
    }
  }
  return <form className="formulario" onSubmit={enviar} onChange={()=>{if(resultado.estado)setResultado({});}}>
    <label className="campo">Nombre<input name="nombre" autoComplete="name" maxLength={120} required {...relacion('nombre')}/>{errorCampo('nombre')}</label>
    <label className="campo">Correo electrónico<input name="email" type="email" autoComplete="email" maxLength={254} required {...relacion('email')}/>{errorCampo('email')}</label>
    <label className="campo">Teléfono (opcional)<input name="telefono" type="tel" autoComplete="tel" maxLength={35} {...relacion('telefono')}/>{errorCampo('telefono')}</label>
    <label className="campo">Empresa (opcional)<input name="empresa" autoComplete="organization" maxLength={140} {...relacion('empresa')}/>{errorCampo('empresa')}</label>
    {!configurador && <label className="campo">Servicio de interés (opcional)
      <select name="servicio" defaultValue={servicioInicial} {...relacion('servicio')}>
        <option value="">Seleccionar</option>
        {servicios.map(servicio => <option key={servicio.slug} value={servicio.slug}>{servicio.nombre}</option>)}
        <option value="catalogo">Insumos del catálogo</option>
      </select>
      {errorCampo('servicio')}
    </label>}
      {configurador && <fieldset className="configurador-campos">
        <legend>Datos del equipo</legend>
        <div className="campo">
          <label htmlFor="equipo-metodo">Método de esterilización</label>
          <small id="ayuda-metodo">Elige «Por definir» si necesitas orientación sobre el método.</small>
          <select id="equipo-metodo" name="metodo" defaultValue="" required {...relacion('metodo', 'ayuda-metodo')}><option value="" disabled>Selecciona un método</option><option>EtO</option><option>Vapor</option><option>Por definir</option></select>
          {errorCampo('metodo')}
        </div>
        <div className="campo">
          <label htmlFor="equipo-capacidad">Capacidad o espacio disponible</label>
          <small id="ayuda-capacidad">Escribe la capacidad estimada o las medidas del espacio de instalación.</small>
          <input id="equipo-capacidad" name="capacidad" maxLength={140} required {...relacion('capacidad', 'ayuda-capacidad')}/>
          {errorCampo('capacidad')}
        </div>
        <div className="campo">
          <label htmlFor="equipo-puertas">Número y tipo de puertas</label>
          <small id="ayuda-puertas">Ten en cuenta por dónde entrará y saldrá la carga en tu central.</small>
          <select id="equipo-puertas" name="puertas" defaultValue="" required {...relacion('puertas', 'ayuda-puertas')}><option value="" disabled>Selecciona una opción</option><option>Una puerta</option><option>Doble puerta</option><option>Por definir</option></select>
          {errorCampo('puertas')}
        </div>
        <div className="campo">
          <label htmlFor="equipo-automatizacion">Tipo de automatización</label>
          <small id="ayuda-automatizacion">Elige «Por definir» si aún estás evaluando el nivel de automatización.</small>
          <select id="equipo-automatizacion" name="automatizacion" defaultValue="" required {...relacion('automatizacion', 'ayuda-automatizacion')}><option value="" disabled>Selecciona una opción</option><option>Semiautomática</option><option>Automática</option><option>Por definir</option></select>
          {errorCampo('automatizacion')}
        </div>
      </fieldset>}
    <label className="campo">{configurador ? 'Información adicional (opcional)' : '¿En qué podemos ayudarte?'}<textarea name="mensaje" rows={4} maxLength={2500} required={!configurador} {...relacion('mensaje')}/>{errorCampo('mensaje')}</label>
    <p className="aviso">Usaremos tus datos para responder tu solicitud. Consulta la <Link href="/privacidad#datos-del-formulario">información sobre tratamiento de datos</Link>.</p>
    <div className="acciones"><button className="boton" type="submit" disabled={enviando||!!resultado.estado}>{enviando?'Enviando…':'Solicitar asesoría'}</button></div>
    <div ref={estadoRef} tabIndex={-1} aria-live="polite">
      {resultado.estado==='registrada' && <p className="form-exito">Solicitud registrada. Referencia {resultado.id}.</p>}
      {resultado.estado==='validada' && <p className="form-exito">Datos validados en la vista de revisión. La solicitud no se registró ni se envió.</p>}
      {resultado.message && <p className="form-error">{resultado.message}</p>}
    </div>
  </form>;
}
