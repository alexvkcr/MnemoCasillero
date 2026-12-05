# Cambios del casillero mediante GitHub Issues

Sistema inspirado en MnemoFlux. La imagen es opcional; la web muestra la descripción si no existe.

1. Crear una issue en https://github.com/alexvkcr/MnemoCasillero/issues/new cuyo título empiece por catalog:.
2. Pegar un bloque JSON como el siguiente. Adjuntar una imagen real fuera del bloque JSON y cambiar su texto alternativo a main-28.
3. Publicar. Las issues del propietario se procesan automáticamente; las de terceros necesitan la etiqueta catalog:approved aplicada por el propietario. Crear esa etiqueta una vez en Issues → Labels.

```json
{"schema":1,"changes":[{"id":"main-28","operation":"patch","image":"set"}]}
```

El adjunto generado por GitHub debe tener formato Markdown ![main-28](URL_REAL_DEL_ADJUNTO). No inventar URLs. Se permite un adjunto PNG, JPEG o WebP estático por casilla, hasta 10 MB. Se optimiza a WebP de hasta 1600 px y se almacena en site/images/main-28.webp. El catálogo y la imagen se publican en un único commit y se inicia un despliegue. Si una issue se modifica tras aprobarla, retirar y volver a aplicar la etiqueta.

## Agentes autorizados

Para una issue creada por el propietario, se puede usar un blob binario de Git del mismo repositorio en lugar de adjuntar la imagen nativamente. Crear el blob y pasar su SHA de 40 caracteres mediante imageBlobSha en el cambio. Nunca combinar ambas fuentes. La API del agente debe poder crear el blob y la issue como propietario; la aprobación de terceros no habilita blobs.

## Retirar una imagen

```json
{"schema":1,"changes":[{"id":"main-28","operation":"patch","image":"remove"}]}
```

## Modificar una asociación (texto)

```json
{"schema":1,"changes":[{"id":"main-22","operation":"patch","description":"Nueva descripción"}]}
```

Campos opcionales: `word` y `description` (cadenas no vacías), `image` (`set` o `remove`) y `imageBlobSha` (solo con `image: set`, para el propietario). Se puede modificar únicamente el texto, únicamente la imagen o ambos en un mismo cambio. Omitir los campos que no se quieran cambiar; no adjuntar imagen para un cambio exclusivamente textual. Los IDs, números y grupos son inmutables. Una actualización de texto idéntica no crea un commit ni despliega de nuevo. Se mantienen los requisitos de autorización existentes.

Hasta 20 cambios por issue, IDs distintos. No incluir datos privados ni imágenes sin derechos de uso. El método directo mediante commit también es válido si se actualiza el catálogo y el WebP juntos.
