# Baukasten für die Skizzen auf den Karteikarten (Dark Mode, transparenter Hintergrund)
#
# Die Karten sind dunkel (#2a2a2e): heller Text, kräftige Apple-Farben, Schrift mit dunklem Rand,
# damit Beschriftungen auch über Linien lesbar bleiben. Ausgabe nach data/bilder/<fach>/<nr>.svg –
# der Import hängt die Datei automatisch an die Rückseite von Karte <nr>.
import math
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = None

WHITE, ORANGE, BLUE, GREEN, PURPLE, SAND, RED = '#ebebf5', '#ff9f0a', '#64d2ff', '#30d158', '#bf5af2', '#d8bf98', '#ff453a'

STYLE = '''<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif;fill:#ebebf5;paint-order:stroke;stroke:#2a2a2e;stroke-width:5px;stroke-linejoin:round}
.t{font-size:22px;font-weight:600;fill-opacity:.9}
.ax{font-size:19px;fill-opacity:.75}
.tk{font-size:15px;fill-opacity:.6}
.lb{font-size:19px;font-weight:600}
.sm{font-size:16px;fill-opacity:.75}
.big{font-size:28px;font-weight:700}
.it{font-style:italic}
.or{fill:#ff9f0a}
.bl{fill:#64d2ff}
.gr{fill:#30d158}
.pu{fill:#bf5af2}
.br{fill:#d8bf98}
.axis{stroke:#ebebf5;stroke-opacity:.7;stroke-width:2;fill:none}
.grid{stroke:#ebebf5;stroke-opacity:.08;stroke-width:1.2;fill:none}
.grid2{stroke:#ebebf5;stroke-opacity:.18;stroke-width:1.5;fill:none}
.dash{stroke:#ebebf5;stroke-opacity:.5;stroke-width:1.6;stroke-dasharray:6 5;fill:none}
.read{stroke:#ff9f0a;stroke-width:2;stroke-dasharray:7 5;fill:none}
.dim{stroke:#ebebf5;stroke-opacity:.8;stroke-width:2;fill:none}
.lead{stroke:#ebebf5;stroke-opacity:.45;stroke-width:1.5;fill:none}
.steel{fill:#636366;stroke:#d1d1d6;stroke-width:1.5}
</style>'''


def _marker(mid, color, size, start, opacity=1):
    d = 'M10,1 L0,5 L10,9 z' if start else 'M0,1 L10,5 L0,9 z'
    ref = 0 if start else 10
    op = f' fill-opacity="{opacity}"' if opacity != 1 else ''
    return (f'<marker id="{mid}" viewBox="0 0 10 10" refX="{ref}" refY="5" markerWidth="{size}" markerHeight="{size}" '
            f'markerUnits="userSpaceOnUse" orient="auto"><path d="{d}" fill="{color}"{op}/></marker>')


# Nur die Definitionen, die eine Skizze wirklich benutzt, landen in der Datei
DEFS = {
    'ds': _marker('ds', WHITE, 12, True, .8),
    'de': _marker('de', WHITE, 12, False, .8),
    'ae': _marker('ae', WHITE, 14, False, .7),
    'oe': _marker('oe', ORANGE, 13, False),
    'os': _marker('os', ORANGE, 13, True),
    'be': _marker('be', BLUE, 13, False),
    'ge': _marker('ge', GREEN, 13, False),
    're': _marker('re', SAND, 13, False),
    'pe': _marker('pe', PURPLE, 13, False),
    'grain': '''<pattern id="grain" width="14" height="14" patternUnits="userSpaceOnUse">
<rect width="14" height="14" fill="#ac8e68" fill-opacity=".38"/><circle cx="4" cy="4" r="2.4" fill="#d8bf98" fill-opacity=".55"/><circle cx="11" cy="10.5" r="2" fill="#d8bf98" fill-opacity=".55"/></pattern>''',
    'soil': '''<pattern id="soil" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
<rect width="14" height="14" fill="#ac8e68" fill-opacity=".07"/><line x1="0" y1="0" x2="0" y2="14" stroke="#ac8e68" stroke-opacity=".38" stroke-width="2"/></pattern>''',
    'sand': '''<pattern id="sand" width="11" height="11" patternUnits="userSpaceOnUse">
<rect width="11" height="11" fill="#ac8e68" fill-opacity=".2"/><circle cx="3" cy="3" r="1.6" fill="#c9b28f" fill-opacity=".55"/><circle cx="8.5" cy="8.5" r="1.6" fill="#c9b28f" fill-opacity=".55"/></pattern>''',
    'clay': '''<pattern id="clay" width="26" height="13" patternUnits="userSpaceOnUse">
<rect width="26" height="13" fill="#8e8e93" fill-opacity=".1"/><line x1="3" y1="4" x2="15" y2="4" stroke="#aeaeb2" stroke-opacity=".45" stroke-width="2"/><line x1="16" y1="10.5" x2="25" y2="10.5" stroke="#aeaeb2" stroke-opacity=".45" stroke-width="2"/></pattern>''',
    'porous': '''<pattern id="porous" width="9" height="9" patternUnits="userSpaceOnUse">
<rect width="9" height="9" fill="#8e8e93" fill-opacity=".35"/><circle cx="2.5" cy="2.5" r="1.3" fill="#2a2a2e"/><circle cx="7" cy="6.5" r="1.3" fill="#2a2a2e"/></pattern>''',
    'hatch': '''<pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
<line x1="0" y1="0" x2="0" y2="8" stroke="#ebebf5" stroke-opacity=".35" stroke-width="1.5"/></pattern>''',
}


def init(subject):
    """Ausgabeordner: 1. Argument oder data/bilder/<fach>"""
    global OUT
    OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'data', 'bilder', subject)
    os.makedirs(OUT, exist_ok=True)


