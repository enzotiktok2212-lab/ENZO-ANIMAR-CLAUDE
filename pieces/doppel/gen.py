# Fuente del guion. ^ = sorpresa, ° = mini-gancho. Genera skript.txt y skript_elevenlabs.txt y mide los huecos.
import re
T='''[mysteriously] In dieser Stadt dürft ihr nur zusammen sein, wenn ihr denselben Doppelbuchstaben im Namen habt.

[happy] Otto und Lotte haben beide zwei T. Also teilen sie sich alles. ^[amused] Sogar das Gebiss. [serious] Paul liebte Anna. Deshalb schrieb er sich heimlich ein N dazu. ^[deadpan] Jetzt wohnt er in Bielefeld.

[proudly] Ich heiße Timm. Mit zwei M. °[softly] Und in der ganzen Stadt passt nur ein einziges Mädchen zu mir. Emma.

[warmly] Sie hat vier Tage nach mir Geburtstag und nennt mich deshalb Opa. ^[laughs] Und wenn sie lacht, klingt sie wie eine Möwe. Die echten antworten sogar. [softly] Wir zwei waren uns immer sicher. °[serious] Bis Montag.

[excited] Denn mit sechzehn wird dein Name in die Brücke gemeißelt. Für immer. Die ganze Stadt schaute zu. [tense] Der Steinmetz öffnete das Geburtenbuch und schlug zu. T. I. M. ^[shocked] Dann packte er den Meißel ein.

[nervous] „Da fehlt noch eins“, sagte ich. [serious] Er riss meine Seite heraus und gab sie mir. „Hier nicht.“

^[sad] Da ließ Emma meine Hand los. Nicht, weil sie wollte. Weil sie musste.

[serious] „Am Freitag ist Emma dran. Hast du dein M bis dahin nicht, steht ein anderer neben ihr.“ ^[annoyed] Der andere hieß Tommy. Und er hatte schon Blumen gekauft.

[determined] Aber ein Buchstabe läuft nicht einfach weg. Also musste ihn jemand vergessen haben. °[whispers] Dachte ich.

[indignant] „Natürlich zwei M!“, rief Mama am Dienstag. „Ich hab’s der Hebamme doch zugeschrien!“ [suspicious] „Was genau hast du geschrien?“ ^[shouting] „Na, MMMMM!“

[mysteriously] Deshalb stieg ich am Mittwoch auf den Leuchtturm. Dort bin ich geboren, denn in jener Nacht stand die ganze Stadt unter Wasser. Der Wärter hielt meine Seite vor die große Lampe. °[whispers] Und plötzlich sah ich es. Hinter dem M war ein Schatten. Noch ein M.

[shocked] Niemand hatte es vergessen. ^Jemand hatte es ausradiert.

[old man voice] „In dieser Nacht lagen hier oben zwei Babys“, sagte der Wärter. „Eins warst du.“ [nervous] „Und das andere?“ °[old man voice] „Das weiß nur Gerda.“

[normal voice] Gerda war die Hebamme. Am Donnerstag zeigte ich ihr das Blatt, und sie wurde blass. ^[old female voice] „Such nicht weiter, Junge. Sonst nimmst du es jemandem weg.“ [normal voice] Dann schloss sie die Tür.

[tense] Also hatte jemand mein M. Jemand in meinem Alter. °[angry] Und mir fiel nur einer ein. T, O, M, M, Y.

[shouting] „Er hat mein M!“, rief ich am Freitag vor der ganzen Stadt. ^[deadpan] Tommy zeigte seinen Ausweis. „Ich bin aus Bielefeld.“

[sad] Damit war es vorbei. „Tut mir leid, Emma. Ich passe nicht zu dir.“

[tense] Der Steinmetz schlug ihre Seite auf. Da riss Emma ihm das Buch aus der Hand. Und den Stift gleich mit. ^[determined] „Dann streiche ich eben eins von meinen. Dann haben wir beide nur eins.“

[tense] Sie setzte den Stift an. °Und erstarrte. [whispers] „Timm. ^Es sind drei.“

[shocked] E. M. M. M. A.

[whispers] Keiner sagte ein Wort. °Nur ganz hinten fing jemand an zu weinen. Gerda.

[old female voice] [emotional] „Emma kam in derselben Nacht wie du. Viel zu früh. Klein wie ein Brot. ^Und ganz still. Ich hatte nur noch eine trockene Decke, also legte ich sie zu dir. Da hast du nach ihrer Hand gegriffen. °Und sie hat geschrien. ^Wie eine Möwe.“

[old female voice] [softly] „Erst nach vier Tagen habe ich mich getraut, ihren Namen einzutragen. Und damit sie bleibt, gab ich ihr eins von deinen M. ^Doppelt hält besser, sagt man. Aber sie brauchte dreifach.“

[serious] Der Steinmetz räusperte sich. „Das M gehört dir, Timm. Willst du es zurück?“

^[softly] „Nein. Sie soll es behalten.“

°[sad] „Dann dürft ihr nicht zusammen sein.“

[curious] Da zählte Emma an ihren Fingern. „Drei von mir. Eins von ihm. Macht vier. Also zwei für jeden.“ ^[laughs] Und dann lachte sie, und alle Möwen antworteten. [softly] „Es fehlt keins. °Solange wir zusammen sind.“'''
clean=re.sub(r'\[[^\]]*\]\s*','',T)
open('skript_elevenlabs.txt','w').write(re.sub('[\\^°]','',T)+'\n')
open('skript.txt','w').write(re.sub('[\\^°]','',clean).replace('Emmmma','Emmma')+'\n')
w=clean.split(); V=4.25
print(len(w),'palabras ≈',round(len(w)/V),'s')
s=[i/V for i,x in enumerate(w) if '^' in x]; a=[i/V for i,x in enumerate(w) if '^' in x or '°' in x]
g=lambda l:[round(b-a,1) for a,b in zip([0]+l,l+[len(w)/V])]
print([(round(i/V),w[i]) for i in range(len(w)) if '^' in w[i]]); print('sorpresas',len(s),g(s)); print('todo',len(a),g(a))
