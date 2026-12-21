#!/usr/bin/env node
// Import: wandelt die Markdown-Dateien eines Fachs (inhalte/<fach>/*.md) in die Fach-Datei data/<fach>.json um.
//
// Aufruf (im Projektordner):   node tools/import.mjs geotechnik
//
// Karteikarten-Dateien (erkannt an „**Vorderseite:**“):
//   ## Kapitel 1 – Einteilung
//   ### Karte 1.1 – Titel der Karte
//   **Vorderseite:** Frage …
//   **Rückseite:**
//   - Stichpunkt
//     → Folgerung
//   💡 Merkhilfe
//
// Quiz-Dateien (erkannt an „**F1 (MC)**“): Teil A mit den Fragen, Teil B mit den Lösungen.
//   **F1 (MC)** Frage            - a) … - d)      Lösung: **F1:** b) … · *Karte 1.1*
//   Typen: MC, MA, R/F, Lücke (________), Zuordnung (Tabelle oder Liste), Reihenfolge, Offen, Rechnen
//
// Klausur-Dateien (Dateiname klausur*.md oder „### Aufgabe 1 …“): Aufgabe + Musterlösung zum Aufdecken
//   ## Klausur WS 2023/24                       (optional: Gruppe; „## Kapitel 7 – …“ ordnet einem Kapitel zu)
//   ### Aufgabe 1 – Titel (8 Punkte)
//   Aufgabentext, Teilaufgaben a) b) …
//   **Lösung:** …                               (auch „**Musterlösung:**“, „**Lösungsweg:**“)
//   *Karte 7.4*                                 (optional: Verweis auf Karteikarten)
//
// Prüfungsfragen-Kataloge (erkannt an „- [x]“): Lernen wie bei der Führerschein-Theorie
//   # Bereich a) Straßenbau                     (Bereich; die erste Überschrift ist der Titel)
//   ## S14-STB-06 – Entwurf & Trassierung        (Nummer – Thema)
//   Fragetext (auch Tabellen, Aufzählungen mit „–“)
//   - [ ] falsche Antwort   - [x] richtige Antwort
//   > **Erklärung:** …
//   > *Quelle: Sommer 2014*
//   Skizzen: data/bilder/<fach>/<Nummer>.svg zur Frage, <Nummer>-loesung.svg zur Erklärung
//
// Skizzen: data/bilder/<fach>/<Kartennummer>.svg|png|jpg|webp (z. B. 3.16.svg) kommt oben auf die Rückseite,
// <Nummer>-vorne.* auf die Vorderseite. Ohne Datei bleibt ein Platzhalter „*(oben Skizze: …)*“ als Hinweis stehen.
//
// Name, Icon, Farbe und Beschreibung in einer vorhandenen Fach-Datei bleiben erhalten.

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const subjectId = process.argv[2];
if (!subjectId) {
  console.error('Aufruf: node tools/import.mjs <fach>   (liest inhalte/<fach>/*.md, schreibt data/<fach>.json)');
  process.exit(1);
}
const srcDir = path.join(root, 'inhalte', subjectId);
const outFile = path.join(root, 'data', `${subjectId}.json`);
const imgDir = path.join(root, 'data', 'bilder', subjectId);
const warnings = [];

// ---------- Text ----------

// Unicode-Tiefstellung (zₐ, Eᵥ₁) → z_{a}, E_{v1} (Zeichen wie ᵥ fehlen in vielen Schriften)
const SUB = {
  'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₚ': 'p',
  'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j', 'ᵣ': 'r', 'ᵤ': 'u', 'ᵥ': 'v', 'ᵦ': 'β', 'ᵧ': 'γ', 'ᵨ': 'ρ',
  'ᵩ': 'φ', 'ᵪ': 'χ', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7',
  '₈': '8', '₉': '9', '₊': '+', '₋': '−', '₌': '=', '₍': '(', '₎': ')',
};
const SUB_CHARS = Object.keys(SUB).join('');
const SUB_RUN = new RegExp(`([^\\s${SUB_CHARS}])([${SUB_CHARS}]+)`, 'gu');
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// „bF, bB, DF stehen für b_F, b_B, D_F.“ im Kopf einer Datei → Abkürzungen mit Index
function parseAbbreviations(lines) {
  const map = [];
  for (const line of lines) {
    const m = line.match(/([^;:()]*?)\s+stehen\s+für\s+([^.]*)/i);
    if (!m) continue;
    const from = m[1].split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    const to = m[2].split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    if (from.length !== to.length) continue;
    from.forEach((f, i) => { if (/^\S+$/.test(f) && f !== to[i]) map.push([f, to[i]]); });
  }
  return map;
}
let abbreviations = [];

