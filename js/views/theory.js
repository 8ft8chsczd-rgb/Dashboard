// Prüfungsfragen lernen wie bei der Führerschein-Theorie:
// Fragen nach Bereichen und Themen, Antwort ankreuzen und prüfen, Erklärung lesen.
// Eine Frage gilt als gelernt, wenn sie zweimal hintereinander richtig beantwortet wurde.
// Falsch beantwortete Fragen kommen in derselben Runde noch einmal und landen bei den Fehlerfragen.
import {
  getSubject, getTheoryStatus, setTheoryStatus, theoryState, recordTheoryAnswer, theoryCounts,
  getTheoryMarks, setTheoryMarks, getSimHistory, getSimRun, THEORY_GOAL,
} from '../store.js';
import {
  esc, inline, fmt, icons, navbar, shuffle, toast, notFound, figureHtml, observeLargeTitle, reducedMotion,
} from '../ui.js';

export const ROUND = 20; // Fragen pro Lernrunde
const AGAIN_AFTER = 3; // falsch beantwortet → nach so vielen anderen Fragen noch einmal

export const STATE_LABEL = { neu: 'Neu', falsch: 'Zuletzt falsch', einmal: '1× richtig', gelernt: 'Gelernt' };
export const STATE_CLS = { neu: 'neu', falsch: 'bad', einmal: 'mid', gelernt: 'good' };

const slug = (t) => String(t).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x';

// Bereiche mit Themen in der Reihenfolge der Datei
export function theoryAreas(s) {
  if (s._areas) return s._areas;
  const areas = [];
  for (const q of s.theory) {
    let a = areas.find((x) => x.name === q.area);
    if (!a) { a = { name: q.area, slug: slug(q.area || 'fragen'), topics: [], items: [] }; areas.push(a); }
    let t = a.topics.find((x) => x.name === q.topic);
    if (!t) { t = { name: q.topic, slug: slug(q.topic || 'ohne-thema'), items: [] }; a.topics.push(t); }
    a.items.push(q);
    t.items.push(q);
  }
  Object.defineProperty(s, '_areas', { value: areas });
  return areas;
}

// Bereichsname ohne „a) “ für kurze Beschriftungen
export const areaShort = (name) => String(name || '').replace(/^[a-z]\)\s*/i, '');

// Lernumfang aus der Adresse: alle | fehler | markiert | b.<bereich> | t.<bereich>.<thema>
export function theoryScope(s, key) {
  const status = getTheoryStatus(s.id);
  if (key === 'alle') return { key, title: 'Alle Fragen', items: s.theory };
  if (key === 'fehler') {
    return { key, title: 'Fehlerfragen', items: s.theory.filter((q) => theoryState(status.get(q.id)) === 'falsch'), dynamic: true };
  }
  if (key === 'markiert') {
    const marks = getTheoryMarks(s.id);
    return { key, title: 'Markierte Fragen', items: s.theory.filter((q) => marks.has(q.id)), dynamic: true };
  }
  const [kind, aSlug, tSlug] = String(key).split('.');
  const area = theoryAreas(s).find((a) => a.slug === aSlug);
  if (!area) return null;
  if (kind === 'b') return { key, title: areaShort(area.name) || 'Alle Fragen', subtitle: area.name, items: area.items, area };
  const topic = kind === 't' && area.topics.find((t) => t.slug === tSlug);
  return topic ? { key, title: topic.name, subtitle: area.name, items: topic.items, area, topic } : null;
}

// Gestapelter Balken gelernt / 1× richtig / falsch
export function stateBar(n, cls = '') {
  const w = (k) => (n.total ? (n[k] / n.total) * 100 : 0).toFixed(2);
  return `<span class="ex-bar ${cls}" role="img" aria-label="${n.gelernt} von ${n.total} gelernt">
    <span class="good" style="width:${w('gelernt')}%"></span><span class="mid" style="width:${w('einmal')}%"></span><span class="bad" style="width:${w('falsch')}%"></span>
  </span>`;
}

export function legendHtml(n) {
  const item = (cls, val, label) => `<span><i class="dot ${cls}"></i>${val} ${label}</span>`;
  return `<div class="ex-legend">${item('good', n.gelernt, 'gelernt')}${item('mid', n.einmal, '1× richtig')}${item('bad', n.falsch, 'falsch')}${item('neu', n.neu, 'neu')}</div>`;
}

