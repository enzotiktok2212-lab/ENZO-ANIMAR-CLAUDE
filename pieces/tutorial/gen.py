# fuente única del guion v2: (voz, etiqueta, alemán, español, *sorpresa opcional*) → skript.txt, skript_es.txt, skript_elevenlabs.txt
import re
N=''; O='[old man] '; K='[deep voice] '; J='[boy voice] '
L=[
(N,'[excited]','In dieser Stadt bekommt jedes Kind zum neunten Geburtstag ein Tutorial. Es dauert drei Minuten.','En esta ciudad, cada niño recibe un tutorial al cumplir nueve años. Dura tres minutos.'),
(N,'[serious]','Meins dauerte vierzig Jahre.','El mío duró cuarenta años.','40 años'),
(N,'[amused]','Dabei ist es babyleicht: Du rutschst runter, besiegst ein Huhn und kriegst eine Medaille.','Y eso que es facilísimo: bajas por el tobogán, vences a una gallina y te dan una medalla.','una gallina'),
(N,'','Weil ich trotzdem Angst hatte, kaufte Opa mir Pommes.','Como aun así tenía miedo, el abuelo me compró patatas fritas.'),
(O,'[warmly]','„Drei Minuten, Oskar. Dann sind die noch warm. Und denk dran: links, rechts, links.“','«Tres minutos, Oskar. Seguirán calientes. Y recuerda: izquierda, derecha, izquierda.»'),
(N,'[amused]','Das sagt er sonst nur an der Ampel.','Eso normalmente solo lo dice en el semáforo.'),
(N,'[tense]','Also rutschte ich los. Doch mitten in der Kurve brach die Rutsche durch, und ich fiel am Huhn vorbei. Neun Stockwerke tiefer.','Así que me lancé. Pero en plena curva el tobogán se partió y pasé de largo a la gallina. Nueve pisos más abajo.','el tobogán se rompe'),
(N,'','Auf meinem Schild stand: Besiege ein Huhn. Aber ich fand nur eine Feder, und die war größer als ich.','En mi cartel ponía: «Vence a una gallina». Pero solo encontré una pluma, y era más grande que yo.'),
(N,'[whispers]','Denn sie steckte auf einem Helm. Und der Helm stand auf.','Porque estaba clavada en un casco. Y el casco se levantó.','el casco se levanta'),
(N,'[serious]','Ein Schlag, und alles fing von vorne an. Nur mein Kopf vergaß nichts.','Un golpe, y todo empezaba de cero. Solo mi cabeza no olvidaba nada.'),
(N,'[amazed]','Deshalb merkte ich beim siebzehnten Mal: Er schlägt immer links, rechts, links. Wie an der Ampel!','Por eso, a la decimoséptima vez, me di cuenta: siempre golpea izquierda, derecha, izquierda. ¡Como en el semáforo!','el consejo del semáforo funciona'),
(N,'[deadpan]','Nach einem Jahr besiegte ich ihn. Aber er zählte nicht, weil er kein Huhn war.','Al cabo de un año lo vencí. Pero no contaba, porque no era una gallina.'),
(N,'[mysteriously]','Und hinter ihm hatte jemand eine kleine Pommesgabel in die Wand geritzt. Hier unten?','Y detrás de él alguien había grabado en la pared un tenedorcito de patatas fritas. ¿Aquí abajo?','MISTERIO: el tenedor en la pared'),
(N,'[normal voice]','Weiter oben wohnte Manfred, der Drache. Er erwischte mich achttausendmal, bis ich es hörte: Bevor er Feuer spuckt, bekommt er Schluckauf.','Más arriba vivía Manfred, el dragón. Me pilló ocho mil veces, hasta que lo oí: antes de escupir fuego le entra hipo.'),
(N,'[hiccups]','Hick. Hick. Hick. [shouting] Wusch!','Hip. Hip. Hip. ¡Fuuush!','dragón con hipo'),
(N,'[sad]','Doch nach zwanzig Jahren wusste ich nicht mehr, wie Opas Stimme klingt. Deshalb saß ich vor Manfred und weinte.','Pero a los veinte años ya no recordaba cómo sonaba la voz del abuelo. Por eso me senté delante de Manfred y lloré.','olvida la voz del abuelo'),
(N,'','Er holte tief Luft. [softly] Und legte seinen Flügel um mich.','Él cogió aire. Y me rodeó con su ala.','el dragón lo abraza'),
(N,'[tense]','An der letzten Treppe wartete der Schattenkönig. Er kannte jeden Trick, also ließ ich einfach mein Schwert fallen. [whispers] Er schaute hinterher. Ich nicht.','En la última escalera esperaba el Rey de las Sombras. Se sabía todos los trucos, así que simplemente dejé caer mi espada. Él la siguió con la mirada. Yo no.','deja caer la espada'),
(K,'[exhausted]','„Was bist du?“','«¿Qué eres?»'),
(J,'','„Neun.“','«Nueve años.»','«Neun»'),
(N,'[softly]','Nach vierzig Jahren machte ich die letzte Tür auf. Und da saß es. Das Huhn. [emotional] Ich konnte es nicht besiegen. Also umarmte ich es. Und das zählte.','Cuarenta años después abrí la última puerta. Y allí estaba. La gallina. No fui capaz de vencerla. Así que la abracé. Y contó.','abraza a la gallina'),
(N,'','Oben fiel gerade das letzte Sandkorn.','Arriba caía justo el último grano de arena.'),
(O,'','„Na, wie war das Huhn?“','«¿Y qué tal la gallina?»'),
(N,'[emotional]','Ich bekam kein Wort raus, deshalb hielt ich ihn nur fest. Die Pommes waren noch warm.','No me salían las palabras, por eso solo lo abracé fuerte. Las patatas seguían calientes.','las patatas siguen calientes'),
(N,'[whispers]','Nur eins verriet ich ihm nicht. Ganz klein stand auf dem Schild noch ein Satz. Und wenn der stimmte, würden sie mich holen kommen.','Solo una cosa no le conté. En el cartel, muy pequeñita, había otra frase. Y si era cierta, vendrían a por mí.','MISTERIO: la letra pequeña'),
(N,'[deadpan]','Am nächsten Tag war meine Kraft weg. Ich bekam nicht mal das Gurkenglas auf. [mischievously] Aber mein Kopf war jetzt neunundvierzig.','Al día siguiente ya no tenía fuerza. No podía abrir ni el tarro de pepinillos. Pero mi cabeza tenía ahora cuarenta y nueve años.','no abre los pepinillos'),
(N,'','Also klaute ich Frau Stahl, der besten Ritterin der Stadt, die Mütze, bevor sie blinzeln konnte.','Así que le robé la gorra a la señora Stahl, la mejor caballera de la ciudad, antes de que pudiera pestañear.','roba la gorra'),
(N,'[deadpan]','Zur Strafe gab es Hausaufgaben. Und das heißt hier: Abends kommt dein stärkster Gegner vom Tag zurück. Als Kopie. Und die wollte ihre Mütze wiederhaben.','De castigo, deberes. Y aquí eso significa: por la noche vuelve tu rival más fuerte del día. En copia. Y esa quería recuperar su gorra.','los deberes'),
(N,'[serious]','Drei Jahre ging das gut. Dann flog das Stadttor auf. Hunderte Monster. Und diesmal die echten.','Tres años fue todo bien. Entonces la puerta de la ciudad saltó por los aires. Cientos de monstruos. Y esta vez, los de verdad.','ataque'),
(N,'[tense]','Alle rannten weg. Nur Opa stellte sich vor mich, mit der Pommeszange. [softly] Aber seine Hand zitterte. Also schob ich ihn zur Seite.','Todos huyeron. Solo el abuelo se puso delante de mí, con las pinzas de las patatas. Pero le temblaba la mano, así que lo aparté con cuidado.','el abuelo lo protege'),
(J,'','„Drei Minuten, Opa. Dann bin ich wieder da.“','«Tres minutos, abuelo. Y vuelvo.»'),
(N,'[tense]','Der Ritter hob sein Schwert. Er sah mich. [whispers] Und legte es ganz leise wieder hin.','El caballero levantó la espada. Entonces me vio. Y la volvió a dejar en el suelo muy despacito.','el caballero se rinde'),
(N,'[amazed]','Denn das war der Satz auf dem Schild: Alles, was die Kopien erleben, träumen die echten. [mischievously] Die ganze Armee hatte also vierzig Jahre Albträume. Von mir.','Porque esa era la frase del cartel: todo lo que viven las copias, lo sueñan los de verdad. Así que todo ese ejército tuvo cuarenta años de pesadillas. Conmigo.','GIRO: pesadillas'),
(N,'','Deshalb rannten alle weg. [warmly] Nur ein Huhn rannte zu mir. Direkt in meine Arme.','Por eso huyeron todos. Solo una gallina corrió hacia mí. Directa a mis brazos.','la gallina vuelve'),
(N,'[tense]','Da landete ein Drache auf dem Rathaus. Alle schrien. Ich hörte nur: [hiccups] Hick.','Entonces un dragón aterrizó en el ayuntamiento. Todos gritaron. Pero yo solo oí: hip.'),
(J,'[surprised]','„Manfred?“','«¿Manfred?»'),
(N,'[laughing]','Er wedelte so doll mit dem Schwanz, dass der Kirchturm umfiel.','Meneó la cola con tanta alegría que se cayó la torre de la iglesia.','Manfred mueve la cola'),
(N,'[serious]','Nur der Schattenkönig hatte keine Angst.','Solo el Rey de las Sombras no tenía miedo.'),
(K,'[menacing]','„Hier oben wachst du nicht wieder auf.“','«Aquí arriba no vuelves a despertar.»','solo un intento'),
(N,'[tense]','Und weil er mich aus seinen Träumen kannte, schlug er genau dahin, wo ich immer hinspringe. [whispers] Also blieb ich stehen. Und ließ mein Schwert fallen.','Y como me conocía de sus sueños, golpeó justo donde yo siempre salto. Así que me quedé quieto. Y dejé caer mi espada.','se queda quieto'),
(K,'[laughing]','„Den Trick kenne ich!“','«¡Ese truco ya me lo sé!»'),
(N,'[mischievously]','Deshalb schaute er nicht hin. Und sah auch nicht, wer hinter ihm stand. [hiccups] Hick.','Por eso no miró. Y tampoco vio quién estaba detrás de él. Hip.','Manfred detrás'),
(K,'[nervous]','„Nein.“','«No.»'),
(N,'[hiccups]','Hick.','Hip.'),
(K,'[panicked]','„Nein, nein, nein!“','«¡No, no, no!»'),
(N,'[hiccups]','Hick. [amused] Danach rauchte sogar seine Krone.','Hip. Después le echaba humo hasta la corona.','fuego'),
(N,'[relieved]','Gewonnen! [nervous] Doch dann ging die Sonne unter, und mir fielen die Hausaufgaben ein. Vor mir stand der Schattenkönig. Als Kopie. Dauer: drei Minuten.','¡Había ganado! Pero entonces se puso el sol y me acordé de los deberes. Delante de mí estaba el Rey de las Sombras. En copia. Duración: tres minutos.','los deberes = el rey'),
(J,'[shouting]','„Das stand da letztes Mal auch!“','«¡Eso ponía también la última vez!»'),
(N,'[amused]','Er sah mich an, seufzte und setzte sich hin.','Me miró, suspiró y se sentó.','el rey se sienta'),
(K,'[tired]','„Ich geb auf. Geh schon, deine Pommes werden kalt.“','«Me rindo. Anda, vete, que se te enfrían las patatas.»'),
(N,'[softly]','Opa hatte auf mich gewartet.','El abuelo me había esperado.'),
(O,'[softly]','„Hast du damals eigentlich meine Pommesgabel gefunden? An der Wand?“','«Oye, ¿aquella vez encontraste mi tenedorcito? ¿En la pared?»','GIRO FINAL: era del abuelo'),
(N,'[whispers]','Mir blieb das Herz stehen. Denn die hatte ich nie erwähnt.','Se me paró el corazón. Porque nunca lo había mencionado.'),
(O,'[emotional]','„Links, rechts, links war nie für die Ampel, Oskar. Ich hatte nur gehofft, dass du es nicht brauchst.“','«Izquierda, derecha, izquierda nunca fue por el semáforo, Oskar. Solo esperaba que no te hiciera falta.»','nunca fue por el semáforo'),
(N,'[sad]','Die Pommes waren längst kalt. Wir aßen sie trotzdem.','Las patatas ya estaban frías. Nos las comimos igual.'),
(J,'','„Bleibst du noch kurz sitzen?“','«¿Te quedas un ratito más?»'),
(O,'','„Wie lange?“','«¿Cuánto?»'),
(J,'','„Drei Minuten.“','«Tres minutos.»'),
(N,'[emotional]','Und ich hoffte, dass sie wieder vierzig Jahre dauern.','Y deseé que volvieran a durar cuarenta años.','frase circular'),
]
clean=lambda s:re.sub(r'\s*\[[^\]]+\]\s*',' ',s).strip()
def lineas(k):   # un diálogo por línea; el narrador sigue seguido
    o=[]
    for i,x in enumerate(L):
        t=clean(x[k])
        if i and not x[0] and not L[i-1][0]: o[-1]+=' '+t
        else: o.append(t)
    return '\n'.join(o)+'\n'
