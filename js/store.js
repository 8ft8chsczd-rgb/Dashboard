// Laden der Inhalte (data/*.json) und Speichern des Lernfortschritts (localStorage).

const NS = 'lernapp:v1:';

const COLORS = {
  blau: '#0a84ff', blue: '#0a84ff',
  gruen: '#30d158', 'grün': '#30d158', green: '#30d158',
  orange: '#ff9f0a',
  rot: '#ff453a', red: '#ff453a',
  gelb: '#ffd60a', yellow: '#ffd60a',
  lila: '#bf5af2', violett: '#bf5af2', purple: '#bf5af2',
  pink: '#ff375f', rosa: '#ff375f',
  tuerkis: '#64d2ff', 'türkis': '#64d2ff', cyan: '#64d2ff',
  teal: '#40c8e0', mint: '#66d4cf',
  indigo: '#5e5ce6',
  braun: '#ac8e68', brown: '#ac8e68',
  grau: '#8e8e93', gray: '#8e8e93', grey: '#8e8e93',
};
const PALETTE = ['#0a84ff', '#ff9f0a', '#30d158', '#bf5af2', '#ff375f', '#64d2ff', '#5e5ce6', '#ffd60a'];

let subjectsPromise = null;
export const loadErrors = [];

function hash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function lowerKeys(obj) {
  const o = {};
  for (const [k, v] of Object.entries(obj || {})) o[k.toLowerCase()] = v;
  return o;
}

function pick(obj, ...keys) {
  for (const k of keys) {
    const v = obj[k];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return undefined;
}

// Arrays werden zu Aufzählungen, alles andere zu Text.
function toText(v) {
  if (Array.isArray(v)) return v.map((x) => (/^\s*([-•*]|\d+[.)])\s/.test(String(x)) ? String(x) : `- ${x}`)).join('\n');
  return String(v);
}

function resolveColor(c, i) {
  if (typeof c === 'string') {
    const k = c.trim().toLowerCase();
    if (COLORS[k]) return COLORS[k];
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(k)) return k;
  }
  return PALETTE[i % PALETTE.length];
}

function uniqueIds(items) {
  const seen = new Map();
  for (const it of items) {
    const n = seen.get(it.id) || 0;
    seen.set(it.id, n + 1);
    if (n) it.id = `${it.id}~${n}`;
  }
  return items;
}

// Bildpfade: "bilder/x.png" wird zu "data/bilder/x.png"; volle Pfade/URLs bleiben.
function imgPath(p) {
  if (!p) return null;
  const s = String(p).trim();
  return /^(https?:|data:|blob:|\/|\.\/|data\/)/i.test(s) ? s : `data/${s}`;
}

function bool(v) {
  if (v === undefined) return undefined;
  if (typeof v === 'string') return !/^(false|nein|0|no)$/i.test(v.trim());
  return Boolean(v);
}

function normCard(raw) {
  const c = lowerKeys(raw);
  const front = pick(c, 'front', 'vorne', 'vorderseite', 'frage', 'question', 'begriff', 'q');
  const back = pick(c, 'back', 'hinten', 'rückseite', 'rueckseite', 'antwort', 'answer', 'definition', 'a');
  const frontImage = imgPath(pick(c, 'frontimage', 'bildvorne', 'bild_vorne', 'skizzevorne'));
  const backImage = imgPath(pick(c, 'backimage', 'bildhinten', 'bild_hinten', 'skizzehinten', 'bild', 'image', 'skizze'));
  // Eine Seite darf auch nur aus einer Skizze bestehen.
  if ((front === undefined && !frontImage) || (back === undefined && !backImage)) return null;
  const frontText = front === undefined ? '' : toText(front);
  return {
    id: String(c.id ?? `k${hash(frontText || frontImage)}`),
    front: frontText,
    back: back === undefined ? '' : toText(back),
    frontImage,
    backImage,
    invert: bool(pick(c, 'invert', 'invertieren')),
    topic: String(pick(c, 'topic', 'kapitel', 'thema') ?? '').trim(),
    nr: String(pick(c, 'nr', 'nummer', 'number') ?? '').trim(),
    title: String(pick(c, 'title', 'titel', 'überschrift', 'ueberschrift') ?? '').trim(),
  };
}

