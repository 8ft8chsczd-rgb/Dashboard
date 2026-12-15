# Skizzen für die Klausurfragen Geotechnik (inhalte/geotechnik/klausur.md)
# Aufruf: python3 tools/skizzen/geotechnik_klausur.py  → data/bilder/geotechnik/klausur-<nr>-loesung.svg
# Der Import hängt klausur-<nr>-loesung.svg an die Lösung, klausur-<nr>.svg an die Frage.
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from svgkit import *  # noqa: E402,F403

init('geotechnik')


def arc(cx, cy, r, a0, a1, color=WHITE, width=2, extra=''):
    """Kreisbogen, Winkel in Grad mathematisch positiv (y nach oben)"""
    pts = [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / 40)),
            cy - r * math.sin(math.radians(a0 + (a1 - a0) * i / 40))) for i in range(41)]
    op = ' stroke-opacity=".7"' if color == WHITE else ''
    return path(pts, color, width, op + extra)


def at(cx, cy, r, a):
    return cx + r * math.cos(math.radians(a)), cy - r * math.sin(math.radians(a))


def axes(x0, y0, x1, ytop, sig='σ', tau='τ', xl=None):
    return [arrow(xl if xl is not None else x0, y0, x1, y0, WHITE, 2), arrow(x0, y0 + 10, x0, ytop, WHITE, 2),
            text(x1, y0 + 30, sig, 'lb it', 'end'), text(x0 - 12, ytop + 10, tau, 'lb it', 'end')]


def mohr_half(cx, cy, r, color, width=3, extra=''):
    return f'<path d="M{cx - r:.1f},{cy:.1f} A{r:.1f},{r:.1f} 0 0 1 {cx + r:.1f},{cy:.1f}" fill="none" stroke="{color}" stroke-width="{width}"{extra}/>'


def de(v, nd=2):
    return f'{v:.{nd}f}'.replace('.', ',')


def bohrung(x, y, r=9):
    """Aufschluss im Grundriss: Kreis mit Kreuz (Kleinbohrung)"""
    return (circle(x, y, r, f' fill="#2a2a2e" stroke="{ORANGE}" stroke-width="3"')
            + path([(x - r * .7, y - r * .7), (x + r * .7, y + r * .7)], ORANGE, 2.2)
            + path([(x - r * .7, y + r * .7), (x + r * .7, y - r * .7)], ORANGE, 2.2))


def sonde(x, y, s=10):
    """Rammsondierung im Grundriss: Dreieck"""
    return poly([(x, y - s), (x + s * .9, y + s * .6), (x - s * .9, y + s * .6)], f' fill="#2a2a2e" stroke="{BLUE}" stroke-width="2.6"')


