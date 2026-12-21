# Skizzen für die Prüfungsfragen der Abschlussprüfung (inhalte/abschlusspruefung/pruefungsfragen.md)
# Aufruf: python3 tools/skizzen/abschlusspruefung.py  → data/bilder/abschlusspruefung/<Nummer>[-loesung].svg
# <Nummer>.svg erscheint bei der Frage (darf die Lösung nicht verraten), <Nummer>-loesung.svg bei der Erklärung.
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from svgkit import *  # noqa: E402,F403

init('abschlusspruefung')

GREY = '#8e8e93'


def de(v, nd=2):
    return f'{v:.{nd}f}'.replace('.', ',')


def arc_pts(cx, cy, r, a0, a1, n=48):
    """Punkte auf einem Kreisbogen, Winkel in Grad mathematisch positiv (y nach oben)"""
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy - r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def fillpath(pts, fill, stroke='none', width=0, extra=''):
    d = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + ' Z'
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round"{extra}/>'


def ground(x1, x2, y, depth=16):
    """Geländelinie mit Bodenschraffur darunter"""
    return [rect(x1, y, x2, y + depth, ' fill="url(#soil)"'), line(x1, y, x2, y, 'axis')]


def bracket_v(x, y1, y2, label, side='right', cls='sm'):
    """senkrechte Klammer mit Beschriftung"""
    d = 10 if side == 'right' else -10
    out = [path([(x, y1), (x + d, y1), (x + d, y2), (x, y2)], WHITE, 1.6, ' stroke-opacity=".6"')]
    ym = (y1 + y2) / 2 + 6
    out.append(text(x + d + (8 if side == 'right' else -8), ym, label, cls, 'start' if side == 'right' else 'end'))
    return out


# =====================================================================
# S14-STB-06: Entwurfselemente im Lageplan (Gerade – Klothoide – Kreisbogen) mit Krümmungsband
# =====================================================================
b = [text(30, 38, 'Lageplan (Grundriss)', 't')]
L, R = 170.0, 210.0          # Klothoidenlänge und Radius in px
A2 = R * L
x, y, th = 250.0, 250.0, 0.0
pts_g = [(40, 250), (250, 250)]
pts_k = [(x, y)]
ds = 1.0
s = 0.0
while s < L:
    th = (s + ds / 2) ** 2 / (2 * A2)
    x += math.cos(th) * ds
    y -= math.sin(th) * ds
    s += ds
    pts_k.append((x, y))
th = L * L / (2 * A2)
cx, cy = x - R * math.sin(th), y - R * math.cos(th)
a_start = math.degrees(th) - 90
pts_r = arc_pts(cx, cy, R, a_start, a_start + 58)
b.append(path(pts_g, WHITE, 4))
b.append(path(pts_k, ORANGE, 4))
b.append(path(pts_r, BLUE, 4))
for px, py in (pts_g[-1], pts_k[-1]):
    b.append(circle(px, py, 5, f' fill="#2a2a2e" stroke="{WHITE}" stroke-width="2"'))
b.append(text(145, 280, 'Gerade', 'lb', 'middle'))
mk = pts_k[len(pts_k) // 2]
b.append(text(mk[0] + 8, mk[1] + 34, 'Klothoide', 'lb or', 'middle'))
b.append(text(mk[0] + 8, mk[1] + 54, '(Übergangsbogen)', 'sm', 'middle'))
mr = pts_r[len(pts_r) // 2]
b.append(text(mr[0] + 22, mr[1] + 14, 'Kreisbogen', 'lb bl'))
b.append(line(cx, cy, *mr, 'dash'))
b.append(circle(cx, cy, 3.5, f' fill="{WHITE}" fill-opacity=".7"'))
b.append(text((cx + mr[0]) / 2 - 10, (cy + mr[1]) / 2 + 4, 'R', 'lb it', 'end'))
# Krümmungsband
y0, kh = 400, 62
xs = [40, 250, 250 + L, 680]
b.append(text(30, 330, 'Krümmungsband', 't'))
b.append(line(40, y0, 690, y0, 'axis'))
b.append(path([(40, y0), (250, y0)], WHITE, 4))
b.append(path([(250, y0), (250 + L, y0 - kh)], ORANGE, 4))
b.append(path([(250 + L, y0 - kh), (680, y0 - kh)], BLUE, 4))
b.append(text(145, y0 - 12, 'k = 0', 'sm', 'middle'))
b.append(text(250 + L / 2 + 22, y0 - kh / 2 + 8, 'linear', 'sm or'))
b.append(text(560, y0 - kh - 12, 'k = 1/R', 'sm bl', 'middle'))
svg('S14-STB-06-loesung.svg', 720, 430, b, 'Lageplan: Gerade, Klothoide, Kreisbogen und Krümmungsband')


# =====================================================================
# W23-STB-05: Entwurfselemente im Höhenplan (Längsneigung, Kuppe, Wanne)
# =====================================================================
def quad(p0, c, p1, n=30):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1])
            for t in (i / n for i in range(n + 1))]


def along(p, q, d):
    L_ = math.hypot(q[0] - p[0], q[1] - p[1])
    return (p[0] + (q[0] - p[0]) * d / L_, p[1] + (q[1] - p[1]) * d / L_)


b = [text(30, 38, 'Höhenplan (Längsschnitt der Gradiente)', 't')]
P0, T1, T2, P3 = (40, 250), (300, 110), (560, 240), (740, 150)
t1a, t1b = along(T1, P0, 110), along(T1, T2, 110)
t2a, t2b = along(T2, T1, 100), along(T2, P3, 100)
b.append(path([P0, T1, T2, P3], WHITE, 1.6, ' stroke-opacity=".45" stroke-dasharray="6 5"'))
b.append(path([P0, t1a], WHITE, 4))
b.append(path(quad(t1a, T1, t1b), ORANGE, 4.5))
b.append(path([t1b, t2a], WHITE, 4))
b.append(path(quad(t2a, T2, t2b), BLUE, 4.5))
b.append(path([t2b, P3], WHITE, 4))
for p in (T1, T2):
    b.append(circle(*p, 4, f' fill="{WHITE}" fill-opacity=".6"'))
