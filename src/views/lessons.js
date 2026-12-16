import { lessons, hanzi, getLesson } from '../data.js';
import {
  completedLessonCount,
  isLessonCompleted,
  toggleLesson,
  isSpeakingDone,
  toggleSpeakingDone,
} from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml, showToast } from '../ui.js';

const heroArt = {
  hiragana: { char: 'あ', pinyin: 'a' },
  katakana: { char: 'ア', pinyin: 'a' },
  sapaan: { char: '人', pinyin: 'hito' },
  keluarga: { char: '大', pinyin: 'dai' },
  angka: { char: '一', pinyin: 'ichi' },
  makanan: { char: '水', pinyin: 'mizu' },
  waktu: { char: '山', pinyin: 'yama' },
  tanggal: { char: '日', pinyin: 'nichi' },
};

const toneCurves = {
  1: 'M9 16 H91',
  2: 'M9 27 C34 24 62 16 91 6',
  3: 'M9 10 C28 29 48 29 61 22 C72 16 82 11 91 11',
  4: 'M9 6 C34 10 64 21 91 28',
};

const toneNames = {
  1: 'Datar',
  2: 'Naik',
  3: 'Turun lalu naik',
  4: 'Turun tajam',
};

function completionPanel(lesson, nextLesson) {
  const done = isLessonCompleted(lesson.id);
  return `
    <div class="complete-status">
      <span class="complete-dot ${done ? 'is-done' : ''}">${done ? icon('check', 14) : ''}</span>
      <div>
        <strong>${done ? 'Pelajaran selesai!' : 'Sudah selesai membaca?'}</strong>
        <p>${done ? 'Hebat! Pelajaran ini memberi +20 XP.' : 'Tandai pelajaran ini setelah kamu memahami kosakata dan polanya.'}</p>
      </div>
    </div>
    <button type="button" class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-block" data-action="toggle-complete">
      ${icon(done ? 'refresh' : 'check', 18)}
      ${done ? 'Batalkan tanda selesai' : 'Tandai selesai · +20 XP'}
    </button>
    ${
      done && nextLesson
        ? `<a class="btn btn-soft btn-block" href="#/materi/${nextLesson.id}">Lanjut ke ${escapeHtml(nextLesson.title)} ${icon('arrowRight', 16)}</a>`
        : ''
    }
    ${
      done && !nextLesson
        ? `<a class="btn btn-soft btn-block" href="#/kuis">Uji dengan kuis kilat ${icon('arrowRight', 16)}</a>`
        : ''
    }`;
}

export function renderLessons() {
  const completed = completedLessonCount();
  const percent = Math.round((completed / lessons.length) * 100);

  const cards = lessons
    .map((lesson) => {
      const done = isLessonCompleted(lesson.id);
      const hanziCount = hanzi.filter((item) => item.set === lesson.hanziSet).length;
      return `
        <article class="lesson-card accent-${lesson.accent} reveal">
          <div class="lesson-card-head">
            <span class="icon-badge accent-${lesson.accent}">${icon(lesson.icon, 25)}</span>
            <span class="lesson-number">Pelajaran ${lesson.number}</span>
          </div>
          <p class="lesson-kicker">${escapeHtml(lesson.subtitle)}</p>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p class="lesson-desc">${escapeHtml(lesson.description)}</p>
          <div class="lesson-meta">
            <span>${icon('clock', 15)} ${lesson.duration} menit</span>
            <span>${lesson.vocab.length} kosakata</span>
            <span>${hanziCount} karakter</span>
          </div>
          <div class="lesson-card-foot">
            <span class="status-chip ${done ? 'is-done' : ''}">${done ? `${icon('check', 14)} Selesai` : 'Belum dimulai'}</span>
            <a class="btn btn-soft" href="#/materi/${lesson.id}">Buka pelajaran ${icon('arrowRight', 16)}</a>
          </div>
        </article>`;
    })
    .join('');

  return {
    title: 'Materi Belajar',
    activeNav: 'belajar',
    html: `
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Materi belajar</p>
          <h1>Delapan langkah kecil,<br><span class="text-accent">jadi terbiasa.</span></h1>
          <p class="page-lead">Ikuti urutan pelajaran dari atas ke bawah. Setiap bab berisi kosakata inti, contoh kalimat, pola bahasa, latihan menulis Kana & Kanji, dan ditutup dengan Pit stop: cerita, latihan bicara, dan ulangan.</p>
        </div>
        <div class="overall-progress panel">
          <div class="ring" style="--value:${percent * 3.6}deg" role="img" aria-label="${percent}% materi selesai">
            <div class="ring-inner"><strong>${percent}%</strong><span>selesai</span></div>
          </div>
          <div>
            <p class="eyebrow">Progres materi</p>
            <p class="overall-progress-value">${completed} <span>/ ${lessons.length} pelajaran</span></p>
            <p class="overall-progress-note">${completed === 0 ? 'Mulai dari pelajaran 01, lalu lanjut bertahap.' : completed === lessons.length ? 'Semua pelajaran sudah selesai. Keren!' : 'Terus lanjut, satu pelajaran sehari sudah cukup.'}</p>
          </div>
        </div>
      </section>

      <section class="lesson-grid" aria-label="Daftar pelajaran">
        ${cards}
      </section>

      <section class="quiz-teaser reveal">
        <div class="quiz-teaser-icon">${icon('quiz', 30)}</div>
        <div>
          <p class="eyebrow eyebrow-light">Sudah belajar beberapa bab?</p>
          <h2>Uji ingatanmu dengan kuis kilat.</h2>
          <p>Sepuluh soal acak tentang arti, romaji, dan karakter. Tanpa batas waktu.</p>
        </div>
        <a href="#/kuis" class="btn btn-cream">Coba kuis ${icon('arrowRight', 16)}</a>
      </section>
    `,
  };
}

