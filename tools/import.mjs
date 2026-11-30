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
  // b_Ah → b_{Ah}, m_d,sed → m_{d,sed}
  return t.replace(/(\p{L})_([\p{L}\p{N}]+(?:,[\p{L}\p{N}]+)*)/gu, '$1_{$2}');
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
    const out = { id: c.nr || undefined, nr: c.nr || undefined, title: c.title, topic: c.topic || undefined };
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

// „b) Geotechnik“ / „a), c), d). Erklärung …“ → Buchstaben + Erklärung
function splitLetters(sol) {
  const [head, ...rest] = sol.split(/(?<!(?:^|\s)\p{L})\.\s+(?=\p{Lu})/u);
  const letters = [...head.matchAll(/(?:^|[\s,(])([a-j])\)/g)].map((m) => m[1]);
  return { letters, explanation: rest.join('. ').trim() };
}

function parseNumber(s) { return Number(String(s).replace(/\s/g, '').replace(',', '.')); }

function quizItem(q, sol, warn) {
  const body = [];
  const list = [];
  const table = [];
  for (const l of q.lines) {
    let m;
    if (/^\s*\|/.test(l)) { if (!/^\s*\|[\s|:-]+\|\s*$/.test(l)) table.push(cells(l)); }
    else if ((m = l.match(/^\s*[-*]\s+(.*)$/))) list.push(labelled(m[1]));
    else body.push(l);
  }
  let ref;
  sol = sol.replace(/\s*·\s*\*([^*]+)\*\s*$/, (_, r) => { ref = r.trim(); return ''; }).trim();
  const question = trimBlock(body);
  const base = { id: `F${q.nr}`, topic: q.topic || undefined, ref };
  const kind = q.kind.toLowerCase().replace(/\s/g, '');

  if (kind === 'mc' || kind === 'ma') {
    const { letters, explanation } = splitLetters(sol);
    if (!letters.length) return warn('keine Lösungsbuchstaben gefunden');
    return { ...base, question, options: list.map((o) => o.text), correct: letters.map((l) => l.toUpperCase()), multi: kind === 'ma' || undefined, explanation: explanation || undefined };
  }
  if (kind === 'r/f' || kind === 'rf') {
    const m = sol.match(/^(richtig|falsch)\b[.!:,]?\s*(.*)$/i);
    if (!m) return warn('„Richtig“ oder „Falsch“ fehlt in der Lösung');
    return { ...base, question, correct: /^richtig$/i.test(m[1]), explanation: m[2] || undefined };
  }
  if (kind === 'lücke' || kind === 'luecke') {
    const answers = sol.split(/\s*;\s*/).map((a) => a.trim()).filter(Boolean);
    const parts = question.split(/_{3,}/);
    if (parts.length - 1 !== answers.length) return warn(`${parts.length - 1} Lücken, aber ${answers.length} Lösungen`);
    let text = parts[0];
    answers.forEach((a, k) => {
      const after = parts[k + 1];
      // „________ m“ mit Lösung „20–40 m“ → Einheit steht schon im Text
      const u = a.match(/^(.*\S)\s+(\S+)$/);
      const ans = u && after.trimStart().startsWith(u[2]) && !/\p{L}/u.test(after.trimStart()[u[2].length] ?? '') ? u[1] : a;
      text += `{{${ans}}}${after}`;
    });
    return { ...base, type: 'cloze', question: text };
  }
  if (kind === 'zuordnung') {
    if (table.length > 1) {
      const [head, ...rows] = table;
      const items = rows.map((r) => labelled(r[0]));
      const columns = head.slice(1).map((title, c) => ({
        title, choices: rows.map((r) => labelled(r[c + 1]).text), labels: rows.map((r) => labelled(r[c + 1]).label), answers: [],
      }));
      for (const m of sol.matchAll(/(\d+)\s*[–-]\s*([A-Z])(?:\s*[–-]\s*([A-Z]))?/g)) {
        const row = items.findIndex((it) => it.label === m[1]);
        if (row < 0) continue;
        [m[2], m[3]].forEach((letter, c) => { if (letter && columns[c]) columns[c].answers[row] = letter; });
      }
      if (columns.some((c) => c.answers.filter(Boolean).length !== items.length)) return warn('Zuordnung unvollständig');
      return { ...base, type: 'match', question, items: items.map((i) => i.text), columns };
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
    const order = [...sol.matchAll(/\b([A-Z])\b/g)].map((m) => m[1]);
    if (order.length !== list.length) return warn('Reihenfolge unvollständig');
    return { ...base, type: 'order', question, items: list.map((i) => i.text), labels: list.map((i) => i.label), answer: order };
  }
  if (kind === 'rechnen') {
    const sub = list.filter((i) => i.label);
    const text = [question, ...sub.map((i) => `- ${i.label}) ${i.text}`)].join('\n');
    const fields = [];
    const bolds = [...sol.matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]);
    const UNIT = '(m|cm|mm|kN\\/m|kN|MN|kPa|MPa|%|°)';
    for (const [k, b] of bolds.entries()) {
      const range = b.match(new RegExp(`^([\\d,]+)\\s*${UNIT}?\\s*<\\s*(.+?)\\s*<\\s*([\\d,]+)\\s*${UNIT}?$`));
      if (range) {
        fields.push({ label: `${range[3]} >`, value: parseNumber(range[1]), unit: range[2] || range[5] });
        fields.push({ label: `${range[3]} <`, value: parseNumber(range[4]), unit: range[5] || range[2] });
        continue;
      }
      const nums = [...b.matchAll(new RegExp(`([\\d]+(?:,\\d+)?)\\s*${UNIT}?`, 'g'))];
      if (!nums.length) continue;
      const last = nums[nums.length - 1];
      const v = b.match(/^(.+?)\s*[=≥≤]/);
      const name = v ? v[1].trim() : 'Ergebnis';
      const prefix = sub.length > 1 && sub[k] ? `${sub[k].label}) ` : '';
      fields.push({ label: `${prefix}${name} =`, value: parseNumber(last[1]), unit: last[2] });
    }
    if (!fields.length) return { ...base, type: 'open', question: text, answer: sol };
    return { ...base, type: 'calc', question: text, fields, explanation: sol };
  }
  if (kind === 'offen') return { ...base, type: 'open', question, answer: sol };
  return warn(`unbekannter Fragetyp „${q.kind}“`);
}