b.append(text(T1[0], T1[1] - 14, 'TS', 'tk', 'middle'))
b.append(text(T2[0], T2[1] + 22, 'TS', 'tk', 'middle'))
ang1 = math.degrees(math.atan2(T1[1] - P0[1], T1[0] - P0[0]))
ang2 = math.degrees(math.atan2(T2[1] - T1[1], T2[0] - T1[0]))
ang3 = math.degrees(math.atan2(P3[1] - T2[1], P3[0] - T2[0]))
m1 = along(P0, t1a, 24)
b.append(text(m1[0] + 6, m1[1] - 12, 'Längsneigung s_1', 'sm', 'start', ang1))
m2 = ((t1b[0] + t2a[0]) / 2, (t1b[1] + t2a[1]) / 2)
b.append(text(m2[0] + 4, m2[1] - 12, 's_2', 'sm', 'middle', ang2))
m3 = along(t2b, P3, 40)
b.append(text(m3[0], m3[1] - 12, 's_3', 'sm', 'middle', ang3))
b.append(text(T1[0], T1[1] + 74, 'Kuppe', 'lb or', 'middle'))
b.append(text(T1[0], T1[1] + 96, 'Kuppenhalbmesser H_K', 'sm', 'middle'))
b.append(text(T2[0], T2[1] + 52, 'Wanne', 'lb bl', 'middle'))
b.append(text(T2[0], T2[1] + 74, 'Wannenhalbmesser H_W', 'sm', 'middle'))
b.append(text(40, 346, 'TS = Tangentenschnittpunkt · Ausrundungen von Kuppe und Wanne', 'tk'))
svg('W23-STB-05-loesung.svg', 780, 366, b, 'Höhenplan: Längsneigung, Kuppe, Wanne')


# =====================================================================
# S14-STB-07 / S22-STB-12: dreiteiliger Korbbogen R1 : R2 : R3 = 2 : 1 : 3
# =====================================================================
b = [text(30, 38, 'Dreiteiliger Korbbogen am Fahrbahnrand', 't')]
Rb = 62.0
parts = [(2 * Rb, 17.5, GREEN, 'R_1 = 2R'), (Rb, 50.0, ORANGE, 'R_2 = R'), (3 * Rb, 22.5, BLUE, 'R_3 = 3R')]
px, py, phi = 200.0, 90.0, 0.0  # Start, Richtung Osten (Bildschirm: y nach unten, Rechtskurve = phi wächst)
b.append(path([(30, py), (px, py)], WHITE, 4))
labels = []
for Rk, ang, col, lab in parts:
    nx, ny = -math.sin(math.radians(phi)), math.cos(math.radians(phi))
    ccx, ccy = px + Rk * nx, py + Rk * ny
    pts = []
    for i in range(41):
        f = math.radians(phi + ang * i / 40)
        pts.append((ccx + Rk * math.sin(f), ccy - Rk * math.cos(f)))
    b.append(path(pts, col, 4.5))
    mid = pts[20]
    b.append(line(ccx, ccy, *pts[0], 'dash'))
    b.append(line(ccx, ccy, *pts[-1], 'dash'))
    b.append(circle(ccx, ccy, 3.5, f' fill="{col}"'))
    labels.append((ccx, ccy, mid, col, lab))
    px, py = pts[-1]
    phi += ang
y_end = py + 70
b.append(path([(px, py), (px, y_end)], WHITE, 4))
for ccx, ccy, mid, col, lab in labels:
    lx = mid[0] + (mid[0] - ccx) * 0.18 + 12
    ly = mid[1] + (mid[1] - ccy) * 0.18
    b.append(text(lx, ly, lab, 'lb', 'start', extra=f' style="fill:{col}"'))
b.append(arrow(60, py if False else 70, 150, 70, WHITE, 2.2))
b.append(text(60, 62, 'Fahrtrichtung', 'tk'))
b.append(text(30, y_end + 30, 'Mittlerer Radius → kleiner Hauptbogen → großer Radius (Schleppkurve Lkw)', 'tk'))
svg('S14-STB-07-loesung.svg', 680, y_end + 48, b, 'Dreiteiliger Korbbogen 2 : 1 : 3')
copy('S14-STB-07-loesung.svg', 'S22-STB-12-loesung.svg')


# =====================================================================
# W14-STB-10 (Frage) und W17-STB-10: Querneigungsband mit Verwindung
# =====================================================================
def verwindung(name, title, solution):
    b = [text(30, 38, title, 't')]
    ya, d = 190, 70
    xa, x1, xm, x2, xe = 40, 210, 380, 550, 720
    b.append(line(xa, ya, xe, ya, 'axis'))
    b.append(text(xa + 2, ya + 22, 'Achse', 'sm'))
    b.append(path([(xa, ya - d), (x1, ya - d), (x2, ya + d), (xe, ya + d)], ORANGE, 4))
    b.append(path([(xa, ya + d), (x1, ya + d), (x2, ya - d), (xe, ya - d)], BLUE, 4))
    b.append(text(xa + 4, ya - d - 12, 'linker Fahrbahnrand', 'sm or'))
    b.append(text(xa + 4, ya + d + 26, 'rechter Fahrbahnrand', 'sm bl'))
    b.append(text((xa + x1) / 2 + 20, ya - 14, 'q = 2,5 %', 'lb', 'middle'))
    b.append(text((x2 + xe) / 2 - 10, ya - 14, 'q = 2,5 %', 'lb', 'middle'))
    b.append(arrow((xa + x1) / 2 + 20, ya + 10, (xa + x1) / 2 + 20, ya + 52, WHITE, 2))
    b.append(arrow((x2 + xe) / 2 - 10, ya + 52, (x2 + xe) / 2 - 10, ya + 10, WHITE, 2))
    for xx in (x1, xm, x2):
        b.append(line(xx, ya - d - 30, xx, ya + d + 40, 'dash'))
    yd = ya + d + 62
    b.append(dim(x1, yd, xm, yd))
    b.append(dim(xm, yd, x2, yd))
    b.append(text((x1 + xm) / 2, yd - 8, '25,00 m', 'sm', 'middle'))
    b.append(text((xm + x2) / 2, yd - 8, '25,00 m', 'sm', 'middle'))
    b.append(text((x1 + xm) / 2 + 14, ya - d / 2 - 14, 'Δs = 0,4 %', 'sm', 'middle'))
    if solution:
        b.append(path([(x1, 86), (x1, 78), (x2, 78), (x2, 86)], GREEN, 2.5))
        b.append(text((x1 + x2) / 2, 70, 'Verwindungsbereich', 'lb gr', 'middle'))
        b.append(text(30, yd + 40, 'Verwindung: Drehung der Fahrbahn um die Achse, Querneigung wechselt das Vorzeichen', 'tk'))
    svg(name, 760, 380 if solution else 344, b, title)


