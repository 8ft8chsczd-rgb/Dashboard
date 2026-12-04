# Skizzen für Geotechnik Kap. 5 (Laborversuche)
# Aufruf: python3 tools/skizzen/geotechnik_kap05.py  → data/bilder/geotechnik/
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from svgkit import *  # noqa: E402,F403

init('geotechnik')

# =====================================================================
# 5.5 Körnungslinie
# =====================================================================
X0, X1, Y0, Y1 = 96, 872, 474, 84
DEC = (X1 - X0) / 5  # 0,001 … 100 mm


def fx(d):
    return X0 + (math.log10(d) + 3) * DEC


def fy(p):
    return Y0 - p / 100 * (Y0 - Y1)


b = []
# Kopfzeile mit Bodenarten
bands = [(0.001, 0.002, 'Ton'), (0.002, 0.063, 'Schluff'), (0.063, 2, 'Sand'), (2, 63, 'Kies'), (63, 100, 'St.')]
for k, (a, c, name) in enumerate(bands):
    b.append(rect(fx(a), 46, fx(c), Y1, f' fill="#ebebf5" fill-opacity="{0.10 if k % 2 else 0.05}"'))
    b.append(text((fx(a) + fx(c)) / 2, 72, name, 'sm', 'middle'))
# Raster
for p in range(0, 101, 20):
    b.append(line(X0, fy(p), X1, fy(p), 'grid'))
    b.append(text(X0 - 10, fy(p) + 5, str(p), 'tk', 'end'))
for d in (0.0063, 0.02, 0.2, 0.63, 6.3, 20):
    b.append(line(fx(d), Y1, fx(d), Y0, 'grid'))
for d in (0.002, 0.063, 2, 63):
    b.append(line(fx(d), 46, fx(d), Y0, 'grid2'))
for d, lab in ((0.002, '0,002'), (0.0063, '0,006'), (0.02, '0,02'), (0.063, '0,063'), (0.2, '0,2'), (0.63, '0,63'),
               (2, '2'), (6.3, '6,3'), (20, '20'), (63, '63')):
    b.append(text(fx(d), Y0 + 22, lab, 'tk', 'middle'))
b.append(line(X0, Y1, X0, Y0))
b.append(line(X0, Y0, X1, Y0))
b.append(text(X0 - 50, (Y0 + Y1) / 2, 'Massenanteil < d [%]', 'ax', 'middle', rot=-90))
b.append(text((X0 + X1) / 2, Y0 + 52, 'Korngröße d [mm], logarithmisch', 'ax', 'middle'))

curves = {
    'eng': ([0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.63, 0.9], [0, 3, 10, 35, 60, 80, 93, 100], '#64d2ff'),
    'weit': ([0.002, 0.01, 0.063, 0.1, 0.3, 0.8, 1.5, 2, 4, 8, 16, 32, 63], [0, 3, 7, 10, 20, 30, 40, 45, 60, 75, 88, 97, 100], '#30d158'),
    'int': ([0.063, 0.1, 0.15, 0.2, 0.3, 0.5, 0.63, 2, 4, 6.3, 10, 16, 25, 40], [0, 4, 12, 22, 33, 38, 39, 40, 41, 46, 60, 80, 94, 100], '#bf5af2'),
}
pts = {}
for key, (ds, ps, col) in curves.items():
    dense = monotone([math.log10(d) for d in ds], ps, 160)
    pts[key] = dense
    b.append(path([(X0 + (lx + 3) * DEC, fy(p)) for lx, p in dense], col, 4))


def d_at(key, p):
    dense = pts[key]
    for (l1, p1), (l2, p2) in zip(dense, dense[1:]):
        if p1 <= p <= p2 and p2 > p1:
            return 10 ** (l1 + (p - p1) / (p2 - p1) * (l2 - l1))
    return None


# Ablesen von d10, d30, d60 an der weit gestuften Linie
for p, lab in ((10, 'd_{10}'), (30, 'd_{30}'), (60, 'd_{60}')):
    d = d_at('weit', p)
    b.append(path([(X0, fy(p)), (fx(d), fy(p)), (fx(d), Y0)], '#ff9f0a', 2, ' stroke-dasharray="7 5"'))
    b.append(f'<circle cx="{fx(d):.1f}" cy="{fy(p):.1f}" r="5" fill="#ff9f0a"/>')
    b.append(text(fx(d) + 7, Y0 - 10, lab, 'lb or it'))
    b.append(text(X0 + 6, fy(p) - 7, f'{p} %', 'sm or'))
