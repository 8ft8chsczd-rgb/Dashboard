# Skizzen für Geotechnik Kap. 3 (Erkundung des Baugrunds) – eigener Stil, älter als svgkit.py
# Aufruf: python3 tools/skizzen/geotechnik_kap03.py  → data/bilder/geotechnik/
import sys, os
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'data', 'bilder', 'geotechnik')

LBL = '#ebebf5'
STYLE = '''<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",Helvetica,Arial,sans-serif}
.t{font-size:24px;font-weight:600;fill:#ebebf5;fill-opacity:.88}
.v{font-size:27px;font-style:italic;fill:#ebebf5;paint-order:stroke;stroke:#2a2a2e;stroke-width:6px;stroke-linejoin:round}
.v tspan{font-style:normal;font-size:19px}
.za{fill:#ff9f0a;font-weight:700}
.s{font-size:17px;fill:#ebebf5;fill-opacity:.62;paint-order:stroke;stroke:#2a2a2e;stroke-width:5px;stroke-linejoin:round}
.gok{stroke:#c9b28f;stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.con{fill:#4a4a4f;stroke:#d1d1d6;stroke-width:2.5}
.wall{fill:#6c6c71;stroke:#d1d1d6;stroke-width:1.5}
.dim{stroke:#ebebf5;stroke-opacity:.8;stroke-width:2;fill:none}
.ext{stroke:#ebebf5;stroke-opacity:.45;stroke-width:1.5;stroke-dasharray:5 4;fill:none}
.zl{stroke:#ff9f0a;stroke-width:3;fill:none}
.zb{stroke:#ff9f0a;stroke-width:2;stroke-dasharray:9 6;fill:none;stroke-opacity:.85}
.gw{stroke:#64d2ff;stroke-width:2.5;fill:none}
.sep{stroke:#ebebf5;stroke-opacity:.08;stroke-width:1.5}
</style>'''

DEFS = '''<defs>
<pattern id="soil" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
<rect width="14" height="14" fill="#ac8e68" fill-opacity=".07"/><line x1="0" y1="0" x2="0" y2="14" stroke="#ac8e68" stroke-opacity=".38" stroke-width="2"/></pattern>
<pattern id="clay" width="26" height="13" patternUnits="userSpaceOnUse">
<rect width="26" height="13" fill="#8e8e93" fill-opacity=".1"/><line x1="3" y1="4" x2="15" y2="4" stroke="#aeaeb2" stroke-opacity=".45" stroke-width="2"/><line x1="16" y1="10.5" x2="25" y2="10.5" stroke="#aeaeb2" stroke-opacity=".45" stroke-width="2"/></pattern>
<pattern id="fill" width="11" height="11" patternUnits="userSpaceOnUse">
<rect width="11" height="11" fill="#ac8e68" fill-opacity=".2"/><circle cx="3" cy="3" r="1.6" fill="#c9b28f" fill-opacity=".55"/><circle cx="8.5" cy="8.5" r="1.6" fill="#c9b28f" fill-opacity=".55"/></pattern>
<pattern id="gravel" width="12" height="12" patternUnits="userSpaceOnUse">
<rect width="12" height="12" fill="#3c3c41"/><circle cx="3" cy="4" r="2" fill="#8e8e93" fill-opacity=".6"/><circle cx="9" cy="9" r="1.6" fill="#8e8e93" fill-opacity=".6"/></pattern>
<marker id="ds" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M10,1 L0,5 L10,9 z" fill="#ebebf5" fill-opacity=".8"/></marker>
<marker id="de" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#ebebf5" fill-opacity=".8"/></marker>
<marker id="zs" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M10,1 L0,5 L10,9 z" fill="#ff9f0a"/></marker>
<marker id="ze" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="15" markerHeight="15" markerUnits="userSpaceOnUse" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#ff9f0a"/></marker>
</defs>'''

def svg(name, w, h, body, title):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}">\n'
         f'<title>{title}</title>\n{STYLE}\n{DEFS}\n' + '\n'.join(body) + '\n</svg>\n')
    open(os.path.join(OUT, name), 'w', encoding='utf8').write(s)

def title(x, y, t): return f'<text class="t" x="{x}" y="{y}">{t}</text>'
def small(x, y, t, anchor='start'): return f'<text class="s" x="{x}" y="{y}" text-anchor="{anchor}">{t}</text>'
def var(x, y, main, sub=None, anchor='start', za=False):
    cls = 'v za' if za else 'v'
    s = f'<tspan dy="7">{sub}</tspan>' if sub else ''
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{main}{s}</text>'
def line(x1, y1, x2, y2, cls): return f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>'
def dim(x1, y1, x2, y2): return f'<line class="dim" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-start="url(#ds)" marker-end="url(#de)"/>'
def ext(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'ext')
def rect(x1, y1, x2, y2, cls='', extra=''):
    c = f' class="{cls}"' if cls else ''
    return f'<rect{c} x="{x1}" y="{y1}" width="{x2-x1}" height="{y2-y1}"{extra}/>'
