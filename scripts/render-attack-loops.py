"""Render original Attack artwork into silent, seamless cinematic motion loops.

Dependencies: Pillow and imageio-ffmpeg. The four editable stills are kept in
artwork/attack; the exported MP4s and posters are published under public/media.
"""
from dataclasses import dataclass
from math import cos, hypot, pi, sin
from pathlib import Path
from random import Random

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "artwork" / "attack"
OUTPUT = ROOT / "public" / "media" / "attack-loops"
WIDTH, HEIGHT = 960, 540
FPS, SECONDS = 24, 10


@dataclass(frozen=True)
class Motion:
    zoom: float
    pan: tuple[float, float]
    illumination: tuple[float, float]
    color: tuple[int, int, int]
    wind: tuple[int, int]
    particle_count: int
    scan: bool = False


SCENES = {
    "redline": Motion(.065, (.013, .010), (.60, .22), (255, 62, 73), (65, -155), 44),
    "black-signal": Motion(.045, (.020, .006), (.53, .58), (75, 176, 255), (-36, 285), 85, True),
    "afterburn": Motion(.075, (.025, .012), (.30, .55), (255, 91, 48), (-245, 36), 52),
    "neural-breach": Motion(.055, (.012, .006), (.50, .49), (255, 43, 75), (175, -12), 36, True),
}


def make_particles(seed, count):
    rng = Random(seed)
    return [
        (rng.uniform(.03, .97), rng.uniform(.03, .97), rng.random(),
         rng.randint(1, 3), rng.uniform(3, 13), rng.uniform(32, 100))
        for _ in range(count)
    ]


def camera_frame(source, phase, motion):
    sw, sh = source.size
    scale = 1.075 + motion.zoom * (1 - cos(phase)) / 2
    crop_width, crop_height = sw / scale, sh / scale
    center_x = sw / 2 + sw * motion.pan[0] * sin(phase)
    center_y = sh / 2 + sh * motion.pan[1] * cos(phase)
    return source.transform(
        (WIDTH, HEIGHT), Image.Transform.EXTENT,
        (center_x - crop_width / 2, center_y - crop_height / 2,
         center_x + crop_width / 2, center_y + crop_height / 2),
        Image.Resampling.BICUBIC,
    )


def glow_layer(motion, phase):
    layer = Image.new("RGBA", (WIDTH // 4, HEIGHT // 4))
    draw = ImageDraw.Draw(layer)
    center_x = layer.width * motion.illumination[0] + 4 * sin(phase)
    center_y = layer.height * motion.illumination[1] + 2 * cos(phase)
    radius_x, radius_y = layer.width * .19, layer.height * .24
    alpha = int(15 + 10 * (1 + sin(phase)) / 2)
    draw.ellipse((center_x-radius_x, center_y-radius_y, center_x+radius_x, center_y+radius_y),
                 fill=(*motion.color, alpha))
    return layer.filter(ImageFilter.GaussianBlur(14)).resize((WIDTH, HEIGHT), Image.Resampling.BILINEAR)


def motion_layer(motion, progress, particles):
    overlay = Image.new("RGBA", (WIDTH, HEIGHT))
    draw = ImageDraw.Draw(overlay)
    dx, dy = motion.wind
    norm = hypot(dx, dy)
    for x, y, offset, cycles, length, strength in particles:
        life = (progress * cycles + offset) % 1
        # Particles fade to zero at the wrap point and never teleport visibly.
        opacity = int(strength * sin(pi * life) ** 1.8)
        px = x * WIDTH + dx * (life - .5)
        py = y * HEIGHT + dy * (life - .5)
        draw.line((px - dx / norm * length, py - dy / norm * length, px, py),
                  fill=(*motion.color, opacity), width=1)
    if motion.scan:
        scan_y = HEIGHT * (.52 + .24 * sin(2 * pi * progress))
        draw.line((0, scan_y, WIDTH, scan_y - 22), fill=(*motion.color, 26), width=2)
    return overlay.filter(ImageFilter.GaussianBlur(.55))


def compose_frame(source, progress, motion, particles):
    phase = 2 * pi * progress
    frame = camera_frame(source, phase, motion)
    frame = ImageEnhance.Brightness(frame).enhance(1 + .022 * sin(phase))
    lit = Image.alpha_composite(frame.convert("RGBA"), glow_layer(motion, phase))
    return Image.alpha_composite(lit, motion_layer(motion, progress, particles)).convert("RGB")


def render_scene(name, motion, seed):
    with Image.open(SOURCE / f"{name}.webp") as image:
        source = ImageOps.fit(image.convert("RGB"), (1120, 630), Image.Resampling.LANCZOS)
    particles = make_particles(seed, motion.particle_count)
    frame_count = FPS * SECONDS
    encoder = imageio_ffmpeg.write_frames(
        str(OUTPUT / f"{name}.mp4"), (WIDTH, HEIGHT), fps=FPS,
        codec="libx264", quality=6, pix_fmt_in="rgb24", pix_fmt_out="yuv420p",
        macro_block_size=2, output_params=["-movflags", "+faststart", "-an"],
    )
    encoder.send(None)
    try:
        for index in range(frame_count):
            frame = compose_frame(source, index / frame_count, motion, particles)
            if index == 0:
                frame.save(OUTPUT / f"{name}.webp", quality=92)
            encoder.send(frame.tobytes())
    finally:
        encoder.close()
    print(f"Rendered {name}: {SECONDS}s, {WIDTH}x{HEIGHT}, {FPS}fps", flush=True)


if __name__ == "__main__":
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for number, (name, motion) in enumerate(SCENES.items()):
        render_scene(name, motion, number + 70)
