# Skizzen für Geotechnik Kap. 6 (Formänderungseigenschaften von Böden)
# Aufruf: python3 tools/skizzen/geotechnik_kap06.py  → data/bilder/geotechnik/
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from svgkit import *  # noqa: E402,F403

init('geotechnik')

STEEL = ' class="steel"'

# =====================================================================
# 6.3 Spannungen über die Tiefe: σᵥ' + u = σᵥ
# =====================================================================
GOK, ZB = 100, 470          # Gelände, Tiefe z
PXM = (ZB - GOK) / 5        # 5 m Tiefe
YGW = GOK + 2 * PXM          # Grundwasser bei z₁ = 2 m
S = 1.6                      # px je kN/m²
sig_gw, sig_z, u_z = 19 * 2, 19 * 2 + 11 * 3, 10 * 3

b = []
# Bodensäule
b.append(rect(40, GOK, 190, ZB, ' fill="url(#sand)"'))
b.append(rect(40, YGW, 190, ZB, f' fill="{BLUE}" fill-opacity=".16"'))
b.append(line(40, GOK, 190, GOK, 'axis', f' style="stroke:{SAND};stroke-opacity:1;stroke-width:3"'))
b.append(text(115, 72, 'Boden', 'sm', 'middle'))
b.append(text(115, 176, 'γ', 'big it', 'middle'))
b.append(text(115, 200, 'feucht', 'sm', 'middle'))
b.append(text(115, 360, "γ'", 'big it', 'middle'))
b.append(text(115, 384, 'unter Auftrieb', 'sm', 'middle'))
# Grundwasser
b.append(line(40, YGW, 190, YGW, 'axis', f' style="stroke:{BLUE};stroke-opacity:1;stroke-width:2.5"'))
b.append(line(200, YGW, 870, YGW, 'dash', f' style="stroke:{BLUE};stroke-opacity:.55"'))
b.append(gw_symbol(165, YGW))
b.append(dim(212, GOK, 212, YGW))
b.append(text(220, (GOK + YGW) / 2 + 7, 'z_1', 'lb it'))
# Tiefenachse
b.append(arrow(22, GOK, 22, ZB + 30, WHITE, 2))
b.append(text(22, ZB + 54, 'z', 'lb it', 'middle'))
b.append(line(22, ZB, 190, ZB, 'dash'))


def diagram(x0, title):
    out = [line(x0, GOK, x0, ZB + 8), arrow(x0, GOK, x0 + 178, GOK, WHITE, 2), text(x0, GOK - 28, title, 'lb')]
    return out


# σᵥ' (wirksam)
X1, X2, X3 = 290, 505, 690
b += diagram(X1, "σ_v' (wirksam)")
b.append(poly([(X1, GOK), (X1 + sig_gw * S, YGW), (X1 + sig_z * S, ZB), (X1, ZB)],
              f' fill="{SAND}" fill-opacity=".3" stroke="{SAND}" stroke-width="3" stroke-linejoin="round"'))
b.append(text(X1 + sig_gw * S + 10, YGW - 8, 'γ · z_1', 'sm'))
b.append(text(X1, ZB + 32, "γ · z_1 + γ' · (z − z_1\u2009)", 'sm'))
# u (Porenwasser)
b += diagram(X2, 'u (Porenwasser)')
b.append(poly([(X2, YGW), (X2 + u_z * S, ZB), (X2, ZB)],
              f' fill="{BLUE}" fill-opacity=".3" stroke="{BLUE}" stroke-width="3" stroke-linejoin="round"'))
b.append(text(X2 + 10, (GOK + YGW) / 2 + 6, 'u = 0', 'sm'))
b.append(text(X2, ZB + 32, 'γ_w · (z − z_1\u2009)', 'sm'))
# σᵥ (total) = Summe
b += diagram(X3, 'σ_v (total)')
b.append(poly([(X3, GOK), (X3 + sig_gw * S, YGW), (X3 + sig_z * S, ZB), (X3, ZB)], f' fill="{SAND}" fill-opacity=".3"'))
b.append(poly([(X3 + sig_gw * S, YGW), (X3 + (sig_z + u_z) * S, ZB), (X3 + sig_z * S, ZB)], f' fill="{BLUE}" fill-opacity=".3"'))
b.append(path([(X3, GOK), (X3 + sig_gw * S, YGW), (X3 + (sig_z + u_z) * S, ZB)], ORANGE, 3.5))
b.append(text(X3, ZB + 32, "σ_v' + u", 'sm'))
# Rechenzeichen
b.append(text((X1 + sig_z * S + X2) / 2 + 4, 330, '+', 'big', 'middle'))
b.append(text((X2 + u_z * S + X3) / 2 + 4, 330, '=', 'big', 'middle'))
svg('6.3.svg', 900, 530, b, 'Wirksame Spannung, Porenwasserdruck und totale Spannung über die Tiefe mit Grundwasserspiegel')