# =====================================================================
# Frage 5: Tiefe und Anzahl der Kleinbohrungen (EFH 8 x 12 m, Gründung 3 m)
# =====================================================================
b = []
# Schnitt
GOK, PX = 110, 30.0                       # 1 m = 30 px
X0, X1 = 40, 480
sohle = GOK + 3 * PX
ende = sohle + 6 * PX
b.append(text(X0, 40, 'Schnitt', 't'))
b.append(rect(X0, GOK, X1, ende + 40, ' fill="url(#soil)"'))
b.append(line(X0, GOK, X1, GOK, 'axis'))
b.append(text(X1, GOK - 10, 'GOK', 'sm', 'end'))
# Gebäude mit Keller
HX0, HX1 = 100, 270
b.append(rect(HX0, GOK - 52, HX1, sohle, f' fill="#2a2a2e" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2.5"'))
b.append(rect(HX0 - 10, sohle - 14, HX1 + 10, sohle, f' fill="#636366" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
b.append(text((HX0 + HX1) / 2, GOK + 50, 'Keller', 'sm', 'middle'))
# Kleinbohrungen an den Gebäudekanten
for x in (HX0 - 26, HX1 + 26):
    b.append(line(x, GOK, x, ende, '', f' stroke="{ORANGE}" stroke-width="5" stroke-linecap="round"'))
b.append(line(X0, sohle, X1, sohle, 'dash'))
b.append(line(X0, ende, X1, ende, 'dash'))
DX = 340
b.append(dim(DX, GOK, DX, sohle))
b.append(text(DX + 10, (GOK + sohle) / 2 + 7, '3 m', 'lb'))
b.append(dim(DX, sohle, DX, ende))
b.append(text(DX + 10, (sohle + ende) / 2 - 4, 'z_a ≥ 6 m', 'lb or'))
b.append(text(DX + 10, (sohle + ende) / 2 + 20, '(ab Sohle)', 'sm'))
b.append(text(X1, sohle - 8, 'Gründungssohle', 'sm', 'end'))
b.append(text(X1, ende + 26, 'Endtiefe ≈ 9 m unter GOK', 'sm or', 'end'))
b.append(text(HX1 + 26, GOK - 10, 'KB', 'sm or', 'middle'))
b.append(text(HX0 - 26, GOK - 10, 'KB', 'sm or', 'middle'))
# Grundriss
GX, GY, GS = 560, 120, 18.0                # 1 m = 18 px
gw, gh = 12 * GS, 8 * GS
b.append(text(GX, 40, 'Grundriss', 't'))
b.append(rect(GX, GY, GX + gw, GY + gh, f' fill="{WHITE}" fill-opacity=".06" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2.5"'))
b.append(text(GX + gw / 2, GY + gh / 2 + 7, 'EFH', 'lb', 'middle'))
for x, y in ((GX, GY), (GX + gw, GY), (GX, GY + gh), (GX + gw, GY + gh)):
    b.append(bohrung(x, y))
    b.append(sonde(x + (22 if x == GX else -22), y + (24 if y == GY else -24)))
b.append(dim(GX, GY + gh + 30, GX + gw, GY + gh + 30))
b.append(text(GX + gw / 2, GY + gh + 56, '12 m', 'lb', 'middle'))
b.append(dim(GX + gw + 30, GY, GX + gw + 30, GY + gh))
b.append(text(GX + gw + 40, GY + gh / 2 + 7, '8 m', 'lb'))
# Legende
LY = 352
b.append(bohrung(GX + 8, LY))
b.append(text(GX + 28, LY + 6, '4 Kleinbohrungen (Ecken)', 'sm'))
b.append(sonde(GX + 8, LY + 32))
b.append(text(GX + 28, LY + 38, 'Rammsondierungen daneben', 'sm'))
b.append(text(GX - 4, LY + 72, '+ Grundwasserstand, Laborversuche', 'sm'))
svg('klausur-5-loesung.svg', 900, 440, b, 'Kleinbohrungen bis etwa 9 m unter GOK, vier an den Gebäudeecken, Rammsondierungen daneben')

# =====================================================================
# Frage 10: Schürfe am Hang (Gebäude 12 x 18 m, 15 % Neigung)
# =====================================================================
b = []
S = 17.0                                   # 1 m = 17 px
BX, BY = 200, 95
bw, bh = 18 * S, 12 * S
# Höhenlinien (Hang fällt nach unten im Bild)
for i, y in enumerate(range(60, 420, 52)):
    b.append(path([(40, y + 6), (240, y - 4), (460, y + 4), (590, y - 2)], SAND, 1.6, ' stroke-opacity=".35"'))
b.append(rect(BX, BY, BX + bw, BY + bh, f' fill="#2a2a2e" fill-opacity=".85" stroke="{WHITE}" stroke-opacity=".85" stroke-width="2.5"'))
b.append(text(BX + bw / 2, BY + bh / 2 - 6, 'Gebäude', 'lb', 'middle'))
b.append(text(BX + bw / 2, BY + bh / 2 + 20, '12 × 18 m', 'sm', 'middle'))
for x, y in ((BX, BY), (BX + bw, BY), (BX, BY + bh), (BX + bw, BY + bh)):
    b.append(rect(x - 14, y - 9, x + 14, y + 9, f' fill="{ORANGE}" fill-opacity=".35" stroke="{ORANGE}" stroke-width="2.6"'))
for x, y in ((BX + bw / 2, BY - 2), (BX + bw / 2, BY + bh + 2)):
    b.append(sonde(x, y))
b.append(text(BX + bw / 2, BY - 22, 'bergseitig', 'sm', 'middle'))
b.append(text(BX + bw / 2, BY + bh + 34, 'talseitig', 'sm', 'middle'))
# Hangneigung
b.append(arrow(70, 120, 70, 330, SAND, 3.5))
b.append(text(86, 220, '15 %', 'lb br'))
b.append(text(86, 244, 'Gefälle', 'sm'))
b.append(text(40, 40, 'bergauf', 'sm'))
b.append(text(40, 400, 'talab', 'sm'))
# Legende
LX = 640
b.append(rect(LX - 14, 110, LX + 14, 128, f' fill="{ORANGE}" fill-opacity=".35" stroke="{ORANGE}" stroke-width="2.6"'))
b.append(text(LX + 26, 126, 'Schurf (4, an den Ecken)', 'sm'))
b.append(sonde(LX, 160))
b.append(text(LX + 26, 166, 'Rammsondierung', 'sm'))
b.append(text(LX - 14, 220, 'ergänzend: Geophysik', 'sm'))
b.append(text(LX - 14, 244, '(Refraktionsseismik),', 'sm'))
b.append(text(LX - 14, 268, 'ggf. Kernbohrung', 'sm'))
b.append(text(LX - 14, 320, 'Felsoberfläche liegt am', 'sm'))
b.append(text(LX - 14, 344, 'Hang unterschiedlich tief', 'sm'))
svg('klausur-10-loesung.svg', 900, 420, b, 'Grundriss am Hang: Schürfe an den vier Gebäudeecken, berg- und talseitig, Pfeil für 15 Prozent Gefälle')

# =====================================================================
# Frage 34 (und 33): Grenztiefe t_s, σ_z = 0,2 · σ_ü
# =====================================================================
b = []
GAM, D, R0, SIG0 = 19.0, 1.0, 1.13, 200.0    # Wichte, Einbindetiefe, Ersatzradius (2 x 2 m), σ_z,0
OX, OY = 140, 90                           # σ = 0 in Höhe der GOK
PZ, PS = 46.0, 2.3                         # 1 m = 46 px, 1 kN/m² = 2.3 px
zs = lambda z: OY + z * PZ                # z ab GOK  # noqa: E731
sx = lambda s: OX + s * PS                # noqa: E731
ZMAX = 7.4
b.append(arrow(OX, OY, sx(255), OY, WHITE, 2))
b.append(text(sx(255), OY - 12, 'σ', 'lb it', 'end'))
b.append(arrow(OX, OY - 10, OX, zs(ZMAX) + 10, WHITE, 2))
b.append(text(OX - 12, zs(ZMAX) + 6, 'z', 'lb it', 'end'))
b.append(text(OX - 12, OY + 6, 'GOK', 'sm', 'end'))
# Fundament
b.append(rect(OX - 2, OY, OX + 70, zs(D), f' fill="#636366" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
b.append(line(OX, zs(D), sx(250), zs(D), 'dash'))
b.append(text(OX - 12, zs(D) + 6, 'Sohle', 'sm', 'end'))
# σ_ü und 0,2 σ_ü ab GOK
b.append(path([(sx(0), zs(0)), (sx(GAM * ZMAX), zs(ZMAX))], SAND, 3))
b.append(text(sx(GAM * 7.0) + 14, zs(7.0), 'σ_{ü} = γ · z', 'lb br'))
b.append(path([(sx(0), zs(0)), (sx(0.2 * GAM * ZMAX), zs(ZMAX))], SAND, 2.6, ' stroke-dasharray="9 6"'))
b.append(text(sx(0.2 * GAM * ZMAX) + 10, zs(ZMAX) + 2, '0,2 · σ_{ü}', 'lb br'))
# σ_z unter Fundamentmitte (Kreislast, Ersatzradius)
sz = lambda t: SIG0 * (1 - 1 / (1 + (R0 / t) ** 2) ** 1.5) if t > 0 else SIG0  # noqa: E731
pts = [(sx(sz(t)), zs(D + t)) for t in [i * 0.05 for i in range(int((ZMAX - D) / 0.05) + 1)]]
b.append(path(pts, ORANGE, 3.5))
b.append(text(sx(SIG0) - 6, zs(D) + 30, 'σ_{z,0}', 'lb or', 'end'))
b.append(text(sx(95), zs(D + 1.6), 'σ_z (aus Bauwerkslast)', 'lb or'))
# Schnittpunkt
t = 1.0
while sz(t) > 0.2 * GAM * (D + t):
    t += 0.01
P = (sx(sz(t)), zs(D + t))
b.append(line(OX - 60, P[1], sx(250), P[1], 'read'))
b.append(circle(P[0], P[1], 6, f' fill="{WHITE}"'))
b.append(dim(OX - 60, zs(D), OX - 60, P[1]))
b.append(text(OX - 70, (zs(D) + P[1]) / 2, 't_s', 'lb it', 'end'))
b.append(text(OX - 70, (zs(D) + P[1]) / 2 + 22, 'ab Sohle', 'sm', 'end'))
b.append(text(sx(250), P[1] - 12, 'Grenztiefe: σ_z = 0,2 · σ_{ü}', 'lb', 'end'))
b.append(text(sx(250), P[1] + 30, 'darunter keine Setzungen mehr berücksichtigt', 'sm', 'end'))
b.append(text(660, 196, 'σ_{ü} ab GOK', 'sm'))
b.append(text(660, 220, 't_s ab Gründungssohle', 'sm'))
b.append(text(660, 244, 'Startwert ≈ 2 b … 3 b', 'sm'))
svg('klausur-34-loesung.svg', 900, 460, b, 'Grenztiefe: Schnittpunkt der Zusatzspannung sigma z mit 20 Prozent der Überlagerungsspannung')
copy('klausur-34-loesung.svg', 'klausur-33-loesung.svg')

# =====================================================================
# Frage 35: kennzeichnender Punkt, vier Teilflächen (Steinbrenner)
# =====================================================================
b = []
RX, RY, RW, RH = 130, 70, 470, 300
CX, CY = RX + RW / 2, RY + RH / 2
KX, KY = CX + 0.37 * RW, CY - 0.37 * RH
R2 = RX + RW
cols = [(BLUE, '.16'), (GREEN, '.18'), (PURPLE, '.2'), (ORANGE, '.28')]
parts = [(RX, KY, KX, RY + RH), (KX, KY, R2, RY + RH), (RX, RY, KX, KY), (KX, RY, R2, KY)]
for r, (c, op) in zip(parts, cols):
    b.append(rect(*r, f' fill="{c}" fill-opacity="{op}" stroke="{c}" stroke-width="2"'))
b.append(rect(RX, RY, R2, RY + RH, f' fill="none" stroke="{WHITE}" stroke-opacity=".85" stroke-width="2.5"'))
b.append(text((RX + KX) / 2, RY + RH - 40, '0,87a × 0,87b', 'lb bl', 'middle'))
# Mitte und kennzeichnender Punkt
b.append(path([(CX - 9, CY), (CX + 9, CY)], WHITE, 2))
b.append(path([(CX, CY - 9), (CX, CY + 9)], WHITE, 2))
b.append(text(CX - 12, CY - 12, 'Mitte', 'sm', 'end'))
b.append(line(CX, CY, KX, CY, 'dash'))
b.append(line(KX, CY, KX, KY, 'dash'))
b.append(circle(KX, KY, 7, f' fill="{RED}"'))
b.append(text(KX - 12, KY + 26, 'K', 'lb', 'end'))
# Maße
b.append(dim(RX, RY - 24, R2, RY - 24))
b.append(text(CX, RY - 34, 'a', 'lb it', 'middle'))
b.append(dim(RX - 24, RY, RX - 24, RY + RH))
b.append(text(RX - 34, CY + 7, 'b', 'lb it', 'end'))
b.append(dim(CX, RY + RH + 26, KX, RY + RH + 26))
b.append(text((CX + KX) / 2, RY + RH + 52, '0,37 a', 'lb', 'middle'))
b.append(dim(R2 + 24, CY, R2 + 24, KY))
b.append(text(R2 + 34, (CY + KY) / 2 + 7, '0,37 b', 'lb'))
# kleine Teilflächen: Beschriftung außen
b.append(path([((KX + R2) / 2, (RY + KY) / 2), (R2 + 36, RY - 30)], WHITE, 1.5, ' stroke-opacity=".45"'))
b.append(text(R2 + 42, RY - 24, '0,13a × 0,13b', 'sm or'))
b.append(path([((RX + KX) / 2, (RY + KY) / 2), ((RX + KX) / 2 - 40, RY - 56)], WHITE, 1.5, ' stroke-opacity=".45"'))
b.append(text((RX + KX) / 2 - 46, RY - 50, '0,87a × 0,13b', 'sm pu', 'end'))
b.append(path([((KX + R2) / 2, (KY + RY + RH) / 2 + 40), (R2 + 36, RY + RH - 16)], WHITE, 1.5, ' stroke-opacity=".45"'))
b.append(text(R2 + 42, RY + RH - 10, '0,13a × 0,87b', 'sm gr'))
b.append(text(R2 + 42, 222, 'alle vier Teilflächen', 'sm'))
b.append(text(R2 + 42, 246, 'haben eine Ecke in K', 'sm'))
b.append(text(R2 + 42, 284, 'σ_z(K) = Summe der', 'sm'))
b.append(text(R2 + 42, 308, '4 Eckwerte (Steinbrenner)', 'sm'))
svg('klausur-35-loesung.svg', 900, 440, b, 'Kennzeichnender Punkt bei 0,37 a und 0,37 b, Rechteck in vier Teilflächen mit Ecke im kennzeichnenden Punkt zerlegt')

# =====================================================================
# Frage 36: σ-s'-Diagramm aus dem Kompressionsversuch
# =====================================================================
b = []
A = math.pi * 5.97 ** 2 / 4 / 1e4          # m²
H0, S0 = 21.0, 1.7                          # mm
erst = [(0, 1.7), (.14, 2.1), (.28, 2.4), (.56, 2.7), (.98, 2.9), (1.40, 3.05)]
ent = [(1.40, 3.05), (.98, 2.95), (.56, 2.85), (.28, 2.65), (.14, 2.4), (0, 2.1)]
wieder = [(0, 2.1), (.14, 2.4), (.28, 2.7), (.56, 2.95), (.98, 3.05), (1.40, 3.15), (2.10, 3.3)]
OX, OY = 110, 70
PS, PE = 0.8, 4600.0                        # 1 kN/m² = 0.8 px, s' = 1 → 4600 px (1 % = 46 px)
P = lambda p, s: (OX + p / A * PS, OY + (s - S0) / H0 * PE)  # noqa: E731
# Achsen: σ nach rechts, s' nach unten
for k in range(1, 9):
    y = OY + k * 0.01 * PE
    if y > 470:
        break
    b.append(line(OX, y, OX + 640, y, 'grid'))
    b.append(text(OX - 10, y + 5, f'{k} %', 'tk', 'end'))
for sg in range(100, 801, 100):
    x = OX + sg * PS
    b.append(line(x, OY, x, OY + 0.08 * PE, 'grid'))
    b.append(text(x, OY - 10, str(sg), 'tk', 'middle'))
b.append(arrow(OX, OY, OX + 680, OY, WHITE, 2))
b.append(text(OX + 680, OY - 30, 'σ [kN/m²]', 'ax', 'end'))
b.append(arrow(OX, OY, OX, OY + 0.08 * PE + 26, WHITE, 2))
b.append(text(OX - 14, OY + 0.08 * PE + 26, "s'", 'lb it', 'end'))
for pts, col in ((erst, WHITE), (ent, ORANGE), (wieder, GREEN)):
    q = [P(*x) for x in pts]
    b.append(path(q, col, 3, ' stroke-opacity=".85"' if col == WHITE else ''))
    for x, y in q:
        b.append(circle(x, y, 4, f' fill="{col}"'))
# Richtungspfeile
def mid_arrow(p1, p2, col):
    (x1, y1), (x2, y2) = P(*p1), P(*p2)
    mx, my = (x1 + x2) / 2, (y1 + y2) / 2
    ux, uy = x2 - x1, y2 - y1
    ln = math.hypot(ux, uy)
    ux, uy = ux / ln, uy / ln
    return arrow(mx - ux * 12, my - uy * 12, mx + ux * 12, my + uy * 12, col, 3)
b.append(mid_arrow(erst[3], erst[4], WHITE))
b.append(mid_arrow(ent[2], ent[3], ORANGE))
b.append(mid_arrow(wieder[4], wieder[5], GREEN))
# Bereich 100 … 350 kN/m²
for sg in (100, 350):
    x = OX + sg * PS
    b.append(line(x, OY, x, OY + 0.08 * PE, 'read'))
b.append(text(OX + 225 * PS, OY + 0.08 * PE + 22, '100 ≤ σ ≤ 350', 'sm or', 'middle'))
# Legende und Ergebnisse
LX, LY = 540, 120
b.append(path([(LX, LY), (LX + 34, LY)], WHITE, 3))
b.append(text(LX + 44, LY + 6, 'Erstbelastung', 'sm'))
b.append(path([(LX, LY + 28), (LX + 34, LY + 28)], ORANGE, 3))
b.append(text(LX + 44, LY + 34, 'Entlastung', 'sm or'))
b.append(path([(LX, LY + 56), (LX + 34, LY + 56)], GREEN, 3))
b.append(text(LX + 44, LY + 62, 'Wiederbelastung', 'sm gr'))
b.append(text(LX - 4, LY + 104, 'E_{s,Ent} ≈ 17,5 MN/m²', 'lb or'))
b.append(text(LX - 4, LY + 132, 'E_{s,Wieder} = 15,0 MN/m²', 'lb gr'))
b.append(text(OX + 20, OY + 0.08 * PE + 58, "s' = (s − 1,7 mm) / 21 mm", 'sm'))
svg('klausur-36-loesung.svg', 900, 520, b, 'Druck-Setzungslinie mit Erstbelastung, Entlastung und Wiederbelastung')

# =====================================================================
# Frage 39 und 40: wie auf Karte 7.14 bzw. 7.16
# =====================================================================
copy('7.14.svg', 'klausur-39-loesung.svg')
copy('7.16.svg', 'klausur-40-loesung.svg')


# =====================================================================
# Frage 41 und 42: ein Mohrscher Kreis, Bruchgerade aus Bruchwinkel
# =====================================================================
def mohr_one(name, s3, s1, phi, c, scale, origin, sig_end, q_sig, title, probe_side, labels):
    b = []
    O = origin
    tp = math.tan(math.radians(phi))
    x_neg = O[0] - c / tp * scale
    b += axes(O[0], O[1], O[0] + (s1 + 30) * scale, 60, "σ'" if labels['dash'] else 'σ', 'τ', xl=x_neg - 24)
    b.append(path([(x_neg, O[1]), (O[0] + sig_end * scale, O[1] - (c + sig_end * tp) * scale)], RED, 3.5))
    m, r = (s1 + s3) / 2, (s1 - s3) / 2
    MX = O[0] + m * scale
    b.append(mohr_half(MX, O[1], r * scale, PURPLE, 3.5))
    T = (O[0] + (m - r * math.sin(math.radians(phi))) * scale, O[1] - r * math.cos(math.radians(phi)) * scale)
    b.append(path([(MX, O[1]), T], WHITE, 2, ' stroke-opacity=".8"'))
    b.append(arc(MX, O[1], 34, 0, 90 + phi))
    b.append(text(*at(MX, O[1], 54, 45 + phi / 2), '2α', 'lb it', 'middle'))
    for x, y in ((O[0] + s3 * scale, O[1]), (O[0] + s1 * scale, O[1]), T):
        b.append(circle(x, y, 5, f' fill="{WHITE}"'))
    b.append(text(O[0] + s3 * scale + (16 if s3 == 0 else 0), O[1] + 28, labels['s3'], 'sm', 'middle'))
    b.append(text(O[0] + s1 * scale, O[1] + 28, labels['s1'], 'sm', 'middle'))
    b.append(dim(O[0] - 14, O[1], O[0] - 14, O[1] - c * scale))
    b.append(text(O[0] - 22, O[1] - c * scale - 12, labels['c'], 'lb it', 'end'))
    # Reibungswinkel an einem Punkt Q der Bruchgeraden
    Q = (O[0] + q_sig * scale, O[1] - (c + q_sig * tp) * scale)
    b.append(line(Q[0], Q[1], Q[0] + 80, Q[1], 'dash'))
    b.append(arc(Q[0], Q[1], 52, 0, phi))
    b.append(text(*at(Q[0], Q[1], 64, phi / 2 - 4), labels['phi'], 'lb it'))
    # Probe mit Bruchfläche
    PXc, PYc, hw, hh = probe_side, 250, 46, 100
    alpha = 45 + phi / 2
    b.append(rect(PXc - hw, PYc - hh, PXc + hw, PYc + hh, f' fill="{SAND}" fill-opacity=".22" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
    ta = math.tan(math.radians(alpha))
    t = min(hw, hh / ta)                       # Bruchfläche durch die Probenmitte, auf die Probe begrenzt
    b.append(path([(PXc - t, PYc + t * ta), (PXc + t, PYc - t * ta)], RED, 3.5))
    b.append(line(PXc, PYc, PXc + hw - 4, PYc, 'dash'))
    b.append(arc(PXc, PYc, 26, 0, alpha))
    b.append(text(*at(PXc, PYc, 40, alpha / 2 - 6), 'α', 'lb it', 'middle'))
    b.append(arrow(PXc, PYc - hh - 52, PXc, PYc - hh - 6, ORANGE, 3))
    b.append(arrow(PXc, PYc + hh + 52, PXc, PYc + hh + 6, ORANGE, 3))
    b.append(text(PXc + 12, PYc - hh - 26, labels['s1p'], 'sm or'))
    if s3 > 0:
        for sgn in (-1, 1):
            b.append(arrow(PXc + sgn * (hw + 44), PYc, PXc + sgn * (hw + 6), PYc, BLUE, 3))
        b.append(text(PXc + hw + 8, PYc + 30, labels['s3p'], 'sm bl'))
    else:
        b.append(text(PXc, PYc + hh + 80, 'ohne Seitendruck', 'sm', 'middle'))
    for i, (s, cls) in enumerate(labels['res']):
        b.append(text(O[0] + 30, 40 + 26 * i, s, cls))
    svg(name, 900, 470, b, title)


mohr_one('klausur-41-loesung.svg', 0, 120, 50, 21.8, 3.0, (150, 400), 50, 40,
         'Einaxialer Druckversuch: Mohrscher Kreis durch den Ursprung, Bruchgerade mit phi 50 Grad und c 21,8',
         760, {'s3': 'σ_3 = 0', 's1': 'q_u = 120', 'c': 'c ≈ 21,8', 'phi': 'φ = 50°', 'dash': False,
               's1p': 'σ_1 = q_u', 's3p': '', 'res': [('α = 70° → φ = 2 · (70° − 45°) = 50°', 'lb'),
                                                     ('c = q_u / (2 · tan 70°) ≈ 21,8 kN/m²', 'lb')]})
mohr_one('klausur-42-loesung.svg', 20, 80, 20, 13.7, 4.6, (250, 400), 92, 60,
         'Triaxialversuch: Mohrscher Kreis von 20 bis 80, Tangente mit phi 20 Grad, c 13,7',
         770, {'s3': 'σ_3 = 20', 's1': 'σ_1 = 80', 'c': "c' ≈ 13,7", 'phi': "φ' = 20°", 'dash': True,
               's1p': 'σ_v = 80', 's3p': 'σ_h = 20', 'res': [("α = 55° → φ' = 2 · (55° − 45°) = 20°", 'lb'),
                                                            ("c' ≈ 13,7 kN/m² (Achsenabschnitt)", 'lb')]})

# =====================================================================
# Frage 43: Kernweiten beim Streifenfundament
# =====================================================================
b = []
def strip(x0, y0, w, e_rel, title, sub, col):
    """Streifenfundament im Schnitt mit dreieckigem Sohldruck; e_rel = e/b (b/6 … b/3)"""
    out = [text(x0 + w / 2, y0 - 110, title, 'lb', 'middle'), text(x0 + w / 2, y0 - 86, sub, 'sm', 'middle')]
    out.append(rect(x0, y0 - 24, x0 + w, y0, f' fill="#636366" stroke="{WHITE}" stroke-opacity=".8" stroke-width="2"'))
    xm = x0 + w / 2
    xe = xm + e_rel * w
    out.append(line(xm, y0 - 34, xm, y0 + 170, 'dash'))
    out.append(arrow(xe, y0 - 74, xe, y0 - 28, ORANGE, 4))
    out.append(text(xe + 10, y0 - 44, 'R', 'lb or'))
    contact = 3 * (0.5 - e_rel)                # überdrückte Breite / b
    xs = x0 + w - contact * w
    hmax = 70 / contact                        # σ_max = 2 R / (3 · (b/2 − e)): halbe Kontaktbreite → doppelte Spitze
    out.append(poly([(xs, y0), (x0 + w, y0), (x0 + w, y0 + hmax)], f' fill="{col}" fill-opacity=".25" stroke="{col}" stroke-width="2.5"'))
    if contact < 1:
        out.append(text((x0 + xs) / 2, y0 + 26, 'klaffende Fuge', 'sm', 'middle'))
    out.append(dim(xm, y0 + 160, xe, y0 + 160))
    out.append(text((xm + xe) / 2, y0 + 186, 'e', 'lb it', 'middle'))
    return out


b += strip(60, 190, 300, 1 / 6, 'ständige Einwirkungen', 'keine klaffende Fuge', GREEN)
b.append(text(210, 420, 'e ≤ b/6 (1. Kernweite)', 'lb gr', 'middle'))
b += strip(450, 190, 300, 1 / 3, 'ständig + veränderlich', 'Fuge klafft höchstens bis zur Mitte', BLUE)
b.append(text(600, 420, 'e ≤ b/3 (2. Kernweite)', 'lb bl', 'middle'))
b.append(text(60, 470, 'Rechteckfundament, zweiachsig: 1. Kernweite = Raute, 2. Kernweite = Ellipse', 'sm'))
svg('klausur-43-loesung.svg', 900, 490, b, 'Streifenfundament: Sohldruck bei e gleich b durch 6 und bei e gleich b durch 3')


# =====================================================================
# Fragen 44–47: zweiachsige Ausmitte, Raute und Ellipse
# =====================================================================
def kern(name, L, B, given_dir, e_given, given_lab, sought_lab, res1, res2, note=None):
    s = min(460 / L, 330 / B)
    w, h = L * s, B * s
    x0, y0 = 110, 50 + (340 - h) / 2
    cx, cy = x0 + w / 2, y0 + h / 2
    b = []
    b.append(rect(x0, y0, x0 + w, y0 + h, f' fill="{WHITE}" fill-opacity=".05" stroke="{WHITE}" stroke-opacity=".85" stroke-width="2.5"'))
    b.append(line(x0, cy, x0 + w, cy, 'dash'))
    b.append(line(cx, y0, cx, y0 + h, 'dash'))
    # Ellipse (2. Kernweite) und Raute (1. Kernweite)
    b.append(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{w / 3:.1f}" ry="{h / 3:.1f}" fill="{BLUE}" fill-opacity=".1" stroke="{BLUE}" stroke-width="2.5"/>')
    b.append(poly([(cx - w / 6, cy), (cx, cy - h / 6), (cx + w / 6, cy), (cx, cy + h / 6)], f' fill="{GREEN}" fill-opacity=".18" stroke="{GREEN}" stroke-width="2.5"'))
    # gegebene Ausmitte als Linie, Grenzen als Punkte, gesuchte Ausmitten als Maße außen
    if given_dir == 'L':
        g = e_given / L
        xg = cx + g * w
        r1, r2 = (1 / 6 - g) * B, math.sqrt(1 / 9 - g * g) * B
        y1, y2 = cy - r1 * s, cy - r2 * s
        b.append(line(xg, y0, xg, y0 + h + 30, 'read'))
        b.append(dim(cx, y0 + h + 22, xg, y0 + h + 22))
        b.append(text((cx + xg) / 2, y0 + h + 48, given_lab, 'sm or', 'middle'))
        for y, col, dx, v, cls in ((y1, GREEN, 22, r1, 'sm gr'), (y2, BLUE, 48, r2, 'sm bl')):
            b.append(line(xg, y, x0 + w + dx + 6, y, 'lead'))
            b.append(dim(x0 + w + dx, cy, x0 + w + dx, y))
            b.append(circle(xg, y, 6, f' fill="{col}"'))
            b.append(text(x0 + w + 60, (cy + y) / 2 + 6, de(v), cls))
        b.append(line(x0 + w, cy, x0 + w + 54, cy, 'lead'))
        b.append(text(cx, y0 - 12, f'{de(L, 1)} m', 'sm', 'middle'))
        b.append(text(x0 - 10, cy + 6, f'{de(B, 1)} m', 'sm', 'end'))
    else:
        g = e_given / B
        yg = cy - g * h
        r1, r2 = (1 / 6 - g) * L, math.sqrt(1 / 9 - g * g) * L
        x1, x2 = cx + r1 * s, cx + r2 * s
        b.append(line(x0 - 30, yg, x0 + w, yg, 'read'))
        b.append(dim(x0 - 22, cy, x0 - 22, yg))
        b.append(text(x0 - 30, (cy + yg) / 2 + 6, given_lab, 'sm or', 'end'))
        for x, col, dy, v, cls in ((x1, GREEN, 22, r1, 'sm gr'), (x2, BLUE, 48, r2, 'sm bl')):
            b.append(line(x, yg, x, y0 - dy - 6, 'lead'))
            b.append(dim(cx, y0 - dy, x, y0 - dy))
            b.append(circle(x, yg, 6, f' fill="{col}"'))
            b.append(text(cx - 8, y0 - dy + 6, de(v), cls, 'end'))
        b.append(line(cx, y0, cx, y0 - 54, 'lead'))
        b.append(text(cx, y0 + h + 28, f'{de(L, 1)} m', 'sm', 'middle'))
        b.append(text(x0 + w + 10, cy + 6, f'{de(B, 1)} m', 'sm'))
    RX = 676
    b.append(poly([(RX, 92), (RX + 12, 80), (RX + 24, 92), (RX + 12, 104)], f' fill="{GREEN}" fill-opacity=".3" stroke="{GREEN}" stroke-width="2"'))
    b.append(text(RX + 34, 98, 'ständige Last', 'sm gr'))
    b.append(text(RX + 34, 120, '1. Kernweite (Raute)', 'sm'))
    b.append(f'<ellipse cx="{RX + 12}" cy="160" rx="14" ry="10" fill="{BLUE}" fill-opacity=".2" stroke="{BLUE}" stroke-width="2"/>')
    b.append(text(RX + 34, 166, 'Gesamtlast', 'sm bl'))
    b.append(text(RX + 34, 188, '2. Kernweite (Ellipse)', 'sm'))
    b.append(text(RX - 6, 250, sought_lab, 'lb'))
    b.append(text(RX - 6, 284, res1, 'lb gr'))
    b.append(text(RX - 6, 314, res2, 'lb bl'))
    if note:
        b.append(text(RX - 6, 356, note, 'sm'))
    svg(name, 900, 440, b, 'Zweiachsige Ausmitte: Raute und Ellipse im Grundriss, Grenzwerte für die gesuchte Ausmitte')


kern('klausur-44-loesung.svg', 4.0, 3.0, 'L', 0.4, 'e_a = 0,40', 'gesucht e_b:', 'ständig: ≤ 0,20 m', 'gesamt: ≤ 0,95 m')
kern('klausur-45-loesung.svg', 3.0, 2.0, 'L', 0.35, 'e_a = 0,35', 'gesucht e_b:', 'ständig: ≤ 0,10 m', 'gesamt: ≤ 0,62 m')
kern('klausur-46-loesung.svg', 3.5, 2.0, 'B', 0.25, 'e_b = 0,25', 'gesucht e_a:', 'ständig: ≤ 0,15 m', 'gesamt: ≤ 1,08 m')
kern('klausur-47-loesung.svg', 3.0, 2.0, 'B', 0.10, 'e_a = 0,10', 'gesucht e_b:', 'ständig: ≤ 0,35 m', 'gesamt: ≤ 0,99 m',
     'hier: e_a quer, e_b längs')
