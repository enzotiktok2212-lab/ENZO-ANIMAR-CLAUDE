# LOG himmelstuer
- 30-12-2026: referencia analizada y guion v1 (alemán, español, ElevenLabs). Esperando aprobación y voz.
- Correcciones del usuario a la v1: nada de llaves (no están en el original), papá en vez de hermana, mejores nombres alemanes, más corto, algo inesperado cada 15 s como mucho y el final como el del original. Guion v2 hecho; esperando aprobación y voz.
- Usuario: el gancho sin «a veces», como algo obligatorio y casi igual al original. Hecho («In dieser Stadt gilt: Wenn sich am Himmel ein Tor öffnet, muss jemand rein…», Hochhaus en vez de Schule).
- Usuario: sin «es ley»/«gilt»; la frase tal cual la del original. Hecho: «Wenn sich in dieser Stadt am Himmel ein Tor öffnet, muss jemand rein, bevor etwas rauskommt.»
- Usuario aprueba 4 cambios tras comparar con el original: valor por espadas («desto mehr bist du wert»), «Nur ein Stück», «Danach hat meine Hand gesucht» y papá no sonríe. Guion v3. Falta la voz. Imagen: paleta propia, no el azul oscuro del original.
- Usuario: final igual que el original (fuera la frase final de papá, «seit sieben Jahren» y lo de la mano) y etiquetas de voz por personaje, porque usa una sola voz de ElevenLabs. Guion v4.
- Voz recibida (.m4a, 79,4 s) → 72,45 s sin silencios; vídeo 72,63 s. Cada personaje con su tono.

## Mejoras frente a `deckel` y anteriores (antes de tocar código)
1. Gancho calcado en imagen al original (portón en el cielo que se abre, cazadores de espaldas, mano que asoma), pero al atardecer dorado-magenta, con vórtice turquesa y portón de arenisca y latón: nada del azul gris del original.
2. Gigantes de piedra articulados (dedos de tres falanges, ojos, barba de losas, pinos en los hombros) + 100 instanciados que encienden los ojos en ola y se arrodillan de verdad.
3. Espadas flotantes instanciadas con abanico que se abre, cuenta 4 → 20 → 60 y vida propia (respiran con el dueño); cada cazador, su color.
4. Luz que cuenta la historia: atardecer (ciudad) → oro cálido (papá) → noche en la cocina → templo ámbar con ojos turquesa → todo dorado al encajar la punta → violeta en la rendija final.
5. El gorro naranja de papá: se lo pone en el recuerdo y Felix lo lleva todo el vídeo (hilo emocional sin decirlo).
6. Escala siempre legible: personas, tranvía, casas y pinos junto a cada cosa gigante.
7. Ritmo: ~64 planos en 72,6 s (1,13 s de media), ninguno de más de 2 s.

## Producción
- Usuario (con la voz): todo más detallado, gigantes mucho más detallados y temibles, todo coherente. Hecho: `titan.js` rehecho (losas, venas de luz, colmillos, cuernos, máscaras de guerra, cadenas), portón, templo, puño, ojo y garras del final; Felix sigue con el trozo en alto cuando el puño se para.
- 72 planos, media 1,01 s, máximo 1,79 s. `ordenq` limpio. Quitado el rótulo «NUR EIN STÜCK» (tapaba la cara).
- Usuario: duda entre MONTAGEM SETHRON y «Numbers». Recomendada SETHRON (golpes en la mano cortada, el puño y la espada); se entregan las dos: `musica.py` / `musica_numbers.py` + `./ton.sh nocues`.
- Portadas: `src/cover/z_cover.js` (1 Passion naranja arriba, 2 Titan turquesa abajo).
- Control final: gaviotas nuevas sin sombra negra (`noAO`), lata de ravioli sin tapar la cara, garras del final salen por la rendija.
- **La voz NO dice «Sechzig Schwerter»** (ElevenLabs lo saltó: solo hay un suspiro en 44,91–45,37 s, ni una sibilante en el espectro). Se lee en el subtítulo. Si el usuario manda esa frase suelta: meterla ahí y alargar el plano 46 (~0,3 s).
- Usuario tras la entrega: portada 1 rechazada (texto y mano que sale). Rehechas las dos: 1 «ICH MUSS DA REIN!» (cabeza del rey saliendo del portón, los demás miran a Felix), 2 «100 RIESEN GEGEN MICH!» (rey enorme, Felix con el trozo en alto). Falta su opinión.
- Usuario: la música no empezaba donde empieza la canción y se cortaba a ratos; la quiere seguida, como un bucle. Hecho: `python3 musica.py [sethron|numbers]` la pone desde su segundo 0, sin silencios, huecos propios rellenados con el compás anterior; ducking 1,35 en `mezclar.sh`.
- Usuario: guion con otro personaje que parezca no tener aura y al final la tenga, sorpresa cada ~15 s, conectores, frases más cortas. Hecho guion **v5** (`skript_v5*.txt`): papá era solo cocinero, sin espada, y él solo sujeta el portón; «zu spät»; el trozo aparece la noche en que papá no vuelve. Esperando aprobación y voz; con la voz nueva hay que rehacer tiempos y los planos afectados.

[x] guion [x] voz [x] mundo [x] planos [x] mezcla [x] portadas [x] render [x] entrega
