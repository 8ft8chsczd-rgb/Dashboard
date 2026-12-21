// Prüfungssimulation wie bei der Führerschein-Theorie: zufällige Fragen aus allen Themen, ohne Zwischen-Feedback,
// mit Zeitlimit. Erst nach dem Abgeben gibt es die Auswertung (bestanden ab 80 %, dazu die IHK-Note).
// Eine laufende Simulation wird gespeichert und kann nach dem Verlassen fortgesetzt werden.
import {
  getSubject, getPrefs, setPrefs, getTheoryStatus, setTheoryStatus, recordTheoryAnswer,
  getSimHistory, addSimResult, getSimRun, setSimRun,
} from '../store.js';
import { esc, fmt, icons, navbar, notFound, segmented, shuffle, toast, reducedMotion } from '../ui.js';
import {
  theoryAreas, areaShort, optionOrder, questionHtml, optionsHtml, explanationHtml, ringHtml, animateRings,
} from './theory.js';

export const PASS = 0.8; // bestanden ab 80 % richtig
const COUNTS = [15, 30, 45];
const MIN_PER_Q = 1.5; // 30 Fragen → 45 Minuten

// IHK-Notenschlüssel (100-Punkte-Skala)
const NOTES = [[92, 1, 'sehr gut'], [81, 2, 'gut'], [67, 3, 'befriedigend'], [50, 4, 'ausreichend'], [30, 5, 'mangelhaft'], [0, 6, 'ungenügend']];
export const ihkNote = (pct) => NOTES.find(([min]) => pct >= min);

const isWiso = (a) => /wirtschaft|sozialkunde|wiso/i.test(a.name);
const letterOf = (a) => (String(a.name).match(/^([a-z])\)/i) || [])[1];

// Umfang: Fachteil (Bereiche ohne WiSo, je gleich viele Fragen), einzelne Bereiche, alles gemischt
export function simScopes(s) {
  const areas = theoryAreas(s);
  const fach = areas.filter((a) => !isWiso(a));
  const list = [];
  if (fach.length >= 2 && fach.length < areas.length) {
    const letters = fach.map(letterOf).filter(Boolean);
    list.push({
      key: 'fach',
      title: 'Fachteil',
      sub: `${letters.length === fach.length ? `Bereiche ${letters[0]}) bis ${letters[letters.length - 1]})` : `${fach.length} Bereiche`}, gleich viele Fragen je Bereich`,
      perArea: fach.length,
      areas: fach,
      equal: true,
    });
  }
  for (const a of areas) list.push({ key: `b.${a.slug}`, title: a.name || 'Alle Fragen', sub: `${a.items.length} Fragen im Pool`, areas: [a] });
  if (areas.length > 1) list.push({ key: 'alle', title: 'Alle Bereiche gemischt', sub: `${s.theory.length} Fragen im Pool`, areas });
  return list;
}

// n auf Gruppen verteilen (proportional oder gleichmäßig), höchstens so viele wie vorhanden
function allocate(sizes, n, equal = false) {
  const quota = sizes.map(() => 0);
  let left = Math.min(n, sizes.reduce((a, b) => a + b, 0));
  while (left > 0) {
    const open = sizes.map((sz, k) => k).filter((k) => quota[k] < sizes[k]);
    const w = open.map((k) => (equal ? 1 : sizes[k]));
    const sum = w.reduce((a, b) => a + b, 0);
    const raw = open.map((k, j) => (left * w[j]) / sum);
    let given = 0;
    open.forEach((k, j) => { const add = Math.min(Math.floor(raw[j]), sizes[k] - quota[k]); quota[k] += add; given += add; });
    // Rest nach größtem Nachkommaanteil (bei Gleichstand zufällig)
    const rest = open.map((k, j) => [k, raw[j] - Math.floor(raw[j]) + Math.random() * 1e-6]).sort((a, b) => b[1] - a[1]);
    for (const [k] of rest) {
      if (given >= left) break;
      if (quota[k] < sizes[k]) { quota[k] += 1; given += 1; }
    }
    if (!given) break;
    left -= given;
  }
  return quota;
}

// Fragen ziehen: je Bereich, darin anteilig nach Themen, innerhalb des Bereichs gemischt
export function pickQuestions(scope, n) {
  const perArea = allocate(scope.areas.map((a) => a.items.length), n, scope.equal);
  return scope.areas.flatMap((a, k) => {
    const perTopic = allocate(a.topics.map((t) => t.items.length), perArea[k]);
    return shuffle(a.topics.flatMap((t, j) => shuffle(t.items).slice(0, perTopic[j])));
  });
}

