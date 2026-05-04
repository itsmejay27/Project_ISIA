// ── localStorage helpers ──
export const storage = {
  get: (key, fallback = null) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

// ── Progress ──
export function getProgress() {
  return storage.get('sp_progress', {});
}
export function markLessonComplete(lessonId) {
  const p = getProgress();
  p[lessonId] = { completed: true, completedAt: Date.now() };
  storage.set('sp_progress', p);
}
export function isLessonComplete(lessonId) {
  return !!getProgress()[lessonId]?.completed;
}
export function getCompletedCount() {
  return Object.keys(getProgress()).length;
}

// ── XP ──
export function getXP() { return storage.get('sp_xp', 0); }
export function addXP(amount) {
  const xp = getXP() + amount;
  storage.set('sp_xp', xp);
  return xp;
}
export function getLevel() {
  const xp = getXP();
  const thresholds = [0,100,250,450,700,1000,1350,1750,2200,2700,3250,3850,4500,5200,5950,6750,7600,8500,9450,10450];
  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i]) return { level: i + 1, current: xp - thresholds[i], next: (thresholds[i+1] || thresholds[i]+1000) - thresholds[i] };
  }
  return { level: 1, current: xp, next: 100 };
}

// ── Streak ──
export function getStreak() { return storage.get('sp_streak', { count: 0, lastDate: null }); }
export function updateStreak() {
  const s = getStreak();
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 864e5).toDateString();
  if (s.lastDate === today) return s;
  if (s.lastDate === yesterday) { s.count += 1; }
  else { s.count = 1; }
  s.lastDate = today;
  storage.set('sp_streak', s);
  return s;
}
export function getStreakMultiplier() {
  const { count } = getStreak();
  if (count >= 14) return 2.0;
  if (count >= 7)  return 1.5;
  if (count >= 3)  return 1.2;
  return 1.0;
}

// ── Favorites ──
export function getFavorites() { return storage.get('sp_favorites', []); }
export function saveFavorite(phrase) {
  const favs = getFavorites();
  if (!favs.includes(phrase)) { favs.unshift(phrase); storage.set('sp_favorites', favs.slice(0,20)); }
}
export function removeFavorite(phrase) {
  storage.set('sp_favorites', getFavorites().filter(f => f !== phrase));
}

// ── Badges ──
const BADGE_DEFS = [
  { id:'first_sign',   label:'First Sign',     icon:'🤟', desc:'Complete your first lesson' },
  { id:'alphabet',     label:'ABC Master',     icon:'🔡', desc:'Complete Module 1' },
  { id:'week_streak',  label:'7-Day Streak',   icon:'🔥', desc:'Study 7 days in a row' },
  { id:'quiz_ace',     label:'Quiz Ace',       icon:'🎯', desc:'Get 100% on any quiz' },
  { id:'translator',   label:'Translator',     icon:'🔄', desc:'Use Translate mode 5 times' },
  { id:'halfway',      label:'Halfway There',  icon:'🌟', desc:'Complete 8 lessons' },
  { id:'module2',      label:'Communicator',   icon:'💬', desc:'Complete Module 2' },
  { id:'module3',      label:'Vocabularian',   icon:'📖', desc:'Complete Module 3' },
  { id:'graduate',     label:'Graduate',       icon:'🎓', desc:'Complete all 15 lessons' },
  { id:'speedrun',     label:'Speed Learner',  icon:'⚡', desc:'Complete 3 lessons in one day' },
];
export function getBadges() { return storage.get('sp_badges', []); }
export function awardBadge(id) {
  const badges = getBadges();
  if (!badges.includes(id)) { badges.push(id); storage.set('sp_badges', badges); return true; }
  return false;
}
export function getBadgeDefs() { return BADGE_DEFS; }
export function checkBadges() {
  const completed = getCompletedCount();
  const streak = getStreak().count;
  const awarded = [];
  if (completed >= 1  && awardBadge('first_sign'))  awarded.push('first_sign');
  if (completed >= 3  && awardBadge('alphabet'))     awarded.push('alphabet');
  if (completed >= 8  && awardBadge('halfway'))      awarded.push('halfway');
  if (completed >= 6  && awardBadge('module2'))      awarded.push('module2');
  if (completed >= 9  && awardBadge('module3'))      awarded.push('module3');
  if (completed >= 15 && awardBadge('graduate'))     awarded.push('graduate');
  if (streak >= 7     && awardBadge('week_streak'))  awarded.push('week_streak');
  return awarded;
}
