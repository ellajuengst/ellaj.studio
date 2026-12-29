"""Builds the Ellaj font from the logo letters and the drawn glyphs.

    python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
    .venv/bin/python build.py

Writes Ellaj-Regular.otf (to install) and .woff2 (for the web) to src/assets/fonts.
"""
import random
from math import ceil, hypot, sin, tau
from pathlib import Path

import numpy as np
from fontTools.agl import UV2AGL
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.t2CharStringPen import T2CharStringPen
from shapely import affinity
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

from drawn_glyphs import DRAWN, FINE_PEN
from logo_letters import logo_letters
from settings import (
    ASCENT, CAP_HEIGHT, DESCENT, FAMILY, LEAN, SIDE_BEARING, SPACE_WIDTH, STROKE, UNITS_PER_EM, X_HEIGHT,
)

OUTPUT = Path(__file__).parents[2] / 'src/assets/fonts'
DOT_RADIUS = 78  # the logo's dots
CLOSEST = 45  # letters never sit closer than this


def spline(points, spacing=8):
    """A smooth curve through the points, as closely spaced points."""
    points = [np.array(p, float) for p in points]
    closed = np.allclose(points[0], points[-1])
    before = points[-2] if closed else 2 * points[0] - points[1]
    after = points[1] if closed else 2 * points[-1] - points[-2]
    padded = [before, *points, after]
    curve = []
    for p0, p1, p2, p3 in zip(padded, padded[1:], padded[2:], padded[3:]):
        for t in np.arange(0, 1, spacing / max(spacing, hypot(*(p2 - p1)))):
            curve.append(0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t**2 + (3 * p1 - p0 - 3 * p2 + p3) * t**3))
    return [*curve, points[-1]]


def ink(stroke, pen, rng):
    """One pen stroke, with the slight drift and uneven pressure of a hand."""
    if len(stroke) == 1:
        circle = Point(stroke[0]).buffer(DOT_RADIUS)
        return affinity.rotate(affinity.scale(circle, rng.uniform(0.95, 1.03), rng.uniform(0.95, 1.03)), rng.uniform(0, 90))
    path = spline(stroke)
    drift, pressure = rng.uniform(0, tau), rng.uniform(0, tau)
    closed = np.allclose(stroke[0], stroke[-1])
    circles, travelled = [], 0
    for i, (x, y) in enumerate(path):
        if i:
            travelled += hypot(*(path[i] - path[i - 1]))
        wave = travelled / 420 * tau
        # Closed shapes don't drift, so that their ends still meet.
        nudge = 0 if closed else 5 * (sin(wave + drift) - sin(drift))
        radius = pen / 2 * (1 + 0.03 * sin(wave * 0.8 + pressure))
        circles.append((Point(x + nudge, y + nudge * 0.6), radius))
    return unary_union([
        unary_union([a.buffer(ra), b.buffer(rb)]).convex_hull for (a, ra), (b, rb) in zip(circles, circles[1:])
    ])


def draw(character):
    rng = random.Random(character)  # the same wobble on every build
    pen = STROKE * FINE_PEN.get(character, 1)
    shape = unary_union([ink(stroke, pen, rng) for stroke in DRAWN[character]])
    shape = shape.buffer(9).buffer(-9)  # soften the inside corners, as ink does
    return affinity.affine_transform(shape, [1, -LEAN, 0, 1, 0, 0])


def soften(ring, amount=13, spacing=4):
    """Evens out small lumps by averaging each point with its neighbours."""
    line = LineString(ring.coords)
    count = ceil(line.length / spacing)
    points = np.array([line.interpolate(i / count, normalized=True).coords[0] for i in range(count)])
    amount = min(amount, line.length / 45)
    reach = ceil(3 * amount / spacing)
    offsets = np.arange(-reach, reach + 1)
    weights = np.exp(-0.5 * (offsets * spacing / amount) ** 2)
    weights /= weights.sum()
    return sum(w * np.roll(points, o, axis=0) for w, o in zip(weights, offsets))


def outline(shape):
    """A shape's contours: outsides anticlockwise, holes clockwise."""
    contours = []
    for part in getattr(shape, 'geoms', [shape]):
        for ring, is_hole in [(part.exterior, False), *((hole, True) for hole in part.interiors)]:
            if Polygon(ring).area < 150:
                continue
            points = soften(ring)
            is_clockwise = not Polygon(points).exterior.is_ccw
            contours.append(points[::-1] if is_clockwise != is_hole else points)
    return contours


def write_contour(points, pen, spacing=34):
    """Writes a contour as smooth curves through evenly spaced points on it."""
    length = np.hypot(*(np.roll(points, -1, axis=0) - points).T).sum()
    count = max(8, round(length / spacing))
    nodes = [points[round(i * len(points) / count) % len(points)] for i in range(count)]
    pen.moveTo(tuple(nodes[0]))
    for i in range(count):
        p0, p1, p2, p3 = (nodes[(i + k) % count] for k in (-1, 0, 1, 2))
        pen.curveTo(tuple(p1 + (p2 - p0) / 6), tuple(p2 - (p3 - p1) / 6), tuple(p2))
    pen.closePath()


