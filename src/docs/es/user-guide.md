<!-- 0e4f8bde3db3 -->

# Guía de uso

Cómo usar Pairlist en el navegador y en Android. Para gestionar el servidor, consulta el [README](../README.md).

## Funciones {#features}

**Tareas y proyectos**

- En Android, el panel de una tarea nueva se abre en tamaño pequeño. Arrástralo hacia arriba para verlo en grande, con espacio para un título largo, la descripción y las subtareas, y hacia abajo para reducirlo o cerrarlo.
- Cuando añades una tarea, la lista se desplaza hasta ella si no está ya en pantalla.
- Tareas recurrentes que mantienen el día original incluso con los cambios de hora, con entrada rápida en inglés y en el idioma de la interfaz (alemán, francés, español, italiano o neerlandés).
- Entrada por voz: di varias tareas a la vez, revísalas y añádelas todas, una vez configurado un servicio de voz.
- Subtareas sin límite de niveles, que se completan, se repiten y se eliminan junto con su tarea principal.
- Subproyectos de hasta cuatro niveles: pliégalos, búscalos y gestiónalos en la página **Proyectos**, y arrástralos a otro lugar o a otro proyecto.
- Comentarios y archivos adjuntos en cada tarea (archivos de hasta 5 MiB cada uno, guardados en SQLite). En un proyecto compartido, los miembros también los ven.
- Pega imágenes del portapapeles en tareas nuevas y existentes.
- Importación desde Todoist (ZIP de copia de seguridad o CSV de proyectos).

**Vistas e interfaz**

- Toca el círculo de una tarea para completarla. El círculo se rellena, el título se tacha y la tarea sale de la lista. Abajo aparece el mensaje **Completadas**, y con **Deshacer** la tarea vuelve. En el navegador, el mensaje permanece mientras el puntero o el foco del teclado estén sobre él. Las tareas recurrentes muestran en su lugar la próxima fecha; en el navegador, ese mensaje también ofrece **Deshacer**.
- Vista de calendario, filtros, proyectos favoritos, reordenación arrastrando y un registro de actividad agrupado por días, con filtros por proyecto, persona, tipo y fecha.
- Un menú de proyecto en los tres puntos de la parte superior de un proyecto abierto: editar, marcar como favorito, añadir una sección, compartir, copiar el enlace, mostrar sus tareas completadas o su actividad y eliminar. La Bandeja de entrada y Hoy tienen uno para sus tareas completadas y su actividad; en Hoy, las del día. En el navegador, también puedes abrir ese menú con los tres puntos que hay junto a cada proyecto en la barra lateral o haciendo clic derecho en el proyecto. Desde ahí también puedes añadir un proyecto encima o debajo.
- Un menú en cada tarea con fecha, prioridad, recordatorio, mover, duplicar, copiar y eliminar: haz clic derecho sobre ella, usa sus tres puntos o pulsa `.`. Si hay tareas seleccionadas, las cambia todas. En Android, al tocar una tarea se abre como un panel desde abajo, con el menú en sus tres puntos. Toca el título o la descripción en el panel para cambiarlos allí mismo; se guardan al salir del campo o cerrar el panel. Al mover una tarea a otro proyecto, sus subtareas van con ella. Si la persona a la que está asignada una subtarea no pertenece al nuevo proyecto, la subtarea se queda sin asignar. No se pide confirmación antes de mover la tarea; el mensaje que aparece después ofrece **Deshacer**. Para cambiar varias tareas a la vez en Android, elige **Seleccionar tareas** en el menú de la parte superior de una lista, toca las tareas y elige abajo **Completar**, **Fecha**, **Mover** o **Eliminar**. Las tres primeras ofrecen **Deshacer**; las tareas recurrentes que ya han pasado a la siguiente fecha conservan esa fecha.
- En el navegador, cada vista y cada proyecto tienen su propia dirección: Atrás y Adelante permiten moverte entre ellos, al recargar sigues donde estabas y puedes guardar una vista como marcador. Si hay una tarea u otro cuadro de diálogo abierto, Atrás lo cierra primero.
- Atajos de teclado en el navegador: pulsa `?` para ver la lista, o ábrela desde el menú de la cuenta. Actúan sobre la tarea que tiene el foco y, si no hay ninguna, sobre la que está bajo el ratón. `Z` deshace los últimos pasos, salvo las eliminaciones.
- Interfaz en inglés, alemán, francés, español, italiano y neerlandés, que se cambia en el menú de la cuenta.
- Siete temas con sus propios colores y tipografía (Lemon, Lime, Neon, Amethyst, Brass, Lagoon, Coral), cada uno en claro y oscuro. Elige uno en el menú de la cuenta; se sincroniza con los demás dispositivos de tu cuenta. El modo claro u oscuro se sigue eligiendo en cada dispositivo. En la app para Android, el icono de la app también adopta los colores del tema. Cambia cuando sales de la app, y entonces la app desaparece de la lista de apps recientes; en algunas pantallas de inicio, el icono además desaparece de la pantalla y hay que volver a colocarlo.

