"""Prepare the Fishers Electrolux EFME627UTT1 dryer blower wheel story images.

Usage: python3 scripts/prepare-electrolux-efme627-fishers-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last five digits of the
camera file (67794.jpg ... 68120.jpg) and motor-sheet.png, the "Motor" sheet
of the Electrolux exploded view listed for EFME627UTT1. The sheet is cropped to
the blower group; the blower wheel (callout 9) is circled and joined to an
inset of the technician's photo of the new part.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/electrolux-efme627-blower-wheel-fishers'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


for filename, name, box in [
    ('67801.jpg', 'cracked-blower-wheel-hub', (0, 180, 1932, 2112)),
    ('67794.jpg', 'electrolux-dryer', (560, 730, 1390, 2330)),
    ('67797.jpg', 'dryer-opened-lint', (0, 0, 1932, 2576)),
    ('67798.jpg', 'lint-around-blower', (0, 560, 1932, 2576)),
    ('67800.jpg', 'cracked-wheel-in-housing', (0, 300, 1932, 2232)),
    ('68118.jpg', 'old-blower-wheel', (0, 200, 1932, 2540)),
    ('68117.jpg', 'old-and-new-blower-wheel', (0, 250, 1932, 2460)),
    ('68116.jpg', 'motor-shaft', (0, 420, 1932, 2352)),
    ('68115.jpg', 'metal-insert-on-motor-shaft', (0, 330, 1932, 2330)),
    ('68119.jpg', 'blower-housing-empty', (0, 60, 1932, 2160)),
    ('68120.jpg', 'dryer-back-in-place', (215, 270, 1660, 2330)),
]:
    photo = open_photo(filename).crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number and the barcodes stay out of the crop.
label = open_photo('67796.jpg').rotate(39.4, expand=False, resample=Image.Resampling.BICUBIC)
label = label.crop((652, 1380, 1202, 1429))
label = label.resize((label.width * 2, label.height * 2), Image.Resampling.LANCZOS)
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# Diagram: blower group of the sheet, with the inset in the free lower right corner.
SCALE, TOP, HEIGHT = 1.8, 82, 1450
with Image.open(source / 'motor-sheet.png') as opened:
    sheet = opened.convert('RGB')
draw = ImageDraw.Draw(sheet)
draw.polygon([(sheet.width, 660), (1120, 700), (870, 845), (700, 942), (640, 975), (640, sheet.height),
              (sheet.width, sheet.height)], fill='white')
draw.rectangle((0, 1190, sheet.width, sheet.height), fill='white')
sheet = sheet.crop((0, TOP, sheet.width, HEIGHT))


def at(x, y):
    return x * SCALE, (y - TOP) * SCALE


canvas = sheet.resize((round(sheet.width * SCALE), round(sheet.height * SCALE)), Image.Resampling.LANCZOS)
draw = ImageDraw.Draw(canvas)
STROKE = 12
draw.ellipse((*at(362, 580), *at(700, 965)), outline='black', width=STROKE)
draw.line([at(652, 907), at(792, 990)], fill='black', width=STROKE)
(ix, iy), r = at(1010, 1132), round(262 * SCALE)
ix, iy = round(ix), round(iy)
photo = open_photo('68117.jpg').crop((0, 1100, 1330, 2430)).resize((2 * r, 2 * r), Image.Resampling.LANCZOS)
mask = Image.new('L', photo.size, 0)
ImageDraw.Draw(mask).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
canvas.paste(photo, (ix - r, iy - r), mask)
draw.ellipse((ix - r, iy - r, ix + r, iy + r), outline='black', width=STROKE)
canvas.save(destination / 'blower-wheel-diagram.webp', quality=90, method=6)
print('blower-wheel-diagram', canvas.size)
