<!-- 0656eff6a34c -->

# Operación de Pairlist

Ejecuta los comandos desde la raíz del proyecto. Para Docker, usa un host Linux de confianza con Bash y un Docker Compose que admita `up --wait`. Los ejemplos de Docker usan el proyecto `pairlist` y el nombre de host `tasks.example.org`. Sustitúyelos por los valores reales. Asegúrate de que solo una persona realice despliegues a la vez.

## Inicio rápido (Docker Compose con Caddy) {#quick-start-docker-compose-with-caddy}

Necesitas un host con Docker, un registro DNS de tu nombre de host que apunte a él y los puertos 80 y 443 libres (Caddy obtiene y renueva el certificado por sí mismo).

```sh
git clone https://github.com/matthacksteiner/pairlist.git && cd pairlist
cp .env.example .env        # después, define DOMAIN=tasks.example.org en .env
docker compose up -d --build
docker compose ps           # app y backup pasan a healthy, proxy está en ejecución
```

Sin `DOMAIN`, Compose se detiene con `required variable DOMAIN is missing a value`. La pila tiene tres servicios: `app`, `backup` (bucle de instantáneas aislado de la red) y `proxy` (Caddy). Solo Caddy publica puertos. Los datos están en el volumen con nombre `tasks` y las instantáneas en `backups`.

Para probar la app en tu propio equipo sin dominio ni TLS, no uses Compose: ejecuta `pnpm install && pnpm dev` (HTTP sin cifrar en `127.0.0.1:3847`, datos en `./data`).

### Qué comandos leen `.env` {#which-commands-read-env}

- `docker compose up`, `ps` y `logs` sin más, en la raíz del proyecto, leen `.env` del directorio del proyecto.
- `ops/deploy.sh` y `ops/smoke.sh` no. Ejecutan Compose con `--env-file /dev/null` para que un `.env` olvidado no pueda cambiar un despliegue en producción. `DOMAIN` sale de los argumentos. `BACKUP_KEEP`, `BACKUP_HOURS`, `APP_PORT` y `PROXY` salen del entorno del comando, por ejemplo `BACKUP_KEEP=30 bash ops/deploy.sh upgrade pairlist tasks.example.org`. Indica en cada despliegue las opciones que no sean las predeterminadas.
- `ops/ship.sh` (el hook de despliegue automático) tampoco lee `.env`. Lee `/etc/pairlist-deploy.env` (ver más abajo).

Todas las variables aparecen en `.env.example`. Elige una forma de gestionar un host, Compose sin más o `ops/deploy.sh`, y usa después el mismo nombre de proyecto (`docker compose ls`).

## Despliegue con los scripts {#deployment-with-the-scripts}

Conserva fuera del host una copia cifrada de los datos y la versión anteriores. Asegúrate de tener suficiente espacio libre en disco, el DNS apuntando al VPS, los puertos 80 y 443 disponibles para Caddy y acceso de salida para los certificados, las notificaciones y el aviso de versiones nuevas. Usa la versión completa, incluidos ops/, public/, server/ y el archivo de bloqueo de pnpm.

En una primera instalación, ejecuta `bash ops/deploy.sh init pairlist tasks.example.org`. Init se niega a continuar si ya existen contenedores o el volumen tasks predeterminado. En un despliegue en marcha, confirma el nombre original del proyecto con `docker compose ls` y ejecuta lo siguiente en una ventana de mantenimiento.

```sh
bash ops/deploy.sh upgrade pairlist tasks.example.org
```

La actualización verifica el volumen del proyecto y el dominio de la app en ejecución, construye las dos imágenes y toma una instantánea verificada en caliente antes de sustituir los contenedores. Detén la actividad de los usuarios durante las actualizaciones, porque lo que se escriba después de la instantánea queda fuera de su punto de recuperación. Si falla una comprobación previa o la copia de seguridad, la actualización se detiene. Si una comprobación de estado falla tras la sustitución, revisa el estado de los servicios y los registros antes de volver a intentarlo o iniciar la recuperación. Si la recuperación exige volver a una base de datos anterior, usa la versión anterior correspondiente y una instantánea previa a la actualización.