**Recordatorios y sincronización**

- Modo sin conexión en el navegador, con sincronización automática al volver y detección de conflictos (consulta [offline.md](offline.md)).
- Notificaciones push web en los navegadores.
- Notificaciones push instantáneas en Android mediante un servicio en primer plano «En vivo», alarmas nativas y dos widgets para la pantalla de inicio (una lista de tareas y un botón para añadir).
- Recordatorios por lugar: al llegar a un sitio o al salir. Se configuran y se entregan en la app para Android; el navegador puede reutilizar los lugares que ya tengas.

## Cuentas e invitaciones {#accounts-and-invitations}

Para registrarse hace falta un código de invitación de un solo uso, válido durante 24 horas. La única excepción es la primera cuenta en Cloudflare: mientras no exista ninguna, la app muestra **Configurar Pairlist** y pide la contraseña de configuración, el `ADMIN_TOKEN` elegido al desplegar. Crea un código en el servidor con `node server/index.js invite` (en Docker: `docker compose exec -T app node server/index.js invite`). La primera cuenta también puede crear códigos en la app con **Invitar a tu pareja**, en el menú de la cuenta; las demás cuentas no pueden. La app muestra el código completo con **Copiar código**, y **Compartir** lo envía a otra app si el dispositivo lo permite. Las contraseñas tienen entre 10 y 200 caracteres.

Una cuenta creada en el navegador empieza con unas cuantas tareas en la bandeja de entrada que explican lo básico: completar tareas, escribir una tarea entera en una línea y, cuando procede, dictar tareas, invitar a alguien y activar los recordatorios. Complétalas o elimínalas cuando termines; no vuelven a aparecer.

No hay restablecimiento de contraseña por correo electrónico. Quien olvide su contraseña debe seleccionar **¿Has olvidado la contraseña?** en la pantalla de inicio de sesión e introducir un código de recuperación junto con una contraseña nueva. Hay dos formas de conseguir ese código:

- Un usuario con la sesión iniciada lo crea en **Código de recuperación**, en el menú de la cuenta. Para crearlo se pide la contraseña. El código es válido durante un año y cada código nuevo sustituye al anterior. **Copiar código** lo copia al portapapeles; guárdalo en un gestor de contraseñas.
- Quien gestiona el servidor genera uno allí con `node server/index.js recover USERNAME`. Es válido durante 15 minutos.

Al restablecer la contraseña se cierra la sesión de la cuenta en todos los dispositivos.

## Compartir y proyectos {#sharing-and-projects}

