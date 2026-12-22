#!/usr/bin/env python3
"""Generates src/assets/city-block.svg, the axonometric city block on the homepage.

The drawing is split into five parts of the city, each a <g class="ax-zone"
data-zone="..."> that src/components/CityIndex.astro lights up when picked:

    buildings, streets, parks, nature, city

All colour comes from CSS classes (.ax-*) defined in src/styles/global.css, so the
drawing follows the light and dark themes. Re-run after changing the scene:

    python3 scripts/gen-city-block.py

It also prints the marker positions (percent of the drawing) used by
src/components/CityIndex.astro.
"""
import random
from pathlib import Path

OX, OY, W, H = 390, 170, 924, 646
TOP = 70  # extra room above the block for the neighbouring blocks

NAMES = {
    "city": "The whole city",
    "streets": "Streets",
    "buildings": "Buildings",
    "parks": "Parks and public spaces",
    "nature": "Natural features",
}


def P(x, y, z=0):
    return (OX + (x - y) * 36, OY + (x + y) * 18 - z * 36)


def pts(points):
    return " ".join(f"{a:.1f},{b:.1f}" for a, b in points)


groups = []  # (zone, [svg elements]), in paint order
cur = []


def zone(z):
    global cur
    cur = []
    groups.append((z, cur))


def raw(s):
    cur.append(s)


def poly(p3, cls):
    raw(f'<polygon class="{cls}" points="{pts([P(*p) for p in p3])}"/>')


def line(a, b, cls):
    (x1, y1), (x2, y2) = P(*a), P(*b)
    raw(f'<line class="{cls}" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')


def box(x0, x1, y0, y1, h, top="ax-top"):
    poly([(x0, y1, 0), (x1, y1, 0), (x1, y1, h), (x0, y1, h)], "ax-left")
    poly([(x1, y0, 0), (x1, y1, 0), (x1, y1, h), (x1, y0, h)], "ax-right")
    poly([(x0, y0, h), (x1, y0, h), (x1, y1, h), (x0, y1, h)], top)
    z = 0.7
    while z < h - 0.2:
        line((x0 + 0.15, y1, z), (x1 - 0.15, y1, z), "ax-floor")
        line((x1, y0 + 0.15, z), (x1, y1 - 0.15, z), "ax-floor")
        z += 0.7


def ghost(x0, x1, y0, y1, h):
    for face in (
        [(x0, y1, 0), (x1, y1, 0), (x1, y1, h), (x0, y1, h)],
        [(x1, y0, 0), (x1, y1, 0), (x1, y1, h), (x1, y0, h)],
        [(x0, y0, h), (x1, y0, h), (x1, y1, h), (x0, y1, h)],
    ):
        poly(face, "ax-ghost")


def tree(x, y, r=12):
    line((x, y, 0), (x, y, 0.55), "ax-trunk")
    cx, cy = P(x, y, 0.85)
    raw(f'<circle class="ax-veg" cx="{cx:.1f}" cy="{cy:.1f}" r="{r}"/>')
    raw(f'<path class="ax-veg-line" d="M{cx - r * 0.45:.1f} {cy + 1:.1f} q{r * 0.45:.1f} {-r * 0.7:.1f} {r * 0.9:.1f} 0"/>')


def person(x, y, shirt="a", kid=False):
    sx, sy = P(x, y)
    h = 13 * (0.7 if kid else 1)
    raw(f'<path class="ax-person" d="M{sx - 1.5:.1f} {sy:.1f} L{sx:.1f} {sy - h * 0.45:.1f} L{sx + 1.5:.1f} {sy:.1f}"/>')
    raw(f'<rect class="ax-shirt-{shirt}" x="{sx - 2.6:.1f}" y="{sy - h * 0.85:.1f}" width="5.2" height="{h * 0.45:.1f}" rx="2"/>')
    raw(f'<circle class="ax-head" cx="{sx:.1f}" cy="{sy - h - 1.5:.1f}" r="2.6"/>')


