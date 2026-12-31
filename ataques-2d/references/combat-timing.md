# Tiempo y cámara

Mantén un reloj de juego y otro de presentación. El juego decide daño y colisiones. Al arrastrar la vista previa nunca vuelvas a lanzar eventos de juego.

- Fija contactos absolutos. En Doble filo son 420 y 910 ms de 1400 ms. En Espejismo son 420, 680 y 1000 ms de 2000 ms.
- Al contacto, conserva la pose unos 30 ms en un golpe ligero o hasta 54 ms en un remate. Deja que el destello avance. Acorta la pausa si los contactos se solapan y recupera el tiempo antes del siguiente. La función poseTime de la demo limita la pausa según el intervalo disponible.
- Acerca la cámara gradualmente durante la anticipación. Centra el encuadre entre el atacante y el objetivo. Para invocaciones grandes reduce el zoom y comprueba los extremos de alas, colas y proyectiles. Usa una sacudida amortiguada de pocos píxeles solo si mejora la lectura. Restaura la cámara antes de repetir.
- Comprueba cada contacto justo antes, durante y después. En una comparación usa el mismo reloj y los mismos recursos. Al cambiar la velocidad conserva la posición y muestra el tiempo de la animación original.
- Con prefers-reduced-motion desactiva desplazamientos, cámara y partículas. Mantén una señal localizada por impacto.
