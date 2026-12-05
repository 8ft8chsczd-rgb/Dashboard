import {
  getSubject, getPrefs, setPrefs, getQuizStats, saveQuizResult, getChapterSelection, inSelection, chapterSummary,
} from '../store.js';
import {
  esc, fmt, inline, icons, navbar, shuffle, notFound, observeLargeTitle, segmented, figureHtml, plainLength,
} from '../ui.js';
import { openChapterSheet } from '../chapters.js';
import { openCardSheet } from '../cardsheet.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const RING_C = 2 * Math.PI * 52;

// Nur Karten mit kurzer Rückseite taugen als Multiple-Choice-Frage
// (lange Stichpunkt-Antworten wären als Antwortmöglichkeiten unlesbar).
const MAX_ANSWER_CHARS = 320;
const MAX_ANSWER_LINES = 8;
function answerCards(s) {
  const withBack = s.cards.filter((c) => {
    const b = c.back.trim();
    return b && plainLength(b) <= MAX_ANSWER_CHARS && b.split('\n').length <= MAX_ANSWER_LINES;
  });
  return new Set(withBack.map((c) => c.back.trim())).size >= 2 ? withBack : [];
}

export function cardQuestionCount(s, sel) {
  return answerCards(s).filter((c) => inSelection(c, sel)).length;
}

// Aus jeder Karteikarte wird eine Multiple-Choice-Frage: Vorderseite = Frage,
// Rückseite = richtige Antwort, falsche Antworten = Rückseiten anderer Karten
// (bevorzugt aus demselben Kapitel).
function cardQuestions(s, sel) {
  const all = answerCards(s);
  return all.filter((c) => inSelection(c, sel)).map((c) => {
    const own = c.back.trim();
    const pool = shuffle(all.filter((o) => o.back.trim() !== own));
    if (c.topic) pool.sort((a, b) => Number(b.topic === c.topic) - Number(a.topic === c.topic));
    const wrong = [];
    for (const o of pool) {
      const t = o.back.trim();
      if (!wrong.includes(t)) wrong.push(t);
      if (wrong.length === 3) break;
    }
    const options = shuffle([own, ...wrong]);
    return {
      id: `card:${c.id}`, kind: 'card', type: 'mc', question: c.front, image: c.frontImage, invert: c.invert, topic: c.topic,
      options, correct: [options.indexOf(own)], explanation: '', shuffle: false,
    };
  });
}

const TYPE_TAG = {
  cloze: 'Lückentext', match: 'Zuordnung', order: 'Reihenfolge', open: 'Offene Frage', calc: 'Rechenaufgabe',
};

// Antwortreihenfolge mischen (Multiple Choice) bzw. Reihenfolge-Aufgaben durcheinanderbringen
function prepare(q) {
  if (q.type === 'order') {
    if (!q.shuffle) return { ...q };
    let disp = shuffle(q.items.map((_, k) => k));
    if (disp.every((k, n) => k === n)) disp = [...disp.slice(1), disp[0]];
    return {
      ...q, items: disp.map((k) => q.items[k]), labels: disp.map((_, n) => LETTERS[n]), order: q.order.map((k) => disp.indexOf(k)),
    };
  }
  if (q.type !== 'mc') return { ...q };
  const idx = q.options.map((_, k) => k);
  const ord = q.shuffle ? shuffle(idx) : idx;
  const correct = q.correct.map((c) => ord.indexOf(c)).sort((a, b) => a - b);
  return { ...q, options: ord.map((k) => q.options[k]), correct, multi: Boolean(q.multi) || correct.length > 1 };
}

// ---------- Prüfen ----------

