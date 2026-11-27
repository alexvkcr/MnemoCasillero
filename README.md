# MnemoCasillero

Entrenador personal de visualización del casillero mental Campayo. 111 casillas de la versión consolidada del 27 de noviembre de 2026. Practica 0–9, 00–100 o todos, con número y palabra siempre visibles, orden aleatorio sin repeticiones por ronda, revelado opcional y avance libre. No hay estadísticas ni almacenamiento de progreso.

[Web](https://alexvkcr.github.io/MnemoCasillero/) · [Proponer imágenes](docs/ISSUES.md)

## Desarrollo

HTML, CSS y JavaScript nativos, sin compilación. Ejecutar npm start (requiere Python 3) y abrir http://localhost:8000. Para pruebas: npm install y npm test. La carpeta site contiene todos los archivos publicados.

## Publicación

En Settings → Pages → Build and deployment → Source, elegir GitHub Actions. Ejecutar Deploy MnemoCasillero desde Actions si el primer despliegue ocurrió antes de habilitar Pages. Las imágenes son opcionales. No hay imágenes iniciales; la descripción aparece al revelar. La casilla 71 conserva la reconstrucción provisional «Fotografía enmarcada».

La numeración 0–9 no contiene el 10: este pertenece al grupo 00–100. Los IDs son single-0 ... single-9 y main-00 ... main-100; no confundir 0 y 00. No modificar IDs para cambiar imágenes.
