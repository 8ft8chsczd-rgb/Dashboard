// Kleine UI-Helfer: Escaping, Text-Formatierung, Icons, Navigationsleiste, Toast.

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

// Inline-Formatierung: **fett**, *kursiv*, x_{tief}, x^{hoch}, x^2
// Mit \ maskierte Zeichen (\*, \_, \^) bleiben unformatiert stehen, z. B. „SU\*“
const ESCAPED = { '*': '\uE001', _: '\uE002', '^': '\uE003', '{': '\uE004', '}': '\uE005' };
const UNESCAPED = Object.fromEntries(Object.entries(ESCAPED).map(([k, v]) => [v, k]));

export function inline(text) {
  return esc(String(text ?? '').replace(/\\([*_^{}])/g, (_, c) => ESCAPED[c]))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\p{L}\p{N}])\*(?=\S)([^*]*?\S)\*(?![*\p{L}\p{N}])/gu, '$1<em>$2</em>')
    .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
    .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
    .replace(/\^(-?\d+)/g, '<sup>$1</sup>')
    .replace(/[\uE001-\uE005]/g, (c) => UNESCAPED[c]);
}

const GAP = '<div class="gap"></div>';
const ARROW = /^(→|⇒|->)\s*(.*)$/;
const TIP = /^(?:💡\uFE0F?|Merke:|Merkhilfe:)\s*(.*)$/u;
const WARN = /^(?:⚠\uFE0F?\s*)?(Achtung:|Vorsicht:|Hinweis:)?\s*(.*)$/u;
const IS_WARN = /^(?:⚠|Achtung:|Vorsicht:)/u;

// Zeile innerhalb eines Stichpunkts, „→ …“ mit hängendem Einzug
function lineHtml(body) {
  const m = body.match(ARROW);
  return m
    ? `<div class="ln arr"><span class="arr-m">→</span><span>${inline(m[2])}</span></div>`
    : `<div class="ln">${inline(body)}</div>`;
}

function paraHtml(body) {
  let m;
  if ((m = body.match(TIP))) return `<p class="tip"><span class="tip-i" aria-hidden="true">💡</span><span>${inline(m[1])}</span></p>`;
  if (IS_WARN.test(body)) {
    const w = body.match(WARN);
    return `<p class="tip warn"><span class="tip-i" aria-hidden="true">⚠️</span><span>${w[1] ? `<strong>${esc(w[1])}</strong> ` : ''}${inline(w[2])}</span></p>`;
  }
  if (/^\*\*[^*]+\*\*:?$/.test(body)) return `<p class="lead">${inline(body)}</p>`;
  if (ARROW.test(body)) return lineHtml(body);
  return `<p>${inline(body)}</p>`;
}

// Mini-Markdown: Absätze, Aufzählungen (- / •), nummerierte Listen (1.), Einrückung = Unterpunkt,
// eingerückte Zeilen ohne Aufzählungszeichen gehören zum Stichpunkt darüber (z. B. „→ Folgerung“),
// **Überschrift** als eigene Zeile, 💡 Merkhilfe.
export function fmt(text) {
  const lines = String(text ?? '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  const out = [];
  const stack = []; // offene Listen: { tag, indent, content }
  const closeTo = (n) => { while (stack.length > n) out.push(`</li></${stack.pop().tag}>`); };

  let table = []; // Zeilen einer Markdown-Tabelle
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^\|?[\s:|-]+\|?$/.test(r)).map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    const [head, ...bodyRows] = rows;
    out.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>
      <tbody>${bodyRows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    table = [];
  };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    const body = line.trim();
    if (body.startsWith('|')) { closeTo(0); table.push(body); continue; }
    flushTable();
    if (!body) {
      closeTo(0);
      const last = out[out.length - 1];
      // keine Lücke direkt nach einer Zwischenüberschrift
      if (last && last !== GAP && !last.startsWith('<p class="lead">')) out.push(GAP);
      continue;
    }
    const indent = line.length - line.trimStart().length;
    const m = line.match(/^(\s*)([-•*]|(\d+)[.)])(\s+)(.*)$/);
    if (m) {
      const tag = m[3] ? 'ol' : 'ul';
      while (stack.length && stack[stack.length - 1].indent > indent) closeTo(stack.length - 1);
      let top = stack[stack.length - 1];
      if (top && top.indent === indent && top.tag !== tag) { closeTo(stack.length - 1); top = null; }
      if (top && top.indent === indent) {
        out.push('</li><li>');
      } else {
        out.push(tag === 'ol' ? `<ol start="${Number(m[3])}"><li>` : '<ul><li>');
        stack.push({ tag, indent, content: m[1].length + m[2].length + m[4].length });
      }
      out.push(inline(m[5]));
    } else if (stack.length && indent > 0) {
      let k = stack.length;
      while (k > 1 && stack[k - 1].content > indent) k -= 1;
      closeTo(k);
      out.push(lineHtml(body));
    } else {
      closeTo(0);
      out.push(paraHtml(body));
    }
  }
  closeTo(0);
  flushTable();
  while (out[out.length - 1] === GAP) out.pop();
  return out.join('');
}