def poly(pts, cls='', extra='', closed=True):
    tag = 'polygon' if closed else 'polyline'
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} points="{" ".join(f"{x},{y}" for x, y in pts)}"{extra}/>'
def za(x, y1, y2, bx1, bx2, lx, ly, anchor='start'):
    return '\n'.join([
        line(bx1, y2, bx2, y2, 'zb'),
        f'<line class="zl" x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" marker-start="url(#zs)" marker-end="url(#ze)"/>',
        var(lx, ly, 'z', 'a', anchor, za=True),
    ])
def gw(x1, x2, y, sx=None):
    out = [line(x1, y, x2, y, 'gw')]
    if sx is not None:
        out.append(f'<path class="gw" d="M{sx-10},{y-17} L{sx+10},{y-17} L{sx},{y-1} Z M{sx-8},{y+6} L{sx+8},{y+6} M{sx-4},{y+12} L{sx+4},{y+12}" stroke-width="2"/>')
    return '\n'.join(out)
def tint(x1, y1, x2, y2, clip=None):
    c = f' clip-path="url(#{clip})"' if clip else ''
    return f'<rect x="{x1}" y="{y1}" width="{x2-x1}" height="{y2-y1}" fill="#64d2ff" fill-opacity=".1"{c}/>'
def sep(x1, y1, x2, y2): return line(x1, y1, x2, y2, 'sep')

# ---------- 3.16 Fundamente und Platten ----------
b = []
# Einzel-/Streifenfundament
b += [title(24, 40, 'Einzel- / Streifenfundament'),
      rect(20, 110, 440, 440, extra=' fill="url(#soil)"'),
      line(20, 110, 440, 110, 'gok'),
      rect(215, 62, 245, 140, 'con'),
      rect(190, 140, 270, 168, 'con'),
      ext(190, 172, 190, 198), ext(270, 172, 270, 198), dim(190, 190, 270, 190),
      var(230, 224, 'b', 'F', 'middle'),
      ext(270, 168, 352, 168), small(182, 174, 'Gründungssohle', 'end'),
      za(335, 168, 408, 150, 362, 350, 300)]
# Plattengründung
b += [sep(450, 24, 450, 430),
      title(484, 40, 'Plattengründung'),
      rect(480, 110, 890, 440, extra=' fill="url(#soil)"'),
      line(480, 110, 890, 110, 'gok'),
      rect(600, 58, 760, 135, extra=' fill="#323236" stroke="#d1d1d6" stroke-width="2.5"'),
      *[rect(x, 74, x + 20, 92, extra=' fill="#64d2ff" fill-opacity=".22"') for x in (616, 652, 688, 724)],
      rect(590, 135, 770, 160, 'con'),
      ext(590, 164, 590, 190), ext(770, 164, 770, 190), dim(590, 182, 770, 182),
      var(680, 216, 'b', 'B', 'middle'),
      ext(770, 160, 852, 160),
      za(835, 160, 430, 575, 862, 820, 304, 'end')]
svg('3.16.svg', 900, 450, b, 'Erkundungstiefe unter Einzel- und Streifenfundamenten sowie Plattengründungen')

# ---------- 3.17 Erd- und Linienbauwerke ----------
b = []
# Damm
b += [title(24, 40, 'Damm'),
      rect(20, 180, 430, 290, extra=' fill="url(#soil)"'),
      poly([(95, 180), (170, 100), (280, 100), (355, 180)], extra=' fill="url(#fill)" stroke="#c9b28f" stroke-width="2.5" stroke-linejoin="round"'),
      line(20, 180, 430, 180, 'gok'),
      ext(170, 100, 58, 100), dim(70, 100, 70, 180), var(58, 150, 'h', None, 'end'),
      za(225, 180, 270, 150, 300, 240, 238)]
# Einschnitt
cut = [(470, 110), (565, 110), (625, 180), (725, 180), (785, 110), (880, 110)]
b += [sep(450, 24, 450, 590), title(474, 40, 'Einschnitt'),
      poly(cut + [(880, 290), (470, 290)], extra=' fill="url(#soil)"'),
      poly(cut, 'gok', closed=False),
      ext(725, 180, 828, 180), dim(815, 110, 815, 180), var(828, 156, 'h'),
      za(675, 180, 252, 610, 740, 690, 228)]
# Straße
b += [sep(20, 300, 880, 300), title(24, 340, 'Straße'),
      rect(20, 430, 430, 600, extra=' fill="url(#soil)"'),
      line(20, 430, 110, 430, 'gok'), line(340, 430, 430, 430, 'gok'),
      rect(110, 440, 340, 466, extra=' fill="url(#gravel)" stroke="#aeaeb2" stroke-width="1.5"'),
      rect(110, 430, 340, 440, extra=' fill="#7c7c80" stroke="#d1d1d6" stroke-width="1.5"'),
      small(118, 494, 'Aushubsohle'),
      za(290, 466, 556, 200, 362, 305, 522)]
