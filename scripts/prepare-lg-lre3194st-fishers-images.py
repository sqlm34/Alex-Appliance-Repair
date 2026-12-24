"""Prepare the Fishers LG LRE3194ST oven wiring story images.

Usage: python3 scripts/prepare-lg-lre3194st-fishers-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by their camera number (741.png to
755.png, upright) and diagram-src.png, the LG "Cavity parts" sheet for
LRE3194ST/00 as listed by Sears PartsDirect. Crops leave out the serial number
sticker, handwritten wire tags and component markings. The bake element
terminals (callout 5514) and the relay board (callout 5070) are circled and
joined to insets of the technician's photos.
"""
from pathlib import Path
import math
import sys
from PIL import Image, ImageDraw, ImageFilter

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-lre3194st-oven-wiring-fishers'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / (name + '.png')) as opened:
        return opened.convert('RGB')


def relay_photo():
    photo = open_photo('749')
    # Component marking printed on top of a relay.
    box = (1000, 960, 1560, 1160)
    photo.paste(photo.crop(box).filter(ImageFilter.GaussianBlur(16)), box[:2])
    return photo


for number, name, box in [
    ('744', 'burnt-wire-orange', None),
    ('754', 'range-front', None),
    ('753', 'range-back', (0, 0, 1932, 2020)),
    ('742', 'back-open', (0, 250, 1590, 2370)),
    ('745', 'burnt-wire-white', (0, 570, 1504, 2576)),
    ('747', 'element-test', None),
    ('748', 'element-removed', None),
    ('749', 'relay-board', (0, 560, 1500, 2560)),
    ('750', 'new-connector-orange', None),
    ('751', 'new-connector-white', (432, 810, 1757, 2576)),
    ('755', 'preheating', (200, 500, 1700, 2100)),
]:
    photo = relay_photo() if number == '749' else open_photo(number)
    if box:
        photo = photo.crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only, levelled: no product code, date or serial number.
label = open_photo('741').crop((40, 740, 1040, 1400)).rotate(6.6, resample=Image.Resampling.BICUBIC)
label = label.crop((62, 233, 800, 301))
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

with Image.open(source / 'diagram-src.png') as opened:
    sheet = opened.convert('RGB')
W, H, STROKE, INSET_R = 2640, 2930, 12, 340
canvas = Image.new('RGB', (W, H), 'white')
canvas.paste(sheet, (0, 20))
draw = ImageDraw.Draw(canvas)

# Leader lines are angled so they do not cover other parts or callouts.
element = (1078, 1682, 76)
relay = (1850, 878, 98)
element_inset = (1500, 2570, INSET_R)
relay_inset = (W - INSET_R - 20, 1720, INSET_R)


def connect(a, b):
    (ax, ay, ar), (bx, by, br) = a, b
    length = math.hypot(bx - ax, by - ay)
    ux, uy = (bx - ax) / length, (by - ay) / length
    draw.line([(ax + ux * ar, ay + uy * ar), (bx - ux * br, by - uy * br)], fill='black', width=STROKE)


def inset(circle, photo, box):
    cx, cy, r = circle
    photo = photo.crop(box).resize((r * 2, r * 2), Image.Resampling.LANCZOS)
    mask = Image.new('L', photo.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, r * 2 - 1, r * 2 - 1), fill=255)
    canvas.paste(photo, (cx - r, cy - r), mask)


connect(element, element_inset)
connect(relay, relay_inset)
inset(element_inset, open_photo('745'), (300, 960, 1350, 2010))
inset(relay_inset, relay_photo(), (300, 1000, 1500, 2200))
for cx, cy, r in [element, relay, element_inset, relay_inset]:
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)
canvas.save(destination / 'oven-wiring-diagram.webp', quality=90, method=6)
print('oven-wiring-diagram', canvas.size)
