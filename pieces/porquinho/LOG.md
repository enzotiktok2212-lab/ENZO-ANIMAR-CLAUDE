# porquinho — LOG (PT-BR, «Nesta cidade»)
- [x] Análisis [x] Guion v3 [x] Aprobación y voz [x] Mejoras [x] Mundo y reparto [x] Planos (87) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega
- 30-12-2026: el usuario manda la referencia sin texto. **Hay que publicarlo antes del 31-12 a medianoche (Brasil).** `estrela` sigue pendiente de voz.
- Guion v1 aplica ya lo que corrigió en `schneekugel`: arranque corto con motivo para quedarse, like y comentario en ≈2 s, compartir entretenido, meta con la que identificarse (novio), saludo a 2027 y sin alejarse de la caja fuerte (puerta de acero, volante, cadenas, candado y televisor dentro).
- También valen sus correcciones de imagen: 2027 siempre entero y legible, todo nítido y detallado, 60 fps, nada robótico.
- Base prevista: `pieces/schneekugel` (puerta, contador, 2027 con cara, dos épocas, `takt`) + ciudad en ladera de `julia` (`motor/modulos/julia/ladeira.js`). Todo en imagen en portugués.
- 30-12-2026, tras la v1 el usuario pide: cambiar más datos, parafrasear, más entretenido, más conectores y causalidad, chistes, acortar, fuera lo que no sirve, **las llamadas a la acción lo antes posible sin que suenen forzadas** (no justo tras el gancho) y algo inesperado cada 15 s. **Guion v2** (`gen.py` mide segundos con las marcas ^ y @): sorpresas a 3·12·19·32·37·42·49·60·66·78·86·90·93, hueco máx. 13 s; like, comentario y enviar a los 28–31 s, guardar a los 39, saludo a 2027 a los 69 (antes, casi al final).
- Nuevo en v2: cerdito tragón, «até kkk vale», recibo y devolución del novio con suegra, silla vacía de la abuela (susto triste con alivio), el narrador entra a contar monedas y por eso se queda dentro, bote de helado que vuelve tres veces y cierra. Fuera: «por um triz», «veio do passado», segunda petición de compartir, segunda de guardar y el novio con el mismo bote.
- En imagen: la silla vacía, breve y suave; el alivio llega en el plano siguiente. La madre ya sale enfadada en el segundo 12 (pista). El último plano es el bote abierto con frijoles. La tabla de `analisis.md` sobre Duda y el novio con el bote ya no vale.
- 30-12-2026, tras la v2 el usuario pide: quitar palabras que sobran, comparar con el original (cuál es mejor, por qué y dónde se haría scroll), interacciones un poco antes y una que diga **que se comparta con todas las personas que se pueda**. **Guion v3**: 80 s (antes 93); like y comentario 16 s, compartir 20, guardar 33, saludo a 2027 57; hueco máximo entre sorpresas 11 s. El cerdito sale ya en la segunda frase. Comparación en `analisis.md`.
- 31-12-2026: voz recibida (= guion v3 aprobado), 92,0 s sin silencios.

## Peticiones para la imagen (31-12-2026, mandan sobre todo lo demás)
- «Uno de los mejores vídeos»: acciones no robóticas, claras y fluidas; **60 FPS**; buen movimiento del cuerpo.
- Muy llamativo; efectos por encima de la escena, sin abusar ni molestar.
- Personajes y ambiente bien hechos; buena luz, buenas sombras, mucha nitidez y claridad; aspecto de cine; algo de física.
- Los primeros 5 s tienen que atrapar y explicar solos de qué va el vídeo.

## Mejoras sobre `schneekugel` y `julia`
1. Física: monedas que caen, rebotan y se quedan en el montón; barriga y orejas del cerdito con inercia; chancla que rebota.
2. El cerdito es un personaje: parpadea, mira la moneda, abre la boca y traga.
3. El 2027 es una carroza de carnaval con ruedas que baja la escalinata.
4. Ciudad en ladera de noche con ventanas encendidas y de día un año después, con enredaderas y óxido.
5. Reparto nuevo de verano, sin nada del original.
6. Gancho: en 5 s se ve el 2027, el cerdito, el vídeo en la tele, el reloj y la puerta.

## Producción (31-12-2026)
- 87 planos (media 1,06 s, máx. 1,78), 5532 fotogramas a 60 fps. `ordenq.mjs` limpio tras devolver a su sitio la luz interior y el candado. Música MONTAGEM SETHRON, voz 7,8 dB o más por encima del fondo.
- Render: aquí 0–696; hijas 1–7 → ramas `claude/porquinho-render-N`.
- 31-12-2026: render completo (5532 fotogramas), retoques en los planos 6 (fuegos más grandes) y 17 (la moneda entra antes). Entregado; falta la opinión del usuario.
- 31-12-2026, tras la entrega: **la música tiene que ser TEMPOREX – Numbers** (no SETHRON) y **la primera escena, más llamativa**. v2: gancho 0–3,83 s nuevo (el cerdito aspira el vídeo; el chico, como una bandera; el 2027 cae cifra a cifra; se traga el móvil y él se estrella).
- 31-12-2026: **v2 entregada** (`porquinho-v2.mp4`) con Numbers a −22 LUFS y el gancho nuevo. Falta la opinión del usuario.
- 31-12-2026: portada 1 v2: más espacio arriba y abajo (el perfil cortaba el 2027) y más saturación.
