# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt fällt jeden Morgen der Himmel runter. [excited] Entweder du stehst da, wo die Sonne scheint. ^[deadpan] Oder du wirst platt.

[sad] Das hier war gestern noch unser Postauto. ^[deadpan] Heute passt es durch den Briefschlitz.

[serious] Denn unser Himmel ist ein Stein, so groß wie die ganze Stadt. Mit einem einzigen Loch. Und jeden Morgen hat das Loch eine andere Form. [amused] Montag eine Ente. Dienstag eine Rakete. °Mittwoch ein Teddy, dem ein Arm fehlt.

[tense] Stell dir vor, du wachst auf und hast vier Minuten. Siebentausend Leute rennen los. [amused] Und du landest im Entenschnabel. ^[laughs] Neben deinem Mathelehrer. Im Bademantel.

[whispers] Und jede Nacht klopft es da oben. Tock. Tock. Tock. [serious] „Nur Donner“, sagen die Erwachsenen. °[whispers] Aber Donner macht keine Löcher.

[playfully] Einmal malte mein kleiner Bruder Oskar mit Kreide auf den Stein. Den Dackel vom Bäcker. [tense] Drei Beine schaffte er noch, dann hob der Himmel ab. [whispers] Nachts klopfte es. [shocked] ^Und am Morgen standen siebentausend Leute in einem riesigen Dackel. [deadpan] ^Mit drei Beinen.

[whispers] Da oben ist jemand. °Und er schlägt genau das Loch, das wir malen.

[sad] Vor drei Jahren war unser Opa zu langsam. ^Gefunden haben wir nur seine Mütze. [angry] Seitdem hasse ich den, der diese Löcher macht. [tense] Und jetzt wurden sie auch noch kleiner. [serious] Am Donnerstag saß Oskar schon auf meinen Schultern. ^[amused] Und auf Oskar der echte Dackel.

[determined] Also malte ich diesmal nichts. °Ich schrieb: [shouting] „HÖR AUF!“

[softly] In dieser Nacht klopfte es nicht. [proudly] Ich dachte, ich hätte uns gerettet. [shocked] Doch am Morgen kam der Himmel runter. ^Ohne Loch.

[scared] Siebentausend Leute. Und nirgendwo Sonne. Es wurde so dunkel, dass ich Oskar nur noch an der Hand spürte. ^[tense] Und dann klopfte es. Schnell. Wie verrückt. Ein Riss. Ein Lichtstrahl. [shouting] Und ein Stück Himmel krachte auf den Marktplatz! [relieved] Wir passten alle rein. Gestapelt wie Pfandkisten.

[emotional] Da begriff ich es. ^Das Loch will uns nicht töten. Es ist das Einzige, was uns rettet.

[whispers] Aber wer macht so was? Die Ente. So eine saß früher in unserer Badewanne. Die Rakete steht auf Oskars Regal. [shocked] Und den Teddy mit nur einem Arm gibt es genau einmal. ^[whispers] Er liegt in meinem Bett.

[determined] Also sprang ich auf den Stein, bevor er wieder abhob. Er stieg durch die Wolken. Eine Lampe. Ein Hammer. [emotional] Und ein alter Mann ohne Mütze. ^[old male voice] „Du bist aber groß geworden.“

[normal voice] [crying] Opa.

[softly] Er war damals nicht zu langsam. ^Er war der Einzige, der hochgesprungen ist. [serious] Denn das Loch wächst jeden Abend wieder zu. Und einer muss es aufschlagen. Jede Nacht. Sonst wacht da unten keiner mehr auf.

[crying] „Warum hast du nie was gesagt?“ ^[old male voice] „Hab ich doch. Jede Nacht. Dreimal.“

[normal voice] [sad] Dann sah ich seine Hände. Sie zitterten. Deshalb wurden die Löcher kleiner. Und gestern hatte er meine Schrift erkannt. °Er wollte sich nur kurz hinsetzen. ^Zum ersten Mal seit drei Jahren.

[determined] In dieser Nacht nahm ich den Hammer. Diesmal suchte ich die Form aus. Und am Morgen standen unten alle drin. [confused] Keiner verstand sie. °[softly] Nur Oskar. ^[excited] Es war ein Hammer.

[emotional] Er kletterte als Erster hoch. Dann die Bäckerin. Dann mein Mathelehrer. ^[laughs] Immer noch im Bademantel. [excited] Und in dieser Nacht klopfte eine ganze Stadt.

[softly] Der Himmel fällt immer noch, jeden Morgen. Aber das Loch ist jetzt so groß, dass keiner mehr rennen muss. [warmly] Opa schläft wieder zu Hause. Und wenn er nachts dreimal an die Wand klopft... ^[whispers] klopfen siebentausend Leute zurück.'''
clean=re.sub(r'\[[^\]]*\]\s*','',T)
open('skript_elevenlabs.txt','w').write(re.sub('[\\^°]','',T)+'\n')
open('skript.txt','w').write(re.sub('[\\^°]','',clean)+'\n')
w=clean.split(); V=4.25
print(len(w),'palabras ≈',round(len(w)/V),'s')
s=[i/V for i,x in enumerate(w) if '^' in x]; a=[i/V for i,x in enumerate(w) if '^' in x or '°' in x]
g=lambda l:[round(b-a,1) for a,b in zip([0]+l,l+[len(w)/V])]
print('sorpresas',len(s),g(s)); print('todo',len(a),g(a))