# Graben
trench = [(470, 420), (645, 420), (645, 490), (715, 490), (715, 420), (880, 420)]
b += [title(474, 340, 'Graben'),
      poly(trench + [(880, 610), (470, 610)], extra=' fill="url(#soil)"'),
      poly(trench, 'gok', closed=False),
      '<circle cx="680" cy="474" r="13" fill="none" stroke="#d1d1d6" stroke-width="2.5"/>',
      ext(645, 416, 645, 388), ext(715, 416, 715, 388), dim(645, 398, 715, 398),
      var(680, 382, 'b', 'Ah', 'middle'),
      za(680, 490, 595, 610, 750, 695, 556)]
svg('3.17.svg', 900, 620, b, 'Erkundungstiefe bei Damm, Einschnitt, Straße und Graben')

# ---------- 3.18 Baugruben ----------
def pit(ox, gw_y, label):
    L, R = ox + 140, ox + 310
    soil_path = f'M{ox+20},110 H{ox+430} V480 H{ox+20} Z M{L},110 V230 H{R} V110 Z'
    cid = f'soil{ox}'
    out = [f'<clipPath id="{cid}"><path d="{soil_path}" clip-rule="evenodd"/></clipPath>',
           title(ox + 24, 40, label),
           f'<path d="{soil_path}" fill="url(#soil)" fill-rule="evenodd"/>',
           tint(ox + 20, gw_y, ox + 430, 480, cid),
           line(ox + 20, 110, L - 7, 110, 'gok'), line(R + 7, 110, ox + 430, 110, 'gok'),
           line(L, 230, R, 230, 'gok')]
    if gw_y < 230:  # GW über der Sohle: außen, innen abgesenkt
        out += [gw(ox + 20, L - 7, gw_y, ox + 62), gw(R + 7, ox + 430, gw_y)]
    else:
        out += [gw(ox + 20, ox + 430, gw_y, ox + 62)]
    out += [rect(L - 7, 100, L, 300, 'wall'), rect(R, 100, R + 7, 300, 'wall'),
            rect(L, 136, R, 143, 'wall'),
            ext(L, 110, L + 52, 110), dim(L + 30, 110, L + 30, 230), var(L + 44, 194, 'h'),
            ext(R + 7, 230, R + 54, 230), ext(R + 7, 300, R + 54, 300),
            dim(R + 40, 230, R + 40, 300), var(R + 52, 290 if gw_y > 230 else 276, 't')]
    if gw_y < 230:
        out += [dim(R + 40, gw_y, R + 40, 230), var(R + 52, 206, 'H')]
    out += [za(ox + 225, 230, 372, ox + 118, ox + 332, ox + 240, 318)]
    return out
b = pit(0, 252, 'Grundwasser unter der Sohle') + [sep(450, 24, 450, 480)] + pit(450, 160, 'Grundwasser über der Sohle')
svg('3.18.svg', 900, 500, b, 'Erkundungstiefe bei Baugruben, Grundwasser unter und über der Baugrubensohle')

# ---------- 3.19 Pfähle, Dichtwände, Hohlräume ----------
b = []
# Pfahlgründung
b += [title(24, 40, 'Pfahlgründung'),
      rect(20, 120, 300, 480, extra=' fill="url(#soil)"'),
      line(20, 120, 300, 120, 'gok'),
      *[rect(x - 9, 136, x + 9, 300, 'con') for x in (105, 160, 215)],
      rect(146, 66, 174, 106, 'con'),
      rect(85, 106, 235, 136, 'con'),
      ext(224, 300, 284, 300),
      ext(96, 304, 96, 330), ext(224, 304, 224, 330), dim(96, 322, 224, 322),
      var(160, 356, 'b', 'g', 'middle'),
      za(268, 300, 428, 86, 290, 254, 386, 'end'),
      small(86, 296, 'Pfahlfuß', 'end')]
# Dichtwand
b += [sep(320, 24, 320, 480), title(344, 40, 'Dichtwand'),
      rect(340, 120, 620, 250, extra=' fill="url(#soil)"'),
      rect(340, 250, 620, 480, extra=' fill="url(#clay)"'),
      tint(340, 160, 472, 250), tint(484, 205, 620, 250),
      line(340, 250, 620, 250, 'dim'),
      line(340, 120, 620, 120, 'gok'),
      gw(340, 472, 160, 382), gw(484, 620, 205, 590),
      rect(472, 106, 484, 300, 'wall'),
      small(350, 470, 'Grundwasserstauer'),
      za(552, 250, 332, 500, 612, 566, 304)]
# Tunnel
cx, cy, r = 800, 230, 54
hole = f'M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0 Z'
b += [sep(640, 24, 640, 480), title(664, 40, 'Tunnel'),
      f'<path d="M660,120 H940 V480 H660 Z {hole}" fill="url(#soil)" fill-rule="evenodd"/>',
      line(660, 120, 940, 120, 'gok'),
      f'<circle cx="{cx}" cy="{cy}" r="{r - 3}" fill="none" stroke="#d1d1d6" stroke-width="7"/>',
      dim(cx - r, cy + 10, cx + r, cy + 10),
      var(cx, cy - 6, 'b', 'Ab', 'middle'),
      za(cx, cy + r, 446, 720, 880, cx + 15, 380)]
svg('3.19.svg', 960, 500, b, 'Erkundungstiefe bei Pfahlgründungen, Dichtwänden und Tunneln')
print('ok')
