"""
Original soundtrack + sound design for the Asia Scotch promo (30 s).
Everything is synthesised here with numpy — no samples, no licensed music.

Usage: python3 soundtrack.py out.wav
Timeline matches video/stage.html (hits at 3.4 s, 10.0 s, 25.2 s; shots every 1.65 s from 10.0 s).
"""
import sys
import wave

import numpy as np

SR = 48000
DUR = 30.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
t_all = np.arange(N) / SR

BEAT = 0.55  # 109 BPM: three beats = one 1.65 s product shot
DROP = 10.0
HITS = [3.4, 10.0, 25.2]


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def place(buf, x, start, gain=1.0, pan=0.0):
    """Add mono x (or stereo [n,2]) into stereo buf at time start with constant-power pan."""
    i = int(start * SR)
    if i >= len(buf):
        return
    if x.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        x = np.stack([x * l * 1.414, x * r * 1.414], axis=1)
    j = min(len(buf), i + len(x))
    if i < 0:
        x = x[-i:]
        i = 0
    buf[i:j] += x[: j - i] * gain


def spectral(x, fn):
    """Static FFT filter: fn(freqs) -> gain."""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * fn(f), len(x))


def lp(x, fc, order=2):
    return spectral(x, lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * order)))


def hp(x, fc, order=2):
    return spectral(x, lambda f: 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** (2 * order)))


def bp(x, lo, hi):
    return hp(lp(x, hi), lo)


def sweep(x, cutoff_fn, kind="lp", n=2048, hop=512):
    """Time-varying filter via STFT overlap-add. cutoff_fn(t_seconds) -> Hz."""
    win = np.hanning(n)
    out = np.zeros(len(x) + n)
    norm = np.zeros(len(x) + n)
    f = np.fft.rfftfreq(n, 1 / SR)
    xp = np.concatenate([x, np.zeros(n)])
    for s in range(0, len(x), hop):
        fr = xp[s : s + n] * win
        fc = cutoff_fn(s / SR)
        g = 1 / np.sqrt(1 + (f / fc) ** 4) if kind == "lp" else 1 / np.sqrt(1 + (fc / np.maximum(f, 1)) ** 4)
        out[s : s + n] += np.fft.irfft(np.fft.rfft(fr) * g, n) * win
        norm[s : s + n] += win**2
    return out[: len(x)] / np.maximum(norm[: len(x)], 1e-6)


def env_adsr(n, a, d, s, r, total):
    """Piecewise envelope in seconds; total = note length (s)."""
    tt = np.arange(n) / SR
    e = np.where(tt < a, tt / max(a, 1e-4), 1.0)
    e = np.where((tt >= a) & (tt < a + d), 1 - (1 - s) * (tt - a) / max(d, 1e-4), e)
    e = np.where(tt >= a + d, s, e)
    rel = total - r
    e = np.where(tt > rel, e * np.clip(1 - (tt - rel) / max(r, 1e-4), 0, 1), e)
    return e


def saw(freq, n, detune=0.0, phase=0.0):
    tt = np.arange(n) / SR
    ph = (freq * (1 + detune) * tt + phase) % 1.0
    return 2 * ph - 1


def reverb_ir(seconds=3.2, predelay=0.02, bright=6000):
    n = int(SR * seconds)
    tt = np.arange(n) / SR
    ir = np.zeros((n, 2))
    for ch in range(2):
        noise = rng.standard_normal(n)
        noise = lp(noise, bright, 1)
        ir[:, ch] = noise * np.exp(-tt * (6.9 / seconds))
    pd = int(SR * predelay)
    ir = np.concatenate([np.zeros((pd, 2)), ir])
    return ir / np.sqrt(np.sum(ir**2) / 2)


def convolve(x, ir):
    out = np.zeros((len(x), 2))
    L = len(x) + len(ir)
    nfft = 1 << (L - 1).bit_length()
    for ch in range(2):
        X = np.fft.rfft(x[:, ch], nfft)
        H = np.fft.rfft(ir[:, ch], nfft)
        out[:, ch] = np.fft.irfft(X * H, nfft)[: len(x)]
    return out


dry = np.zeros((N, 2))
send = np.zeros((N, 2))  # reverb bus