de,es=lineas(2),lineas(3); el=[]
for i,x in enumerate(L):
    vuelve = i and L[i-1][0] and not x[0]; fuerte = x[1] in ('[hiccups]','[whispers]','[emotional]','[sad]')
    e = x[1] if (x[0] or fuerte or not vuelve) else ''
    if not x[0] and not vuelve and i and (re.findall(r'\[[^\]]+\]', L[i-1][1]+L[i-1][2]) or [''])[-1] == x[1]: e = ''   # misma emoción seguida: no se repite
    s=' '.join(q for q in (x[0].strip() or ('[normal voice]' if vuelve else ''), '' if e == '[normal voice]' and vuelve else e, x[2]) if q)
    if i and not x[0] and not L[i-1][0]: el[-1]+=' '+s
    else: el.append(s)
el='\n'.join(el)+'\n'
for f,t in (('skript.txt',de),('skript_es.txt',es),('skript_elevenlabs.txt',el)): open(f,'w').write(t)
R=4.28; n=len(de.split()); print(n,'palabras ≈',round(n/R),'s ·',len(el),'caracteres para ElevenLabs')
c=0; ult=0; mx=0; out=[]
for x in L:
    m=len(clean(x[2]).split())
    if len(x)>4: s=(c+m)/R; mx=max(mx,s-ult); ult=s; out.append(f'{s:.0f} {x[4]}')
    c+=m
print('hueco máximo',round(mx,1),'s'); print(' · '.join(out))
