# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt gehört ihr zusammen, wenn ihr denselben Doppelbuchstaben im Namen habt.

[happy] Anna hat zwei N. Hannes auch. Sie teilen sich einen Regenschirm. [amused] Otto hat zwei T. Lotte auch. ^Sie teilen sich ein Gebiss. [deadpan] Leon hat nichts doppelt. ^Leon hat einen Hamster.

[proudly] Ich heiße Timm. T, I, M, M. °[softly] Und in der ganzen Stadt gibt es nur ein einziges Mädchen mit zwei M. Emma.

[warmly] Gemerkt haben wir es mit fünf. Bei Buchstabensuppe. ^Wir griffen beide nach demselben M.

[happy] Emma tunkt Pommes in Vanilleeis. Sie ist genau einen Tag jünger und nennt mich deshalb Opa. ^[laughs] Und wenn sie lacht, klingt sie wie eine Möwe. [amused] Die echten antworten ihr.

[proudly] Uns gehört ein altes Ruderboot. Vorne steht: MM. Bei uns gab es nie einen Zweifel. °[serious] Bis Montag.

[casually] Am Montag wollte ich nur meinen Bootsführerschein beantragen. Dafür brauchte ich meine Geburtsurkunde. ^Mama fand sie im Raclettegerät.

[tense] Der Mann im Namensamt hob den Stempel. °Und ließ ihn oben. [suspicious] „Junge, wie schreibst du dich?“ [confused] „T, I, M, M.“ [serious] „Hier nicht.“ Er drehte das Blatt um. T. I. M. ^[shocked] Danach kam nichts mehr.

[nervous] Ich schaute sogar auf der Rückseite nach. ^[sad] Fünfzehn Jahre lang hatte ich meinen eigenen Namen falsch geschrieben.

[serious] Mittags wusste es die ganze Stadt. Um drei kniete ein Mann vor unserem Boot und kratzte ein M ab. ^[deadpan] Er gab es mir in einer Tüte mit.

[sad] Emma stand am Steg. Sie lachte nicht. ^Sogar die Möwen waren still. [softly] „Es ist doch nur ein M.“ [emotional] „Aber es war unseres.“

[serious] Das Amt gab mir Zeit bis Freitag. Ohne zweites M wären wir getrennt. ^[annoyed] Und für Emma hatten sie schon Ersatz. Er hieß Tommy. Und er hatte einen Roller.

[determined] Aber ein Buchstabe läuft nicht einfach weg. °Also musste ihn jemand verloren haben.

[curious] Am Dienstag fragte ich Mama. [indignant] „Natürlich zwei M! Ich hab’s der Hebamme doch zugeschrien!“ [suspicious] „Was genau hast du geschrien?“ ^[shouting] „Na, MMMMM!“

[mysteriously] Am Mittwoch stieg ich auf den Leuchtturm. Ganz oben liegen die alten Akten. °[whispers] Denn dort kommt das Wasser nicht hin. [normal voice] Der Wärter aß gerade ein Fischbrötchen. [old man voice] „In welcher Nacht bist du geboren?“ [normal voice] Ich sagte es ihm. ^[whispers] Er hörte auf zu kauen.

[old man voice] „Die Sturmflut. Das Wasser stand bis zur Türklinke. Kein Strom. Nur eine einzige Hebamme. Und zwei Babys.“ [shocked] „Zwei?“ ^[old man voice] „Zwei. Eins links vom Kanal, eins rechts. Sie ist die ganze Nacht hin und her gerudert. Mit einer Laterne und einem einzigen Bleistift. In einem kleinen grünen Boot.“

^[whispers] Unser Boot ist grün.

[normal voice] Am Donnerstag fand ich sie. Hebamme Gerda, dreiundachtzig. ^Sie hielt meine Urkunde so nah, dass ihre Nase darauf lag. [old female voice] „Das ist meine Schrift. Ach, ich war so müde. Deine Mutter schrie: MMM! ^Und ich dachte noch: Das hab ich doch längst geschrieben.“ [sad] „Haben Sie aber nicht.“ [old female voice] °„Doch, Junge. Irgendwo hab ich’s hingeschrieben.“

[whispers] Irgendwo. In dieser Nacht konnte ich nicht schlafen. ^Und drüben, auf der anderen Seite vom Kanal, brannte auch noch Licht. Bei Emma.

[tense] Freitag. Die ganze Stadt war da. ^Tommy hatte Blumen dabei. Die Richterin hielt den Stempel schon in der Hand. [serious] „Timm“, sagte sie. „Verzeihung. Tim.“ ^[sad] Man hörte keinen Unterschied. Es tat trotzdem weh.

[serious] „Hast du dein M gefunden?“ [sad] Ich schüttelte den Kopf. „Tut mir leid, Emma. Ich passe nicht mehr zu dir.“

[determined] Da knallte Emma ihre eigene Urkunde auf den Tisch. Und schnappte sich den Stift. ^„Dann streiche ich eben eins von meinen. Dann haben wir beide nur eins.“

°[shouting] „Halt!“ [tense] Die Richterin beugte sich über das Blatt. [suspicious] „Emma. Wann bist du geboren?“ [confused] „In der Sturmflut. Kurz nach Mitternacht. Wieso?“

^[whispers] Mir stellten sich alle Haare auf. Zwei Babys. Eine Hebamme. Ein Bleistift.

[tense] Ganz langsam drehte sie das Blatt um. E. M. M. °Ich beugte mich vor. [shocked] M. ^Es waren drei.

[amazed] „Emmmma“, las die Richterin vor. [normal voice] In der ersten Reihe packte Gerda ihre Stulle aus. ^[old female voice] „Sag ich doch. Irgendwo hab ich’s hingeschrieben.“

[emotional] Eine Woche lang hatte ich mein M gesucht. Dabei hatte Emma es die ganze Zeit. ^[softly] Sie trägt es für mich, seit wir auf der Welt sind.

[amused] Tommy schenkte die Blumen Leons Hamster.

[serious] „Rechtlich gehört dieses M ihm“, sagte die Richterin. „Möchtest du es zurückgeben?“

[softly] Emma sah auf das Blatt. Dann zu mir. ^[laughs] Und dann lachte sie wie eine Möwe. Und draußen antworteten alle.

[softly] Sie faltete das Blatt zusammen und steckte es ein. ^[playfully] „Nein. Das M gibt es nur mit mir zusammen.“'''
clean=re.sub(r'\[[^\]]*\]\s*','',T)
open('skript_elevenlabs.txt','w').write(re.sub('[\\^°]','',T)+'\n')
open('skript.txt','w').write(re.sub('[\\^°]','',clean).replace('Emmmma','Emmma')+'\n')
w=clean.split(); V=4.25
print(len(w),'palabras ≈',round(len(w)/V),'s')
s=[i/V for i,x in enumerate(w) if '^' in x]; a=[i/V for i,x in enumerate(w) if '^' in x or '°' in x]
g=lambda l:[round(b-a,1) for a,b in zip([0]+l,l+[len(w)/V])]
print([(round(i/V),w[i]) for i in range(len(w)) if '^' in w[i]]); print('sorpresas',len(s),g(s)); print('todo',len(a),g(a))