export function plainLength(text) {
  return String(text ?? '').replace(/\*\*|_\{|\^\{|\}|^\s+/gm, '').length;
}

export function isListy(text) {
  return /(^|\n)\s*([-•*]|\d+[.)])\s/.test(String(text ?? ''));
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function reducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

const svg = (body, vb = '0 0 24 24', cls = '') =>
  `<svg class="icon ${cls}" viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const icons = {
  chevronLeft: svg('<path d="M10 2 2 10.5 10 19"/>', '0 0 12 21', 'i-back'),
  chevronRight: svg('<path d="M2 2l7 7.5L2 17"/>', '0 0 11 19', 'i-disclosure'),
  next: svg('<path d="M9 5l7 7-7 7"/>'),
  cards: svg('<rect x="3" y="8" width="15" height="12" rx="2.5"/><path d="M7 4.5h11.5A2.5 2.5 0 0 1 21 7v9"/>'),
  quiz: svg('<path d="M4 6.5l1.6 1.6L8.8 5M4 12.5l1.6 1.6 3.2-3.1M4 18.5l1.6 1.6 3.2-3.1M12.5 6.5H20M12.5 12.5H20M12.5 18.5H20"/>'),
  shuffle: svg('<path d="M3 7h3.2c2 0 3.2.9 4.3 2.5l3 4.5c1.1 1.6 2.3 2.5 4.3 2.5H21M3 17h3.2c1.4 0 2.4-.5 3.3-1.4M14.5 8.4c.9-.9 1.9-1.4 3.3-1.4H21M18 4l3 3-3 3M18 13.5l3 3-3 3"/>'),
  reset: svg('<path d="M3.5 4v5h5"/><path d="M4.1 15a8.5 8.5 0 1 0 1.3-8.3L3.5 9"/>'),
  undo: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '0 0 24 24', 'i-bold'),
  xmark: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', '0 0 24 24', 'i-bold'),
  checkCircle: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="currentColor"/><path d="M7.4 12.4l3.1 3.1 6.1-6.6" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  xCircle: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="currentColor"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  warning: svg('<path d="M12 3.5 2.5 20h19L12 3.5z"/><path d="M12 10v4.5M12 17.3v.2"/>'),
  zoom: svg('<path d="M14 4h6v6M10 20H4v-6M20 4l-6.2 6.2M4 20l6.2-6.2"/>'),
  filter: svg('<path d="M4 7h16M7 12h10M10 17h4"/>'),
  exam: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  partial: svg('<path d="M6 12h12"/>', '0 0 24 24', 'i-bold'),
  mark: svg('<path d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"/>', '0 0 24 24', 'i-mark'),
  list: svg('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>'),
};

// Fortschrittsfarbe: wenig = rot, über orange und gelb zu grün (iOS-Systemfarben)
const PROGRESS_STOPS = [
  [0, [255, 69, 58]],
  [0.35, [255, 159, 10]],
  [0.65, [255, 214, 10]],
  [1, [48, 209, 88]],
];
export function progressColor(p) {
  const x = Math.min(1, Math.max(0, p));
  let i = 1;
  while (i < PROGRESS_STOPS.length - 1 && x > PROGRESS_STOPS[i][0]) i += 1;
  const [p0, c0] = PROGRESS_STOPS[i - 1];
  const [p1, c1] = PROGRESS_STOPS[i];
  const t = (x - p0) / (p1 - p0);
  const rgb = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
  return `rgb(${rgb.join(', ')})`;
}

// Kleiner Fortschrittsring (z. B. pro Kapitel)
export function miniRing(done, total) {
  const c = 2 * Math.PI * 8;
  const p = total ? done / total : 0;
  return `<svg class="mini-ring" viewBox="0 0 22 22" aria-hidden="true">
    <circle cx="11" cy="11" r="8" class="mr-bg"/>
    <circle cx="11" cy="11" r="8" class="mr-fg" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - p)).toFixed(2)}"/>
  </svg>`;
}

// Lupen-Button: öffnet die Skizze im Vollbild
export function zoomBtn(src, invert = false, cls = '') {
  return `<button type="button" class="zoom-btn ${cls}" data-zoom="${esc(src)}" data-invert="${invert ? 1 : 0}" aria-label="Skizze vergrößern">${icons.zoom}</button>`;
}

// Bild (Skizze), optional mit Lupen-Button
export function figureHtml(src, { invert = false, cls = '', button = true } = {}) {
  if (!src) return '';
  return `<figure class="card-fig ${cls}">
    <img class="card-img${invert ? ' inv' : ''}" src="${esc(src)}" alt="Skizze" draggable="false">
    ${button ? zoomBtn(src, invert) : ''}
  </figure>`;
}

// Navigationsleiste im iOS-Stil. large: Titel erscheint erst beim Scrollen (Large Title).
export function navbar({ back, title = '', subtitle = null, right = '', large = false, plain = false } = {}) {
  const backHtml = back
    ? `<a class="nav-back" href="${esc(back.href)}" data-back aria-label="Zurück zu ${esc(back.label)}">${icons.chevronLeft}<span>${esc(back.label)}</span></a>`
    : '';
  const cls = large ? 'has-large' : plain ? 'plain' : 'solid';
  const sub = subtitle !== null ? `<span class="nav-subtitle">${esc(subtitle)}</span>` : '';
  return `<header class="navbar ${cls}">
    <div class="navbar-inner">
      <div class="nav-side nav-left">${backHtml}</div>
      <div class="nav-title"><span class="nav-title-main">${esc(title)}</span>${sub}</div>
      <div class="nav-side nav-right">${right}</div>
    </div>
  </header>`;
}

// Blendet den kleinen Titel in der Leiste ein, sobald der große Titel hochgescrollt ist.
// Gemessen an der echten Leistenhöhe (die je nach Gerät/Statusleiste unterschiedlich ist).
export function observeLargeTitle(view) {
  const title = view.querySelector('.large-title');
  const bar = view.querySelector('.navbar');
  if (!title || !bar) return () => {};
  const update = () => {
    bar.classList.toggle('scrolled', title.getBoundingClientRect().bottom <= bar.getBoundingClientRect().bottom);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  requestAnimationFrame(update);
  return () => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };
}

// Segmented Control (iOS). options: [[wert, labelHtml], ...]
export function segmented(name, options, value) {
  const i = Math.max(0, options.findIndex(([v]) => String(v) === String(value)));
  return `<div class="segmented" data-seg="${esc(name)}" role="tablist" style="--n:${options.length};--i:${i}">
    <span class="seg-thumb" aria-hidden="true"></span>
    ${options.map(([v, label], k) => `<button type="button" role="tab" data-val="${esc(v)}" aria-selected="${k === i}">${label}</button>`).join('')}
  </div>`;
}

let toastTimer;
export function toast(message) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.append(t);
  }
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1700);
}

export function notFound(el) {
  el.innerHTML = `${navbar({ back: { href: '#/', label: 'Fächer' } })}
    <main class="page">
      <div class="empty-state static">
        <div class="empty-icon">${icons.warning}</div>
        <h2>Fach nicht gefunden</h2>
        <p>Dieses Fach gibt es nicht (mehr).</p>
        <div class="empty-actions"><a class="btn tinted" href="#/">Zur Übersicht</a></div>
      </div>
    </main>`;
}