const RING_C = 2 * Math.PI * 52;
export function ringHtml(pct, color, label, cls = '') {
  return `<div class="ring ${cls}" style="--ring:${color}">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="ring-bg" cx="60" cy="60" r="52"/>
      <circle class="ring-fg" cx="60" cy="60" r="52" stroke-dasharray="${RING_C}" stroke-dashoffset="${RING_C}" data-pct="${pct}"/>
    </svg>
    <div class="ring-label"><strong>${pct} %</strong>${label ? `<span>${label}</span>` : ''}</div>
  </div>`;
}
export function animateRings(root) {
  root.querySelectorAll('.ring-fg[data-pct]').forEach((fg) => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fg.style.strokeDashoffset = String(RING_C * (1 - Number(fg.dataset.pct) / 100));
    }));
  });
}

// Antwortreihenfolge für eine Frage (Originalindizes in Anzeige-Reihenfolge)
export const optionOrder = (q) => (q.shuffle ? shuffle(q.options.map((_, k) => k)) : q.options.map((_, k) => k));

// Frage mit Antworten (Anzeige-Nummern 1–5 wie im IHK-Bogen)
export function questionHtml(q, { tag = '', pill = '' } = {}) {
  return `<section class="q-card th-card">
    <div class="q-tag th-tag"><span>${tag}</span>${pill}</div>
    <div class="q-text th-q">${fmt(q.question)}</div>
    ${figureHtml(q.image, { invert: q.invert, cls: 'tap-zoom th-fig' })}
  </section>`;
}

export function optionsHtml(q, order, { picked = null, checked = false } = {}) {
  return `<div class="options th-options" role="radiogroup">
    ${order.map((k, pos) => {
      const isCorrect = q.correct.includes(k);
      let cls = '';
      if (checked) cls = isCorrect ? 'correct' : pos === picked ? 'wrong' : 'dim';
      else if (pos === picked) cls = 'selected';
      const mark = checked && isCorrect ? icons.check : checked && pos === picked ? icons.xmark : String(pos + 1);
      return `<button class="option ${cls}" data-opt="${pos}" role="radio" aria-checked="${pos === picked}" ${checked ? 'disabled' : ''}>
        <span class="letter">${mark}</span><span class="opt-text">${fmt(q.options[k])}</span>
      </button>`;
    }).join('')}
  </div>`;
}

export function explanationHtml(q) {
  return `${figureHtml(q.explanationImage, { invert: q.invert, cls: 'tap-zoom th-fig' })}
    ${q.explanation ? `<div class="fb-text">${fmt(q.explanation)}</div>` : ''}
    ${q.source ? `<div class="th-source">Quelle: ${inline(q.source)}</div>` : ''}`;
}

// ---------- Übersicht (Fachseite) ----------

