// Klausurfragen: Aufgabe lesen (auf Papier lösen), Musterlösung aufdecken, selbst einstufen.
// „Nicht gewusst“ kommt in derselben Runde noch einmal dran und in der nächsten Runde zuerst.
import {
  getSubject, getPrefs, setPrefs, getChapterSelection, examInSelection, chapterSummary,
  getExamStatus, setExamStatus, examCounts, EXAM_LEVELS,
} from '../store.js';
import {
  esc, inline, fmt, icons, navbar, shuffle, toast, notFound, figureHtml, reducedMotion,
} from '../ui.js';
import { openChapterSheet } from '../chapters.js';
import { openCardSheet, refCardIds } from '../cardsheet.js';

const LEVEL_CLS = ['bad', 'mid', 'good'];
const LEVEL_ICON = () => [icons.xmark, icons.partial, icons.check];
const AGAIN_AFTER = 3; // „Nicht gewusst“ kommt nach so vielen anderen Aufgaben noch einmal

// Herkunft der Antwort: 📘 ✅ ✏️ ⚠️ als beschriftete Marken
const FLAGS = {
  '📘': ['Skript', 'skript', 'aus dem Skript ergänzt'],
  '✅': ['geprüft', 'ok', 'Antwort übernommen und geprüft'],
  '✏': ['überarbeitet', 'edit', 'Antwort korrigiert oder ergänzt'],
  '⚠': ['nachfragen', 'warn', 'nicht im aktuellen Skript oder unsicher – beim Prof bzw. in der Übung nachfragen'],
};
function noteHtml(note) {
  return fmt(note).replace(/(📘|✅|✏|⚠)️?/gu, (_, sym) => {
    const [label, cls, title] = FLAGS[sym];
    return `<span class="ex-flag ${cls}" title="${title}">${sym}️ ${label}</span>`;
  });
}
const isUnsure = (e) => /⚠/.test(e.note);

// „Frage 3“ bzw. „Aufgabe 3 · 10 Punkte“
function headLabel(e) {
  const nr = e.nr ? `${e.label} ${e.nr}` : e.label;
  const pts = e.points ? `${String(e.points).replace('.', ',')} ${e.points === 1 ? 'Punkt' : 'Punkte'}` : '';
  return [nr, pts].filter(Boolean).join(' · ');
}

