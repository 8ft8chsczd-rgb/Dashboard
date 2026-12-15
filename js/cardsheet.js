// Kartenansicht über dem Quiz: zeigt die passende(n) Karteikarte(n), zum Umdrehen und Durchblättern.
import { icons, reducedMotion } from './ui.js';
import {
  fillFace, fit, updateMore, plainFaceHtml, flipAnimated,
} from './cardface.js';

export function openCardSheet(cards, { side = 'back' } = {}) {
  if (!cards.length) return;
  const prevFocus = document.activeElement;
  let idx = 0;
  let flipped = side === 'back';
  let flipToken = 0;
  const multi = cards.length > 1;

  const ov = document.createElement('div');
  ov.className = 'card-sheet';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', multi ? 'Karteikarten' : 'Karteikarte');
  ov.innerHTML = `
    <div class="cs-bar">
      <span class="cs-title">${multi ? 'Karteikarten' : 'Karteikarte'}</span>
      <button type="button" class="cs-close" aria-label="Schließen">${icons.xmark}</button>
    </div>
    <div class="deck-area cs-area">
      <div class="deck">
        <div class="flashcard" role="button" tabindex="0" aria-label="Karte umdrehen">
          <div class="flipper">${plainFaceHtml('front')}${plainFaceHtml('back')}</div>
        </div>
      </div>
    </div>
    <div class="cs-foot">
      ${multi ? `<div class="cs-pager">
        <button type="button" class="cs-nav" data-nav="-1" aria-label="Vorherige Karte">${icons.chevronLeft}</button>
        <span class="cs-count" aria-live="polite"></span>
        <button type="button" class="cs-nav" data-nav="1" aria-label="Nächste Karte">${icons.chevronRight}</button>
      </div>` : ''}
      <span class="cs-hint">Tippen zum Umdrehen${multi ? ' · Wischen zum Blättern' : ''}</span>
    </div>`;
  document.body.append(ov);
  document.body.classList.add('no-scroll');

  const card = ov.querySelector('.flashcard');
  const flipper = ov.querySelector('.flipper');
  const deck = ov.querySelector('.deck');
  const faces = { front: ov.querySelector('.face.front'), back: ov.querySelector('.face.back') };
  const bodies = Object.values(faces).map((f) => f.querySelector('.face-body'));

  function render() {
    const c = cards[idx];
    flipToken += 1;
    flipper.getAnimations().forEach((a) => a.cancel());
    card.classList.toggle('flipped', flipped);
    fillFace(faces.front, c, 'front');
    fillFace(faces.back, c, 'back');
    if (multi) {
      ov.querySelector('.cs-count').textContent = `${c.nr ? `Karte ${c.nr} · ` : ''}${idx + 1} von ${cards.length}`;
      ov.querySelectorAll('.cs-nav').forEach((b) => {
        b.disabled = (b.dataset.nav === '-1' && idx === 0) || (b.dataset.nav === '1' && idx === cards.length - 1);
      });
    }
  }

  function flip() {
    const mine = ++flipToken;
    const target = !flipped;
    flipAnimated(flipper, target, () => { flipped = target; card.classList.toggle('flipped', target); }, () => mine === flipToken);
  }

  function go(step) {
    const next = idx + step;
    if (next < 0 || next >= cards.length) return;
    idx = next;
    flipped = side === 'back';
    render();
    if (!reducedMotion()) {
      card.animate([{ transform: `translateX(${step * 40}px)`, opacity: 0.3 }, { transform: 'none', opacity: 1 }],
        { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }
  }

  function close() {
    window.removeEventListener('keydown', onKey, true);
    resizeObs.disconnect();
    ov.classList.add('closing');
    const done = () => {
      ov.remove();
      if (!document.querySelector('.viewer, .sheet-backdrop')) document.body.classList.remove('no-scroll');
      prevFocus?.focus?.({ preventScroll: true });
    };
    if (reducedMotion()) done(); else setTimeout(done, 200);
  }

  // Tippen = umdrehen, waagerecht wischen = blättern; die Lupe öffnet die Skizze (app.js)
  let start = null;
  card.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.zoom-btn') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    start = { id: e.pointerId, x: e.clientX, y: e.clientY };
  });
  card.addEventListener('pointerup', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (multi && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1);
    else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) flip();
  });
  card.addEventListener('pointercancel', () => { start = null; });

  ov.addEventListener('click', (e) => {
    if (e.target.closest('.cs-close')) { close(); return; }
    const nav = e.target.closest('[data-nav]');
    if (nav) { go(Number(nav.dataset.nav)); return; }
    // Tippen neben die Karte schließt
    if (e.target === ov || e.target.classList.contains('cs-area')) close();
  });

  function onKey(e) {
    if (document.querySelector('.viewer')) return; // Vollbild-Skizze hat Vorrang
    e.stopPropagation();
    switch (e.key) {
      case 'Escape': e.preventDefault(); close(); break;
      case 'Enter':
        if (e.target.closest?.('button')) return; // Knopf auslösen
        e.preventDefault(); flip(); break;
      case ' ': case 'ArrowUp': case 'ArrowDown': e.preventDefault(); flip(); break;
      case 'ArrowLeft': e.preventDefault(); go(-1); break;
      case 'ArrowRight': e.preventDefault(); go(1); break;
      default:
    }
  }
  window.addEventListener('keydown', onKey, true);

  bodies.forEach((b) => b.addEventListener('scroll', () => updateMore(b), { passive: true }));
  let frame = 0;
  const resizeObs = new ResizeObserver(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => bodies.forEach(fit));
  });
  resizeObs.observe(deck);

  render();
  requestAnimationFrame(() => ov.classList.add('open'));
  card.focus({ preventScroll: true });
  return close;
}

// „Karte 1.1“, „Karten 3.6–3.8“, „Karten 3.6, 3.8“ → Karten-IDs (wie im Quiz)
export function refCardIds(cards, ref) {
  const findCard = (token) => {
    const exact = cards.findIndex((c) => c.id === token || c.nr === token);
    if (exact >= 0) return [exact];
    return cards.map((c, k) => (new RegExp(`^${token.replace(/\./g, '\\.')}[a-z]$`).test(c.nr || c.id) ? k : -1)).filter((k) => k >= 0);
  };
  const ids = [];
  for (const m of String(ref || '').matchAll(/(\d+(?:\.\d+)+[a-z]?)(?:\s*[–—-]\s*(\d+(?:\.\d+)+[a-z]?))?/g)) {
    const a = findCard(m[1]);
    const b = m[2] ? findCard(m[2]) : [];
    if (a.length && b.length) {
      for (let k = Math.min(a[0], b[0]); k <= Math.max(a[a.length - 1], b[b.length - 1]); k++) ids.push(cards[k].id);
    } else {
      a.forEach((k) => ids.push(cards[k].id));
    }
  }
  return [...new Set(ids)];
}
