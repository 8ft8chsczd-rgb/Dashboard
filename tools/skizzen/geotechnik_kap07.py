# Skizzen für Geotechnik Kap. 7 (Festigkeitseigenschaften von Lockerböden)
# Aufruf: python3 tools/skizzen/geotechnik_kap07.py  → data/bilder/geotechnik/
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from svgkit import *  # noqa: E402,F403

init('geotechnik')

STEEL = ' class="steel"'
TAN30 = math.tan(math.radians(30))


def arc(cx, cy, r, a0, a1, color=WHITE, width=2, extra=''):
    """Kreisbogen, Winkel in Grad mathematisch positiv (y nach oben)"""
    pts = [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / 40)),
            cy - r * math.sin(math.radians(a0 + (a1 - a0) * i / 40))) for i in range(41)]
    op = ' stroke-opacity=".7"' if color == WHITE else ''
    return path(pts, color, width, op + extra)


def at(cx, cy, r, a):
    return cx + r * math.cos(math.radians(a)), cy - r * math.sin(math.radians(a))


def axes(x0, y0, x1, ytop, sig='σ', tau='τ', xl=None):
    """τ-σ-Diagramm: Ursprung (x0, y0), σ nach rechts, τ nach oben"""
    return [arrow(xl if xl is not None else x0, y0, x1, y0, WHITE, 2), arrow(x0, y0 + 10, x0, ytop, WHITE, 2),
            text(x1, y0 + 30, sig, 'lb it', 'end'), text(x0 - 12, ytop + 10, tau, 'lb it', 'end')]


def mohr_half(cx, cy, r, color, width=3, extra=''):
    return f'<path d="M{cx - r:.1f},{cy:.1f} A{r:.1f},{r:.1f} 0 0 1 {cx + r:.1f},{cy:.1f}" fill="none" stroke="{color}" stroke-width="{width}"{extra}/>'


def element(cx, cy, h, a1, a3, gap=4):
    """Bodenelement mit σ₁ (senkrecht, Länge a1) und σ₃ (waagerecht, Länge a3)"""
    out = [rect(cx - h, cy - h, cx + h, cy + h, f' fill="{SAND}" fill-opacity=".22" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"')]
    out.append(arrow(cx, cy - h - gap - a1, cx, cy - h - gap, ORANGE, 3))
    out.append(arrow(cx, cy + h + gap + a1, cx, cy + h + gap, ORANGE, 3))
    out.append(arrow(cx - h - gap - a3, cy, cx - h - gap, cy, BLUE, 3))
    out.append(arrow(cx + h + gap + a3, cy, cx + h + gap, cy, BLUE, 3))
    return out


# =====================================================================
# 7.1 Bruch im Boden: abrutschende Böschung
# =====================================================================
b = []
GOK, FUSS = 130, 300
ground = [(30, GOK), (330, GOK), (590, FUSS), (870, FUSS), (870, 360), (30, 360)]
b.append(poly(ground, ' fill="url(#sand)"'))
b.append(path([(30, GOK), (330, GOK), (590, FUSS), (870, FUSS)], SAND, 3))
# Gleitkreis durch A (Böschungskrone, hinten) und B (vor dem Fuß)
A, B = (215, GOK), (650, FUSS)
mx, my = (A[0] + B[0]) / 2, (A[1] + B[1]) / 2
dx, dy = B[0] - A[0], B[1] - A[1]
ln = math.hypot(dx, dy)
nx, ny = dy / ln, -dx / ln            # Normale nach oben rechts
C = (mx + 260 * nx, my + 260 * ny)
R = math.hypot(A[0] - C[0], A[1] - C[1])
a0 = math.atan2(A[1] - C[1], A[0] - C[0])
a1 = math.atan2(B[1] - C[1], B[0] - C[0])
slip = [(C[0] + R * math.cos(a0 + (a1 - a0) * i / 60), C[1] + R * math.sin(a0 + (a1 - a0) * i / 60)) for i in range(61)]
b.append(poly([(A[0], A[1]), (330, GOK), (590, FUSS), (B[0], B[1])] + slip[::-1], f' fill="{ORANGE}" fill-opacity=".16"'))
b.append(path(slip, ORANGE, 4, ' stroke-dasharray="12 7"'))
# Bewegungspfeile entlang der Gleitfläche (oberhalb, im Rutschkörper)
for t in (0.3, 0.55, 0.8):
    k = int(60 * t)
    (x1, y1), (x2, y2) = slip[k], slip[k + 6]
    ux, uy = (x2 - x1), (y2 - y1)
    l = math.hypot(ux, uy)
    ux, uy = ux / l, uy / l
    ox, oy = uy * 20, -ux * 20          # etwas nach innen versetzt
    b.append(arrow(x1 + ox, y1 + oy, x1 + ox + ux * 55, y1 + oy + uy * 55, ORANGE, 3))
b.append(text(450, 216, 'Rutschkörper', 'lb', 'middle'))
b.append(text(250, 340, 'Gleitfläche: Boden versagt durch Abscheren', 'sm', 'middle'))
b.append(text(450, 56, 'kein Druck- oder Zugversagen, sondern Scherversagen', 't', 'middle'))
b.append(text(450, 86, 'Versagen allmählich: Verformungen wachsen, bis keine Laststeigerung mehr geht', 'sm', 'middle'))
svg('7.1.svg', 900, 380, b, 'Abrutschende Böschung: Scherversagen entlang einer Gleitfläche')