def bike(x, y):
    sx, sy = P(x, y)
    for dx in (-6, 6):
        raw(f'<ellipse class="ax-court" cx="{sx + dx:.1f}" cy="{sy - 3:.1f}" rx="4" ry="3.2"/>')
    raw(
        f'<path class="ax-person" d="M{sx - 6:.1f} {sy - 3:.1f} L{sx - 1:.1f} {sy - 9:.1f} L{sx + 6:.1f} {sy - 3:.1f} '
        f'M{sx - 1:.1f} {sy - 9:.1f} L{sx - 2:.1f} {sy - 12:.1f} M{sx + 4:.1f} {sy - 10:.1f} L{sx + 6:.1f} {sy - 3:.1f}"/>'
    )
    raw(f'<line class="ax-rider" x1="{sx - 1:.1f}" y1="{sy - 14.5:.1f}" x2="{sx - 2:.1f}" y2="{sy - 9:.1f}"/>')
    raw(f'<circle class="ax-head" cx="{sx - 1:.1f}" cy="{sy - 17:.1f}" r="2.5"/>')


def dog(x, y):
    sx, sy = P(x, y)
    raw(f'<path class="ax-person" d="M{sx - 5:.1f} {sy:.1f} v-4 h8 v4 M{sx + 3:.1f} {sy - 4:.1f} l2 -3 h2"/>')


random.seed(7)

# The whole city: neighbouring blocks, then the ground slab
zone("city")
for b in ((-3.2, -1.2, -3.0, -1.0, 2.2), (0.6, 2.8, -3.0, -1.0, 3.4), (3.6, 6.0, -3.0, -1.2, 1.6),
          (6.8, 8.8, -2.8, -1.0, 2.6), (-3.2, -1.2, 0.4, 2.8, 3.0), (-3.2, -1.2, 4.8, 7.0, 1.6)):
    ghost(*b)
line((-3.6, -0.6, 0), (10, -0.6, 0), "ax-ghost-line")
line((-0.6, -3.6, 0), (-0.6, 8, 0), "ax-ghost-line")
poly([(0, 10, 0), (14, 10, 0), (14, 10, -0.4), (0, 10, -0.4)], "ax-slab-l")
poly([(14, 0, 0), (14, 10, 0), (14, 10, -0.4), (14, 0, -0.4)], "ax-slab-r")
poly([(0, 0, 0), (14, 0, 0), (14, 10, 0), (0, 10, 0)], "ax-ground ax-edge")

# Streets: carriageway, then rain gardens along the kerb
zone("streets")
poly([(0, 3.3, 0), (14, 3.3, 0), (14, 4.6, 0), (0, 4.6, 0)], "ax-street")
x = 0.3
while x < 13.6:
    line((x, 3.95, 0), (x + 0.5, 3.95, 0), "ax-dash")
    x += 1.0
for a, b in ((0.2, 3.3), (4.4, 7.2), (8.6, 13.8)):
    poly([(a, 4.6, 0), (b, 4.6, 0), (b, 4.95, 0), (a, 4.95, 0)], "ax-veg")
    for _ in range(int((b - a) * 7)):
        gx, gy = random.uniform(a + 0.05, b - 0.05), random.uniform(4.65, 4.9)
        line((gx, gy, 0), (gx, gy, random.uniform(0.1, 0.22)), "ax-veg-line")

# Buildings, back row: green roof, solar roof, green wall, cool roof
zone("buildings")
box(0.8, 3.2, 0.6, 3.0, 4.2, top="ax-veg")
for _ in range(46):
    gx, gy = random.uniform(1.0, 3.0), random.uniform(0.8, 2.8)
    line((gx, gy, 4.2), (gx, gy, 4.2 + random.uniform(0.08, 0.2)), "ax-veg-line")
box(4.0, 6.6, 0.6, 3.0, 2.6)
for i in range(3):
    for j in range(2):
        x0, y0 = 4.3 + i * 0.75, 0.9 + j * 1.0
        poly([(x0, y0, 2.6), (x0 + 0.6, y0, 2.6), (x0 + 0.6, y0 + 0.8, 2.6), (x0, y0 + 0.8, 2.6)], "ax-solar")
