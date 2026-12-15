#!/usr/bin/env python3
"""Build voice/voice.wav, voice/words.json and src/words.js from voice/script.txt.

  python3 tools/words.py temp                 # provisional German voice (Piper, thorsten) — only to time the cuts
  python3 tools/words.py align <audio file>   # the real ElevenLabs voice: faster-whisper word times, matched to the script

Every shot in src/head.html is anchored to a word INDEX of voice/script.txt, so a new voice re-times the whole video.
"""
import difflib, json, os, re, subprocess, sys, wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRATCH = os.environ.get('SCRATCH', '/tmp/claude-0/s/717757636413/scratchpad')
SCRIPT = open(os.path.join(ROOT, 'voice/script.txt'), encoding='utf-8').read()
TOKENS = SCRIPT.split()
PUNCT = re.compile(r'[.,!?:;…»]$')


def norm(w):
    return re.sub(r'[^0-9a-zäöüß]', '', w.lower())


def groups(words):
    g, n, chars = 0, 0, 0
    for i, w in enumerate(words):
        if i and (n >= 3 or chars + len(w['w']) > 20 or PUNCT.search(words[i - 1]['w'])):
            g, n, chars = g + 1, 0, 0
        w['g'] = g; n += 1; chars += len(w['w']) + 1
    return words


def temp():
    """Piper, sentence by sentence; word times spread over each sentence by length."""
    from piper import PiperVoice
    voice = PiperVoice.load(os.path.join(SCRATCH, 'piper/de_DE-thorsten-high.onnx'))
    sents, cur = [], []
    for i, t in enumerate(TOKENS):
        cur.append(i)
        if re.search(r'[.!?…]»?$|:$', t): sents.append(cur); cur = []
    if cur: sents.append(cur)
    rate = voice.config.sample_rate
    pcm, words, t = b'', [], 0.15
    pcm += b'\0\0' * int(rate * 0.15)
    for s in sents:
        text = ' '.join(TOKENS[i] for i in s).replace('«', '').replace('»', '')
        audio = b''.join(ch.audio_int16_bytes for ch in voice.synthesize(text))
        dur = len(audio) / 2 / rate
        # trim the model's own lead/tail silence estimate (~0.1 s each)
        lead, tail = 0.08, 0.12
        span = max(0.2, dur - lead - tail)
        w8 = [len(norm(TOKENS[i])) + 2 for i in s]; tot = sum(w8); acc = 0
        for i, k in zip(s, w8):
            words.append({'w': TOKENS[i], 't0': round(t + lead + span * acc / tot, 3), 't1': round(t + lead + span * (acc + k) / tot, 3)}); acc += k
        pcm += audio; t += dur
        gap = 0.32 if TOKENS[s[-1]].endswith(':') else 0.22
        pcm += b'\0\0' * int(rate * gap); t += gap
    pcm += b'\0\0' * int(rate * 0.4)
    raw = os.path.join(SCRATCH, 'temp-voice.wav')
    with wave.open(raw, 'wb') as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(rate); f.writeframes(pcm)
    # a little faster, like the series (the real voice will replace this)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-filter:a', 'atempo=1.08', '-ar', '44100', os.path.join(ROOT, 'voice/voice.wav')], check=True)
    for w in words: w['t0'] = round(w['t0'] / 1.08, 3); w['t1'] = round(w['t1'] / 1.08, 3)
    return words


def align(audio):
    from faster_whisper import WhisperModel
    wav = os.path.join(ROOT, 'voice/voice.wav')
    if os.path.abspath(audio) != os.path.abspath(wav): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', audio, '-ac', '1', '-ar', '44100', wav], check=True)
    model = WhisperModel(os.environ.get('WHISPER', 'medium'), device='cpu', compute_type='int8')
    import numpy as np
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, np.int16).astype(np.float32) / 32768, language='de', word_timestamps=True, initial_prompt=SCRIPT[:800])
    heard = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    a, b = [norm(t) for t in TOKENS], [norm(h[0]) for h in heard]
    times = [None] * len(TOKENS)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size): times[blk.a + k] = heard[blk.b + k][1:]
    # fill the words whisper heard differently: spread them between their known neighbours
    i = 0
    while i < len(TOKENS):
        if times[i] is None:
            j = i
            while j < len(TOKENS) and times[j] is None: j += 1
            t0 = times[i - 1][1] if i else 0.0
            t1 = times[j][0] if j < len(TOKENS) else t0 + 0.35 * (j - i)
            for k in range(i, j):
                u0, u1 = (k - i) / (j - i), (k - i + 1) / (j - i)
                times[k] = (t0 + (t1 - t0) * u0, t0 + (t1 - t0) * u1)
            i = j
        else: i += 1
    return [{'w': t, 't0': round(a0, 3), 't1': round(a1, 3)} for t, (a0, a1) in zip(TOKENS, times)]


def write(words, src):
    words = groups(words)
    json.dump(words, open(os.path.join(ROOT, 'voice/words.json'), 'w'), ensure_ascii=False, indent=0)
    dur = round(words[-1]['t1'] + 0.7, 2)
    with open(os.path.join(ROOT, 'src/words.js'), 'w', encoding='utf-8') as f:
        f.write(f'// the narration, word by word ({src}); g = caption group. Written by tools/words.py.\n')
        f.write('const WORDS = ' + json.dumps(words, ensure_ascii=False) + ';\n')
        f.write(f'const DURATION = {dur};\nconst NFRAMES = Math.round(DURATION * FPS);\nconst LOOP_T = NFRAMES / FPS;\n')
    meta = json.load(open(os.path.join(ROOT, 'piece.json')))
    meta['format']['duration'] = dur; meta['format']['frames'] = round(dur * meta['format']['fps'])
    json.dump(meta, open(os.path.join(ROOT, 'piece.json'), 'w'), ensure_ascii=False, indent=2)
    print(f'{len(words)} words, {dur} s')


if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'temp'
    if mode == 'temp': write(temp(), 'provisional Piper voice — replace with the ElevenLabs one: tools/words.py align <file>')
    else: write(align(sys.argv[2]), 'faster-whisper on ' + os.path.basename(sys.argv[2]) + ', matched to voice/script.txt')
