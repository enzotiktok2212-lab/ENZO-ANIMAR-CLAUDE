# v2 (perro). (alemán con etiquetas, español) por párrafo -> skript.txt, skript_es.txt, skript_elevenlabs.txt. «^» = aquí cae una sorpresa (no sale en los textos)
import re
P = [
("[mysteriously] In dieser Stadt gibt es einen Hund, ^der gar kein Hund ist. [whispers] Alle wissen es. [serious] Aber er darf niemals merken, dass wir es wissen.",
 "En esta ciudad hay un perro que no es un perro. Todos lo saben. Pero no puede darse cuenta jamás de que lo sabemos."),
("[normal voice] Er heißt Günther. [amused] Und Günther bellt nicht, er sagt: ^[deep voice] „Wau.“ [normal voice] Wirfst du ein Stöckchen, bringt er dir ^den ganzen Baum. [uneasy] Und wenn er blinzelt, gehen seine Augen ^von links nach rechts zu. [amused] Trotzdem glaubt er wirklich, wir merken nichts.",
 "Se llama Günther. Y Günther no ladra: dice «Guau». Si le tiras un palito, te trae el árbol entero. Y cuando parpadea, los ojos se le cierran de izquierda a derecha. Aun así, cree de verdad que no notamos nada."),
("[serious] Deshalb lernt hier jedes Kind drei Regeln. Schau ihm nie beim Fressen zu. Zähl nie seine Beine, [whispers] denn es sind ^nicht immer vier. [serious] Und egal, was er anstellt, sag immer nur: [nervous] „Guter Junge, Günther.“",
 "Por eso aquí cada niño aprende tres reglas. Nunca lo mires mientras come. Nunca le cuentes las patas, porque no siempre son cuatro. Y haga lo que haga, di solo esto: «Buen chico, Günther.»"),
("[serious] Nur unser Postbote hielt sich nicht daran. Er zeigte über unseren Zaun und rief: [shouting] ^„Das da ist doch nicht echt!“ [whispers] Am nächsten Morgen lag dort nur noch sein Fahrrad. [deadpan] Seitdem bringt ^Günther die Post. [amused] Und der Postbote schickt uns jede Woche eine Karte aus Mallorca. Unterschrieben ^mit einer Pfote.",
 "Solo nuestro cartero no hizo caso. Señaló por encima de nuestra valla y gritó: «¡Pero si eso no es de verdad!» A la mañana siguiente, allí solo quedaba su bicicleta. Desde entonces, el correo lo trae Günther. Y el cartero nos manda cada semana una postal desde Mallorca. Firmada con una pata."),
("[worried] Und ausgerechnet ich muss mit ihm Gassi gehen, denn er ist mir eines Tages aus dem Wald gefolgt. [confused] Was ich im Wald gemacht habe, ^weiß ich komischerweise nicht mehr. [warmly] Aber seit diesem Tag sind alle furchtbar nett zu mir. Die Bäckerin schenkt mir jeden Morgen ein Brötchen. [whispers] Nur ^zittert ihre Hand dabei. [normal voice] Wegen Günther, natürlich.",
 "Y justo yo tengo que sacarlo a pasear, porque un día me siguió al salir del bosque. Qué hacía yo en el bosque, curiosamente, ya no lo sé. Pero desde ese día todos son amabilísimos conmigo. La panadera me regala un panecillo cada mañana. Solo que le tiembla la mano al dármelo. Por Günther, claro."),
("[nervous] Vor lauter Angst vergesse ich manchmal ^stundenlang das Blinzeln. [softly] Dann flüstert Lotte von nebenan: [whispers] ^„Guter Junge, Ole. Guter Junge.“ [curious] Sie lässt mich nie aus den Augen und schreibt alles in ein Heft. [shyly] Ich glaube, sie ist verliebt.",
 "Del miedo, a veces se me olvida parpadear durante horas. Entonces Lotte, la vecina, me susurra: «Buen chico, Ole. Buen chico.» Nunca me quita los ojos de encima y lo apunta todo en un cuaderno. Creo que está enamorada."),
("[mysteriously] Eines Nachts hörte ich dann eine Stimme im Garten. [softly] Da saß Günther ganz allein vor einer Pfütze ^und übte. [deep voice][softly] „Wau. Wuff. Wau.“ [emotional] Bis es hell wurde. Denn er wollte so gern ein echter Hund sein. ^Und plötzlich hatte ich ihn lieb. [serious] Genau deshalb hätte ich am nächsten Tag ^fast alles verloren.",
 "Entonces, una noche, oí una voz en el jardín. Allí estaba Günther, completamente solo delante de un charco, practicando. «Guau. Guf. Guau.» Hasta que se hizo de día. Porque tenía muchísimas ganas de ser un perro de verdad. Y de repente le cogí cariño. Justo por eso, al día siguiente casi lo pierdo todo."),
("[normal voice] Es war Impftag auf dem Marktplatz. Unser Tierarzt war krank, also kam eine Vertretung. [whispers] Und keiner hatte sie gewarnt. [tense] Sie klopfte Günther auf den Bauch. [whispers] ^Da klopfte etwas zurück.",
 "Era el día de las vacunas en la plaza del mercado. Nuestro veterinario estaba enfermo, así que vino una sustituta. Y nadie la había avisado. Le dio unos golpecitos a Günther en la barriga. Y algo le devolvió los golpes."),
("[shocked] „Was … ist das denn?“ [tense] Sie zeigte genau in unsere Richtung. Und Günther stellte sich auf die Hinterbeine. Dann stand er ^noch weiter auf. Bis seine Schnauze neben der Kirchturmuhr hing. [scared] Die Uhr blieb stehen, alle Laternen gingen aus, [whispers] und zum ersten Mal ^wedelte er nicht.",
 "«¿Qué… es eso?» Señaló justo hacia nosotros. Y Günther se puso sobre las patas traseras. Luego siguió levantándose. Hasta que su hocico quedó junto al reloj de la iglesia. El reloj se paró, todas las farolas se apagaron y, por primera vez, no movía la cola."),
("[scared] Ganz langsam beugte er sich zu ihr hinunter. Weglaufen wäre klug gewesen. [emotional] Aber ich dachte an die Pfütze. [determined] Also ^stellte ich mich dazwischen, obwohl meine Knie in alle Richtungen zitterten. [nervous] „Guter Junge, Günther.“",
 "Muy despacio, se inclinó hacia ella. Lo inteligente habría sido salir corriendo. Pero me acordé del charco. Así que me puse en medio, aunque las rodillas me temblaban hacia todos los lados. «Buen chico, Günther.»"),
("[whispers] Stille. [hopeful] Dann sagte es auch Lotte. Dann die Bäckerin. Dann ^dreihundert Leute auf einmal. [amused] Sogar die Katzen nickten.",
 "Silencio. Entonces lo dijo también Lotte. Luego, la panadera. Luego, trescientas personas a la vez. Hasta los gatos asintieron."),
("[tense] Da begriff es auch die Tierärztin. [nervous] „Mein Fehler“, hauchte sie. „Guter Junge.“ [suspicious] Komisch war nur: ^Sie sah dabei gar nicht nach oben.",
 "Entonces lo entendió también la veterinaria. «Error mío», dijo casi sin voz. «Buen chico.» Lo raro fue que, al decirlo, no miraba hacia arriba."),
("[serious] Günther überlegte. [nervous] Ich warf ihm ein Stöckchen. [relieved] Also klappte er sich zusammen, Stück für Stück, lief los und brachte mir … [tender] ^nur das Stöckchen. Keinen Baum. Nur das Stöckchen. [excited] Ich hatte alle gerettet!",
 "Günther se lo pensó. Le tiré un palito. Así que se fue plegando, trozo a trozo, echó a correr y me trajo… solo el palito. Ningún árbol. Solo el palito. ¡Los había salvado a todos!"),
("[softly] Am Abend wurden alle Kinder zum Essen gerufen. [sad] ^Nur mich ruft nie jemand. [warmly] Deshalb teilt Günther sein Futter mit mir. [amused] ^Die Dose schmeckt gar nicht so schlecht.",
 "Por la noche llamaron a cenar a todos los niños. Solo a mí no me llama nunca nadie. Por eso Günther comparte su comida conmigo. La lata no sabe tan mal."),
("[mysteriously] Da kam seine Schnauze ganz nah an mein Ohr. [deep voice][whispers] „Danke“, [normal voice] flüsterte er. [deep voice][whispers] „Aber sie hat ^gar nicht auf mich gezeigt.“",
 "Entonces acercó el hocico a mi oído. «Gracias», susurró. «Pero ella no me estaba señalando a mí.»"),
("[confused] Ich verstand kein Wort. [normal voice] Also blinzelte ich nur. [whispers] ^Von links nach rechts.",
 "No entendí ni una palabra. Así que solo parpadeé. De izquierda a derecha."),
]
V = 4.25   # palabras por segundo de la voz habitual
raw = '\n\n'.join(a for a, _ in P); el = raw.replace('^', ''); lim = lambda t: re.sub(r' {2,}', ' ', re.sub(r'\[[^\]]+\] ?', '', t)); de = lim(el)
for f, t in (('skript_elevenlabs.txt', el), ('skript.txt', de), ('skript_es.txt', '\n\n'.join(b for _, b in P))): open(f, 'w').write(t + '\n')
n = 0; T = []
for w in lim(raw).split():
    if '^' in w: T.append((round(n / V, 1), w))
    n += 1
h = [round(b[0] - a[0], 1) for a, b in zip(T, T[1:])]
print(n, 'palabras ≈', round(n / V), 's |', len(T), 'sorpresas, hueco máximo', max(h), 's'); print(' '.join(f'{t}:{w}' for t, w in T))