Cada proyecto tiene un propietario y tantos miembros como quieras. Crea un proyecto con **Nuevo**, junto a Proyectos. Ábrelo, elige **Compartir** e introduce, separados por comas, los nombres de usuario exactos de las personas con quienes quieres compartirlo. Todas las personas que indiques necesitan una cuenta en tu servidor (ver arriba). Debajo del campo, Pairlist sugiere personas de tus otros proyectos que coincidan con lo que escribes; toca un nombre para añadirlo.

- Todos los miembros pueden añadir, editar, completar, mover y eliminar tareas, comentar, adjuntar archivos y añadir secciones.
- Solo el propietario cambia el nombre del proyecto, lo elimina y modifica sus miembros. En **Gestionar**, al quitar un nombre se retira el acceso. Un miembro eliminado pierde el acceso al instante. Una tarea que tenga abierta se cierra en su siguiente sincronización, y las tareas que tenía asignadas se quedan sin asignar.
- Asigna una tarea al propietario o a cualquier miembro. **Ambos** (con dos personas) o **Todos** (con más) significa que no es de nadie en particular.
- **Notificaciones** (la campana) muestra las tareas que otra persona te ha asignado y las tareas que otra persona ha completado, si las creaste tú o las tienes asignadas. Cada aviso llega además como notificación a los dispositivos con los recordatorios activados. Al reabrir la tarea se quita su aviso de finalización, y **Marcar como leído** vacía la lista. Las subtareas completadas junto con su tarea principal también cuentan como completadas.
- La bandeja de entrada es privada. Si mueves una tarea a tu bandeja de entrada, ella y sus subtareas desaparecen de la lista compartida.
- La actividad pertenece al proyecto, así que los miembros nuevos también ven las entradas anteriores a su incorporación, de hasta 180 días atrás. Eso incluye los títulos de las tareas que eliminaste o sacaste del proyecto.

Una app para Android anterior a la función de miembros solo muestra al primer miembro y solo puede cambiar los miembros de un proyecto que tenga como mucho uno; actualízala para gestionar más.

Para crear un subproyecto, elige un **Proyecto principal** en el cuadro de diálogo del proyecto. En el navegador, arrastra un proyecto en la barra lateral o en la página **Proyectos** (haz clic en el encabezado que hay sobre la lista). En la app para Android, abre **Listas → Gestionar proyectos** y arrastra el tirador. Al moverlo de lado cambia el nivel. Cada persona organiza los proyectos para sí misma, así que un proyecto compartido puede estar en un sitio distinto para cada miembro. Al eliminar un proyecto, sus subproyectos suben un nivel.

## Entrada rápida {#quick-input}

Escribe una fecha, un proyecto o una prioridad en el título de la tarea y Pairlist los pone por ti. La entrada siempre entiende inglés y, además, el idioma de la interfaz: alemán con la interfaz en alemán o en inglés, y si no, francés, español, italiano o neerlandés. **Usar como título tal cual** deja el texto como está.

- `mañana 8:00 Preparar té p1 #Casa /Cocina @temprano`
- `cada lunes a las 9 Repasar notas p3 @trabajo`
- `cada último viernes del mes Liquidación` se repite el último viernes de cada mes.
- `cada 3 días Regar las plantas` mantiene el ritmo previsto.
- `cada! 3 días Regar las plantas` cuenta a partir del día en que la completas.
- `cada día laborable a las 7:30 Preparar la mochila` se aplica de lunes a viernes, sin calendario de festivos.
- `dentro de 3 meses Dentista`, `dentro de dos semanas`, `a fin de mes`, `el fin de semana que viene` y `pasado mañana por la noche` cuentan desde hoy.
- `cada tercer lunes y último día laborable del mes hasta el 31 de diciembre Informe` se repite en los días indicados. La fecha final también cuenta.
- También funcionan `every 2 hours Drink water`, `cada lun, mié a las 17 Gimnasio` y `cada 15 y último día del mes Alquiler`.
- `sin fecha` o `no date` quitan la fecha.
- Con la interfaz en español, por ejemplo, `pasado mañana por la tarde Dentista` o `cada 2 semanas Riego`; en francés, `demain 9h Appeler Marie` o `tous les lundis Réunion`; en italiano, `domani alle 15 Chiamare Luca` o `ogni venerdì Spesa`; en neerlandés, `morgenochtend Bakker` o `om de week Planten`.

