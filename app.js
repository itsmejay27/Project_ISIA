import { renderHome } from './pages/home.js';
import { renderLearning } from './pages/learning.js';
import { renderLesson } from './pages/lesson.js';
import { renderQuiz, initQuiz } from './pages/quiz.js';
import { renderTranslate, initTranslate } from './pages/translate.js';
import { renderProgress } from './pages/progress.js';
import { updateStreak } from './utils/storage.js';
import { showToast } from './components/toast.js';

let currentPage = 'home';
let currentLessonId = null;

export function navigate(page, data = {}) {
  currentPage = page;
  if (data.lessonId) currentLessonId = data.lessonId;

  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  const content = document.getElementById('page-content');
  content.style.opacity = '0';
  content.style.transform = 'translateY(8px)';

  setTimeout(() => {
    if (page === 'home')      content.innerHTML = renderHome();
    else if (page === 'learning') content.innerHTML = renderLearning();
    else if (page === 'lesson')   content.innerHTML = renderLesson(currentLessonId);
    else if (page === 'quiz')     content.innerHTML = renderQuiz(currentLessonId);
    else if (page === 'translate') content.innerHTML = renderTranslate();
    else if (page === 'progress') content.innerHTML = renderProgress();

    content.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    content.style.opacity = '1';
    content.style.transform = 'translateY(0)';
    bindPageEvents(page);
    content.scrollTop = 0;
  }, 120);
}

function bindPageEvents(page) {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.nav, { lessonId: el.dataset.lesson ? +el.dataset.lesson : null }));
  });
  if (page === 'lesson') bindLessonEvents();
  if (page === 'quiz')   bindQuizEvents();
  if (page === 'translate') bindTranslateEvents();
}

function bindLessonEvents() {
  document.getElementById('btn-start-quiz')?.addEventListener('click', () => navigate('quiz'));
  document.getElementById('btn-back-learning')?.addEventListener('click', () => navigate('learning'));
}

function bindQuizEvents() {
  initQuiz(currentLessonId, navigate, showToast);
}

function bindTranslateEvents() {
  initTranslate(showToast);
}

// Boot
window.addEventListener('DOMContentLoaded', () => {
  updateStreak();
  const loading = document.getElementById('loading-screen');
  const app = document.getElementById('app');

  setTimeout(() => {
    loading.classList.add('fade-out');
    setTimeout(() => { loading.style.display = 'none'; app.style.display = 'flex'; navigate('home'); }, 500);
  }, 1900);

  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.page));
  });
});