box(7.4, 9.4, 0.6, 3.0, 5.0)
for vx in (7.6, 7.9, 8.2, 8.5, 8.8, 9.1):
    top, z, vine = random.uniform(2.8, 4.6), 0.1, []
    while z < top:
        vine.append(P(vx + 0.06 * (-1) ** int(z * 5), 3.0, z))
        z += 0.2
    raw(f'<polyline class="ax-vine" points="{pts(vine)}"/>')
    for _ in range(int(top * 3)):
        lx, ly = P(vx + random.uniform(-0.12, 0.12), 3.0, random.uniform(0.2, top))
        raw(f'<circle class="ax-leaf" cx="{lx:.1f}" cy="{ly:.1f}" r="2.6"/>')
box(10.2, 13.2, 0.6, 3.0, 1.9, top="ax-cool")
for i in range(1, 8):
    a = 10.2 + i * 0.375
    line((a, 0.7, 1.9), (a, 2.9, 1.9), "ax-cool-line")

# Street trees, a bus shelter with people waiting, a cyclist
zone("streets")
for tx in (0.9, 2.9, 4.9, 6.9, 8.9, 10.9, 12.9):
    tree(tx, 3.55)
for px, py in ((10.0, 4.7), (11.3, 4.7), (10.0, 5.0), (11.3, 5.0)):
    line((px, py, 0), (px, py, 0.75), "ax-post")
poly([(9.9, 4.62, 0.75), (11.4, 4.62, 0.75), (11.4, 5.05, 0.75), (9.9, 5.05, 0.75)], "ax-veg")
poly([(10.0, 4.7, 0.1), (11.3, 4.7, 0.1), (11.3, 4.7, 0.6), (10.0, 4.7, 0.6)], "ax-glass")
person(10.6, 4.85, "b")
person(10.95, 4.88)
bike(6.2, 4.2)

# Parks and public spaces: the water square (sunken)
zone("parks")
x0, x1, y0, y1, d = 0.8, 4.4, 5.0, 7.2, 0.45
raw(f'<clipPath id="ax-pit"><polygon points="{pts([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)])}"/></clipPath>')
raw('<g clip-path="url(#ax-pit)">')
poly([(x0, y0, -d), (x1 + 1, y0, -d), (x1 + 1, y1 + 1, -d), (x0, y1 + 1, -d)], "ax-pit-floor")
poly([(x0 + 0.5, y0 + 0.5, -d), (x1 + 0.2, y0 + 0.5, -d), (x1 + 0.2, y1 + 0.2, -d), (x0 + 0.5, y1 + 0.2, -d)], "ax-water")
for k in range(5):
    wy = y0 + 0.9 + k * 0.42
    line((x0 + 0.9, wy, -d), (x0 + 1.6, wy, -d), "ax-water-line")
    line((x0 + 2.2, wy + 0.15, -d), (x0 + 3.0, wy + 0.15, -d), "ax-water-line")
poly([(x0, y0, 0), (x1, y0, 0), (x1, y0, -d), (x0, y0, -d)], "ax-right")
poly([(x0, y0, 0), (x0, y1, 0), (x0, y1, -d), (x0, y0, -d)], "ax-left")
for s in (0.15, 0.3):
    line((x0, y0 + s, -s), (x1, y0 + s, -s), "ax-floor")
raw("</g>")
poly([(x0, y0, 0), (x1, y0, 0), (x1, y1, 0), (x0, y1, 0)], "ax-outline")

# Natural features: a daylighted creek running down to the river
zone("nature")
creek = [(7.75, 4.95), (8.1, 5.6), (7.8, 6.3), (8.15, 7.0), (7.95, 7.7)]
poly([(cx - 0.18, cy, 0) for cx, cy in creek] + [(cx + 0.18, cy, 0) for cx, cy in reversed(creek)], "ax-water")
for cx, cy in creek[1:-1]:
    line((cx - 0.08, cy, 0), (cx + 0.06, cy + 0.12, 0), "ax-water-line")

# Buildings, front row, with a rain barrel
zone("buildings")
box(5.2, 7.4, 5.2, 7.2, 1.8)
bx, by = P(7.5, 7.4)
tx, ty = P(7.5, 7.4, 0.5)
raw(f'<rect class="ax-barrel" x="{bx - 7:.1f}" y="{ty:.1f}" width="14" height="{by - ty:.1f}"/>')
raw(f'<ellipse class="ax-glass" cx="{tx:.1f}" cy="{ty:.1f}" rx="7" ry="3.5"/>')

