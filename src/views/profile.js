import { lessons, hanzi, stories } from '../data.js';
import {
  getState,
  completedLessonCount,
  masteredCount,
  currentStreak,
  xpTotal,
} from '../store.js';
import { icon } from '../icons.js';

export function renderProfile() {
  const state = getState();
  const completed = completedLessonCount();
  const mastered = masteredCount();
  const percent = Math.round((completed / lessons.length) * 100);

  const rows = [
    { href: '#/belajar', iconName: 'map', label: 'Jalur belajar', note: `${completed} dari ${lessons.length} pelajaran` },
    { href: '#/materi', iconName: 'book', label: 'Semua materi', note: `${lessons.length} pelajaran` },
    { href: '#/tulis', iconName: 'brush', label: 'Latihan menulis', note: `${mastered} dari ${hanzi.length} karakter` },
    { href: '#/kuis', iconName: 'quiz', label: 'Kuis kilat', note: `Skor terbaik ${state.quizBest}` },
    { href: '#/cerita', iconName: 'chat', label: 'Cerita', note: `${stories.length} dialog pendek` },
  ];

  const html = `
    <section class="profile-head">
      <div class="profile-avatar" aria-hidden="true">汉</div>
      <div class="profile-copy">
        <p class="eyebrow">Profil</p>
        <h1>Pelajar Jepang</h1>
        <p class="page-lead">Progresmu tersimpan di perangkat ini. Tidak ada akun dan tidak ada data yang dikirim ke server.</p>
      </div>
    </section>

    <section class="profile-stats" aria-label="Ringkasan progres">
      <div class="profile-stat"><span class="stat-icon accent-gold">${icon('star', 20)}</span><strong>${xpTotal()}</strong><span>XP</span></div>
      <div class="profile-stat"><span class="stat-icon accent-red">${icon('flame', 20)}</span><strong>${currentStreak()}</strong><span>hari runtunan</span></div>
      <div class="profile-stat"><span class="stat-icon accent-jade">${icon('book', 20)}</span><strong>${completed}</strong><span>pelajaran selesai</span></div>
      <div class="profile-stat"><span class="stat-icon accent-plum">${icon('brush', 20)}</span><strong>${mastered}</strong><span>karakter dikuasai</span></div>
    </section>

    <section class="panel profile-progress">
      <div class="section-head">
        <div>
          <p class="eyebrow">Jalur belajar</p>
          <h2>${percent}% selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Lanjutkan ${icon('arrowRight', 16)}</a>
      </div>
      <div class="progress-track"><span class="progress-fill" style="width:${percent}%"></span></div>
    </section>

    <section class="panel profile-menu" aria-label="Menu profil">
      ${rows
        .map(
          (row) => `
        <a class="profile-row" href="${row.href}">
          <span class="profile-row-icon">${icon(row.iconName, 18)}</span>
          <span class="profile-row-copy"><strong>${row.label}</strong><small>${row.note}</small></span>
          ${icon('arrowRight', 16)}
        </a>`,
        )
        .join('')}
      <button type="button" class="profile-row is-danger" data-action="reset-progress">
        <span class="profile-row-icon">${icon('refresh', 18)}</span>
        <span class="profile-row-copy"><strong>Atur ulang progres</strong><small>Hapus semua tanda selesai, XP, dan runtunan</small></span>
        ${icon('arrowRight', 16)}
      </button>
    </section>
  `;

  return {
    title: 'Profil',
    activeNav: 'profil',
    html,
  };
}
