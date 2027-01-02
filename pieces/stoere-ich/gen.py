# Fuente única del guion: [etiqueta] alemán ‖ español. «^» = sorpresa. Genera skript.txt, skript_es.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''
[normal voice][mysteriously] In dieser Stadt sagt man niemals, wirklich niemals: Nein.‖En esta ciudad nunca, pero nunca, se dice: no.
[bored cashier voice] Haben Sie eine Kundenkarte?‖—¿Tiene tarjeta de cliente?
[cheerful man voice] Nein!‖—¡No!
[giant child voice][softly, polite] ^Danke.‖—Gracias.
[normal voice][serious] Denn bei jedem Nein macht es einen Riesenschritt auf uns zu. [deadpan] ^Der Mann wollte nur Butter.‖Porque con cada «no» da un paso gigante hacia nosotros. El hombre solo quería mantequilla.
[mysteriously] Neunzehnhundertsechsundachtzig war es ein weißer Punkt, weit draußen im Meer. [ominous] ^Einundvierzig Jahre später stand es auf unserem Marktplatz.‖En 1986 era un punto blanco, muy lejos en el mar. Cuarenta y un años después, estaba en nuestra plaza.
[amazed] Ein Kind aus Porzellan, höher als der Kirchturm. Mit Schulranzen und erhobenem Finger. [nervous] Es blinzelt nie. ^Es schaut nie nach unten. [whispers] Und es stellt immer nur eine Frage.‖Un niño de porcelana, más alto que el campanario. Con mochila y el dedo levantado. No parpadea nunca. Nunca mira hacia abajo. Y siempre hace una sola pregunta.
[giant child voice][softly, polite] ^Störe ich?‖—¿Molesto?
[normal voice][serious] Und jedes Nein hält es für die Antwort. Unsere Stadt heißt Langenflur. Keiner weiß, warum. [ominous] Und keiner weiß, was passiert, wenn es am Ziel ist. ^Wir dachten, das Ziel sind wir.‖Y cada «no» se lo toma como la respuesta. Nuestra ciudad se llama Langenflur («Pasillo Largo»). Nadie sabe por qué. Y nadie sabe qué pasará cuando llegue a la meta. Creíamos que la meta éramos nosotros.
[amused] Deshalb sagt hier jeder zu allem Ja. Mein Opa hat vierzehn Staubsauger. [deadpan] ^Er hat nicht mal Strom. [mischievously] Und Frau Möller ist zum fünften Mal verheiratet. ^Sie wurde nur gefragt.‖Por eso aquí todos dicen que sí a todo. Mi abuelo tiene catorce aspiradoras. Ni siquiera tiene luz en casa. Y la señora Möller va por su quinto marido. Solo se lo preguntaron.
[warmly] Ich heiße Bela, und ich bin der Höflichste von allen. Ich kann keinem sagen, dass er mich stört. [amused] Deshalb füttere ich neun fremde Hamster. ^Und in meinem Zimmer probt seit Montag eine Blaskapelle.‖Me llamo Bela y soy el más educado de todos. No soy capaz de decirle a nadie que me molesta. Por eso doy de comer a nueve hámsters ajenos. Y en mi cuarto ensaya desde el lunes una banda de música.
[warmly] Drei Jahre lang fragte Enno, der Gärtner, meine Mama jeden Abend, ob sie ihn heiratet. Nein durfte sie nicht sagen. ^Und Ja traute sie sich nicht. Deshalb sagte sie immer:‖Durante tres años, Enno, el jardinero, le preguntó cada noche a mi mamá si se casaba con él. «No» no podía decirlo. Y «sí» no se atrevía. Por eso siempre decía:
[gentle mother voice] Wenn der Kirschbaum blüht.‖—Cuando florezca el cerezo.
[normal voice][sad] ^Nur blühte der nie. Denn er stand im Schatten von dem Kind. [softly] Enno lächelte dann. Und goss ihn trotzdem.‖Solo que nunca florecía. Porque estaba a la sombra del niño. Enno entonces sonreía. Y lo regaba igualmente.
[amazed] Aber eines Abends war der Baum plötzlich weiß. [emotional] ^Enno hatte tausend Blüten aus Papier gefaltet. Und jede einzeln festgebunden.‖Pero una noche, de repente, el árbol estaba blanco. Enno había doblado mil flores de papel. Y las había atado una a una.
[shy man voice] Ist es zu spät?‖—¿Es demasiado tarde?
[gentle mother voice][crying, happy] Nein!‖—¡No!
[normal voice][panicked] ^Sie schlug sich beide Hände vor den Mund.‖Se tapó la boca con las dos manos.
[giant child voice][softly, polite] Danke.‖—Gracias.
[normal voice][shocked] Ein Schritt. Und wo gerade noch unsere Straße war, stand ein Schuh. [panicked] ^Dann kam die Hand herunter. Und nahm Enno mit.‖Un paso. Y donde hace un momento estaba nuestra calle, había un zapato. Entonces bajó la mano. Y se llevó a Enno.
[sad] Am nächsten Abend stand Mama allein unter dem Baum. ^Und goss ihn.‖La noche siguiente, mamá estaba sola bajo el árbol. Y lo regó.
[curious] Ich kletterte aufs Dach und sah mir das Kind ganz lange an. Es drückte Enno nicht. [softly] ^Es hielt ihn nur fest. So wie man beim Schulausflug die Hand vom Nachbarn hält.‖Trepé al tejado y miré al niño durante mucho rato. No apretaba a Enno. Solo lo sujetaba. Como cuando en una excursión del cole le das la mano al de al lado.
[amazed] Und da erkannte ich es. Der Ranzen. Der Finger. Störe ich. ^So steht man vor der Klassentür, wenn man zu spät kommt!‖Y entonces lo reconocí. La mochila. El dedo. «¿Molesto?». ¡Así te quedas en la puerta de clase cuando llegas tarde!
[serious] Du fragst: Störe ich? Die Lehrerin sagt Nein. Du sagst Danke und gehst rein. [mischievously] Aber wer einfach reinplatzt, ohne zu fragen, ^muss wieder raus. Und noch mal ganz von vorne. [embarrassed] Ich weiß das. Mir passiert es jeden Montag.‖Preguntas: «¿Molesto?» La profesora dice que no. Das las gracias y entras. Pero quien entra de golpe, sin preguntar, tiene que volver a salir. Y empezar otra vez desde el principio. Lo sé bien. A mí me pasa todos los lunes.
[whispers] Und als es Enno nahm, ^hatte es nicht gefragt.‖Y cuando cogió a Enno, no había preguntado.
[determined] Also stellte ich mich auf den Marktplatz, direkt vor die Schuhspitze. Und sagte das, was ich noch nie zu jemandem gesagt hatte. [shouting] ^Ja! Du störst! Und du hast nicht gefragt!‖Así que me planté en la plaza, justo delante de la punta del zapato. Y dije lo que nunca le había dicho a nadie. ¡Sí! ¡Molestas! ¡Y no has preguntado!
[nervous] Es schaute auf Enno. Es schaute auf seine Hand. [softly] Und nach einundvierzig Jahren verschwand sein Lächeln.‖Miró a Enno. Se miró la mano. Y después de cuarenta y un años, se le borró la sonrisa.
[giant child voice][ashamed, quiet] ^Entschuldigung.‖—Perdón.
[normal voice][relieved] Es stellte Enno unter den Kirschbaum. Dann ging es zurück. Jeden einzelnen Schritt, bis es nur noch ein Punkt im Meer war. [amazed] ^Und zum ersten Mal schien bei uns die Sonne.‖Dejó a Enno bajo el cerezo. Y luego volvió atrás. Cada paso, uno por uno, hasta ser solo un punto en el mar. Y por primera vez nos dio el sol.
[excited] In dieser Nacht sagten wir es alle. Nein zu Staubsaugern. Nein zur Blaskapelle. [laughing] Und Frau Möller rannte auf den Balkon und brüllte, fünf Ehemänner zu spät:‖Esa noche lo dijimos todos. No a las aspiradoras. No a la banda de música. Y la señora Möller salió corriendo al balcón y gritó, con cinco maridos de retraso:
[old woman voice][shouting, overjoyed] ^Neiiin!‖—¡Nooo!
[normal voice][warmly] Im Frühling blühte der Kirschbaum. Diesmal echt. Und Mama traute sich. [happy] Der Pfarrer fragte nur noch, ob jemand etwas dagegen hat. ^Und die ganze Stadt brüllte:‖En primavera floreció el cerezo. Esta vez de verdad. Y mamá se atrevió. El cura solo preguntó si alguien tenía algo en contra. Y la ciudad entera gritó:
[crowd shouting, happy] Nein!‖—¡No!
[normal voice][nervous] Dann wurde es still. ^Denn weit draußen im Meer antwortete jemand.‖Luego se hizo el silencio. Porque, muy lejos, en el mar, alguien contestó.
[giant child voice][softly, polite] Danke. [whispers] ^Danke. Danke.‖—Gracias. Gracias. Gracias.
[normal voice][ominous] Das Wichtigste hatte ich vergessen. ^Wenn der Schulbus zu spät kommt, kommen alle zu spät.‖Había olvidado lo más importante. Si el autobús del cole llega tarde, llegan tarde todos.
[panicked] Am nächsten Morgen waren sie da. Die ganze Klasse. Gleiche Ranzen. Gleiches Lächeln. Jeder Finger oben.‖A la mañana siguiente estaban ahí. La clase entera. Las mismas mochilas. La misma sonrisa. Todos los dedos en alto.
[many children voices][softly, polite] ^Stören wir?‖—¿Molestamos?
[normal voice][nervous] Viertausend Menschen hielten die Luft an. Ich musste nur Ja sagen. [softly] ^Aber sie sahen so müde aus. [determined] Da schaute ich zum Kirschbaum. Der Wind von ihren Schritten hatte jede Blüte heruntergeweht.‖Cuatro mil personas contuvieron la respiración. Solo tenía que decir que sí. Pero parecían tan cansados. Entonces miré al cerezo. El viento de sus pasos se había llevado todas las flores.
[brave boy voice][loudly] ^Fragt noch mal, wenn er wieder blüht!‖—¡Preguntad otra vez cuando vuelva a florecer!
[normal voice][mischievously] Das ist kein Ja. Das ist kein Nein. Und sie sind sehr, sehr höflich.‖Eso no es un sí. Eso no es un no. Y ellos son muy, muy educados.
[many children voices][softly, polite] ^Dann warten wir.‖—Entonces esperamos.
[normal voice][softly] Also setzten sie sich rund um die Stadt. [nervous] Doch weil sie jetzt saßen, kam die Sonne über ihre Köpfe. [whispers] ^Und heute Morgen ging die erste Blüte auf.‖Así que se sentaron alrededor de la ciudad. Pero, como ahora estaban sentados, el sol pasaba por encima de sus cabezas. Y esta mañana se abrió la primera flor.
[serious] Ich holte tief Luft. [confused] ^Aber sie schauten gar nicht zu mir. Das haben sie nie. Sie haben die ganze Zeit über uns hinweggeschaut.‖Cogí aire. Pero no me miraban a mí. Nunca lo han hecho. Todo este tiempo miraban por encima de nosotros.
[whispers] Da drehten wir uns zum ersten Mal um. [shocked] ^Hinter den Bergen stand eine Tür offen. Und darin stand die Lehrerin.‖Entonces, por primera vez, nos dimos la vuelta. Detrás de las montañas había una puerta abierta. Y en ella estaba la profesora.
[ominous] Jetzt weiß ich, warum wir Langenflur heißen. ^Wir waren nie das Ziel. Wir sind nur der Flur.‖Ahora ya sé por qué nos llamamos Langenflur. Nunca fuimos la meta. Solo somos el pasillo.
[giant woman voice][deep, kind, slowly] ^Nein. Ihr stört nicht. Kommt rein.‖—No. No molestáis. Pasad.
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