Comprueba por separado el estado de los servicios y la dirección pública. Que Compose esté listo no demuestra que el DNS o el certificado funcionen.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml ps
curl --fail --silent --show-error --output /dev/null https://tasks.example.org/
```

### Refuerzo de seguridad y registros {#hardening-and-logs}

Todos los contenedores tienen el sistema de archivos raíz de solo lectura, todas las capacidades de Linux retiradas y `no-new-privileges`. `app` y `backup` se ejecutan con el usuario sin privilegios `node`; aparte de un `/tmp` temporal en memoria, `app` solo escribe en `/data` y `backup` solo en `/backups`. Caddy se ejecuta como root dentro de su contenedor y solo conserva `NET_BIND_SERVICE` para los puertos 80 y 443. Los registros usan el controlador `json-file` de Docker, con rotación de 3 archivos de 10 MB por contenedor.

## nginx en el host {#nginx-on-the-host}

Si el host ya ejecuta nginx en los puertos 80 y 443, úsalo en lugar de Caddy. Antepón `PROXY=host` a los dos comandos de despliegue:

```sh
PROXY=host bash ops/deploy.sh init pairlist tasks.example.org
```

Así se omite Caddy y la app se publica solo en `127.0.0.1:3847` (`APP_PORT` cambia el puerto del host; en ese caso, cambia también el puerto en el archivo de nginx). Usa siempre el mismo valor de `PROXY` en cada actualización posterior; si no, el script arranca Caddy y este entra en conflicto con nginx. `PROXY=host` es una variable de entorno de `ops/deploy.sh`, no un ajuste de `.env`.

`ops/nginx.conf.example` es un vhost completo y comentado: redirección de HTTP a HTTPS que deja pasar ACME, TLS 1.2/1.3, un límite de 8 MB por petición para subir adjuntos, tiempos de espera del proxy de 60 s (el long poll de `/api` se mantiene hasta 25 s), `X-Forwarded-For` sobrescrito con la dirección del cliente y un límite de frecuencia opcional en `/api`, comentado de forma predeterminada. No añade cabeceras de seguridad: la app envía HSTS, CSP y las demás por sí misma, y duplicarlas es un error. La app usa long polling sobre HTTP, sin WebSockets, así que no hace falta nada más. Pasos en una distribución tipo Debian o Ubuntu:

```sh
sudo cp ops/nginx.conf.example /etc/nginx/sites-available/pairlist
sudo sed -i 's/tasks\.example\.org/YOUR.DOMAIN/g' /etc/nginx/sites-available/pairlist
sudo ln -s /etc/nginx/sites-available/pairlist /etc/nginx/sites-enabled/pairlist
```

nginx no puede cargar el bloque TLS antes de que exista el certificado. Comenta el bloque `server` del puerto 443, ejecuta `sudo nginx -t && sudo systemctl reload nginx`, obtén el certificado, restaura el bloque y vuelve a recargar:

```sh
sudo certbot certonly --webroot -w /var/www/html -d YOUR.DOMAIN
# restaura el bloque 443 y después:
sudo nginx -t && sudo systemctl reload nginx
curl --fail --silent --show-error --output /dev/null https://YOUR.DOMAIN/
```

El contenedor de la app define `TRUST_PROXY=1`: toma la última entrada de `X-Forwarded-For` como dirección del cliente para limitar los intentos de inicio de sesión. Eso solo es correcto con exactamente un proxy delante, y nginx debe sobrescribir la cabecera como hace el ejemplo. Con otro proxy o una CDN delante de nginx, la app ve la dirección de ese proxy; o bien termina la conexión de otra manera, o bien no confíes en los límites por cliente.

Solución de problemas:

- 502 Bad Gateway: la app no está en ejecución, no está en buen estado o no está publicada en el puerto al que apunta nginx. Comprueba en el host `docker compose -p pairlist ps` y `curl http://127.0.0.1:3847/`.
- 413 Request Entity Too Large al subir archivos: falta `client_max_body_size` o es demasiado pequeño (hacen falta unos 8m).
- Las actualizaciones en vivo o los recordatorios se atascan, o aparece un 504 al cabo de un minuto: `proxy_read_timeout` es inferior al long poll de 25 s, u otro proxy delante tiene un tiempo de espera más corto.
- El límite de intentos afecta a todos a la vez (por ejemplo, el inicio de sesión falla para los dos usuarios al mismo tiempo): la app ve la dirección de nginx en todas las peticiones. nginx no define `X-Forwarded-For`, o falta `TRUST_PROXY=1` en el contenedor.
- 429 en `/api` sin el mensaje de la app: ha saltado el `limit_req` opcional de nginx. Aumenta `rate` y `burst` o quítalo.

