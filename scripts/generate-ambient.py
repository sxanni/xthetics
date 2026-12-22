"""Generate five original, loopable ambient sketches for the v2 preview."""
from array import array
from math import exp, pi, sin
from pathlib import Path
import wave

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "media" / "audio"
RATE = 22050
DURATION = 24
TAU = 2 * pi
PRESETS = {
    "default": ([110, 164.81, 220, 329.63], 0.5, 0.04, 0.02),
    "attack": ([55, 82.41, 110, 146.83], 2, 0.12, 0.09),
    "airplane": ([82.41, 123.47, 246.94, 369.99], 0.375, 0.035, 0.03),
    "drive": ([65.41, 98, 130.81, 196], 1, 0.11, 0.05),
    "sensual": ([73.42, 110, 146.83, 220], 0.75, 0.07, 0.035),
}

def write_track(name, frequencies, rhythm, beat_level, overtone):
    samples = array("h")
    cycles = [round(frequency * DURATION) for frequency in frequencies]
    for index in range(RATE * DURATION):
        t = index / RATE
        position = t / DURATION
        pad = sum(sin(TAU * (cycle * position + 0.08 * sin(TAU * position * (voice + 1)))) * (0.08 + 0.02 * sin(TAU * position * (voice + 1))) for voice, cycle in enumerate(cycles))
        pulse = exp(-7 * ((t * rhythm) % 1)) * sin(TAU * cycles[0] * position) * beat_level
        shimmer = sin(TAU * (cycles[-1] * 2) * position) * overtone * (0.5 + 0.5 * sin(TAU * position * 4))
        # Brief zero-to-zero crossfade removes the click at the WAV loop point.
        envelope = min(1, t / 0.08, (DURATION - t) / 0.08)
        samples.append(int(32767 * (pad + pulse + shimmer) * envelope * 0.75))
    with wave.open(str(OUTPUT / f"{name}.wav"), "wb") as audio:
        audio.setnchannels(1)
        audio.setsampwidth(2)
        audio.setframerate(RATE)
        audio.writeframes(samples.tobytes())

if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for preset, values in PRESETS.items():
        write_track(preset, *values)
