import { getXP, getLevel, getStreak, getCompletedCount, getBadges, getBadgeDefs } from '../utils/storage.js';
import { MODULES, LESSONS } from '../data/curriculum.js';

export function renderProgress() {
  const { level, current, next } = getLevel();
  const xp = getXP();
  const streak = getStreak();
  const completed = getCompletedCount();
  const total = LESSONS.length;
  const pct = Math.round((completed / total) * 100);
  const progress = JSON.parse(localStorage.getItem('sp_progress') || '{}');
  const earnedBadges = getBadges();
  const allBadges = getBadgeDefs();

  const ringCirc = 2 * Math.PI * 54;
  const ringOffset = ringCirc - (pct / 100) * ringCirc;

  return `
<div class="page">
  <div style="margin-bottom:24px;">
    <h1>Your <span class="gradient-text">Progress</span></h1>
    <p style="margin-top:6px;font-size:0.9rem;">Track your ASL learning journey.</p>
  </div>

  <div class="section">
    <div class="card" style="display:flex;align-items:center;gap:24px;padding:24px;border-color:rgba(139,92,246,0.3);">
      <div style="position:relative;flex-shrink:0;">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>
          <circle cx="60" cy="60" r="54" fill="none"
            stroke="url(#prog-grad)" stroke-width="10"
            stroke-dasharray="${ringCirc.toFixed(1)}"
            stroke-dashoffset="${ringOffset.toFixed(1)}"
            stroke-linecap="round"
            transform="rotate(-90 60 60)"/>
          <defs>
            <linearGradient id="prog-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#8b5cf6"/>
              <stop offset="100%" stop-color="#2dd4bf"/>
            </linearGradient>
          </defs>
          <text x="60" y="56" text-anchor="middle" fill="#f8fafc" font-size="20" font-weight="800" font-family="Outfit,sans-serif">${pct}%</text>
          <text x="60" y="74" text-anchor="middle" fill="#64748b" font-size="10" font-family="Inter,sans-serif">Complete</text>
        </svg>
      </div>
      <div style="flex:1;">
        <div style="font-family:'Outfit',sans-serif;font-size:0.8rem;color:var(--text-muted);margin-bottom:4px;">CURRENT LEVEL</div>
        <div style="font-family:'Outfit',sans-serif;font-size:2.5rem;font-weight:800;line-height:1;background:linear-gradient(135deg,#8b5cf6,#2dd4bf);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Lv. ${level}</div>
        <div style="margin-top:10px;">
          <div class="progress-bar-wrap" style="height:8px;">
            <div class="progress-bar-fill" style="width:${Math.round((current/next)*100)}%"></div>
          </div>
          <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">${current} / ${next} XP to Lv.${level+1}</div>
        </div>
      </div>
    </div>
  </div>

  <div class="stats-grid section">
    <div class="stat-card">
      <div class="stat-num" style="color:var(--accent-gold);">⭐ ${xp}</div>
      <div class="stat-label">Total XP</div>
    </div>
    <div class="stat-card">
      <div class="stat-num" style="color:var(--accent-teal);">${completed}/${total}</div>
      <div class="stat-label">Lessons Done</div>
    </div>
    <div class="stat-card">
      <div class="stat-num" style="color:var(--accent-pink);">🔥 ${streak.count}</div>
      <div class="stat-label">Day Streak</div>
    </div>
    <div class="stat-card">
      <div class="stat-num" style="color:var(--accent-green);">${earnedBadges.length}</div>
      <div class="stat-label">Badges Earned</div>
    </div>
  </div>

  <div class="section">
    <div class="section-header"><span class="section-title">📚 Module Breakdown</span></div>
    ${MODULES.map(mod => {
      const done = mod.lessons.filter(id => progress[id]).length;
      const p = Math.round((done / mod.lessons.length) * 100);
      return `
      <div class="card card-sm" style="margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <span style="font-size:1.4rem;">${mod.icon}</span>
          <div style="flex:1;">
            <div style="font-weight:700;font-size:0.9rem;">${mod.title}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${done}/${mod.lessons.length} lessons</div>
          </div>
          <span class="badge ${p===100?'badge-green':'badge-purple'}">${p}%</span>
        </div>
        <div class="progress-bar-wrap" style="height:6px;">
          <div class="progress-bar-fill" style="width:${p}%;background:linear-gradient(90deg,${mod.color},${mod.color}99)"></div>
        </div>
      </div>`;
    }).join('')}
  </div>

  <div class="section">
    <div class="section-header"><span class="section-title">🏆 Achievements</span></div>
    <div class="grid-3">
      ${allBadges.map(b => {
        const earned = earnedBadges.includes(b.id);
        return `
        <div class="achievement ${earned ? 'earned' : 'locked'}" title="${b.desc}">
          <div class="achievement-icon">${b.icon}</div>
          <div class="achievement-name">${b.label}</div>
          ${earned ? '' : '<div style="font-size:0.6rem;color:var(--text-muted);">Locked</div>'}
        </div>`;
      }).join('')}
    </div>
  </div>

  ${completed < total ? `
  <div class="section">
    <div class="section-header"><span class="section-title">💡 Suggested Next</span></div>
    ${LESSONS.filter(l => !progress[l.id]).slice(0,2).map(l => `
    <div class="lesson-card" data-nav="lesson" data-lesson="${l.id}" style="margin-bottom:8px;">
      <div class="lesson-num">${l.id}</div>
      <div class="lesson-info">
        <div class="lesson-title-sm">${l.title}</div>
        <div class="lesson-meta">+${l.xp} XP · ${l.duration}</div>
      </div>
      <div style="color:var(--accent-purple);">▶</div>
    </div>`).join('')}
  </div>` : `
  <div class="section">
    <div class="card text-center" style="padding:28px;border-color:rgba(245,158,11,0.3);">
      <div style="font-size:3rem;margin-bottom:10px;">🎓</div>
      <div class="gradient-text-gold" style="font-size:1.2rem;font-weight:800;">Course Complete!</div>
      <p style="margin-top:8px;font-size:0.85rem;">You've mastered all 15 lessons. Keep practicing daily!</p>
    </div>
  </div>`}
</div>`;
}
