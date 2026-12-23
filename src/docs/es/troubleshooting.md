<!-- f4f9760ed638 -->

# Solución de problemas

Problemas que surgen al alojar Pairlist. Los errores que solo aparecen detrás de nginx se tratan también en [operations.md](operations.md#nginx-on-the-host).

**`docker compose up` se detiene con `required variable DOMAIN is missing a value`.** Define `DOMAIN` en el `.env` que está junto a `compose.yaml` (`cp .env.example .env`). Los scripts de `ops/` no leen `.env`; pasa el nombre de host como último argumento.

**El puerto 80 o 443 ya está en uso.** Hay otro servidor web en el host. Úsalo como proxy en lugar de Caddy: consulta [nginx ya instalado en el host](configuration.md#existing-nginx-on-the-host) (`PROXY=host`).

**El sitio no carga o el navegador avisa sobre el certificado.** Caddy solo puede obtener un certificado cuando el registro DNS de `DOMAIN` apunta al host y los puertos 80 y 443 son accesibles desde internet. Revisa `docker compose logs proxy` y abre los dos puertos en el cortafuegos del host y en el de tu proveedor.

**No se puede iniciar sesión por HTTP sin cifrar en una dirección de la red local.** Las cookies llevan la marca `Secure`, e `INSECURE=1` se ignora salvo que `HOST` sea `127.0.0.1`. Usa HTTPS, o accede a un servidor de desarrollo en `127.0.0.1` mediante un túnel SSH (`ssh -L 3847:127.0.0.1:3847 your-server`) o, para un teléfono conectado por USB, con `adb reverse tcp:3847 tcp:3847`.

**La subida de archivos falla con 413 detrás de nginx.** nginx limita de forma predeterminada el cuerpo de las peticiones a 1 MB. Los adjuntos se envían en base64, así que 5 MiB se convierten en unos 7 MB. Define `client_max_body_size 8m;` como en `ops/nginx.conf.example`.

**Las actualizaciones en tiempo real se interrumpen o el proxy devuelve 504 al cabo de un minuto.** Algún tiempo de espera del proxy es más corto que el long poll de 25 segundos. Mantén `proxy_read_timeout` en 60 s o más.

**Los recordatorios no llegan.** Comprueba que el dispositivo tenga los recordatorios activados (**Activar recordatorios** en el menú de la cuenta) y que las notificaciones estén permitidas. Las notificaciones push web necesitan HTTPS y un navegador de la lista de compatibles. En Android, permite las alarmas y recordatorios y excluye la app de las medidas agresivas de ahorro de batería. La entrega no está garantizada, y los recordatorios perdidos durante una interrupción no se envían después.

**El inicio de sesión devuelve 429 «Inténtalo de nuevo en un minuto».** Por minuto, el servidor permite 30 intentos por dirección de cliente y 3 intentos fallidos por cuenta y dirección. Además, ejecuta como máximo dos cálculos de contraseña a la vez. Espera un minuto. Si les ocurre a varias personas a la vez, la app ve la dirección del proxy en todas las peticiones: comprueba que el proxy defina `X-Forwarded-For` y que `TRUST_PROXY=1` esté activado.

**Alguien ha olvidado su contraseña.** Ejecuta `docker compose exec -T app node server/index.js recover USERNAME` y entrégale el código en privado. Es válido durante 15 minutos; se introduce en **¿Has olvidado la contraseña?**.

**El servidor se detiene con `pairlist: PORT must be…`, `INSECURE must be 0 or 1…` o `cannot open the database in DATA=…`.** El mensaje indica la variable. `PORT` debe ser un número entero hasta 65535, `INSECURE` y `TRUST_PROXY` deben ser `0` o `1`, `UPDATE_URL` debe ser una dirección web o estar vacía, y `DATA` debe ser un directorio que el servidor pueda crear y en el que pueda escribir.

**El servidor falla al arrancar o `pnpm install` muestra un aviso sobre la versión de Node.** Pairlist necesita Node 24 para `node:sqlite`. Comprueba `node -v`.

**Al mover una tarea aparece «Mueve o elimina antes las subtareas».** El servidor es más antiguo que la app y no puede mover una tarea junto con sus subtareas. [Actualiza el servidor](../README.md#updating).

**El navegador no avisa de una versión nueva del servidor.** Solo la primera cuenta ve **Actualizar tu servidor** en la barra lateral, y solo con versiones que traen novedades. Los teléfonos lo muestran solo en el menú de la cuenta. El servidor busca actualizaciones como máximo una vez al día y necesita acceso de salida a `raw.githubusercontent.com`. Comprueba que `UPDATE_URL` no esté vacía. Una versión anterior a esta función necesita una actualización sin el aviso.

**La app para Android dice que la versión nueva necesita un servidor más reciente.** La versión nueva usa algo que tu servidor todavía no tiene. [Actualiza el servidor](../README.md#updating), vuelve a abrir la app y toca **Actualizar**.

**La app para Android no encuentra una versión nueva.** Solo las versiones descargadas de la página de versiones buscan actualizaciones, como máximo una vez al día. Una versión con solo pequeñas correcciones no muestra ninguna línea encima de la lista, pero sí **Actualización disponible** en los ajustes. Comprueba que **Buscar actualizaciones** esté activado. Una versión anterior a esta función necesita una actualización a mano.

**Android no instala la actualización.** Permite **Instalar aplicaciones desconocidas** para Pairlist en los ajustes de Android y libera algo de espacio. Si sigue fallando, descarga el APK desde la [página de versiones](https://github.com/matthacksteiner/pairlist/releases) y ábrelo. No desinstales antes la app: se borrarían los datos guardados solo en el teléfono y los cambios sin enviar.

## Cloudflare Workers {#cloudflare-workers}

**El inicio de sesión falla con el error 1102.** Comprueba en las métricas del Worker si Cloudflare ha detenido la petición por el uso de CPU o de memoria. El inicio de sesión usa scrypt para calcular el hash de las contraseñas. Si las peticiones superan el límite de CPU de Workers Free, pásate a Workers Paid para tener más CPU en el Worker. Consulta la [referencia de errores de Cloudflare](https://developers.cloudflare.com/workers/observability/errors/) y los [límites de Workers](https://developers.cloudflare.com/workers/platform/limits/).

**Una dirección `workers.dev` nueva da un error de TLS.** En un primer despliegue, la emisión del certificado puede tardar unos minutos. Espera y vuelve a probar la URL HTTPS que muestra Wrangler. Si persiste, comprueba que la ruta `workers.dev` esté habilitada para tu Worker. Consulta los [ajustes de `workers.dev` de Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).