# Legende
lx, ly = fx(4.2), 368
for k, (key, lab) in enumerate((('eng', 'eng gestuft: steil'), ('weit', 'weit gestuft: flach'), ('int', 'intermittierend: Stufe'))):
    y = ly + k * 30
    b.append(line(lx, y - 6, lx + 34, y - 6, 'axis', f' style="stroke:{curves[key][2]};stroke-opacity:1;stroke-width:4"'))
    b.append(text(lx + 44, y, lab, 'sm'))
svg('5.5.svg', 900, 545, b, 'Körnungslinien: eng, weit und intermittierend gestuft, Ablesen von d10, d30 und d60')

# =====================================================================
# 5.8 / 5.11 Konsistenzbalken
# =====================================================================
b = []
segs = [(40, 150, 'fest', '#ac8e68', .55), (150, 290, 'halbfest', '#ac8e68', .40), (290, 390, 'steif', '#ac8e68', .26),
        (390, 490, 'weich', '#64d2ff', .16), (490, 690, 'breiig', '#64d2ff', .28), (690, 860, 'flüssig', '#64d2ff', .42)]
BT, BB = 122, 182
for x1, x2, name, col, op in segs:
    b.append(rect(x1, BT, x2, BB, f' fill="{col}" fill-opacity="{op}" stroke="#2a2a2e" stroke-width="2"'))
    b.append(text((x1 + x2) / 2, (BT + BB) / 2 + 7, name, 'lb', 'middle'))
for x, sym, name in ((150, 'w_S', 'Schrumpfgrenze'), (290, 'w_P', 'Ausrollgrenze'), (690, 'w_L', 'Fließgrenze')):
    b.append(line(x, 92, x, BB + 14, 'axis', ' style="stroke-width:2.5;stroke-opacity:.9"'))
    b.append(text(x, 82, sym, 'lb it', 'middle'))
    b.append(text(x, 52, name, 'sm', 'middle'))
# bildsamer Bereich
b.append(rect(290, BT - 4, 690, BB + 4, ' fill="none" stroke="#ff9f0a" stroke-width="2" stroke-dasharray="6 5" rx="4"'))
# I_C-Skala
b.append(text(40, 226, 'I_C', 'lb or it'))
for x, lab in ((290, '1,0'), (390, '0,75'), (490, '0,5'), (690, '0')):
    b.append(line(x, BB, x, BB + 16, 'axis', ' style="stroke:#ff9f0a;stroke-opacity:1;stroke-width:2.5"'))
    b.append(text(x, 226, lab, 'lb or', 'middle'))
b.append(text(220, 226, '> 1', 'sm or', 'middle'))
b.append(text(775, 226, '< 0', 'sm or', 'middle'))
# Klammer I_P
b.append(f'<path d="M290,246 v10 H690 v-10" fill="none" stroke="#ff9f0a" stroke-width="2"/>')
b.append(text(490, 284, 'bildsamer Bereich: I_P = w_L − w_P', 'lb or', 'middle'))
# Pfeil Wassergehalt
b.append(f'<line x1="40" y1="318" x2="860" y2="318" stroke="#ebebf5" stroke-opacity=".7" stroke-width="2" marker-end="url(#ae)"/>')
b.append(text(450, 346, 'Wassergehalt w nimmt zu → Boden wird weicher, Tragfähigkeit nimmt ab', 'sm', 'middle'))
svg('5.11.svg', 900, 360, b, 'Konsistenzbalken: Zustandsformen, Zustandsgrenzen nach Atterberg und Konsistenzzahl')

# =====================================================================
# 5.12 Plastizitätsdiagramm
# =====================================================================
PX0, PX1, PY0, PY1 = 100, 860, 486, 96


def px(w):
    return PX0 + w / 100 * (PX1 - PX0)


def py(i):
    return PY0 - i / 60 * (PY0 - PY1)


def a_line(w):
    return 0.73 * (w - 20)


b = []
wA7 = 20 + 7 / 0.73
wA4 = 20 + 4 / 0.73
# Flächen: Ton oberhalb, Schluff unterhalb der A-Linie
b.append(poly([(px(10), py(7)), (px(wA7), py(7)), (px(100), py(a_line(100))), (px(100), py(60)), (px(10), py(60))],
              ' fill="#ff9f0a" fill-opacity=".07"'))
b.append(poly([(px(10), py(0)), (px(100), py(0)), (px(100), py(a_line(100))), (px(wA7), py(7)), (px(wA4), py(4)), (px(10), py(4))],
              ' fill="#64d2ff" fill-opacity=".06"'))