function parseQuiz(lines, chapters) {
  const qs = [];
  const sols = {};
  let part = 'A';
  let chapter = null;
  let q = null;
  let solNr = null;
  for (const line of lines) {
    let m;
    if (/^#\s+Teil\s+B\b/i.test(line)) { part = 'B'; q = null; continue; }
    if (/^#\s/.test(line) || /^\s*-{3,}\s*$/.test(line)) { q = null; solNr = null; continue; }
    if (part === 'A') {
      const ch = /^##\s/.test(line) ? chapterOf(line) : null;
      if (ch) { chapter = ch; if (!chapters.includes(ch)) chapters.push(ch); q = null; continue; }
      if (/^###\s/.test(line)) { q = null; continue; }
      if ((m = line.match(/^\*\*F(\d+[a-z]?)\s*\(([^)]+)\)\*\*\s*(.*)$/))) {
        q = { nr: m[1], kind: m[2].trim(), lines: [m[3]], topic: chapter };
        qs.push(q);
      } else if (q) q.lines.push(line);
    } else if ((m = line.match(/^\*\*F(\d+[a-z]?):\*\*\s*(.*)$/))) {
      solNr = m[1];
      sols[solNr] = m[2];
    } else if (solNr && line.trim() && !/^##/.test(line)) {
      sols[solNr] += `\n${line}`;
    } else if (/^##/.test(line)) solNr = null;
  }

  const out = [];
  for (const item of qs) {
    const warn = (msg) => { warnings.push(`F${item.nr} (${item.kind}): ${msg} – übersprungen`); return null; };
    if (sols[item.nr] === undefined) { warn('Lösung fehlt'); continue; }
    const r = quizItem(item, sols[item.nr], warn);
    if (r) out.push(JSON.parse(JSON.stringify(r, (k, v) => (typeof v === 'string' ? clean(v) : v))));
  }
  return out;
}

// ---------- Zusammenbauen ----------

if (!fs.existsSync(srcDir)) { console.error(`Ordner fehlt: ${path.relative(root, srcDir)}`); process.exit(1); }
const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.md')).sort();
const texts = files.map((f) => fs.readFileSync(path.join(srcDir, f), 'utf8').replace(/\r\n?/g, '\n').split('\n'));
abbreviations = texts.flatMap((lines) => parseAbbreviations(lines.slice(0, 15)));

const chapters = [];
const cards = [];
const quiz = [];
files.forEach((f, k) => {
  const lines = texts[k];
  if (lines.some((l) => /^\*\*Vorderseite/i.test(l))) cards.push(...parseCards(lines, chapters));
  else if (lines.some((l) => /^\*\*F\d+[a-z]?\s*\(/.test(l))) quiz.push(...parseQuiz(lines, chapters));
  else warnings.push(`${f}: weder Karteikarten noch Quizfragen erkannt`);
});

// Kapitel nach Nummer sortieren (auch wenn ein Kapitel später nachgereicht wird)
const chapterNo = (name) => { const m = String(name).match(/^Kap\. (\d+)/); return m ? Number(m[1]) : Infinity; };
chapters.sort((a, b) => chapterNo(a) - chapterNo(b));
const rank = (t) => { const k = chapters.indexOf(t); return k < 0 ? chapters.length : k; };
cards.sort((a, b) => rank(a.topic) - rank(b.topic));
quiz.sort((a, b) => rank(a.topic) - rank(b.topic));

const dupes = (list) => { const ids = list.map((x) => x.id).filter(Boolean); return [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))]; };
for (const d of dupes(cards)) warnings.push(`Kartennummer ${d} kommt mehrfach vor`);
for (const d of dupes(quiz)) warnings.push(`Frage ${d} kommt mehrfach vor`);

const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
const subject = {
  id: existing.id ?? subjectId,
  name: existing.name ?? subjectId.replace(/(^|-)(\p{L})/gu, (_, d, ch) => (d ? ' ' : '') + ch.toUpperCase()),
  ...Object.fromEntries(Object.entries(existing).filter(([k]) => !['id', 'name', 'chapters', 'cards', 'quiz'].includes(k))),
  chapters,
  cards,
  quiz,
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
console.log(`data/${subjectId}.json: ${cards.length} Karten, ${quiz.length} Quizfragen (${Object.entries(types).map(([t, n]) => `${n} ${t}`).join(', ')})`);
for (const ch of chapters) console.log(`  ${ch}: ${cards.filter((c) => c.topic === ch).length} Karten, ${quiz.filter((q) => q.topic === ch).length} Fragen`);
const withImg = cards.filter((c) => c.frontImage || c.backImage);
if (withImg.length) console.log(`  Skizzen: ${withImg.map((c) => c.nr || c.title).join(', ')}`);
for (const w of warnings) console.warn(`  ⚠ ${w}`);
