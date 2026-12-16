import { lessons, units, hanzi, dailyPhrases, getLesson, getStory } from '../data.js';
import {
  isLessonCompleted,
  completedLessonCount,
  currentStreak,
  xpTotal,
  isPitStopDone,
  togglePitStopDone,
} from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml, showToast } from '../ui.js';

// Sebuah pelajaran terbuka jika pelajaran sebelumnya sudah selesai.
function lessonStatus(lesson) {
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const done = isLessonCompleted(lesson.id);
  const previous = index > 0 ? lessons[index - 1] : null;
  const unlocked = index === 0 || Boolean(previous && isLessonCompleted(previous.id));
  return { done, unlocked };
}

function nodeMarkup(lesson, isCurrent) {
  const { done, unlocked } = lessonStatus(lesson);
  const hanziCount = hanzi.filter((item) => item.set === lesson.hanziSet).length;
  const state = done ? 'is-done' : unlocked ? 'is-open' : 'is-locked';
  const dot = done ? icon('check', 22) : unlocked ? icon(lesson.icon, 22) : icon('lock', 20);
  const label = done ? 'Selesai' : unlocked ? 'Mulai' : 'Terkunci';

  const inner = `
    <span class="path-dot">${dot}</span>
    <span class="path-node-body">
      <span class="path-node-kicker">Pelajaran ${lesson.number}${isCurrent ? ' · lanjutkan di sini' : ''}</span>
      <strong>${escapeHtml(lesson.title)}</strong>
      <span class="path-node-meta">${lesson.duration} menit · ${lesson.vocab.length} kosakata · ${hanziCount} karakter</span>
    </span>
    <span class="path-node-state">${label}</span>`;

  return unlocked
    ? `<li class="path-node ${state} ${isCurrent ? 'is-current' : ''}">
        <a class="path-node-link" href="#/materi/${lesson.id}">${inner}</a>
      </li>`
    : `<li class="path-node ${state}">
        <div class="path-node-link" aria-disabled="true">${inner}</div>
      </li>`;
}

function pitStopDoneBlock(unit) {
  const done = isPitStopDone(unit.id);
  return `
    <span class="speak-stop-status ${done ? 'is-done' : ''}">${done ? `${icon('check', 14)} Pit stop selesai` : 'Belum ditandai'}</span>
    <button type="button" class="btn ${done ? 'btn-outline' : 'btn-primary'}" data-action="toggle-pitstop" data-unit="${unit.id}" aria-pressed="${done}">
      ${icon(done ? 'refresh' : 'check', 18)}
      ${done ? 'Batalkan tanda selesai' : 'Tandai pit stop selesai'}
    </button>`;
}

function pitStopMarkup(unit) {
  const pitStop = unit.pitStop;
  const story = getStory(pitStop.storyId);
  const done = isPitStopDone(unit.id);
  const review = pitStop.review
    .map(
      (row) => `
      <li class="pit-stop-word">
        <span class="pit-stop-word-hanzi" lang="ja-JP">${escapeHtml(row[0])}</span>
        <span class="pit-stop-word-pinyin">${escapeHtml(row[1])}</span>
        <span class="pit-stop-word-meaning">${escapeHtml(row[2])}</span>
      </li>`,
    )
    .join('');

  return `
    <div class="pit-stop accent-${unit.accent} ${done ? 'is-done' : ''}" data-pit-stop="${unit.id}">
      <div class="pit-stop-head">
        <span class="pit-stop-badge">${icon('sparkles', 16)} Pit stop · Bab ${unit.number}</span>
        <span class="pit-stop-sub">Cerita, latihan bicara, dan ulangan dalam satu tempat.</span>
      </div>
      <div class="pit-stop-grid">
        ${
          story
            ? `<a class="pit-stop-part pit-stop-story" href="#/cerita/${story.id}">
                <span class="pit-stop-part-icon">${icon('chat', 18)}</span>
                <span class="pit-stop-part-kicker">1 · Cerita</span>
                <strong>${escapeHtml(story.title)}</strong>
                <span class="pit-stop-part-note">${story.lines.length} baris dialog</span>
                <span class="pit-stop-link">Baca cerita ${icon('arrowRight', 15)}</span>
              </a>`
            : ''
        }
        <div class="pit-stop-part pit-stop-speak">
          <span class="pit-stop-part-icon">${icon('mic', 18)}</span>
          <span class="pit-stop-part-kicker">2 · Latihan bicara</span>
          <p class="pit-stop-hanzi" lang="ja-JP">${escapeHtml(pitStop.speaking.hanzi)}</p>
          <p class="pit-stop-pinyin">${escapeHtml(pitStop.speaking.pinyin)}</p>
          <p class="pit-stop-meaning">${escapeHtml(pitStop.speaking.meaning)}</p>
          <p class="pit-stop-tip">${icon('bulb', 15)}<span>${escapeHtml(pitStop.speaking.tip)}</span></p>
          <div class="pit-stop-listen">${speakButton(pitStop.speaking.hanzi, { label: 'Dengarkan contoh' })}</div>
        </div>
        <div class="pit-stop-part pit-stop-review">
          <span class="pit-stop-part-icon">${icon('refresh', 18)}</span>
          <span class="pit-stop-part-kicker">3 · Ulangan</span>
          <ul class="pit-stop-words">${review}</ul>
        </div>
      </div>
      <div class="pit-stop-foot">
        <div class="pit-stop-done" data-pit-stop-done>${pitStopDoneBlock(unit)}</div>
        <a class="text-link" href="#/kuis">Uji dengan kuis kilat ${icon('arrowRight', 16)}</a>
      </div>
    </div>`;
}

