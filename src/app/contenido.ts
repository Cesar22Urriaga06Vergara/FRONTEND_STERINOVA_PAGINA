export const servicios = [
  {
    slug: 'esterilizacion-eto', nombre: 'Esterilización con óxido de etileno', corto: 'Óxido de etileno',
    detalleDirectorio: '¿Tu producto es sensible al calor? Consulta si el material y el empaque son compatibles con EtO.',
    accionDirectorio: 'Revisar compatibilidad',
    // TODO: Validar con Comercial
    imagen: '/media/marca/02-eto.webp', alt: 'Operario con guantes junto al panel de control del esterilizador',
    resumen: 'Esterilización a baja temperatura para dispositivos y materiales termosensibles compatibles.',
    audiencia: 'Instituciones de salud, fabricantes de dispositivos médicos y empresas farmacéuticas que requieren evaluar el tratamiento de su producto.',
    preparar: 'Indica el producto, sus materiales, el sistema de empaque, el volumen y la fecha requerida.',
    puntos: ['Consulta institucional para cargas sensibles al calor.', 'Evaluación para fabricantes y sector farmacéutico según el producto y su empaque.', 'Definición de requisitos de validación, documentación y coordinación de entregas.'],
  },
  {
    slug: 'esterilizacion-vapor', nombre: 'Esterilización con vapor', corto: 'Vapor',
    detalleDirectorio: 'Apoyo para tu central durante mantenimientos, fallas de autoclave o picos de demanda.',
    accionDirectorio: 'Consultar disponibilidad',
    imagen: '/media/marca/03-vapor.webp', alt: 'Manos enguantadas accionando el volante del esterilizador',
    resumen: 'Esterilización para cargas compatibles con calor y humedad, con respaldo a centrales e instituciones de salud.',
    resumenFicha: 'Esterilización para cargas compatibles con calor y humedad. Ofrecemos atención programada y apoyo en contingencias.',
    audiencia: 'Clínicas, hospitales y centrales de esterilización que necesitan atención programada, soporte en contingencias o capacidad adicional.',
    preparar: 'Describe el tipo de instrumental o textil, volumen, frecuencia, requisitos de entrega y fecha de atención.',
    puntos: ['Atención programada o apoyo ante mantenimientos y picos de demanda.', 'Revisión de compatibilidad y condiciones de recepción según la carga.', 'Coordinación del servicio y de la entrega con el equipo comercial.'],
  },
  {
    slug: 'lavanderia-farmaceutica', nombre: 'Lavandería farmacéutica', corto: 'Lavandería farmacéutica',
    detalleDirectorio: 'Explora las opciones de lavado según el tipo de prenda y el área donde se usa.',
    accionDirectorio: 'Ver tipos de lavado',
    imagen: '/media/marca/04-dotacion.webp', alt: 'Dos operarios manejan dotación junto a equipos de lavado',
    resumen: 'Lavado y acondicionamiento de dotación para operaciones farmacéuticas y sectores afines.',
    audiencia: 'Fabricantes farmacéuticos, cosméticos y de dispositivos médicos que requieren un servicio según el tipo de prenda y área de uso.',
    preparar: 'Indica tipo de prenda, cantidad, frecuencia, requisitos de empaque, área de uso y logística.',
    puntos: ['Recepción y coordinación de la dotación con la empresa.', 'Consulta de lavado convencional o especial según los requisitos de la prenda.', 'Evaluación de lavado y esterilización como servicio combinado cuando aplique.'],
  },
  {
    slug: 'equipos-para-centrales', nombre: 'Equipos para centrales', corto: 'Equipos para centrales',
    detalleDirectorio: 'Si vas a instalar, renovar o ampliar tu central, consulta por esterilizadores, selladoras e incubadoras.',
    accionDirectorio: 'Explorar equipos',
    imagen: '/media/marca/05-equipos.webp', alt: 'Sala con equipos para una central',
    resumen: 'Asesoría y suministro de esterilizadores, selladoras e incubadoras para centrales.',
    audiencia: 'Centrales que van a instalar, renovar o ampliar su capacidad de esterilización.',
    preparar: 'Reúne las medidas, el tipo de carga, la capacidad estimada, el método requerido y las restricciones del espacio.',
    puntos: ['Evaluación preliminar de capacidad, puertas y automatización del esterilizador.', 'Consulta de equipos complementarios, instalación y soporte según el proyecto.', 'Búsqueda de selladoras e incubadoras mediante el catálogo.'],
  },
] as const;

