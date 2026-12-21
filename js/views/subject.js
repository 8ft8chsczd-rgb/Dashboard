import {
  getSubject, getKnown, getQuizStats, getChapterSelection, setChapterSelection, inSelection, chapterSummary,
  examInSelection, getExamStatus, examCounts,
} from '../store.js';
import { esc, icons, navbar, observeLargeTitle, notFound } from '../ui.js';
import { chapterRowsHtml, toggleChapter, modesText } from '../chapters.js';
import { cardQuestionCount } from './quiz.js';
import { renderTheoryHome } from './theory.js';

export async function renderSubject(el, id) {
  const s = await getSubject(id);
  if (!s) return notFound(el);
  // Prüfungsfragen-Fach (Führerschein-Stil): eigene Übersicht mit Bereichen und Themen
  if (s.theory.length && !s.cards.length && !s.quiz.length && !s.exam.length) return renderTheoryHome(el, s);

  const base = `#/fach/${encodeURIComponent(s.id)}`;
  const hasChapters = s.chapters.length > 1;
  let sel = getChapterSelection(s);
  let stopObserver = () => {};

  function draw() {
    const known = getKnown(s.id);
    const cards = s.cards.filter((c) => inSelection(c, sel));
    const total = cards.length;
    const done = cards.reduce((n, c) => n + (known.has(c.id) ? 1 : 0), 0);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const qN = s.quiz.filter((q) => inSelection(q, sel)).length;
    const cN = cardQuestionCount(s, sel);
    const stats = getQuizStats(s.id);
    const scope = sel ? `<span class="mode-scope">${esc(chapterSummary(s, sel))}</span>` : '';

    const exam = s.exam.filter((e) => examInSelection(e, sel));
    const ex = examCounts(exam, getExamStatus(s.id));
    const exPct = exam.length ? Math.round((ex[2] / exam.length) * 100) : 0;
    const exScope = s.exam.some((e) => e.topic) ? scope : '';

    const quizParts = [];
    if (qN) quizParts.push(`${qN} Quizfragen`);
    if (cN) quizParts.push(`${cN} aus Karteikarten`);

    stopObserver();
    el.innerHTML = `${navbar({ back: { href: '#/', label: 'Fächer' }, title: s.name, large: true })}
      <main class="page" style="--accent:${s.color}">
        <div class="subject-head">
          <span class="app-icon large" aria-hidden="true">${esc(s.icon)}</span>
          <h1 class="large-title">${esc(s.name)}</h1>
        </div>
        ${s.description ? `<p class="subject-desc">${esc(s.description)}</p>` : ''}

        <div class="mode-grid">
          ${s.cards.length ? `<a class="mode-tile" href="${base}/karten" ${total ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-icon" style="--tint:var(--blue)">${icons.cards}</span>
            <span class="mode-title">Karteikarten</span>
            <span class="mode-sub">${total ? `${total - done} zu lernen · ${done} gekonnt` : 'Keine Karten'}</span>
            ${scope}
            ${total ? `<span class="meter"><span style="width:${pct}%"></span></span>` : ''}
            ${icons.chevronRight}
          </a>` : ''}

          <a class="mode-tile" href="${base}/quiz" ${qN + cN ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-icon" style="--tint:var(--purple)">${icons.quiz}</span>
            <span class="mode-title">Quiz</span>
            <span class="mode-sub">${quizParts.length ? quizParts.join(' · ') : 'Keine Fragen'}</span>
            ${scope}
            ${stats.last ? `<span class="mode-foot">Zuletzt ${stats.last.correct}/${stats.last.total} richtig · Bestwert ${stats.best} %</span>` : ''}
            ${icons.chevronRight}
          </a>

          ${s.exam.length ? `<a class="mode-tile" href="${base}/klausur" ${exam.length ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="mode-icon" style="--tint:var(--orange)">${icons.exam}</span>
            <span class="mode-title">Klausurfragen</span>
            <span class="mode-sub">${exam.length ? `${exam.length} ${s.exam.every((e) => e.label === 'Frage') ? 'Fragen' : 'Aufgaben'} · ${ex[2]} gewusst` : 'Keine Aufgaben'}</span>
            ${exScope}
            ${exam.length && ex[0] + ex[1] ? `<span class="mode-foot">${[ex[0] && `${ex[0]} nicht gewusst`, ex[1] && `${ex[1]} teilweise`].filter(Boolean).join(' · ')}</span>` : ''}
            ${exam.length ? `<span class="meter"><span style="width:${exPct}%"></span></span>` : ''}
            ${icons.chevronRight}
          </a>` : ''}
        </div>

        ${hasChapters ? `
          <div class="group-header">Kapitel</div>
          <div class="group chapter-list">${chapterRowsHtml(s, sel)}</div>
          <p class="group-footer">Tippe Kapitel an, um nur diese zu lernen.${modesText(s).includes(' und ') ? ` Gilt für ${modesText(s)}.` : ''}</p>` : ''}
      </main>`;
    stopObserver = observeLargeTitle(el);
  }

  el.addEventListener('click', (e) => {
    const row = e.target.closest('[data-chapter]');
    if (!row) return;
    sel = toggleChapter(s, sel, row.dataset.chapter);
    setChapterSelection(s, sel);
    const y = window.scrollY;
    draw();
    window.scrollTo(0, y);
  });

  draw();
  return () => stopObserver();
}