export function renderPath() {
  const completed = completedLessonCount();
  const percent = Math.round((completed / lessons.length) * 100);
  const nextLesson = lessons.find((lesson) => {
    const { done, unlocked } = lessonStatus(lesson);
    return unlocked && !done;
  }) ?? null;

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const phrase = dailyPhrases[dayOfYear % dailyPhrases.length];

  const unitSections = units
    .map((unit) => {
      const unitLessons = unit.lessonIds.map(getLesson).filter(Boolean);
      const doneCount = unitLessons.filter((lesson) => isLessonCompleted(lesson.id)).length;
      const nodes = unitLessons
        .map((lesson) => nodeMarkup(lesson, nextLesson?.id === lesson.id))
        .join('');

      return `
        <section class="path-unit accent-${unit.accent} reveal" aria-labelledby="unit-${unit.id}">
          <header class="unit-head">
            <span class="unit-badge">Bab ${unit.number}</span>
            <div class="unit-head-copy">
              <h2 id="unit-${unit.id}">${escapeHtml(unit.title)}</h2>
              <p>${escapeHtml(unit.subtitle)}</p>
            </div>
            <span class="unit-count">${doneCount}/${unitLessons.length}</span>
          </header>
          <ol class="path-list">${nodes}</ol>
          ${unit.pitStop ? pitStopMarkup(unit) : ''}
        </section>`;
    })
    .join('');

  const html = `
    <section class="page-head path-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Jalur belajar</p>
        <h1>Belajar Jepang,<br><span class="text-accent">satu bab demi satu.</span></h1>
        <p class="page-lead">Ikuti urutan dari atas ke bawah. Selesaikan satu pelajaran untuk membuka pelajaran berikutnya.</p>
      </div>
      <div class="path-summary panel">
        <div class="ring" style="--value:${percent * 3.6}deg" role="img" aria-label="${percent}% jalur selesai">
          <div class="ring-inner"><strong>${percent}%</strong><span>selesai</span></div>
        </div>
        <div class="path-summary-copy">
          <p class="eyebrow">Progres jalur</p>
          <p class="overall-progress-value">${completed} <span>/ ${lessons.length} pelajaran</span></p>
          <p class="overall-progress-note">${currentStreak()} hari runtunan · ${xpTotal()} XP</p>
        </div>
      </div>
    </section>

    ${
      nextLesson
        ? `<a class="path-continue accent-${nextLesson.accent}" href="#/materi/${nextLesson.id}">
            <span class="path-continue-icon">${icon('play', 22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">${completed === 0 ? 'Mulai dari sini' : 'Lanjutkan belajar'}</span>
              <strong>${escapeHtml(nextLesson.title)}</strong>
              <span class="path-continue-meta">Pelajaran ${nextLesson.number} · ${nextLesson.duration} menit</span>
            </span>
            ${icon('arrowRight', 20)}
          </a>`
        : `<div class="path-continue is-done">
            <span class="path-continue-icon">${icon('trophy', 22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">Semua bab selesai</span>
              <strong>Jaga ingatan dengan ulangan</strong>
              <span class="path-continue-meta">Kuis kilat dan latihan menulis menunggumu</span>
            </span>
            <a class="btn btn-cream" href="#/ulangi">Ulangi</a>
          </div>`
    }

    <div class="path-units">${unitSections}</div>

    <section class="daily-phrase reveal" aria-labelledby="phrase-heading">
      <div class="phrase-deco" aria-hidden="true">“</div>
      <div class="phrase-copy">
        <p class="eyebrow eyebrow-light" id="phrase-heading">Frasa hari ini</p>
        <div class="phrase-hanzi">${escapeHtml(phrase.hanzi)}</div>
        <div class="phrase-pinyin">${escapeHtml(phrase.pinyin)}</div>
        <div class="phrase-meaning">${escapeHtml(phrase.meaning)}</div>
        <p class="phrase-tip">${icon('bulb', 16)} ${escapeHtml(phrase.tip)}</p>
      </div>
      <div class="phrase-actions">
        ${speakButton(phrase.hanzi, { label: 'Dengarkan', extraClass: 'btn-on-dark-ghost' })}
        <a href="#/materi" class="btn btn-cream">Lihat semua materi ${icon('arrowRight', 16)}</a>
      </div>
    </section>
  `;

  return {
    title: 'Belajar',
    activeNav: 'belajar',
    html,
    mount(root) {
      const onClick = (event) => {
        const button = event.target.closest('[data-action="toggle-pitstop"]');
        if (!button) return;
        const unit = units.find((item) => item.id === button.dataset.unit);
        if (!unit) return;
        const done = togglePitStopDone(unit.id);
        const container = button.closest('[data-pit-stop]');
        const doneSlot = container?.querySelector('[data-pit-stop-done]');
        if (doneSlot) doneSlot.innerHTML = pitStopDoneBlock(unit);
        container?.classList.toggle('is-done', done);
        showToast(
          done ? 'Pit stop selesai! Cerita, ucapan, dan ulangan sudah kamu lalui.' : 'Tanda pit stop dibatalkan.',
          done ? 'success' : 'default',
        );
      };
      root.addEventListener('click', onClick);
      return () => root.removeEventListener('click', onClick);
    },
  };
}
