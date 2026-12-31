# Efectos y recursos reutilizables

- Define un color dominante, otro de acento y una zona oscura que conserve la silueta. Reserva el blanco para el núcleo. Usa luz en el arma, el objetivo y el suelo, con caída radial y duración corta.
- Usa CSS y SVG para articulaciones y trayectorias. La hoja original [impact.svg](../assets/sprites/impact.svg) contiene ocho celdas horizontales de 200 × 200. Recorta una celda y desplaza la tira en ocho pasos. En un ciclo de 248 ms cada imagen dura 31 ms. Ocúltala al terminar.
- Para un fotograma de impacto local superpón una forma clara recortada sobre el contacto. Evita alternar pantallas blancas y negras. Reduce el efecto si enmascara la dirección del golpe.
- [Generador](../scripts/particle-generator.js) devuelve fotogramas reproducibles para Web Animations. Pasa material, semilla, cantidad y uno de los [perfiles](../assets/particles/profiles.json). La gravedad positiva curva esquirlas hacia abajo y la negativa eleva brasas. Los valores se expresan en unidades del viewBox durante una vida normalizada.
- Reutiliza nodos en el juego. En una demo desecha el escenario anterior al reiniciar. Reduce primero las partículas secundarias y los filtros si el dispositivo pierde fluidez. Evita medir geometría en cada fotograma.
- [combat.js](../assets/effects/combat.js) coordina capas y pausas. Regenera el comparador desde la carpeta de la skill con `python3 scripts/build.py` tras cambiar las cuatro demos base, el visor o los efectos. El script también genera la hoja de sprites. No edites a mano los archivos generados.
