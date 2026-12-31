"""Prepare the Fishers Maytag MDB4949SKZ0 dishwasher story images.

Usage: python3 scripts/prepare-maytag-mdb4949skz0-fishers-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last digits of the camera
file (67986.jpg ... 68230.jpg) and three catalog sheets for MDB4949SKZ0 as
listed by Sears PartsDirect, without their headings: pump.png ("Pump, washarm
and motor parts"), tub.png ("Tub and frame parts") and control.png ("Control
panel and inner door parts"). The replaced parts are circled and joined to
insets of the technician's photos: circulation pump (callout 1), float switch
(callout 13) and electronic control (callout 6).
"""
from math import cos, hypot, radians, sin
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/maytag-mdb4949skz0-fishers'
destination.mkdir(parents=True, exist_ok=True)

# Labels with part numbers, serials or barcodes, in camera-file pixels.
LABELS = {
    '67986.jpg': [[(690, 440), (1170, 370), (1210, 640), (720, 700)]],
    '67988.jpg': [[(160, 1650), (300, 1640), (300, 1710), (160, 1720)]],
    '68182.jpg': [[(1430, 890), (1590, 890), (1590, 1370), (1410, 1370)], [(1540, 510), (1720, 510), (1720, 620), (1540, 620)]],
    '68183.jpg': [[(770, 1215), (910, 1215), (960, 1600), (800, 1600)], [(560, 1990), (740, 1960), (760, 2130), (580, 2140)]],
    '68184.jpg': [[(1127, 1923), (1179, 1941), (1154, 2026), (1100, 2008)], [(946, 2124), (1010, 2144), (1002, 2205), (938, 2184)]],
    '68185.jpg': [[(1230, 800), (1390, 800), (1420, 1260), (1270, 1260)], [(1320, 420), (1480, 400), (1490, 520), (1340, 540)]],
    '68187.jpg': [[(830, 1780), (1130, 1780), (1130, 2030), (830, 2030)]],
}


def open_photo(name):
    with Image.open(source / name) as opened:
        photo = ImageOps.exif_transpose(opened).convert('RGB')
    if LABELS.get(name):
        mask = Image.new('L', photo.size, 0)
        for polygon in LABELS[name]:
            ImageDraw.Draw(mask).polygon(polygon, fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(4))
        photo = Image.composite(photo.filter(ImageFilter.GaussianBlur(16)), photo, mask)
    return photo


for filename, name, box in [
    ('68184.jpg', 'maytag-dishwasher-new-pump', (0, 330, 1870, 2470)),
    ('67988.jpg', 'dishwasher-door-control', (0, 700, 1932, 2576)),
    ('67986.jpg', 'electronic-control-board', (0, 120, 1932, 2300)),
    ('68180.jpg', 'float-switch-drip-tray', (720, 1590, 1260, 2130)),
    ('68179.jpg', 'dishwasher-pulled-out', (130, 545, 1660, 2200)),
    ('68182.jpg', 'old-circulation-pump', (0, 130, 1932, 2380)),
    ('68187.jpg', 'removed-circulation-pump', (330, 160, 1560, 2130)),
    ('68189.jpg', 'chewed-pump-mesh', (0, 380, 1932, 2312)),
    ('68185.jpg', 'new-circulation-pump', (0, 130, 1932, 2380)),
]:
    photo = open_photo(filename).crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number and the barcodes stay out of the crop.
label = open_photo('68230.jpg').rotate(90, expand=True).rotate(-3.6, resample=Image.Resampling.BICUBIC)
label = label.crop((858, 462, 1350, 580))
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

STROKE = 12


def ring_points(cx, cy, rx, ry, angle):
    a = radians(angle)
    return [(cx + rx * cos(radians(t)) * cos(a) - ry * sin(radians(t)) * sin(a),
             cy + rx * cos(radians(t)) * sin(a) + ry * sin(radians(t)) * cos(a)) for t in range(361)]


def diagram(sheet, size, ring, ring_exit, elbows, inset, filename, box, name, brightness=1):
    """All coordinates are in the pixels of the catalog sheet; extra height is added below it."""
    with Image.open(source / sheet) as opened:
        original = opened.convert('RGB')
    canvas = Image.new('RGB', size, 'white')
    canvas.paste(original, (0, 0))
    draw = ImageDraw.Draw(canvas)
    points = ring_points(*ring)
    cx, cy, r = inset
    path = [points[ring_exit], *elbows]
    x, y = path[-1]
    distance = hypot(cx - x, cy - y)
    path.append((cx + (x - cx) * r / distance, cy + (y - cy) * r / distance))
    draw.line(path, fill='white', width=STROKE * 3, joint='curve')
    draw.line(points, fill='black', width=STROKE, joint='curve')
    draw.line(path, fill='black', width=STROKE, joint='curve')
    photo = open_photo(filename).crop(box).resize((2 * r, 2 * r), Image.Resampling.LANCZOS)
    photo = ImageEnhance.Brightness(photo).enhance(brightness)
    mask = Image.new('L', (2 * r, 2 * r), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
    canvas.paste(photo, (cx - r, cy - r), mask)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)
    canvas.save(destination / (name + '.webp'), quality=90, method=6)
    print(name, canvas.size)


diagram('tub.png', (2480, 2820), (1492, 1420, 86, 74, 0), 155, [(1238, 1536), (1238, 1950)], (1500, 2430, 370),
        '68180.jpg', (820, 1670, 1080, 1930), 'float-switch-diagram', 1.25)
diagram('control.png', (2480, 2580), (900, 325, 185, 140, -28), 128, [], (470, 830, 330),
        '67986.jpg', (260, 330, 1660, 1730), 'control-board-diagram')
diagram('pump.png', (2480, 3060), (1285, 1612, 400, 190, -33.5), 128, [], (1160, 2650, 390),
        '68183.jpg', (250, 900, 1926, 2576), 'circulation-pump-diagram')