Las partes reconocidas se resaltan mientras escribes. Después de `#`, `/` y `@` aparece una lista de proyectos, secciones o etiquetas. Toca una entrada o elígela con las flechas y Enter. `#Inbox` (o el nombre de la bandeja de entrada en el idioma de la interfaz) envía la tarea a la bandeja de entrada.

El reconocimiento se basa en reglas. También funcionan fechas como 31.12.2027 y 2027-12-31. Entiende las expresiones de fecha habituales en estos idiomas, salvo duraciones como `durante 45 min` y recordatorios relativos como `!30 min antes`. Una indicación breve como `el 3` o `24.12` solo cuenta como fecha al final del título o después de una palabra como `el`. Una hora reconocida crea un recordatorio. Elige un proyecto existente con `#` y una sección existente de ese proyecto con `/`. Las secciones nuevas se añaden en el campo **Sección**. Las partes desconocidas, como `#123` o `/milk`, se quedan en el título. La búsqueda encuentra las `@labels`. `p1` es la prioridad más alta y `p4`, la más baja.

Una tarea abierta y las listas muestran los campos con los mismos signos que escribes: `#Home`, `/Kitchen`, `p1`, `@early`, `!08:00` para un recordatorio y `+Anna` para la persona asignada. Haz clic o toca uno en la tarea abierta para cambiarlo; en el navegador, el proyecto, la sección y las etiquetas se editan allí mismo. El anillo del círculo de una tarea también muestra la prioridad: toma el color de la prioridad y es más grueso en `p2` y `p1`. Donde se elige la prioridad, tres barras indican el nivel: todas rellenas en `p1` y ninguna en `p4`.

## Entrada por voz {#voice-input}

Habla con naturalidad, por ejemplo «llamar al dentista mañana a las 9, pagar el alquiler el viernes, es urgente, y comprar leche para casa», y Pairlist lo convierte en tareas separadas con fecha, prioridad y proyecto.

