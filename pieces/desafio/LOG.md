# desafio — LOG (PT-BR, «Nesta cidade»)
- [x] Análisis [x] Guion v2 [x] Aprobación y voz (179 s → 154,6 s; DUR 154,733) [x] Mundo y reparto [x] Planos (131) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [ ] Entrega
- Petición del usuario: MISMO reto e historia que la referencia; escenas más tensas, algo inesperado cada 15–20 s, giro final.
- **Continuidad obligatoria (el escondido es Davi):** nunca se le ve en la calle de día ni con nadie que no sea mamá; los carteles los mira desde su ventana (persiana); cocina con cortinas cerradas; sale por detrás y agachado. Máscara blanca de diseño propio (no la de la referencia).
- El hermano: misma edad y altura, ropa y pelo distintos; solo sale al final.

## Mejoras respecto a `enzo` (antes de empezar)
1. Mundo propio, nada reutilizado a la vista: pueblo de sierra con jardines y placas de secretos, ayuntamiento con reloj que marca la hora real de la historia, salón verde petróleo con archivo de latón, cuarto azul con persiana, cocina sin ventanas abiertas.
2. Pistas para la segunda visión: Davi pálido, marcas de altura en la pared, dibujos de la calle «vista de la ventana», persianas siempre cerradas, mamá siempre tapando la puerta.
3. Corte de casa de muñecas: el mismo encuadre de la pared dos veces — primero al otro lado hay negro, en la revelación se enciende el cuarto del hermano.
4. Luz con tensión: lámpara verde/roja que tiñe el salón entero; noches con una sola fuente de luz.
5. Algo inesperado cada 15–20 s: ala delta que se estrella, golpe detrás de la cabeza, huellas, viejo de 1980, luz roja, «el desafío eras tú», dos bebés, plato con su nombre, el gemelo.
6. Reparto nuevo de 10 personajes + vecinos; el hermano es gemelo exacto pero moreno de sol.


## Render
- **60 fps** (pedido del usuario, `fps` en `pieza.json`): T = 9284 fotogramas, 7 sesiones hijas (`claude/desafio-render-1…7`): 0 1327 2654 3981 5308 6635 7962 9284. Recoger: `./recoger.sh`; control `kontrolle.py`, `fallos.py`, `saltos.py`; final `./finish.sh`.
- `cruza.mjs`: detecta manos que cruzan el cuerpo (en `greif`, ‘L’ es la mano del lado −x local).
- Render completo (28-12, 21:30): 9284 fotogramas; plano 104 (7527–7620) rehecho con más luz. Montaje: `renders/desafio.mp4`.
- Portada 1 (28-12): más espacio arriba y abajo, a petición del usuario.
