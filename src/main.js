import './styles.css';
import { icon } from './icons.js';
import {
  getState,
  subscribe,
  currentStreak,
  xpTotal,
  resetProgress,
} from './store.js';
import {
  speak,
  showToast,
  openConfirmDialog,
} from './ui.js';
import { renderPath } from './views/path.js';
import { renderLessons, renderLessonDetail, renderNotFound } from './views/lessons.js';
import { renderWriting } from './views/writing.js';
import { renderQuiz } from './views/quiz.js';
import { renderReview } from './views/review.js';
import { renderStories, renderStory } from './views/stories.js';
import { renderProfile } from './views/profile.js';

const app = document.getElementById('app');

// Empat menu utama, mengikuti pola aplikasi belajar bahasa di ponsel:
// jalur belajar, ulangi, cerita, dan profil.
const NAV_ITEMS = [
  { id: 'belajar', label: 'Belajar', href: '#/belajar', icon: 'map' },
  { id: 'ulangi', label: 'Ulangi', href: '#/ulangi', icon: 'refresh' },
  { id: 'cerita', label: 'Cerita', href: '#/cerita', icon: 'chat' },
  { id: 'profil', label: 'Profil', href: '#/profil', icon: 'user' },
];

let activeNav = 'belajar';
let activeCleanup = null;
let pendingToast = null;

function headerHtml() {
  const streak = currentStreak();
  const xp = xpTotal();

  return `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/belajar" aria-label="Jepang Dasar, kembali ke jalur belajar">
          <span class="brand-seal" aria-hidden="true">あ</span>
          <span class="brand-text">
            <span class="brand-name">Jepang Dasar</span>
            <span class="brand-sub">Jepang untuk pemula</span>
          </span>
        </a>
        <div class="header-tools">
          <span class="xp-pill" title="Total pengalaman belajar">${icon('star', 15)}<span>${xp} XP</span></span>
          <span class="streak-pill" title="Runtunan hari belajar">${icon('flame', 16)}<span>${streak} hari</span></span>
        </div>
      </div>
    </header>`;
}

function tabBarHtml() {
  const tabs = NAV_ITEMS.map((item) => {
    const isActive = item.id === activeNav;
    return `<a class="tab-item ${isActive ? 'is-active' : ''}" href="${item.href}" ${isActive ? 'aria-current="page"' : ''}>
      <span class="tab-icon">${icon(item.icon, 22)}</span>
      <span class="tab-label">${item.label}</span>
    </a>`;
  }).join('');

  return `<nav class="tab-bar" aria-label="Menu utama">${tabs}</nav>`;
}

function footerHtml() {
  return `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand-block">
          <a class="footer-brand" href="#/belajar"><span class="brand-seal brand-seal-sm" aria-hidden="true">あ</span><span>Jepang Dasar</span></a>
          <p>Belajar Jepang sedikit demi sedikit. Progres tersimpan di perangkat ini.</p>
        </div>
        <div class="footer-links">
          <a href="#/belajar">Belajar</a>
          <a href="#/ulangi">Ulangi</a>
          <a href="#/cerita">Cerita</a>
          <a href="#/profil">Profil</a>
          <button type="button" class="link-btn" data-action="reset-progress">Atur ulang progres</button>
        </div>
      </div>
    </footer>`;
}

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const segments = raw
    .split('?')[0]
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });

  if (segments.length === 0 || segments[0] === 'beranda' || segments[0] === 'belajar') {
    return { name: 'path' };
  }
  if (segments[0] === 'materi') {
    return segments[1] ? { name: 'lesson', id: segments[1] } : { name: 'lessons' };
  }
  if (segments[0] === 'tulis') {
    return { name: 'writing', setId: segments[1] ?? 'semua' };
  }
  if (segments[0] === 'ulangi') return { name: 'review' };
  if (segments[0] === 'kuis') return { name: 'quiz' };
  if (segments[0] === 'cerita') {
    return segments[1] ? { name: 'story', id: segments[1] } : { name: 'stories' };
  }
  if (segments[0] === 'profil') return { name: 'profile' };
  return { name: 'notFound' };
}