export const guiaFamilias: Record<string, { uso: string; consulta: string }> = {
  'rollo-papel-grado-medico': { uso: 'Empaques para preparar productos antes de la esterilización.', consulta: 'Confirma el formato, ancho, medidas y compatibilidad con el método de tu central.' },
  'rollos-tyvek': { uso: 'Empaques Tyvek para aplicaciones de esterilización compatibles con la referencia seleccionada.', consulta: 'Confirma ancho, presentación y método indicado por el fabricante.' },
  'tela-no-tejida-sms': { uso: 'Material de empaque no tejido para preparar cargas compatibles.', consulta: 'Consulta dimensiones y presentación disponibles.' },
  'indicadores-quimicos': { uso: 'Monitoreo químico de procesos de esterilización según el tipo de indicador.', consulta: 'Indica el método, la clase de indicador y la referencia de la ficha.' },
  'indicadores-biologicos': { uso: 'Controles para el monitoreo biológico del método indicado en la referencia.', consulta: 'Confirma tiempo de lectura, incubadora compatible y presentación.' },
  'incubadoras-para-controles-biologicos': { uso: 'Lectura de controles biológicos compatibles con el equipo.', consulta: 'Indica referencia del control, tipo de lectura y capacidad requerida.' },
  'selladoras-para-papel-grado-medico': { uso: 'Preparación y sellado de empaques compatibles con el equipo.', consulta: 'Confirma material, medidas, necesidades de registro y alimentación del empaque.' },
};

export const recursos = [
  {
    slug: 'por-que-el-oxido-de-etileno-sigue-siendo-esencial-para-la-esterilizacion-medica',
    titulo: 'Óxido de etileno en la esterilización de dispositivos médicos',
    imagen: '/media/articulo-eto.jpg',
    resumen: 'Qué datos preparar para consultar la compatibilidad de un dispositivo médico con EtO.',
    puntos: [
      'Nombre o referencia del dispositivo y materiales que lo componen.',
      'Tipo de empaque y documentación disponible del fabricante.',
      'Volumen estimado y fecha requerida para el servicio.',
    ],
  },
  {
    slug: 'esterilizacion-con-eto-en-la-industria-farmaceutica-seguridad-desde-la-raiz',
    titulo: 'EtO en la industria farmacéutica',
    imagen: '/media/articulo-farma.jpg',
    resumen: 'Qué información compartir para solicitar una evaluación de esterilización en un proyecto farmacéutico.',
    puntos: [
      'Producto, uso previsto y tipo de empaque.',
      'Volumen estimado por lote y fecha requerida.',
      'Requisitos de validación y documentación definidos para el proyecto.',
    ],
  },
];

export const sedes = [
  ['Oficina principal', 'Calle 138 No. 50-55'],
  ['Recepción de producto', 'Calle 137a No. 50-62'],
  ['Lavandería industrial', 'Calle 128 bis No. 53c-52'],
].map(([nombre, direccion]) => ({
  nombre,
  direccion,
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(direccion + ', Bogotá, Colombia'),
}));

export const correoContacto = 'info@sterinova.co';
export const telefonos = {
  fijo: { texto: '(601) 371 4800', href: 'tel:+576013714800' },
  movil: { texto: '+57 318 338 8210', href: 'tel:+573183388210' },
};

export const sitio = (process.env.SITE_URL ?? 'https://sterinova.co').replace(/\/$/, '');
export const indexable = process.env.SITE_INDEXABLE === 'true';
// TODO: Validar línea oficial de WhatsApp con Comercial (573183388210 vs 573187155886)
export const comercial = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '573183388210';

export function enlaceWhatsApp(mensaje = 'Hola, Sterinova. Me gustaría recibir asesoría comercial. ¿Me pueden ayudar?') {
  return 'https://wa.me/' + comercial + '?text=' + encodeURIComponent(mensaje);
}