## Despliegues automáticos desde GitHub {#automatic-deploys-from-github}

Cuando pasan las comprobaciones en `main`, el trabajo `deploy` de `.github/workflows/check.yml` envía un `git archive` al host por SSH. Solo se ejecuta si está definido el secreto de repositorio `DEPLOY_HOST`. En los forks y clones que no lo tienen, el trabajo omite todos los pasos y termina correctamente. Los demás secretos son `DEPLOY_SSH_KEY` y `DEPLOY_KNOWN_HOSTS`, y el usuario SSH del host es `agent`. El registro del trabajo muestra la salida del despliegue en el host sin direcciones web y sin el texto de los errores de curl, porque los registros de un repositorio público son públicos.

En el host, `ops/ship.sh` está instalado como `/usr/local/bin/pairlist-deploy`, propiedad de root, y sustituye el código de `TARGET` antes de ejecutar la actualización con `PROXY=host`. La clave de despliegue en `authorized_keys` lleva `restrict,command="sudo -n /usr/local/bin/pairlist-deploy"`, y una regla de sudoers permite exactamente ese comando sin argumentos. Como sudo arranca el script con un entorno vacío, este lee sus ajustes del archivo `/etc/pairlist-deploy.env`, propiedad de root (propietario root, sin permiso de escritura para el grupo ni para otros; si no, el script lo rechaza):

```sh
DOMAIN=tasks.example.org   # obligatorio, no hay valor predeterminado
PROJECT=pairlist           # predeterminado: pairlist
TARGET=/opt/pairlist       # predeterminado: /opt/pairlist
#BACKUP_KEEP=14            # opcional, se pasa a ops/deploy.sh
#BACKUP_HOURS=24
#APP_PORT=3847
#UPDATE_URL=               # sin valor: sin aviso de versiones nuevas
```

Sin `DOMAIN`, el script se detiene con un mensaje claro. Después de cambiar `ops/ship.sh`, vuelve a copiarlo en el host. Un `.env` local en `TARGET` se conserva al sincronizar el código.

## Política de copias de seguridad {#backup-policy}

El servicio de copias, aislado de la red, monta tasks en modo de solo lectura. Hace una comprobación cada minuto y empieza de inmediato si no existe una copia actual. Usa la copia en caliente de node:sqlite para recoger los cambios confirmados del WAL de pair.db, incluidos los adjuntos guardados en SQLite. Convierte la copia en una base de datos independiente, comprueba la integridad de SQLite, las claves externas y las tablas necesarias, y después la coloca en su ubicación definitiva mediante un cambio de nombre antes de eliminar las copias antiguas. De forma predeterminada conserva las 14 instantáneas correctas más recientes, incluidas las manuales y las de actualización. BACKUP_KEEP debe ser un entero positivo. BACKUP_HOURS admite de 1 a 168 y su valor predeterminado es 24. Una instantánea manual reinicia el intervalo.

Vigila el estado del contenedor de copias, el espacio libre y sus registros. Si la copia falla, se vuelve a intentar al cabo de un minuto. Si falta la instantánea o es más antigua que el intervalo más diez minutos, falla la comprobación de estado. Reserva almacenamiento para la base de datos activa, todas las copias conservadas y al menos una copia temporal. Revisa los archivos .partial abandonados después de una copia interrumpida.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup node ops/backup.mjs once
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml exec -T backup ls -t /backups
```

El volumen `pairlist_backups` es local y no está cifrado. Restringe el acceso a Docker y replica los archivos `pair-*.db` completos en un almacenamiento cifrado fuera del host, con una retención independiente. Para exportar una instantánea completa, sustituye `FILENAME` por un nombre de archivo de la lista y usa un destino privado, cifrado, montado y externo al host.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml cp backup:/backups/FILENAME /mnt/encrypted-offsite/pairlist/
```

