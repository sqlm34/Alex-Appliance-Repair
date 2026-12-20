"""Prepare the Fishers LG WT8400CB drain pump story images.

Usage: python3 scripts/prepare-lg-wt8400cb-fishers-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos (label.jpg, pump.jpg, rear.jpg,
blade-floor.jpg, blade-hand.jpg) and diagram-src.png, the LG service-manual
"6-2. Exploded view of outer case assembly" for WT8400CB (AEBETUS) as listed
by PartSelect (the same sheet Reliable Parts lists). Only its lower part is kept. The drain pump (callout F080) is circled and joined to an inset
of the blade fragment removed from the pump impeller.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-wt8400cb-drain-pump-fishers'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


for filename, name in [
    ('pump.jpg', 'drain-pump-in-base'),
    ('rear.jpg', 'rear-panel'),
    ('blade-floor.jpg', 'blade-fragment'),
    ('blade-hand.jpg', 'blade-fragment-hand'),
]:
    photo = open_photo(filename)
    photo.thumbnail((1400, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: no serial number, barcode or QR code.
label = open_photo('label.jpg').crop((95, 798, 615, 858))
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# Diagram: lower part of the LG exploded view (base, drain pump and drain hose),
# without the sheet heading, with room below for the inset.
SCALE = 2.3
CROP = (100, 742, 655, 1105)
TOP = 90
with Image.open(source / 'diagram-src.png') as opened:
    diagram = opened.convert('RGB').crop(CROP)
# Blank the cut-off edges of neighbouring parts that fall outside this section.
for box in [(637, 845, 655, 912), (630, 942, 655, 1000)]:
    ImageDraw.Draw(diagram).rectangle((box[0] - CROP[0], box[1] - CROP[1], box[2] - CROP[0], box[3] - CROP[1]), fill='white')
diagram = diagram.resize((round(diagram.width * SCALE), round(diagram.height * SCALE)), Image.Resampling.LANCZOS)
W, H = diagram.size
EXTRA = 720
canvas = Image.new('RGB', (W, TOP + H + EXTRA), 'white')
canvas.paste(diagram, (0, TOP))
draw = ImageDraw.Draw(canvas)
STROKE = 12

import math
# Drain pump F080 sits near (335, 778) in the full captured sheet.
pump_cx, pump_cy, pump_r = (335 - CROP[0]) * SCALE, TOP + (780 - CROP[1]) * SCALE, 52 * SCALE
inset_cx, inset_cy, inset_r = W * 0.40, TOP + H + EXTRA - 360, 330
dx, dy = inset_cx - pump_cx, inset_cy - pump_cy
length = math.hypot(dx, dy)
ux, uy = dx / length, dy / length
draw.line([(pump_cx + ux * pump_r, pump_cy + uy * pump_r), (inset_cx - ux * inset_r, inset_cy - uy * inset_r)], fill='black', width=STROKE)

blade = open_photo('blade-floor.jpg').crop((742, 1240, 1302, 1800))
size = int(inset_r * 2)
blade = blade.resize((size, size), Image.Resampling.LANCZOS)
mask = Image.new('L', (size, size), 0)
ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
canvas.paste(blade, (int(inset_cx - inset_r), int(inset_cy - inset_r)), mask)
for cx, cy, r in [(pump_cx, pump_cy, pump_r), (inset_cx, inset_cy, inset_r)]:
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)

canvas.save(destination / 'drain-pump-diagram.webp', quality=90, method=6)
print('drain-pump-diagram', canvas.size)
