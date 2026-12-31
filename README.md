# Skills para Codex

Una skill reúne instrucciones para repetir una tarea con criterios claros. Cada skill tendrá su propia carpeta con un archivo `SKILL.md` y, si hacen falta, scripts, referencias o plantillas.

## [Imágenes interactivas](imagenes-interactivas/SKILL.md)

Usa `$imagenes-interactivas` para crear escenas que respondan al clic, al toque y a la pulsación larga. Incluye un [controlador de gestos](imagenes-interactivas/assets/press.js) y [pruebas para WebKit y Chromium](imagenes-interactivas/scripts/test-press.mjs).

## [Ataques 2D](ataques-2d/SKILL.md)

[Descarga Torneo lunar con 12 armas](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/torneo-lunar.html) y abre el HTML sin conexión. Activa **Agarre**, selecciona **Carga** o **Impacto** y alterna **Antes** y **Después** para comparar la misma pose. Consulta la [guía de agarres](ataques-2d/references/agarres.md).

[Descarga el comparador de 17 ataques](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/comparador.html) y abre el HTML sin conexión. **Antes** muestra la animación base y **Después** añade pausas de impacto, cámara, trayectorias curvas, iluminación y partículas. Elige un ataque en el menú, arrastra la barra o pulsa un golpe. Desactiva **Comparar** para ampliar la versión nueva. **Cámara** permite aislar el zoom y la sacudida. El reloj indica los milisegundos de la animación original.

Las cinco demos base se conservan para comparar. Para reconstruir el visor tras editar sus fuentes, ejecuta `python3 ataques-2d/scripts/build.py` desde la raíz del repositorio.

Genera animaciones originales para juegos web y WebView con CSS, SVG y una vista previa interactiva. [Descarga la demo](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/demo.html) y abre el archivo HTML en tu navegador. Selecciona Corte lunar, Cometa, Centella o Glaciar y pulsa el control de velocidad para observar el contacto a cámara lenta.

La segunda demo, [Artes celestes](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/artes-celestes.html), incluye Flor fugaz (`petals`), Juicio solar (`gold`), Dragón de jade (`jade`) y Singularidad (`void`). Pulsa «Ver todos» para reproducir los cuatro ataques en secuencia.

[Doble filo](ataques-2d/assets/doble-filo.html) combina dos golpes a los 420 y 910 ms de una animación de 1400 ms.

[Ritos del Eclipse](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/ritos-del-eclipse.html) incluye Fénix (`bird`), Cadenas (`bind`), Leviatán (`tide`) y Espejismo (`mirror`). En Espejismo, pulsa **Corte 1**, **Corte 2** y **Remate** para revisar los contactos a los 420, 680 y 1000 ms a velocidad normal.

[Arsenal astral](https://raw.githubusercontent.com/JaviMBC/skills/main/ataques-2d/assets/arsenal-astral.html) incluye arco, ballesta, pistolas dobles y fusil. En el comparador, **Antes** muestra estos cuatro disparos sin la capa adicional de efectos y **Después** reproduce la versión completa. Pulsa **Vuelo** para aislar la trayectoria o selecciona cada tiro de la ráfaga.

En Duelo lunar y Artes celestes, selecciona un ataque y pulsa **Impacto**. Alterna **Antes** y **Después** o arrastra el control de tiempo para comparar cualquier instante. **Ver todos** recorre la colección y **Bucle** repite el ataque seleccionado.

Para instalar la skill, copia la carpeta completa `ataques-2d` en `~/.codex/skills/` y abre una sesión nueva. Prueba esta petición.

> Usa $ataques-2d para animar un arquero con disparo rápido, flecha explosiva y lluvia de flechas. Muéstrame los tres ataques y sus tiempos de impacto.

En la primera demo, cada botón llama a `play(id)` con `cut`, `fire`, `bolt` o `ice`. El contacto ocurre al 50 % de la duración indicada en `times`. El control de velocidad duplica la duración visual. La demo integra el efecto pulse de Animate.css 4.1.1 con su licencia MIT.

## Cómo proponer una skill

Empieza por una petición que harías de verdad y describe qué resultado aceptarías. Puedes copiar esta ficha y rellenar solo lo que tengas claro.

```text
Petición de ejemplo:
Cuándo debe activarse y cuándo no:
Archivos o datos que recibirá:
Reglas obligatorias y preferencias:
Qué hacer si falta información:
Resultado esperado y cómo comprobarlo:
```

## Ejemplo de una petición precisa

> Cuando pida revisar la arquitectura MVC de un proyecto, inspecciona el código sin modificar archivos. Respeta las convenciones del framework. Si encuentras una consulta a la base de datos en una vista, indica el archivo, la línea y dónde moverías la consulta. Si no encuentras problemas, enumera las carpetas revisadas. Si solo te pido explicar qué es MVC, responde sin revisar el proyecto.

Este ejemplo distingue una revisión de una consulta teórica y especifica qué entregar incluso cuando no hay hallazgos.

## Cómo comprobar que funciona

Prueba una petición habitual, otra con datos incompletos y una parecida que quede fuera del alcance. Comprueba en cada caso si la skill se activa cuando corresponde, respeta los límites y entrega un resultado verificable.
