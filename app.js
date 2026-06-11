// Gen Z University Social Platform - Interactive UI/UX App Engine

// Application State
const state = {
  activeTheme: "aurora_glass",
  activeScreen: "splash",
  xp: 340,
  streak: 5,
  quizAnswers: 0,
  isTimerRunning: false,
  timerSeconds: 1500, // 25:00
  timerId: null,
  chatMessages: [
    { sender: "received", text: "Yo! Saw we both listen to Mac DeMarco.", time: "10:24 AM" },
    { sender: "received", text: "Wanna study for the midterm at the cafe?", time: "10:25 AM" },
    { sender: "sent", text: "Totally down! I have class till 3.", time: "10:26 AM" }
  ],
  selectedInterests: ["Gaming", "Coding", "Lofi Music"],
  customGlow: 15,
  customBorders: 1
};

// Mock Database
const MOCK_DATA = {
  matches: [
    { name: "Alex Chen", pct: 94, major: "Computer Science", music: "Indie Rock, Synthwave", hobby: "Valorant, Cafe Hopping", energy: "Chill / Creative", avatar: "AC" },
    { name: "Priya Nair", pct: 88, major: "Bio-Engineering", music: "Lofi, Indie Pop", hobby: "Sketching, Greenhouses", energy: "Warm / Dedicated", avatar: "PN" },
    { name: "Tyler Kim", pct: 82, major: "Finance & Film", music: "Hip-Hop, Jazz Rap", hobby: "Film Editing, Chess", energy: "Dynamic / Ambitious", avatar: "TK" }
  ],
  events: [
    { title: "Neon Hackathon 2026", date: "Friday, 6 PM", loc: "Tech Center Hall", rsvps: 142, icon: "💻" },
    { title: "Lofi Study Session", date: "Today, 4 PM", loc: "Cozy Library Lounge", rsvps: 28, icon: "📚" },
    { title: "Indie Music Night", date: "Saturday, 8 PM", loc: "The Campus Quad", rsvps: 89, icon: "🎵" }
  ],
  leaderboard: [
    { rank: 1, name: "Lucas Vance", xp: 1250, streak: 21, badge: "⚡ Study God" },
    { rank: 2, name: "Priya Nair", xp: 1120, streak: 14, badge: "🌸 Creator" },
    { rank: 3, name: "Marcus Aurelius", xp: 980, streak: 12, badge: "🏛️ Philosopher" },
    { rank: 4, name: "You (Developer)", xp: 340, streak: 5, badge: "💻 UI Wizard" },
    { rank: 5, name: "Chloe Dupont", xp: 310, streak: 4, badge: "🎨 Artist" }
  ],
  notifications: [
    { text: "Alex Chen matched with you! Say hello.", type: "match", time: "2m ago" },
    { text: "Lofi Study Session starts in 30 minutes.", type: "event", time: "10m ago" },
    { text: "Your streak is safe! Logged in 5 days in a row.", type: "streak", time: "1h ago" }
  ]
};

