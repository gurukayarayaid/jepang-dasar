import { lessons, hanzi } from '../data.js';
import {
  getState,
  isLessonCompleted,
  completedLessonCount,
  masteredCount,
  currentStreak,
  xpTotal,
} from '../store.js';
import { icon } from '../icons.js';
import { escapeHtml } from '../ui.js';

function taskCard({ href, iconName, accent, title, desc, meta, cta }) {
  return `
    <a class="review-card accent-${accent}" href="${href}">
      <span class="icon-badge accent-${accent}">${icon(iconName, 24)}</span>
      <div class="review-card-copy">
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(desc)}</p>
        <span class="review-card-meta">${meta}</span>
      </div>
      <span class="review-card-cta">${escapeHtml(cta)} ${icon('arrowRight', 16)}</span>
    </a>`;
}

export function renderReview() {
  const state = getState();
  const completed = completedLessonCount();
  const mastered = masteredCount();

  const doneLessons = lessons.filter((lesson) => isLessonCompleted(lesson.id));
  const repeatList = doneLessons.length
    ? `<ul class="repeat-list">
        ${doneLessons
          .map(
            (lesson) => `
          <li>
            <a class="repeat-item" href="#/materi/${lesson.id}">
              <span class="repeat-number">${lesson.number}</span>
              <span class="repeat-copy">
                <strong>${escapeHtml(lesson.title)}</strong>
                <small>${lesson.vocab.length} kosakata · ${lesson.duration} menit</small>
              </span>
              ${icon('refresh', 16)}
            </a>
          </li>`,
          )
          .join('')}
      </ul>`
    : `<p class="review-empty">${icon('bulb', 16)} Selesaikan satu pelajaran dulu, lalu pelajaran itu muncul di sini untuk diulang.</p>`;

  const html = `
    <section class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Ulangi</p>
        <h1>Ulangi yang sudah<br><span class="text-accent">kamu pelajari.</span></h1>
        <p class="page-lead">Ingatan menguat saat diulang. Pilih latihan singkat di bawah ini, tidak perlu waktu lama.</p>
      </div>
      <div class="review-stats panel">
        <div class="review-stat"><span>Runtunan</span><strong>${currentStreak()} hari</strong></div>
        <div class="review-stat"><span>Total XP</span><strong>${xpTotal()} XP</strong></div>
        <div class="review-stat"><span>Pelajaran selesai</span><strong>${completed} / ${lessons.length}</strong></div>
      </div>
    </section>

    <section class="review-grid" aria-label="Pilihan latihan ulangan">
      ${taskCard({
        href: '#/kuis',
        iconName: 'quiz',
        accent: 'gold',
        title: 'Kuis kilat',
        desc: 'Sepuluh soal acak tentang arti, romaji, dan bentuk karakter.',
        meta: `Skor terbaik ${state.quizBest} · ${state.quizAttempts} kali dicoba`,
        cta: 'Mulai kuis',
      })}
      ${taskCard({
        href: '#/tulis',
        iconName: 'brush',
        accent: 'jade',
        title: 'Latihan menulis',
        desc: 'Tebalkan goresan karakter di layar sentuh, lalu uji dari ingatan.',
        meta: `${mastered} dari ${hanzi.length} karakter dikuasai`,
        cta: 'Buka latihan',
      })}
      ${taskCard({
        href: '#/cerita',
        iconName: 'chat',
        accent: 'red',
        title: 'Baca cerita',
        desc: 'Dialog pendek yang memakai kosakata dari pelajaranmu.',
        meta: '4 cerita pendek',
        cta: 'Baca cerita',
      })}
    </section>

    <section class="panel review-repeat reveal" aria-labelledby="repeat-heading">
      <div class="section-head">
        <div>
          <p class="eyebrow">Ulang pelajaran</p>
          <h2 id="repeat-heading">Buka lagi bab yang sudah selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Jalur belajar ${icon('arrowRight', 16)}</a>
      </div>
      ${repeatList}
    </section>
  `;

  return {
    title: 'Ulangi',
    activeNav: 'ulangi',
    html,
  };
}
