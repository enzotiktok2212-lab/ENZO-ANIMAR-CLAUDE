# Fuente única del guion: [etiqueta] alemán ‖ español. «^» = sorpresa, «#» = giro fuerte. Genera skript.txt, skript_es.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''
[normal voice][mysteriously] In dieser Stadt sagt man niemals, wirklich niemals: Nein.‖En esta ciudad nunca, pero nunca, se dice: no.
[small boy voice][sad, quiet] Mama? Kommt Papa wieder?‖—¿Mamá? ¿Papá va a volver?
[gentle mother voice][crying, quiet] #^Nein.‖—No.
[giant child voice][softly, polite] ^Danke.‖—Gracias.
[normal voice][serious] Denn bei jedem Nein macht es einen Riesenschritt auf uns zu. [sad] ^Der kleine Junge war ich.‖Porque con cada «no» da un paso gigante hacia nosotros. Ese niño pequeño era yo.
[ominous] Vor einundvierzig Jahren war es nur ein weißer Punkt im Meer. ^Nach Mamas Nein stand es auf unserem Marktplatz.‖Hace cuarenta y un años era solo un punto blanco en el mar. Después del «no» de mamá, estaba en nuestra plaza.
[amazed] Ein Kind aus Porzellan, höher als der Kirchturm. [nervous] ^Es schaut nie nach unten. [whispers] Und es fragt immer dasselbe.‖Un niño de porcelana, más alto que el campanario. Nunca mira hacia abajo. Y siempre pregunta lo mismo.
[giant child voice][softly, polite] #^Störe ich?‖—¿Molesto?
[normal voice][serious] Jedes Nein hält es für die Antwort. Unsere Stadt heißt Langenflur. [ominous] Und wir dachten, wir sind sein Ziel.‖Cada «no» se lo toma como la respuesta. Nuestra ciudad se llama Langenflur («Pasillo Largo»). Y creíamos que su meta éramos nosotros.
[mischievously] Deshalb sagt hier jeder zu allem Ja. Frau Möller ist zum fünften Mal verheiratet. [deadpan] ^Sie wurde nur gefragt.‖Por eso aquí todos dicen que sí a todo. La señora Möller va por su quinto marido. Solo se lo preguntaron.
[sad] Und ich stelle keine Fragen mehr. Ich sage nicht mal, wenn mich etwas stört. [deadpan] ^In meinem Zimmer probt seit Montag eine Blaskapelle.‖Y yo ya no hago preguntas. Ni siquiera digo cuándo algo me molesta. En mi cuarto ensaya desde el lunes una banda de música.
[ominous] ^Bis Mama ein zweites Mal Nein sagte. [warmly] Schuld war Enno, der Gärtner. Drei Jahre lang fragte er sie jeden Abend, ob sie ihn heiratet. Nein durfte sie nicht sagen. [sad] ^Und Ja traute sie sich nicht mehr. Deshalb sagte sie immer:‖Hasta que mamá dijo «no» por segunda vez. La culpa fue de Enno, el jardinero. Durante tres años le preguntó cada noche si se casaba con él. «No» no podía decirlo. Y «sí» ya no se atrevía. Por eso siempre decía:
[gentle mother voice] Wenn der Kirschbaum blüht.‖—Cuando florezca el cerezo.
[normal voice][sad] ^Nur blühte der nie. Denn er stand im Schatten von dem Kind. [softly] Enno goss ihn trotzdem.‖Solo que nunca florecía. Porque estaba a la sombra del niño. Enno lo regaba igualmente.
[amazed] Aber eines Abends war der Baum weiß. [emotional] #^Enno hatte tausend Blüten aus Papier gefaltet.‖Pero una noche el árbol estaba blanco. Enno había doblado mil flores de papel.
[shy man voice] Ist es zu spät?‖—¿Es demasiado tarde?
[gentle mother voice][crying, happy] ^Nein!‖—¡No!
[giant child voice][softly, polite] Danke.‖—Gracias.
[normal voice][shocked] Ein Schritt. Und wo unsere Straße war, stand ein Schuh. [panicked] #^Dann kam die Hand herunter. Und nahm Enno mit.‖Un paso. Y donde estaba nuestra calle, había un zapato. Entonces bajó la mano. Y se llevó a Enno.
[sad] Am nächsten Abend stand Mama allein unter dem Baum. ^Und goss ihn.‖La noche siguiente, mamá estaba sola bajo el árbol. Y lo regó.
[curious] Ich kletterte aufs Dach. Das Kind drückte Enno nicht. [softly] ^Es hielt ihn fest wie die Hand vom Nachbarn beim Schulausflug.‖Trepé al tejado. El niño no apretaba a Enno. Lo sujetaba como la mano del compañero en una excursión del cole.
[amazed] Der Ranzen. Der erhobene Finger. Störe ich. #^So steht man vor der Klassentür, wenn man zu spät kommt!‖La mochila. El dedo levantado. «¿Molesto?». ¡Así te quedas en la puerta de clase cuando llegas tarde!
[serious] Du fragst, ob du störst. Die Lehrerin sagt Nein. Du sagst Danke und gehst rein. [whispers] Aber wer reinplatzt, ohne zu fragen, ^muss wieder ganz raus.‖Preguntas si molestas. La profesora dice que no. Das las gracias y entras. Pero quien entra de golpe, sin preguntar, tiene que volver a salir del todo.
[determined] Und als es Enno nahm, hatte es nicht gefragt. Also stellte ich mich vor den Schuh. Und sagte, was ich noch nie gesagt hatte. [shouting] #^Ja! Du störst!‖Y cuando cogió a Enno, no había preguntado. Así que me planté delante del zapato. Y dije lo que nunca había dicho. ¡Sí! ¡Molestas!
[nervous] Zum ersten Mal schaute es nach unten. Und sein Lächeln verschwand.‖Por primera vez miró hacia abajo. Y se le borró la sonrisa.
[giant child voice][crying, ashamed, quiet] ^Entschuldigung.‖—Perdón.
[normal voice][emotional] Eine Träne fiel, so groß wie ein Auto. ^Genau auf den Kirschbaum. [relieved] Dann stellte es Enno ab und ging zurück, bis es nur noch ein Punkt im Meer war.‖Cayó una lágrima, grande como un coche. Justo encima del cerezo. Luego dejó a Enno en el suelo y volvió atrás, hasta ser solo un punto en el mar.
[excited] Zum ersten Mal schien bei uns die Sonne. [laughing] Und Frau Möller brüllte vom Balkon, fünf Ehemänner zu spät:‖Por primera vez nos dio el sol. Y la señora Möller gritó desde el balcón, con cinco maridos de retraso:
[old woman voice][shouting, overjoyed] ^Neiiin!‖—¡Nooo!
[normal voice][warmly] Im Frühling blühte der Kirschbaum wirklich. Mama heiratete Enno. [softly] Und ich stellte zum ersten Mal wieder eine Frage.‖En primavera el cerezo floreció de verdad. Mamá se casó con Enno. Y yo, por primera vez, volví a hacer una pregunta.
[small boy voice][quiet, afraid] #^Gehst du auch wieder weg?‖—¿Tú también te vas a ir?
[shy man voice][warmly] ^Nein.‖—No.
[normal voice][nervous] Alle weinten. Dann wurde es still. Denn weit draußen im Meer antwortete jemand.‖Todos lloraron. Luego se hizo el silencio. Porque, muy lejos, en el mar, alguien contestó.
[giant child voice][softly, polite] ^Danke. [whispers] Danke. Danke.‖—Gracias. Gracias. Gracias.
[normal voice][ominous] Ich hatte etwas vergessen. Kommt der Schulbus zu spät, #^kommen alle zu spät.‖Se me había olvidado una cosa. Si el autobús del cole llega tarde, llegan tarde todos.
[panicked] Am Morgen stand die ganze Klasse da. Jeder Finger oben.‖Por la mañana estaba ahí la clase entera. Todos los dedos en alto.
[many children voices][softly, polite] ^Stören wir?‖—¿Molestamos?
[normal voice][nervous] Ich musste nur Ja sagen. [softly] ^Aber sie sahen so müde aus. Und ihr Wind hatte jede Blüte vom Baum geweht. [determined] Also rief ich:‖Solo tenía que decir que sí. Pero parecían tan cansados. Y su viento se había llevado todas las flores del árbol. Así que grité:
[brave boy voice][loudly] Fragt noch mal, wenn er wieder blüht!‖—¡Preguntad otra vez cuando vuelva a florecer!
[many children voices][softly, polite] ^Dann warten wir.‖—Entonces esperamos.
[normal voice][softly] Sie setzten sich rund um die Stadt. [nervous] Doch im Sitzen ließen sie die Sonne durch. [whispers] #^Und heute Morgen ging die erste Blüte auf.‖Se sentaron alrededor de la ciudad. Pero, sentados, dejaban pasar el sol. Y esta mañana se abrió la primera flor.
[confused] Alle hoben den Finger. ^Aber keiner schaute zu uns. [whispers] Da drehten wir uns zum ersten Mal um.‖Todos levantaron el dedo. Pero ninguno nos miraba a nosotros. Entonces, por primera vez, nos dimos la vuelta.
[shocked] Hinter den Bergen stand eine Tür offen. ^Und darin stand die Lehrerin.‖Detrás de las montañas había una puerta abierta. Y en ella estaba la profesora.
[ominous] Langenflur. #^Wir waren nie das Ziel. Wir sind nur der Flur.‖Langenflur. Nunca fuimos la meta. Solo somos el pasillo.
[giant woman voice][deep, kind, slowly] ^Nein. Ihr stört nicht. Kommt rein.‖—No. No molestáis. Pasad.
'''
L=[l.split('‖') for l in T.strip().split('\n')]; assert all(len(l)==2 for l in L)
lim=lambda s: re.sub(r' +',' ',re.sub(r'\[[^]]*\]|[#^]','',s)).strip()
de=[lim(a) for a,_ in L]
open('skript.txt','w').write('\n\n'.join(de)+'\n'); open('skript_es.txt','w').write('\n\n'.join(b.strip() for _,b in L)+'\n')
open('skript_elevenlabs.txt','w').write('\n\n'.join(re.sub('[#^]','',a) for a,_ in L)+'\n')
V=4.25; t=0; S=[]; G=[]   # «#» = giro fuerte (uno cada ≤30 s, petición del usuario); «^» = sorpresa
for tok in re.sub(r'\[[^]]*\]','',' '.join(a for a,_ in L)).split():
    if '^' in tok: S.append(t)
    if '#' in tok: G.append(t)
    t+=1/V
h=lambda X: max(b-a for a,b in zip([0]+X,X+[t]))
print('palabras',round(t*V),'| %.0f s sin silencios'%t,'| sorpresas',len(S),'hueco max %.1f'%h(S),'| giros fuertes',[round(g) for g in G],'hueco max %.1f'%h(G))