- Toca el micrófono junto al botón de guardar al añadir una tarea, o mantén pulsado el botón más en un teléfono. En el navegador, `Shift+Q` también la inicia; en la app para Android, mantén pulsado el icono de la app y elige **Dictar tareas**. Permite el acceso al micrófono cuando se te pida.
- Habla y después selecciona **Listo** o pulsa `Enter`. `Escape` descarta la grabación. Una grabación se detiene sola a los 5 minutos. En la app para Android, la grabación ocupa toda la pantalla y muestra un ejemplo de lo que puedes decir; el botón de la flecha es **Listo** y la cruz descarta la grabación. Si la has iniciado manteniendo pulsado el botón más, puedes seguir pulsándolo mientras hablas: al soltarlo se envía la grabación, y si deslizas el dedo fuera del botón se descarta. Si sueltas antes de que pase un segundo desde el inicio, la grabación sigue abierta y la terminas con los botones.
- **Revisar tareas** muestra una línea por tarea, escrita como en la [entrada rápida](#quick-input), con las partes reconocidas resaltadas. Cambia una línea escribiendo, quítala con la cruz y mira en **Transcripción** lo que se ha entendido. **Añadir 3 tareas** las añade todas. Antes de eso no se guarda nada. Si no se ha reconocido ninguna tarea, por ejemplo porque solo has dicho una fecha, la revisión lo indica y muestra la transcripción; inténtalo de nuevo diciendo qué hay que hacer.
- Las tareas van al proyecto abierto, salvo que nombres otro. Los nombres de proyectos, secciones, personas y etiquetas solo cuentan si ya existen. En los proyectos compartidos se pueden asignar personas.

En el modo local de Android, abre **Listas → Ajustes → Entrada por voz**. Introduce la dirección HTTPS de un servicio de voz compatible con OpenAI, tu clave de API y un modelo de tareas. Añade un modelo de transcripción si el modelo de tareas necesita texto como entrada. El micrófono aparece cuando se han guardado la dirección, la clave y el modelo de tareas. Pairlist envía las grabaciones directamente a ese servicio a través de la red. La clave se guarda en el dispositivo. Vuelve a introducirla después de restaurar o importar datos locales.

Si usas un servidor de Pairlist, la primera cuenta configura el servicio de voz en **Entrada por voz**, en el menú de la cuenta. Tu servidor de Pairlist reenvía las grabaciones al servicio. Las demás cuentas ven **Entrada por voz** en sus ajustes como una línea de estado. Indica si el servidor la tiene configurada, pero no pueden cambiarla. Consulta la [configuración del servidor](configuration.md#voice-input).

## Tareas recurrentes y subtareas {#recurring-tasks-and-subtasks}

Al completar una tarea recurrente, se conserva en el historial la fecha de esa repetición y se calcula la siguiente fecha que aún no haya pasado. Se omiten las fechas ya pasadas. Una repetición termina cuando seleccionas **Ninguna** o después de la fecha final indicada en **Termina**.

En Android puedes escribir las subtareas junto con una tarea nueva: arrastra hacia arriba el panel de la tarea nueva, o toca su tirador, y selecciona **Añadir subtarea**. Cada línea entiende fechas, prioridades y etiquetas, igual que un título.

**Añadir subtarea** en una tarea abierta te permite dividirla sin límite de niveles; escribes una tras otra y las marcas allí mismo. Las subtareas heredan el proyecto y la sección. Para convertir una tarea existente en subtarea, auméntale la sangría en la lista o elige su **Tarea principal** en la tarea abierta. Las listas muestran cuántas subtareas están hechas y permiten plegarlas. Al completar una tarea se completan también sus subtareas abiertas, y **Deshacer** en el mensaje reabre exactamente esas. Cuando una tarea recurrente pasa a la siguiente fecha, sus subtareas vuelven a estar abiertas y sus fechas se desplazan el mismo número de días. Las subtareas con su propia repetición mantienen su ritmo. Al eliminar una tarea se eliminan sus subtareas.

## Recordatorios en el navegador {#reminders-in-the-browser}

La fecha de vencimiento determina si una tarea aparece en Hoy o en Próximas. Configura aparte **Recordar el** para recibir una notificación única. Todos los miembros de un proyecto compartido reciben los recordatorios de las tareas sin asignar. Los de las tareas asignadas van a la persona asignada. Las tareas que otras personas te asignan o completan también llegan como notificaciones (consulta [Compartir y proyectos](#sharing-and-projects)). Las horas de los recordatorios siguen la zona horaria del dispositivo. Las fechas de vencimiento son fechas de calendario.

En cada dispositivo, abre tu cuenta, selecciona **Activar recordatorios** y permite las notificaciones.

- Las notificaciones push web necesitan HTTPS (o localhost) y un navegador compatible con el permiso concedido. Pairlist solo acepta los servicios push de Chrome, Firefox, Safari y Edge.
- El servidor comprueba cada diez segundos si hay recordatorios pendientes e intenta entregarlos una vez. La entrega depende del proveedor push del navegador, así que no está garantizada. Los recordatorios perdidos durante una interrupción no se entregan después.
- Pairlist comprueba una suscripción activada cuando inicias sesión, abres la app, vuelves a la página y después de perder la conexión. Si falta el permiso, la app muestra un aviso; permite las notificaciones en los ajustes del navegador y tócalo. Al cerrar sesión se elimina la activación local.

## Versiones nuevas en el navegador {#new-versions-in-the-browser}

Pairlist te avisa cuando algo ha cambiado. **✕** oculta el aviso.

- **Nueva versión de Pairlist: recargar** aparece encima de la lista en una pestaña abierta después de actualizar el servidor. Tócalo para cargar la versión nueva. Los cambios sin enviar se conservan.
- **Nuevo en Pairlist** aparece encima de la lista una vez en cada navegador después de una actualización. Tócalo para leer las novedades. **Novedades**, en el menú de la cuenta, vuelve a mostrarlo todo.
- **Actualizar tu servidor** aparece al final de la barra lateral cuando hay una versión más reciente para el servidor, solo para la primera cuenta, que es quien lo gestiona. Haz clic para leer las novedades y copiar los comandos de actualización. No se actualiza nada hasta que los ejecutes. Si lo ocultas, no vuelve hasta que una versión posterior traiga más novedades. La entrada del menú de la cuenta permanece. Los teléfonos no tienen barra lateral y solo muestran esa entrada.

Una versión con solo pequeñas correcciones no muestra ningún aviso.

## App para Android {#android-app}

La app nativa necesita Android 8 o posterior. La primera vez que se abre, una breve introducción muestra las funciones principales: escribir una tarea entera en una línea, dictar tareas, compartir y recordatorios. Deslízate por ella o toca **Omitir**. Después, la app pregunta cómo quieres usar Pairlist: **Solo en este teléfono** o **Con mi servidor**. Si eliges usar un servidor, introduce su dirección; **Omitir, usar solo en este teléfono** empieza sin él, y **Cómo configurarlo** muestra las formas de montar un servidor. Si usas un servidor, a continuación inicias sesión o creas tu cuenta. Para volver a ver la introducción, abre **Listas**, toca **Ajustes** (con un servidor, tu nombre de usuario) y elige **Mostrar introducción**. Descarga la app desde la [página de versiones](https://github.com/matthacksteiner/pairlist/releases) o compílala tú como se describe en [android.md](android.md).

Comparte un enlace o un texto desde otra app y elige **Pairlist**: el panel de tarea nueva se abre sobre esa app con el texto ya escrito. El título de una página pasa a ser el nombre de la tarea, y el enlace, su descripción. **Usar como título tal cual** aparece marcado, así que las palabras del texto compartido no asignan fecha, proyecto ni etiquetas; desmárcalo para que se interpreten. La tarea va a la Bandeja de entrada, salvo que elijas otro proyecto antes de guardar. Al guardar o cerrar el panel vuelves a la app desde la que compartiste.

### Actualizar la app para Android {#updating-the-android-app}

Cuando una versión nueva tiene novedades para ti, una línea encima de la lista dice **Nueva versión disponible**. Toca **Ver** para leer las novedades y **Actualizar** para instalarla. No se instala nada hasta que toques **Actualizar**. La primera vez, Android te pide que permitas a Pairlist instalar apps: toca **Abrir ajustes**, permítelo y vuelve. Según la versión de Android y el teléfono, el sistema pregunta una vez más. Pairlist se cierra para actualizarse; vuelve a abrirlo después. Tus tareas, los cambios sin enviar y los ajustes se conservan.

- **✕** y **Más tarde** ocultan la línea hasta que una versión posterior traiga más novedades. **Actualización disponible**, en **Listas → Ajustes** (con un servidor, tu nombre de usuario), permanece, también con versiones que solo traen pequeñas correcciones.
- Si la versión nueva necesita un servidor más reciente que el tuyo, la app lo dice en lugar de ofrecer **Actualizar**. Actualiza primero el servidor.
- **Novedades**, en el mismo sitio, enumera los cambios de la versión que tienes.
- La app consulta GitHub como máximo una vez al día, cuando la abres. Desactiva **Buscar actualizaciones** si no quieres que lo haga o si otra app, como Obtainium, mantiene Pairlist al día.

Esto funciona en las versiones de la [página de versiones](https://github.com/matthacksteiner/pairlist/releases). Una versión que hayas compilado o firmado tú no busca actualizaciones. Las versiones anteriores a esta función necesitan una última actualización a mano.

### Usar la app sin servidor {#using-the-app-without-a-server}

**Solo en este teléfono** abre tu bandeja de entrada sin cuenta. Las tareas, los proyectos, los recordatorios, los comentarios y los adjuntos se guardan en tu teléfono. Las tareas recurrentes, los calendarios, los filtros, la actividad, los widgets y la importación desde Todoist también funcionan en este modo. Al abrir la base de datos local se elimina la actividad de más de 180 días.

Compartir, asignar tareas, el filtro **Asignada a**, las invitaciones, la sincronización entre dispositivos y las notificaciones en tiempo real requieren un servidor. Para cambiar, abre **Listas → Ajustes → Conectar a un servidor**. Tus tareas locales se quedan en el teléfono al conectarte. Para volver a ellas, elige **Solo en este teléfono** desde **Cambiar de servidor**.

### Copia de seguridad y restauración de los datos locales {#backing-up-and-restoring-local-data}

Si la copia de seguridad de Android está activada en tu teléfono, Android puede guardar la base de datos local de Pairlist en tu cuenta de Google e incluirla en la transferencia a otro dispositivo. Después de restaurar la copia de seguridad en un teléfono nuevo, elige **Solo en este teléfono** para abrir las tareas restauradas. La copia automática en la nube tiene un límite de 25 MiB. Pairlist muestra un aviso en Ajustes cuando tu base de datos supera ese límite.

Para guardar una copia por tu cuenta, abre **Listas → Ajustes → Exportar datos** y elige dónde debe guardar Android el archivo `pairlist-YYYY-MM-DD.pairlist`. Contiene tus datos locales, adjuntos incluidos. Guarda el archivo en un lugar privado.

Para restaurar un archivo, elige **Solo en este teléfono** y abre **Listas → Ajustes → Importar datos**. Selecciona el archivo y confirma que quieres sustituir los datos locales actuales. Si el archivo necesita una versión más reciente de Pairlist, actualiza la app antes de volver a intentarlo. Si Pairlist no puede abrir tu base de datos local, muestra el error y conserva el archivo de la base de datos. Elige **Importar datos** debajo del error para restaurar una exportación guardada.

### Usar la app con un servidor {#using-the-app-with-a-server}

Introduce el origen HTTPS completo, sin ruta, por ejemplo `https://tasks.example.org`. Usa **Cambiar de servidor** en la pantalla de inicio de sesión o bajo tu nombre de usuario para cambiar de servidor. Las cuentas de servidores distintos son independientes.

**Antes de actualizar desde la antigua app basada en WebView, ábrela con conexión y deja que se sincronicen todos los cambios pendientes.** Si actualizas la app sin desinstalar la versión anterior, la app nueva puede reutilizar tu servidor y tu sesión. No puede importar las ediciones sin enviar que estén en el almacenamiento del navegador.

Mientras está abierta, la app espera cambios del servidor mediante long polling. Desliza hacia abajo desde la parte superior de una lista para sincronizar al momento. WorkManager solicita una sincronización en segundo plano cada 15 minutos. El ahorro de batería, la conectividad y la planificación de Android pueden retrasarla. Abre la app después de cambios urgentes. Una alarma ya programada puede sonar antes de que se sincronice su cancelación.

### Recordatorios y respuesta táctil {#reminders-and-touch-feedback}

- Android programa las alarmas en el propio dispositivo y, al arrancar, actualiza la lista de alarmas a partir de la última programación guardada.
- Desde **Listas**, abre **Ajustes** o toca tu nombre de usuario, selecciona **Activar recordatorios** y permite las notificaciones y, para que sean puntuales, las alarmas y recordatorios. Si las notificaciones están permitidas pero las alarmas y recordatorios no, el botón dice **Permitir recordatorios puntuales**. Con ambos permisos, un recordatorio suena como un despertador: a su hora, y mientras haya uno programado, Android muestra el icono de alarma en la barra de estado e indica el próximo recordatorio como la siguiente alarma. Una hora elegida junto con la fecha también crea el recordatorio.
- Un recordatorio muestra la tarea, su proyecto y cuándo vence, con tres botones: **Completar**, **Programar** (elegir otra fecha sin abrir la app) y **Posponer**. Posponer solo afecta a este dispositivo y deja la tarea como está. Elige la duración, desde 5 minutos hasta un día, en **Al posponer**. Un recordatorio que venció con el teléfono apagado aparece marcado como perdido.
- Para un recordatorio por lugar, abre una tarea, toca **Recordatorio** y después **En un lugar**. Android necesita acceso a tu ubicación precisa **en todo momento** y la **Precisión de la ubicación** activada. Los servicios de Google Play vigilan los lugares en el dispositivo; tu posición nunca se envía al servidor de Pairlist. El lugar elegido (nombre, coordenadas y radio) se guarda con la tarea, así que en un proyecto compartido lo ven los demás miembros. La búsqueda de direcciones usa el geocodificador de Android, normalmente el de Google. Se vigilan hasta 100 lugares, empezando por los más recientes. Android puede comunicar una llegada con unos minutos de retraso, y los dispositivos sin servicios de Google Play no la comunican.
- La app emite una breve vibración al completar una tarea, al pulsar el botón principal de una pantalla y al deslizar el dedo lo suficiente para iniciar la sincronización. También indica mediante vibraciones el resultado de la sincronización y de la entrada por voz. Al mantener pulsado el botón más, la vibración va en aumento hasta que empieza la entrada por voz. Todo sigue el ajuste **Respuesta táctil** de Android; desactívalo para que la app no vibre.

## Importar desde Todoist {#import-from-todoist}

Abre el menú de tu cuenta y selecciona **Importar desde Todoist**. Elige un ZIP de copia de seguridad de Todoist o uno o varios CSV de proyectos en UTF-8. Con conexión a un servidor, la vista previa envía los archivos a tu propio servidor de Pairlist sin guardar el archivo comprimido ni crear proyectos. En el modo local, la app lee los archivos en tu dispositivo. Los límites por importación son 5 MiB de archivos de entrada, 100 CSV, 8 MiB de archivos CSV una vez descomprimidos y 15 000 filas.

- Selecciona proyectos, revisa las fechas y cambia el nombre de los proyectos que entren en conflicto. Cada selección crea un proyecto privado nuevo, incluida la bandeja de entrada de Todoist si no está vacía. En Android, en modo local, puedes cambiar el nombre de los proyectos en la vista previa. Los proyectos son privados y los nombres originales de las personas asignadas se conservan en las notas de las tareas. Con conexión a un servidor, usa **Proyecto y uso compartido** para añadir a un usuario existente de Pairlist y vincular los nombres de las personas asignadas en Todoist con tu cuenta o con la de ese usuario. Los nombres sin asociar se quedan en las notas. Después puedes añadir más miembros con **Compartir**.
- Se admiten secciones, tareas anidadas, descripciones, prioridades y etiquetas en el texto. Las fechas reconocidas se rellenan. Revisa la próxima fecha propuesta para cada repetición compatible. Una hora del día se convierte en un recordatorio, salvo que ya haya pasado en una tarea que no se repite. Los recordatorios de Todoist, las programaciones sin resolver y los comentarios de tareas se quedan en las notas. Los comentarios de proyecto aparecen en los ajustes del proyecto, hasta 50 000 caracteres por proyecto. Los archivos adjuntos no se copian.
- La importación es atómica. Pairlist detecta importaciones duplicadas por el ID de proyecto de Todoist en los nombres de archivo de la copia de seguridad, o por el nombre del proyecto y el contenido del CSV. El cuadro de confirmación te permite deshacer el lote entero durante 15 minutos mientras los proyectos no cambien.
