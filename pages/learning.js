import { MODULES, LESSONS } from '../data/curriculum.js';
import { isLessonComplete } from '../utils/storage.js';

export function renderLearning() {
  const progress = JSON.parse(localStorage.getItem('sp_progress') || '{}');

  return `
<div class="page">
  <div style="margin-bottom:24px;">
    <h1>Your <span class="gradient-text">Course</span></h1>
    <p style="margin-top:6px;font-size:0.9rem;">5 modules · 15 lessons · ASL Fundamentals</p>
  </div>

  ${MODULES.map((mod, mi) => {
    const prevModDone = mi === 0 || MODULES[mi-1].lessons.every(id => progress[id]);
    const isLocked = !prevModDone;
    const done = mod.lessons.filter(id => progress[id]).length;
    const pct = Math.round((done / mod.lessons.length) * 100);

    return `
    <div class="section">
      <div class="module-card ${isLocked ? 'locked' : ''}">
        <div class="module-header">
          <div class="module-icon">${mod.icon}</div>
          <div class="module-info">
            <div class="module-title">Module ${mod.id}: ${mod.title}</div>
            <div class="module-subtitle">${isLocked ? '🔒 Complete previous module to unlock' : `${done}/${mod.lessons.length} lessons complete`}</div>
          </div>
          ${pct === 100 ? '<span class="badge badge-green">✓ Done</span>' : ''}
        </div>
        <div class="module-progress" style="margin-top:12px;">
          <div class="module-progress-label">
            <span>Progress</span><span>${pct}%</span>
          </div>
          <div class="progress-bar-wrap" style="height:6px;">
            <div class="progress-bar-fill" style="width:${pct}%;background:linear-gradient(90deg,${mod.color},${mod.color}88)"></div>
          </div>
        </div>
      </div>

      ${!isLocked ? mod.lessons.map(lessonId => {
        const lesson = LESSONS.find(l => l.id === lessonId);
        const done = isLessonComplete(lessonId);
        return `
        <div class="lesson-card ${isLocked ? 'locked' : ''} ${done ? 'completed' : ''}"
             data-nav="lesson" data-lesson="${lessonId}">
          <div class="lesson-num">${lessonId}</div>
          <div class="lesson-info">
            <div class="lesson-title-sm">${lesson.title}</div>
            <div class="lesson-meta">⏱ ${lesson.duration} · +${lesson.xp} XP</div>
          </div>
          <div class="lesson-status">${done ? '✅' : '▶'}</div>
        </div>`;
      }).join('') : ''}
    </div>`;
  }).join('')}
</div>`;
}
