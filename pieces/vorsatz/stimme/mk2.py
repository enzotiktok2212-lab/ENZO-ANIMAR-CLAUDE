from say import say
for sd in range(4): say("Schmeckt's dir, Schatz?",'mama2.wav',f'tk/8_{sd}.wav',ex=.95,seed=sd+10,temp=.85)
for sd in range(2): say("Ähm… köstlich!",'papa.wav',f'tk/7_{sd+4}.wav',ex=1.0,seed=sd+20,temp=.8)
