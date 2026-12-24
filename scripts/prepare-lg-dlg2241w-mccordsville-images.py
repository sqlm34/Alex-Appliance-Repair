"""Prepare the McCordsville LG DLG2241W gas dryer igniter story images.

Usage: python3 scripts/prepare-lg-dlg2241w-mccordsville-images.py SOURCE_DIR
Needs Pillow, numpy and opencv-python-headless.

SOURCE_DIR holds the technician photos (dryer-front, label, front-panel-off,
gas-valve, new-igniter, igniter-out; .png or .jpg) and diagram-sheet.png, the
LG service-manual sheet "12-3-2. Drum & Motor Assembly: Gas type" listed for
DLG2241W (ABWEEUS). The heading, page number and orifice note are removed. The
igniter (callout M160) is circled and joined to an inset of the new part.
All codes printed on the parts box and on the igniter connector are removed.
"""
from pathlib import Path
import math
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageOps

source = Path(sys.argv[1])
destination = Path(__file__).resolve().parents[1] / 'images/repair-cases/lg-dlg2241w-igniter-mccordsville'
destination.mkdir(parents=True, exist_ok=True)


def load(name):
    path = next(p for p in (source / (name + '.png'), source / (name + '.jpg')) if p.exists())
    with Image.open(path) as opened:
        return cv2.cvtColor(np.array(ImageOps.exif_transpose(opened).convert('RGB')), cv2.COLOR_RGB2BGR)


def save(image, name, box=None, limit=1600, **options):
    out = Image.fromarray(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))
    if box:
        out = out.crop(box)
    out.thumbnail((limit, limit), Image.Resampling.LANCZOS)
    out.save(destination / (name + '.webp'), **(options or {'quality': 84, 'method': 6}))
    print(name, out.size)


# --- Photos -----------------------------------------------------------------
front = load('dryer-front')
glass = np.zeros(front.shape[:2], np.uint8)
cv2.ellipse(glass, (944, 764), (225, 232), 0, 0, 360, 255, -1)
cv2.circle(glass, (940, 1528), 34, 255, -1)
alpha = cv2.GaussianBlur(glass, (0, 0), 12)[..., None] / 255
front = (front * (1 - alpha) + cv2.GaussianBlur(front, (0, 0), 22) * alpha).astype(np.uint8)
save(front, 'dryer-front', (100, 130, 1800, 2397))
save(load('front-panel-off'), 'front-panel-off', (330, 120, 1440, 1600))
save(load('gas-valve'), 'gas-valve')
save(load('igniter-out'), 'igniter-out')

# Model line only: no serial number or product code.
label = load('label')
turn = cv2.getRotationMatrix2D((420, 1330), 23.0, 1)
label = cv2.warpAffine(label, turn, (2400, 1800), flags=cv2.INTER_CUBIC)
LABEL_BOX = (408, 1310, 740, 1344)
save(label, 'model-label', LABEL_BOX, lossless=True)

# --- New igniter: outline, redaction and cut-out ------------------------------
photo = load('new-igniter')
H, W = photo.shape[:2]


def points(values):
    return np.array(values, float) + [50, 1350]


