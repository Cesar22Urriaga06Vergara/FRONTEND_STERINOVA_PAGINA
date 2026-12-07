const intereses = new Set([
  'esterilizacion-eto',
  'esterilizacion-vapor',
  'lavanderia-farmaceutica',
  'equipos-para-centrales',
  'catalogo',
]);
const metodos = new Set(['EtO', 'Vapor', 'Por definir']);

const nombresServicios: Record<string, string> = {
  'esterilizacion-eto': 'Esterilización con óxido de etileno (EtO)',
  'esterilizacion-vapor': 'Esterilización con vapor',
  'lavanderia-farmaceutica': 'Lavandería farmacéutica',
  'equipos-para-centrales': 'Equipos para centrales de esterilización',
  catalogo: 'Insumos del catálogo',
};

function esc(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function limpiarTelefono(tel: string) {
  const digits = tel.replace(/\D/g, '');
  if (!digits) return '';
  return digits.startsWith('57') ? digits : `57${digits}`;
}

function construirHtml(datos: {
  origen: 'contacto' | 'configurador';
  nombre: string;
  email: string;
  telefono: string;
  empresa: string;
  servicio: string;
  mensaje: string;
  metodo?: string;
  capacidad?: string;
  puertas?: string;
  automatizacion?: string;
}) {
  const esConfigurador = datos.origen === 'configurador';
  const titulo = esConfigurador
    ? 'Nueva solicitud de configurador de equipos'
    : 'Nueva solicitud de contacto comercial';
  const servicioLabel = nombresServicios[datos.servicio] ?? (datos.servicio || 'No especificado');
  const waDigits = limpiarTelefono(datos.telefono);

  const fila = (etiqueta: string, valor: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #d4e4e3;color:#46595d;font-weight:700;width:36%;font-size:14px;vertical-align:top;">${esc(etiqueta)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #d4e4e3;color:#064852;font-size:14px;vertical-align:top;">${valor}</td>
    </tr>`;

  const bloqueEquipo = esConfigurador
    ? `
      <h2 style="margin:24px 0 10px;font-size:15px;color:#064852;text-transform:uppercase;letter-spacing:0.04em;">Especificaciones del equipo</h2>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #d4e4e3;border-radius:8px;overflow:hidden;background:#f5faf9;">
        ${fila('Método de esterilización', esc(datos.metodo || ''))}
        ${fila('Capacidad o espacio', esc(datos.capacidad || ''))}
        ${fila('Puertas', esc(datos.puertas || ''))}
        ${fila('Automatización', esc(datos.automatizacion || ''))}
      </table>`
    : '';

  const bloqueMensaje = datos.mensaje
    ? `
      <h2 style="margin:24px 0 10px;font-size:15px;color:#064852;text-transform:uppercase;letter-spacing:0.04em;">${esConfigurador ? 'Información adicional' : 'Mensaje del cliente'}</h2>
      <div style="padding:14px 16px;background:#f5faf9;border:1px solid #d4e4e3;border-left:4px solid #107d7f;border-radius:6px;color:#064852;font-size:14px;line-height:1.6;white-space:pre-line;">${esc(datos.mensaje)}</div>`
    : '';

  const botonWhatsApp = waDigits
    ? `<a href="https://wa.me/${waDigits}" style="display:inline-block;padding:11px 18px;border-radius:6px;background:#128c7e;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;margin-left:10px;">Escribir por WhatsApp</a>`
    : '';

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:24px 12px;background:#eef5f4;font-family:Segoe UI,Arial,sans-serif;color:#064852;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #d4e4e3;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="background:#064852;padding:22px 26px;border-bottom:4px solid #fa5924;">
        <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#9de3e2;margin-bottom:6px;">Sterinova · Sitio Web</div>
        <h1 style="margin:0;font-size:21px;line-height:1.25;color:#ffffff;">${esc(titulo)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 26px;">
        <h2 style="margin:0 0 10px;font-size:15px;color:#064852;text-transform:uppercase;letter-spacing:0.04em;">Datos del solicitante</h2>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #d4e4e3;border-radius:8px;overflow:hidden;">
          ${fila('Nombre', esc(datos.nombre))}
          ${fila('Correo electrónico', `<a href="mailto:${esc(datos.email)}" style="color:#107d7f;font-weight:700;">${esc(datos.email)}</a>`)}
          ${fila('Teléfono', datos.telefono ? esc(datos.telefono) : '<span style="color:#7c9094;">No indicado</span>')}
          ${fila('Empresa', datos.empresa ? esc(datos.empresa) : '<span style="color:#7c9094;">No indicada</span>')}
          ${fila('Servicio de interés', esc(servicioLabel))}
        </table>
        ${bloqueEquipo}
        ${bloqueMensaje}
        <div style="margin-top:26px;padding-top:18px;border-top:1px solid #d4e4e3;">
          <a href="mailto:${esc(datos.email)}?subject=${encodeURIComponent('Re: ' + titulo + ' — Sterinova')}" style="display:inline-block;padding:11px 18px;border-radius:6px;background:#064852;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">Responder por correo</a>
          ${botonWhatsApp}
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 26px;background:#f5faf9;border-top:1px solid #d4e4e3;font-size:12px;color:#46595d;">
        Enviado automáticamente desde el formulario web de Sterinova. Al responder este correo le contestas directamente a ${esc(datos.nombre)}.
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ message: 'Solicitud inválida.' }, { status: 400 });
  }

  // Honeypot antispam
  if (typeof raw['bot-field'] === 'string' && raw['bot-field'].trim() !== '') {
    return Response.json({ estado: 'enviada' }, { status: 200 });
  }

  const errors: Record<string, string> = {};
  const field = (name: string, max: number, required = true) => {
    const val = raw[name];
    const text = typeof val === 'string' ? val.trim() : '';
    if ((required && !text) || text.length > max) errors[name] = 'Revisa este campo.';
    return text;
  };

  const origen = raw.origen === 'configurador' ? 'configurador' : 'contacto';
  const nombre = field('nombre', 120);
  const email = field('email', 254);
  const telefono = field('telefono', 35, false);
  const empresa = field('empresa', 140, false);
  const servicio = origen === 'configurador' ? 'equipos-para-centrales' : field('servicio', 80, false);
  const mensaje = field('mensaje', 2500, origen === 'contacto');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Escribe un correo válido.';
  if (telefono && !/^[+\d ().-]{5,35}$/.test(telefono)) errors.telefono = 'Escribe un teléfono válido.';
  if (servicio && !intereses.has(servicio)) errors.servicio = 'Selecciona un servicio disponible.';

  let metodo: string | undefined;
  let capacidad: string | undefined;
  let puertas: string | undefined;
  let automatizacion: string | undefined;

  if (origen === 'configurador') {
    metodo = field('metodo', 30);
    capacidad = field('capacidad', 140);
    puertas = field('puertas', 80);
    automatizacion = field('automatizacion', 80);
    if (!metodos.has(metodo)) errors.metodo = 'Selecciona un método disponible.';
  }

  if (Object.keys(errors).length > 0) {
    return Response.json({ message: 'Revisa los campos marcados.', errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toRaw = process.env.SOLICITUDES_DESTINATARIOS?.trim();
  const from = process.env.SOLICITUDES_FROM?.trim() || 'Sterinova Web <onboarding@resend.dev>';

  if (!apiKey || !toRaw) {
    return Response.json(
      { message: 'Falta configurar RESEND_API_KEY o SOLICITUDES_DESTINATARIOS en Netlify.' },
      { status: 503 },
    );
  }

  const to = toRaw
    .split(/[;,]/)
    .map(addr => addr.trim())
    .filter(Boolean);

  const subject =
    origen === 'configurador'
      ? `Nueva solicitud de configurador (${metodo}) — ${nombre}`
      : `Nueva solicitud de contacto — ${nombre}`;

  const html = construirHtml({
    origen,
    nombre,
    email,
    telefono,
    empresa,
    servicio,
    mensaje,
    metodo,
    capacidad,
    puertas,
    automatizacion,
  });

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      return Response.json(
        { message: 'No pudimos enviar el correo en este momento. Intenta de nuevo o usa WhatsApp.' },
        { status: 502 },
      );
    }

    return Response.json({ estado: 'enviada' }, { status: 200 });
  } catch {
    return Response.json(
      { message: 'No pudimos conectar con el servicio de correo. Intenta de nuevo o usa WhatsApp.' },
      { status: 503 },
    );
  }
}
