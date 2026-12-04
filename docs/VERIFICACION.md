# Verificación de la primera versión

Comprobada el 4 de diciembre de 2026 con Node.js y Chromium local.

- `npm.cmd run check`: sintaxis de JavaScript, contenido, identificadores, fechas, archivos y enlaces de las cuatro páginas correctos.
- `npm.cmd run build`: artefacto estático generado en `dist/`, 46 archivos y aproximadamente 57,4 MB. No incluye inventarios, scripts de servidor ni metadatos de Git.
- Navegador en escritorio y anchos móviles de 390 y 320 píxeles: sin desplazamiento horizontal en la nueva portada. Se corrigió el desbordamiento de una decoración.
- Diez recuerdos, filtros por categoría, apertura del visor, navegación entre fotos y cierre con Escape.
- Dos cartas completas y cambio entre las doce razones.
- Seis canciones disponibles; comprobada la carga de metadatos y duración del audio seleccionado.
- Contador comprobado: 409 días el 4 de diciembre de 2026 desde el 21 de octubre de 2025.
- Taller: creación de mensaje con foto, guardado y restauración después de recargar, creación de recuerdo, creación/edición/eliminación de carta, descarga e importación del JSON.
- El archivo exportado se volvió a cargar en la portada: mostraba once recuerdos, el nuevo mensaje y su foto comprimida. Se comprobó que un texto con etiquetas HTML se muestra como texto y no crea scripts.
- Regalo original: entrada de flores y enlace a `DATOS/FLORES.html` correctos.
- Sin errores JavaScript durante el recorrido probado.

El recorrido de navegador se ejecutó con datos de prueba aislados; el contenido final del repositorio conserva un mensaje, diez recuerdos y dos cartas. Las capturas de revisión están en `.qa/`, que se excluye de Git.

El despliegue remoto de GitHub Pages no se ha ejecutado: esta entrega prepara la versión local para subirla. La reproducción de audio y las fuentes pueden depender de las políticas de cada navegador y de la conectividad.

## Ampliación con las imágenes de WhatsApp

Verificada también el 4 de diciembre de 2026:

- 208 recuerdos en el álbum tras añadir 198 fotografías seleccionadas. Los 198 archivos copiados coinciden por SHA-256 con los originales seleccionados, sin colisiones de nombres ni modificaciones.
- Seis fichas: Panchito, Naranjoso, Perico, Shouta, Pancha y Blanquito. Comprobados los dueños de Panchito y Pancha en el visor. Pancho queda como alias de Panchito y no como un séptimo gato.
- Seis detalles destacados y los contextos confirmados de Perico con su collar amarillo, Panchito junto a la piña, Cielito y el honguito.
- Filtros de Gatitos y Detalles, carga por grupos de 12 y navegación del visor después de abrir una ficha o un destacado desde otra categoría.
- Descripciones alternativas de las imágenes nuevas y ausencia de desbordamiento horizontal a 320, 390, 768 y 1440 píxeles.
- El editor conserva mascotas, regalos y destacados en la exportación. Mantiene descripciones y vínculos al editar texto y limpia los vínculos cuando se elimina o cambia una fotografía.
- `npm.cmd run check` y `npm.cmd run build` correctos. Sin errores JavaScript ni respuestas locales 404 durante el recorrido de navegador.
- El artefacto de Pages no incluye las hojas de contacto, el índice completo de WhatsApp ni los documentos de revisión.

## Bienvenida y reproductor animado

- La carta y el corazón aparecen antes de que el álbum sea visible. El botón permite entrar; no inicia audio automáticamente.
- Reproducción real de los MP3 en Chromium: tiempo avanzando, duración cargada y animaciones activas. Pausar detiene las barras y el disco; el botón del reproductor pequeño controla el mismo audio.
- Comprobados progreso con salto de posición, volumen, anterior/siguiente, modo aleatorio, repetición al finalizar, cambio desde la lista y persistencia local de favoritos tras recargar.
- Sin desbordamiento horizontal en los anchos 320, 390, 768 y 1440. Verificada la preferencia de movimiento reducido para el corazón.
- Repetido el recorrido del álbum de 208 recuerdos y del editor después de añadir la bienvenida: conserva filtros, nombres, detalles y exportación.
- Sintaxis, rutas, contenido y generación de `dist/` correctos. Sin errores JavaScript ni recursos locales faltantes durante los recorridos.

## Corrección de caché de estilos

Se reprodujo el corazón gigante combinando la bienvenida nueva con el CSS anterior. La página publicada, en un contexto sin caché previa, carga correctamente la bienvenida y el corazón de 125 píxeles. Los recursos publicados responden con una caché de 600 segundos, compatible con la mezcla observada por Darío.

`build.cjs` añade a las URLs del CSS y los scripts un hash de su contenido, tanto en la portada como en el editor. Se comprobó que la bienvenida y el álbum funcionan incluso cuando la URL anterior del CSS sigue devolviendo los estilos viejos. También se añadieron dimensiones explícitas al SVG del corazón y a los iconos del reproductor. Sintaxis, contenido y compilación correctos; verificado en escritorio y móvil.

