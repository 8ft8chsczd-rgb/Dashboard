"""Fügt die Fragen aus data/*.json zu fragen.json zusammen und prüft sie gegen die offiziellen Lösungsschablonen."""
import json, glob, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
keys = json.load(open(os.path.join(here, 'data', '_keys.json')))
KAP = {
 'STB': ['Entwurf & Trassierung','Querschnitt & Verkehrsanlagen','Oberbau & Frostschutz','Asphalt, Beton & Pflaster','Erdbau & Boden','Entwässerung','Vermessung & Berechnung','Baubetrieb & Recht'],
 'VE': ['Kanalisation & Entwässerungssysteme','Kanalbemessung & Hydraulik','Rohre, Schächte & Leitungsbau','Regenwasser & Versickerung','Abwasserbehandlung','Wasserversorgung','Vermessung & Berechnung','Baubetrieb & Recht'],
 'LSB': ['Pflanzen & Vegetation','Naturstein, Pflaster & Beläge','Wege, Plätze & Treppen','Mauern, Holz & Bauteile','Boden & Erdarbeiten','Spiel- & Freianlagen','Wasser & Entwässerung','Vermessung & Berechnung','Baubetrieb & Recht'],
 'WISO': ['Berufsausbildung','Arbeitsvertrag & Arbeitsrecht','Kündigung & Kündigungsschutz','Mitbestimmung & Tarifrecht','Sozialversicherung','Arbeitsschutz','Lohn, Steuern & Geld','Unternehmen & Rechtsformen','Wirtschaft & Markt','Verbraucher & Recht','Umwelt & Nachhaltigkeit'],
}
def termin(code):
    y = int(code[1:]) + 2000
    return f'Sommer {y}' if code[0] == 'S' else f'Winter {y}/{str(y+1)[2:]}'
out, err = [], []
for f in sorted(glob.glob(os.path.join(here, 'data', '[SW]*.json'))):
    name = os.path.basename(f)[:-5]            # z. B. S23-STB
    code, ber = name.split('-')
    key = keys.get(name)
    for q in json.load(open(f)):
        qid = f"{name}-{q['nr']:02d}"
        if len(q['antworten']) != 5: err.append(f'{qid}: {len(q["antworten"])} Antworten')
        if not 1 <= q['loesung'] <= 5: err.append(f'{qid}: Lösung {q["loesung"]}')
        if q['kapitel'] not in KAP[ber]: err.append(f'{qid}: Kapitel "{q["kapitel"]}" unbekannt')
        off = False
        if key:
            if key[q['nr'] - 1] != q['loesung']: err.append(f'{qid}: Lösung {q["loesung"]} ≠ Schablone {key[q["nr"]-1]}')
            off = True
        rec = {'id': qid, 'termin': termin(code), 'bereich': ber, 'nr': q['nr'], 'kapitel': q['kapitel'],
               'frage': q['frage'], 'antworten': q['antworten'], 'loesung': q['loesung'],
               'erklaerung': q.get('erklaerung', ''), 'offiziell': off}
        if q.get('tabelle'): rec['tabelle'] = q['tabelle']
        out.append(rec)
# identische Fragen aus mehreren Prüfungen zusammenführen
def norm(t): return re.sub(r'[^a-z0-9äöüß]', '', t.lower())
merged, seen = [], {}
for q in out:
    k = norm(q['frage']) + '|' + '|'.join(norm(a) for a in q['antworten'])
    if k in seen:
        m = seen[k]
        if m['loesung'] != q['loesung']: err.append(f"{q['id']} widerspricht {m['id']}")
        if q['offiziell'] and not m['offiziell']:
            q['auch'] = m.get('auch', []) + [m['termin']]; merged[merged.index(m)] = q; seen[k] = q
        else:
            m.setdefault('auch', []).append(q['termin'])
    else:
        seen[k] = q; merged.append(q)
out = merged
ids = [q['id'] for q in out]
if len(ids) != len(set(ids)): err.append('doppelte IDs')
if err:
    print('\n'.join(err)); sys.exit(1)
with open(os.path.join(here, 'fragen.json'), 'w') as fh:
    fh.write('[\n' + ',\n'.join(json.dumps(q, ensure_ascii=False, separators=(',', ':')) for q in out) + '\n]\n')
from collections import Counter
print(len(out), 'Fragen', dict(Counter(q['bereich'] for q in out)), 'offiziell:', sum(q['offiziell'] for q in out))