verwindung('W14-STB-10.svg', 'Ausschnitt aus dem Höhenplan (Fahrbahnränder zur Achse)', False)
verwindung('W14-STB-10-loesung.svg', 'Querneigungsband mit Verwindung', True)
copy('W14-STB-10-loesung.svg', 'W17-STB-10-loesung.svg')


# =====================================================================
# W18-STB-14: Abrückung y eines Kreisbogens von der Tangente
# =====================================================================
b = [text(30, 38, 'Abrückung y des Kreisbogens von der Tangente', 't')]
Tx, Ty, Rp, xp = 90, 112, 370.0, 210.0
Mx, My = Tx, Ty + Rp
yp = Rp - math.sqrt(Rp * Rp - xp * xp)
b.append(line(40, Ty, 720, Ty, 'axis'))
b.append(text(720, Ty - 10, 'Tangente', 'sm', 'end'))
pts = arc_pts(Mx, My, Rp, 90, 90 - 52)
b.append(path(pts, BLUE, 4.5))
b.append(text(pts[-1][0] - 14, pts[-1][1] + 10, 'Kreisbogen', 'lb bl', 'end'))
P = (Tx + xp, Ty + yp)
b.append(circle(Tx, Ty, 5, f' fill="#2a2a2e" stroke="{WHITE}" stroke-width="2"'))
b.append(text(Tx - 8, Ty - 12, 'TB', 'tk', 'middle'))
b.append(circle(*P, 5, f' fill="{ORANGE}"'))
b.append(circle(Mx, My, 4, f' fill="{WHITE}" fill-opacity=".7"'))
b.append(text(Mx - 10, My + 6, 'M', 'lb', 'end'))
b.append(line(Mx, My, Tx, Ty, 'dash'))
b.append(line(Mx, My, *P, 'dash'))
b.append(line(Mx, My - (Rp - yp), P[0], P[1], 'lead'))
b.append(text((Mx + P[0]) / 2 + 22, (My + P[1]) / 2 + 30, 'R', 'lb it'))
b.append(text(Mx - 10, (My + Ty) / 2 + 40, 'R', 'lb it', 'end'))
b.append(dim(Tx, Ty - 30, P[0], Ty - 30))
b.append(text((Tx + P[0]) / 2, Ty - 38, 'x', 'lb it', 'middle'))
b.append(line(P[0], Ty - 36, P[0], Ty, 'lead'))
b.append(dim(P[0] + 26, Ty, P[0] + 26, P[1]))
b.append(text(P[0] + 36, Ty + yp / 2 + 8, 'y', 'lb or it'))
b.append(line(P[0], P[1], P[0] + 32, P[1], 'lead'))
b.append(dim(Mx + 36, My, Mx + 36, P[1]))
b.append(text(Mx + 28, (My + P[1]) / 2 + 30, '√(R² − x²)', 'sm', 'middle', -90))
b.append(text(400, 322, 'y = R − √(R² − x²)', 'lb or'))
b.append(text(400, 352, '= 500 − √(500² − 60²) = 3,61 m', 'sm'))
b.append(text(400, 380, 'Näherung: y ≈ x² / (2R) = 3,60 m', 'tk'))
svg('W18-STB-14-loesung.svg', 740, 502, b, 'Abrückung eines Kreisbogens von der Tangente')


# =====================================================================
# S15-STB-07 (Frage): Dammquerschnitt mit verschieden hohen Böschungen
# =====================================================================
b = [text(30, 36, 'Dammquerschnitt', 't')]
S = 38.0
ox, oy = 120 + 7.65 * S, 92
pt = lambda X, Y: (ox + X * S, oy - Y * S)  # noqa: E731
A_, B_, C_, D_ = pt(-7.65, -5.10), pt(0, 0), pt(4.20, 0), pt(9.60, -3.60)
b.append(fillpath([A_, B_, C_, D_], 'url(#grain)'))
b.append(path([B_, C_], WHITE, 3.5))
b.append(path([A_, B_], WHITE, 3))
b.append(path([C_, D_], WHITE, 3))
gx = 18
b.append(path([(A_[0] - 30, A_[1] - 30 * (D_[1] - A_[1]) / (D_[0] - A_[0])), (D_[0] + 30, D_[1] + 30 * (D_[1] - A_[1]) / (D_[0] - A_[0]))], SAND, 2.5, ' stroke-dasharray="8 5"'))
b.append(text((A_[0] + D_[0]) / 2 + 60, (A_[1] + D_[1]) / 2 + 30, 'Gelände (geradlinig)', 'sm br'))
b.append(dim(B_[0], oy - 24, C_[0], oy - 24))
b.append(text((B_[0] + C_[0]) / 2, oy - 32, '4,20 m', 'lb', 'middle'))
b.append(line(C_[0], oy, D_[0] + 50, oy, 'dash'))
b.append(line(B_[0], oy, A_[0] - 50, oy, 'dash'))
b.append(dim(D_[0] + 36, oy, D_[0] + 36, D_[1]))
b.append(text(D_[0] + 46, (oy + D_[1]) / 2 + 7, '3,60 m', 'lb'))
b.append(dim(A_[0] - 30, oy, A_[0] - 30, A_[1]))
b.append(text(A_[0] - 40, (oy + A_[1]) / 2 + 7, '5,10 m', 'lb', 'end'))
for P1, P2, side in ((B_, A_, -1), (C_, D_, 1)):
    mx, my = (P1[0] + P2[0]) / 2, (P1[1] + P2[1]) / 2
    b.append(text(mx + side * 26, my - 4, '1 : 1,5', 'lb or', 'start' if side > 0 else 'end'))
