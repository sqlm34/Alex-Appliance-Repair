"""Prepare the LG DLG7051V gas dryer burnt lint story images.

Usage: python3 scripts/prepare-lg-dlg7051v-images.py SOURCE_DIR

SOURCE_DIR holds the technician photos named by the last five digits of the
camera file (68061.jpg ... 68442.jpg) and diagram-sheet.png, the lower part of
the LG sheet "13-3-2. Drum and Motor Assembly: Gas Type" listed for DLG7051V.
The two thermostats on the burner funnel (callouts M220 and M230) and the
thermistor on the blower housing (callout K550) are circled and joined to
insets of the new parts. Serial number and part codes stay out of the images.
"""
from pathlib import Path
import sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-dlg7051v-burnt-lint'
destination.mkdir(parents=True, exist_ok=True)


def open_photo(name):
    with Image.open(source / name) as opened:
        return ImageOps.exif_transpose(opened).convert('RGB')


def blur(photo, polygon, radius=14):
    """Blur a printed code; the edge is feathered so it does not stand out."""
    mask = Image.new('L', photo.size, 0)
    ImageDraw.Draw(mask).polygon(polygon, fill=255)
    return Image.composite(photo.filter(ImageFilter.GaussianBlur(radius)), photo,
                           mask.filter(ImageFilter.GaussianBlur(5)))


new_parts = open_photo('68442.jpg')
for box in [(800, 1315, 950, 1455), (1100, 1725, 1265, 1845)]:
    x0, y0, x1, y1 = box
    new_parts = blur(new_parts, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], 6)

codes = {
    '68064.jpg': [(1268, 1478), (1400, 1462), (1420, 1560), (1290, 1600)],
    '68072.jpg': [(355, 1790), (660, 1640), (720, 1880), (440, 2060)],
}
for filename, name, box in [
    ('68064.jpg', 'burnt-lint-gas-burner', (150, 0, 1932, 1860)),
    ('68062.jpg', 'lg-gas-dryer', (210, 430, 1932, 2400)),
    ('68065.jpg', 'dryer-opened-lint', (0, 0, 1932, 2230)),
    ('68066.jpg', 'scorched-lint-close-up', (0, 300, 1932, 2400)),
    ('68072.jpg', 'lint-on-gas-valve', (0, 150, 1932, 2576)),
    ('68441.jpg', 'blower-cover-lint', (60, 200, 1800, 2450)),
    ('68068.jpg', 'heat-marks-drum-inlet', (0, 100, 1932, 2576)),
    ('68442.jpg', 'new-thermostats-thermistor', (420, 480, 1620, 2130)),
    ('68439.jpg', 'dryer-cleaned-inside', (230, 560, 1640, 2070)),
]:
    photo = new_parts if filename == '68442.jpg' else open_photo(filename)
    if filename in codes:
        photo = blur(photo, codes[filename])
    photo = photo.crop(box)
    photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    photo.save(destination / (name + '.webp'), quality=84, method=6)
    print(name, photo.size)

# Model line only: the serial number stays out of the crop.
label = open_photo('68061.jpg').rotate(-5.8, center=(700, 1590), resample=Image.Resampling.BICUBIC)
MODEL_LINE = (540, 1560, 890, 1606)
label = label.crop(MODEL_LINE)
label = label.resize((label.width * 3, label.height * 3), Image.Resampling.LANCZOS)
label.save(destination / 'model-label.webp', lossless=True)
print('model-label', label.size)

# --- Diagram ------------------------------------------------------------------
SCALE, TOP, BOTTOM, WIDTH = 1.35, -395, 1490, 1616
with Image.open(source / 'diagram-sheet.png') as opened:
    sheet = opened.convert('RGB')
draw = ImageDraw.Draw(sheet)
# Only the blower, motor and burner groups are used: cut off what belongs to
# the upper part of the sheet, the orifice note and the page number.
for box in [(0, 0, 765, 250), (0, 0, 1005, 38), (1100, 0, 1616, 28), (1150, 985, 1616, 1100), (815, 1070, 920, 1100)]:
    draw.rectangle(box, fill='white')
sheet = sheet.point(lambda value: 255 if value > 225 else value)


def at(x, y):
    return x * SCALE, (y - TOP) * SCALE


canvas = Image.new('RGB', (round(WIDTH * SCALE), round((BOTTOM - TOP) * SCALE)), 'white')
canvas.paste(sheet.resize((round(WIDTH * SCALE), round(1100 * SCALE)), Image.Resampling.LANCZOS), (0, round(-TOP * SCALE)))
draw = ImageDraw.Draw(canvas)
STROKE, RADIUS = 12, 188


def inset(center, crop):
    (x, y), r = at(*center), round(RADIUS * SCALE)
    x, y = round(x), round(y)
    photo = new_parts.crop(crop).resize((2 * r, 2 * r), Image.Resampling.LANCZOS)
    mask = Image.new('L', photo.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
    canvas.paste(photo, (x - r, y - r), mask)
    draw.ellipse((x - r, y - r, x + r, y + r), outline='black', width=STROKE)


# Leader lines first, circles and insets on top of their ends.
draw.line([at(1144, -20), at(1144, 136)], fill='black', width=STROKE)
draw.line([at(330, 60), at(612, 642)], fill='black', width=STROKE)
draw.line([at(601, 802), at(541, 880), at(541, 1120)], fill='black', width=STROKE, joint='curve')
draw.ellipse((*at(1101, 132), *at(1180, 270)), outline='black', width=STROKE)
draw.ellipse((*at(590, 635), *at(666, 711)), outline='black', width=STROKE)
draw.ellipse((*at(590, 741), *at(666, 817)), outline='black', width=STROKE)
inset((1144, -195), (440, 690, 1120, 1370))
inset((330, 60), (545, 1040, 1225, 1720))
inset((541, 1290), (890, 1500, 1550, 2160))
canvas.save(destination / 'thermostats-thermistor-diagram.webp', quality=90, method=6)
print('thermostats-thermistor-diagram', canvas.size)
