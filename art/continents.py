"""Siluetas de los continentes para el mapa de animales (capítulo 2).
Parte de lonlat.json (geo/geo.js: Natural Earth 1:50m, dominio público) y la proyección Natural Earth centrada en 11° E, une países y suaviza la costa.
Uso: python3 continents.py lonlat.json  ->  src/continents.json"""
import json, math, os, sys
from shapely.geometry import Polygon, box
from shapely.ops import transform, unary_union
from shapely.validation import make_valid
D = json.load(open(sys.argv[1])); HERE = os.path.dirname(os.path.abspath(__file__))
CUT = 11 - 180  # the map is cut through the Bering Strait
W_, E_ = box(-180, -90, CUT, 90), box(CUT, -90, CUT + 360, 90)
def project(lon, lat):
    l, p = math.radians(lon - 11), math.radians(lat); q = p * p; r = q * q
    x = l * (.8707 - .131979 * q + r * (-.013791 + r * (.003971 * q - .001529 * r)))
    y = p * (1.007226 + q * (.015085 + r * (-.044475 + .028874 * q - .005916 * r)))
    return 500 + 177.5 * x, 262 - 177.5 * y
def shape(ps):
    """polygons in lon/lat -> one flat shape in map units"""
    out = []
    for rings in ps:
        g = make_valid(Polygon(rings[0], rings[1:]))
        for part, dx in ((g.intersection(W_), 360), (g.intersection(E_), 0)):
            if not part.is_empty: out.append(transform(lambda x, y, z=None: tuple(zip(*[project(a + dx, b) for a, b in zip(x, y)])), part.segmentize(4)))
    return unary_union([make_valid(o) for o in out]).buffer(.25)
def smooth(g, r=1.1):
    """round capes and fill the tiniest inlets, keeping straits and peninsulas"""
    return g.buffer(r).buffer(-2 * r + .35).buffer(r - .1)
def polys(g): return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']
def path(g, minarea):
    s = ''
    for p in sorted(polys(g), key=lambda p: -p.area):
        if p.area < minarea: continue
        for ring in [p.exterior, *[i for i in p.interiors if Polygon(i).area > 9]]:
            c = list(ring.simplify(.42).coords)[:-1]; n = len(c)
            if n < 4: continue
            f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
            mid = [((c[i][0] + c[(i + 1) % n][0]) / 2, (c[i][1] + c[(i + 1) % n][1]) / 2) for i in range(n)]
            s += f'M{f(mid[-1][0])} {f(mid[-1][1])}' + ''.join(f'Q{f(c[i][0])} {f(c[i][1])} {f(mid[i][0])} {f(mid[i][1])}' for i in range(n)) + 'Z'
    return s
S = {k: shape(v) for k, v in D.items()}
eu, af, sa, oc = (smooth(S[k]) for k in ('eu', 'af', 'sa', 'oc'))
# neighbours are smoothed together so no gap opens along a shared border
asia = smooth(unary_union([S['as'], S['eu'], S['af']])).difference(unary_union([eu, af]).buffer(.05)).intersection(S['as'].buffer(3))
na = smooth(unary_union([S['na'], S['sa']])).difference(sa.buffer(.05)).intersection(S['na'].buffer(3))
G = {'na': na, 'sa': sa, 'eu': eu, 'af': af, 'as': asia, 'oc': oc, 'an': smooth(S['an'].buffer(9).buffer(-9), 1.6)}
R = {k: path(g, 13) for k, g in G.items()}
json.dump(R, open(os.path.join(HERE, '..', 'src', 'continents.json'), 'w'))
print({k: (len(R[k]), [round(v) for v in g.bounds]) for k, g in G.items()})