# =====================================================================
# 6.4 Lastaufbringung: nichtbindig sofort, bindig mit Verzögerung
# =====================================================================
b = []
YB, YP = 300, 130  # Spannung 0 und p


def panel(x0, x1, title):
    out = [line(x0, 80, x0, YB), arrow(x0, YB, x1, YB, WHITE, 2), text(x1, YB + 26, 't', 'lb it', 'end'),
           text((x0 + x1) / 2, 44, title, 't', 'middle'), text(x0 - 10, YP + 6, 'p', 'lb it', 'end'),
           line(x0 - 6, YP, x0, YP)]
    return out


for x0, x1, bindig in ((80, 410, False), (520, 850, True)):
    b += panel(x0, x1, 'bindig (Ton)' if bindig else 'nichtbindig (Sand)')
    t0 = x0 + 30
    if bindig:
        tau = 70
        xs = [t0 + i * 2 for i in range(int((x1 - 20 - t0) / 2) + 1)]
        uu = [(x, YB - (YB - YP) * math.exp(-(x - t0) / tau)) for x in xs]
        ss = [(x, YP + (YB - YP) * math.exp(-(x - t0) / tau)) for x in xs]
        b.append(path([(x0, YB - 3), (t0, YB - 3)] + ss, SAND, 5))
        b.append(path([(x0, YB - 3), (t0, YB - 3)] + uu, BLUE, 4))
        b.append(path([(x0, YB), (t0, YB), (t0, YP), (x1 - 20, YP)], ORANGE, 3, ' stroke-dasharray="9 6"'))
        b.append(text(t0 + 14, YP + 40, 'Δu', 'lb bl it'))
        b.append(text(t0 + 14, YB - 18, "Δσ'", 'lb br it'))
        b.append(text(x1 - 20, YP - 14, 'Δσ = p', 'lb or it', 'end'))
        b.append(text(x1 - 20, YP + 30, "Δσ'", 'lb br it', 'end'))
        b.append(text(x1 - 20, YB - 14, 'Δu → 0', 'lb bl it', 'end'))
        b.append(text((x0 + x1) / 2, YB + 58, "Wasser trägt zuerst, Umlagerung auf σ'", 'sm', 'middle'))
        b.append(text((x0 + x1) / 2, YB + 80, 'dauert Tage bis Jahre', 'sm', 'middle'))
    else:
        b.append(path([(x0, YB - 3), (t0, YB - 3), (t0, YP), (x1 - 20, YP)], SAND, 6))
        b.append(path([(x0, YB), (t0, YB), (t0, YP), (x1 - 20, YP)], ORANGE, 3, ' stroke-dasharray="9 6"'))
        b.append(path([(t0, YB - 3), (x1 - 20, YB - 3)], BLUE, 4))
        b.append(text(x1 - 20, YP - 14, "Δσ = Δσ' = p", 'lb or it', 'end'))
        b.append(text(x1 - 20, YB - 14, 'Δu = 0', 'lb bl it', 'end'))
        b.append(text((x0 + x1) / 2, YB + 58, 'Wasser fließt sofort ab:', 'sm', 'middle'))
        b.append(text((x0 + x1) / 2, YB + 80, 'Last sofort auf dem Korngerüst', 'sm', 'middle'))
    b.append(text(t0, YB + 26, 'Last', 'sm', 'middle'))
svg('6.4.svg', 900, 400, b, 'Lastaufbringung: Porenwasserüberdruck und wirksame Spannung über die Zeit bei nichtbindigem und bindigem Boden')

