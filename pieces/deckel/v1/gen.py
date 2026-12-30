# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt fällt jeden Morgen der Himmel runter. [excited] Entweder du rennst dahin, wo die Sonne scheint. ^[deadpan] Oder du wirst platt.

[sad] Das hier war Opas Bratwurststand. ^[deadpan] Jetzt verkauft er Flammkuchen.

[serious] Denn unser Himmel ist ein riesiger Stein. Mit einem Loch drin. Und jeden Tag hat das Loch eine andere Form. [amused] Montag eine Ente. Dienstag eine Rakete. °Mittwoch ein Teddy, dem ein Arm fehlt. [serious] Und da müssen wir alle rein. ^Neuntausend Leute.

Eine Minute liegt der Stein da, hüfthoch. Dann steigt er zurück in die Wolken. [whispers] Keiner weiß, wer sich die Formen ausdenkt. °Bis ich aus Versehen selbst eine aussuchte.

[sighs] Und das nur, weil ich nicht malen kann. [playfully] Mein kleiner Bruder Oskar und ich spielen jeden Morgen dasselbe. Ich male, er rät. [curious] „Ein Walross?“ [excited] ^„Nein, warte! Opa!“ [warmly] Er ist der Einzige, der meine Bilder erkennt.

[serious] Doch dann war der Block voll. Also malte ich mit Kreide direkt auf den Stein. Ein Schwein. [tense] Drei Beine schaffte ich noch. °Dann hob der Himmel ab.

[shocked] Und am nächsten Morgen stand die ganze Stadt in einem riesigen Schwein. [nervous] „Oskar, zähl mal die Beine.“ ^[deadpan] „Drei.“

[whispers] Irgendjemand da oben malt mir nach.

[determined] Also schrieb ich ihm eine Nachricht. „STOPP.“ Am nächsten Morgen stand ich im S. Oskar im T. Und Opa brüllte aus dem P. [shouting] „Aus welchem?“ ^[shouting] „Aus dem hinteren!“

[curious] Oskar überlegte. °„Vielleicht kann der da oben gar nicht lesen.“ [excited] Dann hatte er eine Idee. „Mal einen Kreis. So groß wie die ganze Stadt.“ [proudly] Genial. Denn da passen alle rein, ohne zu rennen. Also malte ich den größten Kreis meines Lebens und sagte allen: Morgen dürft ihr ausschlafen.

[softly] Am nächsten Morgen wachte ich auf. ^[scared] Im Schatten.

[shocked] Ich hatte den Kreis nicht ausgemalt! °Das Loch war nur der Rand.

[tense] Und neuntausend Leute lagen noch im Bett. Bei Alarm steht hier keiner mehr auf. ^[mischievously] Aber bei Eis. [excited] Also raste ich mit dem Eisfahrrad durch die ganze Stadt, Musik auf voller Lautstärke. Und alle rannten im Schlafanzug zum Rand.

[scared] Nur ich kam zu spät. Kein Platz mehr. Nicht mal für einen Fuß. Der Stein war schon so tief, dass ich mich ducken musste. [shouting] „Besetzt! Hier ist besetzt!“ ^[emotional] Oskar. Mit aufgeblasenem Schwimmreifen. Er zog den Stöpsel, und ich passte genau rein.

[angry] Da reichte es mir. °„Ich geh da hoch.“ [sad] Oskar hielt meinen Ärmel fest. „Und woher weiß ich, dass du noch lebst?“ ^[softly] „Wie immer. Ich male. Du rätst.“

[mysteriously] Also kletterte ich auf den Stein. Er stieg durch die Wolken. Und hielt an. ^[amazed] In einem Kinderzimmer. So groß wie ein Gebirge.

Da stand eine Ente. Eine Rakete. Und ein Teddy, dem ein Arm fehlte. ^[nervous] Den hatte jemand abgekaut.

[shocked] Wir sind unser Leben lang in Spielzeug gerannt.

[curious] Und da lag ein Malblock, groß wie ein Fußballfeld. Mein Schwein. Mein STOPP. Mein Kreis. [whispers] Was hier gemalt wird, ist morgen unser Loch. [excited] °Und daneben ein roter Knopf: „AUS“.

[scared] Doch dann bewegte sich der Berg hinter mir. ^Er trug einen Strampler.

[laughs] Ein Baby. Deshalb konnte es nicht lesen. [amused] Ich hob die Hand. Es hob die Hand. °Es machte mir einfach alles nach. [serious] Nur seinen Block wollte es nicht hergeben. Nicht für meine Kreide. Also brach ich sie durch. ^[mischievously] Für zwei Kreiden schon.

[determined] Und ich malte unser letztes Loch. [tense] Aber der Knopf war hier oben. Und mein Zuhause da unten. °Wer drückt, kommt nie wieder heim.

[whispers] Also stellte ich mich auf den Stein. Und schlug mit der flachen Hand auf den Boden. [excited] Das Baby machte es nach. ^Genau auf den Knopf.

[tense] Unten rannten alle ins Licht. [shouting] „Opa! Mila lebt!“ [confused] „Woher weißt du das?“ [excited] „Das ist ihr Schwein!“ [sad] „Das hatten wir doch schon.“ ^[emotional] „Ja. Aber jetzt hat es vier Beine.“

[softly] Der Stein kam runter. Und blieb liegen. Für immer.

[warmly] Am nächsten Morgen war der Himmel zum ersten Mal einfach nur blau. °Und quer darüber hatte jemand mit Kreide gemalt. Ein Mädchen auf einem Schwein. ^[laughs] Fast so schlecht wie ich.'''
clean=re.sub(r'\[[^\]]*\]\s*','',T)
open('skript_elevenlabs.txt','w').write(re.sub('[\\^°]','',T)+'\n')
open('skript.txt','w').write(re.sub('[\\^°]','',clean)+'\n')
w=clean.split(); V=4.25
print(len(w),'palabras ≈',round(len(w)/V),'s')
s=[i/V for i,x in enumerate(w) if '^' in x]; a=[i/V for i,x in enumerate(w) if '^' in x or '°' in x]
g=lambda l:[round(b-a,1) for a,b in zip([0]+l,l+[len(w)/V])]
print('sorpresas',len(s),g(s)); print('todo',len(a),g(a))
