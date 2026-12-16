import { allVocab } from '../data.js';
import { getState, recordQuiz } from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

const TOTAL_QUESTIONS = 10;
const XP_PER_CORRECT = 2;
const KEYS = ['A', 'B', 'C', 'D'];

const TYPE_META = {
  meaning: { eyebrow: 'Arti kata', prompt: 'Apa arti kata ini?' },
  pinyin: { eyebrow: 'Pelafalan', prompt: 'Bagaimana cara membaca kata ini?' },
  hanzi: { eyebrow: 'Bentuk karakter', prompt: 'Karakter mana yang sesuai dengan arti ini?' },
};

function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function uniqueValues(pool, field) {
  const seen = new Set();
  const values = [];
  for (const item of pool) {
    const key = String(item[field]).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    values.push(item[field]);
  }
  return values;
}

function buildQuestions() {
  // Satu hanzi hanya muncul sekali, walaupun dipakai di beberapa pelajaran.
  const seen = new Set();
  const pool = [];
  for (const word of shuffle(allVocab)) {
    if (seen.has(word.hanzi)) continue;
    seen.add(word.hanzi);
    pool.push(word);
  }

  const chosen = pool.slice(0, TOTAL_QUESTIONS);
  const types = shuffle(chosen.map((_, index) => ['meaning', 'pinyin', 'hanzi'][index % 3]));

  return chosen.map((word, index) => {
    const type = types[index];
    const field = type;
    const correctValue = word[field];
    const distractors = shuffle(
      uniqueValues(pool, field).filter(
        (value) => String(value).toLowerCase() !== String(correctValue).toLowerCase(),
      ),
    ).slice(0, 3);

    const options = shuffle([correctValue, ...distractors]).map((value) => ({
      text: value,
      correct: value === correctValue,
    }));

    return {
      word,
      type,
      ...TYPE_META[type],
      options,
    };
  });
}