# =====================================================================
# 6.5 Kolben-Feder-Modell
# =====================================================================
b = []
FLOOR = 420
b.append(text(450, 34, 'Federn = Korngerüst · Wasser = Porenwasser · Bohrungen = Durchlässigkeit', 'sm', 'middle'))
states = [
    (160, 170, False, '1  ohne Bohrungen', 'Wasser trägt: Δu = p', 'Federn unbelastet'),
    (450, 205, True, '2  mit Bohrungen', 'Wasser entweicht langsam', 'Federn werden belastet'),
    (740, 245, True, '3  Endzustand', "Federn tragen alles: Δσ' = p", 'Δu = 0'),
]
for k, (cx, top, holes, t1, t2, t3) in enumerate(states):
    x1, x2 = cx - 95, cx + 95
    # Zylinder
    b.append(rect(x1 - 9, 130, x1, FLOOR + 10, STEEL))
    b.append(rect(x2, 130, x2 + 9, FLOOR + 10, STEEL))
    b.append(rect(x1 - 9, FLOOR, x2 + 9, FLOOR + 10, STEEL))
    # Wasser unter der Kopfplatte
    b.append(rect(x1, top + 14, x2, FLOOR, f' fill="{BLUE}" fill-opacity=".22"'))
    # Federn
    for dx in (-55, 0, 55):
        b.append(spring(cx + dx, top + 14, FLOOR, 26, 7))
    # Kopfplatte (mit Bohrungen)
    if holes:
        gaps = [cx - 30, cx + 30]
        edges = [x1] + [g for gx in gaps for g in (gx - 6, gx + 6)] + [x2]
        for a, c in zip(edges[::2], edges[1::2]):
            b.append(rect(a, top, c, top + 14, STEEL))
    else:
        b.append(rect(x1, top, x2, top + 14, STEEL))
    # Wasser strömt durch die Bohrungen
    if k == 1:
        for gx in (cx - 30, cx + 30):
            b.append(arrow(gx, top + 26, gx, top - 22, BLUE, 2.5))
    # Last
    b.append(arrow(cx, 66, cx, top - 3, ORANGE, 3.5))
    b.append(text(cx + 12, 92, 'p', 'lb or it'))
    # Beschriftung
    b.append(text(cx, 466, t1, 'lb', 'middle'))
    b.append(text(cx, 490, t2, 'sm', 'middle'))
    b.append(text(cx, 512, t3, 'sm', 'middle'))
for xa in (296, 586):
    b.append(arrow(xa - 18, 290, xa + 18, 290, WHITE, 2.5))
    b.append(text(xa, 276, 'Zeit', 'tk', 'middle'))
svg('6.5.svg', 900, 530, b, 'Kolben-Feder-Modell der Konsolidierung in drei Zuständen')

# =====================================================================
# 6.6 Hookesches Gesetz und Querdehnzahl
# =====================================================================
b = []
cx, cy, a = 230, 200, 170
b.append(text(40, 44, 'Hookesches Gesetz: ε = σ / E', 't'))
b.append(rect(cx - a / 2, cy - a / 2, cx + a / 2, cy + a / 2, ' fill="none" stroke="#ebebf5" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 5"'))
w2, h2 = a * 0.8 / 2, a * 1.1 / 2
b.append(rect(cx - w2, cy - h2, cx + w2, cy + h2, f' fill="{SAND}" fill-opacity=".3" stroke="{SAND}" stroke-width="3"'))
for y in (cy - 45, cy, cy + 45):
    b.append(arrow(cx - w2 - 70, y, cx - w2 - 6, y, ORANGE, 3))
    b.append(arrow(cx + w2 + 70, y, cx + w2 + 6, y, ORANGE, 3))
b.append(text(cx - w2 - 76, cy - 58, 'σ_x', 'lb or it', 'end'))
b.append(text(cx + w2 + 76, cy - 58, 'σ_x', 'lb or it'))
b.append(arrow(cx, cy - h2 - 4, cx, cy - h2 - 26, BLUE, 2.5))
b.append(arrow(cx, cy + h2 + 4, cx, cy + h2 + 26, BLUE, 2.5))
b.append(text(cx, 336, 'Stauchung ε_x = σ_x / E', 'lb or', 'middle'))
b.append(text(cx, 364, 'Querdehnung ε_y = ε_z = −ν · σ_x / E', 'lb bl', 'middle'))
# Achsenkreuz
b.append(arrow(44, 300, 84, 300, WHITE, 2))
b.append(arrow(44, 300, 44, 260, WHITE, 2))
b.append(text(90, 306, 'x', 'sm it'))
b.append(text(44, 252, 'y', 'sm it', 'middle'))
# Querdehnzahl-Skala
N0, N1, NY = 510, 860, 210


def nx(v):
    return N0 + v / 0.5 * (N1 - N0)


b.append(text(N0, 90, 'Querdehnzahl ν (Poissonzahl)', 't'))
b.append(rect(nx(0.2), NY - 14, nx(0.3), NY + 14, f' fill="{GREEN}" fill-opacity=".3" stroke="{GREEN}" stroke-width="2"'))
b.append(line(N0, NY, N1, NY, 'axis', ' style="stroke-width:3;stroke-opacity:.85"'))
for i in range(6):
    v = i / 10
    b.append(line(nx(v), NY - 8, nx(v), NY + 8, 'axis', ' style="stroke-width:2.5"'))
    b.append(text(nx(v), NY + 34, f'0,{i}' if i else '0', 'tk', 'middle'))
b.append(text(nx(0), 146, 'ν = 0', 'lb'))
b.append(text(nx(0), 170, 'keine Querdehnung', 'sm'))
b.append(text(nx(0.5), 146, 'ν = 0,5', 'lb', 'end'))
b.append(text(nx(0.5), 170, 'Volumenkonstanz', 'sm', 'end'))
b.append(text(nx(0.25), NY + 64, 'Lockerböden: 0,2 bis 0,3', 'lb gr', 'middle'))
b.append(text(N0, 316, 'ν < 0,5: Volumen nimmt ab', 'sm'))
b.append(text(N0, 340, 'ν = 0,5: inkompressibel, z. B. Wasser', 'sm'))
svg('6.6.svg', 900, 390, b, 'Einaxiale Belastung mit Stauchung und Querdehnung sowie Skala der Querdehnzahl')