function speakingDoneBlock(lesson) {
  const done = isSpeakingDone(lesson.id);
  return `
    <span class="speak-stop-status ${done ? 'is-done' : ''}">${done ? `${icon('check', 14)} Sudah diucapkan` : 'Belum ditandai'}</span>
    <button type="button" class="btn ${done ? 'btn-outline' : 'btn-primary'} btn-block" data-action="toggle-speaking" aria-pressed="${done}">
      ${icon(done ? 'refresh' : 'check', 18)}
      ${done ? 'Batalkan tanda selesai' : 'Tandai sudah diucapkan'}
    </button>`;
}

function speakingPanel(lesson) {
  const phrase = lesson.speaking;
  const done = isSpeakingDone(lesson.id);
  return `
    <section class="speak-stop accent-${lesson.accent} ${done ? 'is-done' : ''}" data-speaking-stop aria-labelledby="speak-heading">
      <div class="speak-stop-head">
        <span class="speak-stop-badge">${icon('mic', 16)} Latihan bicara</span>
        <span class="speak-stop-count">1 frasa</span>
      </div>
      <div class="speak-stop-body">
        <div class="speak-stop-phrase">
          <p class="eyebrow" id="speak-heading">Ucapkan frasa ini</p>
          <p class="speak-stop-hanzi" lang="ja-JP">${escapeHtml(phrase.hanzi)}</p>
          <p class="speak-stop-pinyin">${escapeHtml(phrase.pinyin)}</p>
          <p class="speak-stop-meaning">${escapeHtml(phrase.meaning)}</p>
          <p class="speak-stop-tip">${icon('bulb', 16)}<span>${escapeHtml(phrase.tip)}</span></p>
        </div>
        <div class="speak-stop-side">
          <div class="speak-stop-listen">
            ${speakButton(phrase.hanzi, { label: 'Dengarkan contoh' })}
          </div>
          <div class="speak-stop-done" data-speaking-done>${speakingDoneBlock(lesson)}</div>
          <p class="speak-stop-note">${icon('shield', 15)}<span>Pemeriksa suara otomatis belum tentu tersedia di browser. Tandai selesai setelah kamu mengucapkannya.</span></p>
        </div>
      </div>
    </section>`;
}

