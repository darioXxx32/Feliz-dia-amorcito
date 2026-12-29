# Feliz día, amorcito ♡

## La carta del castillo

[¿Me guardas la próxima vuelta?](regalos/carta.html) tiene su propio pergamino, ilustración y música. También se abre desde Explorar y Cartitas. Al tocar el sello suena `compartir.mp3`. La carta se puede leer en silencio o mostrar completa. El texto está en el HTML del regalo y se mantiene independiente de los borradores del taller.

[La tarjeta para compartir](regalos/qr-carta.png) apunta directamente a [la carta en GitHub Pages](https://darioxxx32.github.io/Feliz-dia-amorcito/regalos/carta.html). El código es estático y se generó localmente con [node-qrcode](https://github.com/soldair/node-qrcode). Solo hace falta cambiarlo si cambia la dirección.

Las luces toman como referencia [Starfall de cuberoy](https://github.com/cuberoy/starfall). Las licencias de Starfall y de las fuentes Great Vibes, Cinzel y EB Garamond se incluyen en `assets/carta/`.

Un rincón para Ashley, de Darío. Diario, álbum con filtros y visor, cartas, 12 razones para amarla, playlist y el regalo original de flores amarillas. El álbum ya reúne 227 recuerdos, incluidos los gatitos, fotos de Ashley y pequeños detalles recuperados de WhatsApp.

## Verlo en tu computadora

Necesitas Node.js 20 o superior. Dentro de esta carpeta:

```powershell
npm run dev
```

Abre http://127.0.0.1:4173. Para el taller: http://127.0.0.1:4173/editor.html. Usa el servidor; abrir el HTML con doble clic no permite cargar el JSON en algunos navegadores. No requiere instalar dependencias.

Si PowerShell bloquea `npm.ps1`, utiliza `npm.cmd run dev`, `npm.cmd run check` y `npm.cmd run build`.

## Bienvenida y música

Al abrir la página aparece primero una cartita para Ashley con un corazón animado y un mensaje sobre sus recuerdos y sus hijitos de cuatro patitas. **Abrir nuestros recuerdos** da entrada al álbum. El mensaje está en `index.html` y no inicia audio automáticamente.

El reproductor tiene un diseño oscuro, portadas tomadas de sus recuerdos, un disco y barras que se animan durante la reproducción, progreso, volumen, anterior/siguiente, modo aleatorio y repetición de canción. Cuando empieza la música aparece un reproductor pequeño que la mantiene accesible mientras recorres las fotos. El corazón guarda canciones favoritas en este navegador. Los controles y ambos reproductores usan un único elemento de audio; las animaciones se pausan al detenerlo y respetan la preferencia de movimiento reducido.

## Nuestro aniversario en vivo

El contador usa el **21 de octubre de 2025**, guardado en `profile.since`, y la hora de Ecuador. Muestra años y meses de calendario, días, horas, minutos y segundos, el total de días y la cuenta regresiva al siguiente aniversario. El 21 de octubre muestra una dedicatoria especial durante todo el día.

Los números se animan cuando cambian, el total de días aparece contando y el corazón se puede tocar para soltar besitos. Las tarjetas aparecen suavemente al entrar en pantalla y la polaroid responde al cursor. Las animaciones respetan el movimiento reducido; el reloj deja de actualizarse mientras la pestaña está oculta y recupera la hora al volver. Al no conocer una hora exacta de inicio, se cuenta desde las 00:00 del día indicado en Ecuador.

## Más cositas para descubrir

- **Sobrecitos de cariño:** cuatro momentos para abrir: cuando me extrañes, si tu día pesa, para sonreír y antes de dormir. Cada sobre tiene dos notitas; se puede pasar a la siguiente y guardar las favoritas en ese navegador. Los textos están en `surprises`, dentro de `data/content.json`.
- **Nuestra constelación:** los seis hijitos forman un cielo interactivo. Al tocar una estrella aparecen su foto, su nombre y un pequeño detalle, respetando los dueños y nombres confirmados.
- **Encuentra a la pandillita:** juego de memoria de doce cartas con las fotos reales de los seis gatos. Se cuentan los intentos y las parejas; cada nueva partida mezcla las cartas. La partida vive solo en la página abierta.

## Publicar en GitHub Pages

1. Sube los archivos de esta versión a la rama `main` del repositorio `darioXxx32/Feliz-dia-amorcito`.
2. En GitHub abre **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. En **Actions**, ejecuta **Publicar nuestro rincón**, o haz un nuevo push a `main`.
4. Cuando termine, la dirección prevista es https://darioxxx32.github.io/Feliz-dia-amorcito/ . El enlace definitivo lo entrega el despliegue de GitHub.

El workflow comprueba el contenido, genera `dist/` y publica únicamente la web y sus recursos. `docs/`, los scripts y los inventarios no se incluyen en el artefacto de Pages. Usa **GitHub Actions** como única fuente de publicación en Settings → Pages para evitar dos procesos intentando publicar el mismo cambio.

Si aparece `Deployment failed, try again later` después de subir el artefacto, abre la ejecución fallida y usa **Re-run failed jobs**. El 4 de diciembre de 2026 ocurrió ese error en el servidor de publicación: el reintento de la ejecución 47433205625 terminó correctamente. El aviso de Node 20 se corrigió en la configuración local con acciones que utilizan Node 24. La concurrencia conserva una publicación que ya esté en curso.

Referencia: [documentación oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Actualizar cada día

1. Entra en `editor.html` o en **Mi taller de detalles**, al final de la página.
2. Elige diario, foto del álbum o carta. Escribe y añade una foto si quieres.
3. Pulsa **Guardar en borrador**. Puedes editar o eliminar detalles desde la lista de esa sección.
4. Pulsa **Descargar content.json**. Contiene el contenido anterior y tus cambios; las fotos nuevas se comprimen e incluyen dentro del JSON.
5. En GitHub reemplaza **data/content.json** por el archivo descargado y confirma el cambio. Si el navegador renombró la descarga, devuélvele el nombre exacto `content.json`.

**Guardar un borrador no publica cambios.** Solo vive en el navegador de ese equipo. Descarga una copia para respaldarlo o importarlo en otro equipo. Si alguien más actualiza el repositorio, descarga el JSON publicado e impórtalo antes de continuar, para no sobrescribir cambios con un borrador viejo. Puedes usar **Volver al contenido publicado** para descartar tu borrador. El taller no utiliza tokens ni escribe en GitHub.

Para muchas fotos es mejor poner los archivos en `assets/photos/` y usar su ruta en el JSON; las imágenes incluidas en el JSON son cómodas para detalles cotidianos, pero aumentan su tamaño y pueden agotar el almacenamiento del navegador. El taller te avisa si ocurre: descarga antes de cerrar.

Los mensajes aparecen ordenados por fecha. Se muestra el más reciente que ya llegó y se guarda el resto en el historial. El día se calcula en `America/Guayaquil`. Una fecha futura cambia cuándo se muestra el mensaje en la interfaz, pero **no oculta su contenido en el archivo público**. La página actualiza esa selección al abrirse o recargarse.

## Contenido y fotos

`data/content.json` contiene:

- `profile`: nombres, fecha de inicio (`2025-10-21`, encontrada en los proyectos originales) y foto principal.
- `entries`: fecha, título, palabras, frase y foto opcional de cada día.
- `gallery`: fotos con su texto y categoría.
- `letters`: cartas completas.
- `reasons`, `sunday`: tus razones y notas de los proyectos anteriores.
- `songs`: canciones y rutas de audio locales.
- `highlights`: identificadores de los seis detalles destacados.
- `pets`: nombres, dueños y fotografías confirmadas de Panchito, Naranjoso, Perico, Shouta, Pancha y Blanquito. Pancho se recuerda como alias de Panchito, por petición de Darío.
- `gifts`: Cielito, el osito, y el honguito, regalos de Darío para Ashley. Los datos confirmados se conservan en [la memoria del proyecto](docs/PERSONAS_Y_GATITOS.md).

Los archivos de GitHub Pages y de un repositorio público se pueden consultar públicamente. El taller no es un acceso privado: cualquiera puede abrirlo, pero solo quien tenga permiso sobre tu repositorio puede publicar cambios. No hay contraseña ficticia que prometa proteger las fotos.

## Comprobaciones

```powershell
npm run check
npm run build
```

`check` verifica sintaxis JavaScript, estructura del contenido, IDs, fechas, archivos y enlaces relativos compatibles con GitHub Pages. `build` prepara `dist/` sin herramientas externas.

## Material recuperado

Se recorrieron las subcarpetas de `C:\Users\User\Desktop\comparacion\Micielito`. Se importaron 29 imágenes y audios únicos, 2 cartas, 12 razones y 12 notas de domingo. La selección inicial del álbum tiene 10 recuerdos; los demás recursos están disponibles en `assets/`. Consulta [el contexto recuperado](docs/CONTEXTO.md), [el inventario](docs/inventario-origen.json) y [el mapa de recursos importados](docs/recursos-importados.json).

El regalo anterior se conserva en `regalos/flores.html` y `DATOS/`.

También se revisaron las 1.442 imágenes de `WhatsApp Images`, incluida `Private/`, y se incorporaron 197 seleccionadas. Consulta [la revisión de WhatsApp](docs/REVISION_WHATSAPP.md) y [el inventario de la selección](docs/seleccion-whatsapp.json). Los originales permanecen intactos.

## Planes recuperados de amor

45 ideas de citas con filtros, selección al azar, guardadas y realizadas en este navegador, y el cuadernito PDF descargable. Se integraron también 20 fotos, 3 cartas y 5 canciones: el sistema reúne 227 fotos, 5 cartas y 11 canciones. Los originales seleccionados se movieron; el registro está en `docs/traslado-amor.json`. Los documentos fuente conservados en `archivo/amor/` no se incluyen en la publicación.

## Recuerdos recuperados de Micielito

El recorrido «En todos los mundos, te elijo a ti» reúne cuatro aventuras de Minecraft y Sky con selector y ampliación. El regalo de cinco corazones abre la carta original «Ese abrazo que nos debemos», también disponible directamente en las cartas. El sistema reúne ahora 6 cartas; las 227 fotos y 11 canciones se reutilizan sin duplicarlas. Ver `docs/INTEGRACION_COMPARACION.md`.

## Compartir nuestros planes

Cada cita permite elegir un día opcional y escribir una nota antes de compartirla por WhatsApp. Se abre WhatsApp con la invitación preparada; la persona elige el chat y confirma el envío. «Compartir…» abre el menú nativo cuando está disponible y copia la invitación si el navegador no lo ofrece. «Copiar invitación» y la vista previa siguen disponibles. El enlace incluye `?plan=cita-N#nuestra-cita` para abrir la idea elegida tras la bienvenida. Se conserva la ruta real del sitio, incluido el subdirectorio de GitHub Pages. La nota y el día van en el mensaje, no se publican en la web ni crean una reserva o recordatorio. El catálogo filtra por categoría/guardadas y muestra selección, guardadas y realizadas.

Referencias: [WhatsApp: clic para chatear](https://faq.whatsapp.com/5913398998672934/) y [Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API).

## Club de las partiditas bonitas

La sección `#arcade` reúne tres minijuegos: atrapar ocho besitos sin reloj, cinco preguntas sobre nuestra historia y ordenar cuatro palabras de amor. Cada juego permite volver a empezar. Las pestañas se controlan también con flechas, Inicio y Fin; las respuestas se eligen con botones accesibles. Los juegos no requieren backend ni guardan puntuaciones.

El menú Explorar añade ocho accesos, una ruta sorpresa y modo tranquilito persistente en este navegador. Se cierra con su botón, Escape, al elegir un destino o al pulsar fuera. La lluvia de besitos limita las partículas y las retira después de la animación. El modo tranquilito reduce animaciones CSS y desactiva estas partículas; se respeta además la preferencia de movimiento reducido del sistema. La decoración de la portada se recorta dentro de la sección para evitar desbordamiento en pantallas intermedias.
