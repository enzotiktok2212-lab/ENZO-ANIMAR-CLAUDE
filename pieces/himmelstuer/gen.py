# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt geht manchmal am Himmel eine Tür auf. [tense] °Dann muss einer rein, bevor etwas rauskommt.

[scared] Heute war schon eine Hand draußen. ^Aus Stein. Und größer als unsere Schule.

[serious] Wer reingeht, schließt die Tür von innen ab. Danach fällt der Schlüssel vom Himmel. ^[whispers] Der Mensch nie.

[serious] Kommandant Falk sammelt diese Schlüssel. Vierundsechzig Stück schweben hinter seinem Rücken. Deshalb salutiert vor ihm sogar der Bürgermeister. [deep male voice] „Alles Freiwillige“, [normal voice] °sagt Falk.

[embarrassed] Ich habe auch einen. ^Einen halben. [deadpan] Damit kriege ich nicht mal unseren Briefkasten auf.

[sad] Er fiel mir vor sieben Jahren direkt vor die Füße. °An dem Tag, als meine große Schwester Lotte durch die Tür ging. Sie war zwölf. Ich war fünf. [tense] Sieben Jahre lang war er eiskalt. ^Aber heute Morgen glühte er.

[determined] Seit Lotte weg ist, trage ich Falks Leuten die Butterbrote hinterher. Denn nur so komme ich nah genug an die Tür. [softly] Und Mama schmiert jedes Mal eins zu viel. °Ohne Rinde. So mochte es Lotte.

[tense] Heute stand Falk ganz oben auf der Feuerwehrleiter. [deep male voice] „Einer muss rein.“ [normal voice] [amused] Alle schauten auf ihre Schuhe. ^Der Bürgermeister hatte plötzlich Rücken. [serious] Falk zählte seine Leute. Mich zählte er nicht mit. ^[shocked] Und genau deshalb schubste er mich.

[whispers] °Da wusste ich, wie freiwillig die anderen waren.

[shouting] Ich fiel! ^[confused] Aber nach oben. [scared] Mitten in die Steinhand. Sie schloss sich. Ich kniff die Augen zu. ^[surprised] Und dann setzte sie mich ab. Vorsichtig. Wie ein rohes Ei.

[amazed] Vor mir saß ein Riese. Und er wollte gar nicht raus. ^[laughs] Er hielt uns nur die Tür auf.

[amazed] Denn hinter ihm standen vierundsechzig Menschen. ^[deadpan] Ordentlich in einer Schlange. [whispers] °Und ganz vorn stand noch ein Mädchen.

[crying] Lotte.

[confused] Aber sie war nicht neunzehn. ^Sie war immer noch zwölf. Genau wie ich.

[softly] Sie sah mich an und fragte: ^[young girl voice] „Hast du meinen Bruder gesehen? Er ist fünf. Und er hat Angst allein.“

[normal voice] [crying] Ich brachte kein Wort raus. Also gab ich ihr das Butterbrot. Sie suchte die Rinde. Da war keine. ^[young girl voice] [whispers] „Mats?“

[normal voice] [amazed] Eine Minute hier drin ist ein Jahr da draußen. °Für Lotte war ich erst seit sieben Minuten allein.

[tense] Dann rieselte Staub von der Tür. Draußen sägte jemand. ^[shocked] Falk. Am Daumen des Riesen! [serious] Denn vierundsechzig Zeugen durften nie nach Hause kommen. [scared] °Und für jede Minute von uns hatte er ein ganzes Jahr.

[urgently] Ich rannte zum Schloss. Da steckte etwas drin. ^[whispers] Ein halber Schlüssel.

[young girl voice] „Der ist nicht von allein abgebrochen“, [normal voice] sagte Lotte. ^[young girl voice] [mischievously] „Das war ich. Damit die Tür nie ganz zugeht. Und die andere Hälfte habe ich dir runtergeworfen.“

[normal voice] [tense] Noch drei Zentimeter Daumen. Noch zwei. Noch einer. ^[whispers] Klick.

[excited] Die Tür flog auf. ^Und Falks Schlüssel flogen los! Einer nach dem anderen. Zurück zu den Leuten, denen sie gehörten. Vierundsechzig. Dreißig. Null. [deadpan] ^Falk stand auf seiner Leiter. Mit einer Säge in der Hand. Und vierundsechzig Freiwilligen vor der Nase.

[softly] Unten auf dem Marktplatz stand Mama. °Ihre Haare waren grau. [sad] Denn ich war drei Minuten weg gewesen. [emotional] In der Hand hielt sie zwei Butterbrote. ^Jeden Tag. Drei Jahre lang.

[warmly] In dieser Stadt geht immer noch manchmal am Himmel eine Tür auf. [mysteriously] °Und jedes Mal kommt etwas raus. Eine Hand. Aus Stein. Größer als unsere Schule. ^[amused] Sie will nur ihr Butterbrot. [softly] Ohne Rinde.
'''
el=re.sub(r'[\^°]','',T); tx=re.sub(r'\[[^\]]*\]\s*','',el)
open('skript.txt','w').write(tx); open('skript_elevenlabs.txt','w').write(el)
t=re.sub(r'\[[^\]]*\]\s*','',T); w=0; S=[0]; G=[0]
for tok in t.split():
    if '^' in tok: S.append(w/4.2); G.append(w/4.2)
    if '°' in tok: G.append(w/4.2)
    w+=1
f=lambda L:max((b-a,round(a)) for a,b in zip(L,L[1:]+[w/4.2]))
print(w,'palabras',round(w/4.2),'s |',len(S)-1,'sorpresas, mayor hueco',f(S),'| con ganchos',f(G))
