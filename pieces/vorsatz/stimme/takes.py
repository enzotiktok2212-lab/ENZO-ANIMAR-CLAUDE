import sys; from say import say
J=[('1','In dieser Stadt verschwindet jeder, der seinen Neujahrsvorsatz bricht.','nar',.65),('2','Mein Nachbar wollte nie wieder Schokolade essen.','nar',.7),('3','Er schaffte elf Minuten.','nar',.6),('4','Leider hat Papa geschworen, nie wieder zu lügen.','nar',.75),('5','Und dann fragte Mama:','nar',.7),('6','Schmeckt\'s dir, Schatz?','mama',.7),('7','Ähm… köstlich!','papa',.9)]
for sd in range(int(sys.argv[1]),int(sys.argv[2])):
    for n,t,v,ex in J: say(t,v+'.wav',f'tk/{n}_{sd}.wav',ex=ex,seed=sd,temp=.75)
    for n,t,v,ex in []: say(t,'nar2.wav',f'tk/{n}_{sd+50}.wav',ex=ex,seed=sd,temp=.75)
