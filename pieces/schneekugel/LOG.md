# schneekugel — LOG

- [x] Análisis [x] Guion v6 [x] Aprobación y voz [ ] Mundo y reparto [ ] Planos [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render [ ] Entrega

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. 

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 30-12-2026: el usuario manda la referencia sin texto (PT-BR, vídeo encerrado hasta finales de 2027). Misma idea que `tresor` (23-12). Guion v6 con bola de nieve. Hay que publicarlo antes del 31-12 a medianoche. Falta aprobación y voz.
- 30-12-2026, tras la v1 el usuario pide: que haya una petición de mandárselo a un amigo, familiar o conocido «para que deje su huella», entretenida; que no se rompa la inmersión al pedir cosas; más RPM y retención sin alterar mucho la estructura; causalidad, mini-ganchos y conectores. Guion v6: el contador de copos es el hilo.
- 30-12-2026, tras la v2: la petición de like y comentario, mucho más corta, porque ahí se va yendo la audiencia. Guion v6: like + comentario ≈2 s; compartir y guardar también recortados.
- 30-12-2026, tras la v3: conservar el saludo de quien lo vea en 2027 y cambiar el carné por una meta con la que la gente se identifique (novio o novia, un coche). Guion v6: Lena pide novio y resulta ser Finn, con la misma pizza. Imagen: Lena sentada a la mesa de la abuela en 2027; copos con un coche dibujado.
- 30-12-2026, tras la v4: acortar el primer bloque porque ahí se va la gente, sin perder fuerza y dando un motivo para quedarse. Guion v6: arranque más corto; «y justo de eso me voy a arrepentir».
- 30-12-2026, tras la v5: no alejarse de la bóveda del original. Guion v6: la bola de nieve ES la bóveda («Tresor»), con puerta redonda de acero, volante, cadenas y candado, y el televisor con el vídeo dentro, como en la referencia.
- 30-12-2026: voz recibida (guion v6 aprobado), 78,5 s sin silencios.

## Correcciones del usuario (30-12-2026)
- «Todo se tiene que ver muy bien, muy detallado. El 2027 se tiene que ver muy claramente» → el 2027 de hielo sale siempre entero, con cielo oscuro detrás; calendarios y carteles con 2027 enteros.
- «Nítido y buena calidad, 60 FPS y que las acciones no se vean robóticas» → `"fps": 60`; capa `takt()` en `main.js`.

## Mejoras sobre el último vídeo
1. 60 FPS.
2. Acento corporal con cada palabra de la voz (`takt`): cabeza, pecho, cadera y brazo contrario, con retraso y fuerza propios de cada personaje.
3. Un villano que es un número: el 2027 de hielo con ojos, boca y carámbanos, que salta por la montaña.
4. Bola de nieve gigante con cristal real, 2.027 copos con mensajes distintos y puerta blindada que gira, con rueda, cadenas y candado.
5. Mundo en dos épocas: el mismo lugar en 2026 (noche, nuevo) y en 2027 (día, óxido, telarañas, carámbanos); los personajes también envejecen (barba, parches, copos pegados).
6. Cambio de escala: el espectador de 2027 es un gigante que mira la bola desde su mesa.
7. La puerta, el contador y el reloj cuentan la historia sin texto extra.

## Música
- 31-12-2026, pedido del usuario: música de fondo **TEMPOREX – Numbers** (antes llevaba SETHRON). Suena seguida a velocidad original; `musica.py` solo mueve el volumen y la calla en «el último copo» (64,75) y «Ach ja» (74,45).

## Entrega
- 31-12-2026: entregado, 78,7 s, 60 fps, 209 MB, -13,5 LUFS, música Numbers. Corregidos tras el render: contador, 2027 del plano 3, guirnalda, móvil de Theo y saltos de manos (`sprung.mjs`).
