# Movimiento y silueta

1. Localiza los puntos de apoyo, el pivote del arma y el blanco en coordenadas de la escena. Separa el desplazamiento del personaje del giro de cada articulación.
2. Diseña primero las poses sin efectos. Mantén legible la dirección del ataque a tamaño de móvil. Durante la preparación desplaza el peso en dirección contraria. Un salto despega después de flexionar las piernas y mantiene la sombra en el suelo.
3. En una trayectoria de vuelo, normaliza el intervalo entre salida e impacto como u de 0 a 1. Suma −4hu(1−u) a la altura para levantar el arco h sin cambiar los extremos. Vincula estela y reflejo a esa curva. Para un rayo recto omite la elevación.
4. Si el desplazamiento entre dos poses deja un hueco, dibuja un barrido estrecho en la dirección del movimiento durante uno o dos fotogramas de máxima velocidad. Evita deformar el cuerpo completo.
5. Durante un desplazamiento rápido, captura dos o tres poses anteriores con sus giros reales. Tiñe con el color dominante, desvanece según la antigüedad y elimina sombras duplicadas. Omite las réplicas en lanzamientos estáticos.
6. Recupera el apoyo y deja extinguirse tela, polvo y luz en momentos distintos. Revisa el final con el bucle activado.