# Parks: a cool schoolyard and a pocket park, with people
zone("parks")
poly([(8.4, 5.0, 0), (10.8, 5.0, 0), (10.8, 7.2, 0), (8.4, 7.2, 0)], "ax-yard")
cx, cy = P(9.6, 6.1)
raw(f'<ellipse class="ax-court" cx="{cx:.1f}" cy="{cy:.1f}" rx="30" ry="15"/>')
line((8.4, 6.1, 0), (10.8, 6.1, 0), "ax-court")
for t in ((8.7, 5.3), (10.5, 5.3), (8.7, 6.9)):
    tree(*t, r=10)
person(9.3, 6.5, kid=True)
person(10.1, 5.8, "b", kid=True)
person(9.9, 6.8, "c", kid=True)
poly([(11.0, 5.0, 0), (12.2, 5.0, 0), (12.2, 7.2, 0), (11.0, 7.2, 0)], "ax-veg")
line((11.2, 6.6, 0.15), (11.8, 6.6, 0.15), "ax-bench")
for t in ((11.4, 5.4), (11.9, 6.0), (11.35, 6.2)):
    tree(*t, r=9)
person(11.5, 6.75, "c")
person(12.0, 7.45)
dog(12.35, 7.5)

zone("buildings")
box(12.4, 13.6, 5.2, 7.2, 3.0)

# Natural features: marsh edge, wetland pools, shore trees, the river
zone("nature")
poly([(0, 7.7, 0), (14, 7.7, 0), (14, 8.5, 0), (0, 8.5, 0)], "ax-marsh")
for _ in range(150):
    rx, ry = random.uniform(0.1, 13.9), random.uniform(7.75, 8.6)
    line((rx, ry, 0), (rx + random.uniform(-0.05, 0.05), ry, random.uniform(0.15, 0.38)), "ax-veg-line")
for cx, cy, rx in ((8.6, 8.05, 0.45), (9.6, 8.15, 0.3), (7.2, 8.1, 0.35)):
    poly([(cx - rx, cy - 0.12, 0), (cx + rx, cy - 0.12, 0), (cx + rx, cy + 0.12, 0), (cx - rx, cy + 0.12, 0)], "ax-water")
for t in ((12.3, 7.95), (12.9, 8.15), (13.4, 7.9), (1.0, 8.0), (1.6, 8.2)):
    tree(*t, r=10)
poly([(0, 8.5, 0), (14, 8.5, 0), (14, 10, 0), (0, 10, 0)], "ax-river")
raw('<g class="ax-ripple">')
for _ in range(40):
    wx, wy = random.uniform(0.2, 13.0), random.uniform(8.75, 9.85)
    line((wx, wy, 0), (wx + random.uniform(0.3, 0.8), wy, 0), "ax-water-line")
raw("</g>")
line((0, 8.5, 0), (14, 8.5, 0), "ax-shore")

out = []
for z, els in groups:
    out.append(f'<g class="ax-zone" data-zone="{z}"><title>{NAMES[z]}</title>' + "".join(els) + "</g>")

# Map grid over the whole block, shown when "The whole city" is picked
grid = []
for i in range(1, 14):
    (x1, y1), (x2, y2) = P(i, 0), P(i, 10)
    grid.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
for j in range(1, 10):
    (x1, y1), (x2, y2) = P(0, j), P(14, j)
    grid.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
grid.append(f'<polygon class="ax-grid-edge" points="{pts([P(0, 0), P(14, 0), P(14, 10), P(0, 10)])}"/>')
out.append('<g class="ax-grid">' + "".join(grid) + "</g>")

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-TOP} {W} {H + TOP}" class="ax" aria-hidden="true" focusable="false">\n'
    + "\n".join(out)
    + "\n</svg>\n"
)
target = Path(__file__).resolve().parent.parent / "src" / "assets" / "city-block.svg"
target.write_text(svg)

anchors = {
    "buildings": (8.4, 1.8, 5.0),
    "streets": (6.0, 3.95, 0),
    "parks": (9.6, 6.1, 0),
    "nature": (7.0, 9.2, 0),
    "city": (-2.2, 1.6, 3.0),
}
for name, a in anchors.items():
    sx, sy = P(*a)
    print(f"{name}: left {sx / W * 100:.2f}%  top {(sy + TOP) / (H + TOP) * 100:.2f}%")
