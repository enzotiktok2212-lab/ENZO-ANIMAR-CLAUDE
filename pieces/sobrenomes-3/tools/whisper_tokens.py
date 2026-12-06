# Word start times of voice/voice.wav with faster-whisper (local "small" model) -> voice/tokens.json [(" word", t)],
# the input tools/align_words.py expects. Run from voice/. Model: /home/user/whisper-small/model (or WHISPER_MODEL).
import subprocess, json, os, numpy as np
from faster_whisper import WhisperModel
pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'voice.wav', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
m = WhisperModel(os.environ.get('WHISPER_MODEL', 'small'), device='cpu', compute_type='int8', download_root='/tmp/claude-0/s/947553769797/scratchpad/wc')
segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), language='pt', word_timestamps=True, beam_size=5, initial_prompt=open('script.txt').read())
out = []
for s in segs:
    for w in s.words: out.append([' ' + w.word.strip(), round(w.start, 3)])
json.dump(out, open('tokens.json', 'w'), ensure_ascii=False)
print(len(out), 'words')
