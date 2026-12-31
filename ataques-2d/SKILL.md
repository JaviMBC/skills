---
name: ataques-2d
description: Genera o ajusta animaciones de combate para personajes 2D con CSS @keyframes y SVG en juegos web, móviles y WebView. Úsala para crear ataques, proyectiles, habilidades, reacciones al impacto o combos con vista previa interactiva.
---

# Ataques 2D

Identifica al atacante, su arma o poder, el blanco y el entorno de ejecución. Aprovecha los sprites y puntos de anclaje del proyecto. Si faltan recursos, crea siluetas originales articuladas en SVG. Toma de los RPG de combate automático el ritmo, el contraste y la claridad de la acción. Conserva una identidad visual propia.

## Diseñar el movimiento

- Si se pide variedad sin especificar ataques, combina cuerpo a cuerpo, proyectil y área. Diferencia alcance, trayectoria, silueta y ritmo. Para un combo, marca cada contacto por separado.
- Define duración y tiempo de impacto en milisegundos. Para un golpe rápido prueba 20–30 % de anticipación, aceleración hasta el contacto, una pausa de 35–65 ms y recuperación. Alarga la carga de habilidades pesadas. Ajusta tras ver la reproducción lenta.
- Planta los pies durante la carga. Gira torso, hombro y arma en torno a articulaciones coherentes. Retrasa la tela y el pelo. Alinea la punta, el proyectil o la zona activa con el blanco antes de iniciar su reacción. Reserva el máximo contraste para ese instante.
- Comunica el contacto con una silueta clara, una estela breve y retroceso proporcional. Evita destellos de pantalla completa. Separa el evento de daño de los efectos visuales y respeta el reloj del juego.

## Efectos visuales y partículas

Por defecto, diseña ataques espectaculares con varias capas de efectos y partículas. Ajusta la intensidad al encargo y conserva la lectura del personaje y del objetivo.

- Durante la anticipación, concentra energía en el arma o en un sello animado. Oscurece suavemente el fondo para separar la acción. En el recorrido, sigue la trayectoria real con estelas afiladas, ecos o arcos secundarios.
- En el contacto, combina núcleo luminoso, onda expansiva, luz sobre el terreno y una ráfaga direccional de partículas. Después deja una cola breve que se apague antes del reposo. Escalona nacimientos, velocidades, tamaños y rotación. Para combos reserva el efecto más intenso para el remate.
- Da a cada poder una física y una silueta propias. Usa trazos tangenciales para filos, brasas ascendentes para fuego, ramificaciones y chispas quebradas para electricidad, y fragmentos facetados con gravedad para hielo. Evita repetir una explosión cambiando solo el color.
- Reutiliza emisores con un límite de partículas simultáneas. Como punto de partida prueba 48 en escritorio y 24 en pantallas pequeñas. Reduce primero las capas secundarias si hay caídas de fluidez. Mantén sincronizados los efectos al variar la velocidad. En movimiento reducido conserva una señal estática local y omite las ráfagas.
- Inspecciona la carga, el impacto y la dispersión en cámara lenta. Comprueba que las partículas no aparecen antes del contacto, no tapan la acción y desaparecen al reiniciar.

## Implementar e integrar

Usa [la demo ejecutable](assets/demo.html) como referencia para las capas SVG, los tiempos y los controles. Consulta [Artes celestes](assets/artes-celestes.html) para ataques aéreos, invocaciones, proyectiles curvos, vórtices y reproducción en secuencia. Adapta el arte y las trayectorias al encargo. Encapsula selectores y nombres de keyframes al integrar. Usa un contenedor para el desplazamiento y otro para el giro. Para reflejar el ataque, invierte el grupo exterior sin invertir textos.

Prioriza transform y opacity. Limita filtros a regiones pequeñas y evita recalcular el diseño en cada fotograma. Reutiliza bibliotecas CSS mantenidas y compatibles con el proyecto para efectos auxiliares. Fija su versión, conserva la licencia y empaqueta solo lo necesario. La demo integra pulse de Animate.css 4.1.1.

Permite reiniciar sin acumular efectos ni eventos. Limpia al cancelar o desmontar. Usa coordenadas relativas o viewBox, botones táctiles accesibles y controles de teclado. Con prefers-reduced-motion sustituye desplazamientos rápidos y sacudidas por señales locales suaves. En aplicaciones nativas sin motor web, indica la necesidad de WebView o de adaptar la implementación.

## Verificar y entregar

Entrega el código integrable y muestra siempre una vista previa ejecutable de los ataques generados. Incluye selección, repetición y cámara lenta cuando proceda. La vista previa debe reproducir el mismo código y funcionar sin depender de un CDN.

Comprueba reposo, carga, contacto y retorno. Prueba pulsaciones consecutivas, movimiento reducido, escritorio y pantalla estrecha. Verifica que los efectos permanecen alineados y que no hay desbordamiento ni errores de consola. Indica qué navegadores o dispositivos probaste y distingue emulación de dispositivo real. Resume cómo activar cada ataque y sincronizar el impacto.
