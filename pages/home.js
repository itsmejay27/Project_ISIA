import { getXP, getLevel, getStreak, getCompletedCount } from '../utils/storage.js';
import { MODULES, LESSONS } from '../data/curriculum.js';

export function renderHome() {
  const { level, current, next } = getLevel();
  const streak = getStreak();
  const completed = getCompletedCount();
  const total = LESSONS.length;
  const pct = Math.round((completed / total) * 100);
  const xp = getXP();

  const nextLesson = LESSONS.find(l => {
    const p = JSON.parse(localStorage.getItem('sp_progress') || '{}');
    return !p[l.id];
  });

  const tips = [
    '🧠 Tip: Non-manual markers (facial expressions) carry grammar in ASL!',
    '✋ Tip: Practice each sign in front of a mirror for better accuracy.',
    '🔁 Tip: Daily 10-minute practice beats weekly 1-hour sessions.',
    '👀 Tip: Watch ASL YouTube videos to see native signers in action.',
    '🤝 Tip: The best practice is with other signers — seek Deaf community events!',
  ];
  const tip = tips[Math.floor(Date.now() / 86400000) % tips.length];

  return `
<div class="page">
  <div class="hero-bg">
    <div style="margin-bottom:6px;">
      <span class="badge badge-purple">🤟 SignPath</span>
    </div>
    <h1 style="margin:10px 0 6px;">Keep Signing,<br><span class="gradient-text">Keep Growing</span></h1>
    <p style="font-size:0.9rem;margin-bottom:18px;">Your journey to ASL fluency starts here.</p>

    <div class="xp-bar-section">
      <div class="xp-bar-top">
        <span class="xp-level-badge">Level ${level}</span>
        <span class="xp-count">${xp} XP total</span>
      </div>
      <div class="progress-bar-wrap xp-bar-wrap">
        <div class="progress-bar-fill" style="width:${Math.round((current/next)*100)}%"></div>
      </div>
      <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;text-align:right;">${current}/${next} XP to Level ${level+1}</div>
    </div>
  </div>

  <div class="section">
    <div class="streak-widget">
      <div class="streak-flame">🔥</div>
      <div>
        <div class="streak-count">${streak.count}</div>
        <div class="streak-label">Day Streak</div>
      </div>
      <div style="margin-left:auto;text-align:right;">
        <div style="font-size:1.4rem;font-weight:800;color:var(--accent-teal);">${pct}%</div>
        <div style="font-size:0.75rem;color:var(--text-muted);">${completed}/${total} Lessons</div>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-header">
      <span class="section-title">Quick Actions</span>
    </div>
    <div class="grid-2">
      <button class="card" style="cursor:pointer;text-align:center;border-color:rgba(139,92,246,0.3);" data-nav="learning">
        <div style="font-size:2.2rem;margin-bottom:8px;">🎓</div>
        <div style="font-weight:700;font-size:0.95rem;">Start Learning</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">15 lessons</div>
      </button>
      <button class="card" style="cursor:pointer;text-align:center;border-color:rgba(45,212,191,0.3);" data-nav="translate">
        <div style="font-size:2.2rem;margin-bottom:8px;">🔄</div>
        <div style="font-weight:700;font-size:0.95rem;">Translate</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-top:4px;">Text → Signs</div>
      </button>
    </div>
  </div>

  ${nextLesson ? `
  <div class="section">
    <div class="section-header"><span class="section-title">Continue Learning</span></div>
    <div class="card" style="cursor:pointer;border-color:rgba(139,92,246,0.25);" data-nav="lesson" data-lesson="${nextLesson.id}">
      <div style="display:flex;align-items:center;gap:14px;">
        <div style="font-size:2rem;">${MODULES.find(m=>m.lessons.includes(nextLesson.id))?.icon||'📚'}</div>
        <div style="flex:1;">
          <div style="font-weight:700;margin-bottom:3px;">Lesson ${nextLesson.id}: ${nextLesson.title}</div>
          <div style="font-size:0.8rem;color:var(--text-muted);">⏱ ${nextLesson.duration} · +${nextLesson.xp} XP</div>
        </div>
        <span style="color:var(--accent-purple);font-size:1.3rem;">▶</span>
      </div>
    </div>
  </div>` : `
  <div class="section">
    <div class="card text-center" style="border-color:rgba(245,158,11,0.3);padding:24px;">
      <div style="font-size:3rem;margin-bottom:10px;">🎓</div>
      <div style="font-weight:700;font-size:1.1rem;" class="gradient-text-gold">Course Complete!</div>
      <div style="font-size:0.85rem;color:var(--text-muted);margin-top:6px;">You've finished all 15 lessons. Keep practicing!</div>
    </div>
  </div>`}

  <div class="section">
    <div class="card card-sm" style="border-color:rgba(45,212,191,0.2);">
      <div style="font-size:0.85rem;color:var(--accent-teal);">${tip}</div>
    </div>
  </div>

  <div class="section">
    <div class="section-header">
      <span class="section-title">Modules</span>
      <button class="see-all" data-nav="learning">See All →</button>
    </div>
    ${MODULES.map(m => {
      const progress = JSON.parse(localStorage.getItem('sp_progress') || '{}');
      const done = m.lessons.filter(id => progress[id]).length;
      const pctM = Math.round((done / m.lessons.length) * 100);
      return `
      <div class="module-card" data-nav="learning">
        <div class="module-header">
          <div class="module-icon">${m.icon}</div>
          <div class="module-info">
            <div class="module-title">${m.title}</div>
            <div class="module-subtitle">${done}/${m.lessons.length} lessons complete</div>
          </div>
          <div class="module-arrow">›</div>
        </div>
        <div class="module-progress">
          <div class="progress-bar-wrap" style="height:5px;">
            <div class="progress-bar-fill" style="width:${pctM}%;background:linear-gradient(90deg,${m.color},${m.color}aa)"></div>
          </div>
        </div>
      </div>`;
    }).join('')}
  </div>
</div>`;
}
