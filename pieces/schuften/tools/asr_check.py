# Whisper-small (sherpa-onnx) transcript of voice/voice.wav in chunks cut at pauses. Run from voice/. Arg: model dir.
import sherpa_onnx, soundfile as sf, numpy as np, subprocess, re, sys
d = sys.argv[1].rstrip('/') + '/'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d + 'small-encoder.int8.onnx', decoder=d + 'small-decoder.int8.onnx', tokens=d + 'small-tokens.txt', language='de', task='transcribe', num_threads=4)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice.wav', '-ac', '1', '-ar', '16000', 'v16.wav'], check=True)
x, sr = sf.read('v16.wav', dtype='float32'); dur = len(x) / sr
log = subprocess.run(['ffmpeg', '-i', 'v16.wav', '-af', 'silencedetect=noise=-38dB:d=0.1', '-f', 'null', '-'], capture_output=True, text=True).stderr
st = [float(v) for v in re.findall(r'silence_start: ([0-9.]+)', log)]; en = [float(v) for v in re.findall(r'silence_end: ([0-9.]+)', log)]
L = float(sys.argv[2]) if len(sys.argv) > 2 else 8
cuts = [0.0]
for s, e in zip(st, en):
    m = (s + e) / 2
    if m - cuts[-1] > L: cuts.append(m)
cuts.append(dur)
for a, b in zip(cuts, cuts[1:]):
    s = rec.create_stream(); s.accept_waveform(sr, x[int(a * sr):int(b * sr)]); rec.decode_stream(s)
    print(f'{a:6.2f}-{b:6.2f}', s.result.text.strip())