function viewForRoute(route) {
  switch (route.name) {
    case 'path':
      return renderPath();
    case 'lessons':
      return renderLessons();
    case 'lesson':
      return renderLessonDetail(route.id);
    case 'writing':
      return renderWriting(route.setId);
    case 'review':
      return renderReview();
    case 'quiz':
      return renderQuiz();
    case 'stories':
      return renderStories();
    case 'story':
      return renderStory(route.id);
    case 'profile':
      return renderProfile();
    default:
      return renderNotFound();
  }
}

function renderRoute() {
  if (activeCleanup) {
    try {
      activeCleanup();
    } catch {
      // Abaikan pembersihan yang gagal agar halaman baru tetap tampil.
    }
    activeCleanup = null;
  }

  const view = viewForRoute(parseRoute());
  activeNav = view.activeNav;
  document.title = `${view.title} · Jepang Dasar`;

  app.innerHTML = `
    <div id="site-header-slot">${headerHtml()}</div>
    <main id="konten" class="page" tabindex="-1">${view.html}</main>
    ${footerHtml()}
    ${tabBarHtml()}
    <div id="dialog-root"></div>
    <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>`;

  window.scrollTo(0, 0);

  const cleanup = typeof view.mount === 'function' ? view.mount(app) : null;
  activeCleanup = typeof cleanup === 'function' ? cleanup : null;

  app.querySelector('#konten')?.focus({ preventScroll: true });

  if (pendingToast) {
    showToast(pendingToast.message, pendingToast.tone);
    pendingToast = null;
  }
}

function updateHeader() {
  const slot = document.getElementById('site-header-slot');
  if (slot) slot.innerHTML = headerHtml();
}

async function handleResetProgress() {
  const state = getState();
  const hasProgress =
    state.completedLessons.length > 0 ||
    state.masteredHanzi.length > 0 ||
    state.quizAttempts > 0;

  const confirmed = await openConfirmDialog({
    title: 'Atur ulang progres?',
    message: hasProgress
      ? 'Semua tanda selesai, tanda latihan bicara, tanda Pit stop, hanzi yang dikuasai, skor kuis, XP, dan runtunan hari akan dihapus dari perangkat ini.'
      : 'Belum ada progres yang tersimpan. Dialog ini bisa ditutup dengan aman.',
    confirmText: 'Ya, atur ulang',
    cancelText: 'Batal',
    danger: true,
  });
  if (!confirmed) return;

  resetProgress();
  pendingToast = { message: 'Progres sudah diatur ulang. Mulai lagi dari awal, yuk!', tone: 'success' };

  const route = parseRoute();
  if (route.name === 'profile' || route.name === 'path') renderRoute();
  else window.location.hash = '#/belajar';
}

/* ---------- Event global ---------- */

document.addEventListener('click', (event) => {
  const skipLink = event.target.closest('[data-skip]');
  if (skipLink) {
    event.preventDefault();
    app.querySelector('#konten')?.focus();
    return;
  }

  const speakButton = event.target.closest('[data-speak]');
  if (speakButton) {
    event.preventDefault();
    const ok = speak(speakButton.dataset.speak);
    if (!ok) {
      showToast('Browser ini belum mendukung suara Jepang. Coba Chrome atau Edge.', 'error');
      return;
    }
    speakButton.classList.add('is-speaking');
    window.setTimeout(() => speakButton.classList.remove('is-speaking'), 1200);
    return;
  }

  const resetButton = event.target.closest('[data-action="reset-progress"]');
  if (resetButton) {
    event.preventDefault();
    handleResetProgress();
  }
});

subscribe(updateHeader);
window.addEventListener('hashchange', renderRoute);

if (!window.location.hash) {
  window.history.replaceState(null, '', '#/belajar');
}
renderRoute();
