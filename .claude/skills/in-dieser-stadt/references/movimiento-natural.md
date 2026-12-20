# Movimiento natural — movimiento constante en cada plano y personajes que no se ven robóticos

El motor ya trae la maquinaria (`../motor/vivo.js`); esta guía dice **cómo usarla siempre**.

## 1. Regla de oro: en cada plano se mueven tres cosas
1. **La cámara** (empuje, órbita, grúa, travelling) — nunca quieta. Además el motor suma siempre `camaraEnMano` (ondas lentas + temblor fino) y una sacudida automática en impactos (`impact`, `braam`, `slam`, `boom`, `thud`, `kick`).
2. **El protagonista** hace la acción de la frase (empujar, señalar, saltar, abrir, beber…).
3. **El fondo vive**: gente caminando o hablando (`crowdAt`, `treeCrowd`), partículas, nubes, pájaros (`bandada`), banderas (`updFlags`).
Si en un plano solo se mueve la cámara, el plano está mal.

## 2. Por qué no se ven robóticos (ya está en `actuar`) — no lo desactives
- **Muelle con rebote** entre poses (`springIn`): los brazos llegan, se pasan un poco y vuelven.
- **Retardo por partes**: tronco primero, brazos +0,05 s, cabeza +0,085 s (sucesión natural).
- **Respiración** siempre (`breathe`): pecho, hombros y cabeza oscilan.
- **Peso** (`weight`): balanceo lento de caderas, inclinación de cabeza y giro de tronco.
- **Mirada viva**: parpadeo cada 2,3–3,8 s según la semilla del personaje y miradas rápidas a los lados (`eyesAlive`).
- **Caminar sin patinar**: `caminar()` con aceleración al arrancar y frenada (`accel`, `stopAt`), cabeza que compensa la inclinación; ciclo de paso según el largo de la pierna.
- **Saltar con anticipación**: `saltar()` = agacharse → impulso → vuelo con brazos arriba → aterrizaje que amortigua + aplastar/estirar.
- **Miedo**: suma `shiver(T)` a la pose.

## 3. Cómo escribir una actuación buena
```js
// MAL (robótico): una sola pose fija todo el plano
actuar(c, 0, [[0, GEST.point]], { T: L.T });

// BIEN: anticipación → acción → reacción, con poses encadenadas por tiempo local
actuar(c, L.lt, [
  [0,   GEST.idle],
  [.15, { ...GEST.lean_in, headX: .2 }, { dur: .2 }],   // se prepara
  [.4,  GEST.point, { dur: .25 }],                        // acción en la palabra clave
  [.9,  { ...GEST.shock, ...shiver(L.T, .5) }, { dur: .3 }]   // reacción
], { T: L.T });
cara(c, L.T, { expr: L.lt < .9 ? 'determined' : 'shock' });   // la cara cambia con la emoción
```
- Usa `L.lt` (tiempo local) como segundo argumento cuando la pose cambia dentro del plano; `0` solo para poses que no cambian (aun así respira y se balancea).
- Pon la acción **en la palabra** que la dice (mira `words.json`).
- Mezcla gestos con ajustes: `{ ...GEST.push, lean: .5, headX: .3 }`.
- Que **mire a lo que importa**: `Object.assign(pose, mirar(c, objetivo))`.
- Variación entre personajes: desfasa con `i` (`Math.sin(L.T*7+i)`), cambia la semilla, no todos el mismo gesto a la vez.
- Al hablar: `talk(ch, T, a, b, expr)` mueve la boca con las sílabas entre los segundos a y b.
- Extras: siempre con modo (`walk`, `talk`, `wave`, `cheer`, `idle`) y caras distintas; nunca estatuas.

## 4. Física pequeña en cada vídeo (el usuario la pide poco a poco)
Objetos que caen con gravedad y **rebotan** (monedas, regalos, balones), empujones con reacción en el otro personaje, pelo/bufandas/telas que se mueven, nieve/humo/confeti, aplastar-estirar en impactos, sacudida de cámara en golpes.

## 5. Ritmo de movimiento entre planos
- Plano 1,2–1,3 s; 4 cambios en los primeros 5 s; ráfagas de 0,4–0,6 s en estribillos.
- Velocidades de zoom distintas: empuje lento normal, `'punch'` (FOV ×0,72 → 1 en 0,18 s) en golpes, `'slow'` (FOV ×0,86 + viñeta .8 + riser) en revelaciones; el primer plano entra con FOV ×0,58 → 1 en 0,22 s.
- Nunca dos planos seguidos con el mismo encuadre o la misma altura de cámara.
