# Guion de «knochen»: única fuente. «^» = sorpresa (≤9 s), «°» = mini-gancho o duda; entre los dos, algo cada 5–7 s.
# python3 gen.py → skript.txt, skript_es.txt, skript_elevenlabs.txt y huecos
import re
P = [
("[mysteriously] In dieser Stadt läutest du mit achtzehn eine von vier Glocken. [excited] Drei machen dich ^zum Helden. [whispers] Die vierte ^weckt die Toten.",
 "En esta ciudad, a los dieciocho tocas una de cuatro campanas. Tres te convierten en héroe. La cuarta despierta a los muertos."),
("[excited] Läutest du Gold, reitest du auf Blitzen. Läutest du Blau, friert dein Schwert sogar Feuer ein. Läutest du Grau, ^wird deine Haut zu Stein. [amused] Einer hat es übertrieben. Er steht jetzt im Park. ^Die Tauben lieben ihn.",
 "Si tocas la dorada, cabalgas rayos. Si tocas la azul, tu espada congela hasta el fuego. Si tocas la gris, tu piel se vuelve piedra. Uno se pasó. Ahora está en el parque. Las palomas lo adoran."),
("[mischievously] °Du hättest Gold genommen. Jeder nimmt Gold. [whispers] An der vierten hingen seit dreihundert Jahren nur Spinnweben. [serious] ^Bis ich kam.",
 "Tú habrías elegido la dorada. Todos eligen la dorada. En la cuarta, desde hacía trescientos años, solo había telarañas. Hasta que llegué yo."),
("[tense] Ich zog am Seil. [confused] ^Kein Ton. [laughs] Die ganze Stadt lachte. [mocking] „Willst du dein Leben lang Knochen ausgraben?“ [amused] Sogar der Eisschmied lachte, der Held der blauen Glocke. Und der lacht nie, ^weil ihm sonst der Bart abbricht.",
 "Tiré de la cuerda. Ni un sonido. Toda la ciudad se rio. «¿Quieres pasarte la vida desenterrando huesos?» Hasta se rio el Herrero de Hielo, el héroe de la campana azul. Y él no se ríe nunca, porque se le rompe la barba."),
("[softly] °Warum ich geläutet hatte, sagte ich keinem. Ich drückte nur den alten Ball in meiner Tasche.",
 "Por qué la había tocado no se lo dije a nadie. Solo apreté la vieja pelota de mi bolsillo."),
("[nervous] Dann hörten alle auf zu lachen. Denn ^hinter mir stand er. Der Knochenhirte. Drei Meter groß. Er beugte sich zu mir runter: [deep voice] „Endlich Besuch. ^Und ich hab nicht aufgeräumt.“",
 "Entonces todos dejaron de reír. Porque detrás de mí estaba él. El Pastor de Huesos. Tres metros de alto. Se agachó hacia mí: «Por fin una visita. Y yo sin recoger la casa.»"),
("[mysteriously] Unter dem Friedhof lagen ^hundert Bestien. Säbelzahntiger. Mammuts. Ein Drache, so lang wie eine Straße. [deep voice] „Besieg ihre Geister, dann gehorchen dir ihre Knochen.“",
 "Bajo el cementerio había cien bestias. Tigres dientes de sable. Mamuts. Un dragón tan largo como una calle. «Vence a sus espíritus y sus huesos te obedecerán.»"),
("[suspicious] Komisch war nur: Jedes Monster trug ^ein Halsband. Mit dem Wappen unserer Stadt. [nervous] „Wer hat ihnen die umgelegt?“ [whispers] Er schaute weg. [deep voice] °„Frag mich nach dem Turnier.“",
 "Solo había algo raro: todos los monstruos llevaban un collar. Con el escudo de nuestra ciudad. «¿Quién se los puso?» Apartó la mirada. «Pregúntamelo después del torneo.»"),
("[tense] Der Tiger warf mich vierzigmal um. [amused] Das Mammut ^setzte sich auf mich. Beim Mittagessen. [proud] Nach drei Monaten gehorchten mir neunundneunzig. [whispers] °Einer fehlte.",
 "El tigre me tumbó cuarenta veces. El mamut se me sentó encima. Mientras comía. A los tres meses me obedecían noventa y nueve. Faltaba uno."),
("[whispers] Ich hörte ihn nur. Nachts, im Dunkeln, ^ein Glöckchen. Und immer, wenn ich hinlief, war da nichts. [deep voice] „Den kannst du nicht besiegen“, sagte der Hirte. [softly] °Und zum ersten Mal klang er traurig.",
 "Solo lo oía. De noche, en la oscuridad, un cascabel. Y siempre que corría hacia él, no había nada. «A ese no puedes vencerlo», dijo el Pastor. Y por primera vez sonó triste."),
("[excited] Zum Turnier kamen zehntausend Zuschauer. [amused] Für mich kam genau einer. Er hatte sich extra gekämmt. ^Er hat gar keine Haare.",
 "Al torneo fueron diez mil espectadores. A verme a mí, exactamente uno. Se había peinado para la ocasión. Y no tiene pelo."),
("[shouting] „Verliert der Junge, ^schmelzen wir seine Glocke ein!“ [scared] Mir wurde schlecht. Denn ohne die Glocke würde ich ihn nie wiedersehen. [whispers] °Wen, das wusste hier keiner.",
 "«¡Si el chico pierde, fundiremos su campana!» Se me revolvió el estómago. Porque sin la campana no volvería a verlo nunca. A quién, eso aquí no lo sabía nadie."),
("[tense] Mein erster Gegner ritt auf einem Blitz. Ich legte die Hand in den Sand, und mein Tiger ^brach aus dem Boden. [shouting] Der Blitz traf ihn mitten in die Brust! [deadpan] Und flog hinten wieder raus. Zwischen Rippen ist eben ^viel Platz.",
 "Mi primer rival cabalgaba un rayo. Puse la mano en la arena y mi tigre salió del suelo. ¡El rayo le dio en pleno pecho! Y le salió por detrás. Es que entre costillas hay mucho sitio."),
("[mischievously] Dann tippte der Tiger ihm auf die Schulter. [laughs] Er landete ^in der Zuckerwatte. [shocked] Seine Meisterin sprang auf: [shouting] „Unmöglich! Den habe ich ^vor vierhundert Jahren getötet!“ [proud] °Und das war erst mein kleinster.",
 "Entonces el tigre le tocó el hombro. Acabó en el algodón de azúcar. Su maestra se levantó de un salto: «¡Imposible! ¡A ese lo maté yo hace cuatrocientos años!» Y ese era solo el más pequeño."),
("[serious] Die Nächste war aus Stein. Keiner hatte sie je einen Zentimeter bewegt. [mischievously] Ich auch nicht. Mein Riesenmaulwurf grub einfach unter ihr durch. [deadpan] ^Jetzt steht sie sechs Meter tiefer.",
 "La siguiente era de piedra. Nadie la había movido jamás ni un centímetro. Yo tampoco. Mi topo gigante cavó por debajo. Ahora está seis metros más abajo."),
("[proud] Ich hatte gewonnen. [serious] Doch da rief ein kleines Mädchen: [childlike] „Mama, warum trägt das Monster ^unser Wappen?“ [whispers] Zehntausend Menschen wurden still. °Und die drei Helden wurden blass.",
 "Había ganado. Pero entonces gritó una niña pequeña: «Mamá, ¿por qué ese monstruo lleva nuestro escudo?» Diez mil personas se callaron. Y los tres héroes palidecieron."),
("[serious] Der Hirte stand auf. [deep voice] ^„Es waren nie Monster. Sie haben euch bewacht. Aber wer Wächter hat, ^braucht keine Helden. Also haben die drei sie getötet. Im Schlaf.“ [shocked] „Warum hast du nie was gesagt?“ [deep voice][sad] ^„Es hat ja nie einer geläutet.“",
 "El Pastor se levantó. «Nunca fueron monstruos. Os protegían. Pero quien tiene guardianes no necesita héroes. Así que esos tres los mataron. Mientras dormían.» «¿Por qué nunca dijiste nada?» «Es que nunca llamó nadie.»"),
("[tense] Da griffen sie an. Alle drei. ^Gegen mich. [shouting] Blitz! Faust! Eis! [sad] Neunundneunzig Bestien. Fünfzig. Zehn. ^Keine.",
 "Entonces atacaron. Los tres. Contra mí. ¡Rayo! ¡Puño! ¡Hielo! Noventa y nueve bestias. Cincuenta. Diez. Ninguna."),
("[whispers] Ich lag im Sand. Ich hatte nur noch den alten Ball. Mit letzter Kraft warf ich ihn. °Nicht auf sie. Ins Dunkle. [long pause] ^Ein Glöckchen. [long pause] [softly] Und der Ball ^kam zurück.",
 "Estaba tirado en la arena. Solo me quedaba la vieja pelota. Con mis últimas fuerzas, la lancé. No contra ellos. A la oscuridad. Un cascabel. Y la pelota volvió."),
("[emotional] In einer winzigen Schnauze aus Knochen. [sad] ^Krümel. Mein Hund. Ich war neun, als er starb. [softly] Besiegen konnte ich ihn nie. ^Ich musste nur den Ball werfen.",
 "En un hociquito de huesos. Krümel (Miga). Mi perro. Yo tenía nueve años cuando murió. Vencerlo nunca pude. Solo tenía que lanzarle la pelota."),
("[laughs] Der Eisschmied lachte, ^bis ihm der Bart abbrach. [mocking] „Das ist deine letzte Bestie?“ [serious] Krümel bellte. Einmal. [whispers] Und unter der ganzen Stadt ^brüllte es zurück.",
 "El Herrero de Hielo se rio hasta que se le rompió la barba. «¿Esa es tu última bestia?» Krümel ladró. Una vez. Y bajo toda la ciudad le respondió un rugido."),
("[warmly] Denn neun Jahre war er da unten gewesen. Und er hatte ^Freunde gefunden. [excited] Alle neunundneunzig standen wieder auf. [emotional] Diesmal hatte sie keiner besiegt. Und sie stellten sich ^vor die Menschen. Genau wie früher.",
 "Porque llevaba nueve años allí abajo. Y había hecho amigos. Los noventa y nueve volvieron a levantarse. Esta vez no los había vencido nadie. Y se pusieron delante de la gente. Igual que antes."),
("[amused] Die drei Helden ^rennen heute noch. Und vor der vierten Glocke stehen sie jetzt Schlange. [softly] Fast jeder ^mit einer leeren Leine in der Hand. [whispers] °Du weißt, wen du rufen würdest.",
 "Los tres héroes siguen corriendo. Y ante la cuarta campana ahora hay cola. Casi todos, con una correa vacía en la mano. Tú sabes a quién llamarías."),
("[warmly] Und ja: Ich grabe jetzt mein Leben lang Knochen aus. [amused] Krümel vergräbt sie. [laughs] Meistens ^seine eigenen.",
 "Y sí: me paso la vida desenterrando huesos. Krümel los entierra. Casi siempre, los suyos."),
]
lim = lambda s: re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', s).replace('^', '').replace('°', '')).strip()
open('skript.txt', 'w').write('\n\n'.join(lim(d) for d, _ in P) + '\n')
open('skript_es.txt', 'w').write('\n\n'.join(e for _, e in P) + '\n')
open('skript_elevenlabs.txt', 'w').write('\n\n'.join(d.replace('^', '').replace('°', '') for d, _ in P) + '\n')
V = 4.25; W = []; A = []
for d, _ in P:
    for w in re.sub(r'\[[^\]]*\]', '', d).split():
        if re.search('[\\^°]', w): A.append((len(W) / V, re.sub('[„“.,!?:]', '', w)))
        W.append(w)
fin = len(W) / V; S = [a for a in A if a[1][0] == '^']
def g(L): L = [(0, '')] + L + [(fin, 'FIN')]; return sorted(((round(b[0] - a[0], 1), b[1], round(b[0])) for a, b in zip(L, L[1:])), reverse=True)
print(len(W), 'palabras ≈', round(fin), 's |', len(S), 'sorpresas, huecos mayores', g(S)[:5], '|', len(A) - len(S), 'ganchos; juntos', g(A)[:6])
