---
name: ataques-2d
description: Crea o refina ataques y combos de personajes 2D con CSS @keyframes, SVG y hojas de sprites para web y WebView móvil. Incluye una vista previa interactiva.
---

- Respeta los personajes y la paleta del proyecto. Si faltan recursos, crea arte original. Distingue los ataques por silueta, alcance, trayectoria y ritmo.
- Si hay armas, consulta [agarres por técnica](references/agarres.md). Define qué mano guía, cuál sostiene y cuándo desliza o suelta. Comprueba dedos, muñecas y codos sin efectos antes de añadir la estela.
- Fija apoyos y pivotes. Anticipa con el torso, acelera el arma y retrasa pelo y tela. Usa [principios de animación](references/animation-principles.md) para curvas, deformación de velocidad y siluetas residuales.
- Para disparos, separa carga, salida, vuelo e impacto. Ancla el proyectil al arma y anima su retroceso por separado. Consulta [Arsenal astral](assets/arsenal-astral.html) y los [tiempos de disparo](references/combat-timing.md).
- Define cada contacto en milisegundos. Sincroniza destello, pausa visual y retroceso sin alterar el daño del juego. Reserva el mayor contraste para el remate. Consulta [tiempo y cámara](references/combat-timing.md).
- Ancla la estela al emisor. Ilumina superficies próximas y adapta gravedad y dispersión al material. Para hojas de sprites o partículas usa [efectos visuales](references/visual-effects.md). Evita destellos globales. Con movimiento reducido ofrece señales locales suaves sin sacudidas.
- Entrega código y vista previa sin conexión con repetición, cámara lenta y controles táctiles. En colecciones añade secuencia, bucle y salto a cada contacto. Al refinar, muestra el antes y el después sincronizados y resume los cambios.
- Prueba carga, golpes, recuperación y reinicio en escritorio y móvil. Distingue emulación de dispositivo real. Consulta el [comparador](assets/comparador.html) o las [referencias por técnica](references/animation-references.md) según el encargo.
