# Guion de «knochen»: única fuente. «^» = sorpresa (≤9 s), «°» = mini-gancho o duda; entre los dos, algo cada 5–7 s.
# python3 gen.py → skript.txt, skript_es.txt, skript_elevenlabs.txt y huecos
import re
P = [
("[mysteriously] In dieser Stadt läutest du an deinem achtzehnten Geburtstag eine von vier Glocken. [excited] Denn jede ruft ^einen legendären Meister. Und der macht dich zum Helden.",
 "En esta ciudad, el día que cumples dieciocho tocas una de cuatro campanas. Porque cada una llama a un maestro legendario. Y él te convierte en héroe."),
("[excited] Die goldene ruft die Blitzreiterin. Bei ihr ^reitest du auf Gewittern. [serious] Die blaue ruft den Eisschmied. Sein Schwert friert sogar Feuer ein. Die graue ruft den Bergkönig. Seine Schüler werden hart wie Stein. [amused] Einer hat es übertrieben. ^Er steht jetzt im Park. Die Tauben lieben ihn.",
 "La dorada llama a la Jinete del Rayo. Con ella cabalgas tormentas. La azul llama al Herrero de Hielo. Su espada congela hasta el fuego. La gris llama al Rey de la Montaña. Sus alumnos se vuelven duros como la piedra. Uno se pasó. Ahora está en el parque. Las palomas lo adoran."),
("[whispers] Und dann ist da noch die vierte. Rostig und voller Spinnweben. [mysteriously] Sie ruft den Knochenhirten. ^Er weckt tote Tiere. [deadpan] °Seit dreihundert Jahren hat sie keiner geläutet.",
 "Y luego está la cuarta. Oxidada y llena de telarañas. Llama al Pastor de Huesos. Despierta a animales muertos. Hace trescientos años que nadie la toca."),
("[serious] Ich schon.",
 "Yo sí."),
("[confused] Sie machte ^keinen Ton. [laughs] Und die ganze Stadt lachte. [mocking] „Willst du dein Leben lang Knochen ausgraben?“ [amused] Sogar der Eisschmied lachte. Und der lacht nie, ^weil ihm sonst der Bart abbricht.",
 "No hizo ningún ruido. Y toda la ciudad se rio. «¿Quieres pasarte la vida desenterrando huesos?» Hasta el Herrero de Hielo se rio. Y él no se ríe nunca, porque se le rompe la barba."),
("[softly] °Warum ich sie geläutet habe, sagte ich keinem. Ich hielt nur den alten Ball in meiner Tasche fest.",
 "Por qué la toqué no se lo dije a nadie. Solo apreté la vieja pelota que llevaba en el bolsillo."),
("[nervous] Dann wurde es still. Denn ^hinter mir stand er. Drei Meter groß. Er legte mir die Hand auf die Schulter. [deep voice] „Dreihundert Jahre“, sagte er. ^„Und ich hab nicht aufgeräumt.“",
 "Entonces se hizo el silencio. Porque detrás de mí estaba él. Tres metros de alto. Me puso la mano en el hombro. «Trescientos años», dijo. «Y yo sin recoger la casa.»"),
("[mysteriously] Unter dem Friedhof lagen sie: ^tausend Bestien. Säbelzahntiger. Mammuts. Ein Drache, so lang wie eine Straße. [deep voice] „Besieg ihre Geister, dann gehorchen dir ihre Knochen.“",
 "Bajo el cementerio estaban: mil bestias. Tigres dientes de sable. Mamuts. Un dragón tan largo como una calle. «Vence a sus espíritus y sus huesos te obedecerán.»"),
("[suspicious] Komisch war nur: Jede Bestie trug ^ein Halsband. Mit dem Wappen unserer Stadt. [nervous] „Wer legt einem Monster ein Halsband um?“ [deep voice] °„Frag mich das nach dem Turnier.“ [whispers] Und er schaute weg.",
 "Solo había algo raro: todas llevaban un collar. Con el escudo de nuestra ciudad. «¿Quién le pone un collar a un monstruo?» «Pregúntamelo después del torneo.» Y apartó la mirada."),
("[tense] Drei Monate lang kämpfte ich. Der Tiger warf mich vierzigmal um. [amused] Das Mammut ^setzte sich auf mich. Beim Mittagessen. Aber jede Nacht gehorchte mir ein Geist mehr.",
 "Luché durante tres meses. El tigre me tumbó cuarenta veces. El mamut se me sentó encima. Mientras comía. Pero cada noche me obedecía un espíritu más."),
("[whispers] Nur einen habe ich nie gesehen. Denn manchmal klingelte da unten im Dunkeln ^ein Glöckchen. Und immer, wenn ich hinlief, war da nichts. [deep voice] °„Den kannst du nicht besiegen“, sagte der Hirte. „Den nicht.“",
 "Solo a uno no lo vi nunca. Porque a veces, allí abajo, en la oscuridad, sonaba un cascabel. Y siempre que corría hacia él, no había nada. «A ese no puedes vencerlo», dijo el Pastor. «A ese no.»"),
("[excited] Dann kam das Turnier. Zehntausend Zuschauer. [amused] Auf meiner Tribüne saß genau einer. Er hatte sich extra gekämmt. ^Er hat gar keine Haare.",
 "Y llegó el torneo. Diez mil espectadores. En mi grada había exactamente uno. Se había peinado para la ocasión. Y no tiene pelo."),
("[tense] Mein erster Gegner kam ^auf einem Blitz geritten. Ich legte nur die Hand in den Sand. Da brach der Boden auf, und mein Tiger ^stieg heraus. [shouting] Der Blitz traf ihn genau in die Brust! [deadpan] Und flog hinten wieder raus. Denn zwischen Rippen ist nun mal ^viel Platz.",
 "Mi primer rival llegó cabalgando un rayo. Yo solo puse la mano en la arena. Entonces se abrió el suelo y salió mi tigre. ¡El rayo le dio de lleno en el pecho! Y le salió por detrás. Es que entre costillas hay mucho sitio."),
("[mischievously] Dann tippte ihm der Tiger von hinten auf die Schulter. [laughs] Er landete ^in der Zuckerwatte. [shocked] Die Blitzreiterin sprang auf: [shouting] „Unmöglich! Den habe ich ^vor vierhundert Jahren getötet!“ [proud] °Und das war erst mein kleinster.",
 "Entonces el tigre le tocó el hombro por detrás. Acabó en el algodón de azúcar. La Jinete del Rayo se levantó de un salto: «¡Imposible! ¡A ese lo maté yo hace cuatrocientos años!» Y ese era solo el más pequeño."),
("[serious] Die Nächste war aus Stein. Keiner hatte sie je ^auch nur einen Zentimeter bewegt. [mischievously] Also versuchte ich es gar nicht erst. Mein Riesenmaulwurf grub einfach unter ihr durch. [deadpan] Sie stand immer noch. ^Nur sechs Meter tiefer.",
 "La siguiente era de piedra. Nadie la había movido jamás ni un centímetro. Así que ni lo intenté. Mi topo gigante cavó por debajo de ella. Seguía de pie. Solo que seis metros más abajo."),
("[normal voice] Jetzt lachte keiner mehr. Dann rief ein kleines Mädchen: [childlike] „Mama, warum trägt das Monster ^unser Wappen?“ [whispers] Zehntausend Menschen sahen hin. °Und die drei Meister wurden blass. [shouting] „Das Turnier ist vorbei!“",
 "Ya no se reía nadie. Entonces gritó una niña pequeña: «Mamá, ¿por qué ese monstruo lleva nuestro escudo?» Diez mil personas miraron. Y los tres maestros palidecieron. «¡Se acabó el torneo!»"),
("[serious] Da stand der Knochenhirte auf. [deep voice] ^„Es waren nie Monster. Sie haben diese Stadt bewacht. Aber eine Stadt mit Wächtern ^braucht keine Helden. Also haben die drei sie getötet. In einer Nacht. Im Schlaf.“ [shocked] „Warum hast du nie etwas gesagt?“ [deep voice][sad] ^„Es hat ja nie einer geläutet.“",
 "Entonces se levantó el Pastor de Huesos. «Nunca fueron monstruos. Protegían esta ciudad. Pero una ciudad con guardianes no necesita héroes. Así que ellos tres los mataron. En una noche. Mientras dormían.» «¿Por qué nunca dijiste nada?» «Es que nunca llamó nadie.»"),
("[tense] Da griffen sie an. ^Alle drei. Gegen mich. [shouting] Ein Blitz, und mein Tiger zerfiel! Ein Schlag, und mein Mammut war Staub! [sad] Und mein Drache gefror mitten im Flug und ^zersprang in tausend Stücke.",
 "Entonces atacaron. Los tres. Contra mí. ¡Un rayo, y mi tigre se deshizo! ¡Un golpe, y mi mamut era polvo! Y mi dragón se congeló en pleno vuelo y se rompió en mil pedazos."),
("[whispers] Ich lag im Sand. Ich hatte nichts mehr. °Nur der alte Ball rollte mir aus der Tasche. Ins Dunkle. [long pause] Dann klingelte ^ein Glöckchen. [long pause] [softly] Und der Ball ^kam zurück.",
 "Estaba tirado en la arena. No me quedaba nada. Solo la vieja pelota, que se me salió del bolsillo. Hacia la oscuridad. Entonces sonó un cascabel. Y la pelota volvió."),
("[emotional] In einer winzigen Schnauze aus Knochen. [sad] ^Krümel. Mein Hund. Ich war neun, als er starb. Nur seinetwegen habe ich geläutet. [softly] Alle anderen musste ich besiegen. ^Er kam von allein.",
 "En un hociquito de huesos. Krümel (Miga). Mi perro. Yo tenía nueve años cuando murió. Solo por él toqué la campana. A todos los demás tuve que vencerlos. Él vino solo."),
("[laughs] Der Eisschmied lachte so laut, dass ihm ^der Bart abbrach. [mocking] „Das ist deine letzte Bestie?“ [serious] Krümel bellte. Einmal. [whispers] °Und unter der ganzen Stadt fing es an zu beben.",
 "El Herrero de Hielo se rio tan fuerte que se le rompió la barba. «¿Esa es tu última bestia?» Krümel ladró. Una vez. Y bajo toda la ciudad empezó a temblar."),
("[warmly] Denn Krümel war neun Jahre lang da unten gewesen. Und er hatte ^Freunde gefunden. [excited] Alle tausend! [emotional] Diesmal hatte sie keiner besiegt. Sie kamen freiwillig. Und sie stellten sich ^vor die Menschen. Genau wie früher.",
 "Porque Krümel llevaba nueve años allí abajo. Y había hecho amigos. ¡Los mil! Esta vez nadie los había vencido. Vinieron porque quisieron. Y se pusieron delante de la gente. Igual que antes."),
("[amused] Die drei Meister ^rennen heute noch. Und vor der vierten Glocke stehen sie jetzt Schlange. [softly] Die meisten ^mit einer leeren Leine in der Hand.",
 "Los tres maestros siguen corriendo. Y ante la cuarta campana ahora hay cola. La mayoría, con una correa vacía en la mano."),
("[warmly] Und ja: Ich grabe jetzt mein Leben lang Knochen aus. [amused] Denn Krümel vergräbt sie. [laughs] Meistens ^seine eigenen.",
 "Y sí: me paso la vida desenterrando huesos. Porque Krümel los entierra. Casi siempre, los suyos."),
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
