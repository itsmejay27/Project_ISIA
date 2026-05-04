import { translateText } from '../utils/translator.js';
import { saveFavorite, getFavorites, removeFavorite, awardBadge } from '../utils/storage.js';

let _toast;

const EXAMPLES = [
  'Hello my name is',
  'Kumusta',
  'Thank you',
  'Salamat',
  'Where is the restaurant',
  'Saan ang bahay',
  'I am happy to meet you',
  'Pakiusap tulong',
  'Good morning how are you',
];

export function renderTranslate() {
  const favs = getFavorites();
  return `
<div class="page">
  <div style="margin-bottom:20px;">
    <h1>🔄 <span class="gradient-text">Translate</span></h1>
    <p style="margin-top:6px;font-size:0.9rem;">Type or speak a phrase (English or Tagalog) to get step-by-step sign instructions.</p>
  </div>

  <div class="section">
    <div style="display:flex;gap:10px;align-items:flex-end;">
      <textarea id="translate-input" class="input-field" rows="3"
        placeholder="Type a word or phrase... e.g. 'Hello thank you' or 'Salamat'" style="flex:1;"></textarea>
      <button class="voice-btn" id="voice-btn" title="Voice input">🎙️</button>
    </div>
    <button class="btn btn-teal btn-full" style="margin-top:10px;" id="btn-translate">
      Translate to Signs →
    </button>
  </div>

  <div class="section">
    <div class="section-header"><span class="section-title">💡 Try These</span></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${EXAMPLES.map(e => `<button class="badge badge-purple example-chip" style="cursor:pointer;padding:6px 12px;font-size:0.8rem;" data-phrase="${e}">${e}</button>`).join('')}
    </div>
  </div>

  <div id="translate-results" style="display:none;" class="section">
    <div class="section-header">
      <span class="section-title">📋 Sign Breakdown</span>
      <button class="btn btn-ghost btn-sm" id="btn-save-phrase">💾 Save</button>
    </div>
    <div id="sign-cards"></div>
  </div>

  ${favs.length ? `
  <div class="section">
    <div class="section-header"><span class="section-title">⭐ Saved Phrases</span></div>
    <div id="favorites-list">
      ${favs.map(f => `
      <div class="card card-sm" style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
        <div style="flex:1;font-size:0.88rem;">${f}</div>
        <button class="btn btn-ghost btn-sm fav-translate" data-phrase="${f}">Sign it</button>
        <button class="btn btn-sm btn-icon fav-remove" data-phrase="${f}" style="color:var(--accent-red);background:none;border:none;cursor:pointer;font-size:1rem;">✕</button>
      </div>`).join('')}
    </div>
  </div>` : ''}

  <div class="section">
    <div class="card card-sm" style="border-color:rgba(245,158,11,0.2);">
      <div style="font-size:0.8rem;color:var(--accent-gold);font-weight:700;margin-bottom:6px;">⚠️ Note</div>
      <div style="font-size:0.82rem;color:var(--text-muted);">This tool provides instructional sign descriptions for learning purposes. For critical or professional interpretation, please consult a certified ASL interpreter.</div>
    </div>
  </div>
</div>`;
}

export function initTranslate(toast) {
  _toast = toast;
  let currentPhrase = '';

  const doTranslate = (text) => {
    if (!text.trim()) return;
    currentPhrase = text.trim();
    const results = translateText(text);
    const cards = document.getElementById('sign-cards');
    const wrap = document.getElementById('translate-results');

    if (!results.length) { _toast('No signs found. Try different words.', 'info', '🤔'); return; }
    wrap.style.display = 'block';
    cards.innerHTML = results.map(r => `
    <div class="sign-card">
      <div class="sign-word">${r.fingerspell ? '✋ ' : '🤟 '}${r.word.toUpperCase()}${r.fingerspell ? ' <span style="font-size:0.7rem;color:var(--text-muted);">(fingerspell)</span>' : ''}</div>
      <div class="sign-detail"><span class="sign-detail-key">Handshape</span><span class="sign-detail-val">${r.handshape}</span></div>
      <div class="sign-detail"><span class="sign-detail-key">Movement</span><span class="sign-detail-val">${r.movement}</span></div>
      ${r.expression ? `<div class="sign-detail"><span class="sign-detail-key">Expression</span><span class="sign-detail-val">${r.expression}</span></div>` : ''}
      ${r.posture ? `<div class="sign-detail"><span class="sign-detail-key">Posture</span><span class="sign-detail-val">${r.posture}</span></div>` : ''}
    </div>`).join('');

    // Track translate usage for badge
    const uses = (+localStorage.getItem('sp_translate_uses') || 0) + 1;
    localStorage.setItem('sp_translate_uses', uses);
    if (uses >= 5) {
      if (awardBadge('translator')) _toast('Badge unlocked: Translator 🔄', 'xp', '🏆');
    }
  };

  document.getElementById('btn-translate')?.addEventListener('click', () => {
    doTranslate(document.getElementById('translate-input').value);
  });

  document.getElementById('translate-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doTranslate(e.target.value); }
  });

  document.querySelectorAll('.example-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('translate-input').value = btn.dataset.phrase;
      doTranslate(btn.dataset.phrase);
    });
  });

  document.getElementById('btn-save-phrase')?.addEventListener('click', () => {
    if (currentPhrase) { saveFavorite(currentPhrase); _toast('Phrase saved!', 'success', '💾'); }
  });

  document.querySelectorAll('.fav-translate').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('translate-input').value = btn.dataset.phrase;
      doTranslate(btn.dataset.phrase);
    });
  });

  document.querySelectorAll('.fav-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFavorite(btn.dataset.phrase);
      btn.closest('.card')?.remove();
      _toast('Phrase removed', 'info', '🗑️');
    });
  });

  // Voice input
  const voiceBtn = document.getElementById('voice-btn');
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'en-US'; rec.interimResults = false;
    rec.onresult = e => {
      const t = e.results[0][0].transcript;
      document.getElementById('translate-input').value = t;
      voiceBtn.classList.remove('listening');
      doTranslate(t);
    };
    rec.onend = () => voiceBtn.classList.remove('listening');
    voiceBtn?.addEventListener('click', () => {
      voiceBtn.classList.add('listening');
      rec.start();
    });
  } else {
    voiceBtn?.addEventListener('click', () => _toast('Voice not supported in this browser', 'info', '🎙️'));
  }
}
