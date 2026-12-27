# whisper-small (sherpa-onnx) on every speech run of voice/vo.wav: python3 tools/asr_runs.py <model dir> [min gap in 10 ms]
import sys, wave, numpy as np, sherpa_onnx
from multiprocessing import Pool
M = sys.argv[1]; G = int(sys.argv[2]) if len(sys.argv) > 2 else 11
def load(p): w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768, w.getframerate()
x, sr = load('voice/vo.wav'); y, _ = load(sys.argv[3] if len(sys.argv) > 3 else 'voice/vo16.wav'); hop = sr // 100; n = len(x) // hop
sil = 20 * np.log10(np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, 1) + 1e-12)) < -38
runs = []; i = 0; st = None; q = 0
for i in range(n):
    if not sil[i]:
        if st is None: st = i
        q = 0; last = i
    elif st is not None:
        q += 1
        if q >= G: runs.append((st, last + 1)); st = None
if st is not None: runs.append((st, last + 1))
R = None
def init():
    global R; R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}/small-encoder.int8.onnx', decoder=f'{M}/small-decoder.int8.onnx', tokens=f'{M}/small-tokens.txt', language='de', num_threads=1)
def f(r):
    a, b = r; s = R.create_stream(); z = np.zeros(3200, np.float32)
    s.accept_waveform(16000, np.concatenate([z, y[max(0, a * 160 - 800):b * 160 + 800], z])); R.decode_stream(s); return s.result.text.strip()
if __name__ == '__main__':
    with Pool(4, init) as p:
        for (a, b), t in zip(runs, p.map(f, runs, chunksize=2)): print(f'{a/100:6.2f}-{b/100:6.2f} {t}')
