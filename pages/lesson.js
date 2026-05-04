import { LESSONS, MODULES } from '../data/curriculum.js';
import { isLessonComplete } from '../utils/storage.js';

const HAND_EMOJIS = {
  1:'📖',2:'🤟',3:'✋',4:'👋',5:'🙌',6:'❓',7:'👨‍👩‍👧',8:'🍎',9:'🏠',
  10:'📝',11:'⏰',12:'😊',13:'💬',14:'🎭',15:'🌟',
};

export function renderLesson(lessonId) {
  const lesson = LESSONS.find(l => l.id === +lessonId);
  if (!lesson) return `<div class="page"><p>Lesson not found.</p></div>`;
  const mod = MODULES.find(m => m.lessons.includes(lesson.id));
  const done = isLessonComplete(lesson.id);

  return `
<div class="page">
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
    <button class="btn btn-ghost btn-sm btn-icon" id="btn-back-learning">← Back</button>
    <span class="badge badge-purple">${mod?.icon} Module ${mod?.id}</span>
    ${done ? '<span class="badge badge-green">✅ Completed</span>' : ''}
  </div>

  <div class="handshape-display">
    <div class="handshape-letter">${HAND_EMOJIS[lesson.id] || '🤟'}</div>
    <div class="handshape-name" style="font-size:1.3rem;">${lesson.title}</div>
    <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
      <span class="badge badge-teal">⏱ ${lesson.duration}</span>
      <span class="badge badge-gold">+${lesson.xp} XP</span>
      <span class="badge badge-purple">Lesson ${lesson.id}</span>
    </div>
  </div>

  <div class="section">
    <div class="card card-sm" style="border-color:rgba(45,212,191,0.2);margin-bottom:20px;">
      <div style="font-size:0.8rem;color:var(--accent-teal);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;">🎯 Objective</div>
      <div style="font-size:0.9rem;">${lesson.objective}</div>
    </div>

    <div class="section-header"><span class="section-title">📋 Lesson Content</span></div>
    ${lesson.steps.map((step, i) => `
    <div class="step-card">
      <div class="step-num">${i + 1}</div>
      <div class="step-content">
        <div class="step-label">${step.label}</div>
        <div class="step-text">${step.text}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="section">
    <div class="section-header"><span class="section-title">✋ Practice</span></div>
    <div class="card" style="border-color:rgba(139,92,246,0.25);">
      <div style="font-size:0.9rem;color:var(--text-secondary);line-height:1.7;">
        <div style="font-weight:700;margin-bottom:10px;color:var(--text-primary);">Practice Exercises:</div>
        <div>1. Review each step above carefully.</div>
        <div>2. Practice each sign 5 times in front of a mirror.</div>
        <div>3. Combine all signs into a smooth sequence.</div>
        <div>4. Record yourself and compare to reference videos.</div>
      </div>
    </div>
  </div>

  <div class="section">
    <button class="btn btn-primary btn-full btn-lg" id="btn-start-quiz">
      🧠 Take the Quiz — +${lesson.xp} XP
    </button>
    ${done ? '<div style="text-align:center;margin-top:10px;font-size:0.8rem;color:var(--text-muted);">You already completed this lesson. Retake for practice!</div>' : ''}
  </div>
</div>`;
}