const NO_SHUFFLE = /(alle|keine)\s+(der\s+)?(oben\s+)?(genannten|anderen|antworten)|beide|weder|sowohl/i;

function toIndex(v, options) {
  if (typeof v === 'number') return v;
  const s = String(v).trim();
  const exact = options.findIndex((o) => o.trim() === s);
  if (exact >= 0) return exact;
  if (/^[a-z]$/i.test(s)) return s.toLowerCase().charCodeAt(0) - 97;
  if (/^\d+$/.test(s)) return Number(s);
  return -1;
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const arr = (v) => (Array.isArray(v) ? v : []);
const num = (v) => (typeof v === 'number' ? v : Number(String(v ?? '').trim().replace(/\s/g, '').replace(',', '.')));

// Index einer Antwort: Buchstabe, eigene Kennzeichnung (z. B. „X“), Text oder Zahl
function choiceIndex(v, choices, labels) {
  if (labels) {
    const k = labels.findIndex((l) => String(l).trim().toLowerCase() === String(v).trim().toLowerCase());
    if (k >= 0) return k;
  }
  return toIndex(v, choices);
}

// Zuordnung: Elemente links, je Spalte eine Auswahl (Beschreibungen, Beispiele oder Kategorien)
function normMatch(q) {
  const items = arr(pick(q, 'items', 'elemente', 'begriffe')).map(toText);
  let columns = pick(q, 'columns', 'spalten');
  if (!Array.isArray(columns)) columns = [{ choices: pick(q, 'choices', 'kategorien', 'categories', 'optionen', 'options'), answers: pick(q, 'answers', 'correct', 'lösung', 'loesung') }];
  const cols = columns.map((c) => {
    const cc = lowerKeys(c);
    const choices = arr(pick(cc, 'choices', 'options', 'optionen', 'kategorien')).map(toText);
    const labels = Array.isArray(cc.labels) && cc.labels.length === choices.length ? cc.labels.map(String) : null;
    const answers = arr(pick(cc, 'answers', 'correct', 'lösung', 'loesung')).map((a) => choiceIndex(a, choices, labels));
    return { title: String(pick(cc, 'title', 'titel') ?? ''), choices, labels: labels || choices.map((_, k) => LETTERS[k]), answers };
  });
  const ok = items.length >= 2 && cols.length && cols.every((c) => c.choices.length >= 2
    && c.answers.length === items.length && c.answers.every((a) => Number.isInteger(a) && a >= 0 && a < c.choices.length));
  return ok ? { type: 'match', items, columns: cols } : null;
}

// Reihenfolge: items in Anzeige-Reihenfolge + answer (richtige Abfolge); ohne answer sind items schon richtig sortiert
function normOrder(q) {
  const items = arr(pick(q, 'items', 'elemente', 'schritte')).map(toText);
  const labels = Array.isArray(q.labels) && q.labels.length === items.length ? q.labels.map(String) : items.map((_, k) => LETTERS[k]);
  const given = pick(q, 'answer', 'correct', 'order', 'lösung', 'loesung', 'reihenfolge');
  const order = Array.isArray(given) ? given.map((a) => choiceIndex(a, items, labels)) : items.map((_, k) => k);
  const ok = items.length >= 2 && order.length === items.length && new Set(order).size === items.length
    && order.every((a) => Number.isInteger(a) && a >= 0 && a < items.length);
  return ok ? { type: 'order', items, labels, order, shuffle: !Array.isArray(given) } : null;
}

// Rechnen: Zahlenfelder (Sollwert, optional Alternativwerte wie 0,25 statt 25 %) und Auswahlfelder für die Einordnung
// Toleranz ohne Angabe: 1,5 % des Werts, mindestens 0,011 (Rundung)
function normCalc(q) {
  let fields = pick(q, 'fields', 'felder', 'ergebnisse');
  if (!Array.isArray(fields)) fields = [{ value: pick(q, 'value', 'wert', 'ergebnis', 'answer', 'lösung'), unit: pick(q, 'unit', 'einheit'), label: pick(q, 'label') }];
  const f = fields.map((x) => {
    const c = lowerKeys(x);
    const label = String(pick(c, 'label', 'name') ?? '');
    const options = pick(c, 'options', 'optionen', 'auswahl');
    if (Array.isArray(options)) {
      const opts = options.map((o) => toText(o));
      return { kind: 'choice', label, options: opts, answer: toIndex(pick(c, 'answer', 'correct', 'lösung', 'loesung', 'richtig') ?? '', opts) };
    }
    const value = num(pick(c, 'value', 'wert', 'ergebnis'));
    const tol = pick(c, 'tol', 'toleranz');
    return {
      kind: 'number',
      label,
      values: [value, ...arr(pick(c, 'alt', 'alternativen')).map(num)].filter(Number.isFinite),
      value,
      unit: String(pick(c, 'unit', 'einheit') ?? ''),
      tol: tol !== undefined ? num(tol) : null,
    };
  });
  const ok = f.length && f.every((x) => (x.kind === 'choice'
    ? x.options.length >= 2 && x.answer >= 0 && x.answer < x.options.length
    : Number.isFinite(x.value)));
  return ok ? { type: 'calc', fields: f } : null;
}

function normQuiz(raw) {
  const q = lowerKeys(raw);
  const question = pick(q, 'question', 'frage');
  if (question === undefined) return null;
  const questionText = toText(question);
  const type = String(pick(q, 'type', 'typ') ?? '').trim().toLowerCase();
  const base = {
    id: String(q.id ?? `q${hash(questionText)}`),
    question: questionText,
    explanation: toText(pick(q, 'explanation', 'erklärung', 'erklaerung', 'begründung', 'begruendung', 'hinweis', 'rechenweg') ?? ''),
    image: imgPath(pick(q, 'image', 'bild', 'skizze')),
    invert: bool(pick(q, 'invert', 'invertieren')),
    topic: String(pick(q, 'topic', 'kapitel', 'thema') ?? '').trim(),
    ref: String(pick(q, 'ref', 'karte', 'quelle') ?? '').trim(),
    tag: String(pick(q, 'tag') ?? '').trim(),
  };

  if (['cloze', 'lücke', 'luecke', 'lückentext', 'lueckentext'].includes(type)) {
    const answers = [...questionText.matchAll(/\{\{((?:[^{}]|\{[^{}]*\})+)\}\}/g)].map((m) => m[1].split('|').map((a) => a.trim()).filter(Boolean));
    return answers.length && answers.every((a) => a.length) ? { ...base, type: 'cloze', answers } : null;
  }
  if (['match', 'zuordnung', 'zuordnen'].includes(type)) { const m = normMatch(q); return m && { ...base, ...m }; }
  if (['order', 'reihenfolge'].includes(type)) { const m = normOrder(q); return m && { ...base, ...m }; }
  if (['calc', 'rechnen', 'rechnung'].includes(type)) { const m = normCalc(q); return m && { ...base, ...m }; }
  if (['open', 'offen', 'frei'].includes(type)) {
    const answer = pick(q, 'answer', 'antwort', 'lösung', 'loesung', 'musterlösung');
    return answer === undefined ? null : { ...base, type: 'open', answer: toText(answer) };
  }

  // Multiple Choice / Richtig-Falsch
  let options = pick(q, 'options', 'optionen', 'antworten', 'answers', 'choices', 'auswahl');
  let correct = pick(q, 'correct', 'richtig', 'lösung', 'loesung', 'answer', 'antwort', 'korrekt');
  let tf = false;
  if (!Array.isArray(options) && typeof correct === 'boolean') {
    options = ['Richtig', 'Falsch'];
    correct = correct ? 0 : 1;
    tf = true;
  }
  if (!Array.isArray(options) || options.length < 2 || correct === undefined) return null;
  options = options.map((o) => toText(o));

  const list = Array.isArray(correct) ? correct : [correct];
  const idx = [...new Set(list.map((v) => toIndex(v, options)))]
    .filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
    .sort((a, b) => a - b);
  if (!idx.length) return null;

  const explicitShuffle = pick(q, 'shuffle', 'mischen');
  return {
    ...base,
    type: 'mc',
    tf,
    options,
    correct: idx,
    multi: bool(pick(q, 'multi', 'mehrfach', 'mehrfachauswahl')) || idx.length > 1,
    shuffle: explicitShuffle !== undefined
      ? Boolean(explicitShuffle)
      : options.length > 2 && !options.some((o) => NO_SHUFFLE.test(o)),
  };
}

// Klausuraufgabe: Aufgabentext + Musterlösung, zum Aufdecken und Selbst-Einstufen
function normExam(raw) {
  const e = lowerKeys(raw);
  const question = pick(e, 'question', 'aufgabe', 'aufgabenstellung', 'frage', 'text');
  const answer = pick(e, 'answer', 'lösung', 'loesung', 'musterlösung', 'musterloesung', 'antwort');
  const image = imgPath(pick(e, 'image', 'bild', 'skizze'));
  const answerImage = imgPath(pick(e, 'answerimage', 'lösungsbild', 'loesungsbild', 'bildlösung', 'bildloesung'));
  if ((question === undefined && !image) || (answer === undefined && !answerImage)) return null;
  const questionText = question === undefined ? '' : toText(question);
  const points = num(pick(e, 'points', 'punkte'));
  return {
    id: String(e.id ?? `a${hash(questionText || image)}`),
    label: String(pick(e, 'label', 'art') ?? 'Aufgabe').trim(),
    nr: String(pick(e, 'nr', 'nummer', 'number') ?? '').trim(),
    title: String(pick(e, 'title', 'titel') ?? '').trim(),
    question: questionText,
    answer: answer === undefined ? '' : toText(answer),
    image,
    answerImage,
    invert: bool(pick(e, 'invert', 'invertieren')),
    points: Number.isFinite(points) ? points : null,
    topic: String(pick(e, 'topic', 'kapitel', 'thema') ?? '').trim(),
    source: String(pick(e, 'source', 'gruppe', 'abschnitt', 'klausur') ?? '').trim(),
    origin: toText(pick(e, 'origin', 'quelle') ?? ''),
    note: toText(pick(e, 'note', 'herkunft', 'anmerkung') ?? ''),
    ref: String(pick(e, 'ref', 'karte', 'karten') ?? '').trim(),
  };
}

// Prüfungsfrage (Führerschein-Stil): genau wie im Fragebogen, Antworten zum Ankreuzen
const ANSWER_REF = /Antwort(?:en)?\s+\d/; // Erklärung nennt Antworten per Nummer → Reihenfolge nicht mischen
function normTheory(raw) {
  const t = lowerKeys(raw);
  const question = pick(t, 'question', 'frage');
  let options = pick(t, 'options', 'antworten', 'optionen', 'answers');
  const correct = pick(t, 'correct', 'richtig', 'lösung', 'loesung');
  if (question === undefined || !Array.isArray(options) || options.length < 2 || correct === undefined) return null;
  options = options.map((o) => toText(o));
  const idx = [...new Set((Array.isArray(correct) ? correct : [correct]).map((v) => toIndex(v, options)))]
    .filter((n) => Number.isInteger(n) && n >= 0 && n < options.length)
    .sort((a, b) => a - b);
  if (!idx.length) return null;
  const questionText = toText(question);
  const explanation = toText(pick(t, 'explanation', 'erklärung', 'erklaerung', 'begründung') ?? '');
  return {
    id: String(t.id ?? `p${hash(questionText)}`),
    area: String(pick(t, 'area', 'bereich') ?? '').trim(),
    topic: String(pick(t, 'topic', 'thema', 'kapitel') ?? '').trim(),
    question: questionText,
    options,
    correct: idx,
    explanation,
    source: String(pick(t, 'source', 'quelle') ?? '').trim(),
    image: imgPath(pick(t, 'image', 'bild', 'skizze')),
    explanationImage: imgPath(pick(t, 'explanationimage', 'erklaerungsbild', 'lösungsbild', 'loesungsbild')),
    invert: bool(pick(t, 'invert', 'invertieren')),
    shuffle: options.length > 2 && !options.some((o) => NO_SHUFFLE.test(o)) && !ANSWER_REF.test(explanation),
  };
}

const CARD_KEYS = ['cards', 'karteikarten', 'karten', 'flashcards'];
const QUIZ_KEYS = ['quiz', 'quizfragen', 'fragen', 'questions'];
const EXAM_KEYS = ['exam', 'klausur', 'klausurfragen', 'klausuraufgaben', 'aufgaben'];
const THEORY_KEYS = ['theory', 'pruefungsfragen', 'prüfungsfragen', 'pruefung', 'theorie'];

function normSubject(raw, file, i) {
  const d = lowerKeys(raw);
  const id = String(d.id ?? file.replace(/\.json$/i, '')).trim();
  let rawCards = [...(pick(d, ...CARD_KEYS) || [])];
  let rawQuiz = [...(pick(d, ...QUIZ_KEYS) || [])];
  let rawExam = [...(pick(d, ...EXAM_KEYS) || [])];

  // Kapitel: entweder Liste von Namen (nur Reihenfolge) oder Kapitel-Objekte mit eigenen Karten/Fragen.
  const order = [];
  const rawChapters = pick(d, 'chapters', 'kapitel');
  if (Array.isArray(rawChapters)) {
    for (const ch of rawChapters) {
      if (typeof ch === 'string') { order.push(ch.trim()); continue; }
      const c = lowerKeys(ch);
      const name = String(pick(c, 'name', 'titel', 'title', 'kapitel') ?? '').trim();
      if (!name) continue;
      order.push(name);
      rawCards = rawCards.concat((pick(c, ...CARD_KEYS) || []).map((x) => ({ ...x, topic: name })));
      rawQuiz = rawQuiz.concat((pick(c, ...QUIZ_KEYS) || []).map((x) => ({ ...x, topic: name })));
      rawExam = rawExam.concat((pick(c, ...EXAM_KEYS) || []).map((x) => ({ ...x, topic: name })));
    }
  }

  const invertImages = bool(pick(d, 'invertimages', 'bilderinvertieren', 'invert')) ?? false;
  const cards = uniqueIds(rawCards.map(normCard).filter(Boolean));
  const quiz = uniqueIds(rawQuiz.map(normQuiz).filter(Boolean));
  const exam = uniqueIds(rawExam.map(normExam).filter(Boolean));
  const rawTheory = [...(pick(d, ...THEORY_KEYS) || [])];
  const theory = uniqueIds(rawTheory.map(normTheory).filter(Boolean));
  for (const it of [...cards, ...quiz, ...exam, ...theory]) it.invert = it.invert ?? invertImages;

  // Klausuraufgaben ohne Kapitel gelten für jede Kapitel-Auswahl (kein Eintrag „Ohne Kapitel“)
  const names = order.filter(Boolean);
  for (const it of [...cards, ...quiz, ...exam]) if (it.topic && !names.includes(it.topic)) names.push(it.topic);
  const chapters = names.map((n) => ({ id: n, name: n }));
  if (chapters.length && [...cards, ...quiz].some((it) => !it.topic)) chapters.push({ id: '', name: 'Ohne Kapitel' });
  // Karten nach Kapitel-Reihenfolge sortieren (stabil, innerhalb eines Kapitels Original-Reihenfolge)
  if (chapters.length) {
    const rank = (t) => { const k = names.indexOf(t); return k < 0 ? names.length : k; };
    cards.sort((a, b) => rank(a.topic) - rank(b.topic));
  }
  const skippedCards = rawCards.length - cards.length;
  const skippedQuiz = rawQuiz.length - quiz.length;
  const skippedExam = rawExam.length - exam.length;
  const skippedTheory = rawTheory.length - theory.length;
  if (skippedCards || skippedQuiz || skippedExam || skippedTheory) {
    loadErrors.push(`${file}: ${[skippedCards && `${skippedCards} Karte(n)`, skippedQuiz && `${skippedQuiz} Quizfrage(n)`, skippedExam && `${skippedExam} Klausuraufgabe(n)`, skippedTheory && `${skippedTheory} Prüfungsfrage(n)`].filter(Boolean).join(' und ')} unvollständig – übersprungen.`);
  }
  return {
    id,
    name: String(pick(d, 'name', 'titel', 'title', 'fach') ?? id),
    icon: String(pick(d, 'icon', 'symbol', 'emoji') ?? '📘'),
    color: resolveColor(pick(d, 'color', 'farbe'), i),
    description: String(pick(d, 'description', 'beschreibung') ?? ''),
    chapters,
    cards,
    quiz,
    exam,
    theory,
  };
}

async function getJSON(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

export function loadSubjects() {
  if (!subjectsPromise) {
    subjectsPromise = (async () => {
      const index = await getJSON('data/index.json');
      const files = Array.isArray(index) ? index : (pick(lowerKeys(index), 'subjects', 'faecher', 'fächer', 'files') || []);
      const loaded = await Promise.all(files.map(async (file, i) => {
        try {
          return normSubject(await getJSON(`data/${file}`), file, i);
        } catch (err) {
          console.error(err);
          loadErrors.push(`${file} konnte nicht gelesen werden (${err.message}).`);
          return null;
        }
      }));
      return loaded.filter(Boolean);
    })().catch((err) => {
      subjectsPromise = null;
      throw err;
    });
  }
  return subjectsPromise;
}

export async function getSubject(id) {
  const all = await loadSubjects();
  return all.find((s) => s.id === id) || null;
}

// ---------- Fortschritt ----------

function read(key, fallback) {
  try {
    const v = localStorage.getItem(NS + key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(NS + key, JSON.stringify(value));
  } catch {
    /* Speicher nicht verfügbar (z. B. privater Modus) */
  }
}

export const getKnown = (subjectId) => new Set(read(`known:${subjectId}`, []));
export const setKnown = (subjectId, set) => write(`known:${subjectId}`, [...set]);

export function countKnown(subject) {
  const known = getKnown(subject.id);
  return subject.cards.reduce((n, c) => n + (known.has(c.id) ? 1 : 0), 0);
}

export const getPrefs = (subjectId) => read(`prefs:${subjectId}`, {});
export const setPrefs = (subjectId, patch) => write(`prefs:${subjectId}`, { ...getPrefs(subjectId), ...patch });

// ---------- Kapitel-Auswahl ----------
// null = alle Kapitel, sonst Liste der gewählten Kapitel-IDs.

export function getChapterSelection(subject) {
  if (!subject.chapters.length) return null;
  const sel = getPrefs(subject.id).chapters;
  if (!Array.isArray(sel)) return null;
  const valid = sel.filter((id) => subject.chapters.some((c) => c.id === id));
  return valid.length && valid.length < subject.chapters.length ? valid : null;
}

export function setChapterSelection(subject, ids) {
  const keep = Array.isArray(ids) && ids.length && ids.length < subject.chapters.length ? ids : null;
  setPrefs(subject.id, { chapters: keep });
}

export const inSelection = (item, sel) => !sel || sel.includes(item.topic);
// Klausuraufgaben ohne Kapitel sind immer dabei
export const examInSelection = (item, sel) => !item.topic || inSelection(item, sel);

export function chapterSummary(subject, sel) {
  if (!sel) return 'Alle Kapitel';
  const names = subject.chapters.filter((c) => sel.includes(c.id)).map((c) => c.name);
  if (names.length === 1) return names[0];
  return `${names[0]} + ${names.length - 1} ${names.length === 2 ? 'weiteres' : 'weitere'}`;
}

export const getQuizStats = (subjectId) => read(`quiz:${subjectId}`, {});

export function saveQuizResult(subjectId, correct, total) {
  const stats = getQuizStats(subjectId);
  const pct = total ? Math.round((correct / total) * 100) : 0;
  write(`quiz:${subjectId}`, {
    last: { correct, total, pct, at: Date.now() },
    best: Math.max(stats.best ?? 0, pct),
    runs: (stats.runs ?? 0) + 1,
  });
}

// ---------- Klausurfragen ----------
// Selbst-Einstufung pro Aufgabe: 0 = nicht gewusst, 1 = teilweise, 2 = gewusst (fehlt = neu)

export const EXAM_LEVELS = ['Nicht gewusst', 'Teilweise', 'Gewusst'];
export const getExamStatus = (subjectId) => new Map(Object.entries(read(`exam:${subjectId}`, {})));
export const setExamStatus = (subjectId, map) => write(`exam:${subjectId}`, Object.fromEntries(map));

export function examCounts(items, status) {
  const n = { 0: 0, 1: 0, 2: 0, neu: 0, total: items.length };
  for (const it of items) {
    const v = status.get(it.id);
    if (v === 0 || v === 1 || v === 2) n[v] += 1; else n.neu += 1;
  }
  return n;
}

// ---------- Prüfungsfragen (Führerschein-Stil) ----------
// Pro Frage: s = richtig in Folge, r/w = richtig/falsch insgesamt, l = letzte Antwort (1 richtig, 0 falsch), t = Zeitpunkt
// Gelernt = THEORY_GOAL-mal hintereinander richtig; eine falsche Antwort setzt die Serie zurück.

export const THEORY_GOAL = 2;
export const getTheoryStatus = (subjectId) => new Map(Object.entries(read(`theory:${subjectId}`, {})));
export const setTheoryStatus = (subjectId, map) => write(`theory:${subjectId}`, Object.fromEntries(map));

// neu | falsch | einmal (richtig, aber noch nicht gelernt) | gelernt
export function theoryState(st) {
  if (!st) return 'neu';
  if (st.l === 0) return 'falsch';
  return st.s >= THEORY_GOAL ? 'gelernt' : 'einmal';
}

export function recordTheoryAnswer(map, id, ok) {
  const st = { s: 0, r: 0, w: 0, ...(map.get(id) || {}) };
  if (ok) { st.s += 1; st.r += 1; st.l = 1; } else { st.s = 0; st.w += 1; st.l = 0; }
  st.t = Date.now();
  map.set(id, st);
  return st;
}

export function theoryCounts(items, map) {
  const n = { neu: 0, falsch: 0, einmal: 0, gelernt: 0, total: items.length };
  for (const it of items) n[theoryState(map.get(it.id))] += 1;
  return n;
}

export const getTheoryMarks = (subjectId) => new Set(read(`theoryMarks:${subjectId}`, []));
export const setTheoryMarks = (subjectId, set) => write(`theoryMarks:${subjectId}`, [...set]);

// Prüfungssimulation: Verlauf (neueste zuerst) und eine laufende Simulation
export const getSimHistory = (subjectId) => read(`theorySim:${subjectId}`, []);
export function addSimResult(subjectId, entry) {
  write(`theorySim:${subjectId}`, [entry, ...getSimHistory(subjectId)].slice(0, 30));
}
export const getSimRun = (subjectId) => read(`theorySimRun:${subjectId}`, null);
export function setSimRun(subjectId, run) {
  if (run) write(`theorySimRun:${subjectId}`, run);
  else { try { localStorage.removeItem(`${NS}theorySimRun:${subjectId}`); } catch { /* egal */ } }
}
