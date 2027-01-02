# Fuente única del guion: [etiqueta] alemán ‖ español. «^» = sorpresa. Genera skript.txt, skript_es.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''
[normal voice][mysteriously] In dieser Stadt sagt man niemals, wirklich niemals: Ja.‖En esta ciudad nunca, pero nunca, se dice: sí.
[bored cashier voice] Sammeln Sie Punkte?‖—¿Colecciona puntos?
[cheerful man voice] Ja!‖—¡Sí!
[giant child voice][softly, polite] ^Danke.‖—Gracias.
[normal voice][serious] Denn bei jedem Ja macht es einen Riesenschritt auf uns zu. [deadpan] ^Der Mann wollte nur Treuepunkte.‖Porque con cada «sí» da un paso gigante hacia nosotros. El hombre solo quería los puntos del súper.
[mysteriously] Neunzehnhundertsechsundachtzig war es ein weißer Punkt, weit draußen im Meer. [ominous] ^Einundvierzig Jahre später stand es auf unserem Marktplatz.‖En 1986 era un punto blanco, muy lejos en el mar. Cuarenta y un años después, estaba en nuestra plaza.
[amazed] Ein Kind aus Porzellan, höher als der Kirchturm. Mit Schulranzen und erhobenem Finger. [nervous] Es blinzelt nie. ^Es schaut nie nach unten. [whispers] Und es ist sehr, sehr höflich.‖Un niño de porcelana, más alto que el campanario. Con mochila y el dedo levantado. No parpadea nunca. Nunca mira hacia abajo. Y es muy, muy educado.
[giant child voice][softly, polite] Darf ich?‖—¿Puedo?
[normal voice][serious] Unsere Stadt heißt Mittendrin. Keiner hat je gefragt, mitten in was. [ominous] Und keiner weiß, was passiert, wenn das Kind am Ziel ist. ^Wir dachten, das Ziel sind wir.‖Nuestra ciudad se llama Mittendrin («Justo en medio»). Nadie ha preguntado nunca en medio de qué. Y nadie sabe qué pasa cuando el niño llegue a la meta. Creíamos que la meta éramos nosotros.
[amused] Deshalb sagt hier bei der Hochzeit jede Braut:‖Por eso aquí, en las bodas, todas las novias dicen:
[annoyed bride voice] ^Meinetwegen.‖—Por mí, vale.
[normal voice][mischievously] Und Frau Möller hat im Lotto drei Millionen gewonnen. [deadpan] ^Sie hat nur genickt.‖Y a la señora Möller le tocaron tres millones en la lotería. Solo asintió con la cabeza.
[warmly] Ich heiße Bela, aber alle nennen mich Gerne. Denn ich kann zu keinem Nein sagen. [amused] Deshalb füttere ich neun fremde Hamster und trage fünf Schulranzen. ^Mein eigener steht noch zu Hause.‖Me llamo Bela, pero todos me llaman «Con Gusto». Porque no sé decirle que no a nadie. Por eso doy de comer a nueve hámsters ajenos y llevo cinco mochilas. La mía se ha quedado en casa.
[warmly] Mama ist das Gegenteil. Drei Jahre lang fragte Enno, der Gärtner, sie jeden Abend, ob sie ihn heiratet. Und jeden Abend sagte sie:‖Mamá es lo contrario. Durante tres años, Enno, el jardinero, le preguntó cada noche si se casaba con él. Y cada noche ella decía:
[gentle mother voice] Wenn der Kirschbaum blüht.‖—Cuando florezca el cerezo.
[normal voice][sad] ^Nur blühte der nie. Denn er stand im Schatten von dem Kind. [softly] Enno lächelte dann. Und goss ihn trotzdem.‖Solo que nunca florecía. Porque estaba a la sombra del niño. Enno entonces sonreía. Y lo regaba igualmente.
[amazed] Aber eines Abends war der Baum plötzlich weiß. [emotional] ^Enno hatte tausend Blüten aus Papier gefaltet. Und jede einzeln festgebunden.‖Pero una noche, de repente, el árbol estaba blanco. Enno había doblado mil flores de papel. Y las había atado una a una.
[softly] Da dachte Mama nicht mehr an die Regel.‖Entonces mamá dejó de pensar en la regla.
[gentle mother voice][crying, happy] Ja!‖—¡Sí!
[normal voice][panicked] ^Sie schlug sich beide Hände vor den Mund. Zu spät.‖Se tapó la boca con las dos manos. Demasiado tarde.
[giant child voice][softly, polite] Danke.‖—Gracias.
[normal voice][shocked] Ein Schritt. Und wo gerade noch unsere Straße war, stand ein Schuh. [panicked] ^Dann kam die Hand herunter. Und nahm Enno mit.‖Un paso. Y donde hace un momento estaba nuestra calle, había un zapato. Entonces bajó la mano. Y se llevó a Enno.
[sad] Am nächsten Abend stand Mama allein unter dem Baum. ^Und goss ihn.‖La noche siguiente, mamá estaba sola bajo el árbol. Y lo regó.
[curious] Ich kletterte aufs Dach und sah mir das Kind ganz lange an. Es drückte Enno nicht. [softly] ^Es hielt ihn nur fest. So wie man beim Schulausflug die Hand vom Nachbarn hält.‖Trepé al tejado y miré al niño durante mucho rato. No apretaba a Enno. Solo lo sujetaba. Como cuando en una excursión del cole le das la mano al de al lado.
[amazed] Und da erkannte ich es. Der Finger. Das Danke. Der Riesenschritt. ^Das spielen wir in jeder Pause! [excited] Kaiser, wie viele Schritte darf ich gehen.‖Y entonces lo reconocí. El dedo. El «gracias». El paso gigante. ¡A eso jugamos en cada recreo! «Káiser, ¿cuántos pasos puedo dar?»
[serious] Du fragst: Darf ich? Der Kaiser sagt Ja. Du sagst Danke und machst deinen Schritt. [mischievously] Aber wer losgeht, ohne zu fragen, ^muss ganz zurück an den Start. [embarrassed] Ich weiß das. Ich vergesse es jedes Mal.‖Preguntas: «¿Puedo?» El káiser dice que sí. Das las gracias y das tu paso. Pero quien se mueve sin preguntar tiene que volver al principio del todo. Lo sé bien. A mí se me olvida siempre.
[whispers] Und als es Enno nahm, ^hatte es nicht gefragt.‖Y cuando cogió a Enno, no había preguntado.
[determined] Also stellte ich mich auf den Marktplatz, direkt vor die Schuhspitze. Und sagte das schwerste Wort, das ich kenne. [shouting] ^Nein! Du hast nicht Darf ich gesagt!‖Así que me planté en la plaza, justo delante de la punta del zapato. Y dije la palabra más difícil que conozco. ¡No! ¡No has dicho «¿Puedo?»!
[nervous] Es schaute auf Enno. Es schaute auf seine Hand. [softly] Und nach einundvierzig Jahren verschwand sein Lächeln.‖Miró a Enno. Se miró la mano. Y después de cuarenta y un años, se le borró la sonrisa.
[giant child voice][ashamed, quiet] ^Entschuldigung.‖—Perdón.
[normal voice][relieved] Es stellte Enno unter den Kirschbaum. Dann ging es zurück. Jeden einzelnen Schritt, bis es nur noch ein Punkt im Meer war. [amazed] ^Und zum ersten Mal schien bei uns die Sonne.‖Dejó a Enno bajo el cerezo. Y luego volvió atrás. Cada paso, uno por uno, hasta ser solo un punto en el mar. Y por primera vez nos dio el sol.
[excited] In dieser Nacht sagten wir es alle. Zu Treuepunkten. Zu Pizza. Zu allem. [laughing] Und Frau Möller rannte auf den Balkon und brüllte, ein Jahr zu spät:‖Esa noche lo dijimos todos. A los puntos del súper. A la pizza. A todo. Y la señora Möller salió corriendo al balcón y gritó, con un año de retraso:
[old woman voice][shouting, overjoyed] ^Jaaa!‖—¡Síííí!
[normal voice][warmly] Und im Frühling blühte der Kirschbaum. Diesmal echt. Da sagte es auch Mama, vor der ganzen Stadt.‖Y en primavera floreció el cerezo. Esta vez de verdad. Entonces lo dijo también mamá, delante de toda la ciudad.
[gentle mother voice][crying, happy] Ja!‖—¡Sí!
[normal voice][emotional] Alle weinten. [nervous] Dann wurde es still. ^Denn weit draußen im Meer antwortete jemand.‖Todos lloraron. Luego se hizo el silencio. Porque, muy lejos, en el mar, alguien contestó.
[giant child voice][softly, polite] Danke. [whispers] ^Danke. Danke.‖—Gracias. Gracias. Gracias.
[normal voice][ominous] Das Wichtigste hatte ich vergessen. ^Keiner spielt das allein.‖Había olvidado lo más importante. A eso nadie juega solo.
[panicked] Am nächsten Morgen waren sie da. Die ganze Klasse. Gleiche Ranzen. Gleiches Lächeln. Jeder Finger oben.‖A la mañana siguiente estaban ahí. La clase entera. Las mismas mochilas. La misma sonrisa. Todos los dedos en alto.
[many children voices][softly, polite] ^Dürfen wir?‖—¿Podemos?
[normal voice][nervous] Viertausend Menschen hielten die Luft an. Ich schaute zu Mama. Dann zum Kirschbaum. ^Der Wind von ihren Schritten hatte jede Blüte heruntergeweht. [determined] Da wusste ich, was ich sagen muss.‖Cuatro mil personas contuvieron la respiración. Miré a mamá. Luego al cerezo. El viento de sus pasos se había llevado todas las flores. Entonces supe lo que tenía que decir.
[brave boy voice][loudly] ^Wenn der Kirschbaum wieder blüht!‖—¡Cuando vuelva a florecer el cerezo!
[normal voice][mischievously] Das ist kein Ja. Das ist kein Nein. Und sie sind sehr, sehr höflich.‖Eso no es un sí. Eso no es un no. Y ellos son muy, muy educados.
[many children voices][softly, polite] ^Dann warten wir.‖—Entonces esperamos.
[normal voice][softly] Also setzten sie sich rund um die Stadt. [nervous] Doch weil sie jetzt saßen, kam die Sonne über ihre Köpfe. [whispers] ^Und heute Morgen ging die erste Blüte auf.‖Así que se sentaron alrededor de la ciudad. Pero, como ahora estaban sentados, el sol pasaba por encima de sus cabezas. Y esta mañana se abrió la primera flor.
[serious] Ich wollte gerade Nein sagen. [confused] ^Aber sie schauten gar nicht zu mir. Das haben sie nie. Sie haben die ganze Zeit über uns hinweggeschaut.‖Estaba a punto de decir que no. Pero no me miraban a mí. Nunca lo han hecho. Todo este tiempo miraban por encima de nosotros.
[whispers] Da drehten wir uns zum ersten Mal um. [shocked] ^Und hinter den Bergen stand der Kaiser.‖Entonces, por primera vez, nos dimos la vuelta. Y detrás de las montañas estaba el káiser.
[ominous] Wir waren nie das Ziel. Wir stehen nur mittendrin.‖Nunca fuimos la meta. Solo estamos justo en medio.
[deep booming voice][slowly] ^Ja. Ihr dürft.‖—Sí. Podéis.
'''
L=[l.split('‖') for l in T.strip().split('\n')]; assert all(len(l)==2 for l in L)
lim=lambda s: re.sub(r' +',' ',re.sub(r'\[[^]]*\]|\^','',s)).strip()
de=[lim(a) for a,_ in L]
open('skript.txt','w').write('\n\n'.join(de)+'\n'); open('skript_es.txt','w').write('\n\n'.join(b.strip() for _,b in L)+'\n')
open('skript_elevenlabs.txt','w').write('\n\n'.join(a.replace('^','') for a,_ in L)+'\n')
V=4.25; t=0; S=[]
for tok in re.sub(r'\[[^]]*\]','',' '.join(a for a,_ in L)).split():
    if tok[0]=='^': S.append((t,tok))
    t+=1/V
P=[(0,'')]+S+[(t,'fin')]; H=sorted(((b[0]-a[0],a[1],b[1]) for a,b in zip(P,P[1:])),reverse=True)
print('palabras',round(t*V),'| %.0f s sin silencios'%t,'| sorpresas',len(S),'| mayores huecos',[(round(h,1),a,b) for h,a,b in H[:4]])
