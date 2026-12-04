# Revisión de WhatsApp Images

Carpeta de origen: `C:\Users\User\Downloads\WhatsApp Images`, incluida `Private/`.

## Alcance y resultado

- **1.442 imágenes** encontradas: 1.077 en la raíz y 365 en `Private/`.
- **1.437 archivos únicos** por SHA-256; 5 duplicados exactos.
- Inspección visual de las imágenes únicas en **23 hojas numeradas**. Los retratos candidatos y las fotos de gatos dudosas también se revisaron en láminas más grandes. Las fotos concretas usadas para preguntar los nombres se abrieron individualmente.
- **197 imágenes nuevas importadas**, manteniendo los 10 recuerdos originales: el álbum tiene **207 recuerdos**.

| Selección nueva | Cantidad |
| --- | ---: |
| Gatitos | 83 |
| Detalles cotidianos y objetos | 50 |
| Fotos individuales y detalles de Ashley, con el contexto proporcionado por Darío | 41 |
| Recuerdos de Sky | 16 |
| Recuerdos de Minecraft | 7 |

Se copiaron los archivos seleccionados a `assets/photos/` con el prefijo `wa-`. **Los originales no se movieron ni modificaron.** Se respetaron sus píxeles: no se retocaron rostros, cuerpos ni animales. Las imágenes públicas se copiaron tal cual; las hojas de contacto se usaron únicamente para la revisión local.

`seleccion-whatsapp.json` relaciona cada imagen incorporada con su archivo original, número de revisión, categoría, descripción visual y hash. No se trasladó en bloque la carpeta de WhatsApp.

## Criterios de selección

Se incluyeron fotografías de gatitos y pequeños detalles que permiten construir un álbum personal: cajas y siestas, patitas, un gato sobre un cuaderno, una piña junto a un michi, las etapas del crochet y pequeños objetos cotidianos. Los textos describen lo visible y añaden frases de cariño, sin inventar hechos biográficos.

Se dejaron fuera documentos, credenciales, información bancaria, conversaciones privadas, capturas de trámites o errores técnicos, anuncios, material de venta, memes, noticias, contenido genérico de redes, fotografías de personas sin contexto y grandes series de Pokémon/GTA sin relación clara con la página. También se descartaron imágenes demasiado ambiguas y varias tomas casi iguales. La foto grupal 1046 queda pendiente, no publicada en el álbum.

Los nombres de archivo de WhatsApp no se utilizaron como fechas de los recuerdos: pueden indicar cuándo se recibió o guardó la imagen, no cuándo se tomó.

## Contexto confirmado durante la revisión

Los nombres **Panchito, Naranjoso, Perico, Shouta, Pancha y Blanquito** y sus dueños se registraron a partir de las respuestas de Darío. Véase [PERSONAS_Y_GATITOS.md](PERSONAS_Y_GATITOS.md). Pancha es de Darío; los otros cinco son de Ashley. Darío aclaró que Pancho y Panchito son el mismo y pidió mostrar Panchito en todas partes.

También confirmó que Perico es el del collar amarillo, que el gato de la piña es Panchito y que Cielito (el osito) y el honguito fueron regalos suyos para Ashley. Esos datos ya aparecen junto a sus fotos.

Los retratos individuales se incorporaron después de que Darío proporcionara su contexto sobre las dos láminas de candidatos. No se identificaron personas comparando caras.

## Cambios en la página

- Nueva sección **Tu pequeño mundo importa**, con seis detalles destacados y una ficha para cada uno de los seis gatos con nombre confirmado.
- Categorías **Gatitos** y **Detalles**, además de Ashley, Juntos, Sky y Minecraft.
- El álbum muestra grupos de 12 y permite cargar más. El visor puede recorrer toda la categoría aunque aún no se hayan mostrado todas sus tarjetas.
- Descripciones alternativas de lo que aparece en cada imagen nueva.
- El editor conserva los datos de mascotas y destacados al editar y exportar, y conserva la descripción y el vínculo al gato mientras la foto no cambie.

## Material de revisión local

`.qa/photo-review/` contiene el índice completo, las láminas y la selección de trabajo. Esa carpeta está excluida de Git y del artefacto de Pages. Las imágenes descartadas y sus hojas de contacto no se empaquetan para la web.

La publicación de GitHub Pages sigue pendiente; se está preparando la versión local solicitada.