Verifica la copia y ensaya una restauración periódicamente. Los volúmenes de Caddy y cualquier archivo futuro fuera de SQLite necesitan protección aparte. No muestres nunca el contenido de las instantáneas, no las incluyas en paquetes de código fuente ni ejecutes Compose down con eliminación de volúmenes en un despliegue.

## Recuperar en un proyecto nuevo {#recover-into-a-fresh-project}

Detén la actividad y la pila antigua antes del cambio. Conserva sus volúmenes y su código. Usa la versión que corresponda a la instantánea. Si recuperas tras perder el host, prepara primero el volumen externo con la instantánea completa, legible por el usuario `node` de la imagen. Usa un nombre de proyecto nuevo en cada recuperación. El servicio de recuperación monta el volumen de copias antiguo en modo de solo lectura y se ejecuta sin red. Verifica una copia temporal antes de publicar `pair.db` y rechaza un destino que ya contenga la base de datos o sus archivos de journal.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlist -f compose.yaml stop
env DOMAIN=tasks.example.org SOURCE_VOLUME=pairlist_backups docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml -f ops/recover.yaml run --build --rm --no-deps -T recover
```

De forma predeterminada se elige la instantánea completa más reciente. Para una versión concreta, añade `node ops/backup.mjs restore FILENAME` después de `recover`, usando solo el nombre de archivo que aparece en la lista. Si falla, deja intacta la pila antigua e investiga. Si tiene éxito, cuando quieras reanudar las notificaciones y atender tráfico, arranca la pila recuperada. Recibe volúmenes nuevos de copias y de Caddy. Ten en cuenta el tiempo de emisión del certificado.

```sh
env DOMAIN=tasks.example.org docker compose --env-file /dev/null -p pairlistrecovered -f compose.yaml up --build -d --wait
```

Comprueba que HTTPS funcione, que las tareas y los permisos sean los esperados y que se haya creado la nueva instantánea. Usa pairlistrecovered como nombre de proyecto en las actualizaciones siguientes. Una restauración también devuelve las sesiones y el estado de las notificaciones a un momento anterior. Revisa los accesos y la posible repetición de recordatorios antes de volver a usarlo.

## Operación en Cloudflare {#cloudflare-operations}

Para el despliegue y los ajustes del Worker, consulta el [inicio rápido de Cloudflare](../README.md#on-cloudflare-workers) y la [configuración](configuration.md#cloudflare-workers).

### Primera invitación y recuperación de contraseña {#first-invitation-and-password-recovery}

En un despliegue nuevo, abre la app y crea la primera cuenta con el `ADMIN_TOKEN` como contraseña de configuración. Una vez que existe una cuenta, la contraseña de configuración ya no crea cuentas. Invita a las demás personas desde la primera cuenta con **Invitar a tu pareja**, o con el comando de abajo.

Exporta en tu shell el `ADMIN_TOKEN` del Worker desplegado y sustituye el host del ejemplo por el nombre de host HTTPS de tu despliegue. Los ejemplos usan `curl --json`, que envía un cuerpo JSON con `POST`.

```sh
curl -sS --json '{"command":"invite"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

La respuesta es `{"code":"…"}`. El código de registro es válido durante 24 horas y se puede usar una vez. Para usarlo, abre la app y elige **¿Tienes una invitación? Crea tu cuenta**.

Sustituye `USERNAME` por el nombre de la cuenta para generar un código de recuperación de contraseña.