const mmss = (secs) => {
  const s = Math.max(0, Math.round(secs));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const minText = (secs) => `${Math.round(secs / 60)} min`;

export async function renderTheorySim(el, id) {
  const s = await getSubject(id);
  if (!s || !s.theory.length) return notFound(el);

  const base = `#/fach/${encodeURIComponent(s.id)}`;
  const byId = new Map(s.theory.map((q) => [q.id, q]));
  const scopes = simScopes(s);
  const prefs = getPrefs(s.id);
  let cfg = {
    scope: scopes.some((x) => x.key === prefs.simScope) ? prefs.simScope : scopes[0].key,
    count: COUNTS.includes(prefs.simCount) ? prefs.simCount : 30,
    timer: prefs.simTimer !== false,
  };
  let run = getSimRun(s.id);
  if (run && !run.ids?.every((qid) => byId.has(qid))) { setSimRun(s.id, null); run = null; }
  let result = null;
  let reviewAll = false;
  let tick = null;
  let sheet = null;

  const saveRun = () => setSimRun(s.id, run);
  const remaining = () => (run.limit ? run.limit - (Date.now() - run.start) / 1000 : Infinity);
  const answeredN = () => run.answers.filter((a) => a !== null).length;

  // ---------- Einstellungen ----------

  function setupView() {
    const hist = getSimHistory(s.id);
    const sc = scopes.find((x) => x.key === cfg.scope);
    const n = Math.min(cfg.count, sc.areas.reduce((m, a) => m + a.items.length, 0));
    const need = Math.ceil(n * PASS);
    const row = (x) => `<button type="button" class="chapter-row${x.key === cfg.scope ? ' on' : ''}" data-scope="${esc(x.key)}" role="radio" aria-checked="${x.key === cfg.scope}">
        <span class="check">${icons.check}</span>
        <span class="ch-name">${esc(x.title)}<span class="th-sub">${esc(x.perArea && cfg.count % x.perArea === 0 ? x.sub.replace('gleich viele Fragen je Bereich', `je ${cfg.count / x.perArea} Fragen`) : x.sub)}</span></span>
      </button>`;
    const histRow = (h) => {
      const d = new Date(h.at);
      return `<div class="group-row th-hist">
        <span class="th-hist-date">${d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' })}</span>
        <span class="th-hist-scope">${esc(h.title)}</span>
        <span class="th-hist-score">${h.correct}/${h.total}</span>
        <span class="th-pill ${h.passed ? 'good' : 'bad'}">${h.passed ? 'bestanden' : 'nicht bestanden'}</span>
      </div>`;
    };
    return `<main class="page narrow th-setup">
      <p class="th-intro">Wie in der echten Prüfung: zufällige Fragen aus allen Themen, kein Feedback zwischendurch, Auswertung erst nach dem Abgeben.</p>
      <div class="group-header">Umfang</div>
      <div class="group" role="radiogroup">${scopes.map(row).join('')}</div>
      <div class="group-header">Prüfung</div>
      <div class="group">
        <div class="group-row"><span class="row-label">Fragen</span>${segmented('count', COUNTS.map((c) => [c, String(c)]), cfg.count)}</div>
        <div class="group-row"><span class="row-label">Zeitlimit</span>${segmented('timer', [['1', minText(n * MIN_PER_Q * 60)], ['0', 'Ohne']], cfg.timer ? '1' : '0')}</div>
      </div>
      <p class="group-footer">Bestanden ab ${Math.round(PASS * 100)} % (${need} von ${n} richtig). Zusätzlich siehst Du die Note nach dem IHK-Notenschlüssel.</p>
      <button class="primary-btn" data-act="start">Simulation starten</button>
      ${hist.length ? `<div class="group-header">Letzte Simulationen</div><div class="group">${hist.slice(0, 8).map(histRow).join('')}</div>` : ''}
    </main>`;
  }

  // ---------- Prüfung ----------

  function start() {
    const sc = scopes.find((x) => x.key === cfg.scope);
    const qs = pickQuestions(sc, cfg.count);
    run = {
      v: 1,
      scope: sc.key,
      title: sc.title,
      ids: qs.map((q) => q.id),
      orders: qs.map((q) => optionOrder(q)),
      answers: qs.map(() => null), // Originalindex der gewählten Antwort
      i: 0,
      start: Date.now(),
      limit: cfg.timer ? Math.round(qs.length * MIN_PER_Q * 60) : 0,
    };
    saveRun();
    draw();
  }

  function runView() {
    const q = byId.get(run.ids[run.i]);
    const order = run.orders[run.i];
    const a = run.answers[run.i];
    const picked = a === null ? null : order.indexOf(a);
    const last = run.i === run.ids.length - 1;
    const tag = [esc(areaShort(q.area)), esc(q.topic)].filter(Boolean).join(' · ');
    return `<main class="quiz th-sim">
      <div class="meter quiz-meter"><span style="width:${(answeredN() / run.ids.length) * 100}%"></span></div>
      <div class="ex-meta"><span>${answeredN()} von ${run.ids.length} beantwortet</span>
        <button type="button" class="ex-undo" data-act="grid">${icons.list}<span>Übersicht</span></button></div>
      ${questionHtml(q, { tag })}
      <div class="answer-area">${optionsHtml(q, order, { picked })}</div>
      <div class="quiz-footer sim-nav">
        <button class="secondary-btn" data-act="prev" ${run.i === 0 ? 'disabled' : ''}>Zurück</button>
        <button class="primary-btn" data-act="${last ? 'submit' : 'next'}">${last ? 'Abgeben' : 'Weiter'}</button>
      </div>
    </main>`;
  }

  function timerText() {
    if (!run?.limit) return '';
    const r = remaining();
    return `<span class="sim-timer${r <= 300 ? ' low' : ''}" role="timer" aria-label="Restzeit">${mmss(r)}</span>`;
  }

  function startTick() {
    stopTick();
    if (!run?.limit) return;
    tick = setInterval(() => {
      if (!run) { stopTick(); return; }
      const t = el.querySelector('.sim-timer');
      const r = remaining();
      if (t) { t.textContent = mmss(r); t.classList.toggle('low', r <= 300); }
      if (r <= 0) { toast('Zeit abgelaufen'); submit(true); }
    }, 1000);
  }
  function stopTick() { if (tick) clearInterval(tick); tick = null; }

  function choose(pos) {
    const order = run.orders[run.i];
    run.answers[run.i] = run.answers[run.i] === order[pos] ? null : order[pos];
    saveRun();
    const q = byId.get(run.ids[run.i]);
    const a = run.answers[run.i];
    el.querySelector('.answer-area').innerHTML = optionsHtml(q, order, { picked: a === null ? null : order.indexOf(a) });
    el.querySelector('.quiz-meter > span').style.width = `${(answeredN() / run.ids.length) * 100}%`;
    el.querySelector('.ex-meta > span').textContent = `${answeredN()} von ${run.ids.length} beantwortet`;
  }

  function go(i) {
    run.i = Math.max(0, Math.min(run.ids.length - 1, i));
    saveRun();
    draw();
  }

  function submit(timeout = false) {
    if (!run) return;
    const open = run.answers.filter((a) => a === null).length;
    if (!timeout && open && !window.confirm(`Noch ${open} ${open === 1 ? 'Frage' : 'Fragen'} unbeantwortet. Trotzdem abgeben?\nUnbeantwortete Fragen zählen als falsch.`)) return;
    stopTick();
    closeSheet();
    const status = getTheoryStatus(s.id);
    const items = run.ids.map((qid, k) => {
      const q = byId.get(qid);
      const given = run.answers[k];
      const ok = given !== null && q.correct.includes(given);
      if (given !== null) recordTheoryAnswer(status, qid, ok); // Lernstand: Simulation zählt mit
      return { q, given, ok, order: run.orders[k] };
    });
    setTheoryStatus(s.id, status);
    const correct = items.filter((x) => x.ok).length;
    const total = items.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const passed = correct >= Math.ceil(total * PASS);
    const secs = Math.min((Date.now() - run.start) / 1000, run.limit || Infinity);
    result = { items, correct, total, pct, passed, secs, timeout, title: run.title, limit: run.limit };
    addSimResult(s.id, { at: Date.now(), scope: run.scope, title: run.title, correct, total, pct, passed, secs: Math.round(secs) });
    run = null;
    setSimRun(s.id, null);
    reviewAll = false;
    draw();
  }

  function cancel() {
    if (!window.confirm('Simulation abbrechen? Die bisherigen Antworten werden nicht gewertet.')) return;
    stopTick();
    closeSheet();
    run = null;
    setSimRun(s.id, null);
    draw();
  }

  // Übersicht aller Fragen der Simulation: springen, abgeben, abbrechen
  function openGrid() {
    if (!run || sheet) return;
    const open = run.answers.filter((a) => a === null).length;
    sheet = document.createElement('div');
    sheet.className = 'sheet-backdrop';
    sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Fragenübersicht">
        <div class="sheet-grabber" aria-hidden="true"></div>
        <div class="sheet-head"><span class="sheet-title">Fragenübersicht</span><button type="button" class="sheet-done">Fertig</button></div>
        <div class="sheet-body">
          <div class="sim-grid">${run.ids.map((_, k) => `<button type="button" class="sim-cell${run.answers[k] !== null ? ' done' : ''}${k === run.i ? ' current' : ''}" data-go="${k}" aria-label="Frage ${k + 1}${run.answers[k] !== null ? ', beantwortet' : ''}">${k + 1}</button>`).join('')}</div>
          <p class="group-footer">${open ? `${open} von ${run.ids.length} noch unbeantwortet.` : 'Alle Fragen beantwortet.'} Antippen, um zur Frage zu springen.</p>
          <button class="primary-btn sim-submit" data-act="submit">Abgeben</button>
          <button class="btn plain sim-cancel" data-act="cancel">Simulation abbrechen</button>
        </div>
      </div>`;
    document.body.append(sheet);
    document.body.classList.add('no-scroll');
    sheet.addEventListener('click', (ev) => {
      if (ev.target === sheet || ev.target.closest('.sheet-done')) { closeSheet(); return; }
      const cell = ev.target.closest('[data-go]');
      if (cell) { closeSheet(); go(Number(cell.dataset.go)); return; }
      const act = ev.target.closest('[data-act]')?.dataset.act;
      if (act === 'submit') submit();
      else if (act === 'cancel') cancel();
    });
    requestAnimationFrame(() => requestAnimationFrame(() => sheet?.classList.add('open')));
    sheet.querySelector('.sheet-done').focus({ preventScroll: true });
  }
  function closeSheet() {
    if (!sheet) return;
    const ov = sheet;
    sheet = null;
    document.body.classList.remove('no-scroll');
    ov.classList.remove('open');
    setTimeout(() => ov.remove(), reducedMotion() ? 0 : 280);
  }

  // ---------- Auswertung ----------

  function resultView() {
    const r = result;
    const note = ihkNote(r.pct);
    const color = r.passed ? 'var(--green)' : 'var(--red)';
    const wrong = r.items.filter((x) => !x.ok);
    const areas = [...new Set(r.items.map((x) => x.q.area))];
    const areaRows = areas.length > 1 ? `<div class="group th-area-result">${areas.map((a) => {
      const its = r.items.filter((x) => x.q.area === a);
      const ok = its.filter((x) => x.ok).length;
      return `<div class="group-row"><span class="row-label">${esc(a)}</span><span class="th-hist-score">${ok}/${its.length}</span></div>`;
    }).join('')}</div>` : '';
    const ans = (q, k, order) => `<div class="ans"><b>${order.indexOf(k) + 1}</b><div>${fmt(q.options[k])}</div></div>`;
    const reviewItem = ({ q, given, ok, order }, n) => `<div class="review-item th-review ${ok ? 'ok' : 'bad'}">
        <div class="th-review-head"><span class="th-review-mark ${ok ? 'ok' : 'bad'}">${ok ? icons.check : icons.xmark}</span>
          <span>Frage ${n + 1} · ${esc(q.id)} · ${esc(q.topic)}</span></div>
        <div class="review-q">${fmt(q.question)}</div>
        ${ok ? '' : `<div class="review-a bad"><span>Deine Antwort</span>${given === null ? '<div>– keine –</div>' : ans(q, given, order)}</div>`}
        <div class="review-a ok"><span>Richtig</span>${q.correct.map((k) => ans(q, k, order)).join('')}</div>
        <div class="review-x">${explanationHtml(q)}</div>
      </div>`;
    const shown = r.items.map((x, n) => [x, n]).filter(([x]) => reviewAll || !x.ok);
    return `<main class="page narrow result th-result">
      ${ringHtml(r.pct, color, `${r.correct} von ${r.total}`)}
      <h2 class="result-title ${r.passed ? 'th-ok' : 'th-bad'}">${r.passed ? 'Bestanden' : 'Nicht bestanden'}</h2>
      <p class="result-sub">IHK-Note ${note[1]} (${note[2]}) · Ziel ${Math.round(PASS * 100)} % = ${Math.ceil(r.total * PASS)} richtig</p>
      <p class="th-result-meta">${esc(r.title)} · ${r.timeout ? 'Zeit abgelaufen' : `${mmss(r.secs)} min${r.limit ? ` von ${minText(r.limit)}` : ''}`}</p>
      ${areaRows}
      <div class="result-actions">
        <button class="primary-btn" data-act="again">Neue Simulation</button>
        ${wrong.length ? `<a class="secondary-btn" href="${base}/lernen/fehler">Fehlerfragen üben</a>` : ''}
        <a class="btn plain" href="${base}">Zur Übersicht</a>
      </div>
      <div class="group-header th-review-header"><span>Auswertung</span>
        ${segmented('review', [['wrong', `Fehler (${wrong.length})`], ['all', `Alle (${r.total})`]], reviewAll ? 'all' : 'wrong')}</div>
      <div class="group review">${shown.length ? shown.map(([x, n]) => reviewItem(x, n)).join('') : '<div class="review-item th-none">Keine Fehler – alles richtig!</div>'}</div>
    </main>`;
  }

  // ---------- Zeichnen ----------

  function draw({ scroll = true } = {}) {
    const title = run ? `Frage ${run.i + 1} von ${run.ids.length}` : result ? 'Auswertung' : 'Prüfung simulieren';
    el.innerHTML = `${navbar({
      back: { href: base, label: s.name },
      title,
      right: run ? timerText() : '',
    })}${run ? runView() : result ? resultView() : setupView()}`;
    if (result && !run) animateRings(el);
    if (scroll) window.scrollTo(0, 0);
    if (run) startTick(); else stopTick();
  }

  el.addEventListener('click', (ev) => {
    const opt = ev.target.closest('[data-opt]');
    if (opt && run) { choose(Number(opt.dataset.opt)); return; }
    const scopeRow = ev.target.closest('[data-scope]');
    if (scopeRow) { cfg.scope = scopeRow.dataset.scope; setPrefs(s.id, { simScope: cfg.scope }); draw({ scroll: false }); return; }
    const seg = ev.target.closest('[data-seg] [data-val]');
    if (seg) {
      const name = seg.closest('[data-seg]').dataset.seg;
      const v = seg.dataset.val;
      if (name === 'count') { cfg.count = Number(v); setPrefs(s.id, { simCount: cfg.count }); }
      if (name === 'timer') { cfg.timer = v === '1'; setPrefs(s.id, { simTimer: cfg.timer }); }
      if (name === 'review') reviewAll = v === 'all';
      const y = window.scrollY;
      draw({ scroll: false });
      window.scrollTo(0, y);
      return;
    }
    const btn = ev.target.closest('[data-act]');
    if (!btn) return;
    switch (btn.dataset.act) {
      case 'start': start(); break;
      case 'next': go(run.i + 1); break;
      case 'prev': go(run.i - 1); break;
      case 'grid': openGrid(); break;
      case 'submit': submit(); break;
      case 'again': result = null; draw(); break;
      default: break;
    }
  });

  // Tastatur: 1–5 ankreuzen, Pfeiltasten blättern
  function onKey(ev) {
    if (!run || sheet || ev.metaKey || ev.ctrlKey || ev.altKey || document.querySelector('.viewer')) return;
    if (/^[1-9]$/.test(ev.key) && Number(ev.key) <= run.orders[run.i].length) { ev.preventDefault(); choose(Number(ev.key) - 1); }
    else if (ev.key === 'ArrowRight' && run.i < run.ids.length - 1) { ev.preventDefault(); go(run.i + 1); }
    else if (ev.key === 'ArrowLeft' && run.i > 0) { ev.preventDefault(); go(run.i - 1); }
  }
  document.addEventListener('keydown', onKey);

  // Zeit während der Abwesenheit abgelaufen → gleich auswerten
  if (run && run.limit && remaining() <= 0) submit(true);
  else draw();

  return () => {
    stopTick();
    closeSheet();
    document.removeEventListener('keydown', onKey);
  };
}