function soundBoardSection(lesson) {
  const board = lesson.soundBoard;
  const groups = board.groups
    .map(
      (group) => `
      <div class="sound-group">
        <h3>${escapeHtml(group.title)}</h3>
        <div class="sound-chips">
          ${group.items.map((item) => `<span class="sound-chip" lang="ja-Latn">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`,
    )
    .join('');

  const tricky = board.tricky
    .map(
      (row) => `
      <div class="sound-tricky-row">
        <strong lang="ja-Latn">${escapeHtml(row[0])}</strong>
        <p>${escapeHtml(row[1])}</p>
      </div>`,
    )
    .join('');

  return `
    <section class="content-block sound-board" aria-labelledby="sound-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta bunyi</p>
          <h2 id="sound-heading">Awalan dan akhiran</h2>
        </div>
        <p class="block-note">${icon('volume', 15)} Baca tiap bunyi dengan nada 1 yang datar.</p>
      </div>
      <p class="sound-intro">${escapeHtml(board.intro)}</p>
      <div class="sound-groups">${groups}</div>
      <div class="sound-tricky">
        <p class="eyebrow">Bunyi yang mirip</p>
        ${tricky}
      </div>
    </section>`;
}

function toneSection(lesson) {
  return `
    <section class="tone-section" aria-labelledby="tone-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta nada</p>
          <h2 id="tone-heading">Empat nada, empat rasa</h2>
        </div>
        <p class="block-note">Tekan tombol suara, lalu tirukan. Perhatikan arah nadanya.</p>
      </div>
      <div class="tone-grid">
        ${lesson.tones
          .map(
            (tone) => `
          <article class="tone-card tone-${tone.tone}">
            <div class="tone-top">
              <span class="tone-pill">Nada ${tone.tone}</span>
              ${speakButton(tone.word)}
            </div>
            <div class="tone-mark">${escapeHtml(tone.mark)}</div>
            <svg class="tone-curve" viewBox="0 0 100 34" aria-hidden="true">
              <path d="${toneCurves[tone.tone]}" />
            </svg>
            <h3>${toneNames[tone.tone]}</h3>
            <p>${escapeHtml(tone.desc)}</p>
            <div class="tone-word">
              <span class="tone-word-char">${tone.word}</span>
              <span><strong>${escapeHtml(tone.mark)}</strong> · ${escapeHtml(tone.meaning)}</span>
            </div>
          </article>`,
          )
          .join('')}
      </div>
    </section>`;
}

export function renderLessonDetail(id) {
  const lesson = getLesson(id);
  if (!lesson) {
    return {
      title: 'Pelajaran tidak ditemukan',
      activeNav: 'belajar',
      html: `
        <section class="empty-state panel">
          <span class="empty-icon">${icon('book', 34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Pelajaran ini tidak tersedia.</h1>
          <p>Mungkin alamatnya salah. Kembali ke daftar materi untuk memilih pelajaran.</p>
          <a class="btn btn-primary" href="#/materi">${icon('arrowLeft', 18)} Kembali ke materi</a>
        </section>`,
    };
  }

  const lessonIndex = lessons.indexOf(lesson);
  const nextLesson = lessons[lessonIndex + 1] ?? null;
  const setHanzi = hanzi.filter((item) => item.set === lesson.hanziSet);
  const art = heroArt[lesson.id];
  const vocab = lesson.vocab
    .map(
      (word) => `
      <article class="vocab-card">
        <div class="vocab-top">
          <div>
            <div class="vocab-hanzi" lang="ja-JP">${escapeHtml(word.hanzi)}</div>
            <div class="vocab-pinyin">${escapeHtml(word.pinyin)}</div>
            <div class="vocab-meaning">${escapeHtml(word.meaning)}</div>
          </div>
          ${speakButton(word.hanzi)}
        </div>
        <div class="vocab-example">
          <p class="example-hanzi" lang="ja-JP">${escapeHtml(word.example)}</p>
          <p class="example-pinyin">${escapeHtml(word.examplePinyin)}</p>
          <p class="example-meaning">${escapeHtml(word.exampleMeaning)}</p>
        </div>
      </article>`,
    )
    .join('');

  const grammarExamples = lesson.grammar.examples
    .map(
      (example) => `
      <div class="grammar-example">
        <div>
          <p class="grammar-example-hanzi" lang="ja-JP">${escapeHtml(example.hanzi)}</p>
          <p class="grammar-example-pinyin">${escapeHtml(example.pinyin)}</p>
          <p class="grammar-example-meaning">${escapeHtml(example.meaning)}</p>
        </div>
        ${speakButton(example.hanzi)}
      </div>`,
    )
    .join('');

  const html = `
    <div class="lesson-page">
      <a class="back-link" href="#/materi">${icon('arrowLeft', 18)} Semua materi</a>

      <section class="lesson-hero accent-${lesson.accent}">
        <div class="lesson-hero-copy">
          <p class="eyebrow">${icon(lesson.icon, 16)} Pelajaran ${lesson.number} · ${escapeHtml(lesson.subtitle)}</p>
          <h1>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-hero-lead">${escapeHtml(lesson.description)}</p>
          <div class="lesson-meta lesson-meta-strong">
            <span>${icon('clock', 15)} ${lesson.duration} menit</span>
            <span>${lesson.vocab.length} kosakata</span>
            <span>${setHanzi.length} karakter</span>
          </div>
          <ul class="goal-list">
            ${lesson.goals.map((goal) => `<li><span>${icon('check', 13)}</span>${escapeHtml(goal)}</li>`).join('')}
          </ul>
        </div>
        <div class="lesson-hero-art" aria-hidden="true">
          <div class="hero-char-card">
            <span class="hero-char-grid"></span>
            <span class="hero-char" lang="ja-JP">${art.char}</span>
            <span class="hero-char-pinyin">${art.pinyin}</span>
          </div>
          <span class="lesson-hero-stamp">Pelajaran ${lesson.number}</span>
        </div>
      </section>

      <div class="lesson-layout">
        <div class="lesson-main">
          ${lesson.soundBoard ? soundBoardSection(lesson) : ''}
          ${lesson.tones ? toneSection(lesson) : ''}

          <section class="content-block" aria-labelledby="vocab-heading">
            <div class="block-head">
              <div>
                <p class="eyebrow">Kosakata inti</p>
                <h2 id="vocab-heading">Kata-kata penting</h2>
              </div>
              <p class="block-note">${icon('volume', 15)} Tekan ikon suara untuk mendengar pelafalan.</p>
            </div>
            <div class="vocab-grid">${vocab}</div>
          </section>

          ${speakingPanel(lesson)}

          <section class="grammar-card" aria-labelledby="grammar-heading">
            <div class="grammar-head">
              <span class="icon-badge accent-${lesson.accent}">${icon('bulb', 24)}</span>
              <div>
                <p class="eyebrow">Pola kalimat</p>
                <h2 id="grammar-heading">${escapeHtml(lesson.grammar.title)}</h2>
              </div>
            </div>
            <div class="pattern-box">
              <span>Rumus</span>
              <p lang="ja-JP">${escapeHtml(lesson.grammar.pattern)}</p>
            </div>
            <p class="grammar-explain">${escapeHtml(lesson.grammar.explanation)}</p>
            <div class="grammar-examples">${grammarExamples}</div>
          </section>
        </div>

        <aside class="lesson-aside" aria-label="Aksi pelajaran">
          <div class="aside-card">
            <p class="eyebrow">Progres pelajaran</p>
            <div data-complete-panel>${completionPanel(lesson, nextLesson)}</div>
            <div class="aside-links">
              <a class="aside-link" href="#/tulis/${lesson.hanziSet}">
                <span class="aside-link-icon accent-${lesson.accent}">${icon('brush', 18)}</span>
                <span><strong>Latih karakter bab ini</strong><small>${setHanzi.length} karakter untuk ditebalkan</small></span>
                ${icon('arrowRight', 16)}
              </a>
              <a class="aside-link" href="#/kuis">
                <span class="aside-link-icon accent-gold">${icon('quiz', 18)}</span>
                <span><strong>Kuis kilat</strong><small>Uji semua kosakata</small></span>
                ${icon('arrowRight', 16)}
              </a>
            </div>
          </div>
          <p class="aside-note">${icon('shield', 16)} <span>Progres tersimpan otomatis di perangkat ini.</span></p>
        </aside>
      </div>
    </div>`;

  return {
    title: lesson.title,
    activeNav: 'belajar',
    html,
    mount(root) {
      const panel = root.querySelector('[data-complete-panel]');
      const speakStop = root.querySelector('[data-speaking-stop]');
      const speakDone = root.querySelector('[data-speaking-done]');

      const onPanelClick = (event) => {
        const button = event.target.closest('[data-action="toggle-complete"]');
        if (!button) return;
        const done = toggleLesson(lesson.id);
        panel.innerHTML = completionPanel(lesson, nextLesson);
        showToast(
          done ? 'Pelajaran selesai! +20 XP' : 'Tanda selesai dibatalkan.',
          done ? 'success' : 'default',
        );
      };

      const onSpeakClick = (event) => {
        const button = event.target.closest('[data-action="toggle-speaking"]');
        if (!button) return;
        const done = toggleSpeakingDone(lesson.id);
        speakDone.innerHTML = speakingDoneBlock(lesson);
        speakStop.classList.toggle('is-done', done);
        showToast(
          done ? 'Latihan bicara ditandai selesai.' : 'Tanda latihan bicara dibatalkan.',
          done ? 'success' : 'default',
        );
      };

      panel?.addEventListener('click', onPanelClick);
      speakStop?.addEventListener('click', onSpeakClick);
      return () => {
        panel?.removeEventListener('click', onPanelClick);
        speakStop?.removeEventListener('click', onSpeakClick);
      };
    },
  };
}

export function renderNotFound() {
  return {
    title: 'Halaman tidak ditemukan',
    activeNav: 'belajar',
    html: `
      <section class="empty-state panel">
        <span class="empty-icon">${icon('target', 34)}</span>
        <p class="eyebrow">Halaman tidak ditemukan</p>
        <h1>Sepertinya kamu tersesat.</h1>
        <p>Halaman yang kamu cari tidak ada. Kembali ke beranda dan lanjutkan belajar.</p>
        <a class="btn btn-primary" href="#/beranda">${icon('home', 18)} Kembali ke beranda</a>
      </section>`,
  };
}