# Zwischenbereich I_P 4–7 %
b.append(poly([(px(10), py(4)), (px(wA4), py(4)), (px(wA7), py(7)), (px(10), py(7))], ' fill="url(#hatch)" stroke="#ebebf5" stroke-opacity=".35"'))
# Raster und Achsen
for w in range(0, 101, 10):
    b.append(line(px(w), PY1, px(w), PY0, 'grid'))
    b.append(text(px(w), PY0 + 22, str(w), 'tk', 'middle'))
for i in range(0, 61, 10):
    b.append(line(PX0, py(i), PX1, py(i), 'grid'))
    b.append(text(PX0 - 10, py(i) + 5, str(i), 'tk', 'end'))
b.append(line(PX0, PY1, PX0, PY0))
b.append(line(PX0, PY0, PX1, PY0))
b.append(text(PX0 - 48, (PY0 + PY1) / 2, 'Plastizitätszahl I_P [%]', 'ax', 'middle', rot=-90))
b.append(text((PX0 + PX1) / 2, PY0 + 52, 'Fließgrenze w_L [%]', 'ax', 'middle'))
# Grenzen w_L = 35 / 50 %
for w in (35, 50):
    b.append(line(px(w), PY1 - 34, px(w), PY0, 'dash', ' style="stroke-opacity:.75;stroke-width:2"'))
# Kopfzeile Plastizität
for w1, w2, lab in ((0, 35, 'leicht plastisch'), (35, 50, 'mittel'), (50, 100, 'ausgeprägt plastisch')):
    b.append(text((px(w1) + px(w2)) / 2, PY1 - 14, lab, 'sm', 'middle'))
# A-Linie
b.append(line(px(wA7), py(7), px(100), py(a_line(100)), 'axis', ' style="stroke:#ff9f0a;stroke-opacity:1;stroke-width:3.5"'))
ang = -math.degrees(math.atan((py(0) - py(0.73)) / (px(1) - px(0))))
xa = px(76)
ya = py(a_line(76)) - 12
b.append(text(xa, ya, 'A-Linie: I_P = 0,73 · (w_L − 20)', 'lb or', 'middle', rot=ang))
# Bodengruppen
for w, i, lab, cls in ((24, 14, 'TL', 'or'), (42.5, 26, 'TM', 'or'), (66, 47, 'TA', 'or'),
                       (32, 2.2, 'UL', 'bl'), (42.5, 7, 'UM', 'bl'), (76, 22, 'UA', 'bl')):
    b.append(text(px(w), py(i), lab, f'big {cls}', 'middle'))
b.append(text(px(17.6), py(4.9), 'UL–TL', 'tk', 'middle', extra=' style="font-size:13px;fill-opacity:.9"'))
# Legende Ton/Schluff
b.append(text(px(3), py(54), 'oberhalb der A-Linie: Ton (T)', 'sm or'))
b.append(text(px(3), py(49.5), 'unterhalb: Schluff (U)', 'sm bl'))
svg('5.12.svg', 900, 560, b, 'Plastizitätsdiagramm nach Casagrande mit A-Linie und Bodengruppen')

# =====================================================================
# 5.15 / 5.16 Dreiphasensystem
# =====================================================================
b = []
BX1, BX2 = 300, 470
L1, L2, W2, K2 = 50, 120, 220, 380  # Luft 50–120, Wasser 120–220, Feststoff 220–380
b.append(rect(BX1, L1, BX2, L2, ' fill="#ebebf5" fill-opacity=".08" stroke="#ebebf5" stroke-opacity=".6" stroke-width="2"'))
b.append(rect(BX1, L2, BX2, W2, ' fill="#64d2ff" fill-opacity=".28" stroke="#ebebf5" stroke-opacity=".6" stroke-width="2"'))
b.append(rect(BX1, W2, BX2, K2, ' fill="url(#grain)" stroke="#ebebf5" stroke-opacity=".6" stroke-width="2"'))
b.append(text((BX1 + BX2) / 2, (L1 + L2) / 2 + 7, 'Luft', 'lb', 'middle'))
b.append(text((BX1 + BX2) / 2, (L2 + W2) / 2 + 7, 'Wasser', 'lb', 'middle'))
b.append(text((BX1 + BX2) / 2, (W2 + K2) / 2 + 7, 'Feststoff', 'lb', 'middle'))
# Volumen links
b.append(text(BX1, 30, 'Volumen', 'sm', 'end'))
for y1, y2, lab in ((L1, L2, 'V_L'), (L2, W2, 'V_W'), (W2, K2, 'V_k')):
    b.append(text(BX1 - 14, (y1 + y2) / 2 + 7, lab, 'lb it', 'end'))
