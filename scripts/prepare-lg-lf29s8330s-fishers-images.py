"""Prepare the Fishers LG LF29S8330S refrigerator filter housing story images.

Usage: python3 scripts/prepare-lg-lf29s8330s-fishers-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last five digits of the
camera file (67808.jpg, 68080.jpg ... 68113.jpg) and filter-sheet.png, the
water filter group of LG's exploded view for LF29S8330S ("Ice maker & ice bin
parts") as listed by Reliable Parts. The filter head (callout 624G) is circled
and joined to an inset of the technician's photo of the new part.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-lf29s8330s-filter-housing-fishers'
destination.mkdir(parents=True, exist_ok=True)

# Areas blurred before cropping: part numbers written on the bag or printed on the valve.
BLUR = {
    '68083.jpg': [(600, 1600, 860, 1725)],
    '68082.jpg': [(1130, 740, 1480, 1080)],
    '68084.jpg': [(1690, 1000, 1850, 1160)],
}


def open_photo(name):
    with Image.open(source / name) as opened:
        photo = ImageOps.exif_transpose(opened).convert('RGB')
    for box in BLUR.get(name, []):
        photo.paste(photo.crop(box).filter(ImageFilter.GaussianBlur(26)), box)
    return photo


for filename, name, box in [
    ('68083.jpg', 'old-and-new-filter-housing', (0, 640, 1840, 1724)),
    ('67808.jpg', 'inside-filter-housing', (0, 340, 1932, 2272)),
    ('68080.jpg', 'filter-housing-in-door', (240, 900, 1932, 2200)),
    ('68081.jpg', 'water-drops-under-door', (0, 1440, 1932, 2576)),
    ('68082.jpg', 'door-panel-water-parts', (0, 990, 1660, 2480)),
    ('68084.jpg', 'new-filter-housing-installed', (0, 440, 1932, 2430)),
    ('68086.jpg', 'door-with-panel-removed', (0, 380, 1640, 2420)),
]:
    photo = open_photo(filename).crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number and the barcodes stay out of the crop.
label = open_photo('68113.jpg').rotate(3.4, expand=False, resample=Image.Resampling.BICUBIC)
label = label.crop((484, 560, 872, 621))
label = label.resize((label.width * 2, label.height * 2), Image.Resampling.LANCZOS)
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# Diagram: original sheet at double size, with room on the left for the inset.
SHIFT, STROKE = 980, 12
with Image.open(source / 'filter-sheet.png') as opened:
    sheet = opened.convert('RGB')
ImageDraw.Draw(sheet).rectangle((985, 0, sheet.width, 45), fill='white')
sheet = sheet.resize((sheet.width * 2, sheet.height * 2), Image.Resampling.LANCZOS)
canvas = Image.new('RGB', (SHIFT + sheet.width, sheet.height), 'white')
canvas.paste(sheet, (SHIFT, 0))
draw = ImageDraw.Draw(canvas)
cx, cy, rx, ry = SHIFT + 366, 1318, 142, 122      # filter head on the sheet
ix, iy, r = 480, 1318, 440                        # inset
draw.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), outline='black', width=STROKE)
draw.line([(cx - rx + 4, cy), (ix + r - 4, iy)], fill='black', width=STROKE)
size = 2 * r
photo = open_photo('68083.jpg').crop((1010, 900, 1840, 1730)).resize((size, size), Image.Resampling.LANCZOS)
mask = Image.new('L', (size, size), 0)
ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
canvas.paste(photo, (ix - r, iy - r), mask)
draw.ellipse((ix - r, iy - r, ix + r, iy + r), outline='black', width=STROKE)
canvas = canvas.crop((0, 70, canvas.width, canvas.height))
canvas.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
canvas.save(destination / 'filter-housing-diagram.webp', quality=90, method=6)
print('filter-housing-diagram', canvas.size)
