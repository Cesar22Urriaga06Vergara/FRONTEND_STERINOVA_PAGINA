# Publicación de la nueva web en sterinova.co

Guía operativa para TI y Comercial. La presencia de un recurso de WPForms y las fichas con carrito son evidencia pública de WordPress y de un catálogo con funciones de tienda. El proveedor de DNS, el plan de hosting, el uso real del carrito y la configuración de producción están pendientes de confirmar. [Página corporativa](https://sterinova.co/quienes-somos/) · [Categoría de productos](https://sterinova.co/product-category/indicadores-quimicos/)

## 1. Elegir el escenario

| Si ocurre esto | Aplicar |
| --- | --- |
| Se quiere probar el sitio mientras WordPress sigue atendiendo al público | A. Subdominio de revisión |
| Se quiere reemplazar WordPress y el hosting ofrece solo PHP o se prefiere una plataforma administrada | B. Plataforma compatible con Next.js |
| El hosting actual o un VPS admite procesos Node.js y permite enrutar HTTPS a la aplicación | C. Servidor propio o hosting con Node.js |
| Se deben conservar tienda, carrito, blog o administración editorial de WordPress | D. Convivencia |
| Solo se dispone de alojamiento de archivos estáticos | E. Exportación estática con adaptación |
| Solo se tiene acceso a WordPress o el acceso DNS tarda | F. Vista previa y coordinación con TI |

### A. Subdominio de revisión

1. Desplegar el frontend en una plataforma compatible o en el servidor de C. Elegir un nombre disponible como `nueva.sterinova.co`.
2. Agregar el nombre al proyecto y crear únicamente el registro de ese subdominio con el valor que entregue el proveedor. Esperar HTTPS válido.
3. Configurar `SITE_URL` con la URL de revisión y `SITE_INDEXABLE=false`. Si la revisión es privada, protegerla con autenticación del hosting. Configurar destinatarios de prueba y usar datos ficticios.
4. Ejecutar las comprobaciones de la sección 5. Tras la aprobación, aplicar B o C y la sección 4.

### B. Plataforma compatible con Next.js

1. Importar el repositorio `Frontend_Pagina` en un servicio que admita App Router, rutas POST del servidor, optimización de imágenes y redirecciones. Para Netlify, confirmar desde el panel cuál es el proyecto activo y las opciones que admite el plan.
2. Seleccionar el commit aprobado y ejecutar `npm ci` y `npm run build` mediante la configuración de la plataforma. Cargar las variables de la sección 3 y comprobar el sitio en la URL de vista previa.
3. Vincular dominio raíz y `www`, elegir el canónico y seguir la sección 4. El proveedor debe emitir o servir un certificado válido para ambos nombres.

### C. Servidor propio o hosting con Node.js

1. Confirmar versión de Node compatible con las dependencias y, si se despliega NestJS, con `--env-file-if-exists`. Confirmar acceso al proxy, reinicio automático, logs y configuración segura de variables.
2. En `Frontend_Pagina`, instalar con `npm ci` y compilar con `npm run build`. Ejecutar `npm start` bajo el supervisor del servidor. El script de inicio escucha en `127.0.0.1`. Si el proxy vive en otro contenedor o el proveedor requiere otra interfaz, configurar el arranque conforme a su red y puerto.
3. Configurar el proxy HTTPS al frontend, incluida la ruta POST `/api/solicitudes`. Mantener el runtime accesible desde el proxy. Si hay NestJS, enrutar su prefijo por separado cuando corresponda.
4. Si WordPress comparte el servidor, probar con un host de revisión antes de cambiar el host virtual principal. Aplicar la sección 4. Si ambas versiones usan la misma IP, el corte se puede hacer en la configuración del proxy y la reversión debe restaurar esa configuración.

### D. Convivencia con WordPress

- **WordPress conserva el dominio principal.** Publicar la nueva aplicación en un subdominio y enlazarla desde WordPress. Es la opción de menor alcance si la tienda sigue operando en la raíz.
- **Next.js toma la raíz y WordPress conserva la tienda o el blog.** Migrar WordPress a un subdominio como `tienda.sterinova.co`. En una copia, ajustar las URL mediante herramientas compatibles con datos serializados, revisar archivos, sesiones, carrito, pedidos, pagos, webhooks y enlaces. Si hay actividad comercial, coordinar el corte y preservar los datos generados durante la transición. Redirigir cada URL antigua a su destino aprobado.
- **Ambas apps comparten la raíz por rutas.** Usar un proxy que distribuya rutas específicas, con un inventario de prefijos, rutas de administración, medios y API. Probar sesiones, cookies, caché y redirecciones. DNS distingue nombres de host y el proxy distingue las rutas.
- **WordPress queda como CMS.** Mantener el administrador en su propio origen y conectar Next.js al contenido mediante una integración de API. Esto requiere desarrollo y pruebas de publicación, previsualización, medios y caché. Definir por separado el tratamiento de la tienda.

### E. Alojamiento de archivos estáticos

La variante actual requiere servidor para `POST /api/solicitudes`, optimización de imágenes y redirecciones de Next.js. Para usar solo archivos estáticos, adaptar la compilación a exportación estática, revisar rutas dinámicas, configurar imágenes compatibles y trasladar las redirecciones al hosting. Para conservar el formulario, llevar el POST a una función o un backend y resolver su URL, proxy o CORS según la arquitectura. Publicar esta variante después de probar esas adaptaciones. [Exportación estática de Next.js](https://nextjs.org/docs/app/guides/static-exports)

### F. Acceso limitado

Desplegar en la URL de vista previa del proveedor con los ajustes de A. Pedir a TI el contacto del administrador DNS, acceso al alojamiento o un cambio ejecutado por su responsable. Si solo se dispone del administrador de WordPress, se puede publicar un enlace autorizado a la nueva web. Para reemplazar la raíz se necesita control de DNS o del servidor web que ya atiende el dominio.

## 2. Preparar el cambio

- Identificar registrador, DNS autoritativo, hosting, propietario de WordPress y administrador de correo. Los accesos pueden estar en proveedores distintos.
- Exportar la zona o guardar tipo, nombre, destino, prioridad y TTL de cada registro. Registrar DNSSEC, CAA y cualquier CDN o proxy activo. Confirmar dependencias indirectas del correo, como un MX que apunte a la raíz.
- Respaldar archivos, base de datos y configuración de WordPress. Confirmar cómo se recupera el sitio anterior y mantenerlo operativo durante el corte.
- Inventariar páginas, publicaciones, imágenes, fichas, categorías, carrito, formularios y enlaces externos. Comparar el inventario con [las redirecciones existentes](../next.config.ts) y resolver los faltantes. Comercial define qué funciones de tienda siguen vigentes.
- Registrar el commit aprobado, destinos DNS nuevos y previos, responsables, ventana de cambio y criterio de reversión. Si se baja el TTL, hacerlo con tiempo suficiente para que expire el anterior.

## 3. Configurar solicitudes

### Flujo actual de la web

Contacto y configurador llaman a `POST /api/solicitudes` del mismo frontend Next.js. Esa ruta envía el correo directamente a Resend. Configurar `RESEND_API_KEY` como secreto del servidor, `SOLICITUDES_FROM` con el remitente verificado y `SOLICITUDES_DESTINATARIOS` con los buzones aprobados. Configurar además `SITE_URL`, `SITE_INDEXABLE` y `NEXT_PUBLIC_WHATSAPP_NUMBER` para el ambiente. Revisar el [ejemplo del frontend](../.env.example). Usar los registros exactos del panel de Resend y validar entrega y recepción.

### Si se necesita guardar solicitudes en MariaDB

El formulario actual no llama a NestJS. Si se requiere persistencia, definir la integración y qué servicio se encarga del envío para evitar duplicados. Preparar MariaDB con acceso privado y un usuario limitado. Compilar el backend con `npm run build`, probar y ejecutar `npm run migration:run` con respaldo, e iniciar con `npm start`. Configurar `DATABASE_URL`, `DATABASE_NAME`, `HOST`, `PORT` y `FRONTEND_ORIGIN` según el entorno. Habilitar `SOLICITUDES_HABILITADAS=true` tras verificar esquema y conectividad. La API usa el prefijo `/api/v1`. Probar el flujo completo desde el formulario hasta la base y el buzón. Desplegar solo la API no añade persistencia al formulario.

## 4. Vincular dominio y cortar tráfico

1. Agregar `sterinova.co` y `www.sterinova.co` en el destino, con `https://sterinova.co` como canónico propuesto. Preparar la redirección desde `www` preservando ruta y consulta.
2. Editar los registros web indicados por el proveedor. Para la raíz usar el A/AAAA o el mecanismo de alias admitido por DNS y hosting. Para `www` usar el CNAME o destino indicado. Revisar A/AAAA anteriores que puedan seguir enviando tráfico a WordPress.
3. Preservar MX, SPF, DKIM, DMARC, verificaciones y subdominios ajenos al cambio. Si excepcionalmente se trasladan los servidores de nombres, replicar y comparar toda la zona primero, coordinar DNSSEC y verificar el correo después de la delegación.
4. Verificar la resolución desde más de un resolvedor y HTTPS para raíz y `www`. Configurar `SITE_URL=https://sterinova.co` y activar `SITE_INDEXABLE=true` en la versión pública aprobada. Confirmar el resultado en metadatos, robots y sitemap.
5. Ejecutar las pruebas de aceptación mientras el alojamiento anterior sigue disponible.

## 5. Verificar aceptación

| Comprobación | Resultado esperado |
| --- | --- |
| Raíz, `www`, HTTP y HTTPS | Certificados válidos y una URL canónica, sin bucles |
| Portada, servicios, catálogo, fichas, imágenes y PDF | Cargan en escritorio y móvil |
| URL antiguas inventariadas | Cada URL abre su equivalente o aplica la decisión acordada |
| Contacto y configurador | Confirmación al usuario y recepción de cada solicitud de prueba |
| Correo corporativo | Envío y recepción externos funcionan y los registros relevantes coinciden con lo previsto |
| Carrito, tienda o CMS si siguen activos | Navegación y flujos críticos funcionan en el host asignado |
| Persistencia si se integró NestJS | La solicitud se conserva y se puede localizar sin envío duplicado |
| Indexación | La revisión queda fuera del índice y producción usa el dominio canónico |

## 6. Revertir si falla el cambio

1. Revertir si falla HTTPS, el correo corporativo, los formularios o una función crítica que no pueda recuperarse dentro de la ventana acordada.
2. Si falla solo la nueva versión, recuperar el despliegue anterior válido mediante la plataforma. Si hay que regresar a WordPress, restaurar los valores web anteriores de raíz y `www` o el host virtual previo. Si se movió la delegación DNS, coordinar la reversión con TI y mantener ambas zonas disponibles durante la transición.
3. Verificar el sitio recuperado, el correo y las funciones comerciales. Considerar las respuestas DNS en caché antes de cerrar el incidente.
4. Conservar y conciliar solicitudes o pedidos recibidos durante el corte. Registrar causa, evidencia y corrección antes de reintentar.
