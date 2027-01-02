"""Prepare the Carmel Samsung DV42H5200EF/A3 dryer no-heat story images.

Usage: python3 scripts/prepare-samsung-dv42h5200ef-carmel-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last five digits of the
camera file (68412.jpg ... 68431.jpg) plus heater-sheet.png and motor-sheet.png,
the heater duct and motor duct sheets of the Samsung exploded view listed for
DV42H5200EF/A3, version 03. The replaced parts are circled and joined to insets.
Serial number, stamped part numbers, household items and reflections are
cropped out or blurred.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

source = Path(sys.argv[1])
root = Path(__file__).resolve().parents[1]
destination = root / 'images/repair-cases/samsung-dv42h5200ef-carmel'
destination.mkdir(parents=True, exist_ok=True)

# Areas to blur, in full-size photo coordinates: polygon, blur radius.
PRIVATE = {
    '68412.jpg': [
        ([(560, 1190), (850, 1190), (850, 1338), (560, 1338)], 45),
        ([(1480, 560), (1932, 560), (1932, 1000), (1830, 925), (1700, 850), (1560, 745)], 40),
        ([(1835, 1200), (1932, 1180), (1932, 1690), (1700, 1600), (1745, 1480)], 40),
    ],
    '68427.jpg': [
        ([(985, 1040), (1150, 955), (1195, 1000), (1020, 1100)], 14),
        ([(1010, 2085), (1100, 2060), (1135, 2115), (1040, 2160)], 4),
        ([(255, 1450), (455, 1355), (490, 1420), (290, 1535)], 12),
    ],
    '68430.jpg': [
        ([(0, 0), (1932, 0), (1932, 440), (1640, 410), (1330, 340), (850, 200), (700, 215), (420, 270), (0, 270)], 40),
    ],
    '68431.jpg': [
        ([(0, 0), (700, 0), (400, 60), (160, 240), (100, 280), (0, 270)], 35),
        ([(1000, 0), (1932, 0), (1932, 330), (1765, 385), (1640, 225), (1500, 270), (1330, 170), (1130, 110)], 35),
    ],
}


def open_photo(name):
    with Image.open(source / name) as opened:
        photo = ImageOps.exif_transpose(opened).convert('RGB')
    for polygon, radius in PRIVATE.get(name, []):
        mask = Image.new('L', photo.size, 0)
        ImageDraw.Draw(mask).polygon(polygon, fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(8))
        photo = Image.composite(photo.filter(ImageFilter.GaussianBlur(radius)), photo, mask)
    return photo


for filename, name, box in [
    ('68412.jpg', 'samsung-dryer', (380, 610, 1840, 2420)),
    ('68416.jpg', 'broken-heating-coil', (0, 560, 1932, 2492)),
    ('68417.jpg', 'old-heating-element', (0, 250, 1750, 2490)),
    ('68418.jpg', 'dryer-inside-before', (0, 0, 1932, 2576)),
    ('68418.jpg', 'lint-and-debris', (1050, 1350, 1932, 2420)),
    ('68419.jpg', 'dryer-drum-out', (0, 880, 1932, 2500)),
    ('68423.jpg', 'dryer-inside-after', (0, 0, 1932, 2576)),
    ('68424.jpg', 'clean-base-heater-outlet', (0, 250, 1932, 2576)),
    ('68426.jpg', 'clean-lint-duct', (290, 0, 1932, 2576)),
    ('68427.jpg', 'new-heating-element', (0, 560, 1932, 2492)),
    ('68430.jpg', 'dryer-reassembly', (0, 250, 1750, 2520)),
    ('68431.jpg', 'drum-and-front-bulkhead', (0, 20, 1900, 2500)),
]:
    photo = open_photo(filename).crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number stays out of the crop.
label = open_photo('68414.jpg').rotate(-2.2, expand=False, resample=Image.Resampling.BICUBIC)
label = label.crop((130, 1455, 640, 1518))
label = label.resize((label.width * 2, label.height * 2), Image.Resampling.LANCZOS)
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

STROKE = 11


def circle_inset(canvas, photo, center, radius):
    photo = ImageOps.fit(photo, (2 * radius, 2 * radius), Image.Resampling.LANCZOS)
    mask = Image.new('L', photo.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 2 * radius - 1, 2 * radius - 1), fill=255)
    canvas.paste(photo, (center[0] - radius, center[1] - radius), mask)
    ImageDraw.Draw(canvas).ellipse((center[0] - radius, center[1] - radius, center[0] + radius, center[1] + radius),
                                   outline='black', width=STROKE)


def connect(canvas, start, start_radius, end, end_radius):
    """Line between two circles, drawn from edge to edge."""
    dx, dy = end[0] - start[0], end[1] - start[1]
    length = (dx * dx + dy * dy) ** 0.5
    ImageDraw.Draw(canvas).line([(start[0] + dx * start_radius / length, start[1] + dy * start_radius / length),
                                 (end[0] - dx * end_radius / length, end[1] - dy * end_radius / length)],
                                fill='black', width=STROKE)


# Heater duct sheet: heating element (callout 3) and thermal cut-off fuse (callout 4).
LEFT, SCALE = 130, 1.5
with Image.open(source / 'heater-sheet.png') as opened:
    sheet = opened.convert('RGB')
big = sheet.resize((round(sheet.width * SCALE), round(sheet.height * SCALE)), Image.Resampling.LANCZOS)
canvas = Image.new('RGB', (2150, big.height), 'white')
canvas.paste(big, (LEFT, 0))


def at(x, y):
    return round(x * SCALE) + LEFT, round(y * SCALE)


element = open_photo('68427.jpg').crop((130, 900, 1590, 2360))
fuse = open_photo('68427.jpg').crop((845, 1900, 1265, 2320))
fuse = ImageEnhance.Brightness(fuse).enhance(1.35)
element_center, element_radius = at(562, 655), round(190 * SCALE)
draw = ImageDraw.Draw(canvas)
draw.ellipse((element_center[0] - element_radius, element_center[1] - element_radius,
              element_center[0] + element_radius, element_center[1] + element_radius), outline='black', width=STROKE)
inset = (1760, 1290)
connect(canvas, element_center, element_radius, inset, 350)
circle_inset(canvas, element, inset, 350)
fuse_center, fuse_radius = at(262, 882), round(78 * SCALE)
draw.ellipse((fuse_center[0] - fuse_radius, fuse_center[1] - fuse_radius,
              fuse_center[0] + fuse_radius, fuse_center[1] + fuse_radius), outline='black', width=STROKE)
inset = (300, 760)
connect(canvas, fuse_center, fuse_radius, inset, 255)
circle_inset(canvas, fuse, inset, 255)
canvas.save(destination / 'heater-diagram.webp', quality=90, method=6)
print('heater-diagram', canvas.size)

# Motor duct sheet: idler pulley with its bracket (callout 2-8-7), neutral reference picture in the inset.
SCALE, TOP = 1.6, 75
with Image.open(source / 'motor-sheet.png') as opened:
    sheet = opened.convert('RGB')
ImageDraw.Draw(sheet).rectangle((0, 0, 383, 478), fill='white')
sheet = sheet.crop((0, TOP, sheet.width, sheet.height))
big = sheet.resize((round(sheet.width * SCALE), round(sheet.height * SCALE)), Image.Resampling.LANCZOS)
canvas = Image.new('RGB', (big.width + 560, big.height), 'white')
canvas.paste(big, (0, 0))
draw = ImageDraw.Draw(canvas)
center, radius = (round(983 * SCALE), round((694 - TOP) * SCALE)), round(136 * SCALE)
draw.ellipse((center[0] - radius, center[1] - radius, center[0] + radius, center[1] + radius),
             outline='black', width=STROKE)
with Image.open(root / 'images/repair-cases/samsung-dve45t3200w-carmel/idler-pulley-reference.webp') as opened:
    pulley = opened.convert('RGB').crop((40, 30, 1180, 1170))
inset = (canvas.width - 335, 480)
connect(canvas, center, radius, inset, 320)
circle_inset(canvas, pulley, inset, 320)
canvas.save(destination / 'idler-pulley-diagram.webp', quality=90, method=6)
print('idler-pulley-diagram', canvas.size)
