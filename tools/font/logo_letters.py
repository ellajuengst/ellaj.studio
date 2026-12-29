"""The letters that come straight from the logo: a d e i j o s t u and the period.

Each is cut out of logo-smooth.svg, scaled so its body matches the font's
x-height, and thickened or thinned so every letter ends up the same weight.
"""
import re
from pathlib import Path

import numpy as np
from shapely import affinity
from shapely.geometry import LineString, Point, Polygon, box

from settings import STROKE, X_HEIGHT

LOGO = Path(__file__).parents[2] / 'src/assets/logo/logo-smooth.svg'
LOGO_STROKE = 41  # px, measured from the logo


def read_logo_shapes():
    """Every separate shape in the logo, largest first, as polygons."""
    path = ''.join(re.findall(r' d="([^"]+)"', LOGO.read_text()))
    rings, points = [], []
    for command, numbers in re.findall(r'([MLC])([^MLCZ]*)', path):
        coords = np.array([float(n) for n in re.findall(r'-?[\d.]+', numbers)]).reshape(-1, 2)
        if command == 'M':
            if len(points) > 2:
                rings.append(points)
            points = [coords[0]]
        elif command == 'L':
            points += list(coords)
        else:
            for a, b, c in coords.reshape(-1, 3, 2):
                start = points[-1]
                for t in np.linspace(0, 1, 13)[1:]:
                    points.append((1 - t) ** 3 * start + 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t**2 * b + t**3 * c)
    rings.append(points)

    shapes = []
    for ring in sorted((Polygon(r).buffer(0) for r in rings), key=lambda r: -r.area):
        for i, shape in enumerate(shapes):
            if shape.contains(ring.representative_point()):  # a hole, such as the inside of the o
                shapes[i] = shape.difference(ring)
                break
        else:
            shapes.append(ring)
    return shapes


def shape_at(shapes, x, y):
    """The shape whose centre is nearest to a point in the logo."""
    return min(shapes, key=lambda s: Point(x, y).distance(box(*s.bounds).centroid))


def place(shape, top, baseline, height=X_HEIGHT):
    """Logo pixels to font units: `top`..`baseline` in the logo becomes `height`..0."""
    scale = height / (baseline - top)
    shape = affinity.affine_transform(shape, [scale, 0, 0, -scale, 0, baseline * scale])
    return shape.buffer((STROKE - LOGO_STROKE * scale) / 2)


def cut_with_round_end(shape, line, keep):
    """Cuts a stroke along a line, keeps one side and rounds off the cut."""
    cut = max(getattr(shape.intersection(line), 'geoms', [shape.intersection(line)]), key=lambda g: g.centroid.x)
    return shape.intersection(keep).union(cut.centroid.buffer(cut.length / 2))


def logo_letters():
    shapes = read_logo_shapes()
    joined_ju = shape_at(shapes, 551, 299)
    j_dot, i_dot = shape_at(shapes, 610, 33), shape_at(shapes, 943, 288)

    # The logo's j runs down into the u. The u keeps the bowl, with the shared
    # stem cut level with its other side.
    u = cut_with_round_end(joined_ju, LineString([(560, 356), (700, 356)]), box(400, 0, 560, 600).union(box(400, 356, 700, 600)))

    # The j keeps the top of the stem and the turn at the bottom, with the
    # middle taken out so it hangs a normal distance below the line.
    upper = joined_ju.intersection(box(560, 0, 700, 215))
    lower = joined_ju.intersection(box(545, 385, 700, 600))
    hook_end = joined_ju.intersection(LineString([(545, 430), (545, 600)]))
    lower = lower.union(hook_end.centroid.buffer(hook_end.length / 2))
    upper_x = joined_ju.intersection(LineString([(560, 214), (700, 214)])).centroid.x
    lower_x = joined_ju.intersection(LineString([(560, 386), (700, 386)])).centroid.x
    j = upper.union(affinity.translate(lower, upper_x - lower_x, -171)).buffer(3).buffer(-3).union(j_dot)

    return {
        'a': place(shape_at(shapes, 463, 163), 93, 234, X_HEIGHT * 0.97),
        'd': place(shape_at(shapes, 772, 400), 355, 517),
        'e': place(shape_at(shapes, 78, 144), 57, 231),
        'i': place(shape_at(shapes, 961, 440).union(i_dot), 359, 520),
        'j': place(j, 93, 254),
        'o': place(shape_at(shapes, 1105, 434), 349, 519),
        's': place(shape_at(shapes, 202, 428), 330, 526, X_HEIGHT * 1.03),
        't': place(shape_at(shapes, 364, 407), 345, 513, X_HEIGHT),
        'u': place(u, 335, 505),
        '.': place(shape_at(shapes, 719, 210), 185, 236, 158).buffer(0),
    }