svg('S15-STB-07.svg', 900, 330, b, 'Dammquerschnitt')


# =====================================================================
# S16-STB-13: tropfenförmige Verkehrsinsel (Frage und Lösung)
# =====================================================================
def tropfen(name, solution):
    S = 82.0
    R1, R2, e = 1.5 * S, 0.5 * S, 5.0 * S
    c1 = (60 + R1, 175)
    c2 = (c1[0] + e, 175)
    beta = math.degrees(math.acos((R1 - R2) / e))  # Winkel zwischen Normale und Mittellinie
    up1 = (c1[0] + R1 * math.cos(math.radians(beta)), c1[1] - R1 * math.sin(math.radians(beta)))
    up2 = (c2[0] + R2 * math.cos(math.radians(beta)), c2[1] - R2 * math.sin(math.radians(beta)))
    lo1 = (up1[0], 2 * c1[1] - up1[1])
    lo2 = (up2[0], 2 * c2[1] - up2[1])
    outline = arc_pts(c1[0], c1[1], R1, beta, 360 - beta, 80)
    outline += [lo2] + arc_pts(c2[0], c2[1], R2, -beta, beta, 40)[1:] + [up1]
    b = [text(30, 36, 'Tropfenförmige Verkehrsinsel', 't')]
    b.append(fillpath(outline, '#3a3a3c', ORANGE, 4))
    yb = c1[1] + R1 + 40
    b.append(line(c1[0] - R1, c1[1] + R1 - 30, c1[0] - R1, yb + 6, 'lead'))
    b.append(line(c2[0] + R2, c2[1] + R2, c2[0] + R2, yb + 6, 'lead'))
    b.append(dim(c1[0] - R1, yb, c2[0] + R2, yb))
    b.append(text((c1[0] - R1 + c2[0] + R2) / 2, yb + 26, '7,00 m', 'lb', 'middle'))
    b.append(circle(*c1, 4, f' fill="{WHITE}" fill-opacity=".7"'))
    b.append(circle(*c2, 4, f' fill="{WHITE}" fill-opacity=".7"'))
    p1 = (c1[0] - R1 * math.cos(math.radians(20)), c1[1] + R1 * math.sin(math.radians(20)))
    b.append(line(*c1, *p1, 'dim', ' marker-end="url(#de)"'))
    b.append(text(c1[0] - 56, c1[1] - 40, 'r = 1,50 m', 'lb', 'middle'))
    p2 = (c2[0] + R2 * math.cos(math.radians(60)), c2[1] - R2 * math.sin(math.radians(60)))
    b.append(line(*c2, *p2, 'dim', ' marker-end="url(#de)"'))
    b.append(text(c2[0] + 6, c2[1] - R2 - 18, 'r = 0,50 m', 'lb', 'middle'))
    if solution:
        b.append(line(*c1, *c2, 'dash'))
        b.append(text((c1[0] + c2[0]) / 2 + 40, c1[1] + 22, 'e = 5,00 m', 'sm', 'middle'))
        b.append(line(*c1, *up1, 'dash'))
        b.append(line(*c2, *up2, 'dash'))
        mx, my = (up1[0] + up2[0]) / 2, (up1[1] + up2[1]) / 2
        b.append(text(mx, my - 14, 'Gerade 4,90 m', 'sm or', 'middle', math.degrees(math.atan2(up2[1] - up1[1], up2[0] - up1[0]))))
        b.append(text(c1[0] - 16, c1[1] - 10, '203,07°', 'sm', 'end'))
        b.append(text(c2[0] - 14, c2[1] + 24, '156,93°', 'tk', 'end'))
        b.append(text(30, 404, 'sin α = (1,50 − 0,50) : 5,00 → α = 11,54° · Bögen: 180° ± 2α', 'tk'))
    svg(name, 720, 422 if solution else 384, b, 'Tropfenförmige Verkehrsinsel')


tropfen('S16-STB-13.svg', False)
tropfen('S16-STB-13-loesung.svg', True)


# =====================================================================
# W16-STB-01 / S19-STB-10: Querschnitt Landstraße mit Bankett 12 %
# =====================================================================
b = [text(30, 36, 'Querschnitt (eine Seite) – Bankett', 't')]
x_ach, y_ach = 60, 110
x_rand = 420
q = 0.025 * 2.2   # überhöht gezeichnet
y_rand = y_ach + (x_rand - x_ach) * q
x_bank = x_rand + 130
y_bank = y_rand + (x_bank - x_rand) * 0.12 * 1.6
x_fuss = x_bank + 120
y_fuss = y_bank + 80
b.append(fillpath([(x_ach, y_ach), (x_rand, y_rand), (x_rand, y_rand + 28), (x_ach, y_ach + 28)], '#48484a'))
b.append(path([(x_ach, y_ach), (x_rand, y_rand)], WHITE, 3.5))
b.append(fillpath([(x_rand, y_rand), (x_bank, y_bank), (x_fuss, y_fuss), (x_fuss, y_fuss + 30), (x_ach, y_fuss + 30), (x_ach, y_ach + 28), (x_rand, y_rand + 28)], 'url(#grain)'))
b.append(path([(x_rand, y_rand), (x_bank, y_bank)], GREEN, 4.5))
b.append(path([(x_bank, y_bank), (x_fuss, y_fuss), (x_fuss + 60, y_fuss)], WHITE, 3))
b.append(line(x_ach, 60, x_ach, y_fuss + 30, 'dash'))
b.append(text(x_ach + 6, 66, 'Achse', 'tk'))
b.append(text((x_ach + x_rand) / 2, (y_ach + y_rand) / 2 - 14, 'Fahrbahn q = 2,5 %', 'lb', 'middle'))
b.append(text((x_rand + x_bank) / 2 + 6, (y_rand + y_bank) / 2 - 16, 'Bankett', 'lb gr', 'middle'))
b.append(text((x_rand + x_bank) / 2 + 6, (y_rand + y_bank) / 2 + 34, '12 %', 'big gr', 'middle'))
b.append(arrow((x_rand + x_bank) / 2 - 24, (y_rand + y_bank) / 2 + 48, (x_rand + x_bank) / 2 + 42, (y_rand + y_bank) / 2 + 56, GREEN, 2.5))
b.append(text((x_bank + x_fuss) / 2 + 16, (y_bank + y_fuss) / 2 - 4, 'Böschung', 'sm'))
b.append(text(30, 290, 'Neigungen überhöht gezeichnet · Wasser läuft nach außen ab', 'tk'))
svg('W16-STB-01-loesung.svg', 760, 305, b, 'Querschnitt mit Bankett 12 %')
copy('W16-STB-01-loesung.svg', 'S19-STB-10-loesung.svg')


