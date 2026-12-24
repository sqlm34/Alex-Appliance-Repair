"""Prepare the Carmel Whirlpool WSZ57L18DM00 freezer defrost story images.

Usage: python3 scripts/prepare-whirlpool-wsz57l18dm00-carmel-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last three digits of the
camera file (289.jpg, 291.jpg, ... 712.jpg) and diagram-src.png, the Whirlpool
"Unit parts" sheet for WSZ57L18DM00 as listed by Sears PartsDirect, captured
without its heading and page footer. The defrost heater (callout 5) and the
evaporator thermistor (callout 9) are circled and joined to insets of the
technician's photos.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/whirlpool-wsz57l18dm00-defrost-carmel'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


# Crops keep the customer's food, notes and other labels out of the frame.
for filename, name, box in [
    ('296.jpg', 'evaporator-iced', (0, 480, 1932, 1830)),
    ('289.jpg', 'thermometer', (640, 1240, 1290, 1920)),
    ('294.jpg', 'panel-frost', None),
    ('297.jpg', 'evaporator-ice-left', (0, 0, 1932, 2400)),
    ('298.jpg', 'evaporator-ice-right', (0, 0, 1932, 2400)),
    ('299.jpg', 'evaporator-clear', (0, 250, 1932, 2576)),
    ('300.jpg', 'evaporator-clear-left', (0, 0, 1932, 2326)),
    ('708.jpg', 'thermistor-in-place', None),
    ('712.jpg', 'thermistor-old-new', None),
]:
    photo = open_photo(filename)
    if box:
        photo = photo.crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Heater photo: the printed parts bag beside it is blurred out.
heater = open_photo('711.jpg')
bag = (1040, 1010, 1610, 1400)
soft = heater.crop(bag).resize((12, 8), Image.Resampling.BOX).resize((bag[2] - bag[0], bag[3] - bag[1]), Image.Resampling.BICUBIC)
mask = Image.new('L', soft.size, 0)
ImageDraw.Draw(mask).rounded_rectangle((25, 25, soft.width - 25, soft.height - 25), 40, fill=255)
heater.paste(soft, bag[:2], mask.filter(ImageFilter.GaussianBlur(12)))
heater.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
heater.save(destination / 'defrost-heater.webp', quality=84, method=6)
print('defrost-heater', heater.size)

# Model line only: no serial number.
label = open_photo('291.jpg').crop((545, 1168, 1085, 1219))
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# Diagram with extra room on the right and at the bottom for the two photo insets.
with Image.open(source / 'diagram-src.png') as opened:
    diagram = opened.convert('RGB')
canvas = Image.new('RGB', (2560, 2670), 'white')
canvas.paste(diagram, (0, 0))
draw = ImageDraw.Draw(canvas)
STROKE = 12
INSET_R = 280
heater_ring = (375, 1140, 205)
sensor_ring = (1297, 911, 88)
heater_inset = (290, 2375, INSET_R)
sensor_inset = (2268, 966, INSET_R)

draw.line([(225, 1278), (170, 2122)], fill='black', width=STROKE)
draw.line([(sensor_ring[0] + 66, sensor_inset[1]), (sensor_inset[0] - INSET_R, sensor_inset[1])], fill='black', width=STROKE)


def inset(circle, filename, box):
    cx, cy, r = circle
    size = int(r * 2)
    photo = open_photo(filename).crop(box).resize((size, size), Image.Resampling.LANCZOS)
    ring = Image.new('L', (size, size), 0)
    ImageDraw.Draw(ring).ellipse((0, 0, size - 1, size - 1), fill=255)
    canvas.paste(photo, (int(cx - r), int(cy - r)), ring)


inset(heater_inset, '711.jpg', (430, 40, 1390, 1000))
inset(sensor_inset, '712.jpg', (235, 720, 1775, 2260))
for cx, cy, r in [heater_ring, sensor_ring, heater_inset, sensor_inset]:
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)
canvas.save(destination / 'defrost-diagram.webp', quality=90, method=6)
print('defrost-diagram', canvas.size)
