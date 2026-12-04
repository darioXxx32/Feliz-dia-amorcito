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
