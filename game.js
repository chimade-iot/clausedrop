(() => {
  'use strict';

  const COLS = 10;
  const ROWS = 20;
  const CELL = 32;
  const MAX_HITL = 5;
  const BEST_KEY = 'clausedrop_best_acv_v1';
  const THEME_KEY = 'clausedrop_theme_v1';
  const MUSIC_KEY = 'clausedrop_music_v1';
  const CONTROLS_KEY = 'clausedrop_controls_v1';

  const THEME_PALETTES = {
    dark: {
      gridLine: 'rgba(148, 163, 184, 0.08)',
      playerGhost: 'rgba(241, 245, 249, 0.28)',
      aiGoodGhost: 'rgba(34, 211, 238, 0.62)',
      aiBadGhost: 'rgba(245, 158, 11, 0.72)',
      glitchStroke: '#fff1f2',
      glitchColor: '#fb7185',
      glitchGlow: 'rgba(244, 63, 94, 0.7)',
      queueText: '#94a3b8',
      queueGlitchText: '#fda4af',
      blockHighlight: 'rgba(255, 255, 255, 0.22)',
      clauses: {
        I: { color: '#22d3ee', glow: 'rgba(34, 211, 238, 0.45)' },
        O: { color: '#facc15', glow: 'rgba(250, 204, 21, 0.45)' },
        T: { color: '#a855f7', glow: 'rgba(168, 85, 247, 0.45)' },
        S: { color: '#10b981', glow: 'rgba(16, 185, 129, 0.45)' },
        Z: { color: '#f43f5e', glow: 'rgba(244, 63, 94, 0.45)' },
        L: { color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.45)' },
        J: { color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.45)' },
      },
    },
    light: {
      gridLine: 'rgba(15, 23, 42, 0.08)',
      playerGhost: 'rgba(15, 23, 42, 0.3)',
      aiGoodGhost: 'rgba(2, 132, 199, 0.78)',
      aiBadGhost: 'rgba(217, 119, 6, 0.85)',
      glitchStroke: '#881337',
      glitchColor: '#e11d48',
      glitchGlow: 'rgba(225, 29, 72, 0.35)',
      queueText: '#475569',
      queueGlitchText: '#be123c',
      blockHighlight: 'rgba(255, 255, 255, 0.38)',
      clauses: {
        I: { color: '#0284c7', glow: 'rgba(2, 132, 199, 0.28)' },
        O: { color: '#ca8a04', glow: 'rgba(202, 138, 4, 0.28)' },
        T: { color: '#7e22ce', glow: 'rgba(126, 34, 206, 0.28)' },
        S: { color: '#059669', glow: 'rgba(5, 150, 105, 0.28)' },
        Z: { color: '#e11d48', glow: 'rgba(225, 29, 72, 0.28)' },
        L: { color: '#d97706', glow: 'rgba(217, 119, 6, 0.28)' },
        J: { color: '#2563eb', glow: 'rgba(37, 99, 235, 0.28)' },
      },
    },
  };

  const CLAUSES = {
    I: {
      code: 'MSA',
      name: 'Master Services Agreement',
      color: '#22d3ee',
      glow: 'rgba(34, 211, 238, 0.45)',
      matrix: [
        [0, 0, 0, 0],
        [1, 1, 1, 1],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ],
    },
    O: {
      code: 'NDA',
      name: 'Mutual Non-Disclosure',
      color: '#facc15',
      glow: 'rgba(250, 204, 21, 0.45)',
      matrix: [
        [1, 1],
        [1, 1],
      ],
    },
    T: {
      code: 'INDEM',
      name: 'IP Indemnification',
      color: '#a855f7',
      glow: 'rgba(168, 85, 247, 0.45)',
      matrix: [
        [0, 1, 0],
        [1, 1, 1],
        [0, 0, 0],
      ],
    },
    S: {
      code: 'DPA',
      name: 'Data Processing Addendum',
      color: '#10b981',
      glow: 'rgba(16, 185, 129, 0.45)',
      matrix: [
        [0, 1, 1],
        [1, 1, 0],
        [0, 0, 0],
      ],
    },
    Z: {
      code: 'AI',
      name: 'AI Training & Output Clause',
      color: '#f43f5e',
      glow: 'rgba(244, 63, 94, 0.45)',
      matrix: [
        [1, 1, 0],
        [0, 1, 1],
        [0, 0, 0],
      ],
    },
    L: {
      code: 'CAP',
      name: 'Liability Cap (12-Mo Fees)',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.45)',
      matrix: [
        [0, 0, 1],
        [1, 1, 1],
        [0, 0, 0],
      ],
    },
    J: {
      code: 'SLA',
      name: '99.9% Uptime SLA',
      color: '#3b82f6',
      glow: 'rgba(59, 130, 246, 0.45)',
      matrix: [
        [1, 0, 0],
        [1, 1, 1],
        [0, 0, 0],
      ],
    },
  };

  const HALLUCINATIONS = [
    'Governing Law: International Waters',
    'Uncapped Consequential Damages',
    'Perpetual Free Enterprise License',
    'Arbitration by Coin Toss',
    '100% Model Training on Client Data',
    'Auto-Renew: 99 Years (No Notice)',
    'Customer Owns Vendor Codebase',
  ];

  const STAGES = [
    { minLines: 0, quarter: 'Q1', name: 'Q1 Pipeline', interval: 780, glitchEvery: 10 },
    { minLines: 6, quarter: 'Q2', name: 'Q2 Deal Surge', interval: 640, glitchEvery: 9 },
    { minLines: 14, quarter: 'Q3', name: 'Q3 Procurement Freeze', interval: 510, glitchEvery: 8 },
    { minLines: 24, quarter: 'Q4', name: 'Q4 Audit Crunch', interval: 390, glitchEvery: 7 },
    { minLines: 36, quarter: 'EOQ', name: 'EOQ Midnight Close!', interval: 290, glitchEvery: 6 },
  ];

  // DOM Elements
  const boardCanvas = document.getElementById('board-canvas');
  const ctx = boardCanvas.getContext('2d');
  const holdCanvas = document.getElementById('hold-canvas');
  const holdCtx = holdCanvas.getContext('2d');
  const nextCanvas = document.getElementById('next-canvas');
  const nextCtx = nextCanvas.getContext('2d');
  const mHoldCanvas = document.getElementById('m-hold-canvas');
  const mHoldCtx = mHoldCanvas ? mHoldCanvas.getContext('2d') : null;
  const mNextCanvas = document.getElementById('m-next-canvas');
  const mNextCtx = mNextCanvas ? mNextCanvas.getContext('2d') : null;

  const els = {
    score: document.getElementById('score-val'),
    best: document.getElementById('best-val'),
    lines: document.getElementById('lines-val'),
    holes: document.getElementById('holes-val'),
    quarterBadge: document.getElementById('quarter-badge'),
    stageName: document.getElementById('stage-name'),
    speedLabel: document.getElementById('speed-label'),
    holdName: document.getElementById('hold-name'),
    clausePill: document.getElementById('active-clause-pill'),
    comboPill: document.getElementById('combo-pill'),
    boardToast: document.getElementById('board-toast'),
    overlay: document.getElementById('overlay'),
    overlayBadge: document.getElementById('overlay-badge'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayDesc: document.getElementById('overlay-desc'),
    gameoverStats: document.getElementById('gameover-stats'),
    rankTitle: document.getElementById('rank-title'),
    finalAcv: document.getElementById('final-acv'),
    finalLines: document.getElementById('final-lines'),
    finalCatches: document.getElementById('final-catches'),
    finalTraps: document.getElementById('final-traps'),
    btnStart: document.getElementById('btn-start'),
    btnPause: document.getElementById('btn-pause'),
    btnTheme: document.getElementById('btn-theme'),
    themeLabel: document.getElementById('theme-label'),
    btnAiGhost: document.getElementById('btn-ai-ghost'),
    aiGhostLabel: document.getElementById('ai-ghost-label'),
    btnMusic: document.getElementById('btn-music'),
    musicLabel: document.getElementById('music-label'),
    btnSound: document.getElementById('btn-sound'),
    soundLabel: document.getElementById('sound-label'),
    bgmAudio: document.getElementById('bgm-audio'),
    btnHelp: document.getElementById('btn-help'),
    btnCloseHelp: document.getElementById('btn-close-help'),
    helpModal: document.getElementById('help-modal'),
    copilotFeed: document.getElementById('copilot-feed'),
    aiConfidence: document.getElementById('ai-confidence'),
    hitlPips: document.getElementById('hitl-pips'),
    btnHitl: document.getElementById('btn-hitl'),
    beamFill: document.getElementById('beam-fill'),
    btnBeam: document.getElementById('btn-beam'),
    metaThemeColor: document.getElementById('meta-theme-color'),
    // Mobile HUD & drawer mirrors
    mScore: document.getElementById('m-score-val'),
    mBtnPause: document.getElementById('m-btn-pause'),
    mBtnMenu: document.getElementById('m-btn-menu'),
    mBtnHitl: document.getElementById('m-btn-hitl'),
    mHitlCount: document.getElementById('m-hitl-count'),
    mBtnBeam: document.getElementById('m-btn-beam'),
    mBeamPct: document.getElementById('m-beam-pct'),
    mBtnControls: document.getElementById('m-btn-controls'),
    mControlsLabel: document.getElementById('m-controls-label'),
    mBtnTheme: document.getElementById('m-btn-theme'),
    mThemeState: document.getElementById('m-theme-state'),
    mBtnAiGhost: document.getElementById('m-btn-ai-ghost'),
    mGhostState: document.getElementById('m-ghost-state'),
    mBtnMusic: document.getElementById('m-btn-music'),
    mMusicState: document.getElementById('m-music-state'),
    mBtnSound: document.getElementById('m-btn-sound'),
    mSoundState: document.getElementById('m-sound-state'),
    mStageVal: document.getElementById('m-stage-val'),
    mBestVal: document.getElementById('m-best-val'),
    mLinesVal: document.getElementById('m-lines-val'),
    mHolesVal: document.getElementById('m-holes-val'),
    mAiConfidence: document.getElementById('m-ai-confidence'),
    mCopilotFeed: document.getElementById('m-copilot-feed'),
  };

  const buzz = (ms) => {
    try {
      if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  };

  const isDesktopKeyboard = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    window.innerWidth >= 920;

  const startBtnText = (label) => (isDesktopKeyboard() ? `${label} (Enter)` : label);

  // Web Audio Synth
  const sound = {
    enabled: true,
    ctx: null,
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    tone(freq, dur, type = 'sine', vol = 0.06, slideTo = null) {
      const c = this.ensure();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur);
    },
    move() { this.tone(240, 0.04, 'triangle', 0.035); },
    rotate() { this.tone(360, 0.06, 'sine', 0.045, 460); },
    drop() { this.tone(180, 0.08, 'square', 0.04, 90); },
    clear(count) {
      const base = count >= 4 ? 523 : 440;
      this.tone(base, 0.12, 'triangle', 0.07, base * 1.4);
      setTimeout(() => this.tone(base * 1.5, 0.18, 'sine', 0.06), 70);
    },
    glitch() { this.tone(190, 0.18, 'sawtooth', 0.05, 110); },
    hitl() { this.tone(680, 0.14, 'triangle', 0.07, 980); },
    beam() { this.tone(880, 0.25, 'sawtooth', 0.06, 220); },
    over() { this.tone(260, 0.38, 'sawtooth', 0.06, 95); },
  };

  // Game State
  let board = [];
  let bag = [];
  let queue = [];
  let active = null;
  let holdPiece = null;
  let canHold = true;
  let aiSuggestion = null; // { x, y, matrix, isBad, confidence }

  let score = 0;
  let bestScore = Number(localStorage.getItem(BEST_KEY) || 0);
  let linesCleared = 0;
  let combo = 0;
  let pieceCount = 0;
  let hitlTokens = 3;
  let hitlCatches = 0;
  let trapsAvoided = 0;
  let trapsFallenInto = 0;
  let beamCharge = 0;

  let showAiGhost = true;
  let theme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  let musicEnabled = localStorage.getItem(MUSIC_KEY) !== 'off';
  let controlsMode = localStorage.getItem(CONTROLS_KEY) === 'pad' ? 'pad' : 'gestures';
  let pausedByMenu = false;
  let running = false;
  let paused = false;
  let gameOver = false;
  let lastTime = 0;
  let dropAcc = 0;
  let toastTimer = null;

  function getPalette() {
    return THEME_PALETTES[theme] || THEME_PALETTES.dark;
  }

  function getPieceVisuals(cell) {
    const pal = getPalette();
    if (cell && cell.isGlitch) {
      return { color: pal.glitchColor, glow: pal.glitchGlow };
    }
    if (cell && cell.type && pal.clauses[cell.type]) {
      return pal.clauses[cell.type];
    }
    return {
      color: (cell && cell.color) || '#22d3ee',
      glow: (cell && cell.glow) || 'rgba(34, 211, 238, 0.45)',
    };
  }

  function applyTheme(nextTheme) {
    theme = nextTheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    const labelHtml = theme === 'light'
      ? '☀️ <span id="theme-label">Light</span>'
      : '🌙 <span id="theme-label">Dark</span>';
    els.btnTheme.innerHTML = labelHtml;
    els.btnTheme.classList.toggle('active', theme === 'light');
    if (els.mBtnTheme) els.mBtnTheme.classList.toggle('active', theme === 'light');
    if (els.mThemeState) els.mThemeState.textContent = theme === 'light' ? '☀️ Light' : '🌙 Dark';
    if (els.metaThemeColor) {
      els.metaThemeColor.setAttribute('content', theme === 'light' ? '#eef2f7' : '#080d1a');
    }
    renderSideCanvases();
    renderBoard(performance.now());
  }

  function applyControlsMode(nextMode) {
    controlsMode = nextMode === 'pad' ? 'pad' : 'gestures';
    document.documentElement.setAttribute('data-controls', controlsMode);
    localStorage.setItem(CONTROLS_KEY, controlsMode);
    if (els.mBtnControls) els.mBtnControls.classList.toggle('active', controlsMode === 'pad');
    if (els.mControlsLabel) {
      els.mControlsLabel.textContent = controlsMode === 'pad' ? 'On-Screen Pad' : 'Gestures (Fullscreen)';
    }
    requestAnimationFrame(fitBoard);
  }

  function syncMusic() {
    const audio = els.bgmAudio;
    if (!audio) return;
    audio.volume = 0.35;
    els.musicLabel.textContent = musicEnabled ? 'ON' : 'OFF';
    els.btnMusic.classList.toggle('active', musicEnabled);
    if (els.mBtnMusic) els.mBtnMusic.classList.toggle('active', musicEnabled);
    if (els.mMusicState) els.mMusicState.textContent = musicEnabled ? 'ON' : 'OFF';

    const shouldPlay = musicEnabled && running && !paused && !gameOver;
    if (shouldPlay) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  // Helpers
  function cloneMatrix(m) {
    return m.map((r) => r.slice());
  }

  function rotateMatrixCW(m) {
    const N = m.length;
    const out = Array.from({ length: N }, () => Array(N).fill(0));
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        out[c][N - 1 - r] = m[r][c];
      }
    }
    return out;
  }

  function formatACV(val) {
    return '$' + val.toLocaleString('en-US');
  }

  function getStage() {
    let current = STAGES[0];
    for (const s of STAGES) {
      if (linesCleared >= s.minLines) current = s;
    }
    return current;
  }

  function createEmptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  }

  function refillBag() {
    const keys = Object.keys(CLAUSES);
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    bag.push(...keys);
  }

  function makePiece(type, forceGlitch = false) {
    const def = CLAUSES[type];
    const isGlitch = forceGlitch;
    const glitchText = isGlitch
      ? HALLUCINATIONS[Math.floor(Math.random() * HALLUCINATIONS.length)]
      : null;
    return {
      type,
      code: isGlitch ? 'GLITCH' : def.code,
      name: isGlitch ? glitchText : def.name,
      color: isGlitch ? '#fb7185' : def.color,
      glow: isGlitch ? 'rgba(244, 63, 94, 0.7)' : def.glow,
      matrix: cloneMatrix(def.matrix),
      isGlitch,
      x: Math.floor((COLS - def.matrix[0].length) / 2),
      y: 0,
    };
  }

  function pullNextPiece() {
    if (bag.length === 0) refillBag();
    const type = bag.shift();
    pieceCount++;
    const stage = getStage();
    const shouldGlitch =
      pieceCount > 3 &&
      pieceCount % stage.glitchEvery === 0 &&
      !['I', 'O'].includes(type);
    return makePiece(type, shouldGlitch);
  }

  function ensureQueue() {
    while (queue.length < 3) {
      queue.push(pullNextPiece());
    }
  }

  function collides(grid, matrix, px, py) {
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix[r].length; c++) {
        if (!matrix[r][c]) continue;
        const nx = px + c;
        const ny = py + r;
        if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
        if (ny >= 0 && grid[ny][nx]) return true;
      }
    }
    return false;
  }

  function countHoles(grid) {
    let holes = 0;
    for (let c = 0; c < COLS; c++) {
      let seenBlock = false;
      for (let r = 0; r < ROWS; r++) {
        if (grid[r][c]) seenBlock = true;
        else if (seenBlock) holes++;
      }
    }
    return holes;
  }

  // Evaluate candidate board for LexBot AI suggestion
  function scoreBoardHeuristic(grid) {
    let aggregateHeight = 0;
    let completeLines = 0;
    let holes = 0;
    const heights = Array(COLS).fill(0);

    for (let c = 0; c < COLS; c++) {
      let seen = false;
      for (let r = 0; r < ROWS; r++) {
        if (grid[r][c]) {
          if (!seen) {
            heights[c] = ROWS - r;
            seen = true;
          }
        } else if (seen) {
          holes++;
        }
      }
      aggregateHeight += heights[c];
    }

    for (let r = 0; r < ROWS; r++) {
      if (grid[r].every(Boolean)) completeLines++;
    }

    let bumpiness = 0;
    for (let c = 0; c < COLS - 1; c++) {
      bumpiness += Math.abs(heights[c] - heights[c + 1]);
    }

    return completeLines * 7.5 - aggregateHeight * 0.51 - holes * 3.8 - bumpiness * 0.22;
  }

  function computeAiSuggestion(piece) {
    if (!piece) return null;
    const candidates = [];
    let mat = cloneMatrix(piece.matrix);

    for (let rot = 0; rot < 4; rot++) {
      for (let x = -2; x < COLS + 1; x++) {
        if (collides(board, mat, x, 0)) continue;
        let y = 0;
        while (!collides(board, mat, x, y + 1)) y++;

        const sim = board.map((row) => row.slice());
        for (let r = 0; r < mat.length; r++) {
          for (let c = 0; c < mat[r].length; c++) {
            if (mat[r][c] && y + r >= 0 && y + r < ROWS) {
              sim[y + r][x + c] = { color: piece.color, code: piece.code };
            }
          }
        }
        candidates.push({
          x,
          y,
          matrix: cloneMatrix(mat),
          score: scoreBoardHeuristic(sim),
        });
      }
      mat = rotateMatrixCW(mat);
    }

    if (candidates.length === 0) return null;
    candidates.sort((a, b) => b.score - a.score);

    // ~20% chance LexBot hallucinates a terrible spot with high fake confidence
    const isBad = !piece.isGlitch && candidates.length > 4 && Math.random() < 0.2;
    const pick = isBad
      ? candidates[Math.max(candidates.length - 1 - Math.floor(Math.random() * 3), 1)]
      : candidates[0];

    const confidence = isBad
      ? (97.5 + Math.random() * 2.4).toFixed(1)
      : (88.0 + Math.random() * 9.5).toFixed(1);

    return {
      x: pick.x,
      y: pick.y,
      matrix: pick.matrix,
      isBad,
      confidence,
    };
  }

  function showToast(msg, tone = 'good') {
    els.boardToast.textContent = msg;
    els.boardToast.className = `board-toast ${tone}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.boardToast.classList.add('hidden');
    }, 1350);
  }

  function updateCopilotMessage(piece) {
    if (!piece) return;
    let badgeText = '';
    let badgeClass = 'conf-badge';
    let feedHtml = '';

    if (piece.isGlitch) {
      badgeText = 'HALLUCINATION!';
      badgeClass = 'conf-badge glitch';
      feedHtml =
        `⚠️ <strong>Model Glitch!</strong> Inserted <em>"${piece.name}"</em>. Use HITL (<kbd>R</kbd>) to reject or scrub it in a full row!`;
    } else if (aiSuggestion) {
      badgeText = `${aiSuggestion.confidence}% CONFIDENT`;
      badgeClass = aiSuggestion.isBad ? 'conf-badge drift' : 'conf-badge';
      feedHtml = aiSuggestion.isBad
        ? `🤖 Suggesting <strong>${piece.code}</strong> placement. <em>(Verify carefully—LexBot looks suspiciously confident!)</em>`
        : `🤖 Drafted <strong>${piece.name}</strong>. Cyan ghost shows optimal playbook slot.`;
    }

    if (badgeText) {
      els.aiConfidence.textContent = badgeText;
      els.aiConfidence.className = badgeClass;
      els.copilotFeed.innerHTML = feedHtml;
      if (els.mAiConfidence) {
        els.mAiConfidence.textContent = badgeText;
        els.mAiConfidence.className = badgeClass;
      }
      if (els.mCopilotFeed) {
        els.mCopilotFeed.innerHTML = feedHtml;
      }
    }
  }

  function spawnPiece(fromHold = null) {
    ensureQueue();
    active = fromHold ? makePiece(fromHold.type, fromHold.isGlitch) : queue.shift();
    if (fromHold) {
      active.name = fromHold.name;
    }
    ensureQueue();

    if (collides(board, active.matrix, active.x, active.y)) {
      triggerGameOver();
      return;
    }

    if (active.isGlitch) sound.glitch();
    aiSuggestion = computeAiSuggestion(active);
    updateCopilotMessage(active);
    syncUI();
  }

  function matricesMatchPlacement(p, sug) {
    if (!p || !sug) return false;
    if (p.x !== sug.x || p.y !== sug.y) return false;
    if (p.matrix.length !== sug.matrix.length) return false;
    for (let r = 0; r < p.matrix.length; r++) {
      for (let c = 0; c < p.matrix[r].length; c++) {
        if (Boolean(p.matrix[r][c]) !== Boolean(sug.matrix[r][c])) return false;
      }
    }
    return true;
  }

  function lockPiece() {
    if (!active) return;

    // Track whether player followed or dodged a bad AI suggestion
    if (aiSuggestion && !active.isGlitch) {
      const followed = matricesMatchPlacement(active, aiSuggestion);
      if (aiSuggestion.isBad) {
        if (followed) {
          trapsFallenInto++;
          showToast('Oops! AI Drift Trap!', 'warn');
        } else {
          trapsAvoided++;
          score += 2500;
        }
      } else if (followed) {
        score += 1500;
      }
    }

    for (let r = 0; r < active.matrix.length; r++) {
      for (let c = 0; c < active.matrix[r].length; c++) {
        if (!active.matrix[r][c]) continue;
        const gy = active.y + r;
        const gx = active.x + c;
        if (gy < 0) {
          triggerGameOver();
          return;
        }
        board[gy][gx] = {
          type: active.type,
          color: active.color,
          glow: active.glow,
          code: active.code,
          isGlitch: active.isGlitch,
        };
      }
    }

    sound.drop();
    buzz(12);
    canHold = true;
    clearCompletedRows();
    spawnPiece();
  }

  function clearCompletedRows() {
    const fullRows = [];
    for (let r = 0; r < ROWS; r++) {
      if (board[r].every(Boolean)) fullRows.push(r);
    }

    if (fullRows.length === 0) {
      combo = 0;
      return;
    }

    let scrubbedGlitches = 0;
    for (const r of fullRows) {
      if (board[r].some((cell) => cell && cell.isGlitch)) scrubbedGlitches++;
    }

    // Remove cleared rows from bottom up
    board = board.filter((_, idx) => !fullRows.includes(idx));
    while (board.length < ROWS) {
      board.unshift(Array(COLS).fill(null));
    }

    const count = fullRows.length;
    combo++;
    linesCleared += count;

    const baseTable = [0, 15000, 35000, 65000, 120000];
    const gained =
      baseTable[Math.min(count, 4)] +
      (combo > 1 ? (combo - 1) * 10000 : 0) +
      scrubbedGlitches * 25000;
    score += gained;

    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }

    // Charge Beam & earn HITL token every 4 lines
    const prevFour = Math.floor((linesCleared - count) / 4);
    const currFour = Math.floor(linesCleared / 4);
    if (currFour > prevFour && hitlTokens < MAX_HITL) {
      hitlTokens++;
    }

    const chargeGain = count === 1 ? 25 : count === 2 ? 55 : 100;
    beamCharge = Math.min(100, beamCharge + chargeGain);

    sound.clear(count);
    buzz(count >= 4 ? [30, 40, 30, 40, 60] : 30 * count);

    if (count >= 4) {
      showToast(`FULL EXECUTION! +${formatACV(gained)}`, 'good');
    } else if (scrubbedGlitches > 0) {
      showToast(`GLITCH SCRUBBED! +${formatACV(gained)}`, 'good');
    } else if (combo > 1) {
      showToast(`DEAL COMBO x${combo}! +${formatACV(gained)}`, 'good');
    } else {
      showToast(`SIGNED & SHIPPED! +${formatACV(gained)}`, 'good');
    }
  }

  function moveActive(dx, dy) {
    if (!running || paused || gameOver || !active) return false;
    if (!collides(board, active.matrix, active.x + dx, active.y + dy)) {
      active.x += dx;
      active.y += dy;
      if (dx !== 0) sound.move();
      return true;
    }
    if (dy > 0) {
      lockPiece();
    }
    return false;
  }

  function rotateActive() {
    if (!running || paused || gameOver || !active) return;
    if (active.type === 'O') return;
    const rotated = rotateMatrixCW(active.matrix);
    const kicks = [0, -1, 1, -2, 2];
    for (const kx of kicks) {
      if (!collides(board, rotated, active.x + kx, active.y)) {
        active.matrix = rotated;
        active.x += kx;
        sound.rotate();
        return;
      }
    }
    // Try slight upward kick near bottom
    if (!collides(board, rotated, active.x, active.y - 1)) {
      active.matrix = rotated;
      active.y -= 1;
      sound.rotate();
    }
  }

  function hardDrop() {
    if (!running || paused || gameOver || !active) return;
    let dist = 0;
    while (!collides(board, active.matrix, active.x, active.y + 1)) {
      active.y++;
      dist++;
    }
    score += dist * 200;
    lockPiece();
  }

  function holdActive() {
    if (!running || paused || gameOver || !active || !canHold) return;
    canHold = false;
    sound.rotate();
    const prev = holdPiece;
    holdPiece = {
      type: active.type,
      code: active.code,
      name: active.name,
      color: active.color,
      glow: active.glow,
      isGlitch: active.isGlitch,
    };
    spawnPiece(prev);
  }

  function rejectGlitch() {
    if (!running || paused || gameOver || !active) return;
    if (!active.isGlitch) {
      showToast('HITL only rejects Glitch blocks!', 'warn');
      return;
    }
    if (hitlTokens <= 0) {
      showToast('No HITL Tokens left!', 'danger');
      return;
    }
    hitlTokens--;
    hitlCatches++;
    score += 18000;
    sound.hitl();
    buzz(40);
    showToast('HALLUCINATION REJECTED! +$18k', 'good');
    spawnPiece();
  }

  function fireRedlineBeam() {
    if (!running || paused || gameOver || beamCharge < 100) return;

    // Pick lowest non-empty row with holes or glitch blocks, else lowest non-empty row
    let targetRow = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      const hasBlocks = board[r].some(Boolean);
      if (!hasBlocks) continue;
      const hasGaps = board[r].some((c) => !c);
      const hasGlitch = board[r].some((c) => c && c.isGlitch);
      if (hasGaps || hasGlitch) {
        targetRow = r;
        break;
      }
      if (targetRow === -1) targetRow = r;
    }

    if (targetRow === -1) {
      showToast('Board already spotless!', 'warn');
      return;
    }

    board.splice(targetRow, 1);
    board.unshift(Array(COLS).fill(null));
    beamCharge = 0;
    linesCleared++;
    score += 30000;
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(BEST_KEY, String(bestScore));
    }
    sound.beam();
    buzz(60);
    showToast('AI REDLINE BEAM! Row Cleared +$30k', 'good');
    aiSuggestion = computeAiSuggestion(active);
    syncUI();
  }

  function getPlayerTitle() {
    const holes = countHoles(board);
    if (score >= 400000 && holes <= 3) return 'Zero-Loophole General Counsel';
    if (hitlCatches >= 3 && trapsFallenInto === 0) return 'Human-in-the-Loop Champion';
    if (trapsFallenInto >= 3) return 'AI Blind-Truster';
    if (linesCleared >= 25) return 'EOQ Deal Closer';
    if (score >= 150000) return 'Senior Legal Ops Architect';
    return 'Junior Redline Specialist';
  }

  function triggerGameOver() {
    running = false;
    gameOver = true;
    syncMusic();
    sound.over();

    els.overlayBadge.textContent = 'EOQ AUDIT COMPLETE';
    els.overlayTitle.textContent = 'Deal Bottleneck!';
    els.overlayDesc.textContent = 'Your contract backlog overflowed the queue.';
    els.gameoverStats.classList.remove('hidden');
    els.rankTitle.textContent = getPlayerTitle();
    els.finalAcv.textContent = formatACV(score);
    els.finalLines.textContent = String(linesCleared);
    els.finalCatches.textContent = String(hitlCatches);
    els.finalTraps.textContent = String(trapsAvoided);
    els.btnStart.textContent = startBtnText('Draft Again');
    els.overlay.classList.remove('hidden');
    syncUI();
  }

  function startNewGame() {
    board = createEmptyBoard();
    bag = [];
    queue = [];
    holdPiece = null;
    canHold = true;
    score = 0;
    linesCleared = 0;
    combo = 0;
    pieceCount = 0;
    hitlTokens = 3;
    hitlCatches = 0;
    trapsAvoided = 0;
    trapsFallenInto = 0;
    beamCharge = 0;
    dropAcc = 0;
    gameOver = false;
    paused = false;
    running = true;

    els.gameoverStats.classList.add('hidden');
    els.overlay.classList.add('hidden');
    els.btnPause.textContent = '⏸ Pause';
    if (els.mBtnPause) els.mBtnPause.textContent = '⏸';

    if (els.bgmAudio) els.bgmAudio.currentTime = 0;
    syncMusic();
    spawnPiece();
    lastTime = performance.now();
    requestAnimationFrame(loop);
  }

  function togglePause() {
    if (!running || gameOver) return;
    paused = !paused;
    syncMusic();
    els.btnPause.textContent = paused ? '▶ Resume' : '⏸ Pause';
    if (els.mBtnPause) els.mBtnPause.textContent = paused ? '▶' : '⏸';
    if (paused) {
      els.overlayBadge.textContent = 'NEGOTIATION PAUSED';
      els.overlayTitle.textContent = 'Coffee Break';
      els.overlayDesc.textContent = isDesktopKeyboard()
        ? 'Press P or click Resume to jump back into the deal queue.'
        : 'Tap Resume to jump back into the deal queue.';
      els.gameoverStats.classList.add('hidden');
      els.btnStart.textContent = 'Resume Drafting';
      els.overlay.classList.remove('hidden');
    } else {
      els.overlay.classList.add('hidden');
      lastTime = performance.now();
      requestAnimationFrame(loop);
    }
  }

  // Rendering
  function drawBlock(c2d, x, y, size, cell, isGlitchFlicker = false) {
    const pad = 2;
    const bx = x * size + pad;
    const by = y * size + pad;
    const bs = size - pad * 2;
    const pal = getPalette();
    const vis = getPieceVisuals(cell);

    c2d.save();
    c2d.fillStyle = vis.color;
    c2d.shadowColor = vis.glow;
    c2d.shadowBlur = isGlitchFlicker ? 14 : 6;
    c2d.beginPath();
    c2d.roundRect(bx, by, bs, bs, 5);
    c2d.fill();

    // Inner highlight
    c2d.shadowBlur = 0;
    c2d.fillStyle = pal.blockHighlight;
    c2d.fillRect(bx + 3, by + 2, bs - 6, 4);

    if (cell.isGlitch) {
      c2d.strokeStyle = pal.glitchStroke;
      c2d.lineWidth = 1.5;
      c2d.strokeRect(bx + 2, by + 2, bs - 4, bs - 4);
    }
    c2d.restore();
  }

  function drawGhost(matrix, gx, gy, strokeColor, dashed = false) {
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.6;
    if (dashed) ctx.setLineDash([4, 3]);
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix[r].length; c++) {
        if (!matrix[r][c]) continue;
        const px = (gx + c) * CELL + 3;
        const py = (gy + r) * CELL + 3;
        ctx.strokeRect(px, py, CELL - 6, CELL - 6);
      }
    }
    ctx.restore();
  }

  function renderBoard(now = 0) {
    const pal = getPalette();
    ctx.clearRect(0, 0, boardCanvas.width, boardCanvas.height);

    // Grid lines
    ctx.strokeStyle = pal.gridLine;
    ctx.lineWidth = 1;
    for (let c = 1; c < COLS; c++) {
      ctx.beginPath();
      ctx.moveTo(c * CELL, 0);
      ctx.lineTo(c * CELL, ROWS * CELL);
      ctx.stroke();
    }
    for (let r = 1; r < ROWS; r++) {
      ctx.beginPath();
      ctx.moveTo(0, r * CELL);
      ctx.lineTo(COLS * CELL, r * CELL);
      ctx.stroke();
    }

    // Locked cells
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (board[r][c]) {
          drawBlock(ctx, c, r, CELL, board[r][c]);
        }
      }
    }

    if (active) {
      // LexBot AI Ghost Suggestion
      if (showAiGhost && aiSuggestion && !active.isGlitch) {
        const ghostColor = aiSuggestion.isBad ? pal.aiBadGhost : pal.aiGoodGhost;
        drawGhost(aiSuggestion.matrix, aiSuggestion.x, aiSuggestion.y, ghostColor, true);
      }

      // Player's drop ghost
      let gy = active.y;
      while (!collides(board, active.matrix, active.x, gy + 1)) gy++;
      drawGhost(active.matrix, active.x, gy, pal.playerGhost, false);

      // Active piece
      const flicker = active.isGlitch && Math.floor(now / 120) % 2 === 0;
      for (let r = 0; r < active.matrix.length; r++) {
        for (let c = 0; c < active.matrix[r].length; c++) {
          if (active.matrix[r][c]) {
            drawBlock(ctx, active.x + c, active.y + r, CELL, active, flicker);
          }
        }
      }
    }
  }

  function renderMiniPreview(c2d, canvas, piece, offsetY = null, size = 22) {
    if (!piece) return;
    const def = CLAUSES[piece.type];
    const m = def.matrix;
    let minC = m[0].length, maxC = 0, minR = m.length, maxR = 0;
    for (let r = 0; r < m.length; r++) {
      for (let c = 0; c < m[r].length; c++) {
        if (m[r][c]) {
          minC = Math.min(minC, c);
          maxC = Math.max(maxC, c);
          minR = Math.min(minR, r);
          maxR = Math.max(maxR, r);
        }
      }
    }
    const w = (maxC - minC + 1) * size;
    const h = (maxR - minR + 1) * size;
    const startX = (canvas.width - w) / 2 - minC * size;
    const topY = offsetY === null ? (canvas.height - h) / 2 : offsetY;
    const startY = topY - minR * size;

    const vis = getPieceVisuals(piece);
    for (let r = 0; r < m.length; r++) {
      for (let c = 0; c < m[r].length; c++) {
        if (!m[r][c]) continue;
        const bx = startX + c * size + 1;
        const by = startY + r * size + 1;
        c2d.fillStyle = vis.color;
        c2d.beginPath();
        c2d.roundRect(bx, by, size - 2, size - 2, 3);
        c2d.fill();
      }
    }
  }

  function renderSideCanvases() {
    const pal = getPalette();
    holdCtx.clearRect(0, 0, holdCanvas.width, holdCanvas.height);
    if (holdPiece) {
      renderMiniPreview(holdCtx, holdCanvas, holdPiece, 24, 22);
      els.holdName.textContent = `${holdPiece.code} — ${holdPiece.name}`;
    } else {
      els.holdName.textContent = 'Empty Parking Lot';
    }

    nextCtx.clearRect(0, 0, nextCanvas.width, nextCanvas.height);
    queue.slice(0, 3).forEach((p, idx) => {
      const slotTop = 14 + idx * 72;
      renderMiniPreview(nextCtx, nextCanvas, p, slotTop, 18);
      nextCtx.fillStyle = p.isGlitch ? pal.queueGlitchText : pal.queueText;
      nextCtx.font = '700 10px Inter, sans-serif';
      nextCtx.textAlign = 'center';
      nextCtx.fillText(p.isGlitch ? '⚠ GLITCH CLAUSE' : p.code, nextCanvas.width / 2, slotTop + 48);
    });

    if (mHoldCtx && mHoldCanvas) {
      mHoldCtx.clearRect(0, 0, mHoldCanvas.width, mHoldCanvas.height);
      if (holdPiece) renderMiniPreview(mHoldCtx, mHoldCanvas, holdPiece, null, 9);
    }
    if (mNextCtx && mNextCanvas) {
      mNextCtx.clearRect(0, 0, mNextCanvas.width, mNextCanvas.height);
      if (queue[0]) renderMiniPreview(mNextCtx, mNextCanvas, queue[0], null, 9);
    }
  }

  function syncUI() {
    const stage = getStage();
    const holesCount = countHoles(board);
    const acvStr = formatACV(score);
    const bestStr = formatACV(bestScore);

    els.score.textContent = acvStr;
    els.best.textContent = bestStr;
    els.lines.textContent = String(linesCleared);
    els.holes.textContent = String(holesCount);
    els.quarterBadge.textContent = stage.quarter;
    els.stageName.textContent = stage.name;
    els.speedLabel.textContent = `${(780 / stage.interval).toFixed(1)}x`;

    if (els.mScore) els.mScore.textContent = acvStr;
    if (els.mStageVal) els.mStageVal.textContent = `${stage.quarter} · ${stage.name}`;
    if (els.mBestVal) els.mBestVal.textContent = bestStr;
    if (els.mLinesVal) els.mLinesVal.textContent = String(linesCleared);
    if (els.mHolesVal) els.mHolesVal.textContent = String(holesCount);

    if (active) {
      els.clausePill.textContent = active.isGlitch
        ? `⚠ GLITCH: ${active.name}`
        : `${active.code} • ${active.name}`;
      els.clausePill.classList.toggle('glitch', active.isGlitch);
    }

    if (combo > 1) {
      els.comboPill.textContent = `COMBO x${combo}`;
      els.comboPill.classList.remove('hidden');
    } else {
      els.comboPill.classList.add('hidden');
    }

    // HITL pips & button states
    els.hitlPips.innerHTML = '';
    for (let i = 0; i < MAX_HITL; i++) {
      const pip = document.createElement('span');
      pip.className = 'pip' + (i < hitlTokens ? ' filled' : '');
      els.hitlPips.appendChild(pip);
    }
    const canReject = Boolean(running && !paused && active && active.isGlitch && hitlTokens > 0);
    els.btnHitl.disabled = !canReject;
    if (els.mBtnHitl) els.mBtnHitl.disabled = !canReject;
    if (els.mHitlCount) els.mHitlCount.textContent = String(hitlTokens);

    // Beam meter & button states
    els.beamFill.style.width = `${beamCharge}%`;
    const canBeam = Boolean(running && !paused && beamCharge >= 100);
    els.btnBeam.disabled = !canBeam;
    if (els.mBtnBeam) els.mBtnBeam.disabled = !canBeam;
    if (els.mBeamPct) els.mBeamPct.textContent = `${beamCharge}%`;

    renderSideCanvases();
  }

  function loop(now) {
    if (!running || paused || gameOver) return;
    const dt = Math.min(now - lastTime, 100);
    lastTime = now;
    dropAcc += dt;

    const stage = getStage();
    if (dropAcc >= stage.interval) {
      dropAcc = 0;
      moveActive(0, 1);
      syncUI();
    }

    renderBoard(now);
    requestAnimationFrame(loop);
  }

  // Event Listeners
  window.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    if (e.code === 'Enter' && (!running || gameOver)) {
      startNewGame();
      return;
    }
    if (e.code === 'KeyP' || e.code === 'Escape') {
      if (!els.helpModal.classList.contains('hidden')) {
        closeMenuModal();
      } else {
        togglePause();
      }
      return;
    }
    if (!running || paused || gameOver) return;

    switch (e.code) {
      case 'ArrowLeft':
        moveActive(-1, 0);
        break;
      case 'ArrowRight':
        moveActive(1, 0);
        break;
      case 'ArrowDown':
        if (moveActive(0, 1)) score += 100;
        break;
      case 'ArrowUp':
      case 'KeyZ':
      case 'KeyX':
        rotateActive();
        break;
      case 'Space':
        hardDrop();
        break;
      case 'KeyC':
      case 'ShiftLeft':
      case 'ShiftRight':
        holdActive();
        break;
      case 'KeyR':
        rejectGlitch();
        break;
      case 'KeyE':
        fireRedlineBeam();
        break;
      default:
        return;
    }
    syncUI();
    renderBoard(performance.now());
  });

  const playable = () => running && !paused && !gameOver;
  const afterInput = () => { syncUI(); renderBoard(performance.now()); };

  function toggleTheme() {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }

  function toggleAiGhost() {
    showAiGhost = !showAiGhost;
    els.aiGhostLabel.textContent = showAiGhost ? 'ON' : 'OFF';
    els.btnAiGhost.classList.toggle('active', showAiGhost);
    if (els.mBtnAiGhost) els.mBtnAiGhost.classList.toggle('active', showAiGhost);
    if (els.mGhostState) els.mGhostState.textContent = showAiGhost ? 'ON' : 'OFF';
    renderBoard(performance.now());
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    localStorage.setItem(MUSIC_KEY, musicEnabled ? 'on' : 'off');
    syncMusic();
  }

  function toggleSound() {
    sound.enabled = !sound.enabled;
    els.soundLabel.textContent = sound.enabled ? 'ON' : 'OFF';
    els.btnSound.classList.toggle('active', sound.enabled);
    if (els.mBtnSound) els.mBtnSound.classList.toggle('active', sound.enabled);
    if (els.mSoundState) els.mSoundState.textContent = sound.enabled ? 'ON' : 'OFF';
  }

  function toggleControlsMode() {
    applyControlsMode(controlsMode === 'pad' ? 'gestures' : 'pad');
  }

  function openMenuModal() {
    if (running && !paused && !gameOver) {
      pausedByMenu = true;
      paused = true;
      syncMusic();
      els.btnPause.textContent = '▶ Resume';
      if (els.mBtnPause) els.mBtnPause.textContent = '▶';
    }
    els.helpModal.classList.remove('hidden');
  }

  function closeMenuModal() {
    els.helpModal.classList.add('hidden');
    if (pausedByMenu) {
      pausedByMenu = false;
      if (running && paused && !gameOver) {
        paused = false;
        syncMusic();
        els.btnPause.textContent = '⏸ Pause';
        if (els.mBtnPause) els.mBtnPause.textContent = '⏸';
        lastTime = performance.now();
        requestAnimationFrame(loop);
      }
    }
  }

  els.btnStart.addEventListener('click', () => {
    if (paused) togglePause();
    else startNewGame();
  });

  els.btnPause.addEventListener('click', togglePause);
  if (els.mBtnPause) els.mBtnPause.addEventListener('click', togglePause);

  els.btnHitl.addEventListener('click', () => {
    rejectGlitch();
    afterInput();
  });
  els.btnBeam.addEventListener('click', () => {
    fireRedlineBeam();
    afterInput();
  });

  els.btnTheme.addEventListener('click', toggleTheme);
  if (els.mBtnTheme) els.mBtnTheme.addEventListener('click', toggleTheme);

  if (els.mBtnControls) els.mBtnControls.addEventListener('click', toggleControlsMode);

  els.btnAiGhost.addEventListener('click', toggleAiGhost);
  if (els.mBtnAiGhost) els.mBtnAiGhost.addEventListener('click', toggleAiGhost);

  els.btnMusic.addEventListener('click', toggleMusic);
  if (els.mBtnMusic) els.mBtnMusic.addEventListener('click', toggleMusic);

  els.btnSound.addEventListener('click', toggleSound);
  if (els.mBtnSound) els.mBtnSound.addEventListener('click', toggleSound);

  els.btnHelp.addEventListener('click', openMenuModal);
  if (els.mBtnMenu) els.mBtnMenu.addEventListener('click', openMenuModal);
  els.btnCloseHelp.addEventListener('click', closeMenuModal);
  els.helpModal.addEventListener('click', (e) => {
    if (e.target === els.helpModal) closeMenuModal();
  });

  const mHoldPreview = document.querySelector('.mhud-preview[data-act="hold"]');
  if (mHoldPreview) {
    mHoldPreview.addEventListener('pointerdown', (e) => {
      if (!playable()) return;
      e.preventDefault();
      holdActive();
      afterInput();
    });
  }

  /* ======================================================================
     Canvas Sizing (runs post-layout; measures .board-stage, never .canvas-wrap)
     ====================================================================== */
  function fitBoard() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const stageEl = document.querySelector('.board-stage');
    const frameEl = document.querySelector('.board-frame');
    const wrapEl = boardCanvas.parentElement;

    if (!stageEl || !frameEl || !wrapEl) return;

    const frameCS = getComputedStyle(frameEl);
    const framePadX =
      parseFloat(frameCS.paddingLeft) +
      parseFloat(frameCS.paddingRight) +
      parseFloat(frameCS.borderLeftWidth) +
      parseFloat(frameCS.borderRightWidth);
    const framePadY =
      parseFloat(frameCS.paddingTop) +
      parseFloat(frameCS.paddingBottom) +
      parseFloat(frameCS.borderTopWidth) +
      parseFloat(frameCS.borderBottomWidth);

    let availW;
    let availH;

    if (window.innerWidth < 920) {
      // Measure the definite Row 2 grid cell directly (never canvas.parentElement).
      availW = Math.max(120, stageEl.clientWidth - framePadX - 4);
      availH = Math.max(240, stageEl.clientHeight - framePadY - 4);
    } else {
      availW = Math.min(346, Math.max(240, stageEl.clientWidth - framePadX - 4));
      availH = Math.max(580, window.innerHeight - 165);
    }

    const cssW = Math.floor(Math.min(availW, availH / 2));
    const cssH = cssW * 2;

    // Give both .canvas-wrap and #board-canvas a definite size to avoid circularity.
    wrapEl.style.width = cssW + 'px';
    wrapEl.style.height = cssH + 'px';
    boardCanvas.style.maxWidth = 'none';
    boardCanvas.style.width = cssW + 'px';
    boardCanvas.style.height = cssH + 'px';

    boardCanvas.width = Math.round(COLS * CELL * dpr);
    boardCanvas.height = Math.round(ROWS * CELL * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    renderBoard(performance.now());
  }

  window.addEventListener('resize', () => requestAnimationFrame(fitBoard));
  window.addEventListener('orientationchange', () => setTimeout(fitBoard, 150));

  /* ======================================================================
     Board Gestures: drag to move, tap to rotate, flick down to hard drop
     ====================================================================== */
  const SWIPE_CELL = 24;
  const FLICK_PX = 80;
  const FLICK_MS = 260;
  const TAP_PX = 12;

  let pStartX = 0, pStartY = 0, pLastX = 0, pLastY = 0, pStartT = 0;
  let pMoved = false, pDraggedHoriz = false, pActive = false;

  boardCanvas.style.touchAction = 'none';
  document.documentElement.style.overscrollBehavior = 'contain';

  boardCanvas.addEventListener('pointerdown', (e) => {
    if (!playable()) return;
    pActive = true;
    try { boardCanvas.setPointerCapture(e.pointerId); } catch (_) {}
    pStartX = pLastX = e.clientX;
    pStartY = pLastY = e.clientY;
    pStartT = performance.now();
    pMoved = false;
    pDraggedHoriz = false;
    e.preventDefault();
  });

  boardCanvas.addEventListener('pointermove', (e) => {
    if (!pActive || !playable()) return;
    e.preventDefault();

    const dx = e.clientX - pLastX;
    const dy = e.clientY - pLastY;

    if (Math.abs(dx) >= SWIPE_CELL && Math.abs(dx) >= Math.abs(dy)) {
      const steps = Math.trunc(dx / SWIPE_CELL);
      for (let i = 0; i < Math.abs(steps); i++) moveActive(Math.sign(dx), 0);
      pLastX = e.clientX;
      pMoved = true;
      pDraggedHoriz = true;
      afterInput();
    } else if (dy >= SWIPE_CELL) {
      if (moveActive(0, 1)) score += 100;
      pLastY = e.clientY;
      pMoved = true;
      afterInput();
    }
  });

  function endPointer(e) {
    if (!pActive) return;
    pActive = false;
    if (!playable()) return;

    const dt = performance.now() - pStartT;
    const dx = e.clientX - pStartX;
    const dy = e.clientY - pStartY;

    if (!pMoved && Math.hypot(dx, dy) < TAP_PX && dt < 300) {
      rotateActive();
      buzz(8);
    } else if (!pDraggedHoriz && dy > FLICK_PX && dt < FLICK_MS && Math.abs(dx) < FLICK_PX) {
      hardDrop();
      buzz(25);
    } else if (!pDraggedHoriz && dy < -FLICK_PX && dt < FLICK_MS && Math.abs(dx) < FLICK_PX) {
      holdActive();
      buzz(15);
    }
    afterInput();
  }

  boardCanvas.addEventListener('pointerup', endPointer);
  boardCanvas.addEventListener('pointercancel', () => { pActive = false; });

  /* ======================================================================
     Control Buttons: pointerdown + auto-repeat on movement only
     ====================================================================== */
  const HOLD_DELAY = 250;
  const HOLD_RATE = 60;

  const ACTIONS = {
    left:   () => moveActive(-1, 0),
    right:  () => moveActive(1, 0),
    down:   () => { if (moveActive(0, 1)) score += 100; },
    rotate: () => rotateActive(),
    drop:   () => { hardDrop(); buzz(25); },
    hold:   () => holdActive(),
    reject: () => { rejectGlitch(); },
    beam:   () => { fireRedlineBeam(); },
  };

  const REPEATS = new Set(['left', 'right', 'down']);

  document.querySelectorAll('.touch-controls button').forEach((btn) => {
    btn.style.touchAction = 'none';
    let delayT = 0, repeatT = 0;

    const fire = () => {
      const act = ACTIONS[btn.dataset.act];
      if (!act || !playable()) return;
      act();
      afterInput();
    };

    const stop = () => {
      clearTimeout(delayT);
      clearInterval(repeatT);
      delayT = repeatT = 0;
    };

    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled || !playable()) return;
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
      fire();
      if (!REPEATS.has(btn.dataset.act)) return;
      delayT = setTimeout(() => {
        repeatT = setInterval(fire, HOLD_RATE);
      }, HOLD_DELAY);
    });

    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) =>
      btn.addEventListener(ev, stop));
  });

  window.addEventListener('blur', () => {
    pActive = false;
    document.querySelectorAll('.touch-controls button')
      .forEach((b) => b.dispatchEvent(new Event('pointercancel')));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && running && !paused && !gameOver) togglePause();
  });

  /* ======================================================================
     iOS Zoom Prevention & Touch Copy
     ====================================================================== */
  const shell = document.querySelector('.app-shell') || document.body;
  shell.style.touchAction = 'manipulation';
  boardCanvas.style.touchAction = 'none';

  [shell.style, document.body.style].forEach((s) => {
    s.webkitUserSelect = 'none';
    s.userSelect = 'none';
    s.webkitTouchCallout = 'none';
  });

  ['gesturestart', 'gesturechange', 'gestureend'].forEach((ev) => {
    document.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  });

  let lastTouchEnd = 0;
  boardCanvas.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd < 350) e.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });

  if (window.visualViewport) {
    let vvT = 0;
    window.visualViewport.addEventListener('resize', () => {
      clearTimeout(vvT);
      vvT = setTimeout(fitBoard, 200);
    });
  }

  // Initial Paint (deferred fitBoard runs after CSS grid layout resolves)
  board = createEmptyBoard();
  els.best.textContent = formatACV(bestScore);
  els.btnStart.textContent = startBtnText('Start Drafting');
  if (!isDesktopKeyboard() && els.overlayDesc && els.overlayDesc.parentElement) {
    const hint = document.createElement('p');
    hint.className = 'touch-hint';
    hint.textContent = 'Drag ↔ move · Tap rotate · Flick ↓ drop · Swipe ↑ hold';
    hint.style.cssText = 'margin:.2rem 0 0;font-size:11px;letter-spacing:.04em;opacity:.7;text-align:center';
    els.overlayDesc.parentElement.appendChild(hint);
  }
  applyControlsMode(controlsMode);
  applyTheme(theme);
  syncMusic();
  syncUI();
  requestAnimationFrame(fitBoard);
  window.addEventListener('load', fitBoard);
})();
