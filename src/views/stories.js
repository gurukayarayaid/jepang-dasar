import { stories, getStory } from '../data.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

export function renderStories() {
  const cards = stories
    .map(
      (story) => `
      <a class="story-card accent-${story.accent} reveal" href="#/cerita/${story.id}">
        <span class="story-char" lang="ja-JP" aria-hidden="true">${story.char}</span>
        <div class="story-card-copy">
          <span class="story-level">${escapeHtml(story.level)}</span>
          <h2>${escapeHtml(story.title)}</h2>
          <p>${escapeHtml(story.subtitle)}</p>
          <span class="story-card-meta">${story.lines.length} baris dialog</span>
        </div>
        <span class="story-card-arrow">${icon('arrowRight', 18)}</span>
      </a>`,
    )
    .join('');

  return {
    title: 'Cerita',
    activeNav: 'cerita',
    html: `
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Cerita</p>
          <h1>Baca dialog<br><span class="text-accent">dengan kata yang kamu tahu.</span></h1>
          <p class="page-lead">Setiap cerita hanya memakai kosakata dari bab yang sudah kamu pelajari. Tekan ikon suara untuk mendengar tiap baris.</p>
        </div>
      </section>
      <section class="story-grid" aria-label="Daftar cerita">${cards}</section>
    `,
  };
}

export function renderStory(id) {
  const story = getStory(id);
  if (!story) {
    return {
      title: 'Cerita tidak ditemukan',
      activeNav: 'cerita',
      html: `
        <section class="empty-state panel">
          <span class="empty-icon">${icon('chat', 34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Cerita ini tidak tersedia.</h1>
          <p>Kembali ke daftar cerita untuk memilih dialog lain.</p>
          <a class="btn btn-primary" href="#/cerita">${icon('arrowLeft', 18)} Kembali ke cerita</a>
        </section>`,
    };
  }

  const lines = story.lines
    .map(
      (line, index) => `
      <li class="story-line ${index % 2 === 0 ? 'is-left' : 'is-right'}">
        <span class="story-speaker">${escapeHtml(line.speaker)}</span>
        <div class="story-bubble">
          <p class="story-hanzi" lang="ja-JP">${escapeHtml(line.hanzi)}</p>
          <p class="story-pinyin">${escapeHtml(line.pinyin)}</p>
          <p class="story-meaning">${escapeHtml(line.meaning)}</p>
        </div>
        ${speakButton(line.hanzi)}
      </li>`,
    )
    .join('');

  return {
    title: story.title,
    activeNav: 'cerita',
    html: `
      <div class="story-page">
        <a class="back-link" href="#/cerita">${icon('arrowLeft', 18)} Semua cerita</a>
        <section class="story-hero accent-${story.accent}">
          <div>
            <p class="eyebrow">${escapeHtml(story.level)} · Dialog</p>
            <h1>${escapeHtml(story.title)}</h1>
            <p class="story-hero-lead">${escapeHtml(story.subtitle)}</p>
          </div>
          <span class="story-hero-char" lang="ja-JP" aria-hidden="true">${story.char}</span>
        </section>
        <ol class="story-lines">${lines}</ol>
        <div class="story-foot">
          <a class="btn btn-outline" href="#/cerita">${icon('arrowLeft', 16)} Cerita lain</a>
          <a class="btn btn-primary" href="#/ulangi">${icon('quiz', 16)} Uji dengan kuis</a>
        </div>
      </div>
    `,
  };
}
