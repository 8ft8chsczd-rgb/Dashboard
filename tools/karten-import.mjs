#!/usr/bin/env node
// Karteikarten-Import: wandelt Markdown-Dateien in eine Fach-Datei (data/<fach>.json) um.
//
// Aufruf (im Projektordner):
//   node tools/karten-import.mjs data/geotechnik.json inhalte/geotechnik/*.md
//
// Erwartetes Markdown-Format:
//   ## Kapitel 1 – Einteilung
//   ### Karte 1.1 – Titel der Karte
//   **Vorderseite:** Frage …
//   **Rückseite:**
//   - Stichpunkt
//     → Folgerung
//   💡 Merkhilfe
//
// Skizzen: Liegt eine Datei data/bilder/<fach>/<Kartennummer>.svg|png|jpg|webp vor (z. B. 3.16.svg),
// kommt sie oben auf die Rückseite (<Nummer>-vorne.* für die Vorderseite). Ohne Datei bleibt ein
// Platzhalter wie „*(oben Skizze: …)*“ als kursiver Hinweis auf der Karte stehen.
// Alternativ im Text: ![](bilder/<fach>/datei.png)
//
// Fach-Angaben (Name, Icon, Farbe …) und Quizfragen einer vorhandenen Fach-Datei bleiben erhalten;
// die Karteikarten werden komplett aus den angegebenen Markdown-Dateien neu erzeugt.

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [outArg, ...inputs] = process.argv.slice(2);
if (!outArg || !inputs.length) {
  console.error('Aufruf: node tools/karten-import.mjs data/<fach>.json <datei.md> [weitere.md …]');
  process.exit(1);
}
const outFile = path.resolve(outArg);
const subjectId = path.basename(outFile, '.json');

// ---------- Text aufbereiten ----------

// Unicode-Tiefstellung (zₐ, Eᵥ₁) → z_{a}, E_{v1}: wird in der App als echte Tiefstellung angezeigt
// (Zeichen wie ᵥ fehlen in vielen Schriften).
const SUB = {
  'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ₓ': 'x', 'ₕ': 'h', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₚ': 'p',
  'ₛ': 's', 'ₜ': 't', 'ᵢ': 'i', 'ⱼ': 'j', 'ᵣ': 'r', 'ᵤ': 'u', 'ᵥ': 'v', 'ᵦ': 'β', 'ᵧ': 'γ', 'ᵨ': 'ρ',
  'ᵩ': 'φ', 'ᵪ': 'χ', '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7',
  '₈': '8', '₉': '9', '₊': '+', '₋': '−', '₌': '=', '₍': '(', '₎': ')',
};
const SUB_RUN = new RegExp(`([^\\s${Object.keys(SUB).join('')}])([${Object.keys(SUB).join('')}]+)`, 'gu');

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// „bF, bB, DF stehen für b_F, b_B, D_F.“ im Kopf der Datei → Abkürzungen mit Index
function parseAbbreviations(header) {
  const map = [];
  for (const line of header) {
    const m = line.match(/([^;:()]*?)\s+stehen\s+für\s+([^.]*)/i);
    if (!m) continue;
    const from = m[1].split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    const to = m[2].split(/,\s*/).map((s) => s.trim()).filter(Boolean);
    if (from.length !== to.length) continue;
    from.forEach((f, i) => { if (/^\S+$/.test(f) && f !== to[i]) map.push([f, to[i]]); });
  }
  return map;
}

