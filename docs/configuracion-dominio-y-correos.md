# Guía de Configuración de Dominio y Correos — Sitio Web Sterinova

Documento técnico de entrega para el equipo de Ingeniería / TI con los pasos necesarios para habilitar el envío de solicitudes comerciales desde el nuevo sitio web en **Netlify** hacia los correos corporativos de `@sterinova.co`.

---

## Resumen de lo requerido

1. **Verificar el dominio `sterinova.co` en Resend** (agregar 3 registros DNS) para autorizar el envío de correos HTML corporativos desde `notificaciones@sterinova.co`.
2. **Crear un alias / grupo de distribución (`solicitudes@sterinova.co`)** que reenvíe a los 5 correos comerciales (así cada solicitud consume **1 solo envío** en lugar de 5, aprovechando los **3.000 envíos/mes gratuitos** de Resend).
3. **Actualizar las variables de entorno en Netlify** y ejecutar un redeploy.

---

## Paso 1: Agregar registros DNS para Resend

En el proveedor donde se administran los DNS de **`sterinova.co`**, agregar los **3 registros obligatorios** que entrega la pantalla *Domains → sterinova.co* de Resend:

| Propósito | Tipo | Nombre / Host | Contenido / Valor | TTL |
| --- | --- | --- | --- | --- |
| Verificación DKIM | `TXT` | `resend._domainkey` | *(Valor `p=MIGfMA...` generado en Resend)* | Automático |
| Envío (Bounce/Return-Path) | `MX` | `send` | *(Valor `feedback-smtp...` generado en Resend, prioridad `10`)* | Automático |
| Envío (SPF) | `TXT` | `send` | *(Valor `v=spf1 include:amazonses.com ~all` generado en Resend)* | Automático |

> **Nota para TI:**
> * Estos registros **NO afectan** el funcionamiento actual del correo corporativo de `@sterinova.co`, ya que los registros MX y SPF de Resend se configuran sobre el subdominio `send`.
> * El registro `DMARC` (`_dmarc`) es opcional si ya existe uno en el dominio.
> * **No** habilitar la opción *"Habilitar la recepción"* en Resend.

Una vez agregados los registros DNS, hacer clic en **"He añadido los registros"** en Resend hasta que el estado cambie a **`Verified`**.

---

## Paso 2: Crear alias / grupo de distribución 5 en 1 (`solicitudes@sterinova.co`)

Para que un único envío desde la web llegue simultáneamente a todo el equipo sin multiplicar el consumo de cuota:

* **Dirección del grupo/alias a crear:** `solicitudes@sterinova.co`
* **Destinatarios que debe incluir:**
  * `comercial1@sterinova.co`
  * `comercial2@sterinova.co`
  * `comercial3@sterinova.co`
  * `atencionalcliente@sterinova.co`
  * `info@sterinova.co`

### Según el proveedor de correo:
* **Google Workspace:** *Admin Console → Directorio → Grupos → Crear grupo* (`solicitudes@sterinova.co`), agregar los 5 miembros y permitir *"Cualquier usuario en la web"* puede publicar/enviar mensajes al grupo.
* **Microsoft 365:** *Centro de administración → Equipos y grupos → Grupos activos → Lista de distribución* (`solicitudes@sterinova.co`), agregar los 5 miembros y activar *"Permitir que personas ajenas a la organización envíen correo electrónico a esta lista de distribución"*.
* **cPanel / Hosting tradicional:** *Correo electrónico → Reenviadores → Agregar reenviador* para `solicitudes@sterinova.co` apuntando a cada una de las 5 direcciones.

*(Alternativa temporal: si no se crea el grupo de inmediato, se pueden colocar los 5 correos separados por coma en `SOLICITUDES_DESTINATARIOS`; el plan gratuito de Resend cubrirá hasta 600 solicitudes de clientes al mes).*

---

## Paso 3: Actualizar variables de entorno en Netlify

Ingresar a **Netlify → Proyecto `sterinova-web` → Project configuration → Environment variables** y dejar configuradas las siguientes variables:

| Variable | Valor recomendado para producción | Secreta |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_...` *(API Key generada en Resend)* | Sí |
| `SOLICITUDES_FROM` | `Sterinova Web <notificaciones@sterinova.co>` | No |
| `SOLICITUDES_DESTINATARIOS` | `solicitudes@sterinova.co` *(o los 5 correos separados por coma)* | No |
| `SITE_URL` | `https://sterinova.co` *(o `https://sterinova-web.netlify.app` mientras se apunta el dominio)* | No |
| `SITE_INDEXABLE` | `true` *(activar solo cuando salga con el dominio definitivo)* | No |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `573183388210` | No |

Después de guardar las variables:
1. Ir a **Deploys → Trigger deploy → Deploy site**.
2. Probar un envío en `/contacto` y otro en `/servicios/equipos-para-centrales/configurador` para confirmar recepción en los 5 buzones.

---

## Paso 4 (Opcional): Apuntar el dominio principal `sterinova.co` a Netlify

Cuando se decida publicar el nuevo sitio sobre el dominio oficial:
1. En Netlify ir a **Domain management → Add a domain** y agregar `sterinova.co`.
2. Configurar los registros DNS (`A` / `CNAME`) indicados por Netlify en el proveedor de dominio.
3. Netlify emitirá automáticamente el certificado SSL (HTTPS) y desaparecerá la insignia de *Powered by Netlify*.
