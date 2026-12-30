# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt spielen wir jeden Abend Fangen. [serious] Und einer ist immer dran. ^[whispers] Wer um Mitternacht noch dran ist, den sieht nie wieder jemand.

[serious] Du darfst jeden fangen. °Nur nicht den, der dich gefangen hat.

[proudly] Mich hat in fünfzehn Jahren nie jemand erwischt. [softly] Doch heute Morgen hat Papa mich umarmt. ^[shocked] Und seitdem leuchtet auf meinem Rücken eine Hand.

[serious] Eine einzige Berührung reicht. Haut auf Stoff, und du bist dran. [amused] Deshalb trägt hier jeder Handschuhe. Unser Zahnarzt bohrt in Boxhandschuhen. ^Verliebte gehen Hand in Hand. Mit einer Grillzange. [laughs] Und mein bester Freund Emre verkauft Umarmungen für einen Euro. Mit Luftmatratze dazwischen.

[curious] Letzten Sommer wollten wir einfach abhauen. Ans Meer. Der Zug fuhr los und hielt. ^[confused] Wieder bei uns. Viermal. [deadpan] Beim vierten Mal hatte die Frau vom Kiosk schon zwei Brezeln fertig. [whispers] °Denn aus dieser Stadt kommt keiner raus.

[mysteriously] Und dann ist da noch er. Langer schwarzer Mantel. Hundert Schlüssel am Gürtel. Wir nennen ihn den Hausmeister. [whispers] ^Wo es klimpert, ist einer dran. [serious] Um Mitternacht holt er ihn ab. Und am nächsten Morgen leuchtet die Hand bei jemand anderem.

[sad] Als ich neun war, war es Mama. Sie hatte vierzehn Stunden Zeit. ^Und sie hat niemanden gefangen. Nicht einen. [softly] Sie zog ihre gelben Handschuhe an, drückte uns ganz fest und ging dem Klimpern hinterher. ^Ihre Tasse steht heute noch auf dem Tisch.

[angry] Ich war so wütend auf sie. Sie hätte doch nur jemanden antippen müssen!

[softly] Seitdem sagt Papa jeden Morgen dasselbe. [warmly] „Sei lieb, Jule.“ [playfully] „Bin ich immer.“ [softly] Dann stoßen wir die Handschuhe aneinander. ^Aber heute hielt er mich fest. Und ließ nicht mehr los. [whispers] °Draußen klimperte es schon.

[nervous] In der Schule wichen plötzlich alle zurück. ^[amused] Unser Mathelehrer kletterte sogar aus dem Fenster. [nervous] Emre drehte mich mit der Luftmatratze um. [scared] „Jule. Wer hat dich angefasst?“

[tense] Auf dem Klo sah ich es im Spiegel. Eine leuchtende Hand. Aber mit nur vier Fingern. [whispers] °Der kleine fehlte.

^[shocked] Den hat Papa vor Jahren an der Kreissäge verloren.

[nervous] Ich rief ihn sofort an. [sad] „Du warst dran. Und du hast es gewusst?“ [whispers] Ich hörte ihn nur atmen. [crying] „Sei lieb, Jule.“ ^[deadpan] Dann legte er auf.

[tense] Um fünf saß der Hausmeister auf unserer Schulschaukel. ^Und winkte mir. [angry] Noch sieben Stunden, um irgendein Leben zu zerstören. °Und ich wusste auch schon, welches.

[serious] Justin. Er hatte mal einen Erstklässler gefangen und wochenlang damit angegeben. [tense] Jetzt stand er in der Dönerbude, mit dem Rücken zu mir. Ich zog den Handschuh aus. Noch ein Schritt. [casually] „Und einen ohne Zwiebeln, bitte. Für meine Oma.“ ^[sighs] Ich zog den Handschuh wieder an.

[whispers] Draußen nahm der Hausmeister den Hut ab. °Vor mir.

[serious] Um neun war jede Tür verriegelt. Nur die alte Frau Krüger saß noch auf ihrer Bank. Sie sah meinen Rücken und hielt mir die nackte Hand hin. [old female voice] ^„Ich bin einundneunzig, Kind. Nimm mich.“ [normal voice] [softly] Ich sah ihre Hand. Dann die zwei Tassen Tee neben ihr. [sad] Ihr Mann holte gerade noch Kekse. [softly] „Gute Nacht, Frau Krüger.“

[tense] Dreiundzwanzig Uhr achtunddreißig. Emre fand mich hinterm Bahnhof. ^[emotional] Ohne Luftmatratze. [determined] „Fang mich. Ich geb’s weiter. Ich bin schnell.“ [amused] „Emre, dich hat mal eine Ente überholt.“ [sad] Er lachte. Aber seine Hand zitterte. Und er zog sie nicht weg.

^[emotional] Da habe ich Mama zum ersten Mal verstanden.

[determined] Nur Papa verstand ich nicht. °Also rannte ich nach Hause.

[tense] Hinter mir klimperte es. Immer schneller. Bei jedem Umdrehen war er eine Laterne näher. [crying] Papa hätte einen Fremden nehmen können. Er hätte Justin nehmen können. ^Er hat mich genommen.

[whispers] Dreiundzwanzig Uhr siebenundfünfzig. Unsere Tür stand weit offen. ^Und daneben mein Rucksack. Fertig gepackt.

[crying] „Papa. Warum ich?“ [serious] Hinter mir knarrte die Treppe. [desperate] „Bitte, Jule. Sag mir, dass du keinen gefangen hast.“ [confused] „Nein. Keinen.“

^[relieved] Und Papa fing an zu lachen. Und zu weinen. Beides gleichzeitig.

[mysteriously] Da griff der Hausmeister in seinen Mantel. °Und gab mir einen gelben Handschuh. [whispers] Mamas Handschuh. Darin steckte ein Zettel. [warmly] ^„Wer keinen fängt, darf raus. Aber verratet es keinem, sonst zählt es nicht. Ich warte am Meer.“ [softly] Papa kannte ihn seit heute Morgen.

[emotional] Er holt die Leute nicht. ^Er lässt sie frei.

[shocked] Und dann begriff ich es. Papa war heute Morgen selbst dran. Er hätte nur bis Mitternacht warten müssen. Dann wäre er jetzt bei ihr. ^[crying] Er hat mir seinen Platz geschenkt.

[desperate] Ich riss den Handschuh runter und drückte ihm die Hand auf die Brust. Nichts. [sad] ^Du darfst jeden fangen. Nur nicht den, der dich gefangen hat.

[warmly] „Irgendwann bin ich wieder dran“, sagte er. „Ich drücke beide Daumen. ^Und die anderen sieben Finger auch.“

[softly] Um Mitternacht drehte sich ein Schlüssel. Es roch nach Salz. [emotional] ^Und da stand Mama. Ohne Handschuhe.'''
clean=re.sub(r'\[[^\]]*\]\s*','',T)
open('skript_elevenlabs.txt','w').write(re.sub('[\\^°]','',T)+'\n')
open('skript.txt','w').write(re.sub('[\\^°]','',clean)+'\n')
w=clean.split(); V=4.25
print(len(w),'palabras ≈',round(len(w)/V),'s')
s=[i/V for i,x in enumerate(w) if '^' in x]; a=[i/V for i,x in enumerate(w) if '^' in x or '°' in x]
g=lambda l:[round(b-a,1) for a,b in zip([0]+l,l+[len(w)/V])]
print('sorpresas',len(s),g(s)); print('todo',len(a),g(a))
