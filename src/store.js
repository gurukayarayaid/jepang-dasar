// Progres belajar disimpan di localStorage browser. Tidak ada data yang dikirim ke server.

const STORAGE_KEY = 'hanzi-kita:progress:v1';

const defaultState = () => ({
  completedLessons: [],
  masteredHanzi: [],
  quizBest: 0,
  quizAttempts: 0,
  quizXp: 0,
  activityDates: [],
  speakingDone: [],
  pitStopsDone: [],
});

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return {
      ...defaultState(),
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      masteredHanzi: Array.isArray(parsed.masteredHanzi) ? parsed.masteredHanzi : [],
      quizBest: Number.isFinite(parsed.quizBest) ? parsed.quizBest : 0,
      quizAttempts: Number.isFinite(parsed.quizAttempts) ? parsed.quizAttempts : 0,
      quizXp: Number.isFinite(parsed.quizXp) ? parsed.quizXp : 0,
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : [],
      speakingDone: Array.isArray(parsed.speakingDone) ? parsed.speakingDone : [],
      pitStopsDone: Array.isArray(parsed.pitStopsDone) ? parsed.pitStopsDone : [],
    };
  } catch {
    return defaultState();
  }
}

let state = readState();
const listeners = new Set();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Penyimpanan bisa diblokir di mode privat. Aplikasi tetap berjalan tanpa menyimpan progres.
  }
  for (const listener of listeners) listener(state);
}

function emit() {
  for (const listener of listeners) listener(state);
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState() {
  return state;
}

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function touchActivity() {
  const today = todayKey();
  if (!state.activityDates.includes(today)) {
    state.activityDates = [...state.activityDates, today].slice(-400);
  }
}

export function currentStreak(now = new Date()) {
  const days = new Set(state.activityDates);
  if (days.size === 0) return 0;

  // Runtunan tetap dihitung jika belajar terakhir kemarin.
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!days.has(todayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(todayKey(cursor))) return 0;
  }

  let streak = 0;
  while (days.has(todayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function completedLessonCount() {
  return state.completedLessons.length;
}

export function masteredCount() {
  return state.masteredHanzi.length;
}

export function xpTotal() {
  // XP dari pelajaran dan hanzi dihitung dari pencapaian, jadi tidak bertambah karena mengulang.
  // XP kuis bertambah setiap kali menjawab benar, karena mengulang kuis memang bagian dari latihan.
  return state.completedLessons.length * 20 + state.masteredHanzi.length * 10 + state.quizXp;
}

export function isLessonCompleted(id) {
  return state.completedLessons.includes(id);
}

export function toggleLesson(id) {
  if (state.completedLessons.includes(id)) {
    state.completedLessons = state.completedLessons.filter((item) => item !== id);
    persist();
    return false;
  }
  state.completedLessons = [...state.completedLessons, id];
  touchActivity();
  persist();
  return true;
}

export function isSpeakingDone(lessonId) {
  return state.speakingDone.includes(lessonId);
}

// Tanda selesai latihan bicara diatur manual oleh pengguna.
export function toggleSpeakingDone(lessonId) {
  if (state.speakingDone.includes(lessonId)) {
    state.speakingDone = state.speakingDone.filter((item) => item !== lessonId);
    persist();
    return false;
  }
  state.speakingDone = [...state.speakingDone, lessonId];
  touchActivity();
  persist();
  return true;
}

export function isPitStopDone(unitId) {
  return state.pitStopsDone.includes(unitId);
}

// Tanda selesai Pit stop diatur manual oleh pengguna.
export function togglePitStopDone(unitId) {
  if (state.pitStopsDone.includes(unitId)) {
    state.pitStopsDone = state.pitStopsDone.filter((item) => item !== unitId);
    persist();
    return false;
  }
  state.pitStopsDone = [...state.pitStopsDone, unitId];
  touchActivity();
  persist();
  return true;
}

export function isHanziMastered(char) {
  return state.masteredHanzi.includes(char);
}

export function masterHanzi(char) {
  if (state.masteredHanzi.includes(char)) return false;
  state.masteredHanzi = [...state.masteredHanzi, char];
  touchActivity();
  persist();
  return true;
}

export function recordQuiz(score) {
  const isNewBest = score > state.quizBest;
  state.quizAttempts += 1;
  if (isNewBest) state.quizBest = score;
  state.quizXp += Math.max(0, score) * 2;
  if (score > 0) touchActivity();
  persist();
  return { isNewBest: isNewBest && score > 0 };
}

export function resetProgress() {
  state = defaultState();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Abaikan jika penyimpanan tidak tersedia.
  }
  emit();
}

// Sinkronkan progres jika pengguna membuka aplikasi di beberapa tab.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      state = readState();
      emit();
    }
  });
}
