# pflicht — LOG

- [x] Análisis [x] Guion v3 [x] Aprobación y voz [x] Mundo y reparto [x] Planos (138) [x] Revisión [x] Mezcla [x] Portadas y descripción [x] Render [x] Entrega (29-12)

## Mejoras respecto al vídeo anterior (mínimo 5, antes de empezar)
1. **Pueblo de letreros**: cada tejado lleva un letrero luminoso con su secreto (tubos encendidos, parpadeo, luz real sobre la calle) y hay una ladera entera de letreros al fondo. En `gertrud` y `platz` la noche era de feria o de interior.
2. **El único tejado a oscuras** se ve en el gancho y vuelve en el giro.
3. **Una carta de dos caras** como objeto único de los dos giros: se ve girar de cerca, con texto propio en cada lado.
4. **Planos desde los ojos del espectador**: su cama y su silla, con sus manos en cuadro.
5. **Pared cortada**: al otro lado no hay nada; en la revelación se enciende el cuarto acogedor de la niña.
6. **Pistas para la segunda vez**: Felix es pelirrojo y mamá morena; tres cepillos; la carta vieja enseña las dos caras; a la niña le falta un calcetín.
7. **Salón de bombillas**: una por casa; solo una apagada, la de mamá.

## Peticiones del usuario en este vídeo (mandan sobre todo lo demás)
- 29-12-2026: misma referencia que `desafio`, ahora en alemán. El usuario: «pueden salir igual en estructura» «y en info». Se conservan los dos; escenas, frases y desenlace propios. El guion se edita en `gen.py`. Espera aprobación y voz.
- 29-12-2026, sobre la v1: 18 años en vez de 16; sorpresa cada ≤9 s y algo que retenga cada 5–7 s; más causalidad, conectores y mini-ganchos que siembren dudas; algunas partes desde el punto de vista del espectador («du»); analizar palabras débiles y fuertes; dos giros al final (primero uno malo, luego uno bueno y devastador) sin alejarse de la historia; quitar lo que no aporta y resumir. v2: fuera el alcalde, el abeto, la despensa y los padres. Espera aprobación y voz.
- 29-12-2026: el usuario pide comparar con el original. Fallos encontrados en la v2 y corregidos en la v3: mamá huía pero seguía en la misma ciudad; la maleta no tenía causa; no se entendía que la niña se quedó. La niña tiene 4 años en la historia (4 + 14 = 18). Espera aprobación y voz.
- 29-12-2026: voz recibida (v3 aprobada): 600 de 600 palabras, vídeo 145,8 s. Peticiones para la imagen: **todos los personajes supremamente detallados**, con buen estilo, nada simple; iluminación y sombras cuidadas; **viñetas en los momentos tensos**; **zooms y acercamientos a distintas velocidades según el momento**, cada uno con su sonido. Se va a dormir: seguir sin esperar respuesta. Reintento programado a 1 h 20 min.

## Dónde voy
- [x] Reparto, lugares, 138 planos, revisión en calidad final, mezcla (tras cualquier cambio de planos: ./ton.sh), portadas y tiktok.md.
- [x] Render repartido: T = 4375 fotogramas a 30 fps, cortes 0 547 1094 1641 2188 2735 3282 3829 4375; hijas 1–7 (claude/pflicht-render-N) y el último tramo aquí. Después: ./recoger.sh, kontrolle.py, fallos.py, saltos.py, ./finish.sh, entrega, catálogo.
- Base: ayudas y salas de `motor/modulos/desafio` (mismo motor). Nada reconocible de `desafio`: pueblo de entramado alemán de noche con letreros, otros colores, otra máscara.

## Control final (29-12)
- 4375/4375 fotogramas; los negros son fundidos. Corregido tras el render: planos 130–131 (4076–4135), el poste del coche tapaba el puño y a mamá.
- Mezcla −13,7 LUFS, 16 campanitas cada ≤10 s. Falta que el usuario la escuche.

## Correcciones del usuario
- 29-12: no le gustó el estilo ni el color del texto de las portadas; pidió seguir las instrucciones actualizadas. Letra rehecha (blanca + lima / blanca + dorado, un solo borde oscuro), sin letreros cortados ni rótulos detrás, pelo liso y foco con sombra. Las ilustraciones son las mismas.
