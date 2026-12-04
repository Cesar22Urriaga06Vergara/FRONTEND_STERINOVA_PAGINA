import type { servicios } from '../contenido';

export const categoriasFotos = [
  { slug: 'instalaciones', nombre: 'Instalaciones' },
  { slug: 'operacion', nombre: 'Operación' },
  { slug: 'equipos', nombre: 'Equipos' },
  { slug: 'equipo-humano', nombre: 'Equipo humano' },
] as const;

export type FotoGaleria = {
  id: string;
  src: `/media/${string}.${'jpg' | 'png'}`;
  ancho: number;
  alto: number;
  categoria: typeof categoriasFotos[number]['slug'];
  servicio?: typeof servicios[number]['slug'];
  soloGaleria?: true;
  lectura?: readonly string[];
  tituloCorto: string;
  titulo: string;
  alt: string;
};

export const imagenPortafolio = {
  id: 'portafolio-sterinova', src: '/media/portafolio.png', ancho: 1350, alto: 540,
  tituloCorto: 'Portafolio Sterinova',
  categoria: 'operacion',
  titulo: 'Portafolio de Sterinova',
  alt: 'Portafolio de Sterinova: esterilización con EtO o vapor, indicadores químicos y controles biológicos, equipos para centrales y lavandería farmacéutica.',
  lectura: [
    'Esterilización con óxido de etileno o vapor. Indicadores químicos y controles biológicos. Equipos para esterilización. Lavandería farmacéutica.',
    'Seguridad que protege vidas. Calidad que genera confianza. Soluciones integrales para tu tranquilidad. Tecnología, experiencia y compromiso para un futuro más seguro.',
  ],
} satisfies FotoGaleria;

const fotoOperacionEtO = {
  id: 'operacion-eto', src: '/media/planta.jpg', ancho: 879, alto: 672,
  tituloCorto: 'Operación con EtO',
  categoria: 'operacion', servicio: 'esterilizacion-eto',
  titulo: 'Operación de esterilización con EtO',
  alt: 'Operario con protección respiratoria manejando el panel de un esterilizador.',
} satisfies FotoGaleria;