# =====================================================================
# W17-STB-13 / W15-STB-05: Schichten des Straßenoberbaus, Frostschutzschicht auf dem Planum
# =====================================================================
b = [text(30, 36, 'Straßenaufbau (Asphaltbauweise)', 't')]
X1, X2 = 60, 470
layers = [('Asphaltdeckschicht', 22, '#3a3a3c', ''), ('Asphaltbinderschicht', 26, '#48484a', ''),
          ('Asphalttragschicht', 40, '#545458', ''), ('Frostschutzschicht', 74, 'url(#grain)', 'or')]
y = 70
tops = []
for name, h, fill, cls in layers:
    b.append(rect(X1, y, X2, y + h, f' fill="{fill}" stroke="#2a2a2e" stroke-width="1.5"'))
    b.append(text(X1 + 14, y + h / 2 + 7, name, f'sm {cls}'.strip()))
    tops.append(y)
    y += h
y_pl = y
b.append(rect(X1, y_pl, X2, y_pl + 80, ' fill="url(#soil)"'))
b.append(line(X1 - 20, y_pl, X2 + 20, y_pl, '', f' stroke="{ORANGE}" stroke-width="3.5"'))
b.append(text(X1 + 14, y_pl + 32, 'Unterbau bzw. Untergrund', 'sm br'))
b.append(text(X2 + 26, y_pl + 6, 'Planum', 'lb or'))
b += bracket_v(X2 + 110, 70, y_pl, 'Oberbau', 'right', 'lb')
b.append(text(X2 + 26, y_pl - 30, 'unterste Schicht', 'tk'))
b.append(text(X2 + 26, y_pl - 12, 'des Oberbaus', 'tk'))
b.append(text(30, y_pl + 110, 'Frostschutzschicht: ungebunden, frostunempfindlich, kapillarbrechend – liegt direkt auf dem Planum', 'tk'))
svg('W17-STB-13-loesung.svg', 760, y_pl + 125, b, 'Straßenoberbau mit Frostschutzschicht auf dem Planum')
copy('W17-STB-13-loesung.svg', 'W15-STB-05-loesung.svg')


# =====================================================================
# Hochbehälter und Druckstufen (10 m Wassersäule ≈ 1 bar)
# =====================================================================
def hochbehaelter(name, levels, target, depth_lbl, result, title, top_note=None):
    """levels: Tiefen der Ebenen unter dem Wasserspiegel des Hochbehälters in m"""
    sc = 2.45 if max(levels) > 60 else 4.4
    yw = 96
    b = [text(30, 36, title, 't')]
    # Behälter
    b.append(rect(50, yw - 30, 150, yw + 26, f' fill="#2a2a2e" stroke="{WHITE}" stroke-width="2.5" stroke-opacity=".8"'))
    b.append(rect(52, yw, 148, yw + 24, f' fill="{BLUE}" fill-opacity=".35"'))
    b.append(line(52, yw, 148, yw, '', f' stroke="{BLUE}" stroke-width="2.5"'))
    b.append(text(100, yw - 38, 'Hochbehälter', 'sm', 'middle'))
    yl = [yw + d * sc for d in levels]
    hs = min(1.0, (min(b_ - a_ for a_, b_ in zip(yl, yl[1:])) - 6) / 36)
    b.append(path([(150, yw + 20), (200, yw + 20), (200, yl[-1])], BLUE, 3))
    for k, (d, yy) in enumerate(zip(levels, yl)):
        on = k == target
        b.append(line(200, yy, 640, yy, 'dash' if not on else '', '' if not on else f' stroke="{ORANGE}" stroke-width="3"'))
        b.append(path([(200, yy), (250, yy)], BLUE, 3))
        hx = 600
        b.append(poly([(hx, yy), (hx, yy - 22 * hs), (hx + 16 * hs, yy - 36 * hs), (hx + 32 * hs, yy - 22 * hs), (hx + 32 * hs, yy)], f' fill="#3a3a3c" stroke="{WHITE}" stroke-width="1.6" stroke-opacity=".7"'))
        if top_note and k == 0:
            b.append(text(hx - 12, yy - 10, top_note, 'sm' + (' or' if on else ''), 'end'))
        else:
            b.append(text(655, yy + 6, f'Ebene {k + 1}', 'sm' + (' or' if on else '')))
    b.append(line(40, yw, 640, yw, 'lead'))
    # Maße
    xd = 300
    b.append(dim(xd, yw, xd, yl[0]))
    b.append(text(xd + 10, (yw + yl[0]) / 2 + 6, depth_lbl[0], 'lb'))
    for k in range(1, len(levels)):
        b.append(dim(xd + 120, yl[k - 1], xd + 120, yl[k]))
        b.append(text(xd + 130, (yl[k - 1] + yl[k]) / 2 + 6, depth_lbl[k], 'sm'))
    if target is not None and target > 0:
        b.append(dim(xd - 60, yw, xd - 60, yl[target]))
        b.append(text(xd - 70, (yw + yl[target]) / 2 + 6, depth_lbl[-1], 'lb or', 'end'))
    yb = yl[-1] + 44
    b.append(text(30, yb, result, 'lb or'))
    b.append(text(30, yb + 26, '10 m Wassersäule ≈ 1 bar (statischer Druck)', 'tk'))
    svg(name, 760, yb + 44, b, title)


hochbehaelter('W14-VE-13-loesung.svg', [59, 72, 85, 98], 2, ['59,00 m', '13,00 m', '13,00 m', '13,00 m', '85,00 m'],
              'p = 85,00 m : 10 = 8,50 bar', 'Hochbehälter mit vier Druckstufen')
