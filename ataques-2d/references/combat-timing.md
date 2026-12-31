# Tiempo y cámara

Mantén un reloj de juego y otro de presentación. El juego decide daño y colisiones. Al arrastrar la vista previa nunca vuelvas a lanzar eventos de juego.

- Fija contactos absolutos. En Doble filo son 420 y 910 ms de 1400 ms. En Espejismo son 420, 680 y 1000 ms de 2000 ms.
- Al contacto, conserva la pose unos 30 ms en un golpe ligero o hasta 54 ms en un remate. Deja que el destello avance. Acorta la pausa si los contactos se solapan y recupera el tiempo antes del siguiente. La función poseTime de la demo limita la pausa según el intervalo disponible.
- Acerca la cámara gradualmente durante la anticipación. Centra el encuadre entre el atacante y el objetivo. Para invocaciones grandes reduce el zoom y comprueba los extremos de alas, colas y proyectiles. Usa una sacudida amortiguada de pocos píxeles solo si mejora la lectura. Restaura la cámara antes de repetir.
- Comprueba cada contacto justo antes, durante y después. En una comparación usa el mismo reloj y los mismos recursos. Al cambiar la velocidad conserva la posición y muestra el tiempo de la animación original.
- Con prefers-reduced-motion desactiva desplazamientos, cámara y partículas. Mantén una señal localizada por impacto.

## Ataques a distancia

La demo [Arsenal astral](../assets/arsenal-astral.html) guarda cada disparo como `[salida, impacto, x, y]`. Los tiempos son milisegundos desde el inicio de la animación. Las coordenadas indican el punto de salida en el SVG. Los valores son ejemplos de ritmo visual.

| Arma | Salidas | Impactos | Gesto |
|---|---|---|---|
| Arco | 790 | 1310 | Tensión progresiva, suelta y vuelo curvo |
| Ballesta | 650 | 960 | Retorno de cuerda y virote con estela helicoidal |
| Pistolas dobles | 340, 595, 850, 1210 | 465, 720, 975, 1335 | Brazos alternos con retroceso independiente |
| Fusil | 375, 565, 755, 1330 | 476, 666, 856, 1460 | Tres pulsos cortos y remate cargado |

Durante el vuelo interpola la trayectoria desde la salida hasta el blanco. Orienta el proyectil según la tangente y comprueba que la estela no lo adelante. El retroceso del tirador empieza al salir el proyectil y la reacción del blanco al llegar. Comprueba en cámara lenta que las pausas de impacto no desplacen las salidas siguientes.
