<!-- 27b34fad3861 -->

# Configuración y despliegue

Esta página enumera todos los ajustes y las formas admitidas de instalar Pairlist en un servidor. El [README](../README.md#quick-start) explica cómo empezar rápidamente. [operations.md](operations.md) contiene los procedimientos paso a paso para los scripts, nginx, las copias de seguridad y la recuperación.

## Ajustes del servidor {#server-settings}

El servidor Node lee sus ajustes de las variables de entorno. Los valores no válidos detienen el arranque con un mensaje de una línea que empieza por `pairlist:`.

| Variable | Valor predeterminado | Significado |
| --- | --- | --- |
| `PORT` | `3847` | Puerto en el que escucha, de 0 a 65535. |
| `HOST` | `127.0.0.1` | Dirección en la que escucha. La imagen de Docker usa `0.0.0.0`. |
| `DATA` | `data` | Directorio de la base de datos SQLite (`pair.db`). La imagen usa `/data`. |
| `INSECURE` | `0` | `1` envía las cookies sin la marca `Secure` para poder iniciar sesión por HTTP sin cifrar. Solo se aplica si `HOST` es `127.0.0.1`; en caso contrario se ignora con un aviso. Solo para desarrollo. |
| `TRUST_PROXY` | `0` | `1` toma la dirección del cliente de la última entrada de `X-Forwarded-For`. Solo para un servidor accesible exclusivamente a través de un único proxy de confianza. Compose lo activa en el contenedor de la app. |
| `CONTACT` | `mailto:admin@example.org` | Contacto para el campo subject de las notificaciones push web (VAPID): una URL `https:` o una dirección `mailto:`. Compose lo pone a `https://` más tu `DOMAIN`. |
| `UPDATE_URL` | las notas de versión de `main` en el repositorio de Pairlist en GitHub | Dónde busca el servidor notas de versión más recientes, para avisar a la primera cuenta de una versión nueva. Consulta las notas como máximo una vez al día y solo mientras esa cuenta usa el navegador. Déjalo vacío para desactivarlo. |

Ninguna es obligatoria.

## Ajustes de Docker Compose (`.env`) {#docker-compose-settings-env}

| Variable | Valor predeterminado | Obligatoria | Significado |
| --- | --- | --- | --- |
| `DOMAIN` | ninguno | sí | Nombre de host público. Caddy solicita el certificado para él. |
| `BACKUP_KEEP` | `14` | no | Número de instantáneas de copia de seguridad que se conservan (entero positivo). |
| `BACKUP_HOURS` | `24` | no | Horas entre instantáneas, de 1 a 168. |
| `UPDATE_URL` | ver arriba | no | `UPDATE_URL=` sin valor desactiva el aviso de versiones nuevas. |
| `APP_PORT` | `3847` | no | Solo con `PROXY=host`: puerto de loopback en el que se publica la app. |

[`.env.example`](../.env.example) es la plantilla. `docker compose` sin más lee el `.env` que está junto a `compose.yaml`. Los scripts de `ops/` omiten deliberadamente este archivo: ejecutan Compose con `--env-file /dev/null`, toman `DOMAIN` de sus argumentos y los ajustes opcionales del entorno del comando, por ejemplo `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. No incluyas nunca `.env` en un commit.

`PROXY=host` tampoco es un ajuste de `.env`. Es una variable de entorno de `ops/deploy.sh` que omite Caddy (ver más abajo).

## Opciones de despliegue {#deployment-options}

La página de inicio de sesión pide a los buscadores que no la indexen (`noindex`), así que la dirección de tu servidor no aparece en los resultados de búsqueda. Esto no protege el servidor; lo protegen las cuentas y las invitaciones.

### Caddy mediante Compose (predeterminado) {#caddy-through-compose-default}

Es el [inicio rápido](../README.md#quick-start). Compose ejecuta tres servicios:

- `app`: el servidor de Pairlist.
- `backup`: un bucle de instantáneas sin acceso a la red.
- `proxy`: Caddy con HTTPS automático.

Solo Caddy publica puertos (80 y 443). Los datos están en el volumen con nombre `tasks` y las instantáneas en `backups`. Mantén el mismo nombre del directorio del proyecto entre ejecuciones, porque Compose deriva de él los nombres de los volúmenes. Todos los contenedores se ejecutan con el sistema de archivos raíz de solo lectura, sin capacidades de Linux (Caddy conserva la que permite usar los puertos 80 y 443) y con `no-new-privileges`.

### nginx ya instalado en el host {#existing-nginx-on-the-host}

Si el host ya atiende los puertos 80 y 443, omite Caddy y publica la app solo en `127.0.0.1:3847`:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Usa el mismo `PROXY=host` en cada `upgrade` posterior; si no, el script arranca Caddy y este entra en conflicto con nginx. [`ops/nginx.conf.example`](../ops/nginx.conf.example) es un vhost completo y comentado para esta configuración: redirección de HTTP a HTTPS, TLS, un límite de 8 MB por petición para los adjuntos, tiempos de espera del proxy de 60 s y `X-Forwarded-For` sobrescrito con la dirección del cliente. [operations.md](operations.md#nginx-on-the-host) explica la instalación paso a paso, certificado incluido. Sin los scripts, usa `docker compose -f compose.yaml -f ops/host-proxy.yaml up -d --build app backup`.

### Un único proxy de confianza {#one-trusted-proxy-only}

La app está diseñada para tener exactamente un proxy inverso delante (Caddy o nginx). Con `TRUST_PROXY=1` usa la última entrada de `X-Forwarded-For` como dirección del cliente para limitar los intentos de inicio de sesión. Con un segundo proxy o una CDN delante, la app ve la dirección de ese proxy y todos comparten un mismo límite. No expongas nunca el puerto de la app directamente a internet con `TRUST_PROXY=1` activado.

### Despliegues automáticos {#automatic-deploys}

El flujo de trabajo de `.github/workflows/check.yml` puede desplegar `main` por SSH cuando pasan las comprobaciones. No hace nada a menos que esté definido el secreto de repositorio `DEPLOY_HOST`, así que no afecta a los forks. Consulta [operations.md](operations.md#automatic-deploys-from-github).

### Sin Docker {#without-docker}

No se admite el uso de Pairlist en producción sin Docker, y este repositorio no incluye ninguna unidad de systemd ni nada parecido. Si aun así quieres usar esta configuración, necesitas:

- Node 24 y `pnpm install --prod --frozen-lockfile`.
- Un directorio `DATA` con permisos de escritura, del que hagas tú las copias de seguridad. El servicio de copias solo existe en Compose.
- Un proxy delante que termine TLS. La app habla HTTP sin cifrar y, sin `INSECURE=1`, envía cookies `Secure` que el navegador solo conserva por HTTPS.

Arráncala con `node server/index.js` (o `pnpm start`) y activa `TRUST_PROXY=1` solo como se describe arriba. El servidor se detiene limpiamente con `SIGTERM` y `SIGINT`, y `GET /` sirve como comprobación de estado.

### Cloudflare Workers {#cloudflare-workers}

Despliega con el botón **Deploy to Cloudflare** o desde un clon; ambas formas se describen en el [inicio rápido de Cloudflare](../README.md#on-cloudflare-workers). El `wrangler.jsonc` de la raíz configura el Worker, los archivos estáticos y un Durable Object con SQLite para tus datos. El botón copia el repositorio en tu cuenta de GitHub y conecta esa copia con Workers Builds, de modo que cada push a esa copia inicia un nuevo despliegue. Lee el secreto obligatorio de `.dev.vars.example` y su descripción de `cloudflare.bindings` en `package.json`.

- **`ADMIN_TOKEN`** es un secreto obligatorio del Worker. Usa un valor aleatorio y robusto. Mientras no exista ninguna cuenta, la app lo pide como contraseña de configuración para crear la primera. También protege las [peticiones de administración](operations.md#first-invitation-and-password-recovery). En el primer despliegue, expórtalo en tu shell y añade `--secrets-file .dev.vars.example` para que Wrangler lo suba junto con el Worker. Para definirlo o rotarlo en un Worker ya desplegado, ejecuta `pnpm exec wrangler secret put ADMIN_TOKEN` desde la copia local del repositorio. Consulta la [configuración de secretos de Cloudflare](https://developers.cloudflare.com/workers/configuration/secrets/#secrets-on-deployed-workers).
- **`CONTACT`** es opcional y no forma parte del formulario de instalación. Para definirlo, añádelo a `wrangler.jsonc` en `vars`. Usa una URL `https:` o una dirección `mailto:` como contacto de las notificaciones push web. Si el valor falta, está vacío o no es válido (un valor no válido queda registrado como aviso), Pairlist usa el origen HTTPS de la primera petición a la app, lo guarda en la base de datos y lo conserva, también tras un reinicio.
- **`UPDATE_URL`** es una variable de `wrangler.jsonc` en `vars`, con el mismo significado que en Node. El formulario de instalación necesita un valor, así que déjala ahí. Para desactivar el aviso de versiones nuevas, ponla a `""` en `wrangler.jsonc` y vuelve a desplegar.
- **Workers Free y Workers Paid** admiten el almacenamiento SQLite que usa Pairlist. El plan gratuito tiene un tope diario de peticiones y un presupuesto de CPU menor para el Worker. El Durable Object tiene sus propios límites de peticiones, tiempo activo y almacenamiento. Los clientes abiertos usan long polling, que mantiene activo el objeto. El plan de pago amplía los límites y puede cobrar por el uso que supere lo incluido. Consulta los [límites de Workers](https://developers.cloudflare.com/workers/platform/limits/) y los [precios de Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/).
- **Dominio propio.** Empieza con la dirección `workers.dev` que muestra Wrangler. Para asociar un nombre de host de una zona activa de Cloudflare, añádelo como Custom Domain en `wrangler.jsonc`, en `routes`, por ejemplo `"routes": [{ "pattern": "tasks.example.org", "custom_domain": true }]`, y vuelve a desplegar. Cloudflare crea el registro DNS y el certificado TLS. Consulta los [Custom Domains de Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
- **Entrada por voz.** Usa un proveedor de voz al que el Worker desplegado pueda acceder por internet. Un proveedor accesible solo desde tu red local funciona con Node ejecutándose en esa red.

Para el desarrollo local, exporta un `ADMIN_TOKEN` de prueba y ejecuta `pnpm run cf:dev`. También puedes usar un `.dev.vars` local basado en [`.dev.vars.example`](../.dev.vars.example). Git ignora `.dev.vars`.

## Comandos del servidor {#server-commands}

Ejecútalos en el servidor Node. En Docker, antepón `docker compose exec -T app`. En Cloudflare, usa el [endpoint de administración](operations.md#first-invitation-and-password-recovery).

| Comando | Qué hace |
| --- | --- |
| `node server/index.js invite` | Muestra un código de registro de un solo uso, válido durante 24 horas. |
| `node server/index.js recover USERNAME` | Muestra un código de recuperación de contraseña para esa cuenta, válido durante 15 minutos. |

## Entrada por voz {#voice-input}

La entrada por voz envía una grabación a un servicio de voz y recibe las tareas. Pairlist funciona con cualquier servicio que ofrezca una API compatible con OpenAI. El formulario viene rellenado con OpenRouter y los modelos recomendados; la función permanece oculta hasta que el formulario se guarda una vez.

Inicia sesión con la primera cuenta y abre **Entrada por voz** en el menú de la cuenta (en la app para Android, bajo tu nombre de usuario). Los ajustes se aplican a todas las cuentas del servidor.

| Campo | Significado |
| --- | --- |
| **URL base** | La dirección de la API, hasta el número de versión, incluido este, por ejemplo `https://openrouter.ai/api/v1` o `https://api.openai.com/v1`. Pairlist añade `/audio/transcriptions` y `/chat/completions`. En Node, se permite `http:` para un servicio de tu propia red. En Cloudflare, usa un proveedor accesible desde internet. |
| **Clave de API** | Se envía como `Authorization: Bearer`. Una vez guardada una clave, el campo se sustituye por una línea que dice **Guardada**, con **Reemplazar** para introducir una clave nueva y **Quitar** para eliminarla al guardar. Una dirección nueva en otro host elimina la clave guardada, salvo que vuelvas a introducir una clave; la línea lo avisa antes de guardar. Un servicio local sin clave también funciona. |
| **Modelos** | Con una dirección de OpenRouter, elige una de las combinaciones de abajo o **Modelos propios**. Los dos campos de modelo solo aparecen con **Modelos propios**, y siempre con cualquier otra dirección, porque las sugerencias son ID de modelos de OpenRouter. Si eliges primero una sugerencia, se rellenan, así que puedes partir de ella para tus modelos. |
| **Modelo de transcripción** (opcional) | Un modelo de voz a texto como `mistralai/voxtral-mini-transcribe-3-0` en OpenRouter o `whisper-1` en OpenAI. Pairlist obtiene primero la transcripción y después envía el texto al modelo de tareas. |
| **Modelo de tareas** | Un modelo de chat que convierte la transcripción en tareas. Sin modelo de transcripción recibe la propia grabación como audio WebM, Ogg, MP4 o M4A, así que debe entender audio en estos formatos, como `xiaomi/mimo-v2.6-flash` en OpenRouter. Los modelos de chat de OpenAI solo aceptan WAV y MP3: con OpenAI, configura un modelo de transcripción. |

Las sugerencias para OpenRouter, probadas en diciembre de 2026 con una grabación en alemán:

| Sugerencia | Modelo de transcripción | Modelo de tareas | Notas |
| --- | --- | --- | --- |
| Recomendado | `mistralai/voxtral-mini-transcribe-3-0` | `anthropic/claude-haiku-5.5` | La más precisa; elimina las muletillas. Unos 5 segundos y una décima de céntimo por grabación. |
| Económico | `nvidia/nemotron-3.5-transcribe` | `xiaomi/mimo-v2.6-flash` | Cuesta aproximadamente un tercio; de vez en cuando asigna un proyecto que no se ha mencionado. |
| Un solo paso | (vacío) | `xiaomi/mimo-v2.6-flash` | El modelo de tareas procesa directamente el audio. Esta opción es más lenta y las muletillas pueden acabar en los títulos. |

Los nombres de los modelos cambian a menudo. Tómalos de la lista de modelos de tu proveedor; en OpenRouter puedes filtrarla por tipo de entrada (audio) y de salida (transcripción).

Cómo funciona: el navegador o la app graban (WebM, Ogg o MP4 en el navegador, MP4/AAC en Android) y envían la grabación a tu servidor, que la reenvía al servicio. Las dos llamadas juntas pueden tardar hasta 55 segundos, por debajo de los tiempos de espera de 60 segundos del ejemplo de nginx. Una grabación puede ocupar hasta 5 MiB, mucho más de lo que ocupa una grabación de 5 minutos en un cliente. Cada cuenta puede iniciar 6 reconocimientos por minuto. El coste depende de tu proveedor.

Qué sale de tu servidor: la grabación o su transcripción, la fecha y la hora actuales y los nombres de los proyectos, secciones, personas y etiquetas de la cuenta, para que el servicio pueda asignarlos. Elige un proveedor cuya política de datos aceptes. En OpenRouter puedes limitar tu cuenta a proveedores que no conservan datos (Zero Data Retention). Entonces algunos modelos fallan con un error 424, porque ninguno de sus proveedores cumple la condición; era el caso de los modelos Gemini de Google en diciembre de 2026. Las tres sugerencias funcionan con esta opción.

## Recursos necesarios {#resource-needs}

Calcula alrededor de 1 GiB de RAM en un servidor Node pequeño. Cada inicio de sesión calcula el hash de la contraseña con scrypt (unos 128 MiB por cálculo, como máximo dos a la vez). La base de datos crece con los adjuntos, que se guardan dentro de ella (hasta 5 MiB cada uno). Reserva espacio en disco para la base de datos, todas las instantáneas que conserves y una copia temporal.
