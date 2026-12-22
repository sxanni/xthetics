"""Render the four curated Default artwork loops as silent, seamless MP4s.

Dependencies: Pillow and imageio-ffmpeg. The original still artwork is kept in
artwork/default so the motion design can be adjusted and rendered again.
"""
from math import cos, pi, sin
from pathlib import Path
from random import Random

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "artwork" / "default"
OUTPUT = ROOT / "public" / "media" / "default-loops"
WIDTH, HEIGHT = 960, 540
FPS, SECONDS = 24, 12
SCENES = {
    "still-water": (0.028, 0.008, 0.003, 4.0, 345, 0.018),
    "prism-within": (0.040, 0.011, 0.007, 0.0, 0, 0.033),
    "cloud-passage": (0.025, 0.019, 0.010, 5.5, 255, 0.015),
    "quiet-orbit": (0.036, 0.012, 0.008, 0.0, 0, 0.027),
}


def distort_lower_region(frame, phase, amount, start):
    """A continuous mesh allows water and low clouds to drift independently."""
    columns = [0, WIDTH // 4, WIDTH // 2, 3 * WIDTH // 4, WIDTH]
    rows = [start, *range(start + 17, HEIGHT, 17), HEIGHT]

    def point(x, y):
        envelope = sin(pi * x / WIDTH) * (y - start) / (HEIGHT - start)
        shift = amount * envelope * sin(2 * phase + (y - start) / 35)
        return x + shift, y

    mesh = [((0, 0, WIDTH, start), (0, 0, 0, start, WIDTH, start, WIDTH, 0))]
    for top, bottom in zip(rows, rows[1:]):
        for left, right in zip(columns, columns[1:]):
            corners = [point(left, top), point(left, bottom), point(right, bottom), point(right, top)]
            mesh.append(((left, top, right, bottom), tuple(value for corner in corners for value in corner)))
    return frame.transform((WIDTH, HEIGHT), Image.Transform.MESH, mesh, Image.Resampling.BICUBIC)


def particles(seed):
    rng = Random(seed)
    return [(rng.uniform(0.06, 0.94), rng.uniform(0.08, 0.85), rng.uniform(0, 2 * pi),
             rng.uniform(0.45, 1.4), rng.uniform(12, 40)) for _ in range(32)]


def compose_frame(source, phase, settings, dust):
    zoom, pan_x, pan_y, ripple, start, pulse = settings
    scale = 1.06 + zoom * (1 - cos(phase)) / 2
    sw, sh = source.size
    crop_w, crop_h = sw / scale, sh / scale
    cx = sw / 2 + sw * pan_x * sin(phase)
    cy = sh / 2 + sh * pan_y * sin(phase)
    frame = source.transform(
        (WIDTH, HEIGHT), Image.Transform.EXTENT,
        (cx - crop_w / 2, cy - crop_h / 2, cx + crop_w / 2, cy + crop_h / 2),
        Image.Resampling.BICUBIC,
    )
    if ripple:
        frame = distort_lower_region(frame, phase, ripple, start)
    frame = ImageEnhance.Brightness(frame).enhance(1 + pulse * sin(phase))

    overlay = Image.new("RGBA", (WIDTH, HEIGHT))
    draw = ImageDraw.Draw(overlay)
    for x, y, offset, radius, opacity in dust:
        px = x * WIDTH + 9 * sin(phase + offset)
        py = y * HEIGHT + 5 * cos(phase + offset)
        alpha = int(opacity * (0.70 + 0.22 * sin(phase + offset)))
        draw.ellipse((px-radius, py-radius, px+radius, py+radius), fill=(255, 207, 230, alpha))
    overlay = overlay.filter(ImageFilter.GaussianBlur(0.7))
    return Image.alpha_composite(frame.convert("RGBA"), overlay).convert("RGB")


def render_scene(name, settings, seed):
    with Image.open(SOURCE / f"{name}.webp") as image:
        source = ImageOps.fit(image.convert("RGB"), (1120, 630), Image.Resampling.LANCZOS)
    dust = particles(seed)
    count = FPS * SECONDS
    encoder = imageio_ffmpeg.write_frames(
        str(OUTPUT / f"{name}.mp4"), (WIDTH, HEIGHT), fps=FPS,
        codec="libx264", quality=6, pix_fmt_in="rgb24", pix_fmt_out="yuv420p",
        macro_block_size=2,
        output_params=["-movflags", "+faststart", "-an"],
    )
    encoder.send(None)
    try:
        for index in range(count):
            # Every transform is periodic; the implicit next frame is frame 0.
            frame = compose_frame(source, 2 * pi * index / count, settings, dust)
            if index == 0:
                frame.save(OUTPUT / f"{name}.webp", quality=92)
            encoder.send(frame.tobytes())
    finally:
        encoder.close()
    print(f"Rendered {name}: {SECONDS}s · {WIDTH}x{HEIGHT} · {FPS}fps", flush=True)


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for number, (name, settings) in enumerate(SCENES.items()):
        render_scene(name, settings, number + 40)
