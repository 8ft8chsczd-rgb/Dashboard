// Inhalt einer Karteikarten-Seite: Kopfzeile, Text (passt sich an die Kartengröße an), Skizze.
// Wird vom Karteikarten-Modus und von der Kartenansicht im Quiz verwendet.
import {
  esc, inline, fmt, plainLength, isListy, figureHtml, zoomBtn, reducedMotion,
} from './ui.js';

const SIZES = ['xl', 'lg', 'md', 'sm', 'xs'];
const SMALLER = { xl: 'lg', lg: 'md', md: 'sm', sm: 'sm', xs: 'xs' };

// Kopfzeile der Karte: „3.16 · Titel“ – sonst das Kapitel
function headHtml(c) {
  if (!c.nr && !c.title) return esc(c.topic);
  return `${c.nr ? `<span class="face-nr">${esc(c.nr)}</span>` : ''}${inline(c.title)}`;
}

function setSize(body, size) {
  for (const k of SIZES) body.classList.toggle(`size-${k}`, k === size);
}

// Schrift so weit verkleinern, bis der Text auf die Karte passt (höchstens bis „xs“, danach scrollen)
export function fit(body) {
  if (!body.dataset.size) return;
  let i = SIZES.indexOf(body.dataset.size);
  setSize(body, SIZES[i]);
  if (body.clientHeight) {
    while (i < SIZES.length - 1 && body.scrollHeight > body.clientHeight + 1) setSize(body, SIZES[++i]);
  }
  updateMore(body);
}

// Verlauf am unteren Rand, solange noch Text darunter kommt
export function updateMore(body) {
  body.classList.toggle('more', body.scrollTop + body.clientHeight < body.scrollHeight - 4);
}

// face: Kartenseite (oder die darunterliegende Karte im Stapel)
export function fillFace(face, c, side) {
  const text = side === 'front' ? c.front : c.back;
  const image = side === 'front' ? c.frontImage : c.backImage;
  const body = face.querySelector('.face-body');
  const hasText = String(text).trim() !== '';
  const len = plainLength(text);
  let size = len <= 36 ? 'xl' : len <= 100 ? 'lg' : len <= 240 ? 'md' : 'sm';
  if (image && hasText) size = SMALLER[size];
  const left = isListy(text) || len > 140;
  const imgCls = image ? (hasText ? ' with-img' : ' img-only') : '';
  body.className = `face-body${left ? ' left' : ''}${imgCls}`;
  body.dataset.size = size;
  body.innerHTML = `<div class="txt">${figureHtml(image, { invert: c.invert, button: false })}${hasText ? fmt(text) : ''}</div>`;
  body.scrollTop = 0;
  const topic = face.querySelector('.face-topic');
  topic.innerHTML = headHtml(c);
  topic.classList.toggle('titled', Boolean(c.nr || c.title));
  const zoom = face.querySelector('.face-zoom');
  if (zoom) zoom.innerHTML = image ? zoomBtn(image, c.invert, 'in-head') : '';
  fit(body);
  const img = body.querySelector('img');
  if (img && !img.complete) img.addEventListener('load', () => fit(body), { once: true });
}

// Kartenseite ohne Wisch-Hinweise (z. B. für die Kartenansicht im Quiz)
export function plainFaceHtml(side) {
  return `<div class="face ${side}">
    <div class="face-head"><span class="face-label">${side === 'front' ? 'Frage' : 'Antwort'}</span><span class="face-topic"></span><span class="face-zoom"></span></div>
    <div class="face-body"></div>
  </div>`;
}

// Umdrehen in zwei Hälften: bis 90° drehen, Seite tauschen (show), von −90° zurück auf 0°.
// So wird nie eine Seite von hinten gezeigt – funktioniert in Safari zuverlässig.
// isCurrent: false, wenn das Umdrehen inzwischen abgebrochen wurde.
export async function flipAnimated(flipper, target, show, isCurrent = () => true) {
  if (reducedMotion()) { show(); return; }
  flipper.getAnimations().forEach((a) => a.cancel());
  const dir = target ? 1 : -1;
  const first = flipper.animate(
    [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${dir * 90}deg)` }],
    { duration: 160, easing: 'cubic-bezier(.45,0,.9,.6)', fill: 'forwards' },
  );
  try { await first.finished; } catch { return; } // abgebrochen
  if (!isCurrent()) return;
  show();
  flipper.animate(
    [{ transform: `rotateY(${-dir * 90}deg)` }, { transform: 'rotateY(0deg)' }],
    { duration: 260, easing: 'cubic-bezier(.1,.6,.25,1)' },
  );
  first.cancel();
}