# ---------------------------------------------------------------- pads
# (start, end, midi notes)
chords = [
    (0.0, 3.4, [45, 57, 60, 64, 71]),  # Am(add9)
    (3.4, 6.6, [41, 57, 60, 64, 69]),  # Fmaj7
    (6.6, 10.0, [38, 57, 62, 65, 69, 72]),  # Dm9 -> lift
]
prog_ = [[45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [43, 55, 59, 62, 67]]  # Am F C G
bar = BEAT * 4
t0 = DROP
k = 0
while t0 < 25.2 - 1e-6:
    chords.append((t0, min(t0 + bar, 25.2), prog_[k % 4]))
    t0 += bar
    k += 1
chords += [(25.2, 27.6, [41, 57, 60, 64, 69]), (27.6, 30.0, [45, 57, 60, 64, 71, 76])]

for a, b, notes in chords:
    length = b - a + 0.9  # overlap into next chord for a legato wash
    n = int(length * SR)
    sig = np.zeros(n)
    for m in notes:
        f = midi(m)
        for dt in (-0.006, 0.0, 0.0065):
            sig += saw(f, n, dt, rng.random()) * (0.6 if m < 50 else 0.32)
    e = env_adsr(n, 0.45 if a < DROP or a >= 25.2 else 0.08, 0.6, 0.85, 0.9, length)
    cutoff = 900 if a < 3.4 else 1400 if a < DROP else 2200 if a < 25.2 else 1600
    sig = lp(sig, cutoff, 2) * e
    gain = 0.05 if a >= DROP and a < 25.2 else 0.07
    # gentle stereo width: slightly different copies
    st = np.stack([sig, np.roll(sig, int(0.011 * SR))], axis=1)
    place(dry, st, a, gain)
    place(send, st, a, gain * 0.8)

# ---------------------------------------------------------------- groove (10.0 – 25.2)
def kick():
    n = int(0.45 * SR)
    tt = np.arange(n) / SR
    f = 45 + 95 * np.exp(-tt * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-tt * 7.5)
    click = hp(rng.standard_normal(n), 3000) * np.exp(-tt * 250) * 0.25
    return body + click


def clap():
    n = int(0.35 * SR)
    tt = np.arange(n) / SR
    x = bp(rng.standard_normal(n), 900, 5000)
    e = np.exp(-tt * 22)
    for d in (0.0, 0.011, 0.022):
        e += np.where(tt >= d, np.exp(-(tt - d) * 160), 0) * 0.6
    return x * e * 0.5


def hat(open_=False):
    n = int((0.22 if open_ else 0.06) * SR)
    tt = np.arange(n) / SR
    return hp(rng.standard_normal(n), 8000) * np.exp(-tt * (18 if open_ else 75))


def sub(freq, length):
    n = int(length * SR)
    tt = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * tt) * np.minimum(1, tt / 0.01) * np.exp(-tt * 2.2)


