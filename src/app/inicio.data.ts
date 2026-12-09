export type IconoPestana = 'eto' | 'vapor' | 'empaques' | 'monitoreo' | 'lavanderia' | 'equipos';

export type PestanaServicio = {
  id: string;
  etiqueta: string;
  icono: IconoPestana;
  foto: string;
  alt: string;
  titulo: string;
  parrafos: readonly string[];
  puntos: readonly string[];
  enlace: string;
  textoEnlace: string;
};

export const pestanasServicios: readonly PestanaServicio[] = [
  {
    id: 'eto',
    etiqueta: 'Esterilización Óxido de Etileno',
    icono: 'eto',
    foto: '/media/marca/02-eto.webp',
    alt: 'Operario con guantes junto al panel de control del esterilizador con óxido de etileno',
    titulo: 'Esterilización con óxido de etileno',
    parrafos: [
      'Proceso a baja temperatura diseñado para dispositivos médicos y materiales termosensibles compatibles con EtO.',
    ],
    puntos: [
      'Atención a cargas institucionales e industriales con programación coordinada.',
      'Evaluación de compatibilidad según material, sistema de empaque y volumen.',
      'Coordinación de requisitos de validación, documentación y entregas.',
    ],
    enlace: '/servicios/esterilizacion-eto',
    textoEnlace: 'Conocer servicio de EtO',
  },
  {
    id: 'vapor',
    etiqueta: 'Esterilización Vapor',
    icono: 'vapor',
    foto: '/media/marca/03-vapor.webp',
    alt: 'Manos enguantadas accionando el volante de un esterilizador de vapor',
    titulo: 'Esterilización con vapor saturado',
    parrafos: [
      'Atención programada y respaldo operativo para centrales de esterilización ante mantenimientos, fallas de autoclave o picos de demanda.',
    ],
    puntos: [
      'Compatible con instrumental, textiles y cargas resistentes al calor y la humedad.',
      'Continuidad operativa para clínicas, hospitales y centrales de esterilización.',
      'Revisión de condiciones de recepción y entrega coordinada con Comercial.',
    ],
    enlace: '/servicios/esterilizacion-vapor',
    textoEnlace: 'Conocer servicio de vapor',
  },
  {
    id: 'empaques',
    etiqueta: 'Empaques para Esterilización',
    icono: 'empaques',
    foto: '/media/marca/07-empaques.webp',
    alt: 'Empaques de papel grado médico, Tyvek y tela no tejida SMS para esterilización',
    titulo: 'Empaques para esterilización',
    parrafos: [
      'Oferta de marca propia en rollos de papel grado médico, bolsas precortadas, rollos Tyvek y tela no tejida SMS.',
    ],
    puntos: [
      'Rollos planos y con fuelle en múltiples anchos y presentaciones.',
      'Compatibilidad con procesos de vapor, óxido de etileno y peróxido de hidrógeno según referencia.',
      'Cotización directa por medida desde el catálogo.',
    ],
    enlace: '/catalogo/categorias/rollo-papel-grado-medico',
    textoEnlace: 'Ver empaques en el catálogo',
  },
  {
    id: 'monitoreo',
    etiqueta: 'Monitoreo Esterilización',
    icono: 'monitoreo',
    foto: '/media/marca/08-monitoreo.webp',
    alt: 'Indicadores químicos y controles biológicos para monitoreo de esterilización',
    titulo: 'Monitoreo de esterilización',
    parrafos: [
      'Indicadores químicos, pruebas Bowie & Dick y controles biológicos para respaldar la trazabilidad de tus procesos.',
    ],
    puntos: [
      'Cintas indicadoras, integradores químicos y controles biológicos para vapor, EtO y peróxido.',
      'Opciones de lectura estándar, rápida, súper rápida y ultra rápida.',
      'Asesoría para seleccionar referencias compatibles con tus incubadoras y ciclos.',
    ],
    enlace: '/catalogo/categorias/indicadores-biologicos',
    textoEnlace: 'Explorar indicadores',
  },
  {
    id: 'lavanderia',
    etiqueta: 'Lavandería dotación Farmacéutica',
    icono: 'lavanderia',
    foto: '/media/marca/04-dotacion.webp',
    alt: 'Operarios manejando dotación farmacéutica junto a equipos de lavado especializado',
    titulo: 'Lavandería para dotación farmacéutica',
    parrafos: [
      'Lavado y acondicionamiento especializado de prendas para operaciones farmacéuticas, cosméticas y de dispositivos médicos.',
    ],
    puntos: [
      'Lavado convencional o especial según tipo de prenda y área de uso.',
      'Posibilidad de servicio combinado de lavado y esterilización.',
      'Recepción y logística coordinadas con la operación de cada empresa.',
    ],
    enlace: '/servicios/lavanderia-farmaceutica',
    textoEnlace: 'Ver lavandería farmacéutica',
  },
  {
    id: 'equipos',
    etiqueta: 'Equipos central de Esterilización',
    icono: 'equipos',
    foto: '/media/marca/05-equipos.webp',
    alt: 'Sala equipada con esterilizadores, selladoras e incubadoras para una central',
    titulo: 'Equipos para centrales de esterilización',
    parrafos: [
      'Suministro y asesoría en esterilizadores, selladoras e incubadoras para instalar, renovar o ampliar tu central.',
    ],
    puntos: [
      'Evaluación preliminar de capacidad, puertas, automatización y espacio.',
      'Selladoras manuales y automáticas, e incubadoras para controles biológicos.',
      'Acompañamiento en instalación, soporte y opciones comerciales según proyecto.',
    ],
    enlace: '/servicios/equipos-para-centrales',
    textoEnlace: 'Explorar equipos',
  },
];

export type IconoDiapositiva = 'capacidad' | 'flujos' | 'hepa' | 'cctv';

export type DiapositivaRespaldo = {
  id: string;
  titulo: string;
  texto: string;
  icono: IconoDiapositiva;
  etiquetaPunto: string;
};

export const diapositivasRespaldo: readonly DiapositivaRespaldo[] = [
  {
    id: 'capacidad-instalada',
    titulo: 'Capacidad instalada',
    texto: 'Infraestructura dedicada para absorber lotes clínicos e industriales de óxido de etileno con continuidad y tiempos de respuesta confiables.',
    icono: 'capacidad',
    etiquetaPunto: 'Diapositiva 1: Capacidad instalada',
  },
  {
    id: 'flujos-unidireccionales',
    titulo: 'Flujos unidireccionales',
    texto: 'Separamos el recorrido del producto estéril y sin esterilizar para reducir riesgos de contaminación cruzada en cada etapa del proceso.',
    icono: 'flujos',
    etiquetaPunto: 'Diapositiva 2: Flujos unidireccionales',
  },
  {
    id: 'ventilacion-hepa',
    titulo: 'Cuartos con ventilación mecánica y filtración HEPA',
    texto: 'Las áreas de acondicionamiento operan en ambiente controlado antes y después del proceso de esterilización.',
    icono: 'hepa',
    etiquetaPunto: 'Diapositiva 3: Cuartos con ventilación mecánica y filtración HEPA',
  },
  {
    id: 'circuito-cerrado-tv',
    titulo: 'Circuito cerrado de televisión',
    texto: 'Monitoreamos de forma continua las áreas críticas de la operación para fortalecer el control operativo y la trazabilidad.',
    icono: 'cctv',
    etiquetaPunto: 'Diapositiva 4: Circuito cerrado de televisión',
  },
];