def polygon(values):
    mask = np.zeros((H, W), np.uint8)
    cv2.fillPoly(mask, [np.round(points(values) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4)
    return mask


def wire(values, thickness=18):
    mask = np.zeros((H, W), np.uint8)
    path = points(values)
    xs = np.arange(path[0, 0], path[-1, 0], 4)
    ys = np.convolve(np.pad(np.interp(xs, path[:, 0], path[:, 1]), 4, 'edge'), np.ones(9) / 9, 'valid')
    cv2.polylines(mask, [np.round(np.stack([xs, ys], 1) * 16).astype(np.int32)], False, 255, thickness, cv2.LINE_AA, 4)
    return mask


BODY = [(41,352),(44,337),(54,323),(67,317),(71,312),(105,307),(150,302),(200,297),(250,292),(300,285),(350,278),(400,272),(455,261),(462,257),(503,254),(506,245),(513,236),(526,230),(559,226),(553,196),(553,183),(560,178),(589,178),(589,171),(600,163),(650,159),(675,156),(679,165),(686,200),(688,214),(699,216),(703,226),(708,239),(722,242),(727,249),(724,258),(712,262),(728,266),(735,276),(715,287),(711,300),(714,315),(711,333),(700,335),(707,343),(710,365),(711,412),(640,420),(577,431),(575,410),(572,390),(569,365),(567,351),(525,351),(514,347),(500,346),(464,346),(456,339),(456,336),(163,379),(75,391),(56,386),(45,370)]
CONNECTOR = [(1496,75),(1501,71),(1507,68),(1510,63),(1560,51),(1650,35),(1711,19),(1715,23),(1745,104),(1741,111),(1700,129),(1620,147),(1532,164),(1528,155),(1519,152),(1508,125),(1501,100),(1495,79)]
WIRE_1 = [(715,250),(750,248),(800,235.5),(850,226),(900,210.5),(950,195.5),(1000,186),(1050,175.5),(1100,166),(1150,159),(1200,150),(1250,141),(1300,137),(1350,135),(1400,130.5),(1450,120),(1502,104)]
WIRE_2 = [(722,276),(750,274),(800,266),(850,262),(900,258.5),(950,257),(1000,251),(1050,240),(1100,225),(1150,206.5),(1200,187.5),(1250,169),(1300,154),(1350,145),(1400,141),(1450,139),(1512,137)]
igniter = np.maximum.reduce([polygon(BODY), polygon(CONNECTOR), wire(WIRE_1), wire(WIRE_2)])
hole = np.zeros_like(igniter)
cv2.circle(hole, (677, 1550), 15, 255, -1, cv2.LINE_AA)
igniter = np.minimum(igniter, 255 - hole)

# Connector: take off the printed codes.
printed = polygon([(1580,70),(1615,46),(1690,31),(1716,104),(1665,122),(1600,116),(1582,100)])
gray = cv2.cvtColor(photo, cv2.COLOR_BGR2GRAY)
closed = cv2.morphologyEx(gray, cv2.MORPH_CLOSE, np.ones((31, 31), np.uint8))
text = ((closed.astype(int) - gray > 14) & (printed > 0)).astype(np.uint8) * 255
text = cv2.dilate(text, np.ones((7, 7), np.uint8))
photo = cv2.inpaint(photo, text, 5, cv2.INPAINT_TELEA)
alpha = cv2.GaussianBlur(cv2.dilate(text, np.ones((5, 5), np.uint8)), (0, 0), 2)[..., None] / 255
photo = (photo * (1 - alpha) + cv2.GaussianBlur(photo, (0, 0), 3) * alpha).astype(np.uint8)

# Box label: replace the whole printed area with plain label paper.
paper_area = polygon([(161, 236), (822, 161), (859, 519), (153, 617)])
gray = cv2.cvtColor(photo, cv2.COLOR_BGR2GRAY)
closed = cv2.morphologyEx(gray, cv2.MORPH_CLOSE, np.ones((41, 41), np.uint8))
blank = (paper_area > 200) & (cv2.dilate(igniter, np.ones((15, 15), np.uint8)) == 0) & (gray > closed - 6)


def terms(x, y):
    return np.stack([np.ones_like(x, float), x / 1e3, y / 1e3, x * y / 1e6, (x / 1e3) ** 2, (y / 1e3) ** 2], -1)


yy, xx = np.mgrid[0:H, 0:W]
fit, *_ = np.linalg.lstsq(terms(*np.nonzero(blank)[::-1]), gray[blank].astype(float), rcond=None)
median = np.median(photo[blank], 0)
paper = median * ((terms(xx, yy) @ fit) / np.median(gray[blank]))[..., None]
paper += cv2.GaussianBlur(np.random.default_rng(1).normal(0, 5, (H, W)), (0, 0), 1)[..., None]
shadow = cv2.GaussianBlur(np.roll(igniter, (10, 4), (0, 1)), (0, 0), 9) / 255 * .22
paper *= (1 - shadow)[..., None]
alpha = ((paper_area / 255) * (1 - igniter / 255))[..., None]
redacted = (photo * (1 - alpha) + np.clip(paper, 0, 255) * alpha).astype(np.uint8)
save(redacted, 'new-igniter', (0, 1120, 1932, 2222))

edge = cv2.GaussianBlur(igniter, (0, 0), .7)[..., None] / 255
cutout = (photo * edge + 255 * (1 - edge)).astype(np.uint8)

# --- Diagram ------------------------------------------------------------------
sheet = load('diagram-sheet')
sheet = np.where(sheet.min(-1, keepdims=True) > 228, 255, sheet).astype(np.uint8)
for x0, y0, x1, y1 in [(0, 0, 900, 24), (880, 1660, 1324, 1740), (625, 1765, 680, 1800)]:
    sheet[y0:y1, x0:x1] = 255  # heading, orifice note, page number
SCALE, SIDE, PAD = 1.1, 740, 30
sheet = cv2.resize(sheet, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_LANCZOS4)
canvas = Image.new('RGB', (SIDE + sheet.shape[1], sheet.shape[0] + 2 * PAD), 'white')
canvas.paste(Image.fromarray(cv2.cvtColor(sheet, cv2.COLOR_BGR2RGB)), (SIDE, PAD))
draw = ImageDraw.Draw(canvas)
STROKE = 12
part = (SIDE + 183 * SCALE, PAD + 1477 * SCALE, 68 * SCALE)
inset = (360, 1010, 335)
(ax, ay, ar), (bx, by, br) = part, inset
length = math.hypot(bx - ax, by - ay)
ux, uy = (bx - ax) / length, (by - ay) / length
draw.line([(ax + ux * ar, ay + uy * ar), (bx - ux * br, by - uy * br)], fill='black', width=STROKE)
size = inset[2] * 2
crop = Image.fromarray(cv2.cvtColor(cutout, cv2.COLOR_BGR2RGB)).crop((40, 1190, 1060, 2210))
crop = crop.resize((size, size), Image.Resampling.LANCZOS)
mask = Image.new('L', (size, size), 0)
ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
canvas.paste(crop, (inset[0] - inset[2], inset[1] - inset[2]), mask)
for cx, cy, r in (part, inset):
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline='black', width=STROKE)
canvas.save(destination / 'igniter-diagram.webp', quality=90, method=6)
print('igniter-diagram', canvas.size)