// Dynamic Screen Renderers
const SCREEN_RENDERERS = {
  splash: () => `
    <div class="splash-view">
      <div class="splash-logo-container">U</div>
      <h2 style="font-family: var(--font-family-heading); margin-bottom: 8px;">UNIVIBE</h2>
      <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 30px;">The Gen Z Campus Social OS</p>
      <button class="app-btn" onclick="navigateTo('login')">
        Enter Workspace <span style="font-size:1.1rem;">⚡</span>
      </button>
    </div>
  `,

  login: () => `
    <div class="login-view">
      <h3 class="card-title" style="font-size: 1.3rem; margin-bottom: 8px;">Claim Your Vibe</h3>
      <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 24px;">Authentic campus networking. No filters.</p>
      
      <div class="form-group">
        <label class="spec-label" style="margin-bottom: 6px; display:block;">University Email</label>
        <input type="email" class="app-input" placeholder="student@university.edu" value="dev@mit.edu">
      </div>
      
      <div class="form-group">
        <label class="spec-label" style="margin-bottom: 6px; display:block;">Password</label>
        <input type="password" class="app-input" placeholder="••••••••" value="password123">
      </div>

      <div class="biometric-sim" onclick="simulateBiometricLogin()">
        <span style="font-size: 2.2rem; display:block; margin-bottom: 8px;">🎯</span>
        <span style="font-size: 0.75rem;">Simulate Biometric Scan (TouchID)</span>
      </div>

      <button class="app-btn" style="width: 100%; margin-top: 10px;" onclick="navigateTo('onboarding')">
        Log In
      </button>
    </div>
  `,

  onboarding: () => `
    <div>
      <div class="onboarding-steps">
        <div class="onboarding-dot active"></div>
        <div class="onboarding-dot active"></div>
        <div class="onboarding-dot"></div>
      </div>
      <h3 class="card-title" style="margin-bottom: 6px;">Setup Your Vibe Card</h3>
      <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 16px;">What makes you tick on campus?</p>
      
      <div class="app-card">
        <div class="card-subtitle">Communication Style</div>
        <div class="chip-grid">
          <div class="app-chip selected" onclick="toggleChip(this)">Text heavy</div>
          <div class="app-chip" onclick="toggleChip(this)">Meme poster</div>
          <div class="app-chip selected" onclick="toggleChip(this)">Voice rooms</div>
          <div class="app-chip" onclick="toggleChip(this)">In-person only</div>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Select Interests</div>
        <div class="chip-grid">
          <div class="app-chip selected" onclick="toggleChip(this)">Coding</div>
          <div class="app-chip selected" onclick="toggleChip(this)">Gaming</div>
          <div class="app-chip" onclick="toggleChip(this)">Hackathons</div>
          <div class="app-chip selected" onclick="toggleChip(this)">Lofi Music</div>
          <div class="app-chip" onclick="toggleChip(this)">Film Editing</div>
          <div class="app-chip" onclick="toggleChip(this)">Chess</div>
          <div class="app-chip" onclick="toggleChip(this)">Sports</div>
        </div>
      </div>

      <button class="app-btn" style="width: 100%; margin-top: 10px;" onclick="navigateTo('quiz')">
        Continue to Quiz ⚡
      </button>
    </div>
  `,

  quiz: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 4px;">Personality Quiz</h3>
      <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 12px;">Swipe to reveal your match archetype.</p>
      
      <div class="quiz-deck">
        <div class="quiz-card" id="quiz-card-1">
          <div>
            <div class="app-badge primary">Q1. Study Habits</div>
            <h4 style="margin-top: 14px; font-family: var(--font-family-heading); line-height:1.35;">I do my best work in quiet library corners late at night.</h4>
          </div>
          <div style="display:flex; gap: 8px;">
            <button class="app-btn-secondary" style="flex:1;" onclick="swipeQuizCard('left')">Disagree</button>
            <button class="app-btn" style="flex:1;" onclick="swipeQuizCard('right')">Agree</button>
          </div>
        </div>
        <div class="quiz-card" style="transform: translateZ(-20px) translateY(8px) scale(0.95); opacity: 0.8; z-index: 2;">
          <div>
            <div class="app-badge primary">Q2. Social Energy</div>
            <h4 style="margin-top: 14px; font-family: var(--font-family-heading);">I prefer cozy group chats over massive discord servers.</h4>
          </div>
          <div style="display:flex; gap: 8px;">
            <button class="app-btn-secondary" style="flex:1;">Disagree</button>
            <button class="app-btn" style="flex:1;">Agree</button>
          </div>
        </div>
      </div>

      <p style="text-align:center; color: var(--text-muted); font-size: 0.75rem;">Completed: <span id="quiz-progress-text">${state.quizAnswers}</span>/3</p>
    </div>
  `,

  home_feed: () => {
    const stories = [
      { name: "Me", char: "M", border: true },
      { name: "Alex", char: "AC", border: true },
      { name: "Priya", char: "PN", border: true },
      { name: "Tyler", char: "TK", border: false },
      { name: "Chloe", char: "CD", border: false }
    ];
    
    return `
      <div>
        <!-- Stories Strip -->
        <div class="stories-strip">
          ${stories.map(s => `
            <div class="story-circle" style="background: ${s.border ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))' : '#475569'};">
              <div class="story-circle-inner">${s.char}</div>
            </div>
          `).join('')}
        </div>

        <h3 class="card-title" style="margin-bottom: 12px;">For You</h3>

        <!-- Bento Layout Feed -->
        <div class="home-bento-layout">
          
          <div class="app-card bento-full" onclick="navigateTo('ai_match')">
            <div class="card-subtitle">AI Recommendation</div>
            <h4 style="margin-bottom: 6px; font-family: var(--font-family-heading);">New Match: Alex Chen</h4>
            <p style="font-size: 0.8rem; color: var(--text-muted);">94% compatibility score. Shared interests in coding & lofi tracks.</p>
            <div style="margin-top: 12px; display:flex; justify-content:space-between; align-items:center;">
              <span class="app-badge primary">View compatibility</span>
              <span style="font-size: 1.1rem;">🔥</span>
            </div>
          </div>

          <div class="app-card" onclick="navigateTo('music')">
            <div class="card-subtitle">Vibe Sync</div>
            <div style="font-size: 1.2rem; margin-bottom: 4px;">🎵 Live</div>
            <p style="font-size: 0.75rem; font-weight:600;">Mac DeMarco</p>
            <p style="font-size: 0.65rem; color: var(--text-muted);">Chamber of Reflection</p>
          </div>

          <div class="app-card" onclick="navigateTo('leaderboard')">
            <div class="card-subtitle">Streaks</div>
            <div style="font-size: 1.3rem; margin-bottom: 4px;">🔥 5 Days</div>
            <p style="font-size: 0.7rem; color: var(--text-muted);">Rank #4 on campus. Tap to view scoreboard.</p>
          </div>

          <div class="app-card bento-full" onclick="navigateTo('events')">
            <div class="card-subtitle">Reminders</div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <h4 style="font-size: 0.85rem; font-family: var(--font-family-heading);">Neon Hackathon 2026</h4>
                <p style="font-size: 0.75rem; color: var(--text-muted);">Friday, 6:00 PM • Tech Hall</p>
              </div>
              <span style="font-size: 1.5rem;">💻</span>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  discover: () => `
    <div>
      <div class="search-bar-container">
        <span class="search-icon">🔍</span>
        <input type="text" class="app-input search-input" placeholder="Search squads, clubs, study rooms..." onclick="navigateTo('search')">
      </div>

      <div class="chip-grid" style="margin-bottom: 16px;">
        <div class="app-chip selected">All</div>
        <div class="app-chip" onclick="navigateTo('study_group')">Study Rooms</div>
        <div class="app-chip" onclick="navigateTo('clubs')">Clubs</div>
        <div class="app-chip" onclick="navigateTo('events')">Hackathons</div>
      </div>

      <h4 class="card-title" style="margin-bottom: 10px;">Trending Squads</h4>

      <div class="app-card">
        <div style="display:flex; justify-content:space-between;">
          <h4 style="font-size:0.9rem; font-family: var(--font-family-heading);">Valorant & Coffee</h4>
          <span class="app-badge primary">Gaming</span>
        </div>
        <p style="font-size:0.75rem; color:var(--text-muted); margin: 6px 0 10px 0;">Looking for a solid 5th member to push to Diamond. Chill vibes only.</p>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="avatar-stack">
            <div class="app-avatar">AC</div>
            <div class="app-avatar">TK</div>
            <div class="app-avatar">PN</div>
          </div>
          <button class="app-btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;" onclick="triggerConfetti()">Request Join</button>
        </div>
      </div>

      <div class="app-card">
        <div style="display:flex; justify-content:space-between;">
          <h4 style="font-size:0.9rem; font-family: var(--font-family-heading);">Generative AI Hackers</h4>
          <span class="app-badge primary">Coding</span>
        </div>
        <p style="font-size:0.75rem; color:var(--text-muted); margin: 6px 0 10px 0;">Building an AI scheduler for students. Needs a frontend developer.</p>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="avatar-stack">
            <div class="app-avatar">CD</div>
            <div class="app-avatar">TK</div>
          </div>
          <button class="app-btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;" onclick="triggerConfetti()">Request Join</button>
        </div>
      </div>
    </div>
  `,

  ai_match: () => {
    const bestMatch = MOCK_DATA.matches[0];
    return `
      <div style="text-align:center;">
        <h3 class="card-title">AI Compatibility</h3>
        <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 12px;">Next-gen match engine analyzing speech and habits.</p>

        <div class="match-ring-outer">
          <div class="match-ring-inner">
            <div class="match-percentage">${bestMatch.pct}%</div>
          </div>
        </div>

        <div class="app-card" style="text-align:left; margin-top: 16px;">
          <div style="display:flex; gap: 12px; align-items:center; margin-bottom:12px;">
            <div class="app-avatar large">${bestMatch.avatar}</div>
            <div>
              <h4 style="font-family: var(--font-family-heading);">${bestMatch.name}</h4>
              <p style="font-size: 0.75rem; color: var(--accent-color); font-weight:600;">${bestMatch.major}</p>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap: 6px; font-size: 0.75rem; border-top: 1px solid rgba(255,255,255,0.06); padding-top:10px;">
            <div><strong>Music overlap:</strong> ${bestMatch.music}</div>
            <div><strong>Interests:</strong> ${bestMatch.hobby}</div>
            <div><strong>Communication energy:</strong> ${bestMatch.energy}</div>
          </div>
        </div>

        <div style="display:flex; gap: 10px; margin-top: 16px;">
          <button class="app-btn-secondary" style="flex:1;" onclick="navigateTo('swipe')">Skip</button>
          <button class="app-btn" style="flex:1;" onclick="navigateTo('chat')">Chat Now 💬</button>
        </div>
      </div>
    `;
  },

  swipe: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 4px;">Student Discovery</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 16px;">Swipe right to connect, left to skip.</p>

      <div class="quiz-deck" style="height: 360px;">
        <div class="quiz-card" id="swipe-card-1" style="padding: 20px;">
          <div style="text-align:center;">
            <div class="app-avatar large" style="margin: 0 auto 12px auto;">PN</div>
            <h4 style="font-family: var(--font-family-heading); font-size:1.1rem; margin-bottom: 4px;">Priya Nair</h4>
            <p style="color:var(--accent-color); font-size: 0.75rem; font-weight:600; margin-bottom: 14px;">Bio-Engineering • Senior</p>
            
            <div style="text-align:left; font-size:0.75rem; color:var(--text-muted); margin-bottom: 12px;">
              "Spent last night building a microfluidic chip. Currently searching for a Valorant squad member who plays supportive roles."
            </div>
            
            <div class="chip-grid" style="justify-content:center;">
              <span class="app-badge primary">Lofi Music</span>
              <span class="app-badge primary">Sketching</span>
            </div>
          </div>

          <div style="display:flex; gap: 10px; margin-top: 14px;">
            <button class="app-btn-secondary" style="flex:1; padding: 10px;" onclick="swipeDiscoveryCard('left')">❌ Skip</button>
            <button class="app-btn" style="flex:1; padding: 10px;" onclick="swipeDiscoveryCard('right')">🔥 Connect</button>
          </div>
        </div>
      </div>
    </div>
  `,

  profile: () => `
    <div>
      <div style="text-align:center; margin-bottom: 18px;">
        <div class="app-avatar large" style="margin: 0 auto 12px auto; background: var(--primary-color);">ME</div>
        <h3 style="font-family: var(--font-family-heading); margin-bottom: 4px;">You (Developer)</h3>
        <p style="color:var(--text-muted); font-size:0.75rem;">Level 12 UI Wizard</p>
      </div>

      <div class="app-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px;">
          <span class="card-subtitle" style="margin-bottom:0;">XP Level Progress</span>
          <span style="font-size:0.75rem; font-weight:600;">${state.xp} / 500 XP</span>
        </div>
        <div class="app-progress-bar">
          <div class="app-progress-fill" style="width: 68%;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top: 12px; font-size: 0.75rem;">
          <span>🔥 Streak: <strong>${state.streak} days</strong></span>
          <span>🏆 Badges: <strong>3 unlocked</strong></span>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Badge Showcase</div>
        <div class="chip-grid">
          <span class="app-badge primary">⚡ Code Ninja</span>
          <span class="app-badge primary">🔥 Streak King</span>
          <span class="app-badge primary">🎧 Audiophile</span>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Joined Communities</div>
        <div style="display:flex; gap: 8px; flex-direction:column; font-size: 0.8rem;">
          <div style="display:flex; justify-content:space-between;" onclick="navigateTo('community')">
            <span>💻 Computer Science Union</span>
            <span>#general</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span>🕹️ Gaming Society</span>
            <span>#lobby</span>
          </div>
        </div>
      </div>
    </div>
  `,

  chat: () => `
    <div style="display:flex; flex-direction:column; height: 490px;">
      <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.06); margin-bottom:12px;">
        <div style="display:flex; gap: 8px; align-items:center;">
          <div class="app-avatar">AC</div>
          <div>
            <h4 style="font-family: var(--font-family-heading); font-size:0.85rem;">Alex Chen</h4>
            <p style="font-size:0.65rem; color:var(--accent-color);">Active 5m ago</p>
          </div>
        </div>
        <span style="font-size:1.1rem; cursor:pointer;" onclick="navigateTo('music')">🎵</span>
      </div>

      <!-- Messages Stream -->
      <div class="chat-bubbles-container" id="chat-container">
        ${state.chatMessages.map(m => `
          <div class="chat-bubble ${m.sender}">
            ${m.text}
            <div class="chat-bubble-info">${m.time}</div>
          </div>
        `).join('')}
        
        <div class="typing-indicator" id="chat-typing" style="display:none;">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>

      <!-- Quick reaction bar -->
      <div style="display:flex; gap:6px; margin-bottom: 8px; justify-content:center;">
        <span style="font-size: 1.1rem; cursor:pointer;" onclick="sendQuickReaction('🔥')">🔥</span>
        <span style="font-size: 1.1rem; cursor:pointer;" onclick="sendQuickReaction('💯')">💯</span>
        <span style="font-size: 1.1rem; cursor:pointer;" onclick="sendQuickReaction('💻')">💻</span>
        <span style="font-size: 1.1rem; cursor:pointer;" onclick="sendQuickReaction('😂')">😂</span>
      </div>

      <!-- Chat input -->
      <div class="chat-input-bar">
        <input type="text" class="app-input" id="chat-input-field" placeholder="Type message..." style="margin-bottom:0;" onkeypress="handleChatKeyPress(event)">
        <button class="app-btn" style="padding: 10px 14px;" onclick="sendChatMessage()">Send</button>
      </div>
    </div>
  `,

  community: () => `
    <div class="community-grid-split">
      <!-- Servers list -->
      <div class="community-sidebar">
        <div class="community-server-icon active">CS</div>
        <div class="community-server-icon" onclick="triggerHaptic()">GM</div>
        <div class="community-server-icon" onclick="triggerHaptic()">MU</div>
        <div class="community-server-icon" onclick="triggerHaptic()">+</div>
      </div>

      <!-- Channels & chat preview -->
      <div style="display:flex; flex-direction:column; justify-content:space-between; height: 100%;">
        <div>
          <h4 style="font-family: var(--font-family-heading); font-size: 0.9rem; margin-bottom: 10px;">Computer Science Union</h4>
          
          <div class="channel-list">
            <div class="channel-row active"># announcements</div>
            <div class="channel-row" onclick="triggerHaptic()"># study-squad</div>
            <div class="channel-row" onclick="triggerHaptic()"># coding-memes</div>
            <div class="channel-row" onclick="triggerHaptic()"># hackathon-recruitment</div>
          </div>

          <div class="app-card" style="margin-top: 16px; padding: 10px;">
            <div class="card-subtitle">Active Voice Rooms</div>
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <span style="font-size:0.75rem; font-weight:600;">🎙️ Lounge Room</span>
              <span class="app-badge primary">Join</span>
            </div>
            <div class="avatar-stack" style="margin-top: 8px;">
              <div class="app-avatar">AC</div>
              <div class="app-avatar">TK</div>
            </div>
          </div>
        </div>

        <button class="app-btn" style="width: 100%;" onclick="navigateTo('leaderboard')">
          View Leaderboards
        </button>
      </div>
    </div>
  `,

  events: () => `
    <div>
      <h3 class="card-title">Event Finder</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 12px;">Discover what's happening around campus.</p>

      <!-- Simulated Event Map -->
      <div class="map-canvas-simulator">
        <div class="map-grid-line" style="top:30%;"></div>
        <div class="map-grid-line" style="top:60%;"></div>
        <div class="map-grid-line" style="top:90%;"></div>
        <div class="map-pin" style="top: 40%; left: 35%;" title="Lofi Study Lounge"></div>
        <div class="map-pin" style="top: 75%; left: 70%;" title="Neon Hackathon"></div>
        <div style="position:absolute; bottom:8px; left:8px; font-size:0.65rem; background:rgba(0,0,0,0.6); padding:2px 6px; border-radius:4px;">
          📍 Virtual Campus Map View
        </div>
      </div>

      <!-- Events List -->
      <div style="max-height: 250px; overflow-y:auto; padding-right:2px;">
        ${MOCK_DATA.events.map((e, index) => `
          <div class="app-card" style="margin-bottom: 10px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <span class="app-badge primary" style="font-size:0.6rem;">${e.icon} RSVP Open</span>
                <h4 style="font-family: var(--font-family-heading); font-size: 0.85rem; margin-top: 6px;">${e.title}</h4>
                <p style="font-size:0.7rem; color:var(--text-muted); margin-top:2px;">${e.date} • ${e.loc}</p>
              </div>
              <button class="app-btn-secondary" style="padding: 6px 10px; font-size:0.7rem;" id="rsvp-btn-${index}" onclick="handleRSVP(${index})">
                RSVP (${e.rsvps})
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  notifications: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 12px;">Alerts Hub</h3>
      
      <div style="display:flex; flex-direction:column; gap: 10px;">
        ${MOCK_DATA.notifications.map(n => `
          <div class="app-card" style="margin-bottom:0; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
              <div>
                <p style="font-size:0.8rem; color:var(--text-color);">${n.text}</p>
                <span style="font-size:0.65rem; color:var(--text-muted);">${n.time}</span>
              </div>
              <span style="font-size:0.75rem;">🔔</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  leaderboard: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 12px;">Campus Podium</h3>
      
      <!-- Top 3 podium visual -->
      <div style="display:flex; justify-content:space-around; align-items:flex-end; margin-bottom: 20px; border-bottom:1px solid rgba(255,255,255,0.06); padding-bottom: 16px;">
        <div style="text-align:center;">
          <div class="app-avatar" style="margin:0 auto 4px auto; background:#d1d5db; color:#000;">PN</div>
          <div style="font-size:0.7rem; font-weight:700;">#2 Priya</div>
          <div style="font-size:0.65rem; color:var(--text-muted);">1120 XP</div>
        </div>
        <div style="text-align:center; transform: translateY(-8px);">
          <div class="app-avatar large" style="margin:0 auto 4px auto; background:#fbbf24; color:#000;">LV</div>
          <div style="font-size:0.8rem; font-weight:800;">🏆 #1 Lucas</div>
          <div style="font-size:0.7rem; color:var(--accent-color); font-weight:700;">1250 XP</div>
        </div>
        <div style="text-align:center;">
          <div class="app-avatar" style="margin:0 auto 4px auto; background:#f59e0b; color:#000;">MA</div>
          <div style="font-size:0.7rem; font-weight:700;">#3 Marcus</div>
          <div style="font-size:0.65rem; color:var(--text-muted);">980 XP</div>
        </div>
      </div>

      <!-- Ranking List -->
      <div class="app-card" style="padding:0;">
        ${MOCK_DATA.leaderboard.map(u => `
          <div class="leaderboard-row">
            <div style="display:flex; align-items:center; gap: 8px;">
              <span class="leaderboard-rank">${u.rank}</span>
              <div>
                <span style="font-size:0.8rem; font-weight:600;">${u.name}</span>
                <span style="font-size:0.65rem; color:var(--accent-color); display:block;">${u.badge}</span>
              </div>
            </div>
            <div style="text-align:right;">
              <span class="leaderboard-score">${u.xp} XP</span>
              <span style="font-size:0.65rem; color:var(--text-muted); display:block;">🔥 ${u.streak}d</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,

  settings: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 12px;">Workspace Configuration</h3>

      <div class="app-card">
        <div class="card-subtitle">Campus Privacy Options</div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; font-size:0.8rem;">
          <span>Ghost Study Mode (Incognito)</span>
          <button class="app-btn-secondary" style="padding: 4px 10px; font-size:0.7rem;" onclick="toggleSetting(this)">Disabled</button>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
          <span>Classmates Can DM Me</span>
          <button class="app-btn" style="padding: 4px 10px; font-size:0.7rem;" onclick="toggleSetting(this)">Enabled</button>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Device Connections</div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; margin-bottom:10px;">
          <span>Spotify Integration</span>
          <span class="app-badge primary">Connected</span>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem;">
          <span>Discord Integration</span>
          <span class="app-badge" style="background:#4b5563;">Not Connected</span>
        </div>
      </div>

      <button class="app-btn" style="width: 100%; margin-top:10px;" onclick="navigateTo('theme_customization')">
        Adjust Theme Controls 🎨
      </button>
    </div>
  `,

  theme_customization: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 4px;">Custom Layout Sliders</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 14px;">Modify the CSS values of the active visual system.</p>

      <div class="app-card">
        <label class="spec-label" style="display:block; margin-bottom: 8px;">Glow Strength (Blur pixels)</label>
        <input type="range" min="0" max="30" value="${state.customGlow}" style="width:100%;" oninput="adjustGlowStrength(this.value)">
        <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted); margin-top:4px;">
          <span>Flat UI</span>
          <span id="glow-val">${state.customGlow}px glow</span>
          <span>Max Hyper-Glow</span>
        </div>
      </div>

      <div class="app-card">
        <label class="spec-label" style="display:block; margin-bottom: 8px;">Border Width (Stroke weight)</label>
        <input type="range" min="0" max="4" value="${state.customBorders}" style="width:100%;" oninput="adjustBorderWidth(this.value)">
        <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:var(--text-muted); margin-top:4px;">
          <span>Frameless</span>
          <span id="border-val">${state.customBorders}px</span>
          <span>Extra Thick (Brutalist)</span>
        </div>
      </div>

      <button class="app-btn" style="width: 100%;" onclick="navigateTo('settings')">Save & Return</button>
    </div>
  `,

  music: () => `
    <div style="text-align:center;">
      <h3 class="card-title">Music Sync</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 14px;">Share active campus soundtracks on your profile.</p>

      <!-- Music Card widget styling -->
      <div class="app-card" style="padding: 24px 16px;">
        <div style="width:120px; height:120px; background:linear-gradient(135deg, var(--secondary-color), var(--primary-color)); border-radius:12px; margin:0 auto 16px auto; display:flex; align-items:center; justify-content:center; box-shadow: var(--glow-effect);">
          <span style="font-size:3.5rem;">💿</span>
        </div>

        <h4 style="font-family: var(--font-family-heading); font-size: 1.1rem; margin-bottom:4px;">Chamber of Reflection</h4>
        <p style="color:var(--accent-color); font-size: 0.8rem; font-weight:600; margin-bottom: 12px;">Mac DeMarco • Salad Days</p>

        <!-- Sound wave graphic -->
        <div class="music-visualizer" style="justify-content:center; margin: 16px 0;">
          <div class="music-bar"></div>
          <div class="music-bar"></div>
          <div class="music-bar"></div>
          <div class="music-bar"></div>
          <div class="music-bar"></div>
        </div>

        <div style="display:flex; gap:12px; justify-content:center; align-items:center; font-size:1.2rem; color:var(--text-color);">
          <span style="cursor:pointer;" onclick="triggerHaptic()">⏮️</span>
          <span style="font-size:1.8rem; cursor:pointer;" onclick="triggerHaptic()">⏸️</span>
          <span style="cursor:pointer;" onclick="triggerHaptic()">⏭️</span>
        </div>
      </div>

      <button class="app-btn" style="width: 100%;" onclick="navigateTo('chat')">
        Share to Chat 💬
      </button>
    </div>
  `,

  study_group: () => `
    <div>
      <h3 class="card-title" style="margin-bottom: 4px;">Library Study Hub</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 16px;">Set a Pomodoro timer and invite group members.</p>

      <!-- Pomodoro Timer Box -->
      <div class="app-card" style="text-align:center;">
        <div class="card-subtitle">Pomodoro Focus Timer</div>
        
        <div class="pomo-circle-outer">
          <div class="pomo-time" id="pomo-timer-display">25:00</div>
        </div>

        <div style="display:flex; gap: 8px; justify-content:center; margin-top: 10px;">
          <button class="app-btn" style="padding: 8px 14px; font-size:0.75rem;" id="pomo-start-btn" onclick="togglePomodoro()">Start</button>
          <button class="app-btn-secondary" style="padding: 8px 14px; font-size:0.75rem;" onclick="resetPomodoro()">Reset</button>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Active Study Whiteboards</div>
        <div style="display:flex; flex-direction:column; gap:8px; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span>📐 Calc 3 Exam Prep</span>
            <span class="app-badge primary">Join Room</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span>💻 Python Algorithms</span>
            <span class="app-badge primary">Join Room</span>
          </div>
        </div>
      </div>
    </div>
  `,

  clubs: () => `
    <div>
      <h3 class="card-title">Club Dashboard</h3>
      <p style="color:var(--text-muted); font-size:0.75rem; margin-bottom: 12px;">Track university union groups & applications.</p>

      <div class="app-card">
        <div class="card-subtitle">Your Active Applications</div>
        <div style="display:flex; flex-direction:column; gap:10px; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <strong>Design Guild</strong>
              <div style="font-size:0.7rem; color:var(--text-muted);">Under Review • Applied 3d ago</div>
            </div>
            <span class="app-badge" style="background:#f59e0b; color:#000;">Pending</span>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(255,255,255,0.04); padding-top:8px;">
            <div>
              <strong>Esports Varsity</strong>
              <div style="font-size:0.7rem; color:var(--text-muted);">Accepted • Audition Passed</div>
            </div>
            <span class="app-badge" style="background:#10b981; color:#fff;">Approved</span>
          </div>
        </div>
      </div>

      <div class="app-card">
        <div class="card-subtitle">Browse Categories</div>
        <div class="chip-grid">
          <span class="app-chip selected" onclick="navigateTo('discover')">Tech</span>
          <span class="app-chip" onclick="navigateTo('discover')">Arts & Music</span>
          <span class="app-chip" onclick="navigateTo('discover')">Athletics</span>
          <span class="app-chip" onclick="navigateTo('discover')">Political</span>
        </div>
      </div>
    </div>
  `,

  search: () => `
    <div>
      <div class="search-bar-container">
        <span class="search-icon">🔍</span>
        <input type="text" class="app-input search-input" id="advanced-search-input" placeholder="Type tags: #gaming, #midterm..." oninput="handleAdvancedSearch(this.value)">
      </div>

      <div class="card-subtitle">Popular Tags</div>
      <div class="chip-grid" style="margin-bottom:14px;">
        <span class="app-chip" onclick="applySearchTag('#gaming')">#gaming</span>
        <span class="app-chip" onclick="applySearchTag('#coding')">#coding</span>
        <span class="app-chip" onclick="applySearchTag('#lofi')">#lofi</span>
        <span class="app-chip" onclick="applySearchTag('#hackathon')">#hackathon</span>
      </div>

      <div class="card-subtitle">Results</div>
      <div id="search-results-list" style="display:flex; flex-direction:column; gap:8px;">
        <p style="text-align:center; color:var(--text-muted); font-size:0.75rem; margin-top:20px;">Type above to perform fuzzy tag matching.</p>
      </div>
    </div>
  `
};

// Navigate to Screen
function navigateTo(screenId) {
  if (!SCREEN_RENDERERS[screenId]) return;
  
  // Update State
  state.activeScreen = screenId;

  // Render content
  const screenEl = document.getElementById("phone-screen-content");
  if (screenEl) {
    screenEl.innerHTML = SCREEN_RENDERERS[screenId]();
    // Scroll screen back to top
    screenEl.parentElement.scrollTop = 0;
  }

  // Handle active class for navigation directory inside panels
  document.querySelectorAll(".screen-link").forEach(link => {
    link.classList.remove("active");
    if (link.dataset.screen === screenId) {
      link.classList.add("active");
    }
  });

  // Handle active class for phone bottom navigation keys
  document.querySelectorAll(".phone-nav-btn").forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.screen === screenId) {
      btn.classList.add("active");
    }
  });

  // Handle special screen load setups
  if (screenId === "chat") {
    scrollChatToBottom();
  }
  if (screenId === "study_group") {
    updatePomodoroDisplay();
  }

  // Close island when changing screens
  const island = document.getElementById("notch-island");
  if (island) island.classList.remove("expanded");

  triggerHaptic();
}

// Swapping Theme Actions
function switchTheme(themeId) {
  if (!DESIGN_THEMES_SPECS[themeId]) return;
  state.activeTheme = themeId;

  // Clear previous body theme classes and apply new one
  const classes = Array.from(document.body.classList).filter(c => c.startsWith("theme-"));
  classes.forEach(c => document.body.classList.remove(c));
  document.body.classList.add(`theme-${themeId}`);

  // Handle theme chip highlights
  document.querySelectorAll(".theme-chip").forEach(chip => {
    chip.classList.remove("active");
    if (chip.dataset.theme === themeId) {
      chip.classList.add("active");
    }
  });

  // Spatial parallax and tilt binding controls
  const mockup = document.getElementById("mockup-device");
  if (mockup) {
    if (themeId === "spatial") {
      mockup.classList.add("spatial-tilt");
    } else {
      mockup.classList.remove("spatial-tilt");
      mockup.style.transform = "";
    }
  }

  // Re-render Active Specs on Left Panel
  renderDesignSpecs(themeId);

  // Redraw screens to sync theme color rules inside card views
  navigateTo(state.activeScreen);
  triggerConfetti();
}

// Render Left Panel Figma-Style Design Documentation
function renderDesignSpecs(themeId) {
  const spec = DESIGN_THEMES_SPECS[themeId];
  const specsContentEl = document.getElementById("specs-panel-content");
  if (!spec || !specsContentEl) return;

  // Map colors list to palette blocks HTML
  const paletteHTML = spec.colors.map((c, i) => `
    <div class="palette-swatch" style="background: ${c};" title="${c}"></div>
  `).join('');

  specsContentEl.innerHTML = `
    <div class="spec-section">
      <span class="spec-label">Theme Concept</span>
      <h3 style="font-family: var(--font-family-heading); margin-bottom: 2px;">${spec.name}</h3>
      <p class="spec-val" style="font-style: italic;">Inspiration: ${spec.inspiration}</p>
    </div>

    <div class="spec-section">
      <span class="spec-label">Core Color Palette</span>
      <div class="palette-grid">${paletteHTML}</div>
    </div>

    <div class="spec-section">
      <span class="spec-label">Typography Hierarchy</span>
      <p class="spec-val"><strong>Font:</strong> ${spec.typography.fontFamily}</p>
      <p class="spec-val" style="font-size:0.8rem; margin-top:2px;">Heading style: ${spec.typography.heading}</p>
      <p class="spec-val" style="font-size:0.8rem;">Body style: ${spec.typography.body}</p>
    </div>

    <div class="spec-section">
      <span class="spec-label">Navigation Model</span>
      <p class="spec-val">${spec.navigation}</p>
    </div>

    <div class="spec-section">
      <span class="spec-label">Figma Wireframe Specs</span>
      <p class="spec-val">${spec.wireframe}</p>
    </div>

    <div class="spec-section">
      <span class="spec-label">High-Fidelity Artboards</span>
      <ul style="font-size: 0.85rem; padding-left: 16px; line-height: 1.4;">
        ${spec.layouts.map(l => `<li style="margin-bottom: 4px;">${l}</li>`).join('')}
      </ul>
    </div>

    <div class="spec-section">
      <span class="spec-label">Motion, Physics & Animation</span>
      <ul style="font-size: 0.85rem; padding-left: 16px; line-height: 1.4;">
        ${spec.motion.map(m => `<li style="margin-bottom: 4px;">${m}</li>`).join('')}
      </ul>
    </div>

    <div class="spec-section">
      <span class="spec-label">Unique Platform Features</span>
      <ul style="font-size: 0.85rem; padding-left: 16px; line-height: 1.4;">
        ${spec.features.map(f => `<li style="margin-bottom: 4px;">${f}</li>`).join('')}
      </ul>
    </div>

    <div class="spec-section">
      <span class="spec-label">Accessibility Parameters</span>
      <ul style="font-size: 0.85rem; padding-left: 16px; line-height: 1.4;">
        ${spec.accessibility.map(a => `<li style="margin-bottom: 4px;">${a}</li>`).join('')}
      </ul>
    </div>
  `;

  // Update dynamic island status
  const island = document.getElementById("notch-island");
  if (island) {
    const statusText = document.getElementById("island-status-text");
    if (statusText) statusText.innerText = spec.name;
  }
}

// Sparkle/Confetti Celebrations Canvas
function triggerConfetti() {
  const container = document.getElementById("confetti-container");
  if (!container) return;

  const colors = ["#ff007f", "#00ffff", "#8b5cf6", "#facc15", "#10b981", "#ec4899"];
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const el = document.createElement("div");
    el.classList.add("confetti-particle");
    
    // Randomize specs
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100; // % width
    const size = Math.random() * 6 + 4; // px
    const delay = Math.random() * 0.5; // s
    const duration = Math.random() * 1.5 + 1; // s

    el.style.backgroundColor = color;
    el.style.left = `${left}%`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.animationDelay = `${delay}s`;
    el.style.animationDuration = `${duration}s`;

    container.appendChild(el);

    // Self cleanup
    setTimeout(() => el.remove(), (delay + duration) * 1000);
  }
}

// Shake mobile frame to simulate physical feedback
function triggerHaptic() {
  const phone = document.getElementById("mockup-device");
  if (!phone) return;
  phone.classList.remove("haptic-shake");
  void phone.offsetWidth; // Force redraw trigger
  phone.classList.add("haptic-shake");
  setTimeout(() => phone.classList.remove("haptic-shake"), 300);
}

// Simulator Interactive Sub-Mechanics

// 2. Login Screen Sim
function simulateBiometricLogin() {
  triggerHaptic();
  setTimeout(() => {
    triggerConfetti();
    navigateTo("home_feed");
    updateXP(20);
  }, 600);
}

// 3. Onboarding chip click toggles
function toggleChip(el) {
  el.classList.toggle("selected");
  triggerHaptic();
}

// 4. Onboarding Interest Quiz swipe animations
function swipeQuizCard(direction) {
  const activeCard = document.getElementById("quiz-card-1");
  if (!activeCard) return;

  triggerHaptic();
  activeCard.classList.add(direction === "left" ? "swipe-left" : "swipe-right");
  
  state.quizAnswers += 1;
  const progressText = document.getElementById("quiz-progress-text");
  if (progressText) progressText.innerText = state.quizAnswers;

  // Gain XP
  updateXP(15);

  setTimeout(() => {
    if (state.quizAnswers >= 3) {
      triggerConfetti();
      navigateTo("home_feed");
    } else {
      // Reload card views to promote next card
      navigateTo("quiz");
    }
  }, 400);
}

// 8. Swipe connect cards deck
function swipeDiscoveryCard(direction) {
  const card = document.getElementById("swipe-card-1");
  if (!card) return;

  triggerHaptic();
  card.classList.add(direction === "left" ? "swipe-left" : "swipe-right");

  if (direction === "right") {
    setTimeout(() => {
      triggerConfetti();
      // Auto transition to matched page
      navigateTo("ai_match");
      updateXP(30);
    }, 450);
  } else {
    setTimeout(() => {
      navigateTo("swipe");
    }, 450);
  }
}

// 10. Chat Message Simulator
function sendChatMessage() {
  const input = document.getElementById("chat-input-field");
  if (!input || !input.value.trim()) return;

  const val = input.value.trim();
  input.value = "";

  // Append User message
  state.chatMessages.push({
    sender: "sent",
    text: val,
    time: getCurrentTime()
  });
  renderChatHTML();
  updateXP(10);

  // Trigger simulated typing reply
  const typingEl = document.getElementById("chat-typing");
  if (typingEl) typingEl.style.display = "flex";
  scrollChatToBottom();

  setTimeout(() => {
    if (typingEl) typingEl.style.display = "none";
    state.chatMessages.push({
      sender: "received",
      text: getMockReply(val),
      time: getCurrentTime()
    });
    renderChatHTML();
    triggerHaptic();
  }, 1800);
}

function handleChatKeyPress(e) {
  if (e.key === "Enter") {
    sendChatMessage();
  }
}

function sendQuickReaction(emoji) {
  state.chatMessages.push({
    sender: "sent",
    text: emoji,
    time: getCurrentTime()
  });
  renderChatHTML();
  updateXP(5);
}

function renderChatHTML() {
  const container = document.getElementById("chat-container");
  if (!container) return;

  // Extract typing state placeholder HTML to preserve it
  const typingHTML = `<div class="typing-indicator" id="chat-typing" style="display:none;"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  
  const messagesHTML = state.chatMessages.map(m => `
    <div class="chat-bubble ${m.sender}">
      ${m.text}
      <div class="chat-bubble-info">${m.time}</div>
    </div>
  `).join('');

  container.innerHTML = messagesHTML + typingHTML;
  scrollChatToBottom();
}

function scrollChatToBottom() {
  const container = document.getElementById("chat-container");
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}

function getMockReply(input) {
  const lower = input.toLowerCase();
  if (lower.includes("hello") || lower.includes("hey") || lower.includes("yo")) return "Hey! Ready to hack or study?";
  if (lower.includes("study") || lower.includes("library")) return "Awesome, let's meet on the 3rd floor at 4 PM.";
  if (lower.includes("music") || lower.includes("artist") || lower.includes("mac")) return "Chamber of Reflection hits different in a quiet room.";
  return "That's certified fire. Let's sync up later.";
}

function getCurrentTime() {
  const now = new Date();
  let hr = now.getHours();
  const min = String(now.getMinutes()).padStart(2, '0');
  const ampm = hr >= 12 ? 'PM' : 'AM';
  hr = hr % 12;
  hr = hr ? hr : 12; // 0 should be 12
  return `${hr}:${min} ${ampm}`;
}

// 12. RSVP Action Event
function handleRSVP(index) {
  triggerHaptic();
  triggerConfetti();
  
  const btn = document.getElementById(`rsvp-btn-${index}`);
  if (btn) {
    const isRSVPd = btn.classList.contains("active");
    if (!isRSVPd) {
      MOCK_DATA.events[index].rsvps += 1;
      btn.innerText = `Going! (${MOCK_DATA.events[index].rsvps})`;
      btn.classList.add("active");
      btn.style.background = "var(--accent-color)";
      btn.style.color = "#000";
      updateXP(25);
    } else {
      MOCK_DATA.events[index].rsvps -= 1;
      btn.innerText = `RSVP (${MOCK_DATA.events[index].rsvps})`;
      btn.classList.remove("active");
      btn.style.background = "";
      btn.style.color = "";
    }
  }
}

// 15. Settings Page Switch Toggle Simulation
function toggleSetting(el) {
  triggerHaptic();
  if (el.innerText === "Enabled") {
    el.innerText = "Disabled";
    el.classList.remove("app-btn");
    el.classList.add("app-btn-secondary");
  } else {
    el.innerText = "Enabled";
    el.classList.remove("app-btn-secondary");
    el.classList.add("app-btn");
  }
}

// 16. Sliders adjustments CSS overrides
function adjustGlowStrength(val) {
  state.customGlow = val;
  const label = document.getElementById("glow-val");
  if (label) label.innerText = `${val}px glow`;
  document.documentElement.style.setProperty("--glow-effect", `0 0 ${val}px var(--primary-color)`);
}

function adjustBorderWidth(val) {
  state.customBorders = val;
  const label = document.getElementById("border-val");
  if (label) label.innerText = `${val}px`;
  document.documentElement.style.setProperty("--border-style", `${val}px solid var(--text-color)`);
}

// 18. Study Group Pomodoro Timer
function togglePomodoro() {
  triggerHaptic();
  const btn = document.getElementById("pomo-start-btn");
  
  if (state.isTimerRunning) {
    // Pause
    clearInterval(state.timerId);
    state.isTimerRunning = false;
    if (btn) btn.innerText = "Start";
  } else {
    // Start
    state.isTimerRunning = true;
    if (btn) btn.innerText = "Pause";
    state.timerId = setInterval(() => {
      state.timerSeconds--;
      updatePomodoroDisplay();
      
      if (state.timerSeconds <= 0) {
        clearInterval(state.timerId);
        state.isTimerRunning = false;
        if (btn) btn.innerText = "Start";
        state.timerSeconds = 1500; // Reset
        triggerConfetti();
        updateXP(50);
        alert("Pomodoro Complete! Gain +50 XP 🎓");
      }
    }, 1000);
  }
}

function resetPomodoro() {
  triggerHaptic();
  clearInterval(state.timerId);
  state.isTimerRunning = false;
  state.timerSeconds = 1500;
  const btn = document.getElementById("pomo-start-btn");
  if (btn) btn.innerText = "Start";
  updatePomodoroDisplay();
}

function updatePomodoroDisplay() {
  const display = document.getElementById("pomo-timer-display");
  if (!display) return;
  const min = String(Math.floor(state.timerSeconds / 60)).padStart(2, '0');
  const sec = String(state.timerSeconds % 60).padStart(2, '0');
  display.innerText = `${min}:${sec}`;
}

// 20. Advanced fuzzy tag matching
function handleAdvancedSearch(val) {
  const container = document.getElementById("search-results-list");
  if (!container) return;

  if (!val.trim()) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:0.75rem; margin-top:20px;">Type above to perform fuzzy tag matching.</p>`;
    return;
  }

  const query = val.toLowerCase().replace('#', '');
  
  // Fuzzy tag match mockup database entries
  const database = [
    { title: "Alex Chen Profile", type: "Student Match", tags: ["coding", "gaming", "lofi"], action: () => navigateTo("ai_match") },
    { title: "Priya Nair Profile", type: "Student Match", tags: ["bio", "lofi", "sketching", "gaming"], action: () => navigateTo("swipe") },
    { title: "Computer Science Union", type: "Community Channel", tags: ["coding", "hackathon", "meetups"], action: () => navigateTo("community") },
    { title: "Neon Campus Hackathon", type: "Event Calendar", tags: ["coding", "hackathon", "teams"], action: () => navigateTo("events") },
    { title: "Lofi Study Session", type: "Study Circle", tags: ["lofi", "study", "pomodoro"], action: () => navigateTo("study_group") }
  ];

  const filtered = database.filter(item => {
    return item.tags.some(tag => tag.includes(query)) || item.title.toLowerCase().includes(query);
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:0.75rem; margin-top:20px;">No tag matches found.</p>`;
    return;
  }

  container.innerHTML = filtered.map((item, index) => `
    <div class="app-card" style="margin-bottom:0; cursor:pointer;" onclick="triggerSearchResult(${index})">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <h4 style="font-size:0.85rem; font-family: var(--font-family-heading);">${item.title}</h4>
          <span style="font-size:0.65rem; color:var(--text-muted);">${item.type}</span>
        </div>
        <span class="app-badge primary" style="font-size:0.6rem;">Go</span>
      </div>
    </div>
  `).join('');

  // Keep a temporary reference to filters
  window.currentSearchResults = filtered;
}

function triggerSearchResult(index) {
  if (window.currentSearchResults && window.currentSearchResults[index]) {
    window.currentSearchResults[index].action();
  }
}

function applySearchTag(tag) {
  const input = document.getElementById("advanced-search-input");
  if (input) {
    input.value = tag;
    handleAdvancedSearch(tag);
  }
}

// Global state adjustments: XP updating
function updateXP(amount) {
  state.xp += amount;
  if (state.xp >= 500) {
    state.xp -= 500;
    triggerConfetti();
    alert("Level Up! Level 13 Unlocked 🎉");
  }
  // Sync XP values inside profile layouts if active
  if (state.activeScreen === "profile") {
    navigateTo("profile");
  }
}

// Hub Accessibility settings
function toggleAccessibility(type) {
  const btn = document.getElementById(`accessibility-btn-${type}`);
  if (!btn) return;

  triggerHaptic();
  
  if (type === "contrast") {
    document.body.classList.toggle("accessibility-contrast");
    btn.classList.toggle("active");
  } else if (type === "colorblind") {
    document.body.classList.toggle("accessibility-colorblind");
    btn.classList.toggle("active");
  } else if (type === "text") {
    document.body.classList.toggle("accessibility-text-large");
    btn.classList.toggle("active");
  }
}

// Spatial 3D Parallax Tilt engine
function setupSpatialParallax() {
  const container = document.getElementById("simulator-panel-panel");
  const device = document.getElementById("mockup-device");
  if (!container || !device) return;

  container.addEventListener("mousemove", (e) => {
    if (state.activeTheme !== "spatial") return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left; // x coordinate inside panel
    const y = e.clientY - rect.top;  // y coordinate inside panel

    // Map coordinates to tilts
    const tiltX = ((y / rect.height) - 0.5) * -18; // degrees
    const tiltY = ((x / rect.width) - 0.5) * 18;

    device.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });

  container.addEventListener("mouseleave", () => {
    if (state.activeTheme !== "spatial") return;
    device.style.transform = "perspective(1000px) rotateX(4deg) rotateY(8deg)";
  });
}

// Page initialization
window.addEventListener("DOMContentLoaded", () => {
  // Setup Initial Specs Page
  renderDesignSpecs(state.activeTheme);
  
  // Setup Home Screen
  navigateTo(state.activeScreen);

  // Setup Spatial 3D Parallax
  setupSpatialParallax();

  // Setup Custom Sliders Label text
  const labelGlow = document.getElementById("glow-val");
  if (labelGlow) labelGlow.innerText = `${state.customGlow}px glow`;
  const labelBorder = document.getElementById("border-val");
  if (labelBorder) labelBorder.innerText = `${state.customBorders}px`;
});