# =====================================================================
# 7.2 Hauptspannungen unter ebenem Gelände
# =====================================================================
b = []
GOK = 80
b.append(rect(30, GOK, 495, 440, ' fill="url(#sand)"'))
b.append(line(30, GOK, 495, GOK, 'axis', f' style="stroke:{SAND};stroke-opacity:1;stroke-width:3"'))
b.append(text(250, GOK - 18, 'ebenes Gelände, horizontal geschichtet', 'sm', 'middle'))
EX, EY = 250, 290
b += element(EX, EY, 45, 70, 42)
b.append(dim(70, GOK, 70, EY))
b.append(line(62, EY, 140, EY, 'dash'))
b.append(text(80, (GOK + EY) / 2 + 7, 'z', 'lb it'))
b.append(text(262, 186, 'σ_1 = γ · z', 'lb or'))
b.append(text(352, 278, 'σ_3 = k_0 · γ · z', 'lb bl'))
b.append(text(250, 470, 'σ_1 senkrecht (größte), σ_3 waagerecht (kleinste Normalspannung)', 'sm', 'middle'))
b.append(text(250, 494, 'in den Elementflächen wirken keine Schubspannungen', 'sm', 'middle'))
# Spannungen über die Tiefe
X0 = 585
b.append(arrow(X0, GOK, 870, GOK, WHITE, 2))
b.append(arrow(X0, GOK, X0, 450, WHITE, 2))
b.append(text(870, GOK - 12, 'σ', 'lb it', 'end'))
b.append(text(X0 - 12, 446, 'z', 'lb it', 'end'))
b.append(path([(X0, GOK), (X0 + 260, 430)], ORANGE, 3.5))
b.append(path([(X0, GOK), (X0 + 130, 430)], BLUE, 3.5))
b.append(text(X0 + 250, 404, 'σ_1', 'lb or', 'end'))
b.append(text(X0 + 138, 404, 'σ_3', 'lb bl'))
b.append(text(720, 470, 'k_0 = Erdruhedruckbeiwert', 'sm', 'middle'))
svg('7.2.svg', 900, 510, b, 'Hauptspannungen unter ebenem Gelände: sigma 1 senkrecht, sigma 3 waagerecht, beide nehmen linear mit der Tiefe zu')

