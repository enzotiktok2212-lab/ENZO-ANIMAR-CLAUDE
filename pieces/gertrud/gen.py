# v3 (una chica). (alemán con etiquetas, español) por párrafo -> skript.txt, skript_es.txt, skript_elevenlabs.txt. «^» = aquí cae una sorpresa (no sale en los textos)
import re
P = [
("[mysteriously] In dieser Stadt gibt es ein Mädchen, ^das gar kein Mensch ist. [whispers] Alle wissen es. [serious] Aber sie darf niemals merken, dass wir es wissen.",
 "En esta ciudad hay una chica que no es humana. Todos lo saben. Pero no puede darse cuenta jamás de que lo sabemos."),
("[normal voice] Sie nennt sich Gertrud. [amused] Den Namen hat sie ^von einem Grabstein. [normal voice] Beim Verstecken findet sie keiner, denn sie faltet sich ^in den Briefkasten. [uneasy] Und wenn sie blinzelt, gehen ihre Augen ^von links nach rechts zu. [robotic][cheerful] „Ich bin heute ein ganz normales Mädchen“, [normal voice] sagt sie dann. Und ist richtig stolz auf sich.",
 "Se hace llamar Gertrud. El nombre lo sacó de una lápida. Cuando jugamos al escondite no la encuentra nadie, porque se pliega dentro del buzón. Y cuando parpadea, los ojos se le cierran de izquierda a derecha. «Hoy soy una chica completamente normal», dice entonces. Y está orgullosísima de sí misma."),
("[serious] Deshalb lernt hier jedes Kind drei Regeln. Frag nie nach ihren Eltern. Zähl nie ihre Finger, [whispers] denn es sind ^nicht immer zehn. [serious] Und egal, was sie anstellt, sag immer nur: [nervous] „Ganz normal, Gertrud.“",
 "Por eso aquí cada niño aprende tres reglas. Nunca preguntes por sus padres. Nunca le cuentes los dedos, porque no siempre son diez. Y haga lo que haga, di solo esto: «Completamente normal, Gertrud.»"),
("[serious] Nur unser Eismann hielt sich nicht daran. Er zeigte auf unsere Schaukel und rief: [shouting] ^„Das da ist doch kein Mensch!“ [whispers] Am nächsten Morgen spielte sein Eiswagen noch Musik. Nur er war weg. [deadpan] Seitdem verkauft ^Gertrud das Eis. [amused] Und der Eismann schickt uns jede Woche eine Karte aus Mallorca. ^In ihrer Handschrift.",
 "Solo nuestro heladero no hizo caso. Señaló nuestro columpio y gritó: «¡Pero si eso no es humano!» A la mañana siguiente, su camión de helados seguía tocando música. Pero él ya no estaba. Desde entonces, los helados los vende Gertrud. Y el heladero nos manda cada semana una postal desde Mallorca. Con la letra de ella."),
("[worried] Und ausgerechnet mich hat sie sich ausgesucht, denn wir kamen am selben Tag in die Stadt. [confused] Woher ich kam, ^weiß ich komischerweise nicht mehr. [warmly] Aber seitdem sind alle furchtbar nett zu mir. Die Bäckerin schenkt mir jeden Morgen ein Brötchen. [whispers] Nur ^zittert ihre Hand dabei. [normal voice] Wegen Gertrud, natürlich.",
 "Y justo me ha elegido a mí, porque llegamos a la ciudad el mismo día. De dónde venía yo, curiosamente, ya no lo sé. Pero desde entonces todos son amabilísimos conmigo. La panadera me regala un panecillo cada mañana. Solo que le tiembla la mano al dármelo. Por Gertrud, claro."),
("[nervous] Vor lauter Angst vergesse ich manchmal ^stundenlang das Blinzeln. [softly] Dann flüstert Lotte von nebenan: [whispers] ^„Ganz normal, Ole. Ganz normal.“ [curious] Sie lässt mich nie aus den Augen und schreibt alles in ein Heft. [warmly] Ich glaube, sie mag mich.",
 "Del miedo, a veces se me olvida parpadear durante horas. Entonces Lotte, la vecina, me susurra: «Completamente normal, Ole. Completamente normal.» Nunca me quita los ojos de encima y lo apunta todo en un cuaderno. Creo que le caigo bien."),
("[mysteriously] Eines Nachts sah ich dann Licht bei Gertrud. [softly] Sie saß ganz allein vor dem Spiegel ^und übte Lächeln. Immer wieder, bis es hell wurde. [emotional] Denn sie wollte so gern dazugehören. Neben ihr lag eine Liste. Darüber stand: Freunde. ^Und darunter nur ein Name. [whispers] Meiner. [serious] Genau deshalb hätte ich am nächsten Tag ^fast alles verloren.",
 "Entonces, una noche, vi luz en casa de Gertrud. Estaba sentada completamente sola delante del espejo, practicando cómo sonreír. Una y otra vez, hasta que se hizo de día. Porque tenía muchísimas ganas de encajar. A su lado había una lista. Arriba ponía: Amigos. Y debajo, un solo nombre. El mío. Justo por eso, al día siguiente casi lo pierdo todo."),
("[normal voice] Es war Kirmes, und wie jedes Jahr gab es ein Foto von der ganzen Stadt. Unser Fotograf war krank, also kam eine Neue. [whispers] Und keiner hatte sie gewarnt. [tense] Sie schaute durch die Kamera. Dann ohne Kamera. Dann wieder durch die Kamera. [whispers] ^Da fiel sie ihr aus der Hand.",
 "Era la feria y, como cada año, se hacía una foto de toda la ciudad. Nuestro fotógrafo estaba enfermo, así que vino una nueva. Y nadie la había avisado. Miró por la cámara. Luego, sin cámara. Luego, otra vez por la cámara. Y se le cayó de las manos."),
("[shocked] „Was … ist das denn?“ [tense] Sie zeigte genau in unsere Richtung. Und Gertrud stand auf. Und sie stand ^immer weiter auf. Bis ihr Kopf neben der höchsten Gondel vom Riesenrad hing. [scared] Die Musik blieb stehen, tausend Lichter gingen aus, [whispers] und zum ersten Mal ^lächelte sie nicht.",
 "«¿Qué… es eso?» Señaló justo hacia nosotros. Y Gertrud se levantó. Y siguió levantándose, cada vez más. Hasta que su cabeza quedó junto a la cabina más alta de la noria. La música se paró, mil luces se apagaron y, por primera vez, no sonreía."),
("[scared] Ganz langsam beugte sie sich hinunter. Weglaufen wäre klug gewesen. [emotional] Aber ich dachte an die Liste. [determined] Also ^stellte ich mich dazwischen, obwohl meine Knie in alle Richtungen zitterten. [nervous] „Das ist nur Gertrud. Ganz normal.“",
 "Muy despacio, se inclinó. Lo inteligente habría sido salir corriendo. Pero me acordé de la lista. Así que me puse en medio, aunque las rodillas me temblaban hacia todos los lados. «Es solo Gertrud. Completamente normal.»"),
("[whispers] Stille. [hopeful] Dann sagte es auch Lotte. Dann die Bäckerin. Dann ^dreihundert Leute auf einmal. [amused] Sogar ein Karussellpferd nickte.",
 "Silencio. Entonces lo dijo también Lotte. Luego, la panadera. Luego, trescientas personas a la vez. Hasta un caballito del tiovivo asintió."),
("[tense] Da begriff es auch die Fotografin. [nervous] „Mein Fehler“, hauchte sie. „Ganz normal.“ [suspicious] Komisch war nur: ^Sie sah dabei gar nicht nach oben.",
 "Entonces lo entendió también la fotógrafa. «Error mío», dijo casi sin voz. «Completamente normal.» Lo raro fue que, al decirlo, no miraba hacia arriba."),
("[serious] Gertrud überlegte. [softly] Ich hielt ihr meine Hand hin. [relieved] Also klappte sie sich zusammen, Stück für Stück, und nahm sie. [whispers] ^Sieben Finger. [tender] Aber sie waren warm. [excited] Und ich hatte alle gerettet!",
 "Gertrud se lo pensó. Le tendí la mano. Así que se fue plegando, trozo a trozo, y me la cogió. Siete dedos. Pero estaban calientes. ¡Y yo los había salvado a todos!"),
("[softly] Am Abend wurden alle Kinder abgeholt. [sad] ^Nur mich holt nie jemand ab. [warmly] Deshalb teilt Gertrud ihr Eis mit mir. [amused] ^Der Löffel schmeckt gar nicht so schlecht.",
 "Por la noche vinieron a recoger a todos los niños. Solo a mí no me recoge nunca nadie. Por eso Gertrud comparte su helado conmigo. La cuchara no sabe tan mal."),
("[mysteriously] Da kam ihr Mund ganz nah an mein Ohr. [robotic][whispers] „Danke“, [normal voice] flüsterte sie. [robotic][whispers] „Aber die Frau hat ^gar nicht auf mich gezeigt.“",
 "Entonces acercó la boca a mi oído. «Gracias», susurró. «Pero esa mujer no me estaba señalando a mí.»"),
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
