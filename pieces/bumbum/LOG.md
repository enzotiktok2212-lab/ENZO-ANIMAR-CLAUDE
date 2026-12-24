# bumbum — LOG (versión en portugués de Brasil de `potsdorf`)
- 24-12-2026: petición del usuario: seguir la serie en portugués de Brasil, empezando por el del trasero de Sabine con otro nombre → **Yasmin**.
- [x] Guion v1 [ ] Aprobación y voz [ ] Copiar `potsdorf` y resincronizar [ ] Textos en pantalla [ ] Revisión [ ] Mezcla [ ] Portadas y descripción [ ] Render
- Base: `pieces/potsdorf` (motor, mundo y planos). Los planos van por segundos absolutos (`shot(6.6, …)`): hay que recolocarlos con la voz nueva.
- **La referencia viral de `potsdorf` ya era en portugués** (ver `../nabel/analisis.md`): cambiar datos para no duplicarla.
- Cambios que afectan a la imagen: hilo verde → naranja neón; uña rosa → morada; brezels → pão de queijo; sopa → feijoada; DONNERSTAG → QUARTA; Gran Canaria → Copacabana; 10 → 12 años; 1000 → 500 varais; Fiete → Téo, Bruno → Caio; casas alemanas → calle brasileña; todos los carteles y portadas a portugués.
- Se mantiene: Yasmin adulta y siempre vestida con vaquero; nunca se ve el trasero desnudo.
- v2 (usuario): el gancho dice «no cu da Yasmin». El resto del guion no cambia (ciudad Bumbumlândia, «laço no bumbum» al final).
- v3 (usuario): «bunda» en el gancho (delegó la elección) y sorpresa, chiste, dato o giro cada ≤15 s. Datos: ~14 pedos al día, >2 millones de personas en el Réveillon de Copacabana, un deseo por ola, bolsillito del vaquero para el reloj de bolsillo.
- Escenas nuevas que hay que construir: peluquero del tiempo, casa en la rodilla, boda partida por el hilo, tres tirones a medianoche, mochila en la báscula, peaje de pão de queijo, postal desde la espalda, Yasmin se sienta (oscuridad y lluvia de arena), ciudad del bolsillito, «sim» por el tendedero, cita de depilación láser. Yasmin siempre vestida.
- v4 (usuario): las sorpresas tienen que ir con el tema (vivir en una bunda) y ser muy graciosas: pedos, «freada» en los calzones, mucho pelo y diarrea. Fuera peaje, postal, reloj de bolsillo y mochila. Refrán nuevo: «Toda bunda tem dois lados».
- Escenas nuevas v4: peluquero del tiempo, bomberos con peine gigante, casa en la rodilla, ombligo con 3 vecinos y una pelusa, frenada marrón en la calle, Gran Inundación (marrón, cómica, vecinos en los tejados), boda en la Avenida do Rego, Téo atado al poste, «também fede?», bomberos con frío en la espalda, padero «ar puro», Yasmin se sienta y falsa alarma, lluvia de arena, ciudad del bolsillo de atrás con wifi, «Chega de feijoada!», novia con mascarilla, cita láser. Sustituye a la lista de v3. Yasmin siempre vestida; ropa interior y diarrea solo se cuentan, nunca se ven en ella.
- v5 (usuario): una de sus ideas (pedos, freada, pelo, diarrea) cada 12–15 s sin repetir. Cada idea vuelve cambiada (pum 14 → falsa alarma → pum 15); el final del lazo va sin chistes para que emocione.
- v6 (usuario): fuera lo que no aporta y frases resumidas. Nuevo: «cabo preto» gigante = palo del cepillo de baño, cada domingo derriba casas (el usuario pidió manguera/palo/tubo negro). En imagen se ve claramente que es un cepillo de baño con espuma; nada de doble sentido sexual. Quitado: ombligo y músculo, wifi, lluvia de arena, bomberos con peine, novia de blanco, calle doblada.
- v7 (usuario): quitadas las partes bajas. Fuera: explicación de la calcinha, todo doble, pelo en la sopa, colchones y bomberos (repetía el fallo del chicle), segunda aparición de la abuela, 500 varais, «la calça dá sorte». Los bomberos en la espalda ya no salen.
- v8 (usuario): la voz del v7 dura casi 5 min (≈13,7 car/s, no los 23,8 de la voz alemana: usar la velocidad real para estimar). Recorte fuerte: fuera Caio, el varal y el refrán; la abuela grita «fede dos dois lados»; la uña hace el lazo. Menos etiquetas (alargan la voz).

- [x] Voz (3:26 → 2:59,7 sin silencios) [x] Mundo y reparto [x] 159 planos revisados al 12, 62 y 88 % [x] Mezcla [x] Portadas y descripción [ ] Render
- 24-12-2026 (usuario): el «cabo preto» NO es una escova: palo normal. Viga cuadrada de madera negra (`pau`), extremos aserrados rectos. Rechazado el tubo con venas y punta redondeada (lectura sexual, con niños en escena). `corte_voz.py` quita «a escova de banho» (0,98 s) de la voz; `CORTE` en `main.js` adelanta los planos siguientes.

## Mejoras frente a `herzschlag`/`potsdorf`
1. Ciudad brasileña propia: casas coloniales con balcones y tejas, calçadão de ondas, igreja barroca, morro con casitas, palmeras; Copacabana con Pão de Açúcar.
2. Cinco escenarios nuevos: estúdio de TV, sala do vô, rodilla gigante de vaquero, inundación marrón animada y ciudad dentro del bolsillo.
3. Seis personajes nuevos con ropa propia (cabeleireiro, vô, tio, noiva con máscara antigás, padre, vizinho).
4. Física y efectos: gas verde, casas que salen volando y aterrizan con rebote, inundación con frente de ola, cuerda trenzada con punta deshilachada, láser con haz y pelos que caen.
5. Sonido: pedos sintetizados de cuatro tamaños, láser, grito de Tarzan; campanitas automáticas al inicio de frase.
6. Broma visual a oscuras (solo ojos que parpadean) y final con gag del láser.
- [x] Render: 24-12-2026, repartido (2644 fotogramas aquí + 7 sesiones hijas `claude/bumbum-render-1…7`, ~15 min). 5419 fotogramas, 3:00,6, 278 MB, −13,8 LUFS, pico −2,0 dBFS. Entregado con 2 portadas y descripción.
- **Para la próxima (usuario)**: repartir SIEMPRE el render en 7 sesiones hijas desde el principio (`hijo.sh`, `recoger.sh`, `final.sh`). La ciudad está DENTRO: nunca casas por fuera del vaquero.
- Estimar la duración del guion con la velocidad real de la voz del usuario en portugués (≈13–15 caracteres/s sin recortar).