const plain = (s) => String(s).replace(/\*\*|_\{|\^\{|\}/g, '');

// Tippfehler-tolerant vergleichen: Groß/klein, Umlaute, Bindestriche, Leerzeichen, Satzzeichen
const SUBSCRIPT = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₐ': 'a', 'ₑ': 'e', 'ₒ': 'o', 'ᵤ': 'u', 'ᵥ': 'v' };
// Griechische Buchstaben dürfen ausgeschrieben werden („sigma'“ statt „σ'“) – die iPad-Tastatur hat sie nicht
const GREEK = {
  α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', η: 'eta', θ: 'theta', κ: 'kappa', λ: 'lambda',
  μ: 'my', ν: 'ny', π: 'pi', ρ: 'rho', σ: 'sigma', ς: 'sigma', τ: 'tau', φ: 'phi', ϕ: 'phi', ψ: 'psi', ω: 'omega',
};
function normAnswer(s) {
  return plain(s).replace(/[₀-₉ₐₑₒᵤᵥ]/g, (c) => SUBSCRIPT[c]).replace(/_/g, '').toLowerCase().normalize('NFC')
    .replace(/[α-ωϕ]/g, (c) => GREEK[c] ?? c).replace(/\b(mu|nu)\b/g, (w) => (w === 'mu' ? 'my' : 'ny'))
    .replace(/(\d)[.,](\d)/g, '$1,$2') // 0.002 = 0,002
    .replace(/[–—−]/g, '-').replace(/\s*-\s*/g, '-')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[„“”"'’‘´`.!?:;]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    // „Schubspannung“ = „Scherspannung“, „null“ = „0“
    .replace(/schub(?=spannung|festigkeit)/g, 'scher').replace(/^null$/, '0');
}

function clozeOk(input, alternatives) {
  const v = normAnswer(input);
  if (!v) return false;
  // Zusatz in Klammern ist freiwillig: „Porenwasserdruck (neutrale Spannung)“ → „Porenwasserdruck“ reicht
  const variants = alternatives.flatMap((a) => [a, a.replace(/\s*\([^)]*\)/g, '')]).filter((a) => a.trim());
  const compact = (t) => t.replace(/ /g, '');
  // Beugungsendungen sind egal („Normalspannungen“ statt „Normalspannung“, „erzwungen“ statt „erzwungener“)
  const word = (t) => /^\p{L}{5,}$/u.test(t);
  const stem = (t) => t.replace(/(?:en|er|es|em|e|n|s)$/, '').replace(/(?:en|er|es|em|e|n|s)$/, '');
  return variants.some((a) => {
    const n = normAnswer(a);
    // Einheit zusätzlich eingetippt („20-40 m“) zählt auch
    return v === n || compact(v) === compact(n) || (v.startsWith(n) && /^ ?(m|cm|mm|kn|%|°|grad)$/.test(v.slice(n.length)))
      || (word(v) && word(n) && stem(v) === stem(n));
  });
}

// Zahl am Anfang der Eingabe, Einheit dahinter wird ignoriert („19,9 kN/m³“, „25 %“, „-0,5“)
function parseNum(s) {
  const m = String(s).replace(/\s/g, '').replace(/^−/, '-').replace(',', '.').match(/^-?(\d+\.?\d*|\.\d+)/);
  return m ? Number(m[0]) : NaN;
}

const fmtNum = (v) => String(v).replace('.', ',');

export async function renderQuiz(el, id) {
  const s = await getSubject(id);
  if (!s) return notFound(el);

  const back = { href: `#/fach/${encodeURIComponent(s.id)}`, label: s.name };
  const hasChapters = s.chapters.length > 1;
  let sel = getChapterSelection(s);
  const prefs = getPrefs(s.id);
  let source = ['all', 'quiz', 'cards'].includes(prefs.quizSource) ? prefs.quizSource : 'all';
  let count = prefs.quizCount ?? 10;

  const nQuiz = () => s.quiz.filter((x) => inSelection(x, sel)).length;
  const nCards = () => cardQuestionCount(s, sel);
  // Gewählte Quelle, falls es dafür Fragen gibt – sonst die vorhandene
  function effSource() {
    if (!nQuiz()) return 'cards';
    if (!nCards()) return 'quiz';
    return source;
  }

  let state = 'setup';
  let qs = [];
  let i = 0;
  let results = [];
  let revealed = false;
  let isRetry = false;
  let stopObserver = () => {};
  // Antwort-Zustand der aktuellen Frage
  let selected = new Set(); // Multiple Choice
  let picks = []; // Zuordnung: [Spalte][Zeile] = gewählter Index
  let seq = []; // Reihenfolge: angetippte Elemente
  let shown = false; // Offene Frage: Lösung aufgedeckt
  let calcPick = []; // Rechnen: gewählte Einordnung je Auswahlfeld

  const available = (src) => (src === 'quiz' ? nQuiz() : src === 'cards' ? nCards() : nQuiz() + nCards());

  function setView(html, { large = false, title = 'Quiz' } = {}) {
    stopObserver();
    el.innerHTML = navbar({ back, title, large }) + html;
    stopObserver = large ? observeLargeTitle(el) : () => {};
  }

  // ---------- Start ----------

  function drawSetup() {
    state = 'setup';
    const src = effSource();
    const avail = available(src);
    const qN = nQuiz();
    const cN = nCards();
    const stats = getQuizStats(s.id);
    const chapterRow = hasChapters
      ? `<button type="button" class="group-row link-row" data-act="chapters">
          <span class="row-label">Kapitel</span>
          <span class="row-value">${esc(chapterSummary(s, sel))}</span>${icons.chevronRight}
        </button>`
      : '';

    if (!avail) {
      setView(`<main class="page narrow"><h1 class="large-title">Quiz</h1>
        ${chapterRow ? `<div class="group">${chapterRow}</div>` : ''}
        <div class="empty-state static"><div class="empty-icon">${icons.quiz}</div>
        <h2>Keine Fragen</h2><p>${sel ? 'In den gewählten Kapiteln gibt es keine Quizfragen und zu wenige Karteikarten.' : 'Für dieses Fach gibt es noch keine Quizfragen und zu wenige Karteikarten.'}</p></div></main>`, { large: true });
      return;
    }

    const counts = [5, 10, 20, 50].filter((n) => n < avail);
    const countVal = counts.includes(count) ? count : 'all';
    const sourceInfo = [
      qN && `${qN} Quizfragen`,
      cN && `${cN} Fragen aus Karteikarten`,
    ].filter(Boolean).join(' und ');

    setView(`<main class="page narrow">
      <h1 class="large-title">Quiz</h1>
      ${stats.last ? `<div class="stat-row">
        <div class="stat"><span class="stat-val">${stats.last.correct}/${stats.last.total}</span><span class="stat-lbl">Letztes Quiz</span></div>
        <div class="stat"><span class="stat-val">${stats.best} %</span><span class="stat-lbl">Bestwert</span></div>
        <div class="stat"><span class="stat-val">${stats.runs}</span><span class="stat-lbl">Durchgänge</span></div>
      </div>` : ''}

      <div class="group-header">Einstellungen</div>
      <div class="group">
        ${chapterRow}
        ${qN && cN ? `<div class="group-row"><span class="row-label">Fragen</span>
          ${segmented('source', [['all', 'Alle'], ['quiz', 'Quiz'], ['cards', 'Karten']], src)}</div>` : ''}
        <div class="group-row"><span class="row-label">Anzahl</span>
          ${segmented('count', [...counts.map((n) => [n, String(n)]), ['all', 'Alle']], countVal)}</div>
      </div>
      <p class="group-footer">${sourceInfo} verfügbar.${cN ? ' Bei Fragen aus Karteikarten ist die Rückseite die richtige Antwort.' : ''}</p>

      <button class="primary-btn" data-act="start">Quiz starten</button>
    </main>`, { large: true });
  }

  function start(list, retry = false) {
    qs = list.map(prepare);
    i = 0;
    results = [];
    isRetry = retry;
    drawQuestion();
  }

  function startNew() {
    const src = effSource();
    const pool = [];
    if (src !== 'cards') pool.push(...s.quiz.filter((x) => inSelection(x, sel)).map((x) => ({ ...x, kind: 'quiz' })));
    if (src !== 'quiz') pool.push(...cardQuestions(s, sel));
    const mixed = shuffle(pool);
    start(count === 'all' ? mixed : mixed.slice(0, count));
  }

  // ---------- Frage ----------

  const lastResult = () => results[results.length - 1];

  // ---------- Verweis auf Karteikarten ----------

  const cardById = new Map(s.cards.map((c) => [c.id, c]));
  function findCard(token) {
    const exact = s.cards.findIndex((c) => c.id === token || c.nr === token);
    if (exact >= 0) return [exact];
    // „Karte 3.21“ → 3.21a, 3.21b
    return s.cards.map((c, k) => (new RegExp(`^${token.replace(/\./g, '\\.')}[a-z]$`).test(c.nr || c.id) ? k : -1)).filter((k) => k >= 0);
  }
  // „Karte 1.1“, „Karten 3.6–3.8“, „Karten 3.6, 3.8“ → Karten-IDs
  function refCards(q) {
    if (q.kind === 'card') return cardById.has(q.id.slice(5)) ? [q.id.slice(5)] : [];
    const ids = [];
    for (const m of String(q.ref || '').matchAll(/(\d+(?:\.\d+)*[a-z]?)(?:\s*[–—-]\s*(\d+(?:\.\d+)*[a-z]?))?/g)) {
      const a = findCard(m[1]);
      const b = m[2] ? findCard(m[2]) : [];
      if (a.length && b.length) {
        for (let k = Math.min(a[0], b[0]); k <= Math.max(a[a.length - 1], b[b.length - 1]); k++) ids.push(s.cards[k].id);
      } else {
        a.forEach((k) => ids.push(s.cards[k].id));
      }
    }
    return [...new Set(ids)];
  }
  // Knopf „Karte 3.16 ansehen“ – ohne passende Karte bleibt der Verweis reiner Text
  function refHtml(q) {
    const ids = refCards(q);
    if (!ids.length) return q.ref ? `<div class="fb-ref">${esc(q.ref)}</div>` : '';
    const label = q.ref || 'Karteikarte';
    return `<button type="button" class="fb-ref-btn" data-cards="${ids.map(encodeURIComponent).join(',')}">${icons.cards}<span>${esc(label)} ansehen</span>${icons.chevronRight}</button>`;
  }

  function tagHtml(q) {
    const kind = q.kind === 'card' ? 'Aus Karteikarte' : q.tag || TYPE_TAG[q.type] || (q.tf ? 'Richtig oder falsch?' : 'Quizfrage');
    const extra = q.type === 'mc' && q.multi ? 'Eine oder mehrere Antworten richtig'
      : q.type === 'order' ? 'Der Reihe nach antippen' : null;
    return [kind, q.topic, extra].filter(Boolean).map(esc).join(' · ');
  }

  function questionTextHtml(q) {
    if (q.type !== 'cloze') return fmt(q.question);
    let k = 0;
    const marked = q.question.replace(/\{\{((?:[^{}]|\{[^{}]*\})+)\}\}/g, () => `⟦${k++}⟧`);
    return fmt(marked).replace(/⟦(\d+)⟧/g, (_, n) => {
      const w = Math.max(5, Math.min(18, plain(q.answers[n][0]).length + 2));
      return `<span class="gap-wrap"><input class="gap-in" data-gap="${n}" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Lücke ${Number(n) + 1}" style="--w:${w}ch"></span>`;
    });
  }

  // --- Multiple Choice ---
  function optClass(q, k) {
    if (!revealed) return selected.has(k) ? 'selected' : '';
    const isCorrect = q.correct.includes(k);
    if (isCorrect) return selected.has(k) ? 'correct' : 'correct missed';
    return selected.has(k) ? 'wrong' : 'dim';
  }
  function letterHtml(q, k) {
    if (revealed && q.correct.includes(k)) return icons.check;
    if (revealed && selected.has(k)) return icons.xmark;
    return LETTERS[k] ?? String(k + 1);
  }
  const mcHtml = (q) => `<div class="options" role="group">
    ${q.options.map((o, k) => `<button class="option ${optClass(q, k)}" data-opt="${k}" ${revealed ? 'disabled' : ''}>
      <span class="letter">${letterHtml(q, k)}</span><span class="opt-text">${fmt(o)}</span>
    </button>`).join('')}
  </div>`;

  // --- Zuordnung ---
  const compact = (col) => col.choices.every((c) => plain(c).length <= 14);
  function chipClass(col, ci, r, k) {
    const chosen = picks[ci][r] === k;
    if (!revealed) return chosen ? 'on' : '';
    const right = col.answers[r] === k;
    if (right) return chosen ? 'ok' : 'should';
    return chosen ? 'bad' : 'dim';
  }
  function matchHtml(q) {
    const legends = q.columns.filter((c) => !compact(c)).map((c) => `<div class="legend">
      ${c.title ? `<div class="legend-title">${esc(c.title)}</div>` : ''}
      ${c.choices.map((ch, k) => `<div class="legend-row"><b>${esc(c.labels[k])}</b><div>${inline(ch)}</div></div>`).join('')}
    </div>`).join('');
    return `<div class="match">
      ${legends}
      <div class="match-rows">
        ${q.items.map((it, r) => `<div class="match-row">
          <div class="match-item">${inline(it)}</div>
          ${q.columns.map((c, ci) => `<div class="chips${compact(c) ? ' wide' : ''}" role="group" aria-label="${esc(c.title || 'Auswahl')}">
            ${c.choices.map((ch, k) => `<button type="button" class="chip ${chipClass(c, ci, r, k)}" data-match="${ci}:${r}:${k}" ${revealed ? 'disabled' : ''}
              aria-pressed="${picks[ci][r] === k}">${compact(c) ? inline(ch) : esc(c.labels[k])}</button>`).join('')}
          </div>`).join('')}
        </div>`).join('')}
      </div>
    </div>`;
  }

  // --- Reihenfolge ---
  function orderHtml(q) {
    if (!revealed) {
      return `<div class="order-list">
        ${q.items.map((it, k) => {
          const p = seq.indexOf(k);
          return `<button type="button" class="order-item${p >= 0 ? ' picked' : ''}" data-order="${k}">
            <span class="order-num">${p >= 0 ? p + 1 : ''}</span><span class="opt-text">${fmt(it)}</span></button>`;
        }).join('')}
      </div>`;
    }
    // Aufgelöst: in richtiger Reihenfolge, eigene Position zum Vergleich
    return `<div class="order-list">
      ${q.order.map((k, pos) => {
        const mine = seq.indexOf(k);
        const ok = mine === pos;
        return `<div class="order-item ${ok ? 'ok' : 'bad'}">
          <span class="order-num">${pos + 1}</span><span class="opt-text">${fmt(q.items[k])}</span>
          ${ok ? '' : `<span class="order-mine">du: ${mine + 1}</span>`}</div>`;
      }).join('')}
    </div>`;
  }

  // --- Offene Frage ---
  const openHtml = (q) => (shown
    ? `<div class="solution"><div class="sol-title">Lösung</div><div class="sol-text">${fmt(q.answer)}</div>
        ${refHtml(q)}</div>`
    : '<p class="open-hint">Überleg dir die Antwort (gern laut oder auf Papier) und deck dann die Lösung auf.</p>');

  // --- Rechnen ---
  function calcChipsHtml(q, k) {
    const f = q.fields[k];
    return f.options.map((o, j) => {
      const chosen = calcPick[k] === j;
      let cls = chosen ? 'on' : '';
      if (revealed) cls = f.answer === j ? (chosen ? 'ok' : 'should') : (chosen ? 'bad' : 'dim');
      return `<button type="button" class="chip ${cls}" data-calc="${k}:${j}" ${revealed ? 'disabled' : ''} aria-pressed="${chosen}">${inline(o)}</button>`;
    }).join('');
  }
  const calcHtml = (q) => `<div class="calc">
    ${q.fields.map((f, k) => (f.kind === 'choice'
    ? `<div class="calc-row choice">
        <span class="calc-label">${inline(f.label || 'Einordnung')}</span>
        <div class="chips calc-choice" data-field="${k}" role="group" aria-label="${esc(plain(f.label || 'Einordnung'))}">${calcChipsHtml(q, k)}</div>
      </div>`
    : `<label class="calc-row">
        <span class="calc-label">${inline(f.label || 'Ergebnis')}</span>
        <span class="calc-box"><input class="calc-in" data-field="${k}" type="text" inputmode="${f.values.some((v) => v < 0) ? 'text' : 'decimal'}" autocomplete="off" enterkeyhint="${k + 1 < q.fields.length ? 'next' : 'done'}" aria-label="${esc(plain(f.label || 'Ergebnis'))}">
        ${f.unit ? `<span class="calc-unit">${esc(f.unit)}</span>` : ''}</span>
      </label>`)).join('')}
  </div>`;
  const refreshCalcChips = (q) => el.querySelectorAll('.calc-choice').forEach((box) => {
    box.innerHTML = calcChipsHtml(q, Number(box.dataset.field));
  });
  // Toleranz: 1,5 % bzw. Rundung auf 2 Nachkommastellen; bei sehr kleinen Werten (ε = −0,00125) höchstens 5 %
  const tolFor = (f, v) => f.tol ?? Math.max(Math.min(0.011, Math.abs(v) * 0.05), Math.abs(v) * 0.015);
  const calcOk = (f, input) => {
    const x = parseNum(input);
    if (!Number.isFinite(x)) return false;
    // „−0,125 %“ in ein Feld ohne Einheit getippt → −0,00125
    const xs = f.unit !== '%' && /%\s*$/.test(input) ? [x, x / 100] : [x];
    return xs.some((y) => f.values.some((v) => Math.abs(y - v) <= tolFor(f, v)));
  };
  const calcAnswerText = (f) => (f.kind === 'choice'
    ? inline(f.options[f.answer])
    : `${esc(fmtNum(f.value))}${f.unit ? `&nbsp;${esc(f.unit)}` : ''}`);

  function answerHtml(q) {
    if (q.type === 'match') return matchHtml(q);
    if (q.type === 'order') return orderHtml(q);
    if (q.type === 'open') return openHtml(q);
    if (q.type === 'calc') return calcHtml(q);
    if (q.type === 'cloze') return '';
    return mcHtml(q);
  }

  function canCheck(q) {
    if (q.type === 'mc') return selected.size > 0;
    if (q.type === 'match') return picks.every((col) => col.every((v) => v !== null));
    if (q.type === 'order') return seq.length === q.items.length;
    return true;
  }

  function footerHtml(q) {
    if (q.type === 'open' && !revealed) {
      return shown
        ? `<div class="self-rate"><button class="rate-btn bad" data-act="rate-bad">${icons.xmark}<span>Nicht gewusst</span></button>
            <button class="rate-btn good" data-act="rate-good">${icons.check}<span>Gewusst</span></button></div>`
        : '<button class="primary-btn" data-act="show">Lösung aufdecken</button>';
    }
    if (!revealed) {
      if (q.type === 'mc' && !q.multi) return '<p class="tap-hint">Tippe auf die richtige Antwort</p>';
      return `<button class="primary-btn" data-act="check" ${canCheck(q) ? '' : 'disabled'}>${q.type === 'mc' ? 'Antwort prüfen' : 'Prüfen'}</button>`;
    }
    return `<button class="primary-btn" data-act="next">${i + 1 < qs.length ? 'Weiter' : 'Ergebnis anzeigen'}</button>`;
  }

  function feedbackHtml(q) {
    if (!revealed || q.type === 'open') return '';
    const r = lastResult();
    const title = r.ok ? (r.overridden ? 'Als richtig gewertet' : 'Richtig!') : 'Leider falsch';
    const fix = !r.ok && (q.type === 'cloze' || q.type === 'calc')
      ? '<button class="link-btn" data-act="override">Doch richtig? Als richtig werten</button>' : '';
    return `<div class="feedback ${r.ok ? 'ok' : 'bad'}">
      <div class="fb-title">${r.ok ? icons.checkCircle : icons.xCircle}<span>${title}</span></div>
      ${q.explanation ? `<div class="fb-text">${fmt(q.explanation)}</div>` : ''}
      ${fix}
      ${refHtml(q)}
    </div>`;
  }

  function drawQuestion() {
    state = 'question';
    const q = qs[i];
    selected = new Set();
    picks = q.type === 'match' ? q.columns.map(() => q.items.map(() => null)) : [];
    seq = [];
    shown = false;
    calcPick = [];
    revealed = false;

    setView(`<main class="quiz">
      <div class="meter quiz-meter"><span style="width:${(i / qs.length) * 100}%"></span></div>
      <section class="q-card">
        <div class="q-tag">${tagHtml(q)}</div>
        ${figureHtml(q.image, { invert: q.invert, cls: 'tap-zoom' })}
        <div class="q-text${q.type === 'cloze' ? ' cloze' : ''}">${questionTextHtml(q)}</div>
      </section>
      <div class="answer-area">${answerHtml(q)}</div>
      <div class="feedback-slot"></div>
      <div class="quiz-footer">${footerHtml(q)}</div>
    </main>`, { title: `Frage ${i + 1} von ${qs.length}` });
    window.scrollTo(0, 0);
  }

  // Antwortbereich neu zeichnen (Eingabefelder bleiben stehen)
  function update({ area = true } = {}) {
    const q = qs[i];
    if (area && q.type !== 'cloze' && q.type !== 'calc') el.querySelector('.answer-area').innerHTML = answerHtml(q);
    el.querySelector('.feedback-slot').innerHTML = feedbackHtml(q);
    el.querySelector('.quiz-footer').innerHTML = footerHtml(q);
  }

  function markInputs(q, r) {
    const sel = q.type === 'cloze' ? '.gap-in' : '.calc-in';
    el.querySelectorAll(sel).forEach((inp, n) => {
      const k = q.type === 'cloze' ? n : Number(inp.dataset.field);
      inp.disabled = true;
      const ok = r.detail[k];
      inp.classList.add(ok ? 'ok' : 'bad');
      if (!ok) {
        const fix = document.createElement('span');
        fix.className = q.type === 'cloze' ? 'gap-fix' : 'calc-fix';
        fix.innerHTML = q.type === 'cloze' ? inline(q.answers[k][0]) : calcAnswerText(q.fields[k]);
        inp.parentElement.append(fix);
      }
    });
    if (q.type === 'calc') refreshCalcChips(q);
  }

  function record(q, ok, given, detail) {
    results.push({ q, ok, given, detail });
  }

  function reveal() {
    const q = qs[i];
    if (state !== 'question' || revealed || !canCheck(q)) return;
    if (q.type === 'mc') {
      const ok = q.correct.length === selected.size && q.correct.every((c) => selected.has(c));
      record(q, ok, [...selected]);
    } else if (q.type === 'match') {
      const ok = q.columns.every((c, ci) => c.answers.every((a, r) => picks[ci][r] === a));
      record(q, ok, picks.map((col) => [...col]));
    } else if (q.type === 'order') {
      record(q, seq.every((k, pos) => q.order[pos] === k), [...seq]);
    } else if (q.type === 'cloze') {
      const given = [...el.querySelectorAll('.gap-in')].map((inp) => inp.value);
      const detail = given.map((v, k) => clozeOk(v, q.answers[k]));
      record(q, detail.every(Boolean), given, detail);
    } else if (q.type === 'calc') {
      const given = q.fields.map((f, k) => (f.kind === 'choice'
        ? calcPick[k] ?? null
        : el.querySelector(`.calc-in[data-field="${k}"]`)?.value ?? ''));
      const detail = q.fields.map((f, k) => (f.kind === 'choice' ? given[k] === f.answer : calcOk(f, given[k])));
      record(q, detail.every(Boolean), given, detail);
    }
    revealed = true;
    document.activeElement?.blur?.();
    if (q.type === 'cloze' || q.type === 'calc') markInputs(q, lastResult());
    update();
    el.querySelector('.quiz-meter > span').style.width = `${((i + 1) / qs.length) * 100}%`;
    el.querySelector('.quiz-footer').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function choose(k) {
    if (state !== 'question' || revealed) return;
    const q = qs[i];
    if (q.type !== 'mc') return;
    if (q.multi) {
      if (selected.has(k)) selected.delete(k); else selected.add(k);
      update();
    } else {
      selected = new Set([k]);
      reveal();
    }
  }

  function pickMatch(ci, r, k) {
    if (revealed) return;
    picks[ci][r] = picks[ci][r] === k ? null : k;
    update();
  }

  function pickOrder(k) {
    if (revealed) return;
    const p = seq.indexOf(k);
    if (p >= 0) seq.splice(p, 1); else seq.push(k);
    update();
  }

  function rateOpen(ok) {
    const q = qs[i];
    if (q.type !== 'open' || revealed) return;
    record(q, ok, null);
    revealed = true;
    next();
  }

  function override() {
    const r = lastResult();
    if (!r || r.ok) return;
    r.ok = true;
    r.overridden = true;
    update({ area: false });
  }

  function next() {
    i += 1;
    if (i < qs.length) drawQuestion();
    else drawResult();
  }

  // Eingabefelder: Enter springt zur nächsten Lücke, im letzten Feld wird geprüft
  function onInputEnter(inp) {
    const all = [...el.querySelectorAll('.gap-in, .calc-in')];
    const k = all.indexOf(inp);
    const nextEmpty = all.slice(k + 1).find((x) => !x.value.trim());
    const q = qs[i];
    const openChoice = q.type === 'calc' && q.fields.some((f, n) => f.kind === 'choice' && calcPick[n] === undefined);
    if (nextEmpty) nextEmpty.focus();
    else if (openChoice) inp.blur(); // erst noch die Einordnung antippen
    else reveal();
  }

  // ---------- Ergebnis ----------

  function reviewHtml({ q, given }) {
    const row = (label, cls, html) => `<div class="review-a ${cls}"><span>${label}</span>${html}</div>`;
    if (q.type === 'mc') {
      const ans = (list) => list.map((k) => `<div class="ans"><b>${LETTERS[k]}</b><div>${fmt(q.options[k])}</div></div>`).join('');
      return (given.length ? row('Deine Antwort', 'bad', ans(given)) : '') + row('Richtig', 'ok', ans(q.correct));
    }
    if (q.type === 'cloze') {
      return row('Deine Antwort', 'bad', `<div>${given.map((v) => esc(v.trim() || '–')).join(' · ')}</div>`)
        + row('Richtig', 'ok', fmt(q.question.replace(/\{\{((?:[^{}]|\{[^{}]*\})+)\}\}/g, (_, a) => `**${a.split('|')[0]}**`)));
    }
    if (q.type === 'match') {
      const line = (r, pick) => `<div class="ans"><b>•</b><div>${inline(q.items[r])} → ${q.columns.map((c, ci) => {
        const k = pick(ci, r);
        return k === null || k === undefined ? '–' : inline(c.choices[k]);
      }).join(' · ')}</div></div>`;
      const wrongRows = q.items.map((_, r) => r).filter((r) => q.columns.some((c, ci) => given[ci][r] !== c.answers[r]));
      return row('Deine Antwort', 'bad', wrongRows.map((r) => line(r, (ci, rr) => given[ci][rr])).join(''))
        + row('Richtig', 'ok', q.items.map((_, r) => line(r, (ci, rr) => q.columns[ci].answers[rr])).join(''));
    }
    if (q.type === 'order') {
      const list = (ids) => ids.map((k, n) => `<div class="ans"><b>${n + 1}.</b><div>${fmt(q.items[k])}</div></div>`).join('');
      return row('Deine Reihenfolge', 'bad', list(given)) + row('Richtig', 'ok', list(q.order));
    }
    if (q.type === 'calc') {
      const val = (k, v) => `<div class="ans"><b>•</b><div>${inline(q.fields[k].label || 'Ergebnis')} ${v}</div></div>`;
      const mine = (f, k) => (f.kind === 'choice'
        ? (given[k] === null || given[k] === undefined ? '–' : inline(f.options[given[k]]))
        : esc(String(given[k]).trim() || '–'));
      return row('Deine Antwort', 'bad', q.fields.map((f, k) => val(k, mine(f, k))).join(''))
        + row('Richtig', 'ok', q.fields.map((f, k) => val(k, calcAnswerText(f))).join(''));
    }
    if (q.type === 'open') return row('Lösung', 'ok', fmt(q.answer));
    return '';
  }

  function drawResult() {
    state = 'result';
    const n = results.length;
    const correctN = results.filter((r) => r.ok).length;
    const pct = n ? Math.round((correctN / n) * 100) : 0;
    if (!isRetry) saveQuizResult(s.id, correctN, n);
    const wrong = results.filter((r) => !r.ok);
    const color = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--orange)' : 'var(--red)';
    const msg = pct === 100 ? 'Perfekt!' : pct >= 80 ? 'Sehr gut!' : pct >= 50 ? 'Gut, weiter so!' : 'Dranbleiben!';

    setView(`<main class="page narrow result">
      <div class="ring" style="--ring:${color}">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="ring-bg" cx="60" cy="60" r="52"/>
          <circle class="ring-fg" cx="60" cy="60" r="52" stroke-dasharray="${RING_C}" stroke-dashoffset="${RING_C}"/>
        </svg>
        <div class="ring-label"><strong>${pct} %</strong><span>${correctN} von ${n}</span></div>
      </div>
      <h1 class="result-title">${msg}</h1>
      <p class="result-sub">${isRetry ? 'Wiederholung der falsch beantworteten Fragen' : `Quiz in ${esc(s.name)} abgeschlossen`}</p>

      <div class="result-actions">
        ${wrong.length ? `<button class="primary-btn" data-act="retry">Falsche wiederholen (${wrong.length})</button>` : ''}
        <button class="${wrong.length ? 'secondary-btn' : 'primary-btn'}" data-act="restart">Neues Quiz</button>
      </div>

      ${wrong.length ? `<div class="group-header">Falsch beantwortet</div>
        <div class="group review">${wrong.map((r) => `<div class="review-item">
          <div class="review-q">${fmt(r.q.type === 'cloze' ? r.q.question.replace(/\{\{(?:[^{}]|\{[^{}]*\})+\}\}/g, '_____') : r.q.question)}</div>
          ${reviewHtml(r)}
          ${r.q.explanation && r.q.type !== 'open' ? `<div class="review-x">${fmt(r.q.explanation)}</div>` : ''}
          ${refHtml(r.q)}
        </div>`).join('')}</div>` : ''}
    </main>`, { title: 'Ergebnis' });

    window.scrollTo(0, 0);
    const fg = el.querySelector('.ring-fg');
    fg.getBoundingClientRect();
    requestAnimationFrame(() => { fg.style.strokeDashoffset = String(RING_C * (1 - pct / 100)); });
  }

  // ---------- Eingaben ----------

  el.addEventListener('click', (e) => {
    const segBtn = e.target.closest('[data-seg] button');
    if (segBtn) {
      const name = segBtn.closest('[data-seg]').dataset.seg;
      const val = segBtn.dataset.val;
      if (name === 'source') { source = val; setPrefs(s.id, { quizSource: source }); }
      if (name === 'count') { count = val === 'all' ? 'all' : Number(val); setPrefs(s.id, { quizCount: count }); }
      const y = window.scrollY;
      drawSetup();
      window.scrollTo(0, y);
      return;
    }
    const opt = e.target.closest('.option');
    if (opt) { choose(Number(opt.dataset.opt)); return; }
    const refBtn = e.target.closest('[data-cards]');
    if (refBtn) {
      openCardSheet(refBtn.dataset.cards.split(',').map(decodeURIComponent).map((cid) => cardById.get(cid)).filter(Boolean));
      return;
    }
    const calcChip = e.target.closest('[data-calc]');
    if (calcChip) {
      if (revealed) return;
      const [k, j] = calcChip.dataset.calc.split(':').map(Number);
      calcPick[k] = calcPick[k] === j ? undefined : j;
      refreshCalcChips(qs[i]);
      return;
    }
    const chip = e.target.closest('[data-match]');
    if (chip) { const [ci, r, k] = chip.dataset.match.split(':').map(Number); pickMatch(ci, r, k); return; }
    const ord = e.target.closest('[data-order]');
    if (ord) { pickOrder(Number(ord.dataset.order)); return; }

    const act = e.target.closest('[data-act]');
    if (!act || act.disabled) return;
    switch (act.dataset.act) {
      case 'start': startNew(); break;
      case 'chapters': openChapterSheet(s, sel, (nextSel) => { sel = nextSel; drawSetup(); }); break;
      case 'check': reveal(); break;
      case 'show': shown = true; update(); el.querySelector('.quiz-footer').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); break;
      case 'rate-good': rateOpen(true); break;
      case 'rate-bad': rateOpen(false); break;
      case 'override': override(); break;
      case 'next': next(); break;
      case 'retry': start(results.filter((r) => !r.ok).map((r) => r.q), true); break;
      case 'restart': drawSetup(); window.scrollTo(0, 0); break;
      default:
    }
  });

  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const inInput = e.target.matches?.('input, textarea');
    if (inInput) {
      if (e.key === 'Enter' && e.target.matches('.gap-in, .calc-in')) { e.preventDefault(); onInputEnter(e.target); }
      return;
    }
    const q = qs[i];
    if (state === 'question' && !revealed && q?.type === 'mc') {
      let k = -1;
      if (/^[1-9]$/.test(e.key)) k = Number(e.key) - 1;
      else if (/^[a-j]$/i.test(e.key)) k = e.key.toLowerCase().charCodeAt(0) - 97;
      if (k >= 0 && k < q.options.length) { e.preventDefault(); choose(k); return; }
    }
    if (e.key === 'Enter' && !e.target.closest?.('button, a')) {
      const btn = el.querySelector('.quiz-footer .primary-btn:not([disabled]), .result .primary-btn, .page .primary-btn');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  }
  document.addEventListener('keydown', onKey);

  drawSetup();
  return () => {
    stopObserver();
    document.removeEventListener('keydown', onKey);
  };
}