# =====================================================================
# 6.7 Kompressionsversuch (Oedometer)
# =====================================================================
b = []
cx = 300
# Wasserbehälter
b.append(rect(122, 240, 478, 400, f' fill="{BLUE}" fill-opacity=".2"'))
b.append(line(122, 240, 478, 240, 'axis', f' style="stroke:{BLUE};stroke-opacity:.9;stroke-width:2"'))
b.append(rect(110, 200, 122, 414, STEEL))
b.append(rect(478, 200, 490, 414, STEEL))
b.append(rect(110, 400, 490, 414, STEEL))
# Filterstein unten, Probe, Ring, Filterstein oben, Druckplatte, Stange
b.append(rect(196, 378, 404, 400, ' fill="url(#porous)" stroke="#d1d1d6" stroke-width="1.5"'))
b.append(rect(196, 330, 404, 378, ' fill="url(#grain)" stroke="#d1d1d6" stroke-width="1.5"'))
b.append(rect(198, 312, 402, 330, ' fill="url(#porous)" stroke="#d1d1d6" stroke-width="1.5"'))
b.append(rect(180, 316, 196, 386, STEEL))
b.append(rect(404, 316, 420, 386, STEEL))
b.append(rect(206, 296, 394, 312, STEEL))
b.append(rect(292, 150, 308, 296, STEEL))
b.append(text(cx, 361, 'Probe', 'lb', 'middle'))
# Porenwasser entweicht nach oben und unten
for x in (232, 368):
    b.append(arrow(x, 338, x, 310, BLUE, 2.5))
    b.append(arrow(x, 370, x, 398, BLUE, 2.5))
# Messuhr
b.append(rect(308, 226, 446, 234, STEEL))
b.append(line(430, 207, 430, 226, 'axis', ' style="stroke-width:3"'))
b.append(circle(430, 184, 24, ' fill="#3a3a3c" stroke="#d1d1d6" stroke-width="2.5"'))
b.append(line(430, 184, 442, 172, 'axis', f' style="stroke:{ORANGE};stroke-opacity:1;stroke-width:2.5"'))
b.append(text(466, 180, 'Messuhr', 'lb'))
b.append(text(466, 202, 'misst die Setzung s', 'sm'))
# Last
b.append(arrow(cx, 70, cx, 146, ORANGE, 4))
b.append(text(cx + 16, 98, 'σ', 'lb or it'))
b.append(text(cx + 16, 120, 'stufenweise', 'sm'))
# Beschriftungen rechts
LX = 560
for (px, py), ty, t1, t2 in (((404, 321), 290, 'Filterstein oben', 'Porenwasser kann entweichen'),
                             ((422, 352), 350, 'starrer Ring', 'keine Seitendehnung'),
                             ((406, 391), 410, 'Filterstein unten', ''),
                             ((492, 410), 456, 'Wasserbehälter', 'Probe trocknet nicht aus')):
    b.append(path([(px + 2, py), (LX - 10, ty - 6)], WHITE, 1.5, ' stroke-opacity=".45"'))
    b.append(text(LX, ty, t1, 'lb'))
    if t2:
        b.append(text(LX, ty + 22, t2, 'sm'))
b.append(text(cx, 446, 'Probe: Ø ≥ 35 mm, h ≥ 12 mm, Ø / h ≥ 2,5', 'sm', 'middle'))
svg('6.7.svg', 900, 495, b, 'Kompressionsversuch im Schnitt: Probe im starren Ring zwischen Filtersteinen im Wasserbehälter')

# =====================================================================
# 6.9 Druck-Setzungslinie und Steifemodul
# =====================================================================
DX0, DX1, DY0 = 110, 760, 90
SMAX, PS = 450, 5833  # σ bis 450 kN/m², px je Einheit s'


def dx(s):
    return DX0 + s / SMAX * (DX1 - DX0)


def dy(v):
    return DY0 + v * PS


def virgin(s):
    return 0.055 * (1 - math.exp(-s / 170))