b.append(f'<line class="dim" x1="220" y1="{L1}" x2="220" y2="{W2}" marker-start="url(#ds)" marker-end="url(#de)"/>')
b.append(text(208, (L1 + W2) / 2 + 7, 'V_P', 'lb it or', 'end'))
b.append(text(208, (L1 + W2) / 2 + 30, 'Poren', 'sm', 'end'))
b.append(f'<line class="dim" x1="130" y1="{L1}" x2="130" y2="{K2}" marker-start="url(#ds)" marker-end="url(#de)"/>')
b.append(text(118, (L1 + K2) / 2 + 7, 'V', 'lb it', 'end'))
b.append(text(118, (L1 + K2) / 2 + 30, 'gesamt', 'sm', 'end'))
# Massen rechts
b.append(text(BX2, 30, 'Masse', 'sm'))
for y1, y2, lab in ((L1, L2, 'm ≈ 0'), (L2, W2, 'm_w'), (W2, K2, 'm_d')):
    b.append(text(BX2 + 14, (y1 + y2) / 2 + 7, lab, 'lb it'))
b.append(f'<line class="dim" x1="560" y1="{L2}" x2="560" y2="{K2}" marker-start="url(#ds)" marker-end="url(#de)"/>')
b.append(text(574, (L2 + K2) / 2 + 7, 'm', 'lb it'))
# Formeln
fx0 = 640
for k, (f, note) in enumerate((('n = V_P / V', 'Poren / Gesamt'), ('e = V_P / V_k', 'Poren / Feststoff'),
                               ('S_r = V_W / V_P', 'Wasser / Poren'), ('w = m_w / m_d', 'Wasser / Trockenmasse'))):
    y = 92 + k * 82
    b.append(text(fx0, y, f, 'lb it' + (' or' if k < 2 else '')))
    b.append(text(fx0, y + 24, note, 'sm'))
svg('5.15.svg', 900, 400, b, 'Dreiphasensystem Boden: Feststoff, Wasser und Luft mit Porenanteil, Porenzahl, Sättigungsgrad und Wassergehalt')

# =====================================================================
# 5.19 / 5.20 Proctorkurve
# =====================================================================
QX0, QX1, QY0, QY1 = 110, 860, 452, 56
W_MIN, W_MAX, R_MIN, R_MAX = 4, 20, 1.70, 2.06


def qx(w):
    return QX0 + (w - W_MIN) / (W_MAX - W_MIN) * (QX1 - QX0)


def qy(r):
    return QY0 - (r - R_MIN) / (R_MAX - R_MIN) * (QY0 - QY1)


def proctor(w):
    return 1.90 - 0.004 * (w - 11) ** 2


def saturation(w, rho_s=2.65):
    return rho_s / (1 + w / 100 * rho_s)


b = [line(QX0, QY1, QX0, QY0), line(QX0, QY0, QX1, QY0)]
b.append(text(QX0 + 12, QY1 + 6, 'Trockendichte ρ_d', 'ax'))
b.append(text(QX1, QY0 + 30, 'Wassergehalt w', 'ax', 'end'))
# Sättigungslinie
sat = [(qx(w / 10), qy(saturation(w / 10))) for w in range(112, 196)]
b.append(path(sat, '#64d2ff', 2.5, ' stroke-dasharray="10 6"'))
b.append(text(qx(13.3), qy(2.0), 'Sättigungslinie (S_r = 1)', 'sm bl'))
# Ausgleichsparabel und Messpunkte
curve = [(qx(w / 10), qy(proctor(w / 10))) for w in range(55, 166)]
b.append(path(curve, '#30d158', 4))
for w, r in ((7, 1.838), (9, 1.881), (11, 1.897), (13, 1.888), (15, 1.832)):
    b.append(f'<circle cx="{qx(w):.1f}" cy="{qy(r):.1f}" r="7" fill="#2a2a2e" stroke="#ebebf5" stroke-width="2.5"/>')
