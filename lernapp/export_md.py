"""Exportiert fragen.json als eine Markdown-Datei (Multiple Choice mit Checkboxen)."""
import ast, json, os
here = os.path.dirname(os.path.abspath(__file__))
# Kapitel-Reihenfolge je Bereich aus build.py lesen, ohne den Build auszuführen
src = ast.parse(open(os.path.join(here, 'build.py')).read())
KAP = next(ast.literal_eval(n.value) for n in src.body
           if isinstance(n, ast.Assign) and getattr(n.targets[0], 'id', '') == 'KAP')

BEREICHE = [('STB', 'Bereich a) Straßenbau'), ('VE', 'Bereich b) Ver- und Entsorgung'),
            ('LSB', 'Bereich c) Landschaftsbau'), ('WISO', 'Wirtschafts- und Sozialkunde')]

def sortkey(q):
    code = q['id'].split('-')[0]                     # z. B. W17
    return (KAP[q['bereich']].index(q['kapitel']), int(code[1:]), code[0] == 'W', q['nr'])

def tabelle(rows):
    out = ['| ' + ' | '.join(rows[0]) + ' |', '|' + '---|' * len(rows[0])]
    out += ['| ' + ' | '.join(r) + ' |' for r in rows[1:]]
    return '\n'.join(out)

fragen = json.load(open(os.path.join(here, 'fragen.json')))
md = ['# Bauzeichner/in (Tief-, Straßen- und Landschaftsbau) – Wissensfragen Abschlussprüfung', '',
      f'{len(fragen)} Fragen aus den IHK-Abschlussprüfungen Sommer 2014 bis Sommer 2024. '
      'Je Frage ist genau eine Antwort richtig und mit [x] markiert.', '']
for key, titel in BEREICHE:
    qs = sorted((q for q in fragen if q['bereich'] == key), key=sortkey)
    md += [f'# {titel}', '']
    for q in qs:
        md += [f"## {q['id']} – {q['kapitel']}", '', q['frage'].replace('\n', '  \n'), '']
        if q.get('tabelle'):
            md += [tabelle(q['tabelle']), '']
        md += [f"- [{'x' if i == q['loesung'] else ' '}] {a}" for i, a in enumerate(q['antworten'], 1)]
        quelle = q['termin'] + (' (offizielle IHK-Lösung)' if q['offiziell'] else '')
        if q.get('auch'):
            quelle += ' · auch in ' + ', '.join(q['auch'])
        md += ['', f"> **Erklärung:** {q['erklaerung']}", '>', f'> *Quelle: {quelle}*', '']

fn = os.path.join(here, 'Bauzeichner-Pruefungsfragen.md')
open(fn, 'w').write('\n'.join(md))
print(fn, len(fragen), 'Fragen', sum(l.startswith('## ') for l in md), 'Überschriften')