SA = 350
sA = virgin(SA)
sB = sA - 0.0072
b = [arrow(DX0, DY0, DX1 + 40, DY0, WHITE, 2), arrow(DX0, DY0, DX0, 470, WHITE, 2)]
b.append(text(DX1 + 40, DY0 - 16, 'Auflastspannung σ', 'ax', 'end'))
b.append(text(78, 280, "bezogene Setzung s' = s / h_a", 'ax', 'middle', rot=-90))
b.append(path([(dx(s), dy(virgin(s))) for s in range(0, SMAX + 1, 5)], SAND, 4))
b.append(path([(dx(s), dy(sB + (sA - sB) * (s / SA) ** 0.5)) for s in range(SA, -1, -5)], BLUE, 3))
b.append(path([(dx(s), dy(sB + (sA - sB) * (s / SA) ** 1.15)) for s in range(0, SA + 1, 5)], PURPLE, 3))
# Sekante zwischen σ₁ und σ₂
s1, s2 = 100, 200
P1, P2 = (dx(s1), dy(virgin(s1))), (dx(s2), dy(virgin(s2)))
for P, lab in ((P1, 'σ_1'), (P2, 'σ_2')):
    b.append(line(P[0], DY0, P[0], P[1], 'dash'))
    b.append(text(P[0], DY0 + 24, lab, 'lb it', 'middle'))
ex = 0.35
b.append(line(P1[0] - ex * (P2[0] - P1[0]), P1[1] - ex * (P2[1] - P1[1]), P2[0] + ex * (P2[0] - P1[0]), P2[1] + ex * (P2[1] - P1[1]),
              'axis', f' style="stroke:{ORANGE};stroke-opacity:1;stroke-width:3"'))
b.append(path([P1, (P2[0], P1[1]), P2], ORANGE, 2, ' stroke-dasharray="7 5"'))
b.append(text((P1[0] + P2[0]) / 2, P1[1] - 10, 'Δσ', 'lb or it', 'middle'))
b.append(text(P2[0] + 10, (P1[1] + P2[1]) / 2 + 8, "Δs'", 'lb or it'))
for P in (P1, P2):
    b.append(circle(P[0], P[1], 6, f' fill="{ORANGE}"'))
b.append(text(500, 190, "E_s = Δσ / Δs'", 'big or it'))
b.append(text(500, 218, 'Sekantenmodul zwischen σ_1 und σ_2', 'sm'))
b.append(text(500, 262, 'Linie wird flacher: Boden wird', 'sm'))
b.append(text(500, 284, 'mit steigender Last steifer', 'sm'))
# Legende
for k, (col, lab) in enumerate(((SAND, 'Erstbelastung'), (BLUE, 'Entlastung: nur kleiner Teil geht zurück'), (PURPLE, 'Wiederbelastung'))):
    y = 412 + k * 28
    b.append(line(140, y - 6, 176, y - 6, 'axis', f' style="stroke:{col};stroke-opacity:1;stroke-width:4"'))
    b.append(text(186, y, lab, 'sm'))
svg('6.9.svg', 900, 500, b, 'Druck-Setzungslinie mit Erst-, Ent- und Wiederbelastung und Steifemodul als Sekante')

# =====================================================================
# 6.10 Zeit-Setzungslinie
# =====================================================================
TX0, TY0 = 110, 100
PD = 106      # px je Dekade
PSZ = 376     # px je Einheit Setzung


def tx(L):
    return TX0 + (L + 1) * PD


def ty(v):
    return TY0 + v * PSZ


def settle(L):
    instant = 0.12 * (1 - math.exp(-(L + 1) * 7))
    primary = 0.58 / (1 + math.exp(-(L - 1.1) / 0.3))
    secondary = 0.05 * 0.3 * math.log(1 + math.exp((L - 2.3) / 0.3))
    return instant + primary + secondary


b = [arrow(TX0, TY0, tx(4) + 30, TY0, WHITE, 2), arrow(TX0, TY0, TX0, 450, WHITE, 2)]
b.append(text(tx(4) + 30, TY0 - 40, 'Zeit t [min], logarithmisch', 'ax', 'end'))
for L, lab in ((-1, '0,1'), (0, '1'), (1, '10'), (2, '100'), (3, '1000'), (4, '10 000')):
    b.append(line(tx(L), TY0 - 5, tx(L), TY0 + 5, 'axis'))
    b.append(text(tx(L), TY0 - 12, lab, 'tk', 'middle'))
b.append(text(78, 270, 'Setzung s', 'ax', 'middle', rot=-90))
Ls = [-1 + i * 0.02 for i in range(251)]
b.append(path([(tx(L), ty(settle(L))) for L in Ls], SAND, 4))
LA, LB = -0.45, 2.3
BX = 672
for L in (LA, LB):
    b.append(line(tx(L), TY0, tx(L), 430, 'dash'))
    b.append(line(tx(L), ty(settle(L)), BX - 6, ty(settle(L)), 'dash', ' style="stroke-opacity:.3"'))
