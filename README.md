# MnemoCasillero

Entrenador personal de visualización del casillero mental Campayo. 111 casillas de la versión consolidada del 27 de noviembre de 2026. Practica 0–9, 00–100 o todos, con solo el número visible inicialmente, orden aleatorio sin repeticiones por ronda, revelado opcional de palabra, descripción e imagen y avance libre. No hay estadísticas ni almacenamiento de progreso.

[Web](https://alexvkcr.github.io/MnemoCasillero/) · [Proponer cambios de asociaciones](docs/ISSUES.md)

## Desarrollo

HTML, CSS y JavaScript nativos, sin compilación. Ejecutar npm start (requiere Python 3) y abrir http://localhost:8000. Para pruebas: npm install y npm test. La carpeta site contiene todos los archivos publicados.

## Publicación

En Settings → Pages → Build and deployment → Source, elegir GitHub Actions. Ejecutar Deploy MnemoCasillero desde Actions si el primer despliegue ocurrió antes de habilitar Pages. Las imágenes son opcionales. La palabra, la descripción y la imagen se muestran al revelar; cada nueva casilla empieza oculta. La casilla 71 conserva la reconstrucción provisional «Fotografía enmarcada».

La numeración 0–9 no contiene el 10: este pertenece al grupo 00–100. Los IDs son single-0 ... single-9 y main-00 ... main-100; no confundir 0 y 00. No modificar IDs para cambiar imágenes.

## Repasar casillero

La sección Repasar casillero muestra las 111 entradas por orden numérico y separadas por grupo. Cada ficha cerrada contiene solo palabra y miniatura (si existe); al abrirla se muestra número, descripción e imagen ampliada. Cambiar entre práctica y repaso conserva la ronda activa. Las imágenes usan fondo negro puro, excepto cuando el contexto sea parte de la visualización; los objetos oscuros necesitan contraste en su contorno.
