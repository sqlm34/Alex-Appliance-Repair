"""Prepare the Whirlpool washer grinding noise (shift actuator) story images.

Usage: python3 scripts/prepare-whirlpool-shift-actuator-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last five digits of the
camera file (68432.jpg, 68433.jpg, 68434.jpg) and gearcase-sheet.png, the
"Gearcase, motor and pump parts" sheet of the Whirlpool exploded view listed
for WTW4816FW. The appliance label was not photographed: the sheet is for the
model whose control panel matches the washer in the photos. The shift actuator
(callout 10) is circled and joined to an inset of the technician's photo.
Numbers printed on the part are blurred.
"""
from pathlib import Path
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/whirlpool-shift-actuator-fishers'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


def blur(photo, corners, radius=22):
    mask = Image.new('L', photo.size, 0)
    ImageDraw.Draw(mask).polygon(corners, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(5))
    photo.paste(photo.filter(ImageFilter.GaussianBlur(radius)), (0, 0), mask)


washer, actuator, console = (open_photo(name) for name in ('68432.jpg', '68433.jpg', '68434.jpg'))
# Motor type and revision lines, file number, and the numbers molded into the switch block.
blur(actuator, [(1200, 1285), (1535, 1460), (1500, 1625), (1160, 1425)])
blur(actuator, [(1235, 1555), (1370, 1615), (1355, 1660), (1220, 1600)])
blur(actuator, [(470, 1040), (645, 1070), (625, 1440), (495, 1420)])

for photo, name, box in [
    (washer, 'whirlpool-washer', (0, 440, 1932, 2576)),
    (console, 'control-panel', (0, 840, 1932, 1500)),
    (console, 'rinse-and-locked-lights', (650, 920, 1330, 1420)),
    (actuator, 'shift-actuator', (0, 800, 1932, 2200)),
    (actuator, 'actuator-motor-and-lever', (850, 860, 1650, 1960)),
    (actuator, 'actuator-switch-and-spring', (150, 960, 950, 2060)),
]:
    photo = photo.crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=86, method=6)
    print(name, photo.size)

# Diagram: drive group of the sheet, without the dashed tub outline above it.
WIDTH, HEIGHT, STROKE, AA = 2420, 2210, 9, 2
with Image.open(source / 'gearcase-sheet.png') as opened:
    sheet = opened.convert('RGB')
draw = ImageDraw.Draw(sheet)
draw.rectangle((0, 0, 800, 205), fill='white')
draw.rectangle((755, 0, 988, 168), fill='white')
# Callout 12 moves a little to the left to make room for the ring.
callout = sheet.crop((927, 1032, 1009, 1094))
draw.rectangle((927, 1032, 1009, 1094), fill='white')
spot = (901, 1032, 983, 1094)
sheet.paste(ImageChops.darker(sheet.crop(spot), callout), spot[:2])
canvas = Image.new('RGB', (WIDTH, HEIGHT), 'white')
canvas.paste(sheet, (0, 0))
canvas = canvas.resize((WIDTH * AA, HEIGHT * AA), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(canvas)


def ring(cx, cy, r):
    draw.ellipse([v * AA for v in (cx - r, cy - r, cx + r, cy + r)], outline='black', width=STROKE * AA)


part, inset, radius = (1047, 1025), (1870, 1100), 520
ring(*part, 64)
draw.line([v * AA for v in (1092, 980, 1392, 900)], fill='black', width=STROKE * AA)
photo = actuator.crop((120, 860, 1660, 2400)).resize((2 * radius * AA,) * 2, Image.Resampling.LANCZOS)
mask = Image.new('L', photo.size, 0)
ImageDraw.Draw(mask).ellipse((0, 0, photo.width - 1, photo.height - 1), fill=255)
canvas.paste(photo, ((inset[0] - radius) * AA, (inset[1] - radius) * AA), mask)
ring(*inset, radius)
canvas = canvas.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
canvas.save(destination / 'shift-actuator-diagram.webp', quality=90, method=6)
print('shift-actuator-diagram', canvas.size)
