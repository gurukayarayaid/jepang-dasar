import HanziWriter from 'hanzi-writer';
import { hanzi, hanziSets } from '../data.js';
import { isHanziMastered, masteredCount, masterHanzi } from '../store.js';
import { icon } from '../icons.js';
import { speakButton, escapeHtml } from '../ui.js';

const DATA_BASE = `${import.meta.env.BASE_URL || './'}hanzi-data/`;

const MODE_HINTS = {
  trace: 'Mode tebalkan: ikuti bayangan abu-abu, lalu tebalkan setiap goresan dari atas ke bawah.',
  test: 'Mode uji ingatan: tanpa garis bantuan. Tulis karakter dari ingatan, goresan demi goresan.',
};

function loadStrokeData(char, onLoad, onError) {
  fetch(`${DATA_BASE}${encodeURIComponent(char)}.json`)
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(onLoad)
    .catch(onError);
}

export function renderWriting(setId) {
  const validSet = hanziSets.some((set) => set.id === setId) ? setId : 'semua';
  const filtered = validSet === 'semua' ? hanzi : hanzi.filter((item) => item.set === validSet);
  const initial = filtered.find((item) => !isHanziMastered(item.char)) ?? filtered[0];
  const mastered = masteredCount();
  const masteryPercent = Math.round((mastered / hanzi.length) * 100);

  const chips = [
    `<a class="chip ${validSet === 'semua' ? 'is-active' : ''}" href="#/tulis" ${validSet === 'semua' ? 'aria-current="true"' : ''}>Semua</a>`,
    ...hanziSets.map(
      (set) =>
        `<a class="chip ${validSet === set.id ? 'is-active' : ''}" href="#/tulis/${set.id}" ${validSet === set.id ? 'aria-current="true"' : ''}>${escapeHtml(set.label)}</a>`,
    ),
  ].join('');

  const tiles = filtered
    .map((item) => {
      const done = isHanziMastered(item.char);
      const active = item.char === initial.char;
      return `<button type="button" class="char-tile ${active ? 'is-active' : ''} ${done ? 'is-mastered' : ''}" data-char="${item.char}" aria-pressed="${active}" aria-label="${escapeHtml(item.char)}, ${escapeHtml(item.pinyin)}, ${escapeHtml(item.meaning)}${done ? ', sudah dikuasai' : ''}">
        <span class="char-tile-char" lang="ja-JP">${item.char}</span>
        <span class="char-tile-pinyin">${escapeHtml(item.pinyin)}</span>
        ${done ? `<span class="char-tile-check">${icon('check', 11)}</span>` : ''}
      </button>`;
    })
    .join('');

  const html = `
    <section class="page-head writing-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Latihan menulis</p>
        <h1>Tulis Kana & Kanji,<br><span class="text-accent head-tail">goresan demi goresan.</span></h1>
        <p class="page-lead">Pilih karakter, lalu tebalkan bayangannya di layar. Pakai jari di ponsel atau tablet, atau mouse di komputer.</p>
      </div>
      <div class="mastery-card panel">
        <span class="mastery-seal">${icon('brush', 24)}</span>
        <div class="mastery-body">
          <p class="eyebrow">Karakter dikuasai</p>
          <p class="mastery-value"><span data-mastery-count>${mastered}</span> <span>/ ${hanzi.length}</span></p>
          <div class="progress-track progress-thin"><span class="progress-fill" data-mastery-bar style="width:${masteryPercent}%"></span></div>
        </div>
      </div>
    </section>

    <div class="writing-layout">
      <aside class="char-picker panel" aria-label="Pilih karakter">
        <div class="picker-head">
          <h2>Pilih karakter</h2>
          <span class="soft-count">${filtered.length} hanzi</span>
        </div>
        <div class="filter-chips" role="group" aria-label="Kelompok hanzi">${chips}</div>
        <div class="char-grid" role="group" aria-label="Daftar karakter">${tiles}</div>
        <p class="picker-tip">${icon('bulb', 16)} <span>Tanda centang berarti kamu sudah pernah menyelesaikan karakter itu.</span></p>
      </aside>

      <section class="writer-panel panel" aria-label="Area latihan menulis">
        <div class="writer-head">
          <div class="writer-ident">
            <div class="writer-char" data-writer-char lang="ja-JP">${initial.char}</div>
            <div>
              <div class="writer-pinyin" data-writer-pinyin>${escapeHtml(initial.pinyin)}</div>
              <div class="writer-meaning"><span data-writer-meaning>${escapeHtml(initial.meaning)}</span> · <span data-writer-stroke-label>–</span> coretan</div>
            </div>
          </div>
          <button type="button" class="speak-btn speak-btn-label" data-speak="${initial.char}" data-writer-speak aria-label="Dengarkan pelafalan ${initial.char}" title="Dengarkan pelafalan">${icon('volume', 18)}<span>Dengar</span></button>
        </div>

        <div class="mode-row">
          <div class="mode-switch" role="group" aria-label="Mode latihan">
            <button type="button" class="mode-btn is-active" data-mode="trace" aria-pressed="true">
              ${icon('hand', 19)}
              <span><strong>Tebalkan</strong><small>Ada panduan garis</small></span>
            </button>
            <button type="button" class="mode-btn" data-mode="test" aria-pressed="false">
              ${icon('eye', 19)}
              <span><strong>Uji ingatan</strong><small>Tanpa garis bantuan</small></span>
            </button>
          </div>
        </div>
        <p class="mode-hint" data-mode-hint>${MODE_HINTS.trace}</p>

        <div class="writer-stage-wrap">
          <div class="writer-stage" data-stage data-mode="trace">
            <div class="mi-grid" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <rect x="0.4" y="0.4" width="99.2" height="99.2" rx="1.2" />
                <line x1="50" y1="0" x2="50" y2="100" class="dash" />
                <line x1="0" y1="50" x2="100" y2="50" class="dash" />
                <line x1="0" y1="0" x2="100" y2="100" class="dash" />
                <line x1="100" y1="0" x2="0" y2="100" class="dash" />
              </svg>
            </div>
            <div id="hanzi-target" class="hanzi-target" role="application" aria-label="Area menulis karakter. Gambar goresan dengan jari, mouse, atau stylus."></div>
            <div class="stage-loading" data-loading>
              <span class="spinner" aria-hidden="true"></span>
              <span>Memuat data goresan…</span>
            </div>
          </div>

          <div class="writer-side">
            <div class="stroke-card">
              <div class="stroke-head">
                <span>Goresan selesai</span>
                <strong><span data-stroke-done>0</span> / <span data-stroke-total>–</span></strong>
              </div>
              <div class="progress-track"><span class="progress-fill" data-stroke-bar style="width:0%"></span></div>
              <div class="writer-metrics">
                <div><span class="metric-label">Kesalahan</span><span class="metric-value" data-mistakes>0</span></div>
                <div><span class="metric-label">Sisa goresan</span><span class="metric-value" data-remaining>–</span></div>
              </div>
              <div class="status-box" data-status-tone="info" aria-live="polite">
                <span class="status-dot" aria-hidden="true"></span>
                <p data-status>Menyiapkan latihan…</p>
              </div>
            </div>

            <div class="writer-actions">
              <button type="button" class="btn btn-primary btn-block" data-action="hint">${icon('bulb', 18)} Tampilkan petunjuk</button>
              <button type="button" class="btn btn-outline btn-block" data-action="animate">${icon('play', 18)} Tonton urutan goresan</button>
              <button type="button" class="btn btn-quiet btn-block" data-action="retry">${icon('refresh', 18)} Ulangi karakter</button>
            </div>

            <div class="tip-card">
              <span class="tip-icon">${icon('sparkles', 18)}</span>
              <div>
                <strong>Tips menulis</strong>
                <p>Goresan ditulis dari atas ke bawah dan dari kiri ke kanan. Perlahan saja, tidak perlu tergesa-gesa.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="success-banner" data-success-banner role="status" aria-live="polite" hidden></div>
      </section>
    </div>`;

  return {
    title: 'Tulis Kana & Kanji',
    activeNav: 'ulangi',
    html,
    mount(root) {
      const target = root.querySelector('#hanzi-target');
      const stage = root.querySelector('[data-stage]');
      const loadingEl = root.querySelector('[data-loading]');
      const successBanner = root.querySelector('[data-success-banner]');
      const modeButtons = [...root.querySelectorAll('.mode-btn')];
      const tileButtons = [...root.querySelectorAll('.char-tile')];
      const actionButtons = {
        hint: root.querySelector('[data-action="hint"]'),
        animate: root.querySelector('[data-action="animate"]'),
        retry: root.querySelector('[data-action="retry"]'),
      };
      const els = {
        char: root.querySelector('[data-writer-char]'),
        pinyin: root.querySelector('[data-writer-pinyin]'),
        meaning: root.querySelector('[data-writer-meaning]'),
        strokeLabel: root.querySelector('[data-writer-stroke-label]'),
        speak: root.querySelector('[data-writer-speak]'),
        done: root.querySelector('[data-stroke-done]'),
        total: root.querySelector('[data-stroke-total]'),
        bar: root.querySelector('[data-stroke-bar]'),
        mistakes: root.querySelector('[data-mistakes]'),
        remaining: root.querySelector('[data-remaining]'),
        statusBox: root.querySelector('.status-box'),
        status: root.querySelector('[data-status]'),
        modeHint: root.querySelector('[data-mode-hint]'),
        masteryCount: root.querySelector('[data-mastery-count]'),
        masteryBar: root.querySelector('[data-mastery-bar]'),
      };

      let currentMeta = initial;
      let currentMode = 'trace';
      let writer = null;
      let instanceId = 0;
      let totalStrokes = 0;
      let nextStroke = 0;
      let mistakes = 0;
      let completed = false;
      let isAnimating = false;
      let destroyed = false;

      const timers = new Set();
      const setTimer = (callback, ms) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          callback();
        }, ms);
        timers.add(id);
        return id;
      };
      const clearTimers = () => {
        for (const id of timers) window.clearTimeout(id);
        timers.clear();
      };

      const setStatus = (text, tone = 'info') => {
        els.status.textContent = text;
        els.statusBox.dataset.statusTone = tone;
      };

      const refreshActions = () => {
        const ready = Boolean(writer) && totalStrokes > 0 && !isAnimating;
        actionButtons.animate.disabled = !ready;
        actionButtons.retry.disabled = !ready;
        actionButtons.hint.disabled = !ready || completed;
        for (const button of modeButtons) button.disabled = !ready;
      };

      const updateModeUI = () => {
        for (const button of modeButtons) {
          const active = button.dataset.mode === currentMode;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        }
        stage.dataset.mode = currentMode;
        els.modeHint.textContent = MODE_HINTS[currentMode];
      };

      const resetStatsUI = () => {
        els.total.textContent = totalStrokes || '–';
        els.strokeLabel.textContent = totalStrokes || '–';
        els.done.textContent = '0';
        els.bar.style.width = '0%';
        els.mistakes.textContent = '0';
        els.remaining.textContent = totalStrokes || '–';
      };

      const updateStatsUI = () => {
        els.done.textContent = String(nextStroke);
        els.bar.style.width = totalStrokes ? `${(nextStroke / totalStrokes) * 100}%` : '0%';
        els.mistakes.textContent = String(mistakes);
        els.remaining.textContent = String(Math.max(0, totalStrokes - nextStroke));
      };

      const updateInfoUI = (meta) => {
        els.char.textContent = meta.char;
        els.pinyin.textContent = meta.pinyin;
        els.meaning.textContent = meta.meaning;
        els.speak.dataset.speak = meta.char;
        els.speak.setAttribute('aria-label', `Dengarkan pelafalan ${meta.char}`);
        for (const button of tileButtons) {
          const active = button.dataset.char === meta.char;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        }
      };

      const updateTileMastered = (meta) => {
        const count = masteredCount();
        const tile = tileButtons.find((button) => button.dataset.char === meta.char);
        if (!tile) return;
        tile.classList.add('is-mastered');
        if (!tile.querySelector('.char-tile-check')) {
          tile.insertAdjacentHTML('beforeend', `<span class="char-tile-check">${icon('check', 11)}</span>`);
        }
        tile.setAttribute(
          'aria-label',
          `${meta.char}, ${meta.pinyin}, ${meta.meaning}, sudah dikuasai`,
        );
        els.masteryCount.textContent = String(count);
        els.masteryBar.style.width = `${Math.round((count / hanzi.length) * 100)}%`;
      };

      const centerTile = (meta) => {
        const tile = tileButtons.find((button) => button.dataset.char === meta.char);
        const scroller = tile?.closest('.char-grid');
        if (!tile || !scroller) return;
        // Di ponsel, daftar karakter menjadi strip horizontal. Geser strip ke karakter aktif.
        if (scroller.scrollWidth > scroller.clientWidth + 4) {
          const left = tile.offsetLeft - scroller.clientWidth / 2 + tile.offsetWidth / 2;
          scroller.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
        }
      };

      const hideSuccess = () => {
        successBanner.hidden = true;
        successBanner.innerHTML = '';
      };

      const refreshWriter = () => {
        if (!writer) return;
        writer.cancelQuiz();
        writer.hideCharacter({ duration: 0 });
        if (currentMode === 'trace') writer.showOutline({ duration: 0 });
        else writer.hideOutline({ duration: 0 });
      };

      const showSuccess = (firstTime, totalMistakes) => {
        const currentIndex = filtered.findIndex((item) => item.char === currentMeta.char);
        const nextMeta = filtered[(currentIndex + 1) % filtered.length];
        const sameCharacter = nextMeta.char === currentMeta.char;
        const xpText = firstTime ? ' +10 XP untukmu!' : '';
        const detail =
          totalMistakes === 0
            ? `Tanpa kesalahan.${xpText}`
            : `${totalMistakes} koreksi, dan kamu tetap berhasil.${xpText}`;

        successBanner.hidden = false;
        successBanner.innerHTML = `
          <span class="success-icon">${icon('check', 22)}</span>
          <div class="success-copy">
            <strong>${firstTime ? `Hebat! ${currentMeta.char} baru saja kamu kuasai.` : `Mantap! ${currentMeta.char} berhasil ditulis lagi.`}</strong>
            <p>${detail}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="next-char">
            ${sameCharacter ? 'Ulangi karakter' : `Lanjut ke ${nextMeta.char}`} ${icon('arrowRight', 16)}
          </button>`;

        // Di layar kecil, gulir agar tombol lanjut terlihat setelah selesai menulis.
        setTimer(() => {
          successBanner.scrollIntoView({ block: 'nearest' });
        }, 240);
      };

      const handleCorrect = (data) => {
        nextStroke = data.strokeNum + 1;
        mistakes = data.totalMistakes;
        updateStatsUI();
        stage.classList.remove('is-shaking');
        setStatus('Tepat! Lanjut ke goresan berikutnya.', 'good');
      };

      const handleMistake = (data) => {
        mistakes = data.totalMistakes;
        updateStatsUI();
        stage.classList.remove('is-shaking');
        // Paksa browser menghitung ulang animasi getar.
        void stage.offsetWidth;
        stage.classList.add('is-shaking');
        setTimer(() => stage.classList.remove('is-shaking'), 420);

        if (data.mistakesOnStroke >= 2) {
          setStatus('Perhatikan goresan yang berkedip, lalu coba lagi.', 'warn');
        } else {
          setStatus(
            currentMode === 'trace'
              ? 'Belum tepat. Ikuti bayangan dan arah goresan, lalu coba lagi.'
              : 'Belum tepat. Ingat arah goresan, lalu coba lagi.',
            'warn',
          );
        }
      };

      const handleComplete = (data) => {
        if (completed) return;
        completed = true;
        nextStroke = totalStrokes;
        mistakes = data.totalMistakes;
        updateStatsUI();
        stage.classList.add('is-complete');
        const firstTime = masterHanzi(currentMeta.char);
        updateTileMastered(currentMeta);
        setStatus('Selesai! Karakter berhasil ditulis dengan benar.', 'good');
        showSuccess(firstTime, data.totalMistakes);
        refreshActions();
      };

      const startQuiz = (mode) => {
        if (!writer || totalStrokes === 0) return;
        const myId = instanceId;
        clearTimers();
        currentMode = mode;
        updateModeUI();
        writer.cancelQuiz();
        isAnimating = false;
        completed = false;
        nextStroke = 0;
        mistakes = 0;
        hideSuccess();
        stage.classList.remove('is-complete', 'is-shaking');
        resetStatsUI();
        refreshActions();

        // Atur garis bantuan sebelum kuis dimulai.
        writer.hideCharacter({ duration: 0 });
        if (mode === 'trace') writer.showOutline({ duration: 0 });
        else writer.hideOutline({ duration: 0 });

        setStatus(
          mode === 'trace' ? 'Tebalkan goresan pertama.' : 'Tulis goresan pertama dari ingatan.',
          'info',
        );

        setTimer(() => {
          if (myId !== instanceId || destroyed || !writer || isAnimating) return;
          writer.quiz({
            leniency: mode === 'trace' ? 1.35 : 1.15,
            showHintAfterMisses: 2,
            markStrokeCorrectAfterMisses: 4,
            highlightOnComplete: true,
            onCorrectStroke: (data) => {
              if (myId !== instanceId || destroyed) return;
              handleCorrect(data);
            },
            onMistake: (data) => {
              if (myId !== instanceId || destroyed) return;
              handleMistake(data);
            },
            onComplete: (data) => {
              if (myId !== instanceId || destroyed) return;
              handleComplete(data);
            },
          });
        }, 40);
      };

      const playAnimation = () => {
        if (!writer || totalStrokes === 0 || isAnimating) return;
        const myId = instanceId;
        clearTimers();
        writer.cancelQuiz();
        isAnimating = true;
        completed = false;
        nextStroke = 0;
        mistakes = 0;
        hideSuccess();
        stage.classList.remove('is-complete', 'is-shaking');
        resetStatsUI();
        refreshActions();
        setStatus('Perhatikan urutan goresan, lalu tirukan.', 'info');
        refreshWriter();

        writer.animateCharacter({
          onComplete: () => {
            if (myId !== instanceId || destroyed) return;
            isAnimating = false;
            startQuiz(currentMode);
          },
        });
      };

      const loadCharacter = (meta) => {
        instanceId += 1;
        const myId = instanceId;
        clearTimers();
        if (writer) {
          writer.cancelQuiz();
          writer = null;
        }
        currentMeta = meta;
        totalStrokes = 0;
        nextStroke = 0;
        mistakes = 0;
        completed = false;
        isAnimating = false;
        target.innerHTML = '';
        hideSuccess();
        stage.classList.remove('is-complete', 'is-shaking');
        loadingEl.hidden = false;
        loadingEl.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Memuat data goresan…</span>';
        updateInfoUI(meta);
        resetStatsUI();
        setStatus('Memuat data goresan…', 'info');
        refreshActions();

        writer = HanziWriter.create(target, meta.char, {
          width: 360,
          height: 360,
          padding: 22,
          showCharacter: false,
          showOutline: currentMode === 'trace',
          strokeColor: '#1f2a2a',
          outlineColor: '#d9ccb8',
          drawingColor: '#c8442e',
          highlightColor: '#e0a13a',
          drawingWidth: 8,
          strokeAnimationSpeed: 1.1,
          strokeHighlightSpeed: 1.6,
          delayBetweenStrokes: 420,
          charDataLoader: loadStrokeData,
          onLoadCharDataSuccess: (data) => {
            if (myId !== instanceId || destroyed) return;
            totalStrokes = data.strokes.length;
            loadingEl.hidden = true;
            resetStatsUI();
            refreshActions();
            startQuiz(currentMode);
          },
          onLoadCharDataError: () => {
            if (myId !== instanceId || destroyed) return;
            totalStrokes = 0;
            loadingEl.hidden = false;
            loadingEl.innerHTML =
              '<span>Data goresan gagal dimuat.</span><button type="button" class="link-btn" data-action="retry-load">Coba lagi</button>';
            setStatus('Data goresan gagal dimuat. Periksa koneksi lalu coba lagi.', 'error');
            refreshActions();
          },
        });
      };

      const selectCharacter = (meta) => {
        if (!meta || destroyed) return;
        loadCharacter(meta);
        centerTile(meta);
      };

      const handleAction = (action) => {
        if (action === 'hint') {
          if (!writer || totalStrokes === 0 || completed || isAnimating) return;
          writer.highlightStroke(nextStroke);
          setStatus('Perhatikan goresan yang berkedip, lalu tebalkan.', 'info');
          return;
        }
        if (action === 'animate') {
          playAnimation();
          return;
        }
        if (action === 'retry') {
          if (!writer || totalStrokes === 0) return;
          clearTimers();
          startQuiz(currentMode);
          return;
        }
        if (action === 'next-char') {
          const index = filtered.findIndex((item) => item.char === currentMeta.char);
          selectCharacter(filtered[(index + 1) % filtered.length]);
          return;
        }
        if (action === 'retry-load') {
          loadCharacter(currentMeta);
        }
      };

      const onClick = (event) => {
        const modeButton = event.target.closest('.mode-btn');
        if (modeButton) {
          const mode = modeButton.dataset.mode;
          if (mode === currentMode && !completed) return;
          startQuiz(mode);
          return;
        }

        const tile = event.target.closest('.char-tile');
        if (tile) {
          const meta = filtered.find((item) => item.char === tile.dataset.char);
          if (meta && (meta.char !== currentMeta.char || !writer)) selectCharacter(meta);
          return;
        }

        const actionButton = event.target.closest('[data-action]');
        if (actionButton) handleAction(actionButton.dataset.action);
      };

      root.addEventListener('click', onClick);

      // Mulai dari mode tebalkan.
      updateModeUI();
      loadCharacter(initial);

      return () => {
        destroyed = true;
        instanceId += 1;
        clearTimers();
        root.removeEventListener('click', onClick);
        if (writer) {
          try {
            writer.cancelQuiz();
          } catch {
            // Abaikan bila instance sudah tidak aktif.
          }
          writer = null;
        }
        target.innerHTML = '';
      };
    },
  };
}
