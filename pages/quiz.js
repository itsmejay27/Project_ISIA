import { LESSONS } from '../data/curriculum.js';
import { markLessonComplete, addXP, getStreakMultiplier, checkBadges, getBadgeDefs } from '../utils/storage.js';

const PASS_THRESHOLD = 0.75; // 75% required to pass

let _lessonId, _navigate, _toast;
let _current = 0, _score = 0, _answered = false;

export function renderQuiz(lessonId) {
  const lesson = LESSONS.find(l => l.id === +lessonId);
  if (!lesson) return `<div class="page"><p>Quiz not found.</p></div>`;
  _current = 0; _score = 0; _answered = false;
  return buildQuizUI(lesson, 0);
}

export function initQuiz(lessonId, navigate, toast) {
  _lessonId = +lessonId; _navigate = navigate; _toast = toast;
  const lesson = LESSONS.find(l => l.id === _lessonId);
  if (!lesson) return;
  renderQuestion(lesson, _current);
}

function buildQuizUI(lesson, idx) {
  const q = lesson.quiz[idx];
  const total = lesson.quiz.length;
  const needed = Math.ceil(total * PASS_THRESHOLD);
  return `
<div class="page">
  <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
    <span class="badge badge-purple">🧠 Quiz</span>
    <span class="badge badge-teal">Q ${idx+1} / ${total}</span>
    <span class="badge badge-gold" style="margin-left:auto;">Need ${needed}/${total} to pass</span>
  </div>

  <div style="margin-bottom:16px;">
    <div class="progress-bar-wrap" style="height:5px;">
      <div class="progress-bar-fill" style="width:${Math.round((idx/total)*100)}%"></div>
    </div>
  </div>

  <div class="card" style="margin-bottom:22px;border-color:rgba(124,92,252,.25);padding:22px;">
    <div style="font-size:.72rem;color:var(--p2);font-weight:700;letter-spacing:.7px;text-transform:uppercase;margin-bottom:10px;">Question ${idx+1}</div>
    <div style="font-size:1rem;font-weight:600;line-height:1.55;" id="quiz-question">${q.q}</div>
  </div>

  <div id="quiz-options">
    ${q.options.map((opt, i) => `
    <button class="quiz-option" id="opt-${i}" data-idx="${i}">
      <span style="min-width:26px;height:26px;border-radius:50%;background:var(--p-dim);color:var(--p2);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.75rem;flex-shrink:0;border:1px solid rgba(124,92,252,.2);">${'ABCD'[i]}</span>
      <span>${opt}</span>
    </button>`).join('')}
  </div>

  <div id="quiz-feedback" style="display:none;" class="card card-sm" style="margin-top:14px;"></div>
  <div id="quiz-next-wrap" style="display:none;margin-top:14px;">
    <button class="btn btn-primary btn-full" id="btn-quiz-next">Continue →</button>
  </div>
</div>`;
}

function renderQuestion(lesson, idx) {
  const content = document.getElementById('page-content');
  _answered = false;
  content.innerHTML = buildQuizUI(lesson, idx);
  bindOptions(lesson, idx);
}

function bindOptions(lesson, idx) {
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (_answered) return;
      _answered = true;
      const chosen = +btn.dataset.idx;
      const correct = lesson.quiz[idx].answer;
      const isRight = chosen === correct;
      if (isRight) _score++;

      document.querySelectorAll('.quiz-option').forEach(b => {
        b.disabled = true;
        if (+b.dataset.idx === correct) b.classList.add('correct');
        if (+b.dataset.idx === chosen && !isRight) b.classList.add('wrong');
      });

      const fb = document.getElementById('quiz-feedback');
      fb.style.display = 'block';
      fb.style.borderColor = isRight ? 'var(--gn)' : 'var(--rd)';
      fb.innerHTML = isRight
        ? `<span style="color:var(--gn);font-weight:700;">✅ Correct!</span>`
        : `<span style="color:var(--rd);font-weight:700;">❌ Correct answer: <em>${lesson.quiz[idx].options[correct]}</em></span>`;

      const nextWrap = document.getElementById('quiz-next-wrap');
      nextWrap.style.display = 'block';
      document.getElementById('btn-quiz-next').addEventListener('click', () => {
        const next = idx + 1;
        if (next < lesson.quiz.length) {
          _current = next;
          renderQuestion(lesson, next);
        } else {
          showResults(lesson);
        }
      });
    });
  });
}