def svg(name, w, h, body, title):
    content = '\n'.join(body)
    used = [d for k, d in DEFS.items() if f'url(#{k})' in content]
    defs = f'<defs>\n' + '\n'.join(used) + '\n</defs>\n' if used else ''
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">\n'
         f'<title>{title}</title>\n{STYLE}\n{defs}' + content + '\n</svg>\n')
    with open(os.path.join(OUT, name), 'w', encoding='utf8') as f:
        f.write(s)
    print('  ', name)


def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def rich(s):
    """Text mit Indizes: w_L, I_P, ρ_{Pr} → tspans"""
    out = []
    pos = 0
    sub = False
    for m in re.finditer(r'_\{([^}]+)\}|_([A-Za-z0-9])', s):
        if m.start() > pos:
            t = esc(s[pos:m.start()])
            out.append(f'<tspan dy="-6">{t}</tspan>' if sub else t)
            sub = False
        sv = m.group(1) or m.group(2)
        out.append(f'<tspan dy="{0 if sub else 6}" font-size="72%">{esc(sv)}</tspan>')
        sub = True
        pos = m.end()
    if pos < len(s):
        t = esc(s[pos:])
        out.append(f'<tspan dy="-6">{t}</tspan>' if sub else t)
    return ''.join(out)


def text(x, y, s, cls='lb', anchor='start', rot=None, extra=''):
    tr = f' transform="rotate({rot} {x:.1f} {y:.1f})"' if rot is not None else ''
    return f'<text class="{cls}" x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}"{tr}{extra}>{rich(s)}</text>'


def line(x1, y1, x2, y2, cls='axis', extra=''):
    return f'<line class="{cls}" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"{extra}/>'


def path(pts, stroke, width=3.5, extra=''):
    d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    return f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round" stroke-linecap="round"{extra}/>'


def rect(x1, y1, x2, y2, extra=''):
    return f'<rect x="{x1:.1f}" y="{y1:.1f}" width="{x2 - x1:.1f}" height="{y2 - y1:.1f}"{extra}/>'


def poly(pts, extra=''):
    return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}"{extra}/>'


def circle(x, y, r, extra=''):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}"{extra}/>'


ARROW = {WHITE: 'ae', ORANGE: 'oe', BLUE: 'be', GREEN: 'ge', SAND: 're', PURPLE: 'pe'}


def arrow(x1, y1, x2, y2, color=WHITE, width=2.5, extra=''):
    """Pfeil mit Spitze am Ende (Farbe aus WHITE, ORANGE, BLUE, GREEN, SAND, PURPLE)"""
    op = ' stroke-opacity=".7"' if color == WHITE else ''
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{color}"{op} stroke-width="{width}" '
            f'marker-end="url(#{ARROW[color]})"{extra}/>')


def dim(x1, y1, x2, y2, extra=''):
    """Maßlinie mit Pfeilen an beiden Enden"""
    return f'<line class="dim" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" marker-start="url(#ds)" marker-end="url(#de)"{extra}/>'


def spring(x, y1, y2, width=26, turns=7, color=SAND, stroke=3):
    """Senkrechte Feder von y1 (oben) bis y2 (unten)"""
    lead = min(14, (y2 - y1) * 0.08)
    pts = [(x, y1), (x, y1 + lead)]
    n = turns * 2
    h = (y2 - y1 - 2 * lead) / n
    for i in range(n):
        pts.append((x + (width / 2 if i % 2 == 0 else -width / 2), y1 + lead + h * (i + 0.5)))
    pts += [(x, y2 - lead), (x, y2)]
    return path(pts, color, stroke)


def gw_symbol(x, y, color=BLUE):
    """Grundwasser-Symbol ▽ mit zwei Strichen, Spitze auf der Linie y"""
    return (f'<path d="M{x - 10:.1f},{y - 17:.1f} L{x + 10:.1f},{y - 17:.1f} L{x:.1f},{y - 1:.1f} Z M{x - 8:.1f},{y + 6:.1f} '
            f'L{x + 8:.1f},{y + 6:.1f} M{x - 4:.1f},{y + 12:.1f} L{x + 4:.1f},{y + 12:.1f}" fill="none" stroke="{color}" stroke-width="2"/>')


def monotone(xs, ys, n=80):
    """Monotone kubische Interpolation (Fritsch-Carlson), liefert dichte Punkte"""
    k = len(xs)
    d = [(ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) for i in range(k - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else (d[i - 1] + d[i]) / 2 for i in range(1, k - 1)] + [d[-1]]
    for i in range(k - 1):
        if d[i] == 0:
            m[i] = m[i + 1] = 0
        else:
            a, b = m[i] / d[i], m[i + 1] / d[i]
            s = a * a + b * b
            if s > 9:
                t = 3 / math.sqrt(s)
                m[i], m[i + 1] = t * a * d[i], t * b * d[i]
    out = []
    for i in range(k - 1):
        h = xs[i + 1] - xs[i]
        steps = max(4, int(n * h / (xs[-1] - xs[0])))
        for j in range(steps):
            t = j / steps
            h00, h10, h01, h11 = 2*t**3 - 3*t**2 + 1, t**3 - 2*t**2 + t, -2*t**3 + 3*t**2, t**3 - t**2
            out.append((xs[i] + t * h, h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1]))
    out.append((xs[-1], ys[-1]))
    return out


def copy(src, dst):
    """Dieselbe Skizze für eine zweite Karte (z. B. 5.11 → 5.8)"""
    with open(os.path.join(OUT, src), encoding='utf8') as f:
        content = f.read()
    with open(os.path.join(OUT, dst), 'w', encoding='utf8') as f:
        f.write(content)
    print('  ', dst, '(Kopie von', src + ')')