b.append(line(tx(4), ty(settle(4)), BX - 6, ty(settle(4)), 'dash', ' style="stroke-opacity:.3"'))
# Klammern rechts
for (y1, y2), col, t1, t2 in (((0, settle(LA)), ORANGE, 'Sofortsetzung', 'Luft, Einbaustörungen'),
                              ((settle(LA), settle(LB)), BLUE, 'Primärsetzung', 'Porenwasser entweicht'),
                              ((settle(LB), settle(4)), PURPLE, 'Sekundärsetzung', 'Kriechen')):
    Y1, Y2 = ty(y1) + 2, ty(y2) - 2
    b.append(path([(BX, Y1), (BX + 8, Y1), (BX + 8, Y2), (BX, Y2)], col, 3))
    ym = (Y1 + Y2) / 2
    b.append(text(BX + 20, ym + (-4 if t2 else 6), t1, 'lb'))
    b.append(text(BX + 20, ym + 18, t2, 'sm'))
b.append(text(TX0 + 14, 460, 'Sand: v. a. Sofortsetzung · Ton: v. a. Primär- und Sekundärsetzung', 'sm'))
svg('6.10.svg', 900, 475, b, 'Zeit-Setzungslinie mit Sofort-, Primär- und Sekundärsetzung')

# =====================================================================
# 6.11 / 6.12 Plattendruckversuch: Aufbau
# =====================================================================
G = 340          # Gelände
PC, D = 590, 120  # Plattenmitte, Durchmesser
b = []
b.append(rect(20, G, 880, 545, ' fill="url(#sand)" fill-opacity=".8"'))
# Einflusstiefe ≈ 1,5 · D
b.append(f'<path d="M{PC - 95},{G} A95,{1.5 * D} 0 0 0 {PC + 95},{G}" fill="{ORANGE}" fill-opacity=".14" stroke="{ORANGE}" stroke-opacity=".8" stroke-width="2" stroke-dasharray="7 5"/>')
b.append(dim(PC, G + 4, PC, G + 1.5 * D))
b.append(text(PC + 104, G + 1.5 * D - 18, 'Einflusstiefe', 'sm'))
b.append(text(PC + 104, G + 1.5 * D + 6, '≈ 1,5 · D', 'lb or'))
# Gelände mit Einsenkmulde
mulde = [(x, G + 9 * math.exp(-((x - PC) / 75) ** 2)) for x in range(PC - 200, PC + 201, 4)]
b.append(line(20, G, 880, G, 'axis', f' style="stroke:{SAND};stroke-opacity:1;stroke-width:3"'))
b.append(path(mulde, WHITE, 2, ' stroke-opacity=".7" stroke-dasharray="6 5"'))
b.append(text(PC + 112, G + 30, 'Einsenkmulde', 'sm'))
# Lkw als Widerlager
b.append(rect(350, 76, 740, 150, f' fill="{SAND}" fill-opacity=".22" stroke="{SAND}" stroke-width="2"'))
b.append(text(545, 120, 'Ballast', 'sm', 'middle'))
b.append(poly([(752, 150), (752, 78), (826, 78), (858, 112), (858, 150)], ' fill="#48484a" stroke="#d1d1d6" stroke-width="2"'))
b.append(poly([(770, 90), (820, 90), (842, 114), (770, 114)], f' fill="{BLUE}" fill-opacity=".25"'))
b.append(rect(340, 150, 862, 178, ' fill="#48484a" stroke="#d1d1d6" stroke-width="2"'))
for wx in (400, 800):
    b.append(rect(wx - 7, 178, wx + 7, 296, ' fill="#48484a"'))
    b.append(circle(wx, G - 34, 34, ' fill="#3a3a3c" stroke="#d1d1d6" stroke-width="4"'))
    b.append(circle(wx, G - 34, 10, ' fill="#8e8e93"'))
