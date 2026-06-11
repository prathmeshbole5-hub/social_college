// UniVibe — Cozy Study Theme: Enhanced Screens & Helpers
// Loaded AFTER app.js — safely overrides renderers once DOM is ready

// ── Extend state with cozy properties ──────────────────────────
state.cozyAmbient = null;

// ── Helpers ────────────────────────────────────────────────────
function formatPomoTime(s) {
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

function generateCozyShelves() {
  const books = [
    { color: '#e2a980', height: 52, title: 'Algorithms',      done: true  },
    { color: '#4e6e58', height: 64, title: 'Data Structures',  done: true  },
    { color: '#827055', height: 48, title: 'Calculus',         done: true  },
    { color: '#c4a882', height: 58, title: 'Linear Algebra',   done: true  },
    { color: '#a07860', height: 44, title: 'Physics',          done: true  },
    { color: '#4e6e58', height: 60, title: 'Chemistry',        done: true  },
    { color: '#d4c4a0', height: 56, title: 'English Lit',      done: false },
    { color: '#c8b89a', height: 50, title: 'History',          done: false },
    { color: '#c4c4c4', height: 54, title: 'Ethics',           done: false },
    { color: '#b8b8b8', height: 46, title: 'Statistics',       done: false },
    { color: '#acacac', height: 62, title: 'ML Basics',        done: false },
    { color: '#a0a0a0', height: 48, title: 'AI Foundations',   done: false }
  ];
  return books.map(b => `
    <div class="cozy-book" title="${b.title}"
      style="height:${b.height}px; background:${b.color}; opacity:${b.done ? 1 : 0.32};"
      onclick="showCozyToast('${b.done ? '✅' : '📖'} ${b.title}')">
      <div class="cozy-book-spine"></div>
    </div>`).join('');
}

function selectCozyAmbient(type, el) {
  triggerHaptic();
  state.cozyAmbient = state.cozyAmbient === type ? null : type;
  document.querySelectorAll('.cozy-ambient-btn').forEach(b => b.classList.remove('active-ambient'));
  if (state.cozyAmbient && el) el.classList.add('active-ambient');

  // Rain drops
  const overlay = document.querySelector('.rain-overlay');
  if (overlay) {
    overlay.innerHTML = '';
    if (state.cozyAmbient === 'rain') {
      overlay.classList.add('raining');
      for (let i = 0; i < 28; i++) {
        const d = document.createElement('div');
        d.className = 'rain-drop';
        d.style.left            = `${Math.random() * 100}%`;
        d.style.height          = `${Math.random() * 15 + 8}px`;
        d.style.animationDuration  = `${(Math.random() * 0.7 + 0.35).toFixed(2)}s`;
        d.style.animationDelay     = `${(Math.random() * 1.2).toFixed(2)}s`;
        overlay.appendChild(d);
      }
    } else {
      overlay.classList.remove('raining');
    }
  }

  const labels = {
    rain:    '🌧️ Rainy Window playing…',
    cafe:    '☕ Café ambiance on…',
    fire:    '🔥 Fireplace crackling…',
    library: '📚 Quiet library mode…'
  };
  showCozyToast(state.cozyAmbient ? labels[state.cozyAmbient] : 'Ambient sound off.');
}

function showCozyToast(msg) {
  let t = document.getElementById('cozy-toast-el');
  if (!t) {
    t = document.createElement('div');
    t.id = 'cozy-toast-el';
    t.className = 'cozy-toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._cozyToastTimer);
  window._cozyToastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function selectMood(el) {
  document.querySelectorAll('.cozy-mood-emoji').forEach(e => e.classList.remove('selected-mood'));
  el.classList.add('selected-mood');
  triggerHaptic();
  const map = { '😌':'Calm & focused today!', '🤓':'Full study mode! 📚', '😴':'Need more coffee…', '😤':'Feeling determined!', '🥰':'Loving campus life!' };
  showCozyToast(map[el.textContent] || 'Mood logged ✨');
  updateXP(5);
}

// ── Keep SVG arc in sync with timer ────────────────────────────
setInterval(() => {
  if (state.activeTheme !== 'cozy_study') return;
  const circle = document.getElementById('cozy-pomo-circle');
  if (!circle) return;
  const C = 2 * Math.PI * 52;
  circle.setAttribute('stroke-dashoffset', (C * (1 - state.timerSeconds / 1500)).toFixed(1));
}, 1000);

// ── Cozy Home Feed ─────────────────────────────────────────────
function COZY_HOME_FEED() {
  return `<div>
    <div class="cozy-top-bar">
      <div>
        <div class="cozy-greeting">Good morning ☀️</div>
        <div style="font-size:.7rem;color:var(--text-muted);font-style:italic;">Ready to study well today?</div>
      </div>
      <div style="display:flex;align-items:flex-end;gap:8px;">
        <div class="cozy-plant-widget" style="height:44px;width:34px;"><span class="cozy-plant-emoji">🌱</span></div>
        <div class="cozy-candle" style="margin-bottom:6px;">
          <div class="cozy-candle-flame"></div>
          <div class="cozy-candle-body"></div>
        </div>
      </div>
    </div>

    <div class="cozy-weather-widget" style="margin-bottom:12px;">
      <div class="cozy-weather-icon">🌤️</div>
      <div class="cozy-weather-info">
        <div class="cozy-weather-temp">22°C &nbsp;·&nbsp; Partly Cloudy</div>
        <div class="cozy-weather-desc">Perfect day to stay in and focus 🍃</div>
      </div>
      <span class="cozy-date-badge">Wed, Jun 11</span>
    </div>

    <div class="cozy-focus-banner">
      <div>
        <div class="cozy-focus-text">🍃 Session: <em>Algorithms Revision</em></div>
        <div style="font-size:.62rem;color:rgba(255,255,255,.75);margin-top:2px;">Focus Score: 87% &nbsp;·&nbsp; 3.5 hrs today</div>
      </div>
      <button class="cozy-focus-cta" onclick="navigateTo('study_group')">Open Timer</button>
    </div>

    <div class="cozy-quote-card">
      <div class="cozy-quote-text">"An investment in knowledge pays the best interest."</div>
      <div class="cozy-quote-author">— Benjamin Franklin</div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">📔</span></div>

    <div class="cozy-journal-card" style="margin-bottom:12px;position:relative;">
      <div class="cozy-journal-lines"></div>
      <div class="cozy-journal-title" style="position:relative;z-index:1;">How are you feeling today?</div>
      <div class="cozy-mood-emojis" style="position:relative;z-index:1;">
        <span class="cozy-mood-emoji selected-mood" onclick="selectMood(this)">😌</span>
        <span class="cozy-mood-emoji" onclick="selectMood(this)">🤓</span>
        <span class="cozy-mood-emoji" onclick="selectMood(this)">😴</span>
        <span class="cozy-mood-emoji" onclick="selectMood(this)">😤</span>
        <span class="cozy-mood-emoji" onclick="selectMood(this)">🥰</span>
      </div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">📚</span></div>

    <div class="home-bento-layout">
      <div class="app-card bento-full" onclick="navigateTo('study_group')">
        <div class="card-subtitle" style="font-family:'Playfair Display',serif;font-style:italic;">Pomodoro Timer</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <span style="font-family:'Playfair Display',serif;font-size:1.5rem;font-weight:700;display:block;">${formatPomoTime(state.timerSeconds)}</span>
            <span style="font-size:.7rem;color:var(--text-muted);">${state.isTimerRunning ? '⏱ Session running…' : 'No session active'}</span>
          </div>
          <span style="font-size:2rem;">⏰</span>
        </div>
      </div>
      <div class="app-card" onclick="navigateTo('music')">
        <div class="card-subtitle" style="font-style:italic;">Now Playing</div>
        <div style="font-size:1.3rem;margin-bottom:3px;">🎵</div>
        <p style="font-size:.72rem;font-weight:600;font-family:'Playfair Display',serif;">Mac DeMarco</p>
      </div>
      <div class="app-card" onclick="navigateTo('leaderboard')">
        <div class="card-subtitle" style="font-style:italic;">Streak</div>
        <div style="font-size:1.3rem;margin-bottom:3px;">🔥</div>
        <p style="font-size:.72rem;font-weight:600;font-family:'Playfair Display',serif;">${state.streak} Days</p>
      </div>
      <div class="app-card bento-full" onclick="navigateTo('ai_match')">
        <div class="card-subtitle" style="font-style:italic;">Study Match</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h4 style="font-family:'Playfair Display',serif;font-size:.88rem;">Alex wants to study together</h4>
            <p style="font-size:.7rem;color:var(--text-muted);margin-top:3px;">Algorithms · Library Floor 3</p>
          </div>
          <span style="font-size:1.5rem;">🌿</span>
        </div>
      </div>
      <div class="app-card bento-full" onclick="navigateTo('discover')">
        <div class="card-subtitle" style="font-style:italic;">Tonight's Event</div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h4 style="font-family:'Playfair Display',serif;font-size:.88rem;">Lofi Study Session</h4>
            <p style="font-size:.7rem;color:var(--text-muted);margin-top:3px;">Library Lounge · 8 pm · 28 RSVPs</p>
          </div>
          <span style="font-size:1.5rem;">📚</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ── Cozy Study Group Screen ────────────────────────────────────
function COZY_STUDY_SCREEN() {
  const C = 2 * Math.PI * 52;
  const dashOffset = (C * (1 - state.timerSeconds / 1500)).toFixed(1);
  return `<div>
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px;">
      <div>
        <h3 style="font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;margin-bottom:3px;">Study Den 🌿</h3>
        <p style="color:var(--text-muted);font-size:.7rem;font-style:italic;">Your quiet corner on campus.</p>
      </div>
      <div style="display:flex;gap:8px;align-items:flex-end;">
        <div class="cozy-candle">
          <div class="cozy-candle-flame"></div>
          <div class="cozy-candle-body"></div>
          <span class="cozy-candle-label">Focus</span>
        </div>
        <div class="cozy-steam-cup">
          <div class="cozy-steam-container">
            <div class="cozy-steam"></div><div class="cozy-steam"></div><div class="cozy-steam"></div>
          </div>
          <div class="cozy-cup-emoji">☕</div>
        </div>
      </div>
    </div>

    <div class="cozy-stats-grid">
      <div class="cozy-stat-box"><span class="cozy-stat-value">3.5h</span><span class="cozy-stat-label">Today's Focus</span></div>
      <div class="cozy-stat-box"><span class="cozy-stat-value">4</span><span class="cozy-stat-label">Sessions Done</span></div>
      <div class="cozy-stat-box"><span class="cozy-stat-value">87%</span><span class="cozy-stat-label">Focus Score</span></div>
      <div class="cozy-stat-box"><span class="cozy-stat-value">🔥 ${state.streak}</span><span class="cozy-stat-label">Day Streak</span></div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">⏱</span></div>

    <div class="app-card" style="text-align:center;padding:14px;">
      <div class="card-subtitle" style="font-family:'Playfair Display',serif;font-style:italic;margin-bottom:6px;">Focus Session</div>
      <div class="cozy-pomo-enhanced">
        <svg class="cozy-pomo-svg" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="cozyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   style="stop-color:#4e6e58;stop-opacity:1"/>
              <stop offset="100%" style="stop-color:#e2a980;stop-opacity:1"/>
            </linearGradient>
          </defs>
          <circle class="cozy-pomo-track"    cx="60" cy="60" r="52"/>
          <circle class="cozy-pomo-progress" cx="60" cy="60" r="52"
            stroke-dasharray="${C.toFixed(1)}"
            stroke-dashoffset="${dashOffset}"
            id="cozy-pomo-circle"/>
        </svg>
        <div class="cozy-pomo-center">
          <span class="cozy-pomo-time-text" id="pomo-timer-display">${formatPomoTime(state.timerSeconds)}</span>
          <span class="cozy-pomo-session-label">of 25:00</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;justify-content:center;margin-top:8px;">
        <button class="app-btn" style="padding:8px 20px;font-size:.78rem;font-family:'Playfair Display',serif;" id="pomo-start-btn" onclick="togglePomodoro()">${state.isTimerRunning ? '⏸ Pause' : '▶ Begin Focus'}</button>
        <button class="app-btn-secondary" style="padding:8px 12px;font-size:.78rem;" onclick="resetPomodoro()">Reset</button>
      </div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">🎵</span></div>

    <div class="app-card" style="padding:12px;position:relative;overflow:hidden;">
      <div class="cozy-journal-title" style="margin-bottom:8px;">Ambient Soundscape</div>
      <div class="rain-overlay" id="rain-overlay"></div>
      <div class="cozy-ambient-grid" style="position:relative;z-index:1;">
        <div class="cozy-ambient-btn ${state.cozyAmbient==='rain'?'active-ambient':''}" onclick="selectCozyAmbient('rain',this)">
          <span class="ambient-icon">🌧️</span><span class="ambient-label">Rainy Window</span>
        </div>
        <div class="cozy-ambient-btn ${state.cozyAmbient==='cafe'?'active-ambient':''}" onclick="selectCozyAmbient('cafe',this)">
          <span class="ambient-icon">☕</span><span class="ambient-label">Busy Café</span>
        </div>
        <div class="cozy-ambient-btn ${state.cozyAmbient==='fire'?'active-ambient':''}" onclick="selectCozyAmbient('fire',this)">
          <span class="ambient-icon">🔥</span><span class="ambient-label">Fireplace</span>
        </div>
        <div class="cozy-ambient-btn ${state.cozyAmbient==='library'?'active-ambient':''}" onclick="selectCozyAmbient('library',this)">
          <span class="ambient-icon">📚</span><span class="ambient-label">Quiet Library</span>
        </div>
      </div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">🌿</span></div>

    <div class="app-card" style="padding:12px;">
      <div class="cozy-journal-title" style="margin-bottom:8px;">Study Buddies Online</div>
      <div class="cozy-desk-scene">
        <div class="cozy-desk-avatars">
          <div class="cozy-desk-avatar">
            <div class="cozy-avatar-face">AC</div>
            <span class="cozy-avatar-status">Focusing ☕</span>
          </div>
          <div class="cozy-desk-avatar">
            <div class="cozy-avatar-face" style="background:linear-gradient(135deg,#4e6e58,#2d2a26);">PN</div>
            <span class="cozy-avatar-status">On break 🌿</span>
          </div>
          <div class="cozy-desk-avatar">
            <div class="cozy-avatar-face" style="background:linear-gradient(135deg,#827055,#4e6e58);">TK</div>
            <span class="cozy-avatar-status">Writing 📝</span>
          </div>
        </div>
        <div class="cozy-desk-line"></div>
        <div class="cozy-desk-items">📖 ✏️ ☕ 📐 🎧</div>
      </div>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">📖</span></div>

    <div class="app-card" style="padding:12px;">
      <div class="cozy-journal-title" style="margin-bottom:8px;">Reading Progress — This Semester</div>
      <div class="cozy-bookshelf">${generateCozyShelves()}</div>
      <p style="font-size:.65rem;color:var(--text-muted);margin-top:8px;text-align:center;font-style:italic;">6 of 12 readings completed · Click a book to preview</p>
    </div>

    <div class="cozy-divider"><span class="cozy-divider-icon">🎶</span></div>

    <div class="app-card" style="padding:12px;margin-bottom:0;">
      <div class="cozy-journal-title" style="margin-bottom:8px;">Lofi Study Playlist</div>
      <div class="cozy-track-list">
        <div class="cozy-track-item playing" onclick="triggerHaptic()">
          <div class="cozy-track-artwork">🎵</div>
          <div class="cozy-track-info">
            <span class="cozy-track-name">Chamber of Reflection</span>
            <span class="cozy-track-artist">Mac DeMarco</span>
          </div>
          <span class="cozy-track-duration">3:47</span>
        </div>
        <div class="cozy-track-item" onclick="triggerHaptic()">
          <div class="cozy-track-artwork" style="background:linear-gradient(135deg,#4e6e58,#827055);">🌿</div>
          <div class="cozy-track-info">
            <span class="cozy-track-name">Coffee Shop Dreams</span>
            <span class="cozy-track-artist">Lofi Fruits Music</span>
          </div>
          <span class="cozy-track-duration">4:12</span>
        </div>
        <div class="cozy-track-item" onclick="triggerHaptic()">
          <div class="cozy-track-artwork" style="background:linear-gradient(135deg,#e2a980,#827055);">📚</div>
          <div class="cozy-track-info">
            <span class="cozy-track-name">Rainy Library Vibes</span>
            <span class="cozy-track-artist">Chillhop Music</span>
          </div>
          <span class="cozy-track-duration">5:03</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ── Override renderers after app.js has loaded ─────────────────
const _origStudyGroup = SCREEN_RENDERERS.study_group;
const _origHomeFeed   = SCREEN_RENDERERS.home_feed;

SCREEN_RENDERERS.study_group = function () {
  return state.activeTheme === 'cozy_study' ? COZY_STUDY_SCREEN() : _origStudyGroup();
};

SCREEN_RENDERERS.home_feed = function () {
  return state.activeTheme === 'cozy_study' ? COZY_HOME_FEED() : _origHomeFeed();
};