export function renderQuiz() {
  const html = `
    <section class="page-head quiz-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Kuis kilat</p>
        <h1>Uji ingatan,<br><span class="text-accent">tanpa tekanan.</span></h1>
        <p class="page-lead">Sepuluh soal acak tentang arti, romaji, dan bentuk karakter. Tidak ada batas waktu, jadi nikmati prosesnya.</p>
      </div>
      <div class="quiz-stats panel">
        <div class="quiz-stat">
          <span class="stat-icon accent-gold">${icon('trophy', 20)}</span>
          <div><span class="stat-label">Skor terbaik</span><strong data-quiz-best>${getState().quizBest} / ${TOTAL_QUESTIONS}</strong></div>
        </div>
        <div class="quiz-stat">
          <span class="stat-icon accent-jade">${icon('refresh', 20)}</span>
          <div><span class="stat-label">Sudah dicoba</span><strong><span data-quiz-attempts>${getState().quizAttempts}</span> kali</strong></div>
        </div>
      </div>
    </section>
    <div data-quiz></div>`;

  return {
    title: 'Kuis Kilat',
    activeNav: 'ulangi',
    html,
    mount(root) {
      const container = root.querySelector('[data-quiz]');
      let questions = [];
      let index = 0;
      let score = 0;
      let answered = false;
      let selectedIndex = null;

      const updateHeaderStats = () => {
        const state = getState();
        const bestEl = root.querySelector('[data-quiz-best]');
        const attemptsEl = root.querySelector('[data-quiz-attempts]');
        if (bestEl) bestEl.textContent = `${state.quizBest} / ${TOTAL_QUESTIONS}`;
        if (attemptsEl) attemptsEl.textContent = String(state.quizAttempts);
      };

      const showIntro = () => {
        const state = getState();
        container.innerHTML = `
          <div class="quiz-intro panel reveal">
            <div class="quiz-intro-art" aria-hidden="true">
              <span class="quiz-art-circle"></span>
              <span class="quiz-art-char" lang="ja-JP">问</span>
              <span class="quiz-art-chip chip-a">nǐ hǎo</span>
              <span class="quiz-art-chip chip-b" lang="ja-JP">谢谢</span>
              <span class="quiz-art-spark">✦</span>
            </div>
            <div class="quiz-intro-copy">
              <p class="eyebrow">Siap? Santai saja</p>
              <h2>Seberapa kuat ingatanmu?</h2>
              <p>Sepuluh soal acak dari seluruh kosakata. Kamu akan menebak arti, membaca romaji, dan mengenali bentuk karakter.</p>
              <ul class="quiz-facts">
                <li>${icon('check', 15)} ${TOTAL_QUESTIONS} soal pilihan ganda</li>
                <li>${icon('star', 15)} +${XP_PER_CORRECT} XP untuk setiap jawaban benar</li>
                <li>${icon('trophy', 15)} Skor terbaik saat ini: <strong>${state.quizBest} / ${TOTAL_QUESTIONS}</strong></li>
              </ul>
              <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai kuis ${icon('arrowRight', 18)}</button>
            </div>
          </div>`;
      };

      const showQuestion = () => {
        const question = questions[index];
        const { word, type } = question;
        const isLast = index === questions.length - 1;
        const isCorrect = answered && selectedIndex === question.options.findIndex((option) => option.correct);
        const optionClass = type === 'hanzi' ? 'is-hanzi' : type === 'pinyin' ? 'is-pinyin' : '';

        const optionsMarkup = question.options
          .map((option, optionIndex) => {
            let stateClass = '';
            let mark = '';
            if (answered) {
              if (option.correct) {
                stateClass = 'is-correct';
                mark = icon('check', 18);
              } else if (optionIndex === selectedIndex) {
                stateClass = 'is-wrong';
                mark = icon('close', 18);
              } else {
                stateClass = 'is-dimmed';
              }
            }
            return `
              <button type="button" class="quiz-option ${optionClass} ${stateClass}" data-quiz-action="answer" data-index="${optionIndex}" ${answered ? 'disabled' : ''}>
                <span class="option-key">${KEYS[optionIndex]}</span>
                <span class="option-text" ${type === 'hanzi' ? 'lang="ja-JP"' : ''}>${escapeHtml(option.text)}</span>
                <span class="option-mark">${mark}</span>
              </button>`;
          })
          .join('');

        const promptVisual =
          type === 'hanzi'
            ? `<div class="quiz-quote">“${escapeHtml(word.meaning)}”</div>`
            : `<div class="quiz-hanzi ${word.hanzi.length > 2 ? 'is-long' : ''}" lang="ja-JP">${escapeHtml(word.hanzi)}</div>`;

        const feedbackMarkup = answered
          ? `
            <div class="feedback-card ${isCorrect ? 'is-correct' : 'is-wrong'}" role="status">
              <span class="feedback-icon">${icon(isCorrect ? 'check' : 'close', 20)}</span>
              <div class="feedback-copy">
                <strong>${isCorrect ? 'Tepat sekali!' : 'Belum tepat.'}</strong>
                <p><span lang="ja-JP">${escapeHtml(word.hanzi)}</span> <em>(${escapeHtml(word.pinyin)})</em> berarti “${escapeHtml(word.meaning)}”.</p>
                <p class="feedback-example"><span lang="ja-JP">${escapeHtml(word.example)}</span> — ${escapeHtml(word.exampleMeaning)}</p>
              </div>
              ${speakButton(word.hanzi)}
              <button type="button" class="btn btn-primary" data-quiz-action="next">
                ${isLast ? 'Lihat hasil' : 'Soal berikutnya'} ${icon('arrowRight', 16)}
              </button>
            </div>`
          : '';

        container.innerHTML = `
          <section class="quiz-card panel" aria-labelledby="quiz-question">
            <div class="quiz-top">
              <span class="quiz-counter">Soal <strong>${index + 1}</strong> dari ${questions.length}</span>
              <span class="quiz-score">${icon('star', 15)} <span>${score} benar</span></span>
            </div>
            <div class="progress-track progress-thin"><span class="progress-fill" style="width:${(index / questions.length) * 100}%"></span></div>

            <div class="quiz-prompt">
              <p class="eyebrow">${question.eyebrow}</p>
              <h2 id="quiz-question">${escapeHtml(question.prompt)}</h2>
              ${promptVisual}
              ${type === 'hanzi' ? '<p class="quiz-helper">Pilih hanzi yang tepat.</p>' : '<p class="quiz-helper">Pilih satu jawaban yang paling tepat.</p>'}
            </div>

            <div class="quiz-options" role="group" aria-label="Pilihan jawaban">${optionsMarkup}</div>
            ${feedbackMarkup}
          </section>`;
      };

      const startQuiz = () => {
        questions = buildQuestions();
        index = 0;
        score = 0;
        answered = false;
        selectedIndex = null;
        showQuestion();
      };

      const answer = (optionIndex) => {
        if (answered) return;
        const question = questions[index];
        answered = true;
        selectedIndex = optionIndex;
        if (question.options[optionIndex]?.correct) score += 1;
        showQuestion();
        container.querySelector('[data-quiz-action="next"]')?.focus({ preventScroll: true });
      };

      const finishQuiz = () => {
        const { isNewBest } = recordQuiz(score, TOTAL_QUESTIONS);
        const state = getState();
        updateHeaderStats();

        const percent = Math.round((score / questions.length) * 100);
        let title = 'Tidak apa-apa, coba lagi!';
        let message =
          'Tidak masalah. Baca ulang kosakata dan pinyin di halaman Materi, lalu coba kuis lagi.';
        if (percent === 100) {
          title = 'Sempurna!';
          message = 'Semua jawaban benar. Kosakata dan pinyinmu sudah makin kuat.';
        } else if (percent >= 80) {
          title = 'Luar biasa!';
          message = 'Hampir sempurna! Pelajari lagi soal yang tadi keliru, lalu coba lagi.';
        } else if (percent >= 60) {
          title = 'Kerja bagus!';
          message = 'Dasarnya sudah kuat. Baca ulang beberapa kosakata, lalu ulangi kuis.';
        }

        container.innerHTML = `
          <section class="quiz-result panel reveal" aria-labelledby="result-title">
            <div class="result-ring" style="--value:${percent * 3.6}deg" role="img" aria-label="Skor ${score} dari ${questions.length}">
              <div class="ring-inner"><strong>${score}</strong><span>/ ${questions.length}</span></div>
            </div>
            <div class="result-copy">
              <p class="eyebrow">Kuis selesai</p>
              <h2 id="result-title">${title}</h2>
              <p>${message}</p>
              <div class="result-badges">
                <span class="badge-xp">${icon('star', 15)} +${score * XP_PER_CORRECT} XP</span>
                ${isNewBest ? `<span class="badge-new">${icon('trophy', 15)} Rekor baru!</span>` : ''}
                <span>Skor terbaik ${state.quizBest} / ${questions.length}</span>
              </div>
              <div class="result-actions">
                <button type="button" class="btn btn-primary" data-quiz-action="restart">${icon('refresh', 18)} Ulangi kuis</button>
                <a class="btn btn-outline" href="#/materi">Kembali ke materi</a>
              </div>
            </div>
          </section>`;
      };

      const onClick = (event) => {
        const button = event.target.closest('[data-quiz-action]');
        if (!button) return;
        const action = button.dataset.quizAction;
        if (action === 'start' || action === 'restart') {
          startQuiz();
        } else if (action === 'answer') {
          answer(Number(button.dataset.index));
        } else if (action === 'next') {
          if (!answered) return;
          if (index === questions.length - 1) {
            finishQuiz();
          } else {
            index += 1;
            answered = false;
            selectedIndex = null;
            showQuestion();
          }
        }
      };

      container.addEventListener('click', onClick);
      showIntro();

      return () => container.removeEventListener('click', onClick);
    },
  };
}