function clean(text) {
  let t = String(text).replace(SUB_RUN, (_, base, run) => `${base}_{${[...run].map((ch) => SUB[ch]).join('')}}`);
  for (const [from, to] of abbreviations) {
    t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(from)}(?![\\p{L}\\p{N}_])`, 'gu'), to);
  }
  // b_Ah → b_{Ah}, m_d,sed → m_{d,sed}; R^(2/3) → R^{2/3}
  return t.replace(/(\p{L})_([\p{L}\p{Nd}]+(?:,[\p{L}\p{Nd}]+)*)/gu, '$1_{$2}')
    .replace(/\^\(([^()]+)\)/g, '^{$1}');
}

function trimBlock(lines) {
  const l = [...lines];
  while (l.length && !l[0].trim()) l.shift();
  while (l.length && !l[l.length - 1].trim()) l.pop();
  return l.join('\n').replace(/\n{3,}/g, '\n\n');
}

function chapterOf(line) {
  let m = line.match(/^##\s+(?:Kapitel|Kap\.?)\s*(\d+)\s*[–—:-]\s*(.+?)\s*$/);
  if (m) return `Kap. ${m[1]} – ${m[2]}`;
  m = line.match(/^##\s+(.+?)\s*$/);
  return m ? m[1] : null;
}

// ---------- Karteikarten ----------

const IMG_EXT = ['svg', 'png', 'jpg', 'jpeg', 'webp'];
function findImage(base) {
  for (const ext of IMG_EXT) {
    if (fs.existsSync(path.join(imgDir, `${base}.${ext}`))) return `bilder/${subjectId}/${base}.${ext}`;
  }
  return null;
}
const SKETCH = /\*\(\s*((?:oben|unten)?\s*Skizze\b[^)]*)\)\*/i;
const MD_IMAGE = /!\[[^\]]*\]\(([^)\s]+)\)/;

function parseCards(lines, chapters) {
  const raw = [];
  let chapter = null;
  let card = null;
  let field = null;
  for (const line of lines) {
    let m;
    const ch = /^##\s/.test(line) ? chapterOf(line) : null;
    if (ch) {
      chapter = ch;
      if (!chapters.includes(ch)) chapters.push(ch);
      card = null;
    } else if ((m = line.match(/^###\s+(?:Karte\s+)?(\d+(?:\.\d+)*[a-z]?)\s*[–—:-]\s*(.+?)\s*$/i))) {
      card = { nr: m[1], title: m[2], topic: chapter, front: [], back: [] };
      raw.push(card);
      field = null;
    } else if ((m = line.match(/^###\s+(.+?)\s*$/))) {
      card = { nr: '', title: m[1], topic: chapter, front: [], back: [] };
      raw.push(card);
      field = null;
    } else if (/^\s*-{3,}\s*$/.test(line) || /^#\s/.test(line)) {
      field = null;
    } else if (card && (m = line.match(/^\*\*Vorderseite:?\*\*:?\s*(.*)$/i))) {
      field = 'front';
      card.front.push(m[1]);
    } else if (card && (m = line.match(/^\*\*Rückseite:?\*\*:?\s*(.*)$/i))) {
      field = 'back';
      card.back.push(m[1]);
    } else if (card && field) {
      card[field].push(line);
    }
  }

  const cards = [];
  for (const c of raw) {
    const out = { id: c.nr || undefined, nr: c.nr || undefined, title: clean(c.title), topic: c.topic || undefined };
    const label = c.nr ? `Karte ${c.nr}` : `„${c.title}“`;
    for (const side of ['front', 'back']) {
      let text = trimBlock(c[side]);
      let image = null;
      const md = text.match(MD_IMAGE);
      if (md) { image = md[1]; text = text.replace(MD_IMAGE, ''); }
      image = image || (c.nr ? findImage(side === 'front' ? `${c.nr}-vorne` : c.nr) : null);
      const sketch = text.match(SKETCH);
      if (sketch) {
        if (image) text = text.replace(SKETCH, '');
        else warnings.push(`${label}: Skizze fehlt (${sketch[1].trim()})`);
      }
      out[side] = clean(trimBlock(text.split('\n')));
      if (image) out[side === 'front' ? 'frontImage' : 'backImage'] = image;
    }
    if (!out.front && !out.frontImage) warnings.push(`${label}: Vorderseite fehlt – übersprungen`);
    else if (!out.back && !out.backImage) warnings.push(`${label}: Rückseite fehlt – übersprungen`);
    else cards.push(JSON.parse(JSON.stringify(out)));
  }
  return cards;
}

// ---------- Quiz ----------

const cells = (row) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
const labelled = (s) => { const m = String(s).match(/^([A-Za-z]|\d+)\)\s*(.*)$/); return m ? { label: m[1], text: m[2] } : { label: null, text: s }; };
const letterIdx = (l) => l.toLowerCase().charCodeAt(0) - 97;
const isOptionLine = (l) => /^\s*[-*]\s+(?:[A-Za-z]|\d+)\)\s/.test(l);
const isTableLine = (l) => /^\s*\|/.test(l);
const capitalize = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);

// „b) Geotechnik“ / „a), c), d). Erklärung …“ / „a, b, d, e. Erklärung …“ → Buchstaben + Erklärung
function splitLetters(sol) {
  const [head, ...rest] = sol.split(/(?<!(?:^|\s)\p{L})\.\s+(?=\p{Lu})/u);
  let letters = [...head.matchAll(/(?:^|[\s,(])([a-j])\)/g)].map((m) => m[1]);
  if (!letters.length) {
    // „a, b, d, e. Erklärung …“
    const m = sol.match(/^\s*([a-j](?:\s*,\s*[a-j])*)(?:\.\s*|\s*$)([\s\S]*)$/);
    if (m) return { letters: m[1].split(/\s*,\s*/), explanation: m[2].trim() };
  }
  return { letters, explanation: rest.join('. ').trim() };
}

function parseNumber(s) { return Number(String(s).replace(/\s/g, '').replace('−', '-').replace(',', '.')); }

const flex = (t) => t.trim().split(/\s+/).filter(Boolean).map(escapeRe).join('\\s*');
// letzte Wörter vor einer Lücke („σ = “ → „σ =“, „ist die “ → „die“)
const tail = (t) => { const tok = t.trim().split(/\s+/); return tok.slice(/^[=≈<>≤≥]$/.test(tok[tok.length - 1]) ? -2 : -1).join(' '); };

// Lückentext, dessen Lösung die ganze Formel wiederholt („CU = d₆₀ / d₁₀; CC = …“):
// Lücken anhand der Zeichen davor/danach in der Lösung wiederfinden
function alignCloze(parts, sol) {
  // 1. Versuch: Die Lösung wiederholt den Satz wörtlich („Ton < 0,002 mm · Schluff 0,002–0,063 mm …“)
  const endSeg = parts[parts.length - 1];
  const exact = parts.slice(0, -1).map((seg) => `${seg.trim() ? `\\s*${flex(seg)}\\s*` : '\\s*'}(.+?)`).join('')
    + (endSeg.trim() && !/^[\s.;,:!?]+$/.test(endSeg) ? `\\s*${flex(endSeg)}` : '(?=\\s*[;.,(]|\\s*$)');
  const m1 = sol.match(new RegExp(exact, 'u'));
  if (m1) return m1.slice(1).map((x) => x.trim());
  // 2. Versuch: nur die Zeichen direkt vor/nach den Lücken (Formeln wie „CU = d₆₀ / d₁₀; CC = …“)
  const words = (t) => /\p{L}{2,}/u.test(t);
  const lead = (t) => (t.match(/^\s*([²³)\]·/×+−]+)/) || [null, ''])[1];
  const END = '(?=\\s*[;.,(]|\\s*$)';
  let re = '';
  parts.forEach((seg, k) => {
    const last = k === parts.length - 1;
    if (k === 0) re += words(seg) ? `${flex(tail(seg))}\\s*` : (seg.trim() ? `${flex(seg)}\\s*` : '');
    else if (last) re += !seg.trim() || /^[\s.;,:!?]+$/.test(seg) || words(seg) ? `${lead(seg) ? `\\s*${flex(lead(seg))}` : ''}${END}` : `\\s*${flex(seg)}`;
    else re += words(seg) ? `${lead(seg) ? `\\s*${flex(lead(seg))}` : ''}\\s*(?:[;,.]|\\bund\\b|\\bsowie\\b).*?${flex(tail(seg))}\\s*` : `\\s*${flex(seg)}\\s*`;
    if (!last) re += '(.+?)';
  });
  const m = sol.match(new RegExp(re, 'u'));
  return m ? m.slice(1).map((x) => x.trim()) : null;
}

// 3. Versuch: Ein Lösungsteil füllt mehrere Lücken („σ = ___ + ___“ mit Lösung „σ = σ' + u; …“)
function alignByParts(parts, answers) {
  const gaps = parts.length - 1;
  const out = [];
  let k = 0;
  for (let i = 0; i < answers.length; i++) {
    const a = answers[i];
    const left = answers.length - i - 1;
    let n = gaps - k - left;
    // „c' + σ' · tan φ' (bzw. cᵤ + σ · tan φᵤ)“ → Alternative je Lücke
    const alt = a.match(/^(.*?)\s*\((?:bzw\.|oder)\s+(.+)\)\s*$/);
    for (; n > 1; n--) {
      const inner = parts.slice(k + 1, k + n);
      if (inner.some((s) => !s.trim() || /\p{L}{2,}/u.test(s.replace(/\b(?:tan|sin|cos|cot|ln|log|exp)\b/g, '')))) continue;
      const pre = parts[k].trim() ? `(?:${flex(tail(parts[k]))}\\s*)?` : '';
      const re = new RegExp(`^\\s*${pre}${inner.map((s) => `(.+?)\\s*${flex(s)}\\s*`).join('')}(.+?)\\s*$`, 'u');
      const m = (alt ? alt[1] : a).match(re);
      if (m) {
        const m2 = alt && alt[2].match(re);
        out.push(...m.slice(1).map((x, j) => (m2 && m2[j + 1].trim() !== x.trim() ? `${x.trim()}|${m2[j + 1].trim()}` : x.trim())));
        break;
      }
    }
    if (n < 1) return null;
    if (n === 1) out.push(a);
    k += n;
  }
  return k === gaps ? out : null;
}

// „Mindestens Güteklasse ___“ mit Lösung „Güteklasse 2“ → „2“
function stripContext(answer, before) {
  const w = before.trim().split(/\s+/).pop() ?? '';
  if (w.length < 3 || !/^\p{L}+$/u.test(w)) return answer;
  const re = new RegExp(`^${escapeRe(w)}\\s+(?=\\S)`, 'iu');
  return answer.replace(re, '');
}

// Einordnungen in Rechenaufgaben („→ weit gestuft“) werden zur Auswahl zum Antippen
const SCALES = [
  { name: 'Stufung', options: ['eng gestuft', 'weit gestuft', 'intermittierend gestuft'] },
  { name: 'Konsistenz', options: ['flüssig', 'breiig', 'weich', 'steif', 'halbfest', 'fest'] },
  { name: 'Lagerung', options: ['locker', 'mitteldicht', 'dicht'] },
  { name: 'Anforderung', options: ['erfüllt', 'nicht erfüllt'] },
  { name: 'Eignung', options: ['geeignet', 'ungeeignet'] },
  { name: 'Bodenart', options: ['nichtbindig', 'bindig', 'organisch'] },
  { name: 'Kurzzeichen', options: ['GE', 'GW', 'GI', 'SE', 'SW', 'SI'] },
];
function scaleOf(text) {
  const t = text.toLowerCase().replace(/^(?:noch|eher|gerade noch)\s+/, '').trim();
  for (const sc of SCALES) {
    const hit = sc.options.find((o) => o.toLowerCase() === t);
    if (hit) return { ...sc, answer: hit };
  }
  return null;
}

const UNIT = '(kN\\/m³|kN\\/m²|kN\\/m|MN\\/m²|MN\\/m³|g\\/cm³|t\\/m³|m\\/s|mm\\/min|mm\\/h|mm|cm|m|kN|MN|kPa|MPa|%|°C|°)';
// Zahl mit Vorzeichen („−0,00125“) und Tausender-Leerzeichen („10 000“)
const NUM = '((?<![\\d,.])[−-]?\\d{1,3}(?:[ \\u00A0\\u202F]\\d{3})+(?:,\\d+)?|(?<![\\d,.])[−-]?\\d+(?:,\\d+)?)';
// Umrechenbare Einheiten: „10 000 kN/m² = 10 MN/m²“ → beides gilt
const CONVERT = { 'kN/m²': ['p', 1], kPa: ['p', 1], 'MN/m²': ['p', 1000], MPa: ['p', 1000], mm: ['l', 0.001], cm: ['l', 0.01], m: ['l', 1] };
const sameQuantity = (v1, u1, v2, u2) => CONVERT[u1] && CONVERT[u2] && u1 !== u2 && CONVERT[u1][0] === CONVERT[u2][0]
  && Math.abs(v1 * CONVERT[u1][1] - v2 * CONVERT[u2][1]) <= 1e-9 * Math.max(1, Math.abs(v2 * CONVERT[u2][1]));

// Ergebnisse einer Rechenaufgabe: fett gedruckte Werte der Lösung, beschriftet mit Teilaufgabe und Formelzeichen
function calcFields(sol) {
  const fields = [];
  for (const line of sol.split('\n')) {
    let boldSub = '';
    const lineFields = [];
    const afterUnits = new Set();
    for (const m of line.matchAll(/\*\*(.+?)\*\*/g)) {
      const b = m[1].trim();
      const before = line.slice(0, m.index);
      const unitAfter = (line.slice(m.index + m[0].length).match(new RegExp(`^\\s*${UNIT}(?![\\p{L}])`, 'u')) || [])[1];
      if (/^[A-Za-z][):]$/.test(b)) { boldSub = b; continue; } // „**A:**“ = Teilaufgabe A
      const marks = [...before.matchAll(/(?:^|[\s(-])([a-z])\)\s/g)];
      const sub = marks.length ? `${marks[marks.length - 1][1]})` : boldSub;
      const range = b.match(new RegExp(`^([\\d,]+)\\s*${UNIT}?\\s*<\\s*(.+?)\\s*<\\s*([\\d,]+)\\s*${UNIT}?$`));
      if (range) {
        lineFields.push({ label: `${sub ? `${sub} ` : ''}${range[3]} >`, value: parseNumber(range[1]), unit: range[2] || range[5] });
        lineFields.push({ label: `${sub ? `${sub} ` : ''}${range[3]} <`, value: parseNumber(range[4]), unit: range[5] || range[2] });
        continue;
      }
      const scale = scaleOf(b);
      if (scale) {
        const ctx = [...before.matchAll(/(\p{L}{2,}[\p{L}-]*):/gu)].pop();
        lineFields.push({ label: `${sub ? `${sub} ` : ''}${ctx ? `${ctx[1]}: ` : ''}${scale.name}`, options: scale.options, answer: scale.answer });
        continue;
      }
      const nums = [...b.matchAll(new RegExp(`${NUM}\\s*${UNIT}?`, 'gu'))];
      if (!nums.length) continue;
      const lastNum = nums[nums.length - 1];
      const value = parseNumber(lastNum[1]);
      const unit = lastNum[2] || unitAfter;
      // „0,25 = 25 %“ bzw. „10 000 kN/m² = 10 MN/m²“ → beides gilt
      const alt = nums.slice(0, -1).filter((n) => (unit === '%'
        ? Math.abs(parseNumber(n[1]) * 100 - value) < 1e-6
        : sameQuantity(parseNumber(n[1]), n[2], value, unit))).map((n) => parseNumber(n[1]));
      const seg = before.split(/[;→]/).pop().replace(/^[\s\-*]*(?:\*\*)?(?:[a-zA-Z][):])?(?:\*\*)?\s*/, '');
      // Formelzeichen: im fetten Text selbst, direkt davor („Δσ = 50, Δu = **50**“) oder am Satzanfang
      const near = seg.replace(/\*\*/g, '').match(/((?:(?:max|min)\s+)?[^\s\d=≈≥≤<>,·/()+−-][^\s=≈≥≤<>,]*)\s*([=≈≥≤])\s*$/);
      const head = before.replace(/\*\*/g, '').split(/,\s|[;→]/).pop().replace(/^[\s\-*]*(?:[a-zA-Z][):])?\s*/, '')
        .match(/^((?:max|min)\s+)?([^\s\d=≈≥≤<>(),·/+−-][^\s=≈≥≤<>(),]*)(?=\s*(?:\(|=|≈))/);
      const lhs = b.match(/^([^\s\d=≈≥≤<>,][^\s=≈≥≤<>]*)\s*([=≈≥≤])/)
        || (near && !new RegExp(`^${UNIT}$`).test(near[1]) ? near : null)
        || seg.match(/^([^\s=≈≥≤<>]+)\s*([=≈])/)
        || (head ? [null, `${head[1] ?? ''}${head[2]}`, '='] : []);
      const words = !lhs[1] && before.replace(/\*\*/g, '').split(/[,;:→]/).pop().replace(/\b(?:ca|etwa|rund|ungefähr)\.?\s*$/i, '').trim();
      if (words && /^\p{L}[\p{L}\s-]{2,30}$/u.test(words) && words.split(/\s+/).length <= 3) {
        lineFields.push({ label: `${sub ? `${sub} ` : ''}${words}`, value, unit });
        continue;
      }
      const op = lhs[2] === '≥' || lhs[2] === '≤' ? lhs[2] : '=';
      if (!lastNum[2] && unitAfter) afterUnits.add(unitAfter);
      // Grenzwerte („D_Pr ≥ 98 %“, „zₐ ≥ 10 m“) kommen aus Tabellen/Regeln → genau, ohne Rundungstoleranz
      lineFields.push({ label: `${sub ? `${sub} ` : ''}${lhs[1] || 'Ergebnis'} ${op}`, value, unit, alt: alt.length ? alt : undefined, tol: op === '=' ? undefined : 0.001 });
    }
    // „Δu = **50**, Δσ' = **0** kN/m²“ → Einheit hinter dem letzten Wert gilt für die ganze Zeile
    if (afterUnits.size === 1) lineFields.forEach((f) => { if (f.value !== undefined && !f.unit) f.unit = [...afterUnits][0]; });
    fields.push(...lineFields);
  }
  return fields;
}

function quizItem(q, sol, warn, idPrefix) {
  const list = q.lines.filter(isOptionLine).map((l) => labelled(l.replace(/^\s*[-*]\s+/, '')));
  const table = q.lines.filter(isTableLine).filter((l) => !/^\s*\|[\s|:-]+\|\s*$/.test(l)).map(cells);
  let ref;
  sol = sol.replace(/\s*·\s*\*([^*]+)\*\s*$/, (_, r) => { ref = r.trim(); return ''; }).trim();
  const full = trimBlock(q.lines); // Frage mit Tabellen und Teilaufgaben
  const withoutOptions = trimBlock(q.lines.filter((l) => !isOptionLine(l)));
  const base = { id: `${idPrefix}${q.nr}`, topic: q.topic || undefined, ref };
  let kind = q.kind.toLowerCase().replace(/\s/g, '');
  const KINDS = ['mc', 'ma', 'r/f', 'rf', 'lücke', 'luecke', 'zuordnung', 'reihenfolge', 'rechnen', 'anwenden', 'offen'];
  if (!KINDS.includes(kind) && kind.includes('/')) kind = kind.split('/').find((k) => KINDS.includes(k)) ?? kind;

  if (kind === 'mc' || kind === 'ma') {
    const { letters, explanation } = splitLetters(sol);
    if (!letters.length) return warn('keine Lösungsbuchstaben gefunden');
    return { ...base, question: withoutOptions, options: list.map((o) => o.text), correct: letters.map((l) => l.toUpperCase()), multi: kind === 'ma' || undefined, explanation: explanation || undefined };
  }
  if (kind === 'r/f' || kind === 'rf') {
    const m = sol.match(/^(richtig|falsch)\b[.!:,]?\s*([\s\S]*)$/i);
    if (!m) return warn('„Richtig“ oder „Falsch“ fehlt in der Lösung');
    const statement = full.replace(/^\s*[„"“]\s*([\s\S]*?)\s*[“"”]\s*$/, '$1');
    return { ...base, question: statement, correct: /^richtig$/i.test(m[1]), explanation: capitalize(m[2].trim()) || undefined };
  }
  if (kind === 'lücke' || kind === 'luecke') {
    const parts = full.split(/_{3,}/);
    let answers = sol.split(/\s*;\s*/).map((a) => a.trim()).filter(Boolean);
    if (parts.length - 1 !== answers.length) answers = alignCloze(parts, sol) || alignByParts(parts, answers) || answers;
    if (parts.length - 1 !== answers.length) return warn(`${parts.length - 1} Lücken, aber ${answers.length} Lösungen`);
    let text = parts[0];
    answers.forEach((a, k) => {
      const after = parts[k + 1];
      // „________ m“ mit Lösung „20–40 m“ → Einheit steht schon im Text
      const u = a.match(/^(.*\S)\s+(\S+)$/);
      let ans = stripContext(u && after.trimStart().startsWith(u[2]) && !/\p{L}/u.test(after.trimStart()[u[2].length] ?? '') ? u[1] : a, parts[k]);
      // „Porenwasserüberdrucks Δu“ → auch ohne Formelzeichen richtig
      const sym = ans.match(/^(.*\p{L}{3,}.*?)\s+[ΔδΣσγεντμφρ]\S*$/u);
      if (sym && !ans.includes('|')) ans = `${ans}|${sym[1]}`;
      text += `{{${ans}}}${after}`;
    });
    // „c' + σ' · tan φ' (bzw. cᵤ + σ · tan φᵤ)“ → Alternative als Hinweis zeigen
    const alt = answers.some((a) => a.includes('|')) && sol.match(/\((?:bzw\.|oder)\s+([^)]+)\)\s*$/);
    return { ...base, type: 'cloze', question: text, explanation: alt ? `Auch richtig: ${alt[1]}` : undefined };
  }
  if (kind === 'zuordnung') {
    const question = trimBlock(q.lines.filter((l) => !isOptionLine(l) && !isTableLine(l)));
    if (table.length > 1) {
      const [head, ...rows] = table;
      const items = rows.map((r) => labelled(r[0]));
      const columns = head.slice(1).map((title, c) => ({
        title, choices: rows.map((r) => labelled(r[c + 1]).text), labels: rows.map((r) => labelled(r[c + 1]).label), answers: [],
      }));
      // „1–B, 2–C“ oder „A–2, B–3“ oder „1–C–Y“
      for (const m of sol.matchAll(/([A-Z]|\d+)\s*[–-]\s*([A-Z]|\d+)(?:\s*[–-]\s*([A-Z]|\d+))?/g)) {
        const row = items.findIndex((it) => it.label === m[1]);
        if (row < 0) continue;
        [m[2], m[3]].forEach((l, c) => { if (l && columns[c]) columns[c].answers[row] = l; });
      }
      if (columns.some((c) => c.answers.filter(Boolean).length !== items.length)) return warn('Zuordnung unvollständig');
      // „Klasse 1, 2, 3“ mit Antworten „1) … 2) …“ wäre verwechselbar → Antworten mit Buchstaben
      const numericItems = items.some((it) => /^\d+$/.test(it.text.trim()));
      if (numericItems) {
        for (const c of columns) {
          if (!c.labels.every((l) => /^\d+$/.test(l ?? ''))) continue;
          const letters = c.labels.map((_, k) => 'ABCDEFGHIJ'[k]);
          c.answers = c.answers.map((a) => letters[c.labels.indexOf(a)]);
          c.labels = letters;
        }
      }
      const itemText = (it) => (/^\d+$/.test(it.text.trim()) ? `${head[0]} ${it.text.trim()}` : it.text);
      // Text nach den Paaren („A–2, B–3 (Sofortsetzung → nichtbindig …)“) wird zur Erklärung
      const rest = sol.replace(/^\s*(?:(?:[A-Z]|\d+)\s*[–-]\s*(?:[A-Z]|\d+)(?:\s*[–-]\s*(?:[A-Z]|\d+))?\s*[,;]?\s*)+/, '')
        .replace(/^[\s.;,]+/, '').replace(/^\(([\s\S]*)\)\.?$/, '$1').trim();
      // stehen die Erklärungen zwischen den Paaren („A–2 (steil), B–3 (flach)“), bleibt es bei den Paaren
      const interleaved = /(?:^|[\s,;(])(?:[A-Z]|\d+)\s*[–-]\s*(?:[A-Z]|\d+)(?:\s*[–-]\s*(?:[A-Z]|\d+))?(?=[\s,;.)]|$)/.test(rest);
      return { ...base, type: 'match', question, items: items.map(itemText), columns, explanation: (!interleaved && capitalize(rest)) || undefined };
    }
    // Liste a) … mit Kategorien: „a) GK 1, b) GK 2“ oder „direkt: a), c); indirekt: b)“
    const cats = [];
    const answers = [];
    const byCat = [...sol.matchAll(/([^:;,]+?):\s*((?:[a-z]\)\s*,?\s*)+)/g)];
    if (byCat.length) {
      for (const m of byCat) {
        const cat = m[1].trim();
        if (!cats.includes(cat)) cats.push(cat);
        for (const l of m[2].matchAll(/([a-z])\)/g)) answers[letterIdx(l[1])] = cat;
      }
    } else {
      for (const m of sol.matchAll(/([a-z])\)\s*([^,;]+)/g)) {
        const cat = m[2].trim();
        if (!cats.includes(cat)) cats.push(cat);
        answers[letterIdx(m[1])] = cat;
      }
    }
    if (answers.filter(Boolean).length !== list.length) return warn('Zuordnung unvollständig');
    return { ...base, type: 'match', question, items: list.map((i) => i.text), columns: [{ choices: cats, answers }] };
  }
  if (kind === 'reihenfolge') {
    if (list.length) {
      const order = [...sol.matchAll(/\b([A-Z])\b/g)].map((m) => m[1]);
      if (order.length !== list.length) return warn('Reihenfolge unvollständig');
      return { ...base, type: 'order', question: withoutOptions, items: list.map((i) => i.text), labels: list.map((i) => i.label), answer: order };
    }
    // Aufzählung „- Schritt“ mit nummerierter Lösung „1. Schritt“
    const BULLET = /^\s*[-*]\s+(\S.*)$/;
    const bullets = q.lines.map((l) => l.match(BULLET)).filter(Boolean).map((m) => m[1].trim());
    if (bullets.length >= 2) {
      const norm = (t) => clean(t).replace(/\s+/g, ' ').replace(/[.;]$/, '').toLowerCase();
      const steps = sol.split('\n').map((l) => l.match(/^\s*\d+[.)]\s+(.*)$/)).filter(Boolean).map((m) => m[1]);
      const answer = steps.map((st) => bullets.find((b) => norm(b) === norm(st)));
      if (steps.length !== bullets.length || !answer.every(Boolean) || new Set(answer).size !== bullets.length) return warn('Reihenfolge nicht erkannt');
      const rest = sol.split('\n').filter((l) => !/^\s*\d+[.)]\s+/.test(l)).join('\n').trim();
      return { ...base, type: 'order', question: trimBlock(q.lines.filter((l) => !BULLET.test(l))), items: bullets, answer, explanation: rest || undefined };
    }
    // Elemente in einer Zeile: „breiig – fest – flüssig …“
    const lines = q.lines.filter((l) => l.trim());
    const split = (t) => t.split(/\s+[–—→-]\s+|\s*,\s*/).map((x) => x.trim()).filter(Boolean);
    const items = split(lines[lines.length - 1]);
    const answer = split(sol.split('\n')[0]);
    if (items.length < 2 || answer.length !== items.length || !answer.every((a) => items.includes(a))) return warn('Reihenfolge nicht erkannt');
    const rest = sol.split('\n').slice(1).join('\n').trim();
    return { ...base, type: 'order', question: trimBlock(lines.slice(0, -1)), items, answer, explanation: rest || undefined };
  }
  if (kind === 'rechnen') {
    const fields = calcFields(sol);
    if (!fields.length) return { ...base, type: 'open', question: full, answer: sol };
    return { ...base, type: 'calc', question: full, fields, explanation: sol };
  }
  if (kind === 'anwenden') {
    const fields = calcFields(sol);
    if (!fields.length) return { ...base, tag: 'Anwenden', type: 'open', question: full, answer: sol };
    return { ...base, tag: 'Anwenden', type: 'calc', question: full, fields, explanation: sol };
  }
  if (kind === 'offen') return { ...base, type: 'open', question: full, answer: sol };
  return warn(`unbekannter Fragetyp „${q.kind}“`);
}

const QUESTION_MARK = /^\*\*(?:F|Frage\s*)?(\d+[a-z]?)\.?\s*\(([^)]+)\)\*\*\s*(.*)$/;
const SOLUTION_MARK = /^\*\*(?:F|Frage\s*)?(\d+[a-z]?)[.:)]?\*\*:?\s*(.*)$/;

function parseQuiz(lines, chapters, file) {
  const qs = [];
  const sols = {};
  let part = 'A';
  let chapter = null;
  let q = null;
  let solNr = null;
  // eindeutige IDs je Datei („kap05-12“)
  const idPrefix = `${path.basename(file, '.md').replace(/^quiz-?/i, '')}-`;
  for (const line of lines) {
    let m;
    if (/^#{1,3}\s+Teil\s+B\b/i.test(line)) { part = 'B'; q = null; continue; }
    if (/^#{1,3}\s+Teil\s+A\b/i.test(line)) { part = 'A'; q = null; continue; }
    if (/^#\s/.test(line) || /^\s*-{3,}\s*$/.test(line)) { q = null; solNr = null; continue; }
    if (part === 'A') {
      const ch = /^##\s/.test(line) ? chapterOf(line) : null;
      if (ch) { chapter = ch; if (!chapters.includes(ch)) chapters.push(ch); q = null; continue; }
      if (/^###\s/.test(line)) { q = null; continue; }
      if ((m = line.match(QUESTION_MARK))) {
        q = { nr: m[1], kind: m[2].trim(), lines: [m[3]], topic: chapter };
        qs.push(q);
      } else if (q) q.lines.push(line);
    } else if ((m = line.match(SOLUTION_MARK))) {
      solNr = m[1];
      sols[solNr] = m[2];
    } else if (solNr && !/^#/.test(line)) {
      sols[solNr] += `\n${line}`;
    } else if (/^#/.test(line)) solNr = null;
  }

  const out = [];
  for (const item of qs) {
    const warn = (msg) => { warnings.push(`${path.basename(file)} Frage ${item.nr} (${item.kind}): ${msg} – übersprungen`); return null; };
    if (sols[item.nr] === undefined) { warn('Lösung fehlt'); continue; }
    const r = quizItem(item, sols[item.nr].trim(), warn, idPrefix);
    if (r) out.push(JSON.parse(JSON.stringify(r, (k, v) => (typeof v === 'string' ? clean(v) : v))));
  }
  return out;
}

// ---------- Fragenkatalog ----------
// „### BST-001: Frage“, Antworten „- **A)** …“, darunter „> **Lösung: C** – …“ und „> Erklärung“
const CATALOG_Q = /^###\s+(?:Frage\s+)?(\p{L}{0,6}-?\d+[a-z]?)\s*[:.)]\s+(.+?)\s*$/u;
const CATALOG_OPT = /^\s*[-*]\s+(?:\*\*)?([A-Ja-j])\)(?:\*\*)?\s+(.*)$/;
const CATALOG_SOL = /^>\s*\*\*Lösung:?\s*([A-Ja-j](?:\s*(?:,|und|&)\s*[A-Ja-j])*)\.?\*\*/;

function parseCatalog(lines, chapters, file) {
  const out = [];
  let chapter = null;
  let q = null;
  const finish = () => {
    if (!q) return;
    const label = `${path.basename(file)} ${q.id}`;
    const letters = q.correct ?? [];
    if (q.options.length < 2) warnings.push(`${label}: keine Antworten erkannt – übersprungen`);
    else if (!letters.length) warnings.push(`${label}: Lösung fehlt – übersprungen`);
    else if (letters.some((l) => letterIdx(l) >= q.options.length)) warnings.push(`${label}: Lösung ${letters.join(', ')} passt nicht zu den Antworten – übersprungen`);
    else {
      const item = {
        id: q.id,
        topic: q.topic || undefined,
        question: trimBlock(q.text),
        options: q.options,
        correct: letters.map((l) => l.toUpperCase()),
        multi: letters.length > 1 || undefined,
        explanation: trimBlock(q.expl) || undefined,
      };
      out.push(JSON.parse(JSON.stringify(item, (k, v) => (typeof v === 'string' ? clean(v) : v))));
    }
    q = null;
  };
  for (const line of lines) {
    let m;
    if (/^##\s/.test(line)) { finish(); chapter = chapterOf(line); continue; }
    if ((m = line.match(CATALOG_Q))) {
      finish();
      if (chapter && !chapters.includes(chapter)) chapters.push(chapter);
      q = { id: m[1], topic: chapter, text: [m[2]], options: [], correct: null, expl: [] };
      continue;
    }
    if (!q) continue;
    if (/^#/.test(line) || /^\s*-{3,}\s*$/.test(line)) { finish(); continue; }
    if (!q.correct && (m = line.match(CATALOG_OPT))) { q.options.push(m[2].trim()); continue; }
    if ((m = line.match(CATALOG_SOL))) { q.correct = m[1].split(/\s*(?:,|und|&)\s*/); continue; }
    if (q.correct) { if (/^>/.test(line)) q.expl.push(line.replace(/^>\s?/, '').trimEnd()); continue; }
    if (!q.options.length) q.text.push(line);
  }
  finish();
  return out;
}

// ---------- Prüfungsfragen (Führerschein-Stil) ----------

const THEORY_Q = /^##\s+(\S+)\s+[–—-]\s+(.+?)\s*$/;
const THEORY_OPT = /^\s*[-*]\s+\[([ xX])\]\s+(.*)$/;
const THEORY_AREA = /^#\s+(.+?)\s*$/;
const THEORY_SRC = /^\*(?:Quelle|Herkunft):\s*(.+?)\*$/;

function parseTheory(lines, file) {
  const out = [];
  let area = null;
  let q = null;
  const finish = () => {
    if (!q) return;
    const label = `${path.basename(file)} ${q.id}`;
    const correct = q.options.map((o, k) => (o.ok ? k : -1)).filter((k) => k >= 0);
    if (q.options.length < 2) warnings.push(`${label}: keine Antworten erkannt – übersprungen`);
    else if (!correct.length) warnings.push(`${label}: keine Antwort mit [x] markiert – übersprungen`);
    else {
      const quote = trimBlock(q.quote);
      let source = '';
      const expl = quote.split('\n').filter((l) => {
        const m = l.trim().match(THEORY_SRC);
        if (m) source = m[1];
        return !m;
      }).join('\n').replace(/^\*\*Erklärung:?\*\*:?\s*/, '');
      const image = findImage(q.id);
      const explanationImage = findImage(`${q.id}-loesung`);
      const item = {
        id: q.id,
        area: area || undefined,
        topic: q.topic,
        // Zeilen mit „– …“ als Aufzählung, Markdown-Zeilenumbruch (zwei Leerzeichen) entfernen
        question: trimBlock(q.text.map((l) => l.replace(/\s+$/, '').replace(/^\s*[–—]\s+/, '- '))),
        options: q.options.map((o) => o.text),
        correct,
        explanation: trimBlock(expl.split('\n')) || undefined,
        source: source || undefined,
        image: image || undefined,
        explanationImage: explanationImage || undefined,
      };
      out.push(JSON.parse(JSON.stringify(item, (k, v) => (typeof v === 'string' ? clean(v) : v))));
    }
    q = null;
  };
  let first = true;
  for (const line of lines) {
    let m;
    if ((m = line.match(THEORY_AREA))) {
      finish();
      // erste Überschrift = Titel der Datei, danach Bereiche („Bereich a) Straßenbau“ → „a) Straßenbau“)
      area = first ? null : m[1].replace(/^Bereich\s+/i, '');
      first = false;
      continue;
    }
    if ((m = line.match(THEORY_Q))) {
      finish();
      q = { id: m[1], topic: m[2], text: [], options: [], quote: [] };
      continue;
    }
    if (!q) continue;
    if (/^#/.test(line) || /^\s*-{3,}\s*$/.test(line)) { finish(); continue; }
    if (!q.quote.length && (m = line.match(THEORY_OPT))) { q.options.push({ ok: m[1] !== ' ', text: m[2].trim() }); continue; }
    if (/^>/.test(line)) { q.quote.push(line.replace(/^>\s?/, '').trimEnd()); continue; }
    if (!q.options.length) q.text.push(line);
  }
  finish();
  return out;
}

// ---------- Klausuraufgaben ----------

const EXAM_HEAD = /^#{2,4}\s+(?:Klausur)?(Aufgabe|Frage)\s*(\d+[a-z]?(?:\.\d+)*[a-z]?)\s*(?:[–—:.)-]\s*)?(.*?)\s*$/i;
const EXAM_SOL = /^(?:>\s*)?\*\*(?:Muster)?(?:lösung|lösungsweg|lösungsskizze|antwort)\s*(?:\([^)]*\))?\s*:?\*\*:?\s*(.*)$/i;
const EXAM_POINTS = /\s*[([]\s*(\d+(?:[.,]\d+)?)\s*(?:Punkte|Pkt\.?|P\.?)\s*[)\]]\s*/i;
const EXAM_REF = /^\s*(?:[·•]\s*)?\*?\(?(?:→\s*)?(?:siehe\s+)?(Karten?\s+\d+(?:\.\d+)+[a-z]?(?:\s*(?:[,–—-]|und)\s*\d+(?:\.\d+)+[a-z]?)*)\)?\*?\s*$/i;
const EXAM_REF_TAIL = /\s*[·•]\s*\*\(?(Karten?\s+\d+(?:\.\d+)+[a-z]?(?:\s*(?:[,–—-]|und)\s*\d+(?:\.\d+)+[a-z]?)*)\)?\*\s*$/i;
const EXAM_Q = /^\*\*(?:Frage|Aufgabe|Aufgabenstellung)\s*:?\*\*:?\s*(.*)$/i;
const EXAM_NOTE = /^\*{1,2}Herkunft(?:\s+der\s+(?:Antwort|Lösung))?\s*:?\*{1,2}:?\s*(.*)$/i;
const ITALIC_LINE = /^\*(?!\*)(.+?)\*\s*$/;
const CARD_REFS = /Karten?\s+\d+(?:\.\d+)+[a-z]?(?:\s*(?:[,–—-]|und)\s*\d+(?:\.\d+)+[a-z]?)*/g;
const slug = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function parseExam(lines, chapters, file) {
  const raw = [];
  let topic = null;
  let source = null;
  let item = null;
  let field = null;
  let quoted = false;
  for (const line of lines) {
    let m;
    if ((m = line.match(EXAM_HEAD))) {
      let rest = m[3];
      const pts = rest.match(EXAM_POINTS);
      if (pts) rest = rest.replace(EXAM_POINTS, ' ').trim();
      item = { label: capitalize(m[1].toLowerCase()), nr: m[2], title: rest.replace(/^[–—:.-]\s*/, ''), points: pts ? parseNumber(pts[1]) : undefined, topic, source, question: [], answer: [], origin: [], note: '', ref: '' };
      raw.push(item);
      field = 'question';
    } else if (/^##\s/.test(line)) {
      const ch = line.match(/^##\s+(?:Kapitel|Kap\.?)\s*\d+/i) ? chapterOf(line) : null;
      // „## Kapitel 7 – …“ ordnet einem Kapitel zu, jede andere Überschrift ist eine Gruppe (z. B. eine Klausur)
      if (ch) { topic = ch; source = null; if (!chapters.includes(ch)) chapters.push(ch); } else { source = clean(line.replace(/^##\s+/, '').trim()); topic = null; }
      item = null;
    } else if (/^#\s/.test(line) || /^\s*-{3,}\s*$/.test(line)) {
      field = null; // Überschrift oder Trennlinie beendet den Text der Aufgabe
    } else if (/^\s*<\/?details>\s*$/i.test(line)) {
      // Aufklapp-Rahmen gehört nicht zum Text
    } else if (item && (m = line.match(EXAM_NOTE))) {
      // „*Herkunft:* 📘 Skript … · Karten 6.1, 6.15“ – Hinweis unter der Lösung, Kartenverweise werden Knöpfe
      item.note = m[1].trim();
      if (!item.ref) item.ref = (item.note.match(CARD_REFS) || []).join(', ');
      field = null;
    } else if (item && field === 'question' && (m = line.match(EXAM_Q))) {
      // „**Frage:** …“ – Kopfzeilen davor (Quelle) bleiben Quelle
      item.question = [];
      item.asked = true;
      if (m[1].trim()) item.question.push(m[1]);
    } else if (item && field === 'question' && !item.asked && !item.question.some((l) => l.trim())
      && (m = line.match(ITALIC_LINE)) && (/^Quelle\b/i.test(m[1]) || item.origin.length)) {
      // „*Quelle: WS 2011/12 A1 e*“ und weitere kursive Zeilen direkt darunter
      item.origin.push(m[1].replace(/\*\*$/, '**').trim());
    } else if (item && (m = line.match(/^\s*<summary>.*?(lösung|antwort).*?<\/summary>\s*$/i))) {
      field = 'answer';
      quoted = false;
    } else if (item && (m = line.match(EXAM_SOL))) {
      field = 'answer';
      quoted = /^>/.test(line);
      if (m[1].trim()) item.answer.push(m[1]);
    } else if (item && (m = line.match(/^\*\*Punkte:?\*\*:?\s*(\d+(?:[.,]\d+)?)/i))) {
      item.points = parseNumber(m[1]);
    } else if (item && (m = line.match(EXAM_REF))) {
      item.ref = m[1];
    } else if (item && field) {
      let l = quoted ? line.replace(/^>\s?/, '') : line;
      if ((m = l.match(EXAM_REF_TAIL))) { item.ref = m[1]; l = l.replace(EXAM_REF_TAIL, ''); }
      item[field].push(l);
    }
  }

  const out = [];
  // Kennung: Nummern eindeutig in der Datei → „klausur-12“ (bzw. „klausur-<name>-12“), sonst mit Gruppe („klausur-ws-2023-24-1“)
  const unique = new Set(raw.map((a) => a.nr)).size === raw.length;
  const fileTag = slug(file.replace(/\.md$/i, '').replace(/^klausur-?/i, ''));
  for (const a of raw) {
    const kap = (String(a.topic || '').match(/^Kap\. (\d+)/) || [])[1];
    const group = unique ? fileTag : [fileTag, a.source ? slug(a.source).replace(/^klausur-/, '') : kap ? `kap${kap}` : ''].filter(Boolean).join('-');
    const id = [group, a.nr].filter(Boolean).join('-');
    const label = `${file}: ${a.label} ${a.nr}${a.source ? ` (${a.source})` : ''}`;
    const res = {
      id: `klausur-${id}`,
      label: a.label === 'Aufgabe' ? undefined : a.label,
      nr: a.nr,
      title: clean(a.title) || undefined,
      points: a.points,
      topic: a.topic || undefined,
      source: a.source || undefined,
      origin: a.origin.length ? clean(a.origin.join('\n')) : undefined,
      note: a.note ? clean(a.note) : undefined,
      ref: a.ref || undefined,
    };
    for (const [side, key, imgKey, base] of [['question', 'question', 'image', `klausur-${id}`], ['answer', 'answer', 'answerImage', `klausur-${id}-loesung`]]) {
      let text = trimBlock(a[side]);
      let image = null;
      const md = text.match(MD_IMAGE);
      if (md) { image = md[1]; text = text.replace(MD_IMAGE, ''); }
      image = image || findImage(base);
      const sketch = text.match(SKETCH);
      if (sketch) {
        if (image) text = text.replace(SKETCH, '');
        else warnings.push(`${label}: Skizze fehlt (${sketch[1].trim()}) → data/bilder/${subjectId}/${base}.svg`);
      }
      res[key] = clean(trimBlock(text.split('\n')));
      if (image) res[imgKey] = image;
    }
    if (!res.question && !res.image) warnings.push(`${label}: Aufgabentext fehlt – übersprungen`);
    else if (!res.answer && !res.answerImage) warnings.push(`${label}: Lösung fehlt (erwartet „**Lösung:**“) – übersprungen`);
    else out.push(JSON.parse(JSON.stringify(res)));
  }
  if (!raw.length) warnings.push(`${file}: keine Aufgaben erkannt (erwartet „### Aufgabe 1 – Titel“)`);
  return out;
}