export function renderTheoryHome(el, s) {
  const base = `#/fach/${encodeURIComponent(s.id)}`;
  let stopObserver = () => {};

  function draw() {
    const status = getTheoryStatus(s.id);
    const marks = getTheoryMarks(s.id);
    const all = theoryCounts(s.theory, status);
    const pct = all.total ? Math.round((all.gelernt / all.total) * 100) : 0;
    const open = all.total - all.gelernt;
    const run = getSimRun(s.id);
    const last = getSimHistory(s.id)[0];
    const markN = s.theory.filter((q) => marks.has(q.id)).length;
    const color = pct >= 80 ? 'var(--green)' : pct >= 40 ? 'var(--orange)' : 'var(--blue)';

    const simSub = run
      ? `Läuft · Frage ${run.i + 1} von ${run.ids.length}`
      : `${s.theory.length >= 30 ? 30 : s.theory.length} Fragen · 45 Minuten`;
    const simFoot = run
      ? 'Antippen zum Fortsetzen'
      : last ? `Zuletzt ${last.correct}/${last.total} · ${last.passed ? 'bestanden' : 'nicht bestanden'}` : 'Bestanden ab 80 %';

    const topicRow = (a, t) => {
      const n = theoryCounts(t.items, status);
      return `<a class="th-row" href="${base}/lernen/t.${a.slug}.${t.slug}">
        <span class="th-row-main">
          <span class="th-row-name">${esc(t.name)}</span>
          ${stateBar(n, 'th-row-bar')}
        </span>
        <span class="th-row-count">${n.gelernt}/${n.total}</span>
        ${icons.chevronRight}
      </a>`;
    };

    stopObserver();
    el.innerHTML = `${navbar({
      back: { href: '#/', label: 'Fächer' },
      title: s.name,
      large: true,
      right: `<button class="icon-btn" data-act="reset" aria-label="Lernstand zurücksetzen">${icons.reset}</button>`,
    })}
      <main class="page" style="--accent:${s.color}">
        <div class="subject-head">
          <span class="app-icon large" aria-hidden="true">${esc(s.icon)}</span>
          <h1 class="large-title">${esc(s.name)}</h1>
        </div>
        ${s.description ? `<p class="subject-desc">${esc(s.description)}</p>` : ''}

        <section class="th-ready">
          ${ringHtml(pct, color, 'gelernt', 'small')}
          <div class="th-ready-text">
            <div class="th-ready-title">Prüfungsreife</div>
            <div class="th-ready-sub">${all.gelernt} von ${all.total} Fragen gelernt${all.gelernt < all.total ? ` · noch ${all.total - all.gelernt} offen` : ' – alles gelernt!'}</div>
            ${stateBar(all)}
            ${legendHtml(all)}
          </div>
        </section>

        <div class="mode-grid four">
          <a class="mode-tile" href="${base}/lernen/alle">
            <span class="mode-icon" style="--tint:var(--blue)">${icons.quiz}</span>
            <span class="mode-title">Lernen</span>
            <span class="mode-sub">${open ? `${open} Fragen offen` : 'Alles gelernt'}</span>
            <span class="mode-foot">${open ? `Runden à ${ROUND} · Fehler zuerst` : 'Antippen zum Wiederholen'}</span>
            ${icons.chevronRight}
          </a>
          <a class="mode-tile" href="${base}/simulation">
            <span class="mode-icon" style="--tint:var(--orange)">${icons.exam}</span>
            <span class="mode-title">Prüfung simulieren</span>
            <span class="mode-sub">${simSub}</span>
            <span class="mode-foot${!run && last ? (last.passed ? ' th-ok' : ' th-bad') : ''}">${simFoot}</span>
            ${icons.chevronRight}
          </a>
          <a class="mode-tile" href="${base}/lernen/fehler" ${all.falsch ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-icon" style="--tint:var(--red)">${icons.xmark}</span>
            <span class="mode-title">Fehlerfragen</span>
            <span class="mode-sub">${all.falsch ? `${all.falsch} ${all.falsch === 1 ? 'Frage' : 'Fragen'}` : 'Keine Fehler'}</span>
            <span class="mode-foot">Zuletzt falsch beantwortet</span>
            ${icons.chevronRight}
          </a>
          <a class="mode-tile" href="${base}/lernen/markiert" ${markN ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-icon mark" style="--tint:#ffd60a">${icons.mark}</span>
            <span class="mode-title">Markiert</span>
            <span class="mode-sub">${markN ? `${markN} ${markN === 1 ? 'Frage' : 'Fragen'}` : 'Keine markiert'}</span>
            <span class="mode-foot">Beim Lernen mit dem Stern merken</span>
            ${icons.chevronRight}
          </a>
        </div>

        ${theoryAreas(s).map((a) => {
          const n = theoryCounts(a.items, status);
          return `<div class="th-area-head">
              <span class="th-area-name">${esc(a.name || 'Fragen')}</span>
              <span class="th-area-meta">${n.gelernt}/${n.total}</span>
              <a class="th-area-all" href="${base}/lernen/b.${a.slug}">Alle lernen</a>
            </div>
            <div class="group th-group">${a.topics.map((t) => topicRow(a, t)).join('')}</div>`;
        }).join('')}
        <p class="group-footer">Eine Frage gilt als gelernt, wenn Du sie ${THEORY_GOAL}× hintereinander richtig beantwortest. Falsche Antworten setzen sie zurück.</p>
      </main>`;
    stopObserver = observeLargeTitle(el);
    animateRings(el);
  }

  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-act="reset"]')) return;
    const status = getTheoryStatus(s.id);
    if (!s.theory.some((q) => status.has(q.id))) { toast('Noch keine Frage beantwortet'); return; }
    if (!window.confirm(`Lernstand für alle ${s.theory.length} Fragen zurücksetzen?\nMarkierungen und Simulationsergebnisse bleiben erhalten.`)) return;
    for (const q of s.theory) status.delete(q.id);
    setTheoryStatus(s.id, status);
    draw();
    toast('Lernstand zurückgesetzt');
  });

  draw();
  return () => stopObserver();
}