b.append(text(600, 52, 'Widerlager: beladener Lkw', 'lb', 'middle'))
# Hydraulikzylinder und Platte
b.append(rect(PC - 18, 178, PC + 18, 262, STEEL))
b.append(rect(PC - 7, 262, PC + 7, G - 16, STEEL))
b.append(rect(PC - D / 2, G - 16, PC + D / 2, G, f' fill="{ORANGE}" fill-opacity=".55" stroke="{ORANGE}" stroke-width="2"'))
b.append(text(PC + 30, 214, 'Hydraulikzylinder', 'sm'))
b.append(text(PC + D / 2 + 12, G - 30, 'Lastplatte', 'lb'))
b.append(text(PC + D / 2 + 12, G - 8, 'D = 300 mm', 'sm'))
# Messbrücke mit Messuhr
SX = PC - D / 2 - 2.5 * D
MX = PC - 32
b.append(poly([(SX - 18, G), (SX + 18, G), (SX, 254)], ' fill="#636366" stroke="#d1d1d6" stroke-width="1.5"'))
b.append(rect(SX - 6, 244, MX + 10, 254, STEEL))
b.append(line(MX, 254, MX, G - 16, 'axis', ' style="stroke-width:3"'))
b.append(circle(MX, 224, 20, ' fill="#3a3a3c" stroke="#d1d1d6" stroke-width="2.5"'))
b.append(line(MX, 224, MX + 10, 214, 'axis', f' style="stroke:{ORANGE};stroke-opacity:1;stroke-width:2.5"'))
b.append(text(MX - 28, 216, 'Messuhr', 'lb', 'end'))
b.append(text(SX + 20, 236, 'Messbrücke', 'lb'))
# Abstand des Auflagers
b.append(line(PC - D / 2, G + 2, PC - D / 2, G + 44, 'dash'))
b.append(line(SX, G + 2, SX, G + 44, 'dash'))
b.append(dim(SX, G + 36, PC - D / 2, G + 36))
b.append(text((SX + PC - D / 2) / 2, G + 26, '≈ 2–3 · D', 'lb', 'middle'))
b.append(text(40, G + 76, 'Auflager außerhalb der Einsenkmulde', 'sm'))
svg('6.12.svg', 900, 545, b, 'Plattendruckversuch: Lkw als Widerlager, Hydraulikzylinder, Lastplatte, Messbrücke mit Messuhr und Einflusstiefe')
copy('6.12.svg', '6.11.svg')

# =====================================================================
# 6.13 Druck-Setzungslinie des Plattendruckversuchs: Eᵥ₁ und Eᵥ₂
# =====================================================================
QX0, QX1, QY0 = 110, 750, 100
PY = 73.3  # px je mm


def qx(s):
    return QX0 + s / 0.5 * (QX1 - QX0)


def qy(v):
    return QY0 + v * PY


def first(s):
    return 6 * (1 - math.exp(-s / 0.45))


def unload(s):
    return 3.0 + 1.02 * (s / 0.5) ** 0.45


def second(s):
    return 3.0 + 0.95 * (s / (5 / 12)) ** 0.8


b = [arrow(QX0, QY0, QX1 + 50, QY0, WHITE, 2), arrow(QX0, QY0, QX0, 455, WHITE, 2)]
b.append(text(QX1 + 50, QY0 - 40, 'Spannung σ_0 [MN/m²]', 'ax', 'end'))
for v in (0.1, 0.2, 0.3, 0.4):
    b.append(line(qx(v), QY0 - 5, qx(v), QY0 + 5, 'axis'))
    b.append(text(qx(v), QY0 - 12, f'{v:.1f}'.replace('.', ','), 'tk', 'middle'))
b.append(line(qx(0.5), QY0 - 5, qx(0.5), QY0 + 5, 'axis'))
b.append(text(qx(0.5), QY0 - 12, 'σ_{max}', 'lb or it', 'middle'))
for v in (1, 2, 3, 4):
    b.append(line(QX0 - 5, qy(v), QX0 + 5, qy(v), 'axis'))
    b.append(text(QX0 - 12, qy(v) + 5, str(v), 'tk', 'end'))
b.append(text(70, 270, 'Setzung s [mm]', 'ax', 'middle', rot=-90))
# 0,3 · σmax und 0,7 · σmax
for v, lab in ((0.15, '0,3 · σ_{max}'), (0.35, '0,7 · σ_{max}')):
    b.append(line(qx(v), QY0, qx(v), 440, 'dash'))
    b.append(text(qx(v), 462, lab, 'sm', 'middle'))
steps = [i / 12 for i in range(1, 7)]
b.append(path([(qx(s / 200), qy(first(s / 200))) for s in range(0, 101)], SAND, 4))
b.append(path([(qx(s / 200), qy(unload(s / 200))) for s in range(100, -1, -1)], BLUE, 3))
b.append(path([(qx(s / 240), qy(second(s / 240))) for s in range(0, 101)], PURPLE, 3))
for s in steps:
    b.append(circle(qx(s), qy(first(s)), 5, f' fill="{SAND}"'))
for s in (0.25, 0.125, 0):
    b.append(circle(qx(s), qy(unload(s)), 5, f' fill="{BLUE}"'))
for s in steps[:-1]:
    b.append(circle(qx(s), qy(second(s)), 5, f' fill="{PURPLE}"'))
# Sekanten
for f, col, lab, ly in ((first, ORANGE, 'E_{v1}', None), (second, GREEN, 'E_{v2}', None)):
    A, B = (qx(0.15), qy(f(0.15))), (qx(0.35), qy(f(0.35)))
    e = 0.25
    b.append(line(A[0] - e * (B[0] - A[0]), A[1] - e * (B[1] - A[1]), B[0] + e * (B[0] - A[0]), B[1] + e * (B[1] - A[1]),
                  'axis', f' style="stroke:{col};stroke-opacity:1;stroke-width:3.5"'))
