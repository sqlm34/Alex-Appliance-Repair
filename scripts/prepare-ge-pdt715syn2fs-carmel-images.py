"""Prepare the Carmel GE PDT715SYN2FS dishwasher spray arm story images.

Usage: python3 scripts/prepare-ge-pdt715syn2fs-carmel-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last three digits of the
camera file (684.jpg, 693.jpg, 694.jpg, 902.jpg, 904.jpg) and the GE catalog sheet for
PDT715SYN2FS as listed by Sears PartsDirect: sump.png ("Motor, sump & filter
assembly"). The lower spray arm (callout 501) is circled and joined to an
inset of the technician's photo.
"""
from math import cos, radians, sin
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/ge-pdt715syn2fs-spray-arm-carmel'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


for filename, name, box in [
    ('694.jpg', 'lower-spray-arm-burned', (0, 420, 1932, 2360)),
    ('693.jpg', 'lower-spray-arm-tip', (300, 640, 1932, 2272)),
    ('904.jpg', 'new-lower-spray-arm', (0, 636, 1932, 2576)),
    # Crop starts right of the rating label on the tub frame.
    ('902.jpg', 'new-lower-spray-arm-installed', (100, 440, 1932, 2280)),
]:
    photo = open_photo(filename).crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number and the QR code stay out of the crop.
label = open_photo('684.jpg').rotate(90 - 1.2, expand=True, resample=Image.Resampling.BICUBIC)
LABEL_BOX = (522, 1062, 1458, 1150)
label = label.crop(LABEL_BOX)
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

STROKE = 12


def ring_points(cx, cy, rx, ry, angle):
    a = radians(angle)
    return [(cx + rx * cos(radians(t)) * cos(a) - ry * sin(radians(t)) * sin(a),
             cy + rx * cos(radians(t)) * sin(a) + ry * sin(radians(t)) * cos(a)) for t in range(361)]


def diagram(sheet, top, art_box, ring, ring_exit, inset, line_y, filename, box, name):
    """All coordinates are in the pixels of the catalog sheet; `top` rows are trimmed."""
    with Image.open(source / sheet) as opened:
        original = opened.convert('RGB')
    canvas = Image.new('RGB', (2400, top + 2700), 'white')
    canvas.paste(original, (0, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rectangle(art_box, fill='white')
    points = ring_points(*ring)
    cx, cy, r = inset
    dx = (r * r - (line_y - cy) ** 2) ** 0.5
    draw.line([points[ring_exit], (cx - dx, line_y)], fill='black', width=STROKE)
    draw.line(points, fill='black', width=STROKE, joint='curve')
    size = 2 * r
    photo = open_photo(filename).crop(box).resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    canvas.paste(photo, (cx - r, cy - r), mask)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)
    canvas = canvas.crop((0, top, 2400, top + 2700))
    canvas.save(destination / (name + '.webp'), quality=90, method=6)
    print(name, canvas.size)


diagram('sump.png', 40, (1900, 2580, 2400, 2660), (1076, 573, 650, 116, -28.5), 0,
        (2085, 385, 295), 385, '694.jpg', (250, 800, 1770, 2320), 'lower-spray-arm-diagram')
