import { icon } from './icons.js';

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

/* ---------- Pelafalan dengan Web Speech API ---------- */

let cachedVoices = [];

function refreshVoices() {
  if (!('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices() || [];
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

export function speak(text) {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    typeof window.SpeechSynthesisUtterance === 'undefined'
  ) {
    return false;
  }

  try {
    const clean = String(text)
      .replace(/[？?！!。，,、；;：:]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const utterance = new SpeechSynthesisUtterance(clean);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.78;
    utterance.pitch = 1;

    if (cachedVoices.length === 0) refreshVoices();
    const japaneseVoice =
      cachedVoices.find((voice) => /^ja[-_]JP/i.test(voice.lang)) ||
      cachedVoices.find((voice) => /^ja/i.test(voice.lang)) ||
      cachedVoices.find((voice) => /japanese|日本語/i.test(voice.name));
    if (japaneseVoice) utterance.voice = japaneseVoice;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function speakButton(text, { label = '', extraClass = '' } = {}) {
  const hasLabel = Boolean(label);
  return `<button type="button" class="speak-btn ${hasLabel ? 'speak-btn-label' : ''} ${extraClass}" data-speak="${escapeHtml(text)}" aria-label="Dengarkan pelafalan ${escapeHtml(text)}" title="Dengarkan pelafalan">${icon('volume', 18)}${hasLabel ? `<span>${escapeHtml(label)}</span>` : ''}</button>`;
}

/* ---------- Notifikasi singkat ---------- */

export function showToast(message, tone = 'default') {
  const region = document.getElementById('toast-region');
  if (!region) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${tone}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `${icon(tone === 'success' ? 'check' : tone === 'error' ? 'close' : 'sparkles', 18)}<span>${escapeHtml(message)}</span>`;
  region.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));
  window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 260);
  }, 3200);
}

/* ---------- Dialog konfirmasi ---------- */

export function openConfirmDialog({
  title,
  message,
  confirmText = 'Ya, lanjutkan',
  cancelText = 'Batal',
  danger = false,
}) {
  return new Promise((resolve) => {
    const root = document.getElementById('dialog-root') || document.body;
    const overlay = document.createElement('div');
    overlay.className = 'dialog-backdrop';
    overlay.innerHTML = `
      <div class="dialog-card" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc">
        <div class="dialog-icon ${danger ? 'is-danger' : ''}">${icon(danger ? 'refresh' : 'bulb', 22)}</div>
        <h2 id="dialog-title">${escapeHtml(title)}</h2>
        <p id="dialog-desc">${escapeHtml(message)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-outline" data-dialog-action="cancel">${escapeHtml(cancelText)}</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-dialog-action="confirm">${escapeHtml(confirmText)}</button>
        </div>
      </div>`;

    const previouslyFocused = document.activeElement;
    const close = (result) => {
      document.removeEventListener('keydown', onKeydown);
      overlay.remove();
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus?.();
      resolve(result);
    };
    const onKeydown = (event) => {
      if (event.key === 'Escape') close(false);
    };

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close(false);
      const button = event.target.closest('[data-dialog-action]');
      if (button) close(button.dataset.dialogAction === 'confirm');
    });
    document.addEventListener('keydown', onKeydown);
    document.body.appendChild(overlay);
    overlay.querySelector('[data-dialog-action="confirm"]')?.focus();
  });
}
