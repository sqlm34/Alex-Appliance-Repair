"""Prepare the McCordsville LG DLE4970W dryer drum roller story images.

Usage: python3 scripts/prepare-lg-dle4970w-mccordsville-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos (label.jpg, dryer-front.jpg,
rollers-before.jpg, worn-roller.jpg, drum-removed.jpg, idler-pulley.jpg,
rollers-after.jpg, new-roller.jpg, blower-lint.jpg, blower-clean.jpg,
duct-lint.jpg, duct-clean.jpg) and diagram-src.jpg, the LG service-manual
"12-3-1. Drum and Motor Assembly : Electric Type" sheet for DLE4970W
(ABWEEUS) as listed by Reliable Parts. The sheet heading and page number are
cut off. Both drum roller sets (callout K250) and the idler pulley assembly
(callout K650) are circled and joined to insets of the technician's photos.
"""
from pathlib import Path
import math
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-dle4970w-drum-rollers-mccordsville'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


for filename, name in [
    ('dryer-front.jpg', 'dryer-front'),
    ('rollers-before.jpg', 'rollers-before'),
    ('worn-roller.jpg', 'worn-rear-roller'),
    ('drum-removed.jpg', 'drum-removed'),
    ('idler-pulley.jpg', 'idler-pulley'),
    ('rollers-after.jpg', 'rollers-after'),
    ('new-roller.jpg', 'new-rear-roller'),
    ('blower-lint.jpg', 'blower-lint'),
    ('blower-clean.jpg', 'blower-clean'),
    ('duct-lint.jpg', 'duct-lint'),
    ('duct-clean.jpg', 'duct-clean'),
]:
    photo = open_photo(filename)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: no serial number or product code.
label = open_photo('label.jpg').crop((176, 614, 630, 667))
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# Diagram: the LG drum and motor exploded view without heading or page number,
# with a column on the right for the two photo insets.
SCALE = 2.0
CROP = (112, 242, 808, 1172)
TOP = 40
with Image.open(source / 'diagram-src.jpg') as opened:
    diagram = opened.convert('RGB').crop(CROP)
diagram = diagram.resize((round(diagram.width * SCALE), round(diagram.height * SCALE)), Image.Resampling.LANCZOS)
diagram = diagram.filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=3))
W, H = diagram.size
SIDE = 720
canvas = Image.new('RGB', (W + SIDE, TOP + H + 40), 'white')
canvas.paste(diagram, (0, TOP))
draw = ImageDraw.Draw(canvas)
STROKE = 12


def at(x, y):
    return (x - CROP[0]) * SCALE, TOP + (y - CROP[1]) * SCALE


# Callout positions in the captured sheet (922 x 1303).
rear_rollers = (*at(614, 546), 52 * SCALE)
front_rollers = (*at(521, 791), 46 * SCALE)
idler = (*at(731, 1012), 66 * SCALE)
INSET_R = 320
roller_inset = (W + SIDE / 2 - 10, TOP + 820, INSET_R)
idler_inset = (W + SIDE / 2 - 10, TOP + H - 380, INSET_R)


def connect(a, b):
    (ax, ay, ar), (bx, by, br) = a, b
    dx, dy = bx - ax, by - ay
    length = math.hypot(dx, dy)
    ux, uy = dx / length, dy / length
    draw.line([(ax + ux * ar, ay + uy * ar), (bx - ux * br, by - uy * br)], fill='black', width=STROKE)


connect(rear_rollers, roller_inset)
connect(front_rollers, roller_inset)
connect(idler, idler_inset)


def inset(circle, filename, box):
    cx, cy, r = circle
    size = int(r * 2)
    photo = open_photo(filename).crop(box).resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    canvas.paste(photo, (int(cx - r), int(cy - r)), mask)


# The worn rear roller, and the idler pulley on the motor bracket.
inset(roller_inset, 'worn-roller.jpg', (473, 988, 1473, 1988))
inset(idler_inset, 'idler-pulley.jpg', (0, 85, 1060, 1145))

for cx, cy, r in [rear_rollers, front_rollers, idler, roller_inset, idler_inset]:
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)

canvas.save(destination / 'drum-rollers-diagram.webp', quality=90, method=6)
print('drum-rollers-diagram', canvas.size)