function showResults(lesson) {
  const total = lesson.quiz.length;
  const pct = Math.round((_score / total) * 100);
  const passed = pct >= 75;
  const mult = getStreakMultiplier();
  const earned = passed ? Math.round(lesson.xp * mult) : 0;
  const alreadyDone = !!JSON.parse(localStorage.getItem('sp_progress') || '{}')[lesson.id];

  if (passed && !alreadyDone) {
    markLessonComplete(lesson.id);
    addXP(earned);
    const newBadges = checkBadges();
    newBadges.forEach(id => {
      const def = getBadgeDefs().find(b => b.id === id);
      if (def) _toast(`Badge unlocked: ${def.label} ${def.icon}`, 'xp', '🏆');
    });
    _toast(`+${earned} XP earned!`, 'xp', '⭐');
  }

  if (passed && pct === 100) spawnConfetti();

  const scoreCirc = 2 * Math.PI * 36;
  const scoreOffset = scoreCirc - (pct / 100) * scoreCirc;
  const ringColor = passed ? '#22c55e' : '#f44336';

  const content = document.getElementById('page-content');
  content.innerHTML = `
<div class="page">
  <div class="${passed ? 'result-card-pass' : 'result-card-fail'}" style="margin-bottom:20px;">
    <div class="result-score-ring">
      <svg width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="36" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="8"/>
        <circle cx="45" cy="45" r="36" fill="none"
          stroke="${ringColor}" stroke-width="8"
          stroke-dasharray="${scoreCirc.toFixed(1)}"
          stroke-dashoffset="${scoreOffset.toFixed(1)}"
          stroke-linecap="round"
          transform="rotate(-90 45 45)"/>
        <text x="45" y="49" text-anchor="middle" fill="#f1f5f9" font-size="16" font-weight="800" font-family="Outfit,sans-serif">${pct}%</text>
      </svg>
    </div>

    <div style="font-family:'Outfit',sans-serif;font-size:1.6rem;font-weight:800;margin-bottom:6px;color:${passed?'var(--gn)':'var(--rd)'};">
      ${passed ? (pct===100 ? '🏆 Perfect!' : '✅ Passed!') : '❌ Not Passed'}
    </div>
    <div style="font-size:.9rem;color:var(--w2);margin-bottom:18px;">
      ${_score} of ${total} correct — ${pct}%
    </div>

    <div class="passing-bar">
      <div class="passing-marker"></div>
      <div class="passing-bar-fill ${passed?'pass':'fail'}" style="width:${pct}%"></div>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:.7rem;color:var(--w3);margin-top:20px;">
      <span>0%</span>
      <span style="color:${passed?'var(--gn)':'var(--rd)'};font-weight:700;">Your score: ${pct}%</span>
      <span>100%</span>
    </div>

    ${passed ? `
    <div style="margin-top:16px;padding:10px 14px;background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.2);border-radius:var(--r);font-size:.82rem;color:var(--gn);">
      ✅ Lesson complete! ${earned > 0 ? `<strong>+${earned} XP</strong> earned.` : 'Already completed.'}
      ${mult > 1 ? `<span style="color:var(--g);"> 🔥 ${mult}× streak bonus!</span>` : ''}
    </div>` : `
    <div style="margin-top:16px;padding:10px 14px;background:rgba(244,67,54,.1);border:1px solid rgba(244,67,54,.2);border-radius:var(--r);font-size:.82rem;color:var(--rd);">
      ❌ You need <strong>75% or higher</strong> to pass. Review the lesson and try again.
    </div>`}
  </div>

  <div class="stats-grid" style="margin-bottom:18px;">
    <div class="stat-card">
      <div class="stat-num" style="color:${passed?'var(--gn)':'var(--rd)'};">${_score}/${total}</div>
      <div class="stat-label">Score</div>
    </div>
    <div class="stat-card">
      <div class="stat-num" style="color:var(--g);">${passed ? '+'+earned : '0'}</div>
      <div class="stat-label">XP Earned</div>
    </div>
  </div>

  ${passed ? `
  <button class="btn btn-primary btn-full btn-lg" style="margin-bottom:10px;" data-nav="learning">
    🎓 Continue Course
  </button>
  <button class="btn btn-ghost btn-full" data-nav="lesson" data-lesson="${lesson.id}">
    Review Lesson
  </button>` : `
  <button class="btn btn-primary btn-full btn-lg" style="margin-bottom:10px;" id="btn-retry">
    🔄 Retry Quiz
  </button>
  <button class="btn btn-ghost btn-full" data-nav="lesson" data-lesson="${lesson.id}">
    📖 Review Lesson First
  </button>`}
</div>`;

  if (passed) {
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => _navigate(el.dataset.nav, { lessonId: el.dataset.lesson ? +el.dataset.lesson : null }));
    });
  } else {
    document.getElementById('btn-retry')?.addEventListener('click', () => {
      _score = 0; _current = 0; _answered = false;
      renderQuestion(lesson, 0);
    });
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', () => _navigate(el.dataset.nav, { lessonId: el.dataset.lesson ? +el.dataset.lesson : null }));
    });
  }
}

function spawnConfetti() {
  const wrap = document.createElement('div');
  wrap.className = 'confetti-wrap';
  const colors = ['#7c5cfc','#00d4aa','#f5a623','#e040fb','#22c55e'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `left:${Math.random()*100}%;top:-10px;background:${colors[i%5]};border-radius:${Math.random()>.5?'50%':'2px'};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;animation-delay:${Math.random()*1.5}s;animation-duration:${1.5+Math.random()}s`;
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3500);
}
