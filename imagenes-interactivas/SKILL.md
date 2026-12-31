---
name: imagenes-interactivas
description: Crea imágenes y escenas interactivas para web, juegos y WebView con zonas que responden al clic, toque y pulsación prolongada. Úsala al animar objetos de una ilustración, diferenciar gestos o reparar activaciones dobles y controles atascados.
---

# Imágenes interactivas

Identifica la imagen, su encuadre real y los objetos que deben reaccionar. Conserva el arte existente. Si falta, crea la ilustración por capas, por ejemplo con SVG. Separa el fondo, el objeto animado, la superficie de entrada estable y los efectos decorativos. Para una imagen plana, proyecta las zonas desde las coordenadas del dibujo, descontando márgenes o recortes de object-fit. Comprueba el centro y los bordes al redimensionar.

Define para cada objeto una respuesta breve, otra sostenida y el estado al soltar. Da respuesta visual inmediata al contacto y una señal distinta al cruzar el umbral. Mantén las acciones que alteran progreso fuera de animaciones repetidas. Respeta las preferencias de movimiento reducido con color o un cambio estático.

Copia assets/press.js al código del proyecto y adapta sus importaciones. Crea un grupo por escena con createPressGroup(). Usa group.bind(button, { tap, hold, release, enabled }) sobre botones nativos de tipo button. El atributo data-press vale down o hold mientras dura el contacto. release termina el efecto sostenido incluso al cancelar. Llama a group.cancel() al cambiar personaje, escena o bloqueo y a group.destroy() al desmontar. En un render repetido reutiliza los botones y el grupo. El módulo ya procesa el clic accesible y el teclado. Retira manejadores de clic anteriores del mismo gesto.

Usa objetivos de al menos 44 × 44 píxeles CSS donde quepan, nombres accesibles, foco visible, touch-action: manipulation y user-select: none solo en los controles. Evita llamadas del sistema al mantener con -webkit-touch-callout: none. Las partículas no interceptan eventos. Anima hijos del botón, conserva la superficie quieta y limita el número de efectos simultáneos.

Verifica con ratón, pantalla táctil y teclado. Cuenta acciones tras tocar, mantener y soltar, arrastrar fuera, cancelar, perder foco, cambiar de escena, añadir un segundo dedo y repetir toques rápidos. Cada toque válido produce una sola acción. Una pulsación larga nunca activa el toque breve. Tras cancelar no debe quedar ningún temporizador ni efecto sostenido. Comprueba que se puede volver a usar el objeto y que los controles vecinos siguen accesibles. Indica qué dispositivos y casos probaste.

Para verificar el controlador de referencia ejecuta node scripts/test-press.mjs desde la carpeta de la skill con playwright-core, Chromium y WebKit disponibles. PLAYWRIGHT_CORE permite indicar la ruta absoluta al módulo instalado. El ensayo usa una página local en memoria. Compleméntalo con pruebas de la escena integrada.