export const fotosGaleria: readonly FotoGaleria[] = [
  fotoOperacionEtO,
  {
    id: 'controles-eto', src: '/media/eto-instalaciones.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Controles de EtO',
    categoria: 'equipos', servicio: 'esterilizacion-eto',
    titulo: 'Controles del esterilizador con EtO',
    alt: 'Operario con guantes azules usando el panel de control del equipo.',
  },
  {
    id: 'exterior-sede', src: '/media/vapor-central.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Exterior de la sede',
    categoria: 'instalaciones', servicio: 'esterilizacion-vapor',
    titulo: 'Exterior de la sede de Sterinova',
    alt: 'Personal de Sterinova junto a los vehículos estacionados frente a la sede.',
  },
  {
    id: 'operacion-vapor', src: '/media/vapor-operacion.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Operación con vapor',
    categoria: 'operacion', servicio: 'esterilizacion-vapor',
    titulo: 'Operación de esterilización con vapor',
    alt: 'Manos enguantadas accionando el volante de la puerta del esterilizador.',
  },
  {
    id: 'equipos-lavanderia', src: '/media/lavado.jpg', ancho: 1024, alto: 683,
    tituloCorto: 'Equipos de lavandería',
    categoria: 'equipos', servicio: 'lavanderia-farmaceutica',
    titulo: 'Equipos de lavandería farmacéutica',
    alt: 'Operario con indumentaria de protección junto al panel de un equipo de lavado.',
  },
  {
    id: 'manejo-dotacion', src: '/media/lavado-dotacion.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Manejo de dotación',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica',
    titulo: 'Manejo de dotación en lavandería',
    alt: 'Dos operarios manipulan prendas frente a las puertas circulares de los equipos de lavandería.',
  },
  {
    id: 'sala-central', src: '/media/equipamiento.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Sala de equipos',
    categoria: 'instalaciones', servicio: 'equipos-para-centrales',
    titulo: 'Sala con equipos para una central',
    alt: 'Sala con equipos de acero inoxidable instalados uno junto al otro.',
  },
  {
    id: 'apoyo-central', src: '/media/equipo-central.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Equipos para centrales',
    categoria: 'equipos', servicio: 'equipos-para-centrales',
    titulo: 'Equipamiento de apoyo para centrales',
    alt: 'Composición de tres equipos sobre un fondo con personal de operación.',
  },
  {
    id: 'equipo-sterinova', src: '/media/equipo-humano.jpg', ancho: 1024, alto: 512,
    tituloCorto: 'Equipo Sterinova',
    categoria: 'equipo-humano',
    titulo: 'Equipo humano de Sterinova',
    alt: 'Personal de Sterinova reunido frente a la sede, con los vehículos al fondo.',
  },
  {
    id: 'equipo-oficina', src: '/media/empresa.jpg', ancho: 1024, alto: 576,
    tituloCorto: 'Equipo de oficina',
    categoria: 'equipo-humano',
    titulo: 'Equipo en la oficina de Sterinova',
    alt: 'Cuatro integrantes del equipo posan alrededor de una mesa de reuniones.',
  },
  {
    id: 'reunion-oficina', src: '/media/empresa-operacion.jpg', ancho: 1024, alto: 576,
    tituloCorto: 'Reunión de trabajo',
    categoria: 'equipo-humano',
    titulo: 'Reunión de trabajo',
    alt: 'Integrantes del equipo revisan documentos en una sala de reuniones.',
  },
  {
    id: 'control-producto-eto', src: '/media/eto.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Manipulación en EtO',
    categoria: 'operacion', servicio: 'esterilizacion-eto',
    titulo: 'Manipulación de producto en el área de EtO',
    alt: 'Operario con indumentaria de protección sostiene un recipiente blanco.',
  },
  {
    id: 'esterilizacion-farmaceutica', src: '/media/articulo-farma.jpg', ancho: 1024, alto: 576,
    tituloCorto: 'Esterilización farmacéutica',
    categoria: 'operacion', servicio: 'esterilizacion-eto',
    titulo: 'Esterilización para la industria farmacéutica',
    alt: 'Operario con protección respiratoria y guantes junto a la puerta de un esterilizador.',
  },
  {
    id: 'panel-vapor', src: '/media/operacion.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Control de vapor',
    categoria: 'operacion', servicio: 'esterilizacion-vapor',
    titulo: 'Control del esterilizador de vapor',
    alt: 'Operario ajusta la pantalla de un esterilizador de puerta circular.',
  },
  {
    id: 'area-lavanderia', src: '/media/lavanderia.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Área de acondicionamiento',
    categoria: 'instalaciones', servicio: 'lavanderia-farmaceutica',
    titulo: 'Área de acondicionamiento de dotación',
    alt: 'Operario con indumentaria de protección manipula prendas en una mesa de trabajo.',
  },
  {
    id: 'esterilizador-central', src: '/media/equipos.jpg', ancho: 879, alto: 672,
    tituloCorto: 'Esterilizador central',
    categoria: 'equipos', servicio: 'equipos-para-centrales',
    titulo: 'Esterilizador instalado en una central',
    alt: 'Esterilizador de acero inoxidable junto a las conexiones de la sala.',
  },
  {
    id: 'insumos-central', src: '/media/dispositivos.jpg', ancho: 1024, alto: 427,
    tituloCorto: 'Insumos y monitoreo',
    categoria: 'equipos', servicio: 'equipos-para-centrales',
    titulo: 'Insumos y monitoreo para centrales',
    alt: 'Composición de empaques e indicadores junto a un operario manipulando material.',
  },
  {
    id: 'lavanderia-profesional', src: '/media/lavanderia-profesional.jpg', ancho: 1122, alto: 1402,
    tituloCorto: 'Lavandería profesional',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica', soloGaleria: true,
    titulo: 'Lavandería profesional para sectores con requisitos de higiene',
    alt: 'Pieza de lavandería profesional con una operaria en una máquina y un mensaje sobre textiles trazables para los sectores salud, farmacéutico e industrial.',
    lectura: [
      'Higiene que protege. Textiles limpios, seguros y trazables para el sector salud, farmacéutico e industrial.',
      'Esterilización integrada, seguridad microbiológica, trazabilidad total y ambientes controlados.',
    ],
  },
  {
    id: 'niveles-lavanderia', src: '/media/lavanderia-niveles.jpg', ancho: 1122, alto: 1402,
    tituloCorto: 'Tres niveles de servicio',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica',
    titulo: 'Tres niveles del servicio de lavandería',
    alt: 'Gráfico con textiles doblados que enumera lavado convencional, lavado especial y lavado especial con esterilización.',
    lectura: [
      'Lavado convencional. Limpieza eficiente para áreas no estériles.',
      'Lavado especial. Enjuague adicional y ambiente controlado para áreas limpias.',
      'Lavado especial con esterilización. Proceso integral con esterilización en vapor.',
    ],
  },
  {
    id: 'lavanderia-proveedor', src: '/media/lavanderia-proveedor.jpg', ancho: 1122, alto: 1402,
    tituloCorto: 'Un solo proveedor',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica', soloGaleria: true,
    titulo: 'Lavado y esterilización con un mismo proveedor',
    alt: 'Pieza con textiles dentro de una lavadora que destaca bioseguridad, trazabilidad y esterilización adicional.',
    lectura: [
      'Un solo proceso. Un solo proveedor. Máxima confianza para el cuidado de tus textiles.',
      'Bioseguridad, trazabilidad total y esterilización adicional. Contacto de lavandería profesional: www.sterinova.co y 318 715 5886.',
    ],
  },
  {
    id: 'dotacion-areas-esteriles', src: '/media/lavanderia-dotacion-areas-esteriles.jpg', ancho: 1122, alto: 1402,
    tituloCorto: 'Dotación para áreas estériles',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica', soloGaleria: true,
    titulo: 'Dotación para áreas estériles',
    alt: 'Pieza con prendas empacadas en un equipo. Menciona seguridad microbiológica, trazabilidad, ambientes controlados y transporte especializado.',
    lectura: [
      'Dotación lista para áreas estériles. Sterinova integra esterilización para ofrecer mayor control y seguridad.',
      'Esterilización adicional, seguridad microbiológica, trazabilidad total, ambientes controlados y transporte especializado.',
    ],
  },
  {
    id: 'trazabilidad-lavanderia', src: '/media/lavanderia-trazabilidad.jpg', ancho: 1122, alto: 1402,
    tituloCorto: 'Trazabilidad de la dotación',
    categoria: 'operacion', servicio: 'lavanderia-farmaceutica', soloGaleria: true,
    titulo: 'Trazabilidad de la dotación de principio a fin',
    alt: 'Gráfico de lavandería con una mano registrando información. Resume recepción, lavado, esterilización y entrega.',
    lectura: [
      'Recepción. Registro y verificación de cada prenda. Lavado. Control de lotes y seguimiento del proceso.',
      'Esterilización. Esterilización en vapor y validación de cada ciclo. Entrega. Empaque, etiquetado y confirmación de salida.',
      'Control en cada etapa del proceso con identificación única, historial detallado, procesos validados y seguimiento en tiempo real.',
    ],
  },
  imagenPortafolio,
];
