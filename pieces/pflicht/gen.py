# Guion de «pflicht»: única fuente. «^» marca cada sorpresa. python3 gen.py → skript.txt, skript_es.txt, skript_elevenlabs.txt y huecos
import re
P = [
("[mysteriously] In dieser Stadt spielst du genau einmal Wahrheit oder Pflicht. [whispers] In der Nacht, in der du sechzehn wirst.",
 "En esta ciudad juegas a verdad o reto una sola vez. La noche en que cumples dieciséis."),
("[serious] Nimmst du Wahrheit, leuchtet dein schlimmstes Geheimnis ^für immer auf eurem Dach. Trotzdem nimmt keiner Pflicht. [whispers] Denn wer das zuletzt tat, ^kam nie wieder nach Hause. Und wer das war, sagt einem hier keiner.",
 "Si eliges verdad, tu peor secreto brilla para siempre en el tejado de tu casa. Aun así, nadie elige reto. Porque la última persona que lo hizo no volvió nunca a casa. Y quién fue, aquí no te lo dice nadie."),
("[nervous] Heute bin ich dran. Und Mama hat mir gerade heimlich einen Zettel in den Schuh gesteckt: [whispers] ^„Nimm Pflicht.“",
 "Hoy me toca a mí. Y mamá acaba de meterme a escondidas una nota en la zapatilla: «Elige reto.»"),
("[amused] Dabei kann man mit Wahrheit ganz gut leben. Herr Krause ist gar nicht taub. ^Seine Frau singt nur so gern. [laughs] Unser Fahrlehrer hat keinen Führerschein. [deadpan] Und der Bürgermeister hat vor sein Dach ^die höchste Tanne der Stadt gepflanzt.",
 "Y eso que con la verdad se vive bastante bien. El señor Krause no está sordo. Es que a su mujer le encanta cantar. Nuestro profesor de autoescuela no tiene carné. Y el alcalde plantó delante de su tejado el abeto más alto de la ciudad."),
("[curious] Nur unser Dach ist dunkel. ^Mama sagt, die Birne ist kaputt. [whispers] Seit sechzehn Jahren.",
 "Solo nuestro tejado está a oscuras. Mamá dice que se ha fundido la bombilla. Desde hace dieciséis años."),
("[nervous] Und ich weiß genau, was bei mir leuchten würde. Denn seit drei Monaten verheimliche ich Mama etwas: [whispers] ^In unserem Haus wohnt noch jemand.",
 "Y yo sé muy bien qué brillaría en el mío. Porque desde hace tres meses le escondo algo a mamá: en nuestra casa vive alguien más."),
("[tense] Jede Nacht um elf klopft es an meine Wand. Dreimal. [confused] Genau so klopft Mama abends an meine Tür, seit ich klein bin. [whispers] Nur steht Mama um elf ^unten in der Küche. Und hinter meiner Wand ist gar kein Zimmer.",
 "Cada noche, a las once, llaman a mi pared. Tres veces. Justo así llama mamá a mi puerta por las noches, desde que soy pequeño. Solo que a las once mamá está abajo, en la cocina. Y detrás de mi pared no hay ninguna habitación."),
("[scared] Am Dienstag klopfte ich zurück. Stille. Dann klopfte es zweimal. [whispers] ^Und jemand kicherte.",
 "El martes contesté a los golpes. Silencio. Luego sonaron dos golpes. Y alguien soltó una risita."),
("[uneasy] Beim Frühstück sah Mama mich viel zu lange an. [whispers] „Hast du heute Nacht ^etwas gehört?“ [nervous] „Nein“, log ich.",
 "En el desayuno, mamá me miró demasiado rato. «¿Has oído algo esta noche?» «No», mentí."),
("[suspicious] Aber ab da passte ich auf. Mama kaufte Erdbeermilch, die bei uns keiner trinkt. In der Spüle stand ein dritter Teller. ^Und die Speisekammer war jeden Morgen offen, obwohl ich sie abends zumache. [whispers] Und an der Leine hing eine Socke, ^kaum größer als mein Daumen.",
 "Pero desde entonces me fijé. Mamá compraba batido de fresa, y en casa no lo bebe nadie. En el fregadero había un tercer plato. Y la despensa estaba abierta cada mañana, aunque yo la cierro por la noche. Y en el tendedero colgaba un calcetín apenas más grande que mi pulgar."),
("[determined] Heute wollte ich sie endlich fragen. [shocked] Da drückte etwas in meinem Schuh. Der Zettel. [whispers] ^Sie wusste also längst, dass ich es weiß.",
 "Hoy por fin iba a preguntárselo. Entonces algo me apretó en la zapatilla. La nota. O sea, que ella ya sabía que yo lo sabía."),
("[serious] Um halb zwölf fuhren wir zum Rathaus. [nervous] „Mama, was passiert bei Pflicht?“ [serious] Sie sah nur geradeaus. Erst vor der Treppe kniete sie sich hin und ^band mir die Schuhe zu, wie früher. [emotional] „Egal, was du da drin hörst, Felix: Ich habe jede einzelne Minute geliebt.“ [whispers] ^Es klang wie ein Abschied.",
 "A las once y media fuimos al ayuntamiento. «Mamá, ¿qué pasa si elijo reto?» Ella solo miró al frente. Ya delante de la escalera se arrodilló y me ató los zapatos, como antes. «Oigas lo que oigas ahí dentro, Felix: he amado cada minuto.» Sonó a despedida."),
("[mysteriously] Drinnen saß ein Mann mit weißer Maske. Vor ihm zwei Karten, über ihm eine Lampe, halb grün, halb rot. [deep voice] „Lesen darf ich nur die, die du nimmst. ^Also: Wahrheit oder Pflicht?“",
 "Dentro había un hombre con una máscara blanca. Delante de él, dos cartas; encima, una lámpara, mitad verde, mitad roja. «Solo puedo leer la que tú elijas. Así que: ¿verdad o reto?»"),
("[nervous] „Und wenn ich gar nichts nehme?“ [deep voice] „Dann warten wir.“ [amused] Und er packte ^ein Käsebrot aus.",
 "«¿Y si no elijo nada?» «Entonces esperamos.» Y sacó un bocadillo de queso."),
("[tense] Bei Wahrheit wüsste morgen die ganze Stadt, wer bei uns in der Wand wohnt. Also sagte ich das Wort, das hier seit sechzehn Jahren keiner mehr gesagt hat. [whispers] ^„Pflicht.“",
 "Con la verdad, mañana toda la ciudad sabría quién vive en nuestra pared. Así que dije la palabra que aquí nadie había vuelto a decir en dieciséis años. «Reto.»"),
("[scared] Die Lampe wurde rot. Er las die Karte. Er sah mich an. Er las sie noch einmal. [whispers] Und das Käsebrot ^fiel ihm aus der Hand.",
 "La lámpara se puso roja. Leyó la carta. Me miró. La leyó otra vez. Y el bocadillo se le cayó de la mano."),
("[deep voice][serious] „Vor sechzehn Jahren hat ^deine Mutter Pflicht genommen.“ [confused] „Unmöglich. Die sitzt draußen im Auto.“ [deep voice][softly] „Felix. ^Die Pflicht warst du.“",
 "«Hace dieciséis años, tu madre eligió reto.» «Imposible. Está ahí fuera, en el coche.» «Felix. El reto eras tú.»"),
("[emotional] Ich lag in einem Korb, genau auf diesem Tisch. Keiner wollte mich. Und sie war selbst erst sechzehn. [sad] Ihre Eltern sagten: ^„Das Kind oder wir.“ [whispers] Deshalb kam sie nie wieder nach Hause.",
 "Yo estaba en una cesta, justo encima de esta mesa. Nadie me quería. Y ella solo tenía dieciséis años. Sus padres le dijeron: «El niño o nosotros.» Por eso no volvió nunca a casa."),
("[softly] Und unsere Birne war nie kaputt. Denn wer Pflicht nimmt, darf sein Geheimnis behalten. [crying] ^Ihres war ich.",
 "Y nuestra bombilla nunca estuvo fundida. Porque quien elige reto puede quedarse con su secreto. El suyo era yo."),
("[nervous] „Und was steht auf meiner Karte?“ [mysteriously] Er drehte sie um. [whispers] ^„Das Mädchen hinter deiner Wand.“",
 "«¿Y qué pone en mi carta?» Le dio la vuelta. «La niña que hay detrás de tu pared.»"),
("[serious] Vor drei Monaten stand hier nämlich wieder ein Korb. Doch nur wer Pflicht nimmt, darf so ein Kind behalten. Und Mama hatte ihre schon verbraucht. [emotional] Also versteckte sie die Kleine ^und wartete auf meinen Geburtstag.",
 "Porque hace tres meses apareció aquí otra cesta. Pero solo quien elige reto puede quedarse con un niño así. Y mamá ya había gastado el suyo. Así que escondió a la pequeña y esperó a mi cumpleaños."),
("[surprised] Da nahm der Mann die Maske ab. ^Es war der Bürgermeister. [crying] „Geht es ihr gut?“, fragte er leise. ^„Meiner Tochter?“",
 "Entonces el hombre se quitó la máscara. Era el alcalde. «¿Está bien?», preguntó en voz baja. «Mi hija.»"),
("[softly] Jetzt wusste ich, was hinter der Tanne leuchtet. [warmly] „Fragen Sie sie doch selbst. ^Sie sitzt draußen im Auto.“",
 "Ahora ya sabía qué brilla detrás del abeto. «Pregúnteselo usted mismo. Está ahí fuera, en el coche.»"),
("[emotional] Mama traute sich kaum, mich anzusehen. [tender] Also kniete ich mich hin und ^band ihr die Schuhe zu. „Komm, Mama. Wir fahren nach Hause.“",
 "Mamá casi no se atrevía a mirarme. Así que me arrodillé y le até los zapatos. «Ven, mamá. Nos vamos a casa.»"),
("[warmly] Um elf am nächsten Abend klopfte ich zuerst. Dreimal. [whispers] ^Das heißt bei uns: Hab dich lieb. [softly] Und hinter der Wand klopfte eine kleine Hand zurück. Zweimal. [tender] ^Ich auch.",
 "A las once de la noche siguiente llamé yo primero. Tres veces. En nuestra casa eso significa: te quiero mucho. Y detrás de la pared, una mano pequeña contestó. Dos veces. Yo también."),
]
V = 4.25   # palabras por segundo de la voz habitual
raw = '\n\n'.join(a for a, _ in P); el = raw.replace('^', ''); lim = lambda t: re.sub(r' {2,}', ' ', re.sub(r'\[[^\]]+\] ?', '', t)); de = lim(el)
for f, t in (('skript_elevenlabs.txt', el), ('skript.txt', de), ('skript_es.txt', '\n\n'.join(b for _, b in P))): open(f, 'w').write(t + '\n')
n = 0; T = []
for w in lim(raw).split():
    if '^' in w: T.append((round(n / V, 1), w))
    n += 1
h = [round(b[0] - a[0], 1) for a, b in zip([(0, '')] + T, T)]
print(n, 'palabras ≈', round(n / V), 's |', len(T), 'sorpresas, hueco máximo', max(h), 's'); print(' '.join(f'{t}:{w}' for t, w in T))