def edges(shape, step=20):
    """The left and right edge of a shape at each height."""
    left, _, right, _ = shape.bounds
    result = {}
    for y in range(DESCENT, ASCENT, step):
        slice_ = shape.intersection(LineString([(left - 1, y), (right + 1, y)]))
        if not slice_.is_empty:
            result[y] = (slice_.bounds[0], slice_.bounds[2])
    return result


def kerning(shapes, widths):
    """Tightens pairs with a wide gap, such as To, and loosens any that touch, such as jj."""
    letters = [c for c in shapes if c.isalpha()]
    profile = {c: edges(shapes[c]) for c in [*letters, '.', ',']}
    pairs = {}
    for first in letters:
        for second in profile:
            # Look slightly above and below too, so diagonals don't collide.
            gaps = [
                widths[first] - right + profile[second][y + near][0]
                for y, (_, right) in profile[first].items()
                for near in (-60, -40, -20, 0, 20, 40, 60)
                if y + near in profile[second]
            ]
            excess = (min(gaps) if gaps else 200) - (2 * SIDE_BEARING + 14)
            if excess > 12:
                pairs[first, second] = -min(130, round(excess))
            touching = [
                widths[first] - right + profile[second][y][0]
                for y, (_, right) in profile[first].items()
                if y in profile[second]
            ]
            if touching and min(touching) < CLOSEST:
                pairs[first, second] = round(CLOSEST - min(touching))
    return pairs


def glyph_name(character):
    return UV2AGL.get(ord(character), f'uni{ord(character):04X}')


def build():
    shapes = {**{c: draw(c) for c in DRAWN}, **logo_letters()}
    widths, charstrings = {}, {}
    for character, shape in shapes.items():
        left, _, right, _ = shape.bounds
        if character == 'j':  # its tail tucks under the letter before it
            left = shape.intersection(box(left, X_HEIGHT / 2, right, ASCENT)).bounds[0]
        shapes[character] = affinity.translate(shape, SIDE_BEARING - left)
        widths[character] = round(right - left + 2 * SIDE_BEARING)
        pen = T2CharStringPen(widths[character], None)
        for contour in outline(shapes[character]):
            write_contour(contour, pen)
        charstrings[glyph_name(character)] = pen.getCharString()

    def blank(width):
        return T2CharStringPen(width, None).getCharString()

    # Shown in place of a character the font doesn't have: an empty box.
    missing = T2CharStringPen(500, None)
    for corners in ([(50, 0), (450, 0), (450, 700), (50, 700)], [(110, 60), (110, 640), (390, 640), (390, 60)]):
        missing.moveTo(corners[0])
        for corner in corners[1:]:
            missing.lineTo(corner)
        missing.closePath()

    names = ['.notdef', 'space', *(glyph_name(c) for c in sorted(shapes))]
    metrics = {'.notdef': (500, 50), 'space': (SPACE_WIDTH, 0)}
    metrics |= {glyph_name(c): (w, round(shapes[c].bounds[0])) for c, w in widths.items()}
    charstrings |= {'.notdef': missing.getCharString(), 'space': blank(SPACE_WIDTH)}

    font = FontBuilder(UNITS_PER_EM, isTTF=False)
    font.setupGlyphOrder(names)
    font.setupCharacterMap({0x20: 'space', 0xA0: 'space', **{ord(c): glyph_name(c) for c in shapes}})
    font.setupCFF(f'{FAMILY}-Regular', {'FullName': f'{FAMILY} Regular'}, charstrings, {})
    font.setupHorizontalMetrics(metrics)
    font.setupHorizontalHeader(ascent=ASCENT, descent=DESCENT)
    font.setupNameTable({
        'familyName': FAMILY,
        'styleName': 'Regular',
        'uniqueFontIdentifier': f'{FAMILY}-Regular-1.000',
        'fullName': f'{FAMILY} Regular',
        'psName': f'{FAMILY}-Regular',
        'version': 'Version 1.000',
    })
    font.setupOS2(
        version=4,
        sTypoAscender=ASCENT, sTypoDescender=DESCENT, sTypoLineGap=0, usWinAscent=ASCENT, usWinDescent=-DESCENT,
        sxHeight=X_HEIGHT, sCapHeight=CAP_HEIGHT, usWeightClass=400, fsSelection=0x40 | 0x80, fsType=0,
    )
    font.setupPost()
    rules = '\n'.join(
        f'  pos {glyph_name(a)} {glyph_name(b)} {value};' for (a, b), value in sorted(kerning(shapes, widths).items())
    )
    rules += '\n  pos space j 90;'  # room for the j's tail between words
    addOpenTypeFeaturesFromString(font.font, f'languagesystem DFLT dflt;\nlanguagesystem latn dflt;\nfeature kern {{\n{rules}\n}} kern;')

    OUTPUT.mkdir(parents=True, exist_ok=True)
    font.save(OUTPUT / f'{FAMILY}-Regular.otf')
    font.font.flavor = 'woff2'
    font.font.save(OUTPUT / f'{FAMILY}-Regular.woff2')
    print(f'{len(shapes)} characters, {rules.count("pos ")} kerning pairs')


if __name__ == '__main__':
    build()
