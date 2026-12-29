# zwillinge — LOG

- [x] Análisis [x] Guion v2 [x] Aprobación y voz [x] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. Contacto físico exacto entre gemelos en pantalla partida: el golpe de arriba y la reacción de abajo salen en el mismo fotograma (cactus/plató, pepinillo/teatro).
2. Montaña rusa recorrible de verdad: el tren sigue la curva con inclinación y la cámara va dentro del coche.
3. Humo volumétrico propio (`rauch`, 130 volutas con luz naranja) en vez de polvo suelto; nunca hay llamas.
4. Toro articulado (cuello, patas de dos tramos, cola) con corcovo por fases; la jinete va pegada a su lomo.
5. Señal con código de color: el lazo entre gemelos es mitad verde (Theo) y mitad frambuesa (Frieda), y el pellizco en la oreja usa los mismos colores.
6. Theo conserva para siempre la ropa del día del molino (bañador y gafas); en la boda solo añade pajarita: explica sin decirlo que se quedó con diez años.
7. El molino es escenario del susto y, reconstruido, de la boda: el lugar cierra la historia.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026: referencia analizada (la misma de `gemeos`) y guion v1. Espera aprobación y voz. Para producir: `zwei`, `geist`, boda y sala de `motor/modulos/gemeos/`.
- 29-12-2026, sobre la v1: «cambia también las demás escenas por escenas similares… intercambiar algunos momentos por momentos similares con más potencial». Hecha la v2 (tabla en `analisis.md`). Espera aprobación y voz.

- 29-12-2026: voz recibida (156 s). **La voz se saltó «Es hört nicht auf, wenn einer von uns geht»**; se cortaron las dos frases (88,62–90,72 del original). Con la frase: `skript_mit_satz.txt`. Si manda ese trozo, se inserta. `voz-original.wav` no se sube: `ffmpeg -i audio/voz-original.m4a -af "aselect='not(between(t,88.62,90.72))',asetpts=N/SR/TB" audio/voz-original.wav`.
- Vídeo 140,0 s. Reparto en `src/elenco.js`, lugares en `src/orte.js` (alta en `src/welt.js`), objetos y ayudas en `src/p/0_objekte.js`.

## Música
- 29-12-2026, pedido del usuario: música de fondo **TEMPOREX – Numbers** (la original de `kette`/`hase`/`fenster`, 184,5 s, a velocidad original). `audio/musica-fondo.mp3` ya es esa; no usar la de la plantilla.

## Planos
- [x] `src/p/1_gancho.js` (1–36, 0–34 s) y `src/p/2_muehle.js` (37–71, 34–73,5 s): escritos y revisados una vez.