K, C = kick(), clap()
beat_i = 0
tb = DROP
roots = [33, 29, 36, 31]
while tb < 25.2 - 0.01:
    pos = beat_i % 4
    place(dry, K, tb, 0.55 if pos in (0, 2) else 0.32)
    if pos in (1, 3):
        place(dry, C, tb, 0.35, pan=0.1)
        place(send, C, tb, 0.25)
    place(dry, hat(), tb + BEAT / 2, 0.12, pan=0.35)
    if beat_i % 8 == 7:
        place(dry, hat(True), tb + BEAT / 2, 0.08, pan=-0.3)
    # bass: root each beat, ducked by kick (starts after the transient)
    root = roots[(beat_i // 4) % 4]
    place(dry, sub(midi(root + 12), BEAT * 0.95), tb + 0.02, 0.22)
    tb += BEAT
    beat_i += 1

# ---------------------------------------------------------------- impacts
def boom(length=3.0):
    n = int(length * SR)
    tt = np.arange(n) / SR
    f = 32 + 70 * np.exp(-tt * 9)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 1.6)
    thump = lp(rng.standard_normal(n), 400) * np.exp(-tt * 14) * 0.8
    air = hp(rng.standard_normal(n), 2500) * np.exp(-tt * 9) * 0.15
    return body + thump + air


for h in HITS:
    b = boom()
    place(dry, b, h, 0.6)
    place(send, b, h, 0.35)

# ---------------------------------------------------------------- riser 7.4 – 10.0
rs, re_ = 7.4, 10.0
n = int((re_ - rs) * SR)
tt = np.arange(n) / SR
noise = rng.standard_normal(n)
riser = sweep(noise, lambda s: 300 * (12000 / 300) ** (s / (re_ - rs)), "lp") * (tt / (re_ - rs)) ** 2
tone = np.sin(2 * np.pi * np.cumsum(220 + 660 * (tt / (re_ - rs)) ** 2) / SR) * (tt / (re_ - rs)) ** 3 * 0.25
place(dry, riser * 0.35 + tone, rs, 0.6)
place(send, riser * 0.35, rs, 0.4)

# ---------------------------------------------------------------- whooshes on shot changes
def whoosh(length=0.55, up=True):
    n = int(length * SR)
    tt = np.arange(n) / SR
    x = rng.standard_normal(n)
    lo, hi = (500, 7000) if up else (7000, 500)
    y = sweep(x, lambda s: lo * (hi / lo) ** (s / length), "lp")
    return hp(y, 250) * np.sin(np.pi * tt / length) ** 2


cuts = [DROP + i * 1.65 for i in range(1, 6)] + [19.9, 21.7]
for i, c in enumerate(cuts):
    w = whoosh()
    place(dry, w, c - 0.28, 0.22, pan=-0.6 + 1.2 * (i % 2))
    place(send, w, c - 0.28, 0.15)
place(dry, whoosh(0.9), 6.6 - 0.45, 0.25, pan=-0.4)
place(dry, whoosh(0.9, False), 25.2 - 0.5, 0.2, pan=0.4)

# ---------------------------------------------------------------- tape pull (real "chirr" of unwinding tape)
def tape_rip(length, density=900):
    n = int(length * SR)
    tt = np.arange(n) / SR
    imp = (rng.random(n) < density / SR).astype(float) * rng.uniform(0.3, 1, n)
    crackle = np.convolve(imp, np.exp(-np.arange(int(0.0015 * SR)) / (0.0003 * SR)), "same")
    hiss = rng.standard_normal(n) * 0.35
    x = bp(crackle * 3 + hiss, 1200, 7500)
    e = np.minimum(1, tt / 0.05) * np.minimum(1, (length - tt) / 0.15)
    return x * e


place(dry, tape_rip(1.6), 0.45, 0.2, pan=-0.2)
place(send, tape_rip(1.6), 0.45, 0.12)
place(dry, tape_rip(0.7, 1400), 25.35, 0.25, pan=0.2)

# ---------------------------------------------------------------- logo shimmer
def bell(f0, length=2.5):
    n = int(length * SR)
    tt = np.arange(n) / SR
    out = np.zeros(n)
    for ratio, amp, dec in ((1, 1, 2.2), (2.76, 0.5, 3.5), (5.4, 0.25, 6), (8.93, 0.12, 9)):
        out += np.sin(2 * np.pi * f0 * ratio * tt) * amp * np.exp(-tt * dec)
    return out * np.minimum(1, tt / 0.003)


for i, m in enumerate([76, 81, 88]):
    place(dry, bell(midi(m)), 3.5 + i * 0.09, 0.09, pan=-0.3 + 0.3 * i)
    place(send, bell(midi(m)), 3.5 + i * 0.09, 0.12)
for i, m in enumerate([81, 88]):
    place(dry, bell(midi(m)), 25.35 + i * 0.1, 0.07, pan=0.2 - 0.4 * i)
    place(send, bell(midi(m)), 25.35 + i * 0.1, 0.1)

# soft ticks while the numbers count up (21.9 – 24.0)
for i in range(16):
    tk = hp(rng.standard_normal(int(0.012 * SR)), 4000) * np.exp(-np.arange(int(0.012 * SR)) / (0.002 * SR))
    place(dry, tk, 21.9 + i * 0.13, 0.05, pan=0.3)

# ---------------------------------------------------------------- mix
wet = convolve(send, reverb_ir())
mix = dry + wet * 0.55
# sidechain-style pump on pads during the groove
duck = np.ones(N)
tb = DROP
while tb < 25.2:
    i = int(tb * SR)
    m = int(0.22 * SR)
    j = min(N, i + m)
    duck[i:j] = np.minimum(duck[i:j], 0.55 + 0.45 * (np.arange(j - i) / m))
    tb += BEAT
mix *= duck[:, None] ** 0.6
# fade in/out
mix[: int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR))[:, None]
fo = int(1.4 * SR)
mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
# soft clip + normalise peak (final loudness is set by ffmpeg loudnorm)
mix = np.tanh(mix * 1.3) / np.tanh(1.3)
mix /= np.max(np.abs(mix)) / 0.89

out = sys.argv[1] if len(sys.argv) > 1 else "soundtrack.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("wrote", out, f"{DUR}s")