# Scheitel
b.append(path([(QX0, qy(1.90)), (qx(11), qy(1.90)), (qx(11), QY0)], '#ff9f0a', 2, ' stroke-dasharray="7 5"'))
b.append(f'<circle cx="{qx(11):.1f}" cy="{qy(1.90):.1f}" r="7" fill="#ff9f0a"/>')
b.append(text(QX0 - 8, qy(1.90) + 7, 'ρ_{Pr}', 'lb or it', 'end'))
b.append(text(qx(11), QY0 + 24, 'w_{Pr}', 'lb or it', 'middle'))
b.append(text(qx(11), qy(1.90) - 18, 'Scheitel = Proctordichte', 'sm or', 'middle'))
b.append(text(qx(7.2), qy(1.775), 'Ausgleichsparabel', 'sm gr'))
# trocken / nass
b.append(text(qx(5.3), qy(1.725), 'zu trocken: Körner reiben', 'sm'))
b.append(text(qx(18.6), qy(1.725), 'zu nass: Wasser nimmt Platz ein', 'sm', 'end'))
# Legende Messpunkte
b.append(f'<circle cx="{qx(16.4):.1f}" cy="{qy(1.958):.1f}" r="7" fill="#2a2a2e" stroke="#ebebf5" stroke-width="2.5"/>')
b.append(text(qx(16.4) + 16, qy(1.958) + 6, 'Messpunkte', 'sm'))
svg('5.19.svg', 900, 500, b, 'Proctorkurve: Trockendichte über Wassergehalt mit Scheitel, Messpunkten und Sättigungslinie')

# =====================================================================
# 5.21 Flache und steile Proctorkurve
# =====================================================================
RX0, RX1, RY0, RY1 = 110, 860, 440, 60
WM0, WM1, RM0, RM1 = 0, 24, 1.62, 2.12


def rx(w):
    return RX0 + (w - WM0) / (WM1 - WM0) * (RX1 - RX0)


def ry(r):
    return RY0 - (r - RM0) / (RM1 - RM0) * (RY0 - RY1)


def coarse(w):
    return 2.05 - 0.003 * (w - 8) ** 2


def fine(w):
    return 1.80 - 0.012 * (w - 17) ** 2


b = [line(RX0, RY1, RX0, RY0), line(RX0, RY0, RX1, RY0)]
b.append(text(RX0 + 12, RY1 + 6, 'Trockendichte ρ_d', 'ax'))
b.append(text(RX1, RY0 + 30, 'Wassergehalt w', 'ax', 'end'))
b.append(path([(rx(w / 10), ry(coarse(w / 10))) for w in range(15, 146)], '#30d158', 4))
b.append(path([(rx(w / 10), ry(fine(w / 10))) for w in range(140, 201)], '#bf5af2', 4))
for f, peak, w0, col, lab, side in ((coarse, 2.05, 8, '#30d158', 'groß', 'gr'), (fine, 1.80, 17, '#bf5af2', 'klein', 'pu')):
    target = 0.95 * peak
    half = math.sqrt((peak - target) / (0.003 if f is coarse else 0.012))
    wa, wb = w0 - half, w0 + half
    y = ry(target)
    b.append(line(rx(wa) - 6, y, rx(wb) + 6, y, 'dash', ' style="stroke-opacity:.8"'))
    b.append(f'<line x1="{rx(wa):.1f}" y1="{y + 26:.1f}" x2="{rx(wb):.1f}" y2="{y + 26:.1f}" stroke="#ff9f0a" stroke-width="2.5" marker-start="url(#os)" marker-end="url(#oe)"/>')
    b.append(line(rx(wa), y, rx(wa), y + 34, 'dash'))
    b.append(line(rx(wb), y, rx(wb), y + 34, 'dash'))
    b.append(text((rx(wa) + rx(wb)) / 2, y + 56, f'Δw {lab}', 'lb or', 'middle'))
b.append(text(rx(8), ry(2.05) - 16, 'grobkörnig: flache Kurve', 'lb gr', 'middle'))
b.append(text(rx(17), ry(1.80) - 16, 'feinkörnig: steile Kurve', 'lb pu', 'middle'))
b.append(line(RX1 - 330, RY1 + 30, RX1 - 290, RY1 + 30, 'dash', ' style="stroke-opacity:.8"'))
b.append(text(RX1 - 280, RY1 + 36, '0,95 · ρ_{Pr} (D_{Pr} = 0,95)', 'sm'))
b.append(text(RX1 - 280, RY1 + 64, 'Δw = erlaubter Wassergehalt', 'sm or'))
svg('5.21.svg', 900, 490, b, 'Proctorkurven grob- und feinkörniger Böden: zulässiger Wassergehaltsbereich bei 95 Prozent Verdichtungsgrad')

copy('5.11.svg', '5.8.svg')
copy('5.15.svg', '5.16.svg')
copy('5.19.svg', '5.20.svg')