hochbehaelter('S23-VE-04-loesung.svg', [65, 77, 89, 101, 113], 2, ['65,00 m', '12,00 m', '12,00 m', '12,00 m', '12,00 m', '89,00 m'],
              'p = 89,00 m : 10 = 8,90 bar', 'Hochbehälter mit fünf Druckstufen')
hochbehaelter('W23-VE-12-loesung.svg', [37.5, 48.5, 59.5], 0, ['H = 37,50 m', '11 m', '11 m'],
              '3,75 bar ≈ 37,50 m Wassersäule', 'Höhe über der höchsten Entnahmestelle', 'höchste Entnahmestelle')


# =====================================================================
# W15-VE-09 / S24-VE-13: manometrische Förderhöhe = geodätische Höhe + Verluste
# =====================================================================
def foerderhoehe(name, z_br, z_hb, dist, verlust):
    hv = verlust * dist / 1000
    hgeo = z_hb - z_br
    b = [text(30, 36, 'Manometrische Förderhöhe', 't')]
    yb, yh = 300, 120
    # Brunnen
    b += ground(30, 260, 210)
    b.append(rect(70, 210, 110, 360, f' fill="#2a2a2e" stroke="{WHITE}" stroke-width="2" stroke-opacity=".7"'))
    b.append(rect(72, yb, 108, 358, f' fill="{BLUE}" fill-opacity=".35"'))
    b.append(line(60, yb, 120, yb, '', f' stroke="{BLUE}" stroke-width="2.5"'))
    b.append(gw_symbol(140, yb))
    b.append(text(30, yb + 74, f'Brunnen: {de(z_br, 0)} m ü. NHN', 'sm'))
    b.append(circle(90, 330, 10, f' fill="{ORANGE}"'))
    b.append(text(90, 335, 'P', 'tk', 'middle', extra=' style="fill:#000;stroke:none;font-weight:700"'))
    # Leitung und Behälter
    b.append(path([(90, 320), (90, 190), (560, 150), (560, yh + 20)], BLUE, 3))
    b.append(rect(540, yh - 40, 680, yh + 30, f' fill="#2a2a2e" stroke="{WHITE}" stroke-width="2.5" stroke-opacity=".8"'))
    b.append(rect(542, yh, 678, yh + 28, f' fill="{BLUE}" fill-opacity=".35"'))
    b.append(line(542, yh, 678, yh, '', f' stroke="{BLUE}" stroke-width="2.5"'))
    b.append(text(610, yh - 58, f'Hochbehälter: {de(z_hb, 0)} m ü. NHN', 'sm', 'middle'))
    b.append(text(330, 194, f'Luftlinie {de(dist, 0)} m', 'sm', 'middle', -4.9))
    # Maße
    yv = yh - 46
    b.append(line(120, yb, 840, yb, 'lead'))
    b.append(line(680, yh, 740, yh, 'lead'))
    b.append(line(690, yv, 840, yv, 'lead'))
    b.append(dim(722, yb, 722, yh))
    b.append(text(712, (yb + yh) / 2 + 30, f'h_{{geo}} = {de(hgeo)} m', 'sm', 'end'))
    b.append(dim(722, yh, 722, yv))
    b.append(text(734, (yv + yh) / 2 + 6, f'h_v = {de(hv)} m', 'sm or'))
    b.append(dim(830, yb, 830, yv))
    b.append(text(840, (yb + yv) / 2 + 6, 'h_{man}', 'lb or'))
    b.append(text(30, 420, f'h_{{man}} = {de(hgeo)} m + {de(verlust, 1)} m/km · {de(dist / 1000, 2)} km = {de(hgeo + hv)} m', 'lb or'))
    b.append(text(30, 446, 'Verlusthöhe h_v aus Rohrreibung, auf die geodätische Höhe aufgeschlagen', 'tk'))
    svg(name, 900, 462, b, 'Manometrische Förderhöhe')


foerderhoehe('W15-VE-09-loesung.svg', 350, 450, 960, 8.9)
foerderhoehe('S24-VE-13-loesung.svg', 342, 459, 1760, 8.9)


# =====================================================================
# S17-VE-04 / W18-VE-02: Gräben ohne Verbau (DIN 4124)
# =====================================================================
b = [text(30, 36, 'Gräben ohne vollen Verbau (DIN 4124, standfester Boden)', 't')]
sc = 120.0
g = 90
for x0, depth, slope, title_ in ((70, 1.25, False, 'senkrechte Wände'), (430, 1.75, True, 'teilweise gesichert')):
    w = 110
    yb_ = g + depth * sc
    y125 = yb_ - 1.25 * sc
    if slope:
        k = (y125 - g)
        left = [(x0 - 120, g), (x0 - k, g), (x0, y125), (x0, yb_)]
        right = [(x0 + w, yb_), (x0 + w, y125), (x0 + w + k, g), (x0 + w + 120, g)]
    else:
        left = [(x0 - 120, g), (x0, g), (x0, yb_)]
        right = [(x0 + w, yb_), (x0 + w, g), (x0 + w + 120, g)]
    soil_poly = left + right + [(x0 + w + 120, yb_ + 30), (x0 - 120, yb_ + 30)]
    b.append(fillpath(soil_poly, 'url(#soil)'))
    b.append(path(left + right, WHITE, 3))
    b.append(dim(x0 + w / 2, g, x0 + w / 2, yb_))
    b.append(text(x0 + w / 2 + 10, (g + yb_) / 2 + 30 if slope else (g + yb_) / 2 + 8, f'≤ {de(depth)} m', 'lb or'))
    b.append(text(x0 + w / 2, g - 18, title_, 'sm', 'middle'))
    if slope:
        b.append(line(x0 - 40, y125, x0, y125, 'lead'))
        b.append(text(x0 - 46, y125 + 6, '1,25 m', 'tk', 'end'))
        b.append(text(x0 + w + k / 2 - 14, g + k / 2 - 4, '≤ 45°', 'sm', 'end'))
b.append(text(30, g + 1.75 * sc + 64, 'Bis 1,25 m senkrecht ohne Verbau · bis 1,75 m mit Abböschung bzw. Teilverbau oberhalb 1,25 m', 'tk'))
b.append(text(30, g + 1.75 * sc + 88, 'Tiefer: voll verbauen oder abböschen', 'tk'))
svg('W18-VE-02-loesung.svg', 760, g + 1.75 * sc + 104, b, 'Gräben ohne vollen Verbau nach DIN 4124')
copy('W18-VE-02-loesung.svg', 'S17-VE-04-loesung.svg')