b.append(text(qx(0.27) + 14, qy(first(0.27)) - 14, 'E_{v1}', 'big or it'))
b.append(text(qx(0.25), qy(second(0.25)) + 62, 'E_{v2}', 'big gr it', 'middle'))
# Beschriftung der Äste
b.append(text(qx(0.05) + 12, qy(first(0.05)) - 6, 'Erstbelastung →', 'lb br'))
b.append(text(QX0 + 16, qy(3.0) - 22, 'Zweitbelastung →', 'lb pu'))
b.append(text(qx(0.44), qy(4.02) + 36, '← Entlastung', 'lb bl', 'end'))
b.append(text(470, 180, 'E_v = 1,5 · r · Δσ_0 / Δs', 'lb'))
b.append(text(470, 204, 'r = Plattenradius, Neigung zwischen', 'sm'))
b.append(text(470, 226, '0,3 · σ_{max} und 0,7 · σ_{max}', 'sm'))
svg('6.13.svg', 900, 480, b, 'Druck-Setzungslinie des Plattendruckversuchs mit Erst-, Ent- und Zweitbelastung und den Moduln Ev1 und Ev2')

# =====================================================================
# 6.15 Elastizitäts-, Verformungs- und Steifemodul
# =====================================================================
b = []
# 1: E – Seitendehnung frei
cx = 150
b.append(text(cx, 56, 'E', 'big it', 'middle'))
b.append(rect(cx - 40, 120, cx + 40, 290, ' fill="none" stroke="#ebebf5" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 5"'))
b.append(f'<path d="M{cx - 40},140 C{cx - 62},180 {cx - 62},250 {cx - 40},290 L{cx + 40},290 C{cx + 62},250 {cx + 62},180 {cx + 40},140 Z" '
         f'fill="{SAND}" fill-opacity=".3" stroke="{SAND}" stroke-width="3"/>')
b.append(rect(cx - 58, 128, cx + 58, 140, STEEL))
b.append(rect(cx - 58, 290, cx + 58, 302, STEEL))
b.append(arrow(cx, 80, cx, 124, ORANGE, 3.5))
b.append(arrow(cx + 58, 215, cx + 90, 215, BLUE, 2.5))
b.append(arrow(cx - 58, 215, cx - 90, 215, BLUE, 2.5))
b.append(text(cx, 326, 'Seitendehnung frei', 'lb', 'middle'))
b.append(text(cx, 349, 'Elastizitätsmodul, Theorie', 'sm', 'middle'))
# 2: Eᵥ – teilweise behindert
cx = 450
b.append(text(cx, 56, 'E_v', 'big gr it', 'middle'))
b.append(rect(cx - 130, 214, cx + 130, 302, ' fill="url(#sand)"'))
b.append(line(cx - 130, 214, cx + 130, 214, 'axis', f' style="stroke:{SAND};stroke-opacity:1;stroke-width:3"'))
b.append(rect(cx - 45, 202, cx + 45, 214, f' fill="{ORANGE}" fill-opacity=".55" stroke="{ORANGE}" stroke-width="2"'))
b.append(arrow(cx, 80, cx, 196, ORANGE, 3.5))
for sgn in (-1, 1):
    b.append(arrow(cx + sgn * 30, 230, cx + sgn * 62, 262, BLUE, 2.5))
b.append(arrow(cx, 230, cx, 270, BLUE, 2.5))
b.append(text(cx, 326, 'teilweise behindert', 'lb', 'middle'))
b.append(text(cx, 349, 'Verformungsmodul, Feld', 'sm', 'middle'))
# 3: Eₛ – vollständig behindert
cx = 750
b.append(text(cx, 56, 'E_s', 'big or it', 'middle'))
b.append(line(cx - 38, 140, cx + 38, 140, 'dash'))
b.append(rect(cx - 38, 168, cx + 38, 290, ' fill="url(#grain)"'))
b.append(rect(cx - 38, 156, cx + 38, 168, STEEL))
b.append(rect(cx - 54, 130, cx - 38, 296, STEEL))
b.append(rect(cx + 38, 130, cx + 54, 296, STEEL))
b.append(rect(cx - 54, 290, cx + 54, 302, STEEL))
b.append(arrow(cx, 80, cx, 150, ORANGE, 3.5))
b.append(text(cx, 326, 'vollständig behindert', 'lb', 'middle'))
b.append(text(cx, 349, 'Steifemodul, Labor', 'sm', 'middle'))
b.append(arrow(70, 396, 830, 396, WHITE, 2))
b.append(text(450, 386, 'Seitendehnung immer stärker behindert', 'sm', 'middle'))
svg('6.15.svg', 900, 405, b, 'Vergleich: Elastizitätsmodul mit freier, Verformungsmodul mit teilweise und Steifemodul mit vollständig behinderter Seitendehnung')