function cleanText(text, abbreviations) {
  let t = text.replace(SUB_RUN, (_, base, run) => `${base}_{${[...run].map((ch) => SUB[ch]).join('')}}`);
  for (const [from, to] of abbreviations) {
    t = t.replace(new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(from)}(?![\\p{L}\\p{N}_])`, 'gu'), to);
  }
  // b_Ah → b_{Ah}
  t = t.replace(/(\p{L})_([\p{L}\p{N}]+)/gu, '$1_{$2}');
  return t;
}

function trimBlock(lines) {
  const l = [...lines];
  while (l.length && !l[0].trim()) l.shift();
  while (l.length && !l[l.length - 1].trim()) l.pop();
  return l.join('\n').replace(/\n{3,}/g, '\n\n');
}

// ---------- Bilder ----------

const IMG_EXT = ['svg', 'png', 'jpg', 'jpeg', 'webp'];
const imgDir = path.join(root, 'data', 'bilder', subjectId);

function findImage(base) {
  for (const ext of IMG_EXT) {
    const file = path.join(imgDir, `${base}.${ext}`);
    if (fs.existsSync(file)) return `bilder/${subjectId}/${base}.${ext}`;
  }
  return null;
}

const SKETCH = /\*\(\s*((?:oben|unten)?\s*Skizze\b[^)]*)\)\*/i;
const MD_IMAGE = /!\[[^\]]*\]\(([^)\s]+)\)/;

// ---------- Markdown lesen ----------

function parseFile(file) {
  const lines = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n').split('\n');
  const header = [];
  const chapters = [];
  const cards = [];
  let chapter = null;
  let card = null;
  let field = null;

  for (const line of lines) {
    let m;
    if ((m = line.match(/^##\s+(?:Kapitel|Kap\.?)\s*(\d+)\s*[–—:-]\s*(.+?)\s*$/))) {
      chapter = `Kap. ${m[1]} – ${m[2]}`;
      chapters.push(chapter);
      card = null;
    } else if ((m = line.match(/^##\s+(.+?)\s*$/))) {
      chapter = m[1];
      chapters.push(chapter);
      card = null;
    } else if ((m = line.match(/^###\s+(?:Karte\s+)?(\d+(?:\.\d+)*[a-z]?)\s*[–—:-]\s*(.+?)\s*$/i))) {
      card = { nr: m[1], title: m[2], topic: chapter, front: [], back: [] };
      cards.push(card);
      field = null;
    } else if ((m = line.match(/^###\s+(.+?)\s*$/))) {
      card = { nr: '', title: m[1], topic: chapter, front: [], back: [] };
      cards.push(card);
      field = null;
    } else if (/^#\s/.test(line)) {
      /* Dokumenttitel */
    } else if (/^\s*-{3,}\s*$/.test(line)) {
      field = null;
    } else if (!card) {
      if (!chapter) header.push(line);
    } else if ((m = line.match(/^\*\*Vorderseite:?\*\*:?\s*(.*)$/i))) {
      field = 'front';
      card.front.push(m[1]);
    } else if ((m = line.match(/^\*\*Rückseite:?\*\*:?\s*(.*)$/i))) {
      field = 'back';
      card.back.push(m[1]);
    } else if (field) {
      card[field].push(line);
    }
  }
  return { header, chapters, cards };
}

// ---------- Zusammenbauen ----------

const chapterOrder = [];
const cards = [];
const warnings = [];

for (const input of inputs) {
  const { header, chapters, cards: raw } = parseFile(input);
  const abbreviations = parseAbbreviations(header);
  for (const ch of chapters) if (!chapterOrder.includes(ch)) chapterOrder.push(ch);

  for (const c of raw) {
    const out = { id: c.nr || undefined, nr: c.nr || undefined, title: c.title, topic: c.topic || undefined };
    const label = c.nr ? `Karte ${c.nr}` : `„${c.title}“`;
    for (const side of ['front', 'back']) {
      let text = trimBlock(c[side]);
      let image = null;
      const md = text.match(MD_IMAGE);
      if (md) {
        image = md[1];
        text = text.replace(MD_IMAGE, '');
      }
      const sketch = text.match(SKETCH);
      const file = c.nr ? findImage(side === 'front' ? `${c.nr}-vorne` : c.nr) : null;
      image = image || file;
      if (sketch) {
        if (image) text = text.replace(SKETCH, '');
        else warnings.push(`${label}: Skizze fehlt (${sketch[1].trim()})`);
      }
      text = cleanText(trimBlock(text.split('\n')), abbreviations);
      out[side] = text;
      if (image) out[side === 'front' ? 'frontImage' : 'backImage'] = image;
    }
    if (!out.front && !out.frontImage) warnings.push(`${label}: Vorderseite fehlt – übersprungen`);
    else if (!out.back && !out.backImage) warnings.push(`${label}: Rückseite fehlt – übersprungen`);
    else cards.push(JSON.parse(JSON.stringify(out)));
  }
}

const ids = cards.map((c) => c.id).filter(Boolean);
for (const dup of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) warnings.push(`Kartennummer ${dup} kommt mehrfach vor`);

const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {};
const quiz = existing.quiz ?? [];
for (const q of quiz) if (q.topic && !chapterOrder.includes(q.topic)) chapterOrder.push(q.topic);

const subject = {
  id: existing.id ?? subjectId,
  name: existing.name ?? subjectId.replace(/(^|-)(\p{L})/gu, (_, d, ch) => (d ? ' ' : '') + ch.toUpperCase()),
  ...Object.fromEntries(Object.entries(existing).filter(([k]) => !['id', 'name', 'chapters', 'cards', 'quiz'].includes(k))),
  chapters: chapterOrder,
  cards,
  quiz,
};
fs.writeFileSync(outFile, `${JSON.stringify(subject, null, 2)}\n`);

// In data/index.json eintragen
const indexFile = path.join(path.dirname(outFile), 'index.json');
if (fs.existsSync(indexFile)) {
  const index = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
  const list = Array.isArray(index) ? index : index.subjects;
  const name = path.basename(outFile);
  if (Array.isArray(list) && !list.includes(name)) {
    list.push(name);
    fs.writeFileSync(indexFile, `${JSON.stringify(index, null, 2)}\n`);
    console.log(`${name} in index.json eingetragen.`);
  }
}

console.log(`${path.relative(root, outFile)}: ${cards.length} Karten, ${quiz.length} Quizfragen`);
for (const ch of chapterOrder) console.log(`  ${ch}: ${cards.filter((c) => c.topic === ch).length} Karten`);
const withImg = cards.filter((c) => c.frontImage || c.backImage);
if (withImg.length) console.log(`  Skizzen: ${withImg.map((c) => c.nr || c.title).join(', ')}`);
for (const w of warnings) console.warn(`  ⚠ ${w}`);