// ---------- Lernen ----------

export async function renderTheoryLearn(el, id, key) {
  const s = await getSubject(id);
  if (!s || !s.theory.length) return notFound(el);
  const scope0 = theoryScope(s, key);
  if (!scope0) { location.replace(`#/fach/${encodeURIComponent(s.id)}`); return undefined; }

  const base = `#/fach/${encodeURIComponent(s.id)}`;
  const status = getTheoryStatus(s.id);
  const marks = getTheoryMarks(s.id);
  const byId = new Map(s.theory.map((q) => [q.id, q]));
  let scope = scope0;
  let queue = [];
  let round = { ids: [], first: new Map(), learned: 0 };
  let order = [];
  let picked = null;
  let checked = null; // { ok, before, after }

  const persist = () => setTheoryStatus(s.id, status);
  const current = () => byId.get(queue[0]) || null;
  const stateOf = (q) => theoryState(status.get(q.id));
  const word = (n) => (n === 1 ? 'Frage' : 'Fragen');

  // Runde: zuerst falsch beantwortete Fragen, der Rest halb 1× richtige (am längsten nicht geübt zuerst),
  // halb neue – so kommen neue Fragen dazu, während die anderen gefestigt werden.
  function buildRound(repeat = false) {
    scope = theoryScope(s, key) || scope;
    const t = (q) => status.get(q.id)?.t ?? 0;
    const oldest = (list) => shuffle(list).sort((a, b) => t(a) - t(b));
    let list;
    if (repeat) {
      list = oldest(scope.items);
    } else {
      const by = (st) => scope.items.filter((q) => stateOf(q) === st);
      const wrong = shuffle(by('falsch')).slice(0, ROUND);
      const once = oldest(by('einmal'));
      const fresh = shuffle(by('neu'));
      const room = ROUND - wrong.length;
      const nOnce = Math.min(once.length, Math.max(Math.ceil(room / 2), room - fresh.length));
      const rest = [...once.slice(0, nOnce), ...fresh.slice(0, room - nOnce)];
      list = [...wrong, ...shuffle(rest)];
    }
    queue = list.slice(0, ROUND).map((q) => q.id);
    round = { ids: [...queue], first: new Map(), learned: 0, repeat };
    startQuestion();
  }

  function startQuestion() {
    const q = current();
    order = q ? optionOrder(q) : [];
    picked = null;
    checked = null;
  }

  el.innerHTML = `${navbar({
    back: { href: base, label: s.name },
    title: scope.title,
    subtitle: scope.subtitle ?? null,
    right: `<button class="icon-btn th-mark-btn" data-act="mark" aria-label="Frage markieren" aria-pressed="false">${icons.mark}</button>`,
  })}
  <main class="quiz th-learn"></main>`;
  const main = el.querySelector('main');
  const markBtn = el.querySelector('[data-act="mark"]');

  function headHtml() {
    const done = round.ids.filter((qid) => round.first.has(qid) && stateOf(byId.get(qid)) !== 'falsch').length;
    const pct = round.ids.length ? (done / round.ids.length) * 100 : 0;
    return `<div class="meter quiz-meter"><span style="width:${pct}%"></span></div>
      <div class="ex-meta">
        <span>${queue.length === 1 ? 'Letzte Frage dieser Runde' : `Noch ${queue.length} ${word(queue.length)} in dieser Runde`}</span>
      </div>`;
  }

  function pillHtml(state) {
    return `<span class="th-pill ${STATE_CLS[state]}">${STATE_LABEL[state]}</span>`;
  }

  function feedbackHtml(q) {
    if (!checked) return '';
    const { ok, after } = checked;
    let hint;
    if (!ok) hint = 'Kommt in dieser Runde noch einmal.';
    else if (after === 'gelernt') hint = checked.before === 'gelernt' ? 'Weiterhin gelernt.' : 'Jetzt gelernt ✓';
    else hint = `Noch ${THEORY_GOAL - (status.get(q.id)?.s ?? 0)}× richtig, dann gilt sie als gelernt.`;
    return `<div class="feedback ${ok ? 'ok' : 'bad'}">
      <div class="fb-title">${ok ? icons.checkCircle : icons.xCircle}<span>${ok ? 'Richtig!' : 'Leider falsch'}</span></div>
      <div class="th-hint">${hint}</div>
      ${explanationHtml(q)}
    </div>`;
  }

  function footerHtml() {
    if (checked) return `<button class="primary-btn" data-act="next">${queue.length > 1 || !checked.ok ? 'Weiter' : 'Runde abschließen'}</button>`;
    return `<button class="primary-btn" data-act="check" ${picked === null ? 'disabled' : ''}>Antwort prüfen</button>`;
  }

  function questionView(q) {
    const tag = [esc(q.id), scope.topic ? '' : esc(q.topic)].filter(Boolean).join(' · ');
    const state = checked ? checked.before : stateOf(q);
    return `${headHtml()}
      ${questionHtml(q, { tag, pill: pillHtml(state) })}
      <div class="answer-area">${optionsHtml(q, order, { picked, checked: Boolean(checked) })}</div>
      <div class="feedback-slot">${feedbackHtml(q)}</div>
      <div class="quiz-footer">${footerHtml()}</div>`;
  }

  function endView() {
    if (scope.dynamic) scope = theoryScope(s, key) || scope; // Fehler/Markiert: aktueller Stand
    const n = theoryCounts(scope.items, status);
    const r = round.ids.map((qid) => round.first.get(qid)).filter((v) => v !== undefined);
    const firstOk = r.filter(Boolean).length;
    const open = n.total - n.gelernt;
    const fehler = theoryCounts(s.theory, status).falsch;
    const allDone = !open && n.total;
    const head = !n.total
      ? `<div class="empty-icon done">${icons.checkCircle}</div><h2>${key === 'fehler' ? 'Keine Fehlerfragen' : 'Keine Fragen'}</h2>
         <p>${key === 'fehler' ? 'Alle zuletzt falsch beantworteten Fragen hast Du inzwischen richtig beantwortet.' : key === 'markiert' ? 'Markiere Fragen beim Lernen mit dem Stern oben rechts.' : 'Hier gibt es keine Fragen.'}</p>`
      : allDone && !r.length
        ? `<div class="empty-icon done">${icons.checkCircle}</div><h2>Alles gelernt!</h2>
           <p>Du hast alle ${n.total} ${word(n.total)} ${THEORY_GOAL}× hintereinander richtig beantwortet. Zum Festigen kannst Du sie wiederholen.</p>`
        : `<div class="empty-icon${allDone ? ' done' : ''}">${allDone ? icons.checkCircle : icons.quiz}</div>
           <h2>${allDone ? 'Alles gelernt!' : 'Runde geschafft'}</h2>
           <p>${r.length ? `${firstOk} von ${r.length} auf Anhieb richtig${round.learned ? ` · ${round.learned} neu gelernt` : ''}.` : ''}
           ${n.total > 1 ? `<br>${esc(scope.title)}: ${n.gelernt} von ${n.total} gelernt.` : ''}</p>`;
    const actions = [];
    if (open && key !== 'fehler') actions.push(`<button class="btn tinted" data-act="next-round">Nächste Runde (${Math.min(open, ROUND)} von ${open} offenen)</button>`);
    if (key === 'fehler' && n.total) actions.push(`<button class="btn tinted" data-act="next-round">Fehler nochmal (${n.total})</button>`);
    if (key !== 'fehler' && fehler) actions.push(`<a class="btn ${actions.length ? 'plain' : 'tinted'}" href="${base}/lernen/fehler">Fehlerfragen üben (${fehler})</a>`);
    if (allDone) actions.push(`<button class="btn ${actions.length ? 'plain' : 'tinted'}" data-act="repeat">${n.total > ROUND ? `${ROUND} Fragen wiederholen` : 'Alle wiederholen'}</button>`);
    actions.push(`<a class="btn plain" href="${base}">Zur Übersicht</a>`);
    return `${n.total ? `<div class="ex-progress">${stateBar(n)}${legendHtml(n)}</div>` : ''}
      <div class="empty-state static ex-end">${head}<div class="empty-actions">${actions.join('')}</div></div>`;
  }

  function draw({ scroll = true } = {}) {
    const q = current();
    markBtn.hidden = !q;
    if (q) {
      markBtn.setAttribute('aria-pressed', String(marks.has(q.id)));
      markBtn.setAttribute('aria-label', marks.has(q.id) ? 'Markierung entfernen' : 'Frage markieren');
    }
    main.innerHTML = q ? questionView(q) : endView();
    if (scroll) window.scrollTo(0, 0);
  }

  function update() {
    const q = current();
    main.querySelector('.answer-area').innerHTML = optionsHtml(q, order, { picked, checked: Boolean(checked) });
    main.querySelector('.feedback-slot').innerHTML = feedbackHtml(q);
    main.querySelector('.quiz-footer').innerHTML = footerHtml();
    if (checked) main.querySelector('.th-tag .th-pill').outerHTML = pillHtml(checked.before);
  }

  function choose(pos) {
    if (checked || !current()) return;
    picked = pos;
    update();
  }

  function check() {
    const q = current();
    if (!q || checked || picked === null) return;
    const ok = q.correct.includes(order[picked]);
    const before = stateOf(q);
    recordTheoryAnswer(status, q.id, ok);
    persist();
    const after = stateOf(q);
    if (!round.first.has(q.id)) round.first.set(q.id, ok);
    if (after === 'gelernt' && before !== 'gelernt') round.learned += 1;
    checked = { ok, before, after };
    update();
    main.querySelector('.quiz-meter > span').style.width = `${(round.ids.filter((qid) => round.first.has(qid) && stateOf(byId.get(qid)) !== 'falsch').length / round.ids.length) * 100}%`;
    const fb = main.querySelector('.feedback');
    fb?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  function next() {
    const q = current();
    if (!q || !checked) return;
    queue.shift();
    if (!checked.ok) queue.splice(Math.min(AGAIN_AFTER, queue.length), 0, q.id);
    startQuestion();
    draw();
  }

  function toggleMark() {
    const q = current();
    if (!q) return;
    if (marks.has(q.id)) marks.delete(q.id); else marks.add(q.id);
    setTheoryMarks(s.id, marks);
    markBtn.setAttribute('aria-pressed', String(marks.has(q.id)));
    toast(marks.has(q.id) ? 'Frage markiert' : 'Markierung entfernt');
  }

  el.addEventListener('click', (ev) => {
    const opt = ev.target.closest('[data-opt]');
    if (opt) { choose(Number(opt.dataset.opt)); return; }
    const btn = ev.target.closest('[data-act]');
    if (!btn) return;
    switch (btn.dataset.act) {
      case 'check': check(); break;
      case 'next': next(); break;
      case 'mark': toggleMark(); break;
      case 'next-round': buildRound(); draw(); break;
      case 'repeat': buildRound(true); draw(); break;
      default: break;
    }
  });

  // Tastatur (iPad mit Tastatur): 1–5 ankreuzen, Enter = prüfen bzw. weiter
  function onKey(ev) {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || document.querySelector('.viewer, .sheet-backdrop, .card-sheet')) return;
    if (!current()) return;
    if (/^[1-9]$/.test(ev.key) && !checked && Number(ev.key) <= order.length) { ev.preventDefault(); choose(Number(ev.key) - 1); return; }
    if (ev.key === 'Enter' && !ev.target.closest?.('a, button:not(.option)')) {
      ev.preventDefault();
      if (checked) next(); else check();
    }
  }
  document.addEventListener('keydown', onKey);

  buildRound();
  draw();
  return () => document.removeEventListener('keydown', onKey);
}