// ---------- Zusammenbauen ----------

if (!fs.existsSync(srcDir)) { console.error(`Ordner fehlt: ${path.relative(root, srcDir)}`); process.exit(1); }
const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.md')).sort();
const texts = files.map((f) => fs.readFileSync(path.join(srcDir, f), 'utf8').replace(/\r\n?/g, '\n').split('\n'));
// Abkürzungen aus den Kartendateien gelten für Karten und Quiz; Klausurdateien schreiben Indizes selbst aus (w_L, D_Pr)
const isExamFile = (f, lines) => /^klausur/i.test(f) || lines.some((l) => /^#{2,4}\s+(?:Klausur)?Aufgabe\s*\d/i.test(l));
const allAbbreviations = texts.flatMap((lines, k) => (isExamFile(files[k], lines) ? [] : parseAbbreviations(lines.slice(0, 15))));
// Eine Abkürzung gilt nicht in einem Kapitel, in dem sie ein eigener Fachbegriff ist
// („**CU** (consolidated undrained …)“ in Kap. 7 ≠ C_U, Ungleichförmigkeitszahl aus Kap. 4)
const groupOf = (f) => f.replace(/\.md$/, '').replace(/^(?:karten|quiz|klausur)-?/i, '');
const ownTerms = new Map();
files.forEach((f, k) => {
  for (const [from] of allAbbreviations) {
    if (texts[k].some((l) => l.includes(`**${from}**`))) ownTerms.set(groupOf(f), new Set([...(ownTerms.get(groupOf(f)) ?? []), from]));
  }
});

const chapters = [];
const cards = [];
const quiz = [];
const exam = [];
const theory = [];
files.forEach((f, k) => {
  const lines = texts[k];
  const own = ownTerms.get(groupOf(f));
  abbreviations = isExamFile(f, lines) ? parseAbbreviations(lines.slice(0, 15))
    : own ? allAbbreviations.filter(([from]) => !own.has(from)) : allAbbreviations;
  if (isExamFile(f, lines)) exam.push(...parseExam(lines, chapters, f));
  else if (lines.some((l) => THEORY_OPT.test(l))) theory.push(...parseTheory(lines, f));
  else if (lines.some((l) => /^\*\*Vorderseite/i.test(l))) cards.push(...parseCards(lines, chapters));
  else if (lines.some((l) => QUESTION_MARK.test(l))) quiz.push(...parseQuiz(lines, chapters, f));
  else if (lines.some((l) => CATALOG_Q.test(l))) quiz.push(...parseCatalog(lines, chapters, f));
  else warnings.push(`${f}: weder Karteikarten noch Quizfragen erkannt`);
});

// Fragen ohne Kapitelüberschrift: Kapitel der verwiesenen Karte übernehmen
for (const q of quiz) {
  if (q.topic || !q.ref) continue;
  const nr = (q.ref.match(/\d+(?:\.\d+)*[a-z]?/) || [])[0];
  const card = cards.find((c) => c.nr === nr);
  if (card) q.topic = card.topic;
}

// Kapitel nach Nummer sortieren (auch wenn ein Kapitel später nachgereicht wird)
const chapterNo = (name) => { const m = String(name).match(/^Kap\. (\d+)/); return m ? Number(m[1]) : Infinity; };
chapters.sort((a, b) => chapterNo(a) - chapterNo(b));
const rank = (t) => { const k = chapters.indexOf(t); return k < 0 ? chapters.length : k; };
cards.sort((a, b) => rank(a.topic) - rank(b.topic));
quiz.sort((a, b) => rank(a.topic) - rank(b.topic));

const dupes = (list) => { const ids = list.map((x) => x.id).filter(Boolean); return [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))]; };
for (const d of dupes(cards)) warnings.push(`Kartennummer ${d} kommt mehrfach vor`);
for (const d of dupes(quiz)) warnings.push(`Frage ${d} kommt mehrfach vor`);
for (const d of dupes(exam)) warnings.push(`Klausuraufgabe ${d} kommt mehrfach vor`);
for (const d of dupes(theory)) warnings.push(`Prüfungsfrage ${d} kommt mehrfach vor`);