# =====================================================================
# 7.3 Spannungen in einer um α geneigten Schnittebene
# =====================================================================
b = []
AL = 30
ca, sa = math.cos(math.radians(AL)), math.sin(math.radians(AL))
# links: Element mit Schnittebene
cx, cy, h = 210, 230, 105
b.append(rect(cx - h, cy - h, cx + h, cy + h, f' fill="{SAND}" fill-opacity=".22" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
for x in (cx - 65, cx, cx + 65):
    b.append(arrow(x, cy - h - 58, x, cy - h - 4, ORANGE, 3))
    b.append(arrow(x, cy + h + 58, x, cy + h + 4, ORANGE, 3))
for y in (cy - 55, cy + 55):
    b.append(arrow(cx - h - 42, y, cx - h - 4, y, BLUE, 3))
    b.append(arrow(cx + h + 42, y, cx + h + 4, y, BLUE, 3))
p1 = (cx - h, cy + h * math.tan(math.radians(AL)))
p2 = (cx + h, cy - h * math.tan(math.radians(AL)))
b.append(path([p1, p2], GREEN, 3.5, ' stroke-dasharray="10 6"'))
b.append(line(p1[0], p1[1], p1[0] + 80, p1[1], 'dash'))
b.append(arc(p1[0], p1[1], 58, 0, AL))
b.append(text(*at(p1[0], p1[1], 72, AL / 2 - 3), 'α', 'lb it', 'middle'))
b.append(text(cx + 22, cy - h - 66, 'σ_1', 'lb or'))
b.append(text(cx - h - 52, cy - 64, 'σ_3', 'lb bl', 'middle'))
b.append(text(cx, 418, 'Schnittebene um α geneigt', 'sm', 'middle'))
# rechts: freigeschnittener Keil
A = (530, 140)
L = 290
B = (A[0] + L, A[1])
C = (A[0], A[1] + L * math.tan(math.radians(AL)))
b.append(poly([A, B, C], f' fill="{SAND}" fill-opacity=".22" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
for x in (A[0] + 55, A[0] + 145, A[0] + 235):
    b.append(arrow(x, A[1] - 56, x, A[1] - 4, ORANGE, 3))
b.append(text(A[0] + 248, A[1] - 34, 'σ_1', 'lb or'))
for y in (A[1] + 38, A[1] + 120):
    b.append(arrow(A[0] - 60, y, A[0] - 4, y, BLUE, 3))
b.append(text(A[0] - 66, A[1] + 86, 'σ_3', 'lb bl', 'end'))
b.append(path([C, B], GREEN, 3.5))
b.append(line(C[0], C[1], C[0] + 95, C[1], 'dash'))
b.append(arc(C[0], C[1], 62, 0, AL))
b.append(text(*at(C[0], C[1], 76, AL / 2 - 3), 'α', 'lb it', 'middle'))
P = ((C[0] + B[0]) / 2 + 30, (C[1] + B[1]) / 2 - 30 * math.tan(math.radians(AL)))
nx, ny = sa, ca               # Normale nach außen (unten rechts)
tx, ty = ca, -sa              # entlang der Ebene nach oben rechts
b.append(arrow(P[0] + 78 * nx, P[1] + 78 * ny, P[0] + 5 * nx, P[1] + 5 * ny, GREEN, 3))
b.append(text(P[0] + 84 * nx + 6, P[1] + 84 * ny + 14, 'σ', 'lb gr it'))
q0 = (P[0] + 16 * nx - 70 * tx, P[1] + 16 * ny - 70 * ty)
b.append(arrow(q0[0], q0[1], q0[0] + 62 * tx, q0[1] + 62 * ty, PURPLE, 3))
b.append(text(q0[0] + 4, q0[1] + 34, 'τ', 'lb pu it'))
b.append(text(A[0] + L / 2, 418, 'freigeschnittener Keil: σ und τ in der Schnittebene', 'sm', 'middle'))
svg('7.3.svg', 900, 440, b, 'Element mit um alpha geneigter Schnittebene und freigeschnittener Keil mit Normal- und Schubspannung')

# =====================================================================
# 7.4 Mohrscher Spannungskreis
# =====================================================================
b = []
O = (80, 250)
S = 1.3
s3, s1 = 100, 300
M = O[0] + (s1 + s3) / 2 * S
R = (s1 - s3) / 2 * S
b += axes(O[0], O[1], 640, 50)
b.append(circle(M, O[1], R, f' fill="{PURPLE}" fill-opacity=".08" stroke="{PURPLE}" stroke-width="3"'))
TW = 60
P = at(M, O[1], R, TW)
b.append(line(P[0], P[1], P[0], O[1], 'read'))
b.append(line(P[0], P[1], O[0], P[1], 'read'))
b.append(path([(M, O[1]), P], WHITE, 2, ' stroke-opacity=".8"'))
b.append(arc(M, O[1], 42, 0, TW))
b.append(text(*at(M, O[1], 60, TW / 2 - 6), '2α', 'lb it', 'middle'))
b.append(path([(M, O[1]), (M, O[1] - R)], WHITE, 1.6, ' stroke-opacity=".5" stroke-dasharray="5 5"'))
for x, y in ((O[0] + s3 * S, O[1]), (O[0] + s1 * S, O[1]), (M, O[1]), P, (M, O[1] - R)):
    b.append(circle(x, y, 5, f' fill="{WHITE}"'))
b.append(text(O[0] + s3 * S - 8, O[1] - 10, 'σ_3', 'lb', 'end'))
b.append(text(O[0] + s3 * S - 8, O[1] + 26, 'α = 90°', 'sm', 'end'))
b.append(text(O[0] + s1 * S + 8, O[1] - 10, 'σ_1', 'lb'))
b.append(text(O[0] + s1 * S + 8, O[1] + 26, 'α = 0°', 'sm'))
b.append(text(P[0] + 8, O[1] + 26, 'σ(α)', 'lb or'))
b.append(text(O[0] - 8, P[1] + 7, 'τ(α)', 'lb or', 'end'))
b.append(text(M, O[1] + 56, 'Mittelpunkt (σ_1 + σ_3) / 2', 'sm', 'middle'))
b.append(text(M, O[1] - R - 16, 'max τ = Radius = (σ_1 − σ_3) / 2 bei α = 45°', 'sm', 'middle'))
for k, t in enumerate(('jeder Punkt auf dem Kreis', '= eine Schnittrichtung α', '', 'Winkel am Kreis: 2α')):
    if t:
        b.append(text(668, 150 + 24 * k, t, 'sm'))
svg('7.4.svg', 900, 420, b, 'Mohrscher Spannungskreis mit Hauptspannungen, Mittelpunkt, Radius und Punkt für die Schnittrichtung alpha')

# =====================================================================
# 7.5 Kohäsion und scheinbare Kohäsion: Graben
# =====================================================================
b = []
GOK, BOT, TB = 120, 330, 280


def trench(x0, fill, collapsed=False):
    l, r = x0 + 95, x0 + 175
    if collapsed:
        surf = [(x0, GOK), (x0 + 40, GOK), (l + 18, 240), (r - 18, 240), (x0 + 230, GOK), (x0 + 270, GOK)]
    else:
        surf = [(x0, GOK), (l, GOK), (l, TB), (r, TB), (r, GOK), (x0 + 270, GOK)]
    out = [poly(surf + [(x0 + 270, BOT), (x0, BOT)], f' fill="url(#{fill})"')]
    out.append(path(surf, SAND, 3))
    if collapsed:
        out.append(path([(l, GOK), (l, TB), (r, TB), (r, GOK)], WHITE, 1.6, ' stroke-opacity=".45" stroke-dasharray="6 5"'))
    return out


panels = [
    (20, 'clay', False, 'bindiger Boden', 'Wand bleibt stehen', ('Kohäsion c: mineralische', 'Bindungskräfte, max τ = c')),
    (315, 'sand', True, 'trockener Sand', 'Wand bricht sofort nach', ('keine Kohäsion', '')),
    (610, 'sand', False, 'feuchter Sand', 'steht eine Zeit lang', ('scheinbare Kohäsion (Feuchte)', 'weg, wenn trocken / unter Wasser')),
]
for x0, fill, coll, t1, t2, (c1, c2) in panels:
    b += trench(x0, fill, coll)
    if x0 == 610:
        b.append(poly([(x0, GOK), (x0 + 95, GOK), (x0 + 95, TB), (x0 + 175, TB), (x0 + 175, GOK), (x0 + 270, GOK), (x0 + 270, BOT), (x0, BOT)],
                      f' fill="{BLUE}" fill-opacity=".14"'))
    b.append(text(x0 + 135, 52, t1, 't', 'middle'))
    b.append(text(x0 + 135, 82, t2, 'sm', 'middle'))
    b.append(text(x0 + 135, 360, c1, 'sm', 'middle'))
    if c2:
        b.append(text(x0 + 135, 382, c2, 'sm', 'middle'))
b.append(text(155, 206, 'σ_3 = 0', 'sm', 'middle'))
svg('7.5.svg', 900, 400, b, 'Graben in bindigem Boden, trockenem Sand und feuchtem Sand: Kohäsion und scheinbare Kohäsion')

# =====================================================================
# 7.6 Reibung: Klotzmodell und max τ = σ · tan φ
# =====================================================================
b = []
PH = 30
b.append(rect(50, 250, 410, 330, ' fill="url(#soil)" stroke="#ebebf5" stroke-opacity=".5" stroke-width="1.5"'))
b.append(rect(150, 170, 310, 250, f' fill="url(#sand)" stroke="{SAND}" stroke-width="2"'))
b.append(arrow(230, 70, 230, 166, ORANGE, 3.5))
b.append(text(242, 104, 'N', 'lb or it'))
b.append(arrow(64, 210, 146, 210, PURPLE, 3.5))
b.append(text(80, 196, 'T', 'lb pu it'))
CP = (230, 250)
b.append(line(CP[0], CP[1], CP[0], CP[1] + 100, 'dash'))
ex, ey = CP[0] + 110 * math.sin(math.radians(PH)), CP[1] + 110 * math.cos(math.radians(PH))
b.append(arrow(ex, ey, CP[0] + 3, CP[1] + 5, GREEN, 3))
b.append(text(ex + 8, ey + 4, 'R', 'lb gr it'))
b.append(arc(CP[0], CP[1], 56, -90, -90 + PH))
b.append(text(*at(CP[0], CP[1], 72, -90 + PH / 2), 'φ', 'lb it', 'middle'))
b.append(text(230, 382, 'max T = N · tan φ', 'lb', 'middle'))
# Diagramm
O = (540, 340)
b += axes(O[0], O[1], 870, 60)
xe = 850
b.append(path([O, (xe, O[1] - (xe - O[0]) * TAN30)], ORANGE, 3.5))
s0 = 120
real = [(O[0] + s, O[1] - TAN30 * s0 * (s / s0) ** 0.85) for s in [i * 3 for i in range(int((xe - O[0]) / 3) + 1)]]
b.append(path(real, WHITE, 2.5, ' stroke-opacity=".7" stroke-dasharray="8 6"'))
b.append(arc(O[0], O[1], 70, 0, 30))
b.append(text(*at(O[0], O[1], 86, 13), 'φ', 'lb it', 'middle'))
b.append(path([(560, 82), (600, 82)], ORANGE, 3.5))
b.append(text(612, 89, 'max τ = σ · tan φ', 'lb'))
b.append(path([(560, 114), (600, 114)], WHITE, 2.5, ' stroke-opacity=".7" stroke-dasharray="8 6"'))
b.append(text(612, 120, 'real: leicht unterproportional', 'sm'))
b.append(text(705, 382, 'ohne Normalspannung keine Reibung', 'sm', 'middle'))
svg('7.6.svg', 900, 400, b, 'Reibung: Klotz mit Normalkraft und Schubkraft, Reibungswinkel und Schergerade durch den Ursprung')

# =====================================================================
# 7.7 Scherparameter: Gerade mit c und φ
# =====================================================================
b = []
O = (90, 360)
b += axes(O[0], O[1], 760, 50)
# nichtbindig: c = 0, steiler
p_nb = 35
xe = O[0] + 270 / math.tan(math.radians(p_nb))
b.append(path([O, (xe, O[1] - 270)], ORANGE, 3.5))
# bindig: c > 0, flacher
c_px, p_b = 70, 18
xe2 = 700
b.append(path([(O[0], O[1] - c_px), (xe2, O[1] - c_px - (xe2 - O[0]) * math.tan(math.radians(p_b)))], BLUE, 3.5))
b.append(text(xe - 12, O[1] - 276, 'nichtbindig: c = 0, φ größer', 'lb or', 'end'))
b.append(text(xe2 - 4, O[1] - c_px - (xe2 - O[0]) * math.tan(math.radians(p_b)) - 20, 'bindig: c > 0', 'lb bl', 'end'))
b.append(arc(O[0], O[1], 66, 0, p_nb, ORANGE))
b.append(text(*at(O[0], O[1], 82, p_nb / 2 - 6), 'φ', 'lb or it', 'middle'))
b.append(line(O[0], O[1] - c_px, O[0] + 88, O[1] - c_px, 'dash'))
b.append(arc(O[0], O[1] - c_px, 70, 0, p_b, BLUE))
b.append(text(*at(O[0], O[1] - c_px, 92, 7), 'φ', 'lb bl it', 'middle'))
b.append(dim(O[0] - 18, O[1], O[0] - 18, O[1] - c_px))
b.append(text(O[0] - 28, O[1] - c_px / 2 + 7, 'c', 'lb bl it', 'end'))
b.append(text(420, 400, 'max τ = c + σ · tan φ', 'lb', 'middle'))
svg('7.7.svg', 900, 420, b, 'Schergeraden: nichtbindig ohne Kohäsion mit größerem Reibungswinkel, bindig mit Kohäsion c')

# =====================================================================
# 7.8 Mohr-Coulombsches Bruchgesetz
# =====================================================================
b = []
PH, CC, S = 30, 40, 1.3
O = (150, 400)
tp = math.tan(math.radians(PH))
x_neg = O[0] - CC / tp * S
b += axes(O[0], O[1], 610, 60, xl=x_neg - 20)
sig_end = 330
b.append(path([(x_neg, O[1]), (O[0] + sig_end * S, O[1] - (CC + sig_end * tp) * S)], RED, 3.5))
# Kreis ohne Versagen
m2, r2 = 190, 70
b.append(mohr_half(O[0] + m2 * S, O[1], r2 * S, WHITE, 2.5, ' stroke-opacity=".6" stroke-dasharray="8 6"'))
b.append(text(O[0] + m2 * S + 14, O[1] - r2 * S - 10, 'kein Versagen', 'sm', 'middle'))
# Bruchkreis
s3 = 60
kp = math.tan(math.radians(45 + PH / 2))
s1 = s3 * kp ** 2 + 2 * CC * kp
m, r = (s1 + s3) / 2, (s1 - s3) / 2
MX = O[0] + m * S
b.append(mohr_half(MX, O[1], r * S, PURPLE, 3.5))
T = (O[0] + (m - r * math.sin(math.radians(PH))) * S, O[1] - r * math.cos(math.radians(PH)) * S)
b.append(path([(MX, O[1]), T], WHITE, 2, ' stroke-opacity=".8"'))
b.append(arc(MX, O[1], 40, 0, 90 + PH))
b.append(text(*at(MX, O[1], 58, 52), '2α', 'lb it', 'middle'))
for x, y in ((O[0] + s3 * S, O[1]), (O[0] + s1 * S, O[1]), T):
    b.append(circle(x, y, 5, f' fill="{WHITE}"'))
b.append(text(O[0] + s3 * S, O[1] + 28, 'σ_3', 'lb', 'middle'))
b.append(text(O[0] + s1 * S, O[1] + 28, 'σ_1', 'lb', 'middle'))
b.append(path([(T[0] - 8, T[1] - 6), (250, 232)], WHITE, 1.5, ' stroke-opacity=".45"'))
b.append(text(60, 206, 'Kreis berührt Gerade:', 'sm'))
b.append(text(60, 228, 'Bruch (Grenzgleichgewicht)', 'sm'))
# c und φ
b.append(dim(O[0] + 16, O[1], O[0] + 16, O[1] - CC * S))
b.append(text(O[0] + 26, O[1] - CC * S / 2 + 7, 'c', 'lb it'))
b.append(arc(x_neg, O[1], 48, 0, PH))
b.append(text(*at(x_neg, O[1], 64, PH / 2 - 4), 'φ', 'lb it', 'middle'))
xl = O[0] + 285 * S
b.append(text(xl - 4, O[1] - (CC + 285 * tp) * S - 18, 'Bruchgerade', 'lb', 'middle', rot=-math.degrees(math.atan(tp))))
b.append(text(60, 40, "max τ = c' + σ' · tan φ'", 'lb'))
# Element mit Bruchfläche
EX, EY, h = 765, 260, 58
b += element(EX, EY, h, 40, 30)
AF = 45 + PH / 2
q1 = (EX - h / math.tan(math.radians(AF)), EY + h)
q2 = (EX + h / math.tan(math.radians(AF)), EY - h)
b.append(path([q1, q2], RED, 3.5))
b.append(line(q1[0], q1[1], q1[0] + 60, q1[1], 'dash'))
b.append(arc(q1[0], q1[1], 34, 0, AF))
b.append(text(*at(q1[0], q1[1], 48, AF / 2 - 4), 'α', 'lb it', 'middle'))
b.append(text(EX + 14, EY - h - 30, 'σ_1', 'lb or'))
b.append(text(EX + h + 36, EY - 12, 'σ_3', 'lb bl', 'middle'))
b.append(text(EX, 130, 'Bruchfläche', 't', 'middle'))
b.append(text(EX, 392, 'α = 45° + φ / 2', 'lb', 'middle'))
b.append(text(EX, 416, 'unabhängig von c', 'sm', 'middle'))
svg('7.8.svg', 900, 440, b, 'Mohr-Coulomb: Mohrscher Kreis berührt die Bruchgerade, Bruchwinkel 45 Grad plus phi halbe')

# =====================================================================
# 7.10 Rahmenscherversuch: Aufbau
# =====================================================================
b = []
L0, R0 = 240, 480           # Probe innen
WALL = 14
TOPF, YS, BOTF = 236, 300, 364
# Wasserbassin (bewegt sich mit dem unteren Rahmen)
b.append(rect(170, 250, 550, 404, f' fill="{BLUE}" fill-opacity=".16"'))
b.append(rect(160, 244, 170, 414, STEEL))
b.append(rect(550, 244, 560, 414, STEEL))
b.append(rect(160, 404, 560, 414, STEEL))
b.append(line(170, 252, 550, 252, 'axis', f' style="stroke:{BLUE};stroke-opacity:.8;stroke-width:2"'))
# Probe
b.append(rect(L0, TOPF + 20, R0, BOTF - 20, ' fill="url(#sand)"'))
# Filtersteine mit Sägezahn


def filterstone(y_base, y_teeth, up):
    pts = [(L0, y_base)]
    n = 12
    w = (R0 - L0) / n
    for i in range(n):
        pts += [(L0 + i * w, y_teeth), (L0 + (i + 0.5) * w, y_teeth + (-9 if up else 9)), (L0 + (i + 1) * w, y_teeth)]
    pts.append((R0, y_base))
    return poly(pts, ' fill="url(#porous)" stroke="#aeaeb2" stroke-width="1.5"')


b.append(filterstone(BOTF, BOTF - 14, True))
b.append(filterstone(TOPF, TOPF + 14, False))
# Rahmen
for y1, y2 in ((TOPF - 12, YS - 2), (YS + 2, BOTF + 8)):
    b.append(rect(L0 - WALL, y1, L0, y2, STEEL))
    b.append(rect(R0, y1, R0 + WALL, y2, STEEL))
b.append(rect(L0 - WALL, BOTF, R0 + WALL, BOTF + 14, STEEL))
# Kopfplatte mit Zentrierkugel
b.append(rect(L0 + 2, TOPF - 16, R0 - 2, TOPF, STEEL))
b.append(circle(360, TOPF - 25, 9, STEEL))
b.append(arrow(360, 120, 360, TOPF - 37, ORANGE, 4))
b.append(text(374, 150, 'N (Vertikallast)', 'lb or'))
# Scherfuge
b.append(line(L0 - 40, YS, R0 + 40, YS, 'dash', f' style="stroke:{RED};stroke-opacity:.9;stroke-width:2"'))
# oberer Rahmen gehalten: Kraftmessung
b.append(rect(40, 210, 130, 268, f' fill="{GREEN}" fill-opacity=".18" stroke="{GREEN}" stroke-width="2"'))
b.append(text(85, 235, 'Kraft-', 'sm', 'middle'))
b.append(text(85, 256, 'messung', 'sm', 'middle'))
b.append(text(85, 296, 'Gegenkraft T', 'sm gr', 'middle'))
b.append(rect(130, 236, L0 - WALL, 244, STEEL))
b.append(arrow(225, 228, 150, 228, GREEN, 3))
# unterer Rahmen wird verschoben
b.append(arrow(300, 446, 450, 446, ORANGE, 4))
b.append(text(375, 478, 'unterer Rahmen + Bassin: v = konst.', 'sm', 'middle'))
# Beschriftungen rechts
labels = [
    (180, 'Kopfplatte mit Zentrierkugel', (R0 - 30, TOPF - 10)),
    (218, 'Filterstein, sägezahnförmig', (R0 - 20, TOPF + 6)),
    (256, 'oberer Rahmen', (R0 + WALL, 268)),
    (294, 'Scherfuge', (R0 + 40, YS)),
    (332, 'Probe', (R0 - 30, 322)),
    (370, 'unterer Rahmen', (R0 + WALL, 346)),
    (408, 'Wasserbassin', (550, 392)),
]
for y, t, (tx, ty) in labels:
    b.append(path([(600, y - 6), (tx, ty)], WHITE, 1.5, ' stroke-opacity=".45"'))
    b.append(text(608, y, t, 'sm'))
b = ['<g transform="translate(0,-90)">'] + b + ['</g>']  # oben ist nichts
svg('7.10.svg', 900, 410, b, 'Rahmenscherversuch: Probe zwischen zwei Rahmen mit Filtersteinen, Kopfplatte, Wasserbassin und Kraftmessung')

# =====================================================================
# 7.13 Dichte und lockere Böden beim Abscheren
# =====================================================================
b = []
X0, X1 = 90, 520
# τ über Scherweg
YT0, YT1 = 230, 50
b.append(arrow(X0, YT0, X1, YT0, WHITE, 2))
b.append(arrow(X0, YT0, X0, YT1, WHITE, 2))
b.append(text(X1, YT0 + 26, 'Scherweg l', 'sm', 'end'))
b.append(text(X0 - 12, YT1 + 10, 'τ', 'lb it', 'end'))
W = X1 - 30 - X0
dense = monotone([0, 0.12, 0.22, 0.4, 0.62, 1.0], [0, 0.78, 0.92, 0.72, 0.6, 0.58])
loose = monotone([0, 0.25, 0.55, 0.8, 1.0], [0, 0.35, 0.52, 0.57, 0.58])
H = YT0 - YT1 - 25
b.append(path([(X0 + x * W, YT0 - y * H) for x, y in dense], ORANGE, 3.5))
b.append(path([(X0 + x * W, YT0 - y * H) for x, y in loose], BLUE, 3.5))
b.append(line(X0, YT0 - 0.92 * H, X0 + 0.22 * W, YT0 - 0.92 * H, 'dash'))
b.append(text(X0 - 8, YT0 - 0.92 * H + 6, 'τ_f', 'sm', 'end'))
b.append(line(X0, YT0 - 0.58 * H, X0 + 18, YT0 - 0.58 * H, 'dash'))
b.append(text(X0 - 8, YT0 - 0.58 * H + 6, 'τ_r', 'sm', 'end'))
b.append(text(X0 + 0.24 * W, YT0 - 0.92 * H - 12, 'Spitze nach kleinem Weg', 'sm or'))
b.append(text(X0 + W, YT0 - 0.58 * H - 14, 'dicht', 'lb or', 'end'))
b.append(text(X0 + W, YT0 - 0.58 * H + 28, 'locker: τ_f = τ_r', 'lb bl', 'end'))
# Probenhöhe über Scherweg
YH0 = 380
b.append(arrow(X0, YH0, X1, YH0, WHITE, 2))
b.append(arrow(X0, 470, X0, 280, WHITE, 2))
b.append(text(X1, YH0 + 26, 'l', 'lb it', 'end'))
b.append(text(X0 - 12, 290, 'Δh', 'lb it', 'end'))
dh_d = monotone([0, 0.08, 0.2, 0.5, 1.0], [0, -0.08, 0.25, 0.75, 0.85])
dh_l = monotone([0, 0.3, 0.6, 1.0], [0, -0.55, -0.78, -0.82])
HH = 80
b.append(path([(X0 + x * W, YH0 - y * HH) for x, y in dh_d], ORANGE, 3.5))
b.append(path([(X0 + x * W, YH0 - y * HH) for x, y in dh_l], BLUE, 3.5))
b.append(text(X0 + W, YH0 - 0.85 * HH - 12, 'Dilatanz (Volumen +)', 'sm or', 'end'))
b.append(text(X0 + W, YH0 + 0.82 * HH + 24, 'Kontraktanz (Volumen −)', 'sm bl', 'end'))
# Kornmodelle


def grains(cx, cy, dense_pack):
    out = []
    r = 17
    for i in range(5):
        out.append(circle(cx - 68 + i * 34, cy + 30, r, f' fill="{SAND}" fill-opacity=".3" stroke="{SAND}" stroke-width="2"'))
    top = [cx - 51 + i * 34 for i in range(4)] if dense_pack else [cx - 68 + i * 34 for i in range(5)]
    ytop = cy + 30 - (2 * r * math.cos(math.radians(30)) if dense_pack else 2 * r)
    col = ORANGE if dense_pack else BLUE
    for x in top:
        out.append(circle(x, ytop, r, f' fill="{col}" fill-opacity=".25" stroke="{col}" stroke-width="2"'))
    return out, ytop


g, yt = grains(720, 110, True)
b += g
b.append(arrow(650, yt - 30, 790, yt - 52, ORANGE, 3))
b.append(text(720, 44, 'dicht: übereinander nach oben', 'sm or', 'middle'))
b.append(text(720, 176, 'höherer Scherwiderstand', 'sm', 'middle'))
g, yt = grains(720, 330, False)
b += g
b.append(arrow(650, yt - 30, 760, yt - 30, BLUE, 3))
b.append(arrow(703, yt - 14, 703, yt + 20, BLUE, 2.5))
b.append(text(720, 262, 'locker: Körner fallen in Lücken', 'sm bl', 'middle'))
b.append(text(720, 400, 'dichtere Lagerung', 'sm', 'middle'))
svg('7.13.svg', 900, 490, b, 'Scherspannung und Probenhöhe über dem Scherweg für dichten und lockeren Boden mit Kornmodell')

# =====================================================================
# 7.14 Auswertung: Schergerade
# =====================================================================
b = []
O = (100, 360)
b += axes(O[0], O[1], 760, 50, "σ'", 'τ_f')
pts = [(260, 226), (420, 172), (580, 98)]
n = len(pts)
mx = sum(p[0] for p in pts) / n
my = sum(p[1] for p in pts) / n
k = sum((p[0] - mx) * (p[1] - my) for p in pts) / sum((p[0] - mx) ** 2 for p in pts)
yl = lambda x: my + k * (x - mx)  # noqa: E731
b.append(path([(O[0], yl(O[0])), (700, yl(700))], ORANGE, 3.5))
for i, (x, y) in enumerate(pts):
    b.append(line(x, y, x, O[1], 'dash'))
    b.append(circle(x, y, 7, f' fill="{BLUE}" stroke="#2a2a2e" stroke-width="2"'))
    b.append(text(x - 14, y - 12, f'Versuch {i + 1}', 'sm bl', 'end') if y < yl(x) else text(x + 14, y + 26, f'Versuch {i + 1}', 'sm bl'))
c0 = yl(O[0])
b.append(dim(O[0] - 18, O[1], O[0] - 18, c0))
b.append(text(O[0] - 28, (O[1] + c0) / 2 + 7, "c'", 'lb it', 'end'))
b.append(line(O[0], c0, O[0] + 170, c0, 'dash'))
ang = math.degrees(math.atan(-k))
b.append(arc(O[0], c0, 140, 0, ang))
b.append(text(*at(O[0], c0, 156, ang / 2 - 2), "φ'", 'lb it', 'middle'))
b.append(text(690, yl(690) - 18, 'Schergerade', 'lb or', 'end', rot=-ang))
b.append(text(430, 400, "Neigung = φ', Schnitt mit der τ-Achse = c'", 'sm', 'middle'))
svg('7.14.svg', 900, 420, b, 'Auswertung des Rahmenscherversuchs: Messpunkte, Ausgleichsgerade, Kohäsion und Reibungswinkel')

# =====================================================================
# 7.15 Triaxialversuch: Aufbau
# =====================================================================
b = []
CXS = 330
d = 80
SL, SR = CXS - d / 2, CXS + d / 2
ST, SB = 200, 400               # Probe: h = 2,5 · d
# Zellflüssigkeit
b.append(rect(206, 150, 454, 430, f' fill="{BLUE}" fill-opacity=".16"'))
# Plexiglaszylinder
b.append(rect(190, 150, 206, 430, f' fill="{BLUE}" fill-opacity=".35" stroke="{BLUE}" stroke-width="1.5"'))
b.append(rect(454, 150, 470, 430, f' fill="{BLUE}" fill-opacity=".35" stroke="{BLUE}" stroke-width="1.5"'))
# Kopfplatte und Fußplatte
b.append(rect(170, 126, 490, 150, STEEL))
b.append(rect(170, 430, 490, 456, STEEL))
# Sockel und Probenkopf
b.append(rect(SL - 8, 412, SR + 8, 430, STEEL))
b.append(rect(SL - 8, 170, SR + 8, 188, STEEL))
# Filtersteine
b.append(rect(SL, SB, SR, 412, ' fill="url(#porous)"'))
b.append(rect(SL, 188, SR, ST, ' fill="url(#porous)"'))
# Probe
b.append(rect(SL, ST, SR, SB, ' fill="url(#sand)"'))
# Gummihülle
b.append(rect(SL - 10, 176, SR + 10, 424, ' fill="none" stroke="#1c1c1e" stroke-width="3"'))
b.append(rect(SL - 12, 174, SR + 12, 426, ' fill="none" stroke="#8e8e93" stroke-width="1.2"'))
# Gummiringe
for y in (180, 420):
    for x in (SL - 11, SR + 11):
        b.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="5" ry="6" fill="#1c1c1e" stroke="#aeaeb2" stroke-width="1.5"/>')
# Druckstempel
b.append(rect(CXS - 8, 60, CXS + 8, 170, STEEL))
b.append(arrow(CXS, 8, CXS, 54, ORANGE, 4))
b.append(text(CXS + 14, 36, 'σ_1', 'lb or'))
# Seitendruck
for y in (260, 340):
    b.append(arrow(240, y, SL - 16, y, BLUE, 3))
    b.append(arrow(420, y, SR + 16, y, BLUE, 3))
b.append(text(232, 306, 'σ_3', 'lb bl'))
# Maße
b.append(line(SL - 14, ST, 110, ST, 'dash'))
b.append(line(SL - 14, SB, 110, SB, 'dash'))
b.append(dim(122, ST, 122, SB))
b.append(text(112, (ST + SB) / 2 + 7, 'h', 'lb it', 'end'))
b.append(line(SL, SB + 26, SL, 476, 'dash'))
b.append(line(SR, SB + 26, SR, 476, 'dash'))
b.append(dim(SL, 470, SR, 470))
b.append(text(CXS, 498, 'd', 'lb it', 'middle'))
b.append(text(60, 520, 'h = 2,5 · d;  d ≥ 10 × Größtkorn', 'sm'))
labels = [
    (92, 'Druckstempel → Vertikallast', (CXS + 8, 96)),
    (140, 'Kopfplatte', (490, 138)),
    (190, 'Plexiglaszylinder', (462, 196)),
    (240, 'Gummihülle', (SR + 11, 236)),
    (290, 'Zellflüssigkeit → Seitendruck', (440, 300)),
    (340, 'Filterstein', (SR - 6, 406)),
    (390, 'Gummiring', (SR + 15, 420)),
    (440, 'Fußplatte', (490, 444)),
]
for y, t, (tx, ty) in labels:
    b.append(path([(526, y - 6), (tx, ty)], WHITE, 1.5, ' stroke-opacity=".45"'))
    b.append(text(534, y, t, 'sm'))
svg('7.15.svg', 900, 540, b, 'Triaxialzelle: Probe mit Gummihülle in Zellflüssigkeit, Druckstempel, Kopf- und Fußplatte')

# =====================================================================
# 7.16 Triaxialversuch: drei Mohrsche Kreise, Tangente = Bruchgerade
# =====================================================================
b = []
PH, CC, S = 30, 20, 1.25
O = (110, 420)
tp = math.tan(math.radians(PH))
kp = math.tan(math.radians(45 + PH / 2))
b += axes(O[0], O[1], 760, 40)
cols = (ORANGE, GREEN, PURPLE)
for i, s3 in enumerate((30, 80, 130)):
    s1 = s3 * kp ** 2 + 2 * CC * kp
    m, r = (s1 + s3) / 2, (s1 - s3) / 2
    b.append(mohr_half(O[0] + m * S, O[1], r * S, cols[i], 3))
    T = (O[0] + (m - r * math.sin(math.radians(PH))) * S, O[1] - r * math.cos(math.radians(PH)) * S)
    b.append(circle(*T, 5, f' fill="{WHITE}"'))
    b.append(circle(O[0] + s3 * S, O[1], 4, f' fill="{cols[i]}"'))
    b.append(circle(O[0] + s1 * S, O[1], 4, f' fill="{cols[i]}"'))
    b.append(text(O[0] + s1 * S, O[1] + 26, f'σ_{{1,{i + 1}}}', 'sm', 'middle'))
    b.append(text(O[0] + s3 * S, O[1] + 26, f'σ_{{3,{i + 1}}}', 'sm', 'middle'))
sig_end = 470
b.append(path([(O[0], O[1] - CC * S), (O[0] + sig_end * S, O[1] - (CC + sig_end * tp) * S)], RED, 3.5))
b.append(text(O[0] + 330 * S - 6, O[1] - (CC + 330 * tp) * S - 16, 'Tangente = Bruchgerade', 'lb', 'middle', rot=-PH))
b.append(dim(O[0] - 16, O[1], O[0] - 16, O[1] - CC * S))
b.append(text(O[0] - 26, O[1] - CC * S / 2 + 7, "c'", 'lb it', 'end'))
ya = lambda sg: O[1] - (CC + sg * tp) * S  # noqa: E731
P1, P2 = (O[0] + 360 * S, ya(360)), (O[0] + 440 * S, ya(440))
b.append(path([P1, (P2[0], P1[1]), P2], WHITE, 1.6, ' stroke-opacity=".5" stroke-dasharray="6 5"'))
b.append(arc(P1[0], P1[1], 62, 0, PH))
b.append(text(*at(P1[0], P1[1], 80, 11), "φ'", 'lb it', 'middle'))
b.append(text(130, 70, 'je Versuch: Zelldruck σ_3 → σ_1 bis zum Bruch = ein Kreis', 'sm'))
svg('7.16.svg', 900, 470, b, 'Triaxialversuch: drei Mohrsche Kreise im Bruchzustand und ihre gemeinsame Tangente als Bruchgerade')
