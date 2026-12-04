import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    // Variantes intermedias para las miniaturas y las columnas de escritorio.
    imageSizes: [32, 48, 64, 96, 128, 192, 256, 320, 384, 480, 560],
  },
  async redirects() {
    return [
      { source: '/media/728912206_122118753908752352_4669494872172160497_n.jpg', destination: '/media/lavanderia-profesional.jpg', permanent: true },
      { source: '/media/728819964_122118753950752352_2552929138426896000_n.jpg', destination: '/media/lavanderia-niveles.jpg', permanent: true },
      { source: '/media/727440973_122118753920752352_2719335090233790830_n.jpg', destination: '/media/lavanderia-proveedor.jpg', permanent: true },
      { source: '/media/731105454_122119281920752352_7859468422622972031_n.jpg', destination: '/media/lavanderia-dotacion-areas-esteriles.jpg', permanent: true },
      { source: '/media/731185554_122119281926752352_1633433377558187481_n.jpg', destination: '/media/lavanderia-trazabilidad.jpg', permanent: true },
      {
        "source": "/products",
        "destination": "/catalogo",
        "permanent": true
      },
      {
        "source": "/products/page/1",
        "destination": "/catalogo",
        "permanent": true
      },
      {
        "source": "/products/page/2",
        "destination": "/catalogo?pagina=2",
        "permanent": true
      },
      {
        "source": "/products/page/3",
        "destination": "/catalogo?pagina=3",
        "permanent": true
      },
      {
        "source": "/dispositivos-medicos-para-esterilizacion",
        "destination": "/catalogo",
        "permanent": true
      },
      {
        "source": "/esterilizacion-con-oxido-de-etileno",
        "destination": "/servicios/esterilizacion-eto",
        "permanent": true
      },
      {
        "source": "/esterilizacion-vapor",
        "destination": "/servicios/esterilizacion-vapor",
        "permanent": true
      },
      {
        "source": "/lavanderia-dotacion-farmaceutica-2",
        "destination": "/servicios/lavanderia-farmaceutica",
        "permanent": true
      },
      {
        "source": "/equipos-central-de-esterilizacion-2",
        "destination": "/servicios/equipos-para-centrales",
        "permanent": true
      },
      {
        "source": "/privacy-policy",
        "destination": "/privacidad",
        "permanent": true
      },
      {
        "source": "/product/selladora-automatica-kmn-100l",
        "destination": "/catalogo/productos/selladora-automatica-kmn-100l",
        "permanent": true
      },
      {
        "source": "/product/selladora-manual-con-control-de-temperatura",
        "destination": "/catalogo/productos/selladora-manual-con-control-de-temperatura",
        "permanent": true
      },
      {
        "source": "/product/incubadora-para-controles-biologicos-lectura-estandar-ic10-20",
        "destination": "/catalogo/productos/incubadora-para-controles-biologicos-lectura-estandar-ic10-20",
        "permanent": true
      },
      {
        "source": "/product/incubadora-para-controles-biologicos-lectura-rapida-minibio",
        "destination": "/catalogo/productos/incubadora-para-controles-biologicos-lectura-rapida-minibio",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96",
        "destination": "/catalogo/productos/indicador-biologico-peroxido-de-hidrogeno-bt96",
        "permanent": true
      },
      {
        "source": "/catalogo/productos/control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96",
        "destination": "/catalogo/productos/indicador-biologico-peroxido-de-hidrogeno-bt96",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-eto-peroxido-de-hidrogeno-lectura-24-horas-bt91",
        "destination": "/catalogo/productos/control-biologico-eto-peroxido-de-hidrogeno-lectura-24-horas-bt91",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-eto-lectura-rapida-4-horas-bt110",
        "destination": "/catalogo/productos/control-biologico-eto-lectura-rapida-4-horas-bt110",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-eto-48-horas-bt10",
        "destination": "/catalogo/productos/control-biologico-eto-48-horas-bt10",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-vapor-lectrura-ultra-rapida-20-minutos-bt224",
        "destination": "/catalogo/productos/control-biologico-vapor-lectrura-ultra-rapida-20-minutos-bt224",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-vapor-lectrura-super-rapida-1-hora-bt222",
        "destination": "/catalogo/productos/control-biologico-vapor-lectrura-super-rapida-1-hora-bt222",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-vapor-lectrura-rapida-3-horas-bt220",
        "destination": "/catalogo/productos/control-biologico-vapor-lectrura-rapida-3-horas-bt220",
        "permanent": true
      },
      {
        "source": "/product/control-biologico-vapor-24-horas-bt20",
        "destination": "/catalogo/productos/control-biologico-vapor-24-horas-bt20",
        "permanent": true
      },
      {
        "source": "/product/indicador-quimico-peroxido-de-hidrogeno-cd40",
        "destination": "/catalogo/productos/indicador-quimico-peroxido-de-hidrogeno-cd40",
        "permanent": true
      },
      {
        "source": "/product/rollo-de-cinta-indicadora-peroxido-de-higrogeno-ct40",
        "destination": "/catalogo/productos/rollo-de-cinta-indicadora-peroxido-de-higrogeno-ct40",
        "permanent": true
      },
      {
        "source": "/product/integrador-quimico-para-eto-it12",
        "destination": "/catalogo/productos/integrador-quimico-para-eto-it12",
        "permanent": true
      },
      {
        "source": "/product/rollo-de-cinta-indicadora-oxido-de-etileno-ct10",
        "destination": "/catalogo/productos/rollo-de-cinta-indicadora-oxido-de-etileno-ct10",
        "permanent": true
      },
      {
        "source": "/product/integrador-progresivo-para-vapor-it26c",
        "destination": "/catalogo/productos/integrador-progresivo-para-vapor-it26c",
        "permanent": true
      },
      {
        "source": "/product/integrador-de-un-punto-para-vapor-it26-1ys",
        "destination": "/catalogo/productos/integrador-de-un-punto-para-vapor-it26-1ys",
        "permanent": true
      },
      {
        "source": "/product/paquete-de-prueba-bowie-dick-bd125x-1",
        "destination": "/catalogo/productos/paquete-de-prueba-bowie-dick-bd125x-1",
        "permanent": true
      },
      {
        "source": "/product/hojas-de-prueba-bowie-dick-bda4",
        "destination": "/catalogo/productos/hojas-de-prueba-bowie-dick-bda4",
        "permanent": true
      },
      {
        "source": "/product/rollo-de-cinta-indicadora-vapor-ct22",
        "destination": "/catalogo/productos/rollo-de-cinta-indicadora-vapor-ct22",
        "permanent": true
      },
      {
        "source": "/product/tela-no-tejida-sms",
        "destination": "/catalogo/productos/tela-no-tejida-sms",
        "permanent": true
      },
      {
        "source": "/product/rollos-tyvek-para-esterilizacion",
        "destination": "/catalogo/productos/rollos-tyvek-para-esterilizacion",
        "permanent": true
      },
      {
        "source": "/product/bolsas-precortadas-grado-medico",
        "destination": "/catalogo/productos/bolsas-precortadas-grado-medico",
        "permanent": true
      },
      {
        "source": "/product/rollos-pgm-con-fuelle",
        "destination": "/catalogo/productos/rollos-pgm-con-fuelle",
        "permanent": true
      },
      {
        "source": "/product/rollos-pgm-plano",
        "destination": "/catalogo/productos/rollos-pgm-plano",
        "permanent": true
      },
      {
        "source": "/product-category/incubadoras-para-controles-biologicos",
        "destination": "/catalogo/categorias/incubadoras-para-controles-biologicos",
        "permanent": true
      },
      {
        "source": "/product-category/indicadores-biologicos",
        "destination": "/catalogo/categorias/indicadores-biologicos",
        "permanent": true
      },
      {
        "source": "/product-category/indicadores-quimicos",
        "destination": "/catalogo/categorias/indicadores-quimicos",
        "permanent": true
      },
      {
        "source": "/product-category/rollo-papel-grado-medico",
        "destination": "/catalogo/categorias/rollo-papel-grado-medico",
        "permanent": true
      },
      {
        "source": "/product-category/rollos-tyvek",
        "destination": "/catalogo/categorias/rollos-tyvek",
        "permanent": true
      },
      {
        "source": "/product-category/selladoras-para-papel-grado-medico",
        "destination": "/catalogo/categorias/selladoras-para-papel-grado-medico",
        "permanent": true
      },
      {
        "source": "/product-category/tela-no-tejida-sms",
        "destination": "/catalogo/categorias/tela-no-tejida-sms",
        "permanent": true
      },
      {
        "source": "/por-que-el-oxido-de-etileno-sigue-siendo-esencial-para-la-esterilizacion-medica",
        "destination": "/recursos/por-que-el-oxido-de-etileno-sigue-siendo-esencial-para-la-esterilizacion-medica",
        "permanent": true
      },
      {
        "source": "/esterilizacion-con-eto-en-la-industria-farmaceutica-seguridad-desde-la-raiz",
        "destination": "/recursos/esterilizacion-con-eto-en-la-industria-farmaceutica-seguridad-desde-la-raiz",
        "permanent": true
      }
    ];
  },
};

export default config;
