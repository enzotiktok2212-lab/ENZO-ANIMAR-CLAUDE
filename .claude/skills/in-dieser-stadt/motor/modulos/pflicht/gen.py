# Guion de «pflicht»: única fuente. «^» = sorpresa (≤9 s), «°» = mini-gancho o duda; entre los dos, algo cada 5–7 s.
# python3 gen.py → skript.txt, skript_es.txt, skript_elevenlabs.txt y huecos
import re
P = [
("[mysteriously] In dieser Stadt spielst du genau einmal Wahrheit oder Pflicht. [whispers] °In der Nacht, in der du achtzehn wirst.",
 "En esta ciudad juegas a verdad o reto una sola vez. La noche en que cumples dieciocho."),
("[serious] Nimmst du Wahrheit, leuchtet dein schlimmstes Geheimnis ^für immer auf deinem Dach. [whispers] °Und du weißt genau, welches das wäre. [serious] Trotzdem nimmt keiner Pflicht. [whispers] Denn wer das zuletzt tat, ^kam nie wieder nach Hause.",
 "Si eliges verdad, tu peor secreto brilla para siempre en tu tejado. Y tú sabes perfectamente cuál sería. Aun así, nadie elige reto. Porque la última persona que lo hizo no volvió nunca a casa."),
("[nervous] Deshalb wollte auch ich Wahrheit nehmen. [confused] Doch kurz vorher drückte etwas in meinem Schuh. Ein Zettel, in Mamas Schrift: [whispers] ^„Nimm Pflicht.“",
 "Por eso yo también iba a elegir verdad. Pero poco antes algo me apretó en la zapatilla. Una nota, con la letra de mamá: «Elige reto.»"),
("[amused] Dabei lebt es sich mit Wahrheit gar nicht schlecht. Herr Krause ist nicht taub, ^seine Frau singt nur so gern. [laughs] Und unser Fahrlehrer hat keinen Führerschein. [curious] Nur unser Dach blieb dunkel. [innocently] „Die Birne ist kaputt“, sagte Mama. [deadpan] ^Achtzehn Jahre lang.",
 "Y eso que con la verdad no se vive nada mal. El señor Krause no está sordo, es que a su mujer le encanta cantar. Y nuestro profesor de autoescuela no tiene carné. Solo nuestro tejado seguía a oscuras. «Se ha fundido la bombilla», decía mamá. Durante dieciocho años."),
("[whispers] Aber auch ich hatte ein Geheimnis: ^In unserem Haus wohnte noch jemand.",
 "Pero yo también tenía un secreto: en nuestra casa vivía alguien más."),
("[tense] Stell dir die Wand neben deinem Bett vor. °Genau da klopft es. Jede Nacht um elf. Dreimal. [whispers] Und dahinter ^ist gar kein Zimmer.",
 "Imagínate la pared que hay al lado de tu cama. Justo ahí llaman. Cada noche, a las once. Tres veces. Y detrás no hay ninguna habitación."),
("[confused] Dreimal klopfen, das ist eigentlich Mamas Zeichen für mich. [warmly] Es heißt: Hab dich lieb. [whispers] Nur stand Mama da ^unten in der Küche. [scared] Also klopfte ich zurück. [whispers] °Stille. [shocked] Und dann ^kicherte jemand.",
 "Tres golpes es, en realidad, la señal que mamá tiene conmigo. Significa: te quiero mucho. Solo que en ese momento mamá estaba abajo, en la cocina. Así que contesté a los golpes. Silencio. Y entonces alguien soltó una risita."),
("[uneasy] Am Morgen sah Mama mich viel zu lange an. [whispers] ^„Hast du etwas gehört?“ [nervous] °Du hättest auch Nein gesagt.",
 "Por la mañana, mamá me miró demasiado rato. «¿Has oído algo?» Tú también habrías dicho que no."),
("[suspicious] Doch ab da sah ich es überall: Erdbeermilch, die bei uns keiner trinkt. [nervous] °Ein dritter Teller in der Spüle. [whispers] Und an der Leine eine Socke, ^kaum größer als mein Daumen.",
 "Pero desde entonces lo veía por todas partes: batido de fresa, que en casa no bebe nadie. Un tercer plato en el fregadero. Y en el tendedero, un calcetín apenas más grande que mi pulgar."),
("[serious] Mama versteckte also jemanden. [whispers] °Und ausgerechnet sie wollte, dass ich Pflicht nehme.",
 "O sea, que mamá escondía a alguien. Y justo ella quería que yo eligiera reto."),
("[tense] Um halb zwölf fuhr sie mich zum Rathaus. [nervous] „Mama, was passiert bei Pflicht?“ [serious] °Keine Antwort. [confused] Da rutschte hinten etwas. [shocked] ^Mein Koffer. [whispers] Fertig gepackt.",
 "A las once y media me llevó al ayuntamiento. «Mamá, ¿qué pasa si elijo reto?» No contestó. Entonces algo resbaló en la parte de atrás. Mi maleta. Ya hecha."),
("[softly] Vor der Treppe band sie mir die Schuhe zu, als wäre ich fünf. [emotional] „Egal, was du gleich hörst, Felix: ^Ich habe jede einzelne Minute geliebt.“ [whispers] °Merk dir das. Denn ich verstand es falsch.",
 "Delante de la escalera me ató los zapatos, como si tuviera cinco años. «Oigas lo que oigas ahora, Felix: he amado cada minuto.» Quédate con eso. Porque yo lo entendí mal."),
("[mysteriously] Drinnen saß ein Mann mit Maske. [whispers] Zwei Karten. Eine Lampe, halb grün, halb rot. [nervous] °„Und wenn ich nichts nehme?“ [deep voice] „Dann warten wir.“ [amused] Er packte ^ein Käsebrot aus.",
 "Dentro había un hombre con máscara. Dos cartas. Una lámpara, mitad verde, mitad roja. «¿Y si no elijo nada?» «Entonces esperamos.» Sacó un bocadillo de queso."),
("[tense] Jetzt sitzt du auf diesem Stuhl. Nimmst du Wahrheit, weiß morgen die ganze Stadt, °wer in deiner Wand wohnt. [whispers] Nimmst du Pflicht, kommst du nie wieder nach Hause. [determined] Ich vertraute Mama. Also sagte ich: [whispers] ^„Pflicht.“",
 "Ahora eres tú quien está en esa silla. Si eliges verdad, mañana toda la ciudad sabrá quién vive en tu pared. Si eliges reto, no volverás nunca a casa. Yo confié en mamá. Así que dije: «Reto.»"),
("[scared] Die Lampe wurde rot. Er las meine Karte. [confused] °Dann las er sie noch einmal. [whispers] Und das Käsebrot ^fiel ihm aus der Hand.",
 "La lámpara se puso roja. Leyó mi carta. Luego la leyó otra vez. Y el bocadillo se le cayó de la mano."),
("[deep voice][serious] „Vor achtzehn Jahren hat °deine Mutter Pflicht genommen.“ [confused] „Unmöglich. Die sitzt draußen im Auto.“ [deep voice][softly] „Felix. ^Die Pflicht warst du.“",
 "«Hace dieciocho años, tu madre eligió reto.» «Imposible. Está ahí fuera, en el coche.» «Felix. El reto eras tú.»"),
("[shocked] Er schob mir ihre alte Karte hin. [whispers] Darauf stand: „Kümmere dich um dieses Baby.“ [sad] Ich war also gar nicht ihr Sohn. ^Ich war ihre Aufgabe. [crying] Jedes Pflaster, jede Gutenachtgeschichte: °alles nur Pflicht.",
 "Me acercó la carta antigua de ella. Ponía: «Cuida de este bebé.» O sea, que yo no era su hijo. Yo era su tarea. Cada tirita, cada cuento antes de dormir: todo por obligación."),
("[bitter] Und jetzt war ich achtzehn, also war sie fertig mit mir. [shocked] ^Deshalb der Koffer. [sad] Und hinter meiner Wand wohnte °schon das nächste Kind. [crying] Sie hatte ihm sogar ^unser Klopfen beigebracht.",
 "Y ahora yo tenía dieciocho años, así que ya había terminado conmigo. Por eso la maleta. Y detrás de mi pared ya vivía el siguiente niño. Hasta le había enseñado nuestros golpes."),
("[whispers] Da wollte ich auch nie wieder nach Hause. [deep voice][softly] °„Dreh sie um“, sagte der Mann. [whispers] Auf der Rückseite stand nur ein Satz: ^„Nur für diese eine Nacht.“",
 "Entonces yo tampoco quise volver nunca a casa. «Dale la vuelta», dijo el hombre. Detrás solo había una frase: «Solo por esta noche.»"),
("[shocked] Eine Nacht. [emotional] Mehr musste sie nie. [serious] Am Morgen wollte mich das Heim abholen. [surprised] ^Doch sie gab mich nicht mehr her. [sad] „Das Kind oder wir“, sagten ihre Eltern. [crying] °Deshalb kam sie nie wieder nach Hause.",
 "Una noche. Nunca tuvo que hacer más. Por la mañana, el orfanato iba a venir a buscarme. Pero ella ya no me soltó. «El niño o nosotros», dijeron sus padres. Por eso no volvió nunca a casa."),
("[emotional] Achtzehn Jahre. [amazed] Das sind neuneinhalb Millionen Minuten. [crying] ^Und sie hat jede einzelne geliebt.",
 "Dieciocho años. Son nueve millones y medio de minutos. Y ella amó cada uno."),
("[urgent] Ich rannte raus und riss den Koffer auf. [softly] °Drei Zahnbürsten. [serious] Denn bei Wahrheit hätten sie das Kind hinter der Wand geholt. [emotional] ^Also wäre Mama geflohen. [crying] Mit uns beiden. [tender] Da klopfte ich an Mamas Fenster. °Dreimal.",
 "Salí corriendo y abrí la maleta de un tirón. Tres cepillos de dientes. Porque, con la verdad, se habrían llevado a la criatura de detrás de la pared. Así que mamá habría huido. Con los dos. Entonces llamé a la ventanilla de mamá. Tres veces."),
("[calm] Und auf meiner Karte stand: [whispers] ^„Das Mädchen hinter deiner Wand. Nur für diese eine Nacht.“ [warmly] °Aus der einen Nacht wurden vierzehn Jahre. Heute wird sie achtzehn. [whispers] ^Und in ihrem Schuh steckt ein Zettel.",
 "Y en mi carta ponía: «La niña que hay detrás de tu pared. Solo por esta noche.» De esa noche salieron catorce años. Hoy cumple dieciocho. Y en su zapatilla hay una nota."),
]
V = 4.25   # palabras por segundo de la voz habitual
raw = '\n\n'.join(a for a, _ in P); el = re.sub('[\\^°]', '', raw); lim = lambda t: re.sub(r' {2,}', ' ', re.sub(r'\[[^\]]+\] ?', '', t)); de = lim(el)
for f, t in (('skript_elevenlabs.txt', el), ('skript.txt', de), ('skript_es.txt', '\n\n'.join(b for _, b in P))): open(f, 'w').write(t + '\n')
W = lim(raw).split(); S = [(i / V, w) for i, w in enumerate(W) if '^' in w]; A = [(i / V, w) for i, w in enumerate(W) if '^' in w or '°' in w]; fin = len(W) / V
def g(L): L = [(0, '')] + L + [(fin, 'FIN')]; return sorted(((round(b[0] - a[0], 1), b[1], round(b[0])) for a, b in zip(L, L[1:])), reverse=True)
print(len(W), 'palabras ≈', round(fin), 's |', len(S), 'sorpresas, huecos mayores', g(S)[:4], '|', len(A) - len(S), 'ganchos; juntos', g(A)[:6])
print(' '.join(f'{t:.0f}:{w}' for t, w in A))