export async function renderExam(el, id) {
  const s = await getSubject(id);
  if (!s) return notFound(el);

  const back = { href: `#/fach/${encodeURIComponent(s.id)}`, label: s.name };
  const status = getExamStatus(s.id);
  const byId = new Map(s.exam.map((e) => [e.id, e]));
  const cardById = new Map(s.cards.map((c) => [c.id, c]));
  const hasChapters = s.chapters.length > 1 && new Set(s.exam.map((e) => e.topic).filter(Boolean)).size > 1;
  let sel = hasChapters ? getChapterSelection(s) : null;
  let shuffleOn = Boolean(getPrefs(s.id).examShuffle);
  let pool = [];
  let queue = [];
  let again = new Set();
  let round = { all: false, ids: new Set() };
  let shown = false;
  let history = [];
  let sheetOpen = false;

  const fragen = s.exam.length && s.exam.every((e) => e.label === 'Frage');
  const word = (n) => (fragen ? (n === 1 ? 'Frage' : 'Fragen') : (n === 1 ? 'Aufgabe' : 'Aufgaben'));
  const persist = () => setExamStatus(s.id, status);
  const current = () => byId.get(queue[0]) || null;
  const openInPool = () => pool.filter((e) => status.get(e.id) !== 2).length;

  function buildPool() { pool = s.exam.filter((e) => examInSelection(e, sel)); }

  // Reihenfolge: nicht gewusst → neu → teilweise (→ gewusst, nur beim Wiederholen aller Aufgaben)
  function buildQueue(all = false) {
    const rank = (e) => { const v = status.get(e.id); return v === 0 ? 0 : v === undefined ? 1 : v === 1 ? 2 : 3; };
    let list = pool.filter((e) => all || status.get(e.id) !== 2);
    if (shuffleOn) list = shuffle(list);
    queue = list.map((e, k) => [e, k]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([e]) => e.id);
    again = new Set();
    round = { all, ids: new Set(queue) };
    history = [];
    shown = false;
  }

  el.innerHTML = `${navbar({
    back,
    title: 'Klausurfragen',
    subtitle: hasChapters ? chapterSummary(s, sel) : null,
    right: `${hasChapters ? `<button class="icon-btn" data-act="chapters" aria-label="Kapitel auswählen" aria-pressed="false">${icons.filter}</button>` : ''}
      <button class="icon-btn" data-act="shuffle" aria-label="Aufgaben mischen" aria-pressed="false">${icons.shuffle}</button>
      <button class="icon-btn" data-act="list" aria-label="Alle Aufgaben">${icons.list}</button>
      <button class="icon-btn" data-act="reset" aria-label="Fortschritt zurücksetzen">${icons.reset}</button>`,
  })}
  <main class="quiz exam"></main>`;
  const main = el.querySelector('main');

  function progressHtml() {
    const n = examCounts(pool, status);
    const w = (k) => (n.total ? (n[k] / n.total) * 100 : 0).toFixed(2);
    const item = (cls, val, label) => `<span><i class="dot ${cls}"></i>${val} ${label}</span>`;
    return `<div class="ex-progress">
      <div class="ex-bar" role="img" aria-label="${n[2]} von ${n.total} gewusst">
        <span class="good" style="width:${w(2)}%"></span><span class="mid" style="width:${w(1)}%"></span><span class="bad" style="width:${w(0)}%"></span>
      </div>
      <div class="ex-legend">
        ${item('good', n[2], 'gewusst')}${item('mid', n[1], 'teilweise')}${item('bad', n[0], 'nicht gewusst')}${item('neu', n.neu, 'neu')}
      </div>
    </div>`;
  }

  function refHtml(e) {
    const ids = refCardIds(s.cards, e.ref);
    if (!ids.length) return e.ref && !e.note.includes(e.ref) ? `<div class="fb-ref">${esc(e.ref)}</div>` : '';
    return `<button type="button" class="fb-ref-btn" data-cards="${ids.map(encodeURIComponent).join(',')}">${icons.cards}<span>${esc(e.ref)} ansehen</span>${icons.chevronRight}</button>`;
  }

  function solutionHtml(e) {
    return `<div class="solution ex-solution">
      <div class="sol-title">Musterlösung</div>
      ${figureHtml(e.answerImage, { invert: e.invert, cls: 'tap-zoom' })}
      ${e.answer ? `<div class="sol-text">${fmt(e.answer)}</div>` : ''}
      ${e.note ? `<div class="ex-note"><span class="ex-note-lbl">Herkunft der Antwort</span> ${noteHtml(e.note)}</div>` : ''}
      ${refHtml(e)}
    </div>`;
  }

  function footerHtml() {
    if (!shown) return '<button class="primary-btn" data-act="show">Lösung aufdecken</button>';
    const ic = LEVEL_ICON();
    return `<div class="self-rate three">${[0, 1, 2].map((v) => `<button class="rate-btn ${LEVEL_CLS[v]}" data-rate="${v}">${ic[v]}<span>${EXAM_LEVELS[v]}</span></button>`).join('')}</div>`;
  }

  function taskHtml(e) {
    const prev = status.get(e.id);
    const tag = [headLabel(e), e.source, hasChapters || !e.source ? e.topic : ''].filter(Boolean).map(esc).join(' · ');
    const left = queue.length === 1 ? `Letzte ${word(1)} dieser Runde` : `Noch ${queue.length} ${word(2)} in dieser Runde`;
    return `${progressHtml()}
      <div class="ex-meta">
        <span>${left}</span>
        ${history.length ? `<button type="button" class="ex-undo" data-act="undo">${icons.undo}<span>Rückgängig</span></button>` : ''}
      </div>
      <section class="q-card ex-card">
        <div class="q-tag">${tag}${prev !== undefined ? ` <span class="ex-last ${LEVEL_CLS[prev]}">Zuletzt: ${EXAM_LEVELS[prev]}</span>` : ''}</div>
        ${e.title ? `<h2 class="ex-title">${inline(e.title)}</h2>` : ''}
        ${figureHtml(e.image, { invert: e.invert, cls: 'tap-zoom' })}
        ${e.question ? `<div class="ex-text">${fmt(e.question)}</div>` : ''}
        ${e.origin ? `<div class="ex-origin">${fmt(e.origin)}</div>` : ''}
      </section>
      <div class="ex-solution-slot">${shown ? solutionHtml(e) : ''}</div>
      <div class="quiz-footer">${footerHtml()}</div>`;
  }

  function endHtml() {
    const n = examCounts(pool, status);
    const open = openInPool();
    const r = examCounts(pool.filter((e) => round.ids.has(e.id)), status);
    const did = r.total - r.neu;
    const head = !open
      ? `<div class="empty-icon done">${icons.checkCircle}</div><h2>Alles gewusst!</h2>
         <p>Du hast alle ${n.total} ${word(2)}${sel ? ' der gewählten Kapitel' : ''} als „Gewusst“ eingestuft.</p>`
      : `<div class="empty-icon">${icons.exam}</div><h2>${did ? 'Runde geschafft' : 'Keine offenen Aufgaben'}</h2>
         <p>${did ? `In dieser Runde: ${r[2]} gewusst · ${r[1]} teilweise · ${r[0]} nicht gewusst.` : ''}
         Noch offen: ${open} von ${n.total}.</p>`;
    return `${progressHtml()}
      <div class="empty-state static ex-end">
        ${head}
        <div class="empty-actions">
          ${open ? `<button class="btn tinted" data-act="next-round">Nächste Runde (${open} ${word(open)})</button>` : ''}
          <button class="btn ${open ? 'plain' : 'tinted'}" data-act="all-round">Alle ${n.total} ${word(2)} wiederholen</button>
        </div>
      </div>`;
  }

  function emptyHtml() {
    if (!s.exam.length) {
      return `<div class="empty-state static"><div class="empty-icon">${icons.exam}</div><h2>Noch keine Klausurfragen</h2>
        <p>Für ${esc(s.name)} sind noch keine Klausuraufgaben hinterlegt.</p></div>`;
    }
    return `<div class="empty-state static"><div class="empty-icon">${icons.exam}</div><h2>Keine Klausurfragen</h2>
      <p>In den gewählten Kapiteln gibt es keine Klausuraufgaben.</p>
      <div class="empty-actions"><button class="btn tinted" data-act="chapters">Kapitel auswählen</button></div></div>`;
  }

  function draw({ scroll = true } = {}) {
    el.querySelector('[data-act="shuffle"]').setAttribute('aria-pressed', String(shuffleOn));
    if (hasChapters) {
      el.querySelector('[data-act="chapters"]').setAttribute('aria-pressed', String(Boolean(sel)));
      el.querySelector('.nav-subtitle').textContent = chapterSummary(s, sel);
    }
    const e = current();
    main.innerHTML = !pool.length ? emptyHtml() : e ? taskHtml(e) : endHtml();
    if (scroll) window.scrollTo(0, 0);
  }

  function reveal() {
    if (shown || !current()) return;
    shown = true;
    main.querySelector('.ex-solution-slot').innerHTML = solutionHtml(current());
    main.querySelector('.quiz-footer').innerHTML = footerHtml();
    main.querySelector('.ex-solution').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  function rate(v) {
    const e = current();
    if (!shown || !e) return;
    history.push({ id: e.id, prev: status.get(e.id), queue: [...queue], again: new Set(again) });
    status.set(e.id, v);
    persist();
    queue.shift();
    // Nicht gewusst: in dieser Runde einmal später noch einmal
    if (v === 0 && !again.has(e.id)) {
      again.add(e.id);
      queue.splice(Math.min(AGAIN_AFTER, queue.length), 0, e.id);
    }
    shown = false;
    draw();
  }

  function undo() {
    const h = history.pop();
    if (!h) return;
    if (h.prev === undefined) status.delete(h.id); else status.set(h.id, h.prev);
    persist();
    queue = h.queue;
    again = h.again;
    shown = true;
    draw();
  }

  function jumpTo(taskId) {
    queue = [taskId, ...queue.filter((x) => x !== taskId)];
    round.ids.add(taskId);
    shown = false;
    draw();
  }

  function reset() {
    const n = examCounts(pool, status);
    if (n.neu === n.total) { toast('Noch keine Aufgabe eingestuft'); return; }
    const scope = sel ? `„${chapterSummary(s, sel)}“` : `„${s.name}“`;
    if (!window.confirm(`Klausurfragen-Fortschritt für ${scope} zurücksetzen?\nAlle Aufgaben gelten danach wieder als neu.`)) return;
    for (const e of pool) status.delete(e.id);
    persist();
    buildQueue();
    draw();
    toast('Fortschritt zurückgesetzt');
  }

  function toggleShuffle() {
    shuffleOn = !shuffleOn;
    setPrefs(s.id, { examShuffle: shuffleOn });
    buildQueue(round.all);
    draw();
    toast(shuffleOn ? 'Aufgaben gemischt' : 'Originalreihenfolge');
  }

  // Übersicht aller Aufgaben (gruppiert nach Klausur/Kapitel), Antippen springt zur Aufgabe
  function openList() {
    if (!pool.length) return;
    sheetOpen = true;
    const groupOf = (e) => e.source || e.topic || '';
    const groups = [];
    for (const e of pool) {
      const g = groupOf(e);
      let grp = groups.find((x) => x.name === g);
      if (!grp) { grp = { name: g, items: [] }; groups.push(grp); }
      grp.items.push(e);
    }
    const cur = current()?.id;
    const row = (e) => {
      const v = status.get(e.id);
      const pts = e.points ? `${String(e.points).replace('.', ',')} P.` : '';
      return `<button type="button" class="ex-row${e.id === cur ? ' current' : ''}" data-task="${esc(e.id)}">
        <i class="dot ${v === undefined ? 'neu' : LEVEL_CLS[v]}" aria-hidden="true"></i>
        <span class="ex-row-nr">${esc(e.nr || '–')}</span>
        <span class="ex-row-title">${e.title ? inline(e.title) : esc(e.question.replace(/[*_`#>]/g, '').slice(0, 80))}</span>
        <span class="ex-row-pts">${isUnsure(e) ? '<span class="ex-row-warn" title="Antwort unsicher – nachfragen">⚠️</span>' : ''}${pts}</span>
        <span class="visually-hidden">${v === undefined ? 'neu' : EXAM_LEVELS[v]}</span>
      </button>`;
    };
    const ov = document.createElement('div');
    ov.className = 'sheet-backdrop';
    ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Alle ${word(2)}">
        <div class="sheet-grabber" aria-hidden="true"></div>
        <div class="sheet-head">
          <span class="sheet-title">Alle ${word(2)}</span>
          <button type="button" class="sheet-done">Fertig</button>
        </div>
        <div class="sheet-body">
          ${groups.map((g) => `${g.name ? `<div class="group-header">${esc(g.name)}</div>` : ''}<div class="group">${g.items.map(row).join('')}</div>`).join('')}
          <p class="group-footer">Antippen, um ${fragen ? 'diese Frage' : 'diese Aufgabe'} als Nächstes zu üben.${pool.some(isUnsure) ? ' ⚠️ = Antwort unsicher, beim Prof bzw. in der Übung nachfragen.' : ''}</p>
        </div>
      </div>`;
    document.body.append(ov);
    document.body.classList.add('no-scroll');

    function close(taskId) {
      sheetOpen = false;
      document.removeEventListener('keydown', onSheetKey, true);
      document.body.classList.remove('no-scroll');
      ov.classList.remove('open');
      setTimeout(() => ov.remove(), reducedMotion() ? 0 : 280);
      if (taskId) jumpTo(taskId);
    }
    function onSheetKey(ev) {
      ev.stopPropagation();
      if (ev.key === 'Escape') { ev.preventDefault(); close(); }
    }
    document.addEventListener('keydown', onSheetKey, true);
    ov.addEventListener('click', (ev) => {
      if (ev.target === ov || ev.target.closest('.sheet-done')) { close(); return; }
      const r = ev.target.closest('[data-task]');
      if (r) close(r.dataset.task);
    });
    requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('open')));
    ov.querySelector('.sheet-done').focus({ preventScroll: true });
    ov.querySelector('.ex-row.current')?.scrollIntoView({ block: 'center' });
  }

  el.addEventListener('click', (ev) => {
    const refBtn = ev.target.closest('[data-cards]');
    if (refBtn) {
      openCardSheet(refBtn.dataset.cards.split(',').map(decodeURIComponent).map((cid) => cardById.get(cid)).filter(Boolean));
      return;
    }
    const rateBtn = ev.target.closest('[data-rate]');
    if (rateBtn) { rate(Number(rateBtn.dataset.rate)); return; }
    const btn = ev.target.closest('[data-act]');
    if (!btn) return;
    switch (btn.dataset.act) {
      case 'show': reveal(); break;
      case 'undo': undo(); break;
      case 'next-round': buildQueue(); draw(); break;
      case 'all-round': buildQueue(true); draw(); break;
      case 'shuffle': toggleShuffle(); break;
      case 'list': openList(); break;
      case 'reset': reset(); break;
      case 'chapters':
        openChapterSheet(s, sel, (next) => { sel = next; buildPool(); buildQueue(); draw(); });
        break;
      default: break;
    }
  });

  // Tastatur (iPad mit Tastatur): Leertaste/Enter = aufdecken, 1–3 = einstufen
  function onKey(ev) {
    if (sheetOpen || ev.metaKey || ev.ctrlKey || ev.altKey || document.querySelector('.card-sheet, .viewer, .sheet-backdrop')) return;
    if (ev.target.closest?.('input, textarea')) return;
    if (!shown && (ev.key === ' ' || ev.key === 'Enter') && !ev.target.closest?.('button, a') && current()) {
      ev.preventDefault();
      reveal();
    } else if (shown && /^[1-3]$/.test(ev.key)) {
      ev.preventDefault();
      rate(Number(ev.key) - 1);
    }
  }
  document.addEventListener('keydown', onKey);

  buildPool();
  buildQueue();
  draw();
  return () => document.removeEventListener('keydown', onKey);
}