# =====================================================================
# S24-VE-03: Kreisprofil und Eiprofil bei kleinem Abfluss
# =====================================================================
def seg_area(r, h):
    return r * r * math.acos((r - h) / r) - (r - h) * math.sqrt(max(0, 2 * r * h - h * h))


def depth_for(r, area):
    lo, hi = 0.0, r
    for _ in range(60):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if seg_area(r, mid) < area else (lo, mid)
    return (lo + hi) / 2


b = [text(30, 36, 'Gleicher kleiner Abfluss im Kreis- und im Eiprofil', 't')]
yinv = 272
# Kreis
Rc = 92
ccx = 170
b.append(circle(ccx, yinv - Rc, Rc, f' fill="none" stroke="{WHITE}" stroke-width="3.5"'))
hc = 20.0
area = seg_area(Rc, hc)
half = math.sqrt(2 * Rc * hc - hc * hc)
wc = [(ccx - half, yinv - hc)] + [(ccx + Rc * math.sin(a), yinv - Rc + Rc * math.cos(a)) for a in [math.acos((Rc - hc) / Rc) * (1 - 2 * i / 30) for i in range(31)]] + [(ccx + half, yinv - hc)]
b.append(fillpath(wc, BLUE, 'none', 0, ' fill-opacity=".55"'))
b.append(text(ccx, yinv + 40, 'Kreisprofil', 'lb', 'middle'))
b.append(dim(ccx + Rc + 26, yinv, ccx + Rc + 26, yinv - hc))
b.append(line(ccx + half, yinv - hc, ccx + Rc + 32, yinv - hc, 'lead'))
b.append(text(ccx + Rc + 36, yinv - hc / 2 + 6, 't', 'lb it'))
# Ei (Breite 2r, Höhe 3r)
r = 66.0
ex = 520
def egg_pt(t):
    return t


egg = []
egg += [(ex + x_, yinv - y_) for x_, y_ in [(0.5 * r * math.sin(a), 0.5 * r - 0.5 * r * math.cos(a)) for a in [math.radians(i * 53.13 / 20) for i in range(21)]]]
cxs, cys = -2 * r, 2 * r
a0 = math.degrees(math.atan2(0.2 * r - cys, 0.4 * r - cxs))
egg += [(ex + cxs + 3 * r * math.cos(math.radians(a)), yinv - (cys + 3 * r * math.sin(math.radians(a)))) for a in [a0 + (0 - a0) * i / 30 for i in range(31)]]
egg += [(ex + r * math.cos(math.radians(a)), yinv - (2 * r + r * math.sin(math.radians(a)))) for a in [i * 180 / 40 for i in range(41)]]
egg += [(ex - cxs - 3 * r * math.cos(math.radians(a)), yinv - (cys + 3 * r * math.sin(math.radians(a)))) for a in [0 + (a0 - 0) * i / 30 for i in range(31)]]
egg += [(ex - 0.5 * r * math.sin(a), yinv - (0.5 * r - 0.5 * r * math.cos(a))) for a in [math.radians(53.13 - i * 53.13 / 20) for i in range(21)]]
b.append(fillpath(egg, 'none', WHITE, 3.5))
he = depth_for(0.5 * r, area)
rb = 0.5 * r
halfe = math.sqrt(2 * rb * he - he * he)
we = [(ex - halfe, yinv - he)] + [(ex + rb * math.sin(a), yinv - rb + rb * math.cos(a)) for a in [math.acos((rb - he) / rb) * (1 - 2 * i / 30) for i in range(31)]] + [(ex + halfe, yinv - he)]
b.append(fillpath(we, BLUE, 'none', 0, ' fill-opacity=".55"'))
b.append(text(ex, yinv + 40, 'Eiprofil', 'lb', 'middle'))
b.append(dim(ex + r + 26, yinv, ex + r + 26, yinv - he))
b.append(line(ex + halfe, yinv - he, ex + r + 32, yinv - he, 'lead'))
b.append(text(ex + r + 36, yinv - he / 2 + 6, 't', 'lb it or'))
b.append(text(30, yinv + 80, 'Schmale Sohle des Eiprofils: größere Wassertiefe und Fließgeschwindigkeit', 'sm'))
b.append(text(30, yinv + 104, '→ bessere Selbstreinigung bei Trockenwetter', 'sm or'))
svg('S24-VE-03-loesung.svg', 720, yinv + 122, b, 'Kreisprofil und Eiprofil bei kleinem Abfluss')


# =====================================================================
# S17-LSB-08 (Frage): Freitreppe aus Legstufen auf Unterlegsteinen
# =====================================================================
b = [text(30, 36, 'Legstufen: Porphyrplatten 42/5 cm auf Unterlegsteinen 5/10 cm', 't')]
cm = 4.6
X0, Y0 = 70, 272
plates = []
for k in range(3):
    fx = X0 + k * 35 * cm
    fy = Y0 - k * 16 * cm          # Oberkante Vorderkante der Platte
    ry = fy - 1 * cm               # 1 cm Gefälle nach vorn
    top = [(fx, fy), (fx + 42 * cm, ry)]
    bot = [(fx + 42 * cm, ry + 5 * cm), (fx, fy + 5 * cm)]
    b.append(fillpath(top + bot, '#636366', '#d1d1d6', 1.5))
    plates.append((fx, fy, ry))
    if k < 2:
        ux = fx + 38 * cm           # Vorderseite des nächsten Unterlegsteins
        uy = fy - 1 * cm * 38 / 42
        b.append(rect(ux, uy - 10 * cm, ux + 5 * cm, uy, f' fill="{SAND}" fill-opacity=".55" stroke="{SAND}" stroke-width="1.5"'))
