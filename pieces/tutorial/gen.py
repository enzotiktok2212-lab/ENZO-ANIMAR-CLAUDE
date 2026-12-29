# fuente única del guion v3: (voz, etiqueta, alemán, español, *sorpresa opcional*) → skript.txt, skript_es.txt, skript_elevenlabs.txt
import re
N=''; O='[old man] '; K='[deep voice] '; J='[boy voice] '; B='[cheeky boy] '; F='[female voice] '
L=[
(N,'[excited]','In dieser Stadt bekommt jedes Kind zum neunten Geburtstag ein Tutorial. Es dauert drei Minuten.','En esta ciudad, cada niño recibe un tutorial al cumplir nueve años. Dura tres minutos.'),
(N,'[serious]','Meins dauerte vierzig Jahre.','El mío duró cuarenta años.','40 años'),
(N,'[amused]','Dabei ist es babyleicht: Du rutschst runter, besiegst ein Huhn und kriegst eine Medaille. Weil ich trotzdem Angst hatte, kaufte Opa mir Pommes.','Y eso que es facilísimo: bajas por el tobogán, vences a una gallina y te dan una medalla. Como aun así tenía miedo, el abuelo me compró patatas fritas.','una gallina'),
(O,'[warmly]','„Drei Minuten, Oskar. Dann sind die noch warm. Und denk dran: links, rechts, links.“','«Tres minutos, Oskar. Seguirán calientes. Y recuerda: izquierda, derecha, izquierda.»'),
(N,'','Das sagt er sonst nur an der Ampel.','Eso normalmente solo lo dice en el semáforo.'),
(N,'[tense]','Also rutschte ich los. Doch mitten in der Kurve brach die Rutsche durch, und ich fiel am Huhn vorbei. Neun Stockwerke tiefer.','Así que me lancé. Pero en plena curva el tobogán se partió y pasé de largo a la gallina. Nueve pisos más abajo.','el tobogán se rompe'),
(N,'','Auf meinem Schild stand: Besiege ein Huhn. Aber ich fand nur eine Feder, und die war größer als ich.','En mi cartel ponía: «Vence a una gallina». Pero solo encontré una pluma, y era más grande que yo.'),
(N,'[whispers]','Denn sie steckte auf einem Helm. Und der Helm stand auf.','Porque estaba clavada en un casco. Y el casco se levantó.','el casco se levanta'),
(N,'[serious]','Ein Schlag, und ich wachte wieder am Anfang auf. Jedes Mal. Nur mein Kopf vergaß nichts.','Un golpe, y volví a despertar en el principio. Cada vez. Solo mi cabeza no olvidaba nada.'),
(N,'[amazed]','Deshalb merkte ich beim siebzehnten Mal: Er schlägt immer links, rechts, links. Wie an der Ampel!','Por eso, a la decimoséptima vez, me di cuenta: siempre golpea izquierda, derecha, izquierda. ¡Como en el semáforo!','el consejo del semáforo funciona'),
(N,'[deadpan]','Nach einem Jahr besiegte ich ihn. Aber er zählte nicht, weil er kein Huhn war.','Al cabo de un año lo vencí. Pero no contaba, porque no era una gallina.'),
(N,'[mysteriously]','Und hinter ihm hatte jemand eine kleine Pommesgabel in die Wand geritzt. Hier unten?','Y detrás de él alguien había grabado en la pared un tenedorcito de patatas fritas. ¿Aquí abajo?','MISTERIO: el tenedor en la pared'),
(N,'[normal voice]','Im dritten Jahr lernte ich, Funken zu machen. Zum Glück, denn ein Stockwerk höher war es stockdunkel. Und dort wohnte Manfred, der Drache.','Al tercer año aprendí a hacer chispas. Por suerte, porque un piso más arriba estaba totalmente oscuro. Y allí vivía Manfred, el dragón.','el dragón en la oscuridad'),
(N,'','Er erwischte mich achttausendmal, bis ich es hörte: Bevor er Feuer spuckt, bekommt er Schluckauf.','Me pilló ocho mil veces, hasta que lo oí: antes de escupir fuego le entra hipo.'),
(N,'[hiccups]','Hick. Hick. Hick. [shouting] Wusch!','Hip. Hip. Hip. ¡Fuuush!','dragón con hipo'),
(N,'[sad]','Doch nach zwanzig Jahren wusste ich nicht mehr, wie Opas Stimme klingt. Deshalb saß ich vor Manfred und weinte.','Pero a los veinte años ya no recordaba cómo sonaba la voz del abuelo. Por eso me senté delante de Manfred y lloré.','olvida la voz del abuelo'),
(N,'','Er holte tief Luft. [softly] Und legte seinen Flügel um mich.','Él cogió aire. Y me rodeó con su ala.','el dragón lo abraza'),
(N,'[amused]','Seitdem liefen die anderen Monster vor uns weg. Dabei waren sie nur Kopien. Die echten lebten draußen, weit hinter den Bergen.','Desde entonces los demás monstruos huían de nosotros. Y eso que solo eran copias. Los de verdad vivían fuera, muy lejos, detrás de las montañas.','los monstruos huyen'),
(N,'[tense]','An der letzten Treppe wartete der Schattenkönig. Er kannte jeden Trick, also ließ ich einfach mein Schwert fallen. [whispers] Er schaute hinterher. Ich nicht.','En la última escalera esperaba el Rey de las Sombras. Se sabía todos los trucos, así que simplemente dejé caer mi espada. Él la siguió con la mirada. Yo no.','deja caer la espada'),
(K,'[exhausted]','„Was bist du?“','«¿Qué eres?»'),
(J,'','„Neun.“','«Nueve años.»','«Neun»'),
(N,'[softly]','Nach vierzig Jahren machte ich die letzte Tür auf. Und da saß es. Das Huhn. [emotional] Ich konnte es nicht besiegen. Also umarmte ich es. Und das zählte.','Cuarenta años después abrí la última puerta. Y allí estaba. La gallina. No fui capaz de vencerla. Así que la abracé. Y contó.','abraza a la gallina'),
(N,'','Oben waren genau drei Minuten vergangen.','Arriba habían pasado exactamente tres minutos.','arriba solo 3 minutos'),
(O,'','„Na, wie war das Huhn?“','«¿Y qué tal la gallina?»'),
(N,'[emotional]','Ich bekam kein Wort raus, deshalb hielt ich ihn nur fest. Die Pommes waren noch warm.','No me salían las palabras, por eso solo lo abracé fuerte. Las patatas seguían calientes.','las patatas siguen calientes'),
(N,'[whispers]','Nur eins verriet ich ihm nicht. Ganz klein stand auf dem Schild noch ein Satz. Und wenn der stimmte, würden sie mich holen kommen.','Solo una cosa no le conté. En el cartel, muy pequeñita, había otra frase. Y si era cierta, vendrían a por mí.','MISTERIO: la letra pequeña'),
(N,'[sad]','Am nächsten Tag war alles weg: meine Kraft, mein Schwert, mein Feuer. Auf meiner Medaille stand: Stufe eins.','Al día siguiente todo había desaparecido: mi fuerza, mi espada, mi fuego. En mi medalla ponía: nivel uno.','nivel uno'),
(B,'[laughing]','„Eins? Ich hab drei! Hast du dich vor dem Huhn versteckt?“','«¿Uno? ¡Yo tengo tres! ¿Te escondiste de la gallina?»','se burlan de él'),
(N,'[mischievously]','Aber mein Kopf war jetzt neunundvierzig. Und das merkte zuerst Frau Stahl, die beste Ritterin der Stadt.','Pero mi cabeza tenía ahora cuarenta y nueve años. Y la primera en notarlo fue la señora Stahl, la mejor caballera de la ciudad.'),
(F,'[confident]','„Wer mir die Mütze klaut, hat keine Hausaufgaben!“','«¡Quien me robe la gorra no tiene deberes!»'),
(N,'[tense]','Ich war viel zu langsam. Deshalb schaute ich nur auf ihre Füße. Linke Ferse hoch. Jetzt!','Yo era demasiado lento. Por eso solo le miré los pies. Talón izquierdo arriba. ¡Ahora!'),
(J,'[innocently]','„Meinen Sie die hier?“','«¿Se refiere a esta?»','ya tiene la gorra'),
(N,'','Danach sollte jeder eine Flamme machen. Ich schaffte nur einen Funken. Also drückte ich ihn zusammen, so klein wie ein Sandkorn.','Después cada uno tenía que hacer una llama. A mí solo me salió una chispa. Así que la apreté hasta dejarla pequeña como un grano de arena.'),
(F,'[panicked]','„Oskar, leg das sofort weg!“','«¡Oskar, suelta eso ahora mismo!»'),
(N,'[deadpan]','Am Nachmittag bestellte die Schule eine neue Wand.','Por la tarde, la escuela encargó una pared nueva.','el agujero en la pared'),
(N,'','Deshalb bekam ich doch Hausaufgaben. Und das heißt hier: Abends kommt dein stärkster Gegner vom Tag zurück. Als Kopie. Und die wollte ihre Mütze wiederhaben.','Por eso al final sí tuve deberes. Y aquí eso significa: por la noche vuelve tu rival más fuerte del día. En copia. Y esa quería recuperar su gorra.','los deberes'),
(N,'[proudly]','Drei Jahre später stand ich im Finale des Stadtturniers. Opa verkaufte Pommes in der ersten Reihe.','Tres años después estaba en la final del torneo de la ciudad. El abuelo vendía patatas en la primera fila.'),
(N,'[tense]','Da flog das Stadttor auf. Hunderte Monster. Und diesmal die echten.','Entonces la puerta de la ciudad saltó por los aires. Cientos de monstruos. Y esta vez, los de verdad.','ataque'),
(N,'','Alle rannten weg. Nur Opa stellte sich vor mich, mit der Pommeszange. Aber seine Hand zitterte. Also schob ich ihn zur Seite.','Todos huyeron. Solo el abuelo se puso delante de mí, con las pinzas de las patatas. Pero le temblaba la mano, así que lo aparté con cuidado.','el abuelo lo protege'),
(J,'','„Drei Minuten, Opa. Dann bin ich wieder da.“','«Tres minutos, abuelo. Y vuelvo.»'),
(N,'[excited]','Die ersten griffen an. Links, rechts, links. [deadpan] Vierzig Jahre, und keiner hatte das repariert.','Los primeros atacaron. Izquierda, derecha, izquierda. Cuarenta años, y nadie había arreglado eso.','siguen con el mismo fallo'),
(N,'[tense]','Dann hob der große Ritter sein Schwert. Er sah mich. [whispers] Und legte es ganz leise wieder hin.','Entonces el gran caballero levantó la espada. Me vio. Y la volvió a dejar en el suelo muy despacito.','el caballero se rinde'),
(N,'[amazed]','Denn das war der Satz auf dem Schild: Alles, was die Kopien erleben, träumen die echten Monster. [mischievously] Die ganze Armee hatte also vierzig Jahre Albträume. Von mir.','Porque esa era la frase del cartel: todo lo que viven las copias, lo sueñan los monstruos de verdad. Así que todo ese ejército tuvo cuarenta años de pesadillas. Conmigo.','GIRO: pesadillas'),
(N,'','Deshalb rannten alle weg. Nur ein Huhn rannte mir in die Arme.','Por eso huyeron todos. Solo una gallina corrió a mis brazos.','la gallina vuelve'),
(B,'[scared]','„Oskar, warum haben die Angst vor dir?“','«Oskar, ¿por qué te tienen miedo?»'),
(J,'[innocently]','„Keine Ahnung.“','«Ni idea.»'),
(N,'[amused]','Na gut. Ein bisschen Ahnung.','Bueno. Un poco de idea.','«un poco de idea»'),
(N,'[tense]','Da landete ein Drache auf dem Rathaus und holte tief Luft. Alle schrien. Ich hörte nur: [hiccups] Hick.','Entonces un dragón aterrizó en el ayuntamiento y cogió aire. Todos gritaron. Yo solo oí: hip.','aterriza el dragón'),
(J,'[surprised]','„Manfred?“','«¿Manfred?»'),
(N,'[warmly]','Er legte seinen Flügel um mich. [amused] Und wedelte so doll mit dem Schwanz, dass der Kirchturm umfiel.','Me rodeó con su ala. Y meneó la cola con tanta alegría que se cayó la torre de la iglesia.','Manfred lo reconoce'),
(N,'[serious]','Doch plötzlich wurde es mitten am Tag Nacht. Der Schattenkönig.','Pero de repente, en pleno día, se hizo de noche. El Rey de las Sombras.','noche en pleno día'),
(K,'[menacing]','„Hier oben wachst du nicht wieder auf.“','«Aquí arriba no vuelves a despertar.»'),
(N,'','Diesmal hatte ich also nur einen Versuch. Und weil er mich aus seinen Träumen kannte, schlug er genau dahin, wo ich immer hinspringe. [whispers] Also blieb ich stehen. Und ließ mein Schwert fallen.','Así que esta vez solo tenía un intento. Y como me conocía de sus sueños, golpeó justo donde yo siempre salto. Así que me quedé quieto. Y dejé caer mi espada.','se queda quieto'),
(K,'[laughing]','„Den Trick kenne ich!“','«¡Ese truco ya me lo sé!»'),
(N,'','Deshalb schaute er nicht hin. Und sah auch nicht, wer hinter ihm stand. [hiccups] Hick.','Por eso no miró. Y tampoco vio quién estaba detrás de él. Hip.','Manfred detrás'),
(K,'[nervous]','„Nein.“','«No.»'),
(N,'[hiccups]','Hick.','Hip.'),
(K,'[panicked]','„Nein, nein, nein!“','«¡No, no, no!»'),
(N,'[hiccups]','Hick. [excited] Manfreds Feuer und mein kleiner Funke brannten zusammen ein Loch in die Nacht. Und die Sonne kam zurück.','Hip. El fuego de Manfred y mi pequeña chispa abrieron juntos un agujero en la noche. Y volvió el sol.','agujero en la noche'),
(K,'[exhausted]','„Du lässt mich leben?“','«¿Me dejas vivir?»'),
(J,'','„Klar. Ich hab Opa was versprochen.“','«Claro. Le prometí una cosa al abuelo.»','lo perdona'),
(N,'','Also zog er mit seiner Armee ab. [nervous] Doch dann wurde es Abend, und mir fielen die Hausaufgaben ein. Vor mir stand der Schattenkönig. Als Kopie. Dauer: drei Minuten.','Así que se marchó con su ejército. Pero entonces llegó la noche y me acordé de los deberes. Delante de mí estaba el Rey de las Sombras. En copia. Duración: tres minutos.','los deberes = el rey'),
(J,'[shouting]','„Das stand da letztes Mal auch!“','«¡Eso ponía también la última vez!»'),
(N,'','Er sah mich an, seufzte und setzte sich hin.','Me miró, suspiró y se sentó.','el rey se sienta'),
(K,'','„Ich geb auf. Geh schon, deine Pommes werden kalt.“','«Me rindo. Anda, vete, que se te enfrían las patatas.»'),
(N,'','Opa hatte auf mich gewartet.','El abuelo me había esperado.'),
(O,'[softly]','„Hast du damals eigentlich meine Pommesgabel gefunden? Ganz unten, an der Wand?“','«Oye, ¿aquella vez encontraste mi tenedorcito? ¿Abajo del todo, en la pared?»','GIRO FINAL: era del abuelo'),
(N,'[whispers]','Mir blieb das Herz stehen. Opa war auch dort gewesen.','Se me paró el corazón. El abuelo también había estado allí.'),
(O,'','„Links, rechts, links war nie für die Ampel, Oskar. Ich hatte nur gehofft, dass du es nicht brauchst.“','«Izquierda, derecha, izquierda nunca fue por el semáforo, Oskar. Solo esperaba que no te hiciera falta.»','nunca fue por el semáforo'),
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
