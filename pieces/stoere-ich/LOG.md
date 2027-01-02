# stoere-ich — LOG

- 2-1-2027: referencia del usuario (@blockystoryen, gigante educado, «never say yes»). Ver `analisis.md`.
- [x] Análisis [x] Guion v3 [x] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (`cabo`, `vorsatz`)
1. Mundo nuevo entero (`langenflur.js`): la ciudad ES un pasillo (una sola calle recta, mar en −z, montañas y puerta de clase gigante en +z). El giro final ya está en la arquitectura desde el segundo 18.
2. Gigantes de porcelana esmaltada (`rollen.js`): flores de Delft, calcetines de aros, botones y grietas de oro, mochila alemana. Seis distintos + profesora. Mismo esqueleto que los personajes: actúan, hablan, se sientan, se llevan a alguien en el puño (`inFaust`).
3. Un cerezo que cuenta la historia: pelado, de papel, en flor (crece de 0 a 1), arrasado por el viento, y la primera flor que se abre pétalo a pétalo.
4. Luz ligada a la trama: gris bajo su sombra, rojo en el «Ja!», sol cuando se va, oro al final.
5. El último fotograma repite el encuadre del primero (pie en el aire): bucle.
6. La voz de los gigantes lleva cuerpo grave y eco (`riesenstimme.py`).

## Decisiones
- Música: Temporex – Numbers (historia tierna; la pidió en `schneekugel`). Alternativa: SETHRON.
- 60 fps.
- La transición de un `shot` en esta pieza es la de ENTRADA (línea cambiada en `main.js`).
- `BAUM`, `ZI_.hi` y otros objetos que un plano deforma se devuelven en `NULLF`.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- El guion sale de `gen.py` (alemán, español y ElevenLabs a la vez; mide sorpresas). No editar los .txt a mano.
- El usuario mandó esta referencia en vez de aprobar `schritte`, que queda pendiente.
- 2-1-2027: «en vez de decir sí, no» → la palabra prohibida es «Nein». Guion v2 y carpeta renombrada (antes `darf-ich`; la v1 con «Ja» está en el historial). Para que «no» dé permiso, el gigante pregunta «Störe ich?».
- 2-1-2027, correcciones del usuario a la v2: la tarjeta de cliente «no causa sentimiento»; un giro inesperado o impactante cada 30 s; quitar lo que no aporta. → v3: arranque con «Kommt Papa wieder?», de 718 a unas 555 palabras. Fuera: aspiradoras, hámsters, 1986, parpadeo, regla explicada dos veces, cura. Nuevo: la lágrima riega el cerezo; «Gehst du auch wieder weg?».

## Cierre (2-1-2027)
- 7740 fotogramas a 60 fps, 129 s, 247 MB, mezcla −13,4 LUFS. 7 sesiones de render + esta.
- Después de la revisión a tamaño final se rehicieron 38–40, 44, 72–74, 109, 117 y 129 (personajes cortados) con `nachdreh.sh`.
- Entregado: MP4, 2 portadas, descripción y comentario. Falta la opinión del usuario (portadas, música Numbers).
