# Sterinova · Guía para el agente de implementación

**Rol** — Actúa como responsable de implementación frontend en `C:/Users/urria/Frontend_Pagina`. Lee primero esta guía y la [auditoría](auditoria-catalogo-e-inicio.md). Usa el [inventario de galerías](../public/media/productos/galerias.json) como referencia de archivos y procedencia.

**Objetivo** — Llevar el patrón de vitrina y ficha individual orientada a cotización al catálogo de Sterinova. Implementar después las pestañas de servicios y el carrusel de Inicio en el orden indicado.

**Arquitectura** — Reutiliza las rutas, el modelo de producto, los componentes de imagen y el generador de enlaces de WhatsApp existentes. Mantén los datos de pestañas y diapositivas separados de la lógica de interacción. Consume las imágenes de producto desde rutas locales.

**Tecnología** — Next.js 16, React 19, TypeScript y Tailwind 4. Node.js 20.9 o posterior según el proyecto. Aplica las instrucciones de `AGENTS.md`.

## Orden de trabajo

### 1. Confirmar datos y puntos de entrada

- [ ] Lee `src/app/catalog.data.ts`, `src/app/catalogo/listado.tsx`, `src/app/catalogo/catalogo-interactivo.tsx`, la ficha `src/app/catalogo/productos/[slug]/page.tsx`, `cotizar-medida.tsx` y `src/app/contenido.ts`. Sigue cómo se obtienen los productos, qué utiliza cada consumidor y cómo se arma el mensaje de WhatsApp.
- [ ] Cruza los 26 identificadores del inventario con los del catálogo local. Usa un mapeo explícito si hay diferencias de escritura. Verifica que existan las 69 rutas y registra cualquier discrepancia de categoría, nombre o especificación. Trata CT22 y el texto provisional de Rollos PGM Plano como casos editoriales por revisar.

### 2. Implementar la ficha piloto de Rollos PGM Plano

- [ ] En la ruta de ficha existente, integra las tres imágenes en orden y conserva la portada que usan los consumidores actuales. Muestra el nombre del producto, el resumen técnico, su categoría y la cotización junto a la galería en escritorio. En móvil ordena galería, resumen, cotización y relacionados.
- [ ] Da a cada miniatura un control con nombre accesible y estado de selección. Permite ampliar la imagen seleccionada y cerrar el visor con Escape, devolviendo el foco al control de apertura. Mantén la tabla de medidas legible sin recortar la imagen.
- [ ] Reutiliza la selección de medida del piloto y el generador de WhatsApp. Si se incorpora cantidad, valida un entero positivo y agrega la cantidad al mensaje junto con el producto y la medida elegida cuando aplique.
- [ ] Verifica en navegador la tercera miniatura, el visor, la selección de medida y el mensaje generado. Inspecciona el enlace de WhatsApp con datos de prueba.

### 3. Extender las galerías y completar la vitrina

- [ ] Generaliza el piloto a las 26 fichas. Verifica una ficha con una sola imagen, una con dos, el piloto con tres y una con cuatro. Para una sola imagen, presenta la foto sin navegación redundante. Mantén metadatos, URLs públicas, enlaces de categorías y estados de producto inexistente.
- [ ] Ajusta la vitrina en los componentes existentes. Haz que imagen y nombre permitan abrir la ficha y que el acceso a cotización sea fácil de distinguir. Conserva los filtros, la búsqueda y la paginación, incluida la navegación al cargar directamente una URL filtrada. Define el orden con criterios disponibles en el catálogo local, como nombre o el orden vigente.
- [ ] En escritorio y móvil prueba búsqueda, categoría, paginación, estado sin resultados, acceso directo a una ficha y vuelta a la vitrina. Verifica carga de imágenes locales y cotización en fichas con y sin medida.

### 4. Implementar las pestañas de Inicio

- [ ] Lee `src/app/page.tsx` y sus dependencias. Usa las seis entradas documentadas y vincula cada una con su foto, título y bloques de contenido. Parte de los recursos locales existentes y resuelve cualquier faltante usando las referencias de la auditoría.
- [ ] Renderiza la barra de íconos y el panel de dos columnas. En móvil coloca foto y texto en una columna y permite recorrer las seis opciones. Implementa `tablist`, `tab` y `tabpanel` con foco visible y navegación por teclado.
- [ ] Verifica las seis selecciones, la correspondencia de foto y contenido, el foco por teclado y la disposición en pantalla estrecha.

### 5. Implementar el carrusel de Inicio

- [ ] Define cuatro diapositivas en el orden de la auditoría. Cada una aporta un identificador único, título, texto e ícono. Usa el mismo estado para actualizar tarjeta, flechas y puntos. Da al cuarto punto su propio nombre accesible.
- [ ] Verifica que avanzar y retroceder cambie una sola tarjeta, que cada punto lleve a su tarjeta y que cambiar de tarjeta actualice el punto activo. Define y comprueba el comportamiento en los extremos. En móvil, mantén los controles accesibles al tacto y al teclado.

### 6. Verificar y entregar

- [ ] Ejecuta `npm run lint`, `npm run typecheck` y `npm run build` desde el frontend. Espera un código de salida cero en los tres comandos.
- [ ] Registra las rutas y casos probados, las diferencias editoriales abiertas y las decisiones sobre imágenes, cantidad y navegación. Entrega el estado de cada fase. Cualquier publicación requiere que el usuario la solicite.
