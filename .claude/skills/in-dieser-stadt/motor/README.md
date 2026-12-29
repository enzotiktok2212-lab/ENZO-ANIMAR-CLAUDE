# Motor

- `actual/` — motor de los vídeos nuevos: guiones de trabajo, `src/`, cielos, letras, música y campanita del canal. Dentro va el vídeo `kreis` entero (152 planos en `src/p/`, voz y tiempos) como ejemplo que funciona.
- `arranque/` — el gancho de muestra y el plan de tensión que recibe cada pieza nueva.
- `clasico/` — motor anterior, con los planos de `schach`.
- `modulos/` — mundos, repartos y efectos de 16 vídeos, para reutilizar. Índice en [../references/motores.md](../references/motores.md).

No trabajes aquí dentro: crea una copia con `../nueva-pieza.sh <nombre>`. La duración y el nombre de cada vídeo están solo en su `pieza.json`; los guiones lo leen de ahí.

`node_modules` lo instala `../preparar.sh` y no se guarda en git.