const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
const subject = {
  id: existing.id ?? subjectId,
  name: existing.name ?? subjectId.replace(/(^|-)(\p{L})/gu, (_, d, ch) => (d ? ' ' : '') + ch.toUpperCase()),
  ...Object.fromEntries(Object.entries(existing).filter(([k]) => !['id', 'name', 'chapters', 'cards', 'quiz', 'exam', 'theory'].includes(k))),
  chapters,
  cards,
  quiz,
  ...(exam.length ? { exam } : {}),
  ...(theory.length ? { theory } : {}),
};
fs.writeFileSync(outFile, `${JSON.stringify(subject, null, 2)}\n`);

const indexFile = path.join(root, 'data', 'index.json');
const index = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
const list = Array.isArray(index) ? index : index.subjects;
if (!list.includes(`${subjectId}.json`)) {
  list.push(`${subjectId}.json`);
  fs.writeFileSync(indexFile, `${JSON.stringify(index, null, 2)}\n`);
  console.log(`${subjectId}.json in data/index.json eingetragen.`);
}

const types = quiz.reduce((m, x) => ({ ...m, [x.type ?? (typeof x.correct === 'boolean' ? 'r/f' : 'mc')]: (m[x.type ?? (typeof x.correct === 'boolean' ? 'r/f' : 'mc')] ?? 0) + 1 }), {});
console.log(`data/${subjectId}.json: ${cards.length} Karten, ${quiz.length} Quizfragen (${Object.entries(types).map(([t, n]) => `${n} ${t}`).join(', ')})${exam.length ? `, ${exam.length} Klausuraufgaben` : ''}`);
for (const ch of chapters) console.log(`  ${ch}: ${cards.filter((c) => c.topic === ch).length} Karten, ${quiz.filter((q) => q.topic === ch).length} Fragen${exam.some((e) => e.topic === ch) ? `, ${exam.filter((e) => e.topic === ch).length} Klausuraufgaben` : ''}`);
const examGroups = [...new Set(exam.map((e) => e.source).filter(Boolean))];
for (const g of examGroups) console.log(`  ${g}: ${exam.filter((e) => e.source === g).length} Klausuraufgaben`);
if (theory.length) {
  console.log(`  ${theory.length} Prüfungsfragen`);
  const areas = [...new Set(theory.map((t) => t.area ?? ''))];
  for (const a of areas) {
    const inArea = theory.filter((t) => (t.area ?? '') === a);
    const topics = [...new Set(inArea.map((t) => t.topic))];
    console.log(`  ${a || '(ohne Bereich)'}: ${inArea.length} Fragen – ${topics.map((t) => `${t} ${inArea.filter((x) => x.topic === t).length}`).join(', ')}`);
  }
  const thImg = theory.filter((t) => t.image || t.explanationImage);
  if (thImg.length) console.log(`  Skizzen: ${thImg.map((t) => t.id + (t.image ? '' : ' (Erklärung)')).join(', ')}`);
}
const examImg = exam.filter((e) => e.image || e.answerImage);
if (examImg.length) console.log(`  Klausur-Skizzen: ${examImg.map((e) => e.id).join(', ')}`);
const withImg = cards.filter((c) => c.frontImage || c.backImage);
if (withImg.length) console.log(`  Skizzen: ${withImg.map((c) => c.nr || c.title).join(', ')}`);
for (const w of warnings) console.warn(`  ⚠ ${w}`);
