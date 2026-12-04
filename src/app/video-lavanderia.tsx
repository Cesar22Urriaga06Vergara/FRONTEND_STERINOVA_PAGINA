'use client';

import Image from 'next/image';
import { useRef, useState, type FormEvent } from 'react';

const fuente = '/media/lavanderia.mp4';
const poster = '/media/marca/04-dotacion.webp';

export default function VideoLavanderia({ compacto = false }: { compacto?: boolean }) {
  const reproductor = useRef<HTMLVideoElement>(null);
  const [activado, setActivado] = useState(false);
  const [fallo, setFallo] = useState(false);

  function reproducir(event: FormEvent<HTMLFormElement>) {
    const video = reproductor.current;
    if (!video) return;
    event.preventDefault();
    setActivado(true);
    video.src = fuente;
    // Mantiene la llamada dentro del gesto del usuario, también en dispositivos móviles.
    void video.play().catch(() => {
      if (video.error) setFallo(true);
    });
    requestAnimationFrame(() => video.focus({ preventScroll: true }));
  }

  return <section className={compacto ? 'video-lavanderia video-lavanderia-compacto' : 'panel panel-alcance video-lavanderia'} aria-labelledby="video-lavanderia">
    <div className={compacto ? 'sr-only' : undefined}>
      <h2 id="video-lavanderia" tabIndex={-1}>Lavandería profesional en video</h2>
      <p>Conoce cómo Sterinova recibe, lava y acondiciona la dotación, con esterilización cuando aplica.</p>
      <p>35 segundos · Subtítulos en español</p>
    </div>
    <div className="video-lavanderia-marco">
      {!activado && <form action={fuente} method="get" onSubmit={reproducir} className="video-lavanderia-poster">
        <Image src={poster} alt="" fill sizes="(max-width: 370px) calc(100vw - 78px), 292px" unoptimized/>
        <button className="boton" type="submit">Reproducir</button>
      </form>}
      <video ref={reproductor} className="video-lavanderia-reproductor" hidden={!activado}
        controls playsInline preload="none" poster={activado ? poster : undefined}
        width={720} height={1280} tabIndex={0} aria-label="Video de lavandería profesional"
        onError={() => setFallo(true)}>
        <a href={fuente}>Abrir el archivo MP4</a>
      </video>
      {fallo && <p className="video-lavanderia-error" role="status">No se pudo reproducir el video. <a className="texto-link" href={fuente}>Abrir el archivo MP4</a></p>}
    </div>
  </section>;
}
