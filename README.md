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

## Gimcana de Nadal

Actividades para que el alumnado las haga con el móvil, en catalán, con el contenido que ha preparado la escuela. Se entra desde **Gimcana de Nadal**, en la barra de abajo del bingo, o escaneando su código QR.

- `gimcana/`: la portada, con la lista de pruebas. Marca las que ya se han superado en ese móvil.
- `gimcana/prova-1/`: **Prova 1 · Tarareja i endevina**, 12 villancicos en catalán, castellano e inglés. Quien tararea pulsa **Veure la cançó**, ve el título sin que lo vea su equipo y lo tararea; luego marca **Encertada** o **Passem**. Al final sale cuántas han acertado y la lista de canciones.
- `gimcana/prova-2/`: **Prova 2 · Qui soc?**, 8 adivinanzas de personajes de Navidad. Acepta la respuesta sin acentos, sin mayúsculas y con o sin artículo («el Tió», «tio de nadal»), y también algunas variantes («Papa Noel», «reno»). Cada adivinanza tiene una pista. Al acertar las 8 sale «Prova superada!» para enseñárselo al docente.
- `gimcana/prova-3/`: **Prova 3 · On són?**, un dibujo lleno de objetos de Navidad con 8 personajes escondidos (Pare Noel, Mare Noel, el reno, el muñeco de nieve, el duende, el hombre de jengibre, el Tió y el cascanueces). Arriba salen los 8 que hay que buscar; al tocar uno en el dibujo se rodea en rojo y su ficha se pone en verde. Con **Ampliar** y **Reduir** se acerca el dibujo, y se mueve con el dedo. Los objetos se reparten siempre igual, así que todos los móviles ven el mismo dibujo.
- `gimcana/prova-4/`: **Prova 4 · Dites de Nadal**, 8 dichos populares catalanes de Navidad y de invierno para completar. Sale cómo empieza cada dicho («Per Nadal, …») y se elige el final entre tres. Al fallar, esa opción se tacha y se puede volver a probar; al acertar sale el dicho entero y **Què vol dir?**, lo que significa explicado para el alumnado. Al acabar, un último reto oral: elegir el dicho preferido y explicárselo al docente con sus palabras. Los dichos son del refranero popular: «Per Nadal, cada ovella al seu corral», «Per Santa Llúcia, un pas de puça», «Per Nadal, qui res no estrena res no val», «Durar de Nadal a Sant Esteve», «Per Sant Tomàs, el fred al nas», «Pel desembre es gelen les canyes i es torren les castanyes», «Molta pluja per Nadal, alegria per a tot l'any» y «Per Nadal i per Cap d'Any, cadascú amb el seu company» (recogidos, entre otros, en la [Paremiologia catalana comparada digital](https://pccd.dites.cat/), en [ParemioRom](https://stel2.ub.edu/paremio-rom/) de la Universitat de Barcelona y en [Vilaweb](https://www.vilaweb.cat/noticies/quinze-refranys-creixer-dia/)).
- `gimcana/qr/`: la hoja de códigos QR para imprimir y colgar en la escuela. Abre esa página y pulsa **Imprimir els codis**: sale un código por hoja.

Lo que lleva hecho cada alumno se guarda solo en su móvil (claves `cantabingo-gimcana-prova-1` a `cantabingo-gimcana-prova-4`), así que no se pierde si cierra la página. **Tornar a començar** lo borra.

**Añadir una prueba:** para una de adivinanzas, copia la carpeta `gimcana/prova-2/` con otro número, cambia el número en su `index.html` y escribe las adivinanzas en su `dades.js` (texto, pista, respuesta y respuestas aceptadas, en minúsculas y sin acentos ni artículo). Para una de canciones, copia `gimcana/prova-1/` y cambia la lista de su `dades.js`. Para una de buscar personajes, copia `gimcana/prova-3/` y cambia en su `dades.js` dónde está cada personaje (`x`, `y` y el giro) y los objetos que lo tapan un poco. Para una de dichos, copia `gimcana/prova-4/` y escribe en su `dades.js` cómo empieza cada dicho, el final bueno, dos finales que no son y qué quiere decir. Después añade su tarjeta en `gimcana/index.html` y su QR en `gimcana/qr/`. El QR se genera, por ejemplo, con `segno` de Python: `segno.make(url, error='m').save('gimcana/img/qr-prova-N.svg', border=4, omitsize=True)`.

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
- `gimcana/`: la gimcana de Navidad. `gimcana.css` es su aspecto, `cancons.js` lleva la prueba de tararear, `endevinalles.js` corrige las adivinanzas, `on-son.js` dibuja y corrige la prueba de buscar personajes, `festa.js` es el confeti del final y `comu.js` sirve a la portada y a la hoja de QR.
