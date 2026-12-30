# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt gilt: Wenn sich am Himmel ein Tor öffnet, [tense] °muss jemand rein, bevor etwas rauskommt.

[scared] Beim Tor von heute war schon eine Hand draußen. ^Aus Stein. Und größer als unser Hochhaus.

[serious] Zum Glück haben wir die Jäger. Hinter ihrem Rücken schweben Schwerter. Je mehr, desto stärker. [impressed] Unser Hauptmann Viktor hat sechzig.

[embarrassed] Ich habe eins. ^Und nicht mal ein ganzes. [deadpan] Damit kriege ich keine Dose Ravioli auf.

[serious] Ich heiße Felix und trage nur die Rucksäcke. °Trotzdem gehe ich durch jedes Tor. [sad] Denn vor sieben Jahren ging Papa durch so eins. „Bin zum Abendessen zurück“, sagte er. ^[whispers] Sein Teller steht immer noch auf dem Tisch.

[excited] Viktor schlug die Hand mit einem Hieb ab. Dann gingen wir rein.

[whispers] Drinnen saßen hundert Riesen. Und alle sahen uns an. ^[scared] Dem größten fehlte eine Hand.

[tense] Hinter uns knallte das Tor zu. Der Riese hob einen Finger. ^[deep giant voice] „Einer bleibt. Die anderen dürfen gehen.“

[normal voice] [softly] Hanna trat vor. Sie war die Einzige, die je mit mir redete. [tense] Doch Viktor riss sie zurück. °Dann sah er mich an. ^[cold male voice] „Ein Stück vermisst keiner.“

[normal voice] [shocked] Er stieß mich nach vorn. Und alle rannten. [sad] Sechzig Schwerter. ^Und keins blieb bei mir.

[shouting] Die Faust des Riesen kam runter! [scared] Ich hielt nur noch mein Stück hoch. ^[whispers] Und die Faust blieb stehen. Direkt über meiner Nase.

[tense] Denn mein Stück zitterte. Und mit ihm der ganze Tempel. °Ich sah nach oben. ^[amazed] Da hing ein Schwert, so groß wie ein Berg. [whispers] Nur die Spitze fehlte.

[emotional] Mein Schwert war nie kaputt. ^Es war die Spitze.

[amazed] Da knieten hundert Riesen nieder. Vor dem Jungen mit den Rucksäcken.

[deep giant voice] „Endlich“, [normal voice] sagte der größte. ^[deep giant voice] „Meine Hand sollte nur dich holen. °Dein Papa hält nicht mehr lange durch.“

[normal voice] [crying] Hinter ihm stand Papa. Mit dem Rücken hielt er ein riesiges Tor zu. ^Seit sieben Jahren. [softly] Er sah mich an und lächelte. ^[tired male voice] „Felix. Es wird heute etwas später.“

[normal voice] [whispers] Und von der anderen Seite drückte etwas dagegen.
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