Ante el reporte de que en PC persistía el corazón gigante, se integraron los estilos esenciales de la bienvenida directamente en `index.html`, con dimensiones explícitas también en el estilo del SVG. Se separaron las fuentes de la hoja principal y se cargan sin bloquear el diseño. La prueba pasó en escritorio y celular con tres escenarios: CSS completamente bloqueado, CSS antiguo y CSS actual, todos con las fuentes externas bloqueadas. La entrada mantiene el corazón de 125 px, el texto centrado y el acceso al álbum. Se comprobó además la URL publicada `?v=pc-20261204-2` en un contexto nuevo.

## Contador de aniversario y movimiento

- Fecha confirmada: 21 de octubre de 2025. El 4 de diciembre de 2026 a las 17:00 en Ecuador corresponde a 1 año, 1 mes, 13 días y 17 horas; total 409 días. Faltan 320 días y 7 horas para el 21 de octubre de 2027.
- Comprobados meses de calendario, año bisiesto, el instante anterior al aniversario, su inicio a medianoche de Ecuador, la dedicatoria durante todo el 21 y el paso al siguiente año el día 22.
- En navegador: segundos actualizándose, total de días tras medianoche, progreso anual, cuenta regresiva y efecto de 18 corazones con limpieza de partículas tras la animación.
- Sin desbordamientos en 320, 390, 768 y 1440 píxeles. El modo de movimiento reducido mantiene el contador, elimina partículas y desactiva el latido.
- Sintaxis, datos, rutas y compilación correctos. El nuevo script participa del versionado automático de recursos.

## Fallo de publicación de Pages

La ejecución [47433205625](https://github.com/darioXxx32/Feliz-dia-amorcito/actions/runs/47433205625) pasó las comprobaciones, compiló y subió el artefacto de 77,4 MB. El servidor aceptó el despliegue y devolvió `Deployment failed, try again later` al consultar su estado. El aviso de Node 20 figuraba como advertencia independiente.

Se reejecutaron los trabajos fallidos mediante el conector de GitHub. El trabajo 145404566172 terminó con éxito, incluido el paso de publicación. Se observaron también ejecuciones del publicador automático de Pages y del workflow personalizado sobre el mismo commit; se recomienda configurar GitHub Actions como única fuente. Los registros no concretan la causa interna del fallo inicial.

Se dejó preparado localmente el workflow con checkout 7.0.1, setup-node 7.2.0, configure-pages 6.0.0, upload-pages-artifact 5.0.0 y deploy-pages 5.0.1, verificando sus manifiestos oficiales y su compatibilidad con Node 24. Las comprobaciones y la compilación locales pasaron. Esta actualización del workflow aún requiere subirse al repositorio; el reintento exitoso utilizó el workflow que ya estaba publicado.

## Sobrecitos, constelación y juego de memoria

Se comprobaron en Chromium los cuatro sobres, el cambio de notita y el guardado persistente tras recargar. La constelación muestra seis estrellas y distingue a Panchito, de mi amor, de Pancha, de Darío. El juego genera doce cartas con seis parejas, resuelve coincidencias, cuenta intentos y permite reiniciar incluso durante la espera de una pareja fallida sin voltear cartas de la nueva partida. Se completó una partida en seis intentos. Sin errores JavaScript ni desbordamiento horizontal en 320, 390, 768 y 1440 píxeles. La constelación respeta movimiento reducido.

Integración amor: 31 originales trasladados con SHA-256 verificado y ausencia en origen. Probados 45 planes, seis categorías, selección aleatoria, guardado y realizadas persistentes, estado vacío, PDF, 5 cartas, 11 canciones y reproducción de Eres. Sin errores JavaScript ni desbordamiento horizontal a 320, 390, 768 y 1440 píxeles. Capturas locales en .qa/dates-desktop.png y .qa/dates-mobile.png.

Revisión comparacion/Micielito: 123 archivos, 56 contenidos únicos y 29 recursos multimedia únicos ya presentes por SHA-256. Probados cuatro recuerdos con navegación circular y visor, cierre con Escape, cinco corazones sin doble conteo, reinicio, acceso directo y carta completa. Verificados seis cartas, once canciones, movimiento reducido y ausencia de desbordamiento a 320/390/768/1440 px. Sin errores JavaScript ni respuestas locales fallidas.

Compartir planes: verificados mensaje WhatsApp con acentos, símbolos y saltos de línea; día y nota opcionales; enlace a cita concreta e ID desconocido; portapapeles; menú nativo simulado con éxito, cancelación y error; alternativa sin API; catálogo y estados; filtro de guardadas vacío; invitación actualizada al cambiar idea; tamaños 320/390/768/1440. Sin errores JavaScript. Verificación sin enviar mensajes ni abrir una conversación externa. Capturas .qa/share-plan-mobile.png y .qa/share-plan-desktop.png.

Arcade y menú: probados ocho besitos y reinicio; respuesta errónea, cinco respuestas correctas y reinicio del quiz; orden incorrecto, cuatro palabras completas y reinicio; pestañas por teclado; límite y limpieza de partículas; menú, Escape y selección de destino; modo tranquilito persistente y movimiento reducido. Verificados 320/390/650/768/1024/1440 px sin desbordamiento ni panel del menú fuera de pantalla. Corregido desbordamiento de la órbita decorativa de la portada a 1024 px. Sin errores JavaScript ni recursos locales fallidos. Se repitió la verificación de compartir planes. Capturas .qa/arcade-desktop.png y .qa/arcade-mobile.png.
