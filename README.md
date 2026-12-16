# Cantabingo · Bingo musical para clase

Bingo musical que funciona en el navegador. Sortea canciones sin repetir y enciende en un tablero las que ya han sonado. También comprueba los cartones. No hay que instalar nada ni crear cuentas.

## Cómo se juega

1. Abre la página en el ordenador de clase (mejor con Chrome o Edge) y conéctalo al proyector o a la pizarra digital.
2. Pulsa **Añadir canciones** y elige los audios, o **Añadir una carpeta** para añadirlos todos a la vez. Los archivos que empiezan por su número (`05 - Uptown Funk.mp3`) se colocan solos; para los demás, la página pregunta qué canción es.
3. Pulsa **Empezar bingo**. En cada turno suena una canción al azar y su número se enciende en el tablero.
4. Cuando alguien cante «¡bingo!», pulsa **¡Bingo! Comprobar cartón** y escribe los números del cartón o márcalos en la lista. La página dice si hay línea, si hay bingo o cuántas canciones faltan. Si el cartón lleva un código (como `N4K7Q-12`), basta con escribirlo.

**Modo TV** pone el disco y el tablero a pantalla completa. Atajos de teclado: Espacio sortea la siguiente, P pausa, B abre «Comprobar cartón» y F entra o sale del modo TV. **Guardar registro** descarga la lista de canciones que han sonado, con su turno y su hora. **Nueva partida** archiva la partida y vuelve a empezar.

## Ediciones

- **Clásica:** las 50 canciones de la lista.
- **Navidad** (`?edicion=navidad`) y **Reyes** (`?edicion=reyes`): traen melodías tradicionales de dominio público que suenan sin añadir audios (8 en Navidad y 5 en Reyes), así que se puede jugar nada más abrir la página. Si se añade el audio de una de ellas, suena ese. Se pueden desactivar en la biblioteca.

Se cambia de edición con el selector de la barra de abajo. Cada edición guarda sus canciones y su partida por separado.

## Privacidad

- Los audios y las partidas se guardan solo en el navegador de ese ordenador. No se suben a internet.
- No hay cuentas, publicidad ni seguimiento, y no se pide ningún dato del alumnado.
- La página solo carga sus propios archivos: no usa servicios de terceros.
- En otro ordenador o en otro navegador hay que volver a añadir las canciones, y también si se borran los datos del navegador. Safari puede borrarlos si pasan varias semanas sin abrir la página.

Cantabingo no incluye los audios de la lista clásica: cada centro añade los suyos.

## Publicar y probar

- **GitHub Pages:** en el repositorio, **Settings → Pages → Build and deployment → Source: Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)` y pulsa **Save**.
- **En tu ordenador:** abre una terminal en esta carpeta, ejecuta `python3 -m http.server 8000` y abre `http://127.0.0.1:8000/`. Con doble clic en `index.html` no funciona, porque el navegador bloquea la lectura de las listas.

## Archivos

- `index.html`: la página.
- `web/navegador.js`: el bingo (sorteo, biblioteca, partida y comprobación de cartones).
- `web/ediciones.js`: las ediciones y dónde guarda cada una sus datos.
- `web/melodias.js` y `web/sintetizador.js`: las melodías incluidas y el sintetizador que las convierte en audio en el propio navegador.
- `web/espectaculo.js`, `web/style.css` y `web/navegador.css`: animaciones y aspecto.
- `web/cartones-core.js`: lee los códigos de los cartones.
- `catalog.json` y `catalogos/`: las listas de canciones.
