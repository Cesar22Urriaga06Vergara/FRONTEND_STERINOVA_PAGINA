# Sterinova · Auditoría del catálogo y de Inicio

Revisión del 9 de diciembre de 2026. La referencia es el sitio público de Sterinova. El objetivo del catálogo es facilitar la exploración de productos y la cotización por WhatsApp. El análisis de Inicio cubre las pestañas de servicios y el carrusel «¿Por qué elegirnos?».

## Catálogo público y ficha individual

- La vitrina muestra 26 productos repartidos en tres páginas. Se observaron búsqueda, categorías con conteo, ordenamiento, tarjetas con foto y enlace a la ficha, y cotización por WhatsApp desde cada tarjeta. [Catálogo público](https://sterinova.co/products/)
- La ficha distribuye la galería con miniaturas y lupa a la izquierda, el resumen técnico y la cotización a la derecha, y los accesos a otros productos y categorías en la barra lateral. También aparecen productos relacionados debajo del contenido principal. Se observaron el campo de cantidad, el botón de WhatsApp y la categoría del producto. [Rollos PGM Plano](https://sterinova.co/product/rollos-pgm-plano/)
- En Rollos PGM Plano se revisaron las tres imágenes en orden: vista del empaque, fotografía de los rollos y tabla de tamaños y cantidades por caja. Se seleccionó la tercera miniatura y se confirmó que la tabla abrió en el diálogo ampliado. La ficha muestra el texto provisional «Tercer detalle clave».
- La ficha CT22 describe un indicador químico y lo vincula a «Indicadores biológicos». Validar la categoría contra el catálogo local y con el dueño del dato antes de hacer cambios. [Cinta CT22](https://sterinova.co/product/rollo-de-cinta-indicadora-vapor-ct22/)
- La selladora muestra funciones, opciones de control y compatibilidad. La composición de la ficha admite campos distintos según la familia: medidas y presentaciones para rollos, tipo y proceso para indicadores, y funciones y compatibilidad para equipos. [Selladora KMN 100L](https://sterinova.co/product/selladora-automatica-kmn-100l/)

## Descarga e inventario

Se descargaron **69 originales JPEG de 26 fichas**. Dos fichas tienen una imagen, doce tienen dos, cinco tienen tres y siete tienen cuatro. Se comprobó la decodificación de las 69 imágenes y que no quedaran archivos de descarga parciales.

La carpeta es [public/media/productos](../public/media/productos/). Cada subcarpeta usa el identificador público del producto y los archivos `01.jpg` a `04.jpg` siguen el orden observado en su galería. La primera imagen corresponde a la portada de la galería. Los JPEG que el frontend ya usaba directamente en la carpeta raíz se conservaron. El [inventario galerias.json](../public/media/productos/galerias.json) contiene URL de ficha y, para cada imagen, su ruta relativa y su URL original.

| Producto | Imágenes |
| --- | ---: |
| [rollos-pgm-plano](https://sterinova.co/product/rollos-pgm-plano/) | 3 |
| [rollos-pgm-con-fuelle](https://sterinova.co/product/rollos-pgm-con-fuelle/) | 3 |
| [bolsas-precortadas-grado-medico](https://sterinova.co/product/bolsas-precortadas-grado-medico/) | 2 |
| [rollos-tyvek-para-esterilizacion](https://sterinova.co/product/rollos-tyvek-para-esterilizacion/) | 3 |
| [tela-no-tejida-sms](https://sterinova.co/product/tela-no-tejida-sms/) | 2 |
| [rollo-de-cinta-indicadora-vapor-ct22](https://sterinova.co/product/rollo-de-cinta-indicadora-vapor-ct22/) | 2 |
| [hojas-de-prueba-bowie-dick-bda4](https://sterinova.co/product/hojas-de-prueba-bowie-dick-bda4/) | 2 |
| [paquete-de-prueba-bowie-dick-bd125x-1](https://sterinova.co/product/paquete-de-prueba-bowie-dick-bd125x-1/) | 2 |
| [integrador-de-un-punto-para-vapor-it26-1ys](https://sterinova.co/product/integrador-de-un-punto-para-vapor-it26-1ys/) | 3 |
| [integrador-progresivo-para-vapor-it26c](https://sterinova.co/product/integrador-progresivo-para-vapor-it26c/) | 2 |
| [rollo-de-cinta-indicadora-oxido-de-etileno-ct10](https://sterinova.co/product/rollo-de-cinta-indicadora-oxido-de-etileno-ct10/) | 2 |
| [integrador-quimico-para-eto-it12](https://sterinova.co/product/integrador-quimico-para-eto-it12/) | 2 |
| [rollo-de-cinta-indicadora-peroxido-de-higrogeno-ct40](https://sterinova.co/product/rollo-de-cinta-indicadora-peroxido-de-higrogeno-ct40/) | 2 |
| [indicador-quimico-peroxido-de-hidrogeno-cd40](https://sterinova.co/product/indicador-quimico-peroxido-de-hidrogeno-cd40/) | 1 |
| [control-biologico-vapor-24-horas-bt20](https://sterinova.co/product/control-biologico-vapor-24-horas-bt20/) | 3 |
| [control-biologico-vapor-lectrura-rapida-3-horas-bt220](https://sterinova.co/product/control-biologico-vapor-lectrura-rapida-3-horas-bt220/) | 4 |
| [control-biologico-vapor-lectrura-super-rapida-1-hora-bt222](https://sterinova.co/product/control-biologico-vapor-lectrura-super-rapida-1-hora-bt222/) | 4 |
| [control-biologico-vapor-lectrura-ultra-rapida-20-minutos-bt224](https://sterinova.co/product/control-biologico-vapor-lectrura-ultra-rapida-20-minutos-bt224/) | 4 |
| [control-biologico-eto-48-horas-bt10](https://sterinova.co/product/control-biologico-eto-48-horas-bt10/) | 1 |
| [control-biologico-eto-lectura-rapida-4-horas-bt110](https://sterinova.co/product/control-biologico-eto-lectura-rapida-4-horas-bt110/) | 4 |
| [control-biologico-eto-peroxido-de-hidrogeno-lectura-24-horas-bt91](https://sterinova.co/product/control-biologico-eto-peroxido-de-hidrogeno-lectura-24-horas-bt91/) | 2 |
| [control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96](https://sterinova.co/product/control-biologico-peroxido-de-hidrogeno-lectura-ultra-rapida-20-minutos-bt96/) | 4 |
| [incubadora-para-controles-biologicos-lectura-rapida-minibio](https://sterinova.co/product/incubadora-para-controles-biologicos-lectura-rapida-minibio/) | 4 |
| [incubadora-para-controles-biologicos-lectura-estandar-ic10-20](https://sterinova.co/product/incubadora-para-controles-biologicos-lectura-estandar-ic10-20/) | 4 |
| [selladora-manual-con-control-de-temperatura](https://sterinova.co/product/selladora-manual-con-control-de-temperatura/) | 2 |
| [selladora-automatica-kmn-100l](https://sterinova.co/product/selladora-automatica-kmn-100l/) | 2 |

## Inicio · Pestañas de servicios

Se activaron las seis pestañas en el sitio público. La barra superior tiene un ícono y una etiqueta por servicio y marca la selección. El panel inferior muestra la foto a la izquierda y el encabezado y contenido a la derecha. El primer servicio activo es EtO. El contenido admite párrafos y listas. [Inicio de Sterinova](https://sterinova.co/)

| Pestaña | Información del panel | Ícono | Foto |
| --- | --- | --- | --- |
| Esterilización Óxido de Etileno | Baja temperatura para materiales termosensibles, capacidad y operación | `icono-p.png` | `Esterilizacion-con-oxido-de-etileno-1.jpg` |
| Esterilización Vapor | Vapor saturado, materiales compatibles y continuidad ante contingencias | `icono-Esterilizacion-vapor.png` | `Foto-carrusel-Vapor-03-1.jpg` |
| Empaques para Esterilización | Oferta de marca propia y características de los empaques | `icono-Empaques-esterilizacion.png` | `EMpaque-para-esterilizacion.jpg` |
| Monitoreo Esterilización | Controles para distintos procesos, asesoría y trazabilidad | `icono-Monitoreo-Esterilizacion.png` | `Monitoreo-esterilizaicon.jpg` |
| Lavandería dotación Farmacéutica | Lavado especializado y servicio combinado con esterilización | `icono-Lavanderia-dotacion-farmaceutica.png` | `Lavanderia-dotacion-farmaceutica-1.jpg` |
| Equipos central de Esterilización | Esterilizadores, selladoras e incubadoras, con instalación, soporte y opciones comerciales | `icono-Esterilizadores.png` | `Equipos-centralesa-de-esterilizacion.jpg` |

Los recursos observados pertenecen a `https://sterinova.co/wp-content/uploads/2026/06/`. Para reutilizar el componente, cada entrada aporta identificador estable, etiqueta, ícono, foto y texto alternativo, título y bloques de contenido. El componente administra la selección y presenta un panel asociado a la pestaña activa.

## Inicio · Carrusel «¿Por qué elegirnos?»

En el HTML público se identificaron cuatro diapositivas de Smart Slider. Cada diapositiva trae su título y texto en el HTML. Los íconos pertenecen a `https://sterinova.co/wp-content/uploads/slider4/`. [Inicio de Sterinova](https://sterinova.co/)

| Orden | Diapositiva | Contenido resumido | Ícono |
| --- | --- | --- | --- |
| 1 | Capacidad instalada | Capacidad instalada para esterilización con EtO | `battery-1.png` |
| 2 | Flujos unidireccionales | Separación de producto estéril y sin esterilizar | `processor-1.png` |
| 3 | Cuartos con ventilación mecánica y filtración HEPA | Acondicionamiento en ambiente controlado antes y después del proceso | `ssd-1.png` |
| 4 | Circuito cerrado de televisión | Monitoreo de áreas críticas y trazabilidad | `ssd-1.png` |

Se verificó que la flecha siguiente cambia de la primera a la segunda, la anterior vuelve a la primera y el cuarto punto abre directamente CCTV. Hay cuatro puntos, pero el tercero y el cuarto comparten la etiqueta accesible «Slide 3». Las clases del sitio indican que las flechas se muestran al pasar el cursor. El carrusel de imágenes que aparece más abajo en Inicio es otro componente.

## Estado y límites de la evidencia

El frontend local ya tiene listado interactivo y fichas con una imagen principal, además de productos piloto con cotización por medida. Los nuevos originales quedaron organizados, con integración en React pendiente. Los recursos de Inicio se identificaron por nombre y ubicación. La descarga cubrió únicamente galerías de producto. Quedaron pendientes la validación móvil, el comportamiento en los extremos del carrusel y el envío real por WhatsApp. El flujo propuesto está en la [guía para el agente](guia-agente-catalogo-e-inicio.md).