# Bettung / Gelände
b.append(fillpath([(X0 - 30, Y0 + 5 * cm), (X0 + 42 * cm + 40, Y0 + 5 * cm - 1.5 * cm), (X0 + 42 * cm + 40, Y0 + 60), (X0 - 30, Y0 + 60)], 'url(#soil)'))
fx, fy, ry = plates[0]
ux = fx + 38 * cm
yd = fy + 5 * cm + 30
b.append(line(fx, fy + 5 * cm + 4, fx, yd + 6, 'lead'))
b.append(line(ux, fy - 20, ux, yd + 6, 'lead'))
b.append(dim(fx, yd, ux, yd))
b.append(text((fx + ux) / 2, yd + 26, '38 cm', 'lb or', 'middle'))
f2x, f2y, _ = plates[1]
b.append(line(f2x, f2y - 6, f2x, f2y - 46, 'lead'))
b.append(line(ux, f2y - 6, ux, f2y - 46, 'lead'))
b.append(dim(f2x, f2y - 38, ux, f2y - 38))
b.append(text((f2x + ux) / 2, f2y - 48, '3 cm', 'sm', 'middle'))
b.append(text(ux + 5 * cm + 10, fy - 5 * cm - 8, 'Unterlegstein 5/10', 'sm br'))
b.append(text(fx + 8, fy - 10, 'Platte 42/5', 'tk'))
f3x, f3y, f3r = plates[2]
b.append(text(f3x + 21 * cm, (f3y + f3r) / 2 - 14, '1 cm Gefälle nach vorn', 'tk', 'middle'))
b.append(line(plates[2][0] + 42 * cm + 20, plates[2][2], plates[2][0] + 42 * cm + 20, Y0 + 5 * cm, 'dash'))
b.append(text(plates[2][0] + 42 * cm + 28, (plates[2][2] + Y0) / 2 + 20, 'Treppenbauhöhe 80 cm', 'sm', 'start'))
svg('S17-LSB-08.svg', 900, 362, b, 'Freitreppe aus Legstufen')


# =====================================================================
# W14-LSB-12: Podestlänge l = n · 65 + a
# =====================================================================
b = [text(30, 36, 'Podest in einer Außentreppe', 't')]
s_, a_ = 16 * 2.6, 35 * 2.6
x, y = 40, 330
pts = [(x, y)]
for _ in range(3):
    y -= s_
    pts.append((x, y))
    x += a_
    pts.append((x, y))
xp0 = x
y -= s_
pts.append((x, y))
pod = 100 * 2.6
x += pod
pts.append((x, y))
xp1 = x
for _ in range(2):
    y -= s_
    pts.append((x, y))
    x += a_
    pts.append((x, y))
pts += [(x, 345), (40, 345)]
b.append(fillpath(pts, '#48484a', WHITE, 2.5))
yp = pts[8][1]
b.append(path([(xp0 + 0, yp), (xp1, yp)], ORANGE, 5))
b.append(dim(xp0, yp - 40, xp1, yp - 40))
b.append(line(xp0, yp - 46, xp0, yp - 4, 'lead'))
b.append(line(xp1, yp - 46, xp1, yp - 4, 'lead'))
b.append(text((xp0 + xp1) / 2, yp - 50, 'l = n · 65 + a', 'lb or', 'middle'))
# Schritte auf dem Podest
b.append(dim(xp0 - a_, yp - 92, xp0, yp - 92 + 0))
b.append(text(xp0 - a_ / 2, yp - 100 + 0, 'a', 'lb it', 'middle'))
b.append(dim(xp0, yp - 92, xp0 + 65 * 2.6, yp - 92))
b.append(text(xp0 + 65 * 1.3, yp - 100, '1 Schritt ≈ 65 cm', 'sm', 'middle'))
b.append(text(30, 380, 'Beispiel: n = 1 Schritt, a = 35 cm → l = 65 + 35 = 100 cm', 'sm'))
b.append(text(30, 404, 'So bleibt der Schrittrhythmus erhalten (Schrittmaß 2s + a ≈ 63–65 cm)', 'tk'))
svg('W14-LSB-12-loesung.svg', 760, 420, b, 'Podestlänge einer Außentreppe')


# =====================================================================
# S14-VE-07: Auftrieb eines Schachtbauwerks im Grundwasser
# =====================================================================
b = [text(30, 36, 'Sicherheit gegen Aufschwimmen', 't')]
sc = 70.0
gw = 150
x0, x1 = 230, 230 + 4.0 * sc
top = gw - 0.9 * sc
bot = gw + 2.5 * sc
b.append(rect(40, gw, 720, bot + 40, f' fill="{BLUE}" fill-opacity=".1"'))
b.append(line(40, gw, 720, gw, '', f' stroke="{BLUE}" stroke-width="2.5"'))
b.append(gw_symbol(70, gw))
b.append(text(92, gw - 8, 'Grundwasser', 'sm bl'))
b.append(rect(x0, top, x1, bot, f' fill="#48484a" stroke="{WHITE}" stroke-width="2.5" stroke-opacity=".8"'))
b.append(rect(x0 + 18, top + 18, x1 - 18, bot - 18, ' fill="#2a2a2e"'))
for xx in (x0 + 50, x0 + 140, x0 + 230):
    b.append(arrow(xx, bot + 50, xx, bot + 6, BLUE, 3))
b.append(text(x1 + 20, bot + 34, 'Auftrieb A', 'lb bl'))
b.append(arrow((x0 + x1) / 2, top - 40, (x0 + x1) / 2, top + 30, ORANGE, 3.5))
b.append(text((x0 + x1) / 2 + 12, top - 26, 'Eigenlast F_G', 'lb or'))
b.append(dim(x0 - 26, gw, x0 - 26, bot))
b.append(text(x0 - 36, (gw + bot) / 2 + 6, '2,5 m', 'lb', 'end'))
b.append(dim(x0, bot + 70, x1, bot + 70))
b.append(text((x0 + x1) / 2, bot + 94, 'l = 4,0 m (b = 3,0 m)', 'sm', 'middle'))
b.append(text(30, bot + 132, 'A = 4,0 · 3,0 · 2,5 m³ · 10 kN/m³ = 300 kN', 'sm bl'))
b.append(text(30, bot + 158, 'F_G = 1,2 · 300 kN = 360 kN (20 % Sicherheit)', 'lb or'))
svg('S14-VE-07-loesung.svg', 740, bot + 176, b, 'Auftrieb und Eigenlast eines Schachtbauwerks')