```sh
curl -sS --json '{"command":"recover","name":"USERNAME"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

También devuelve `{"code":"…"}`. Entrega el código en privado al titular de la cuenta. Es válido durante 15 minutos en **¿Has olvidado la contraseña?**.

Si el secreto del Worker no está definido, o si el token bearer falta o es incorrecto, `/admin` devuelve 404. El endpoint permite diez peticiones por minuto y dirección de cliente (por /64 en IPv6), incluidos los intentos de autorización fallidos. Las peticiones que excedan el límite devuelven 429.

### Restaurar los datos de Cloudflare {#restore-cloudflare-data}

Cloudflare puede restaurar la base de datos SQLite del Durable Object a un momento de los últimos 30 días. Se restaura la base de datos entera, incluidos los adjuntos, las tareas, las sesiones y el estado de las notificaciones. Detén los cambios mientras restauras y verificas los datos. La recuperación a un momento concreto está disponible en los Workers desplegados. Consulta la [documentación de recuperación de SQLite de Cloudflare](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/#pitr-point-in-time-recovery-api).

Envía `at` como marca de tiempo Unix en milisegundos. Este ejemplo restaura la base de datos al estado que tenía hace aproximadamente un minuto. Una base de datos recién creada puede no tener historial durante sus primeros minutos. Cuando Cloudflare rechaza un momento, `/admin` responde HTTP 400 con `{"error":"Cannot restore: …"}` y el motivo de Cloudflare.

```sh
curl -sS --json "{\"command\":\"restore\",\"at\":$(node -p 'Date.now() - 60000')}" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Guarda el marcador `undo` de la respuesta `{"undo":"…"}`. El Durable Object se apaga aproximadamente un segundo después de la respuesta y carga la base de datos restaurada la próxima vez que arranca. Dale un momento para apagarse y espera a que `/admin` vuelva a responder antes de comprobar los datos en la app. Envía `{}` con la misma cabecera de autorización para comprobar si está listo. Debes recibir HTTP 400 con `{"error":"Invalid request"}`.

Si, tras comprobar los datos, necesitas revertir la restauración, envía el valor `undo` guardado como `bookmark`.

```sh
curl -sS --json '{"command":"restore","bookmark":"UNDO_BOOKMARK"}' \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://pairlist.example.workers.dev/admin
```

Espera al reinicio y vuelve a verificar los datos. La reversión también devuelve un marcador `undo` para el estado que ha sustituido.

### Actualizar un despliegue de Cloudflare {#update-a-cloudflare-deployment}

Si desplegaste con el botón, fusiona la versión nueva de Pairlist desde `https://github.com/matthacksteiner/pairlist` en la copia de tu cuenta de GitHub y súbela con un push. Workers Builds despliega entonces la versión nueva. No cambies el nombre del Worker en `wrangler.jsonc`, para que el despliegue siga usando su base de datos existente.

Si desplegaste desde un clon, ejecuta `git pull`, `pnpm install --frozen-lockfile` y `pnpm exec wrangler deploy` desde esa copia. Mantén el mismo nombre de Worker y la misma cuenta, para que el despliegue siga usando su base de datos existente. Wrangler conserva el secreto `ADMIN_TOKEN` desplegado.

## Verificación local y actualizaciones del entorno de ejecución {#local-verification-and-runtime-upgrades}

Ejecuta `bash ops/smoke.sh` en una máquina de desarrollo con Docker. Usa nombres de proyecto únicos, red interna, datos sintéticos y volúmenes separados. Nunca arranca el proxy. La CI comprueba además la sintaxis de shell de los scripts de ops y ejecuta `nginx -t` sobre `ops/nginx.conf.example`. La prueba espera una copia automática, añade un registro de prueba, hace copias manuales y de actualización, comprueba que se conservan dos, borra el registro de prueba en el origen, restaura en otro proyecto, comprueba que se rechaza la sobrescritura, espera a que la app esté en buen estado y lee el registro de prueba recuperado. Al final elimina los dos proyectos temporales y sus volúmenes.

Docker y el trabajo principal de CI fijan Node 24.24.0. Como node:sqlite puede cambiar, la CI ejecuta además las pruebas de la aplicación y el ejercicio de recuperación aislado con el último parche de Node 24 en una copia desechable del repositorio. Antes de cambiar la versión fijada, actualiza a la vez el Dockerfile y el flujo de trabajo, vuelve a ejecutar los dos trabajos y ensaya las migraciones con datos anonimizados de una versión anterior. La prueba de restauración sintética no basta por sí sola para demostrar la compatibilidad con todas las bases de datos históricas.
