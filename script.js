(() => {
  /* =========================================================================
     1. SVG ASET 8 BUAH 3D REALISTIS ULTRA-TAJAM & CROWN REALISTIS
  ========================================================================= */
  const FRUIT_SVGS = {
    orange: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="orgBody" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#fff3b0"/>
          <stop offset="28%" stop-color="#ffb300"/>
          <stop offset="68%" stop-color="#f57c00"/>
          <stop offset="100%" stop-color="#bf360c"/>
        </radialGradient>
        <linearGradient id="orgLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#81c784"/><stop offset="100%" stop-color="#1b5e20"/>
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="69" rx="20" ry="5" fill="rgba(0,0,0,0.45)"/>
      <circle cx="40" cy="44" r="26" fill="url(#orgBody)"/>
      <ellipse cx="30" cy="31" rx="8" ry="4.5" transform="rotate(-25 30 31)" fill="rgba(255,255,255,0.45)"/>
      <circle cx="47" cy="48" r="1" fill="#d84315" opacity="0.55"/>
      <circle cx="52" cy="42" r="1" fill="#d84315" opacity="0.55"/>
      <circle cx="44" cy="54" r="1" fill="#d84315" opacity="0.55"/>
      <path d="M40 18 C46 10, 60 11, 58 19 C52 22, 45 20, 40 18 Z" fill="url(#orgLeaf)" stroke="#1b5e20" stroke-width="1"/>
      <rect x="38" y="13" width="4" height="7" rx="2" fill="#4e342e"/>
    </svg>`,

    lemon: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="lemBody" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="30%" stop-color="#fff176"/>
          <stop offset="72%" stop-color="#fdd835"/>
          <stop offset="100%" stop-color="#f57f17"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="68" rx="21" ry="5" fill="rgba(0,0,0,0.45)"/>
      <ellipse cx="40" cy="43" rx="27" ry="20" transform="rotate(-22 40 43)" fill="url(#lemBody)"/>
      <circle cx="16" cy="53" r="5" fill="#fbc02d"/>
      <circle cx="64" cy="33" r="5" fill="#fff176"/>
      <ellipse cx="32" cy="33" rx="10" ry="4" transform="rotate(-22 32 33)" fill="rgba(255,255,255,0.55)"/>
      <path d="M49 20 C56 12, 68 16, 64 24 C57 26, 52 23, 49 20 Z" fill="#43a047" stroke="#1b5e20" stroke-width="1"/>
    </svg>`,

    grape: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="grpOrb" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#f3e5f5"/>
          <stop offset="32%" stop-color="#ce93d8"/>
          <stop offset="72%" stop-color="#8e24aa"/>
          <stop offset="100%" stop-color="#38006b"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="72" rx="18" ry="4.5" fill="rgba(0,0,0,0.45)"/>
      <path d="M40 19 L40 9 M31 16 C37 10, 49 11, 52 18" stroke="#388e3c" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <circle cx="31" cy="28" r="9.5" fill="url(#grpOrb)"/><circle cx="49" cy="28" r="9.5" fill="url(#grpOrb)"/>
      <circle cx="25" cy="41" r="9.5" fill="url(#grpOrb)"/><circle cx="40" cy="41" r="9.5" fill="url(#grpOrb)"/><circle cx="55" cy="41" r="9.5" fill="url(#grpOrb)"/>
      <circle cx="32" cy="54" r="9.5" fill="url(#grpOrb)"/><circle cx="48" cy="54" r="9.5" fill="url(#grpOrb)"/>
      <circle cx="40" cy="65" r="9" fill="url(#grpOrb)"/>
    </svg>`,

    cherry: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="chrOrb" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#ffcdd2"/>
          <stop offset="30%" stop-color="#ff1744"/>
          <stop offset="72%" stop-color="#c2185b"/>
          <stop offset="100%" stop-color="#560027"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="70" rx="23" ry="5" fill="rgba(0,0,0,0.45)"/>
      <path d="M27 50 Q35 24 47 14 Q52 28 54 52" stroke="#2e7d32" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M46 14 C54 10, 65 14, 62 21 C55 22, 50 19, 46 14 Z" fill="#66bb6a" stroke="#1b5e20" stroke-width="1"/>
      <circle cx="26" cy="55" r="13.5" fill="url(#chrOrb)"/>
      <circle cx="54" cy="57" r="13.5" fill="url(#chrOrb)"/>
      <ellipse cx="22" cy="50" rx="4" ry="2.2" transform="rotate(-30 22 50)" fill="rgba(255,255,255,0.65)"/>
      <ellipse cx="50" cy="52" rx="4" ry="2.2" transform="rotate(-30 50 52)" fill="rgba(255,255,255,0.65)"/>
    </svg>`,

    apple: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="aplBody" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#f1f8e9"/>
          <stop offset="30%" stop-color="#76ff03"/>
          <stop offset="70%" stop-color="#2e7d32"/>
          <stop offset="100%" stop-color="#0d3b12"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="70" rx="20" ry="5" fill="rgba(0,0,0,0.45)"/>
      <path d="M40 24 C27 18, 14 27, 17 45 C19 62, 32 70, 40 66 C48 70, 61 62, 63 45 C66 27, 53 18, 40 24 Z" fill="url(#aplBody)"/>
      <ellipse cx="28" cy="34" rx="7" ry="3.8" transform="rotate(-28 28 34)" fill="rgba(255,255,255,0.55)"/>
      <rect x="38" y="12" width="4" height="11" rx="2" fill="#5d4037"/>
      <path d="M42 15 C49 10, 58 13, 55 19 C49 20, 45 18, 42 15 Z" fill="#43a047"/>
    </svg>`,

    watermelon: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="wmWhole" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#a5d6a7"/>
          <stop offset="45%" stop-color="#388e3c"/>
          <stop offset="100%" stop-color="#1b5e20"/>
        </radialGradient>
        <radialGradient id="wmFlesh" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ff8a80"/>
          <stop offset="45%" stop-color="#ff1744"/>
          <stop offset="100%" stop-color="#9b0000"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="70" rx="26" ry="5" fill="rgba(0,0,0,0.48)"/>
      <circle cx="32" cy="34" r="22" fill="url(#wmWhole)"/>
      <path d="M22 15 Q16 34 22 53" stroke="#1b5e20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M32 12 Q29 34 32 56" stroke="#1b5e20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M42 15 Q46 34 42 53" stroke="#1b5e20" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="24" cy="23" rx="6" ry="3" transform="rotate(-25 24 23)" fill="rgba(255,255,255,0.4)"/>
      <path d="M24 44 A25 25 0 0 0 74 44 Z" fill="#1b5e20"/>
      <path d="M27 44 A22 22 0 0 0 71 44 Z" fill="#e8f5e9"/>
      <path d="M29.5 44 A19.5 19.5 0 0 0 68.5 44 Z" fill="url(#wmFlesh)"/>
      <circle cx="40" cy="50" r="1.6" fill="#1a1a1a"/>
      <circle cx="49" cy="55" r="1.6" fill="#1a1a1a"/>
      <circle cx="58" cy="50" r="1.6" fill="#1a1a1a"/>
    </svg>`,

    mango: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <linearGradient id="mngBody" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stop-color="#ff3d00"/>
          <stop offset="45%" stop-color="#ffab00"/>
          <stop offset="85%" stop-color="#ffd54f"/>
          <stop offset="100%" stop-color="#f57f17"/>
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="70" rx="20" ry="5" fill="rgba(0,0,0,0.45)"/>
      <path d="M46 16 C61 19, 66 37, 56 55 C47 69, 26 70, 21 60 C17 52, 27 44, 30 31 C33 20, 38 15, 46 16 Z" fill="url(#mngBody)"/>
      <ellipse cx="41" cy="28" rx="7" ry="3.5" transform="rotate(-35 41 28)" fill="rgba(255,255,255,0.45)"/>
      <path d="M46 16 C54 10, 64 13, 61 19 C54 20, 50 19, 46 16 Z" fill="#388e3c" stroke="#1b5e20" stroke-width="1"/>
    </svg>`,

    strawberry: `<svg class="fruit-svg" viewBox="0 0 80 80">
      <defs>
        <radialGradient id="strBody" cx="32%" cy="28%" r="68%">
          <stop offset="0%" stop-color="#ff8a80"/>
          <stop offset="32%" stop-color="#ff1744"/>
          <stop offset="75%" stop-color="#c51162"/>
          <stop offset="100%" stop-color="#560027"/>
        </radialGradient>
      </defs>
      <ellipse cx="40" cy="71" rx="18" ry="4.5" fill="rgba(0,0,0,0.45)"/>
      <path d="M20 29 C20 17, 60 17, 60 29 C60 47, 47 68, 40 68 C33 68, 20 47, 20 29 Z" fill="url(#strBody)"/>
      <path d="M24 21 L33 26 L40 17 L47 26 L56 21 L51 29 L29 29 Z" fill="#2e7d32" stroke="#1b5e20" stroke-width="1"/>
      <ellipse cx="30" cy="34" rx="5" ry="2.6" transform="rotate(-25 30 34)" fill="rgba(255,255,255,0.45)"/>
      <circle cx="32" cy="39" r="1.6" fill="#fff59d"/><circle cx="41" cy="38" r="1.6" fill="#fff59d"/><circle cx="49" cy="41" r="1.6" fill="#fff59d"/>
      <circle cx="35" cy="50" r="1.6" fill="#fff59d"/><circle cx="45" cy="51" r="1.6" fill="#fff59d"/><circle cx="40" cy="60" r="1.6" fill="#fff59d"/>
    </svg>`
  };

  function getCrownSVG(rank) {
    const configs = {
      1: { c1: '#fff9c4', c2: '#ffd54f', c3: '#f57f17', stroke: '#5d3400', gemMain: '#ff1744', gemSide: '#00e676', label: '1' },
      2: { c1: '#ffffff', c2: '#e0e0e0', c3: '#757575', stroke: '#263238', gemMain: '#2979ff', gemSide: '#00e5ff', label: '2' },
      3: { c1: '#f5f5f5', c2: '#b0bec5', c3: '#546e7a', stroke: '#1c313a', gemMain: '#ff9100', gemSide: '#ffea00', label: '3' }
    };
    const cfg = configs[rank];
    return `<svg width="36" height="30" viewBox="0 0 44 36">
      <defs>
        <linearGradient id="crwMetal${rank}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${cfg.c1}"/>
          <stop offset="50%" stop-color="${cfg.c2}"/>
          <stop offset="100%" stop-color="${cfg.c3}"/>
        </linearGradient>
      </defs>
      <path d="M5 27 L3 10 L13 18 L22 6 L31 18 L41 10 L39 27 Z"
            fill="url(#crwMetal${rank})" stroke="${cfg.stroke}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="5" y="26" width="34" height="5" rx="2" fill="url(#crwMetal${rank})" stroke="${cfg.stroke}" stroke-width="1.4"/>
      <circle cx="3" cy="9" r="2.3" fill="${cfg.c1}" stroke="${cfg.stroke}" stroke-width="1"/>
      <circle cx="22" cy="5" r="2.8" fill="${cfg.c1}" stroke="${cfg.stroke}" stroke-width="1"/>
      <circle cx="41" cy="9" r="2.3" fill="${cfg.c1}" stroke="${cfg.stroke}" stroke-width="1"/>
      <polygon points="22,12 25,17 22,22 19,17" fill="${cfg.gemMain}" stroke="#fff" stroke-width="0.6"/>
      <circle cx="12" cy="21" r="2" fill="${cfg.gemSide}"/>
      <circle cx="32" cy="21" r="2" fill="${cfg.gemSide}"/>
      <text x="22" y="30.2" text-anchor="middle" font-size="6.5" font-weight="900" fill="${cfg.stroke}">${cfg.label}</text>
    </svg>`;
  }

  /* =========================================================================
     2. DATA BUAH, MULTIPLIER & CHIP BETTING
  ========================================================================= */
  const CELLS = [
    { index: 0, id: 'orange',     name: 'Jeruk',     mult: 5 },
    { index: 1, id: 'lemon',      name: 'Lemon',     mult: 5 },
    { index: 2, id: 'grape',      name: 'Anggur',    mult: 5 },
    { index: 3, id: 'cherry',     name: 'Cerry',     mult: 5 },
    { index: 4, id: 'apple',      name: 'Apel',      mult: 10 },
    { index: 5, id: 'watermelon', name: 'Semangka',  mult: 15 },
    { index: 6, id: 'mango',      name: 'Mangga',    mult: 25 },
    { index: 7, id: 'strawberry', name: 'Stroberry', mult: 45 }
  ];

  const RING_ORDER = [0, 1, 2, 4, 7, 6, 5, 3];

  const CHIP_OPTIONS = [
    { value: 100,      label: '100' },
    { value: 1000,     label: '1K' },
    { value: 10000,    label: '10K' },
    { value: 50000,    label: '50K' },
    { value: 100000,   label: '100K' },
    { value: 500000,   label: '500K' },
    { value: 1000000,  label: '1M' },
    { value: 5000000,  label: '5M' },
    { value: 10000000, label: '10M' },
    { value: 50000000, label: '50M' }
  ];

  function formatShortNum(num) {
    if (num <= 0) return '0';
    if (num >= 1000000) {
      const m = num / 1000000;
      const formatted = Number.isInteger(m) ? m.toString() : parseFloat(m.toFixed(2)).toString().replace('.', ',');
      return formatted + 'M';
    }
    if (num >= 1000) {
      const k = num / 1000;
      const formatted = Number.isInteger(k) ? k.toString() : parseFloat(k.toFixed(2)).toString().replace('.', ',');
      return formatted + 'K';
    }
    return num.toString();
  }

  /* =========================================================================
     3. STATE PEMAIN, LOG PEMASANGAN SAJA & SINKRONISASI 1-SERVER
  ========================================================================= */
  const ROUND_DURATION_SEC = 40;
  const RESET_HOUR = 4;

  let balance = 0;
  let dailyProfit = 0;
  let selectedChip = 100;
  let currentBets = Array(8).fill(0);
  // Hanya mencatat ronde yang ada pemasangan bet:
  // { placedFruits: [{id, name}], totalBet, wonFruits: [{id, name}], winTotal }
  let betHistoryLogs = [];
  let activeRoundId = -1;
  let settledRoundId = -1;
  let lastHandStep = -1;
  let lastSpinCell = -1;
  let playerAvatarDataUrl = '';

  const syncChannel = ('BroadcastChannel' in window) ? new BroadcastChannel('lucky_fruit_1server_v1') : null;
  let remotePlayers = {};

  if (syncChannel) {
    syncChannel.onmessage = (e) => {
      const msg = e.data;
      if (msg && msg.type === 'BET_SYNC' && msg.roundId === activeRoundId) {
        remotePlayers[msg.playerId] = msg.payload;
      }
    };
  }

  const devicePlayerId = 'dev_' + Math.random().toString(36).slice(2, 9);

  function getGamingDayStartMs(nowMs) {
    const d = new Date(nowMs);
    const resetToday = new Date(d.getFullYear(), d.getMonth(), d.getDate(), RESET_HOUR, 0, 0, 0);
    if (nowMs < resetToday.getTime()) {
      resetToday.setDate(resetToday.getDate() - 1);
    }
    return resetToday.getTime();
  }

  function getNextResetMs(nowMs) {
    return getGamingDayStartMs(nowMs) + 24 * 60 * 60 * 1000;
  }

  function seededRandom(seed) {
    let t = (seed + 0x6D2B79F5) | 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /* =========================================================================
     4. KALKULASI HASIL RONDE SERVER
  ========================================================================= */
  function computeRoundOutcome(dayKey, roundIdx) {
    const baseSeed = Math.floor(dayKey / 1000) + roundIdx * 7919;
    const r = seededRandom(baseSeed) * 100;

    if (r < 0.02) {
      const sub = seededRandom(baseSeed + 101);
      const isBigJackpot = sub >= 0.5;
      return {
        isJackpot: true,
        jackpotType: isBigJackpot ? 'BIG' : 'SMALL',
        winningIndices: isBigJackpot ? [4, 5, 6, 7] : [0, 1, 2, 3],
        primaryFruitIndex: isBigJackpot ? 7 : 0
      };
    }

    if (r < 0.10) return { isJackpot: false, winningIndices: [7], primaryFruitIndex: 7 };
    if (r < 0.20) return { isJackpot: false, winningIndices: [6], primaryFruitIndex: 6 };
    if (r < 0.32) return { isJackpot: false, winningIndices: [5], primaryFruitIndex: 5 };
    if (r < 0.50) return { isJackpot: false, winningIndices: [4], primaryFruitIndex: 4 };

    const subLow = seededRandom(baseSeed + 303);
    let idx = 0;
    if (subLow < 0.26) idx = 0;
    else if (subLow < 0.52) idx = 1;
    else if (subLow < 0.76) idx = 2;
    else idx = 3;

    return { isJackpot: false, winningIndices: [idx], primaryFruitIndex: idx };
  }

  /* =========================================================================
     5. INISIALISASI UI, ORNAMEN LAMPU PUTIH & LOADING SCREEN
  ========================================================================= */
  function mountFruitIcons() {
    document.querySelectorAll('[data-fruit-icon]').forEach(el => {
      const f = el.getAttribute('data-fruit-icon');
      el.innerHTML = FRUIT_SVGS[f] || '';
    });
  }

  function buildWhiteBulbOrnaments() {
    const layer = document.getElementById('bulb-dots-layer');
    layer.innerHTML = '';
    const yLines = [2.2, 34.2, 65.8, 97.8];
    const xCols = [2.2, 10, 18, 26, 34.2, 42, 50, 58, 65.8, 74, 82, 90, 97.8];
    yLines.forEach(y => {
      xCols.forEach(x => {
        const dot = document.createElement('div');
        dot.className = 'bulb-dot';
        dot.style.left = x + '%';
        dot.style.top = y + '%';
        layer.appendChild(dot);
      });
    });
    const xLines = [2.2, 34.2, 65.8, 97.8];
    const yRows = [10, 18, 26, 42, 50, 58, 74, 82, 90];
    xLines.forEach(x => {
      yRows.forEach(y => {
        const dot = document.createElement('div');
        dot.className = 'bulb-dot';
        dot.style.left = x + '%';
        dot.style.top = y + '%';
        layer.appendChild(dot);
      });
    });
  }

  function buildChipButtons() {
    const row = document.getElementById('chips-row');
    row.innerHTML = '';
    CHIP_OPTIONS.forEach(chip => {
      const btn = document.createElement('div');
      btn.className = 'chip-pill' + (chip.value === selectedChip ? ' active' : '');
      btn.dataset.value = chip.value;
      btn.innerHTML = `<span class="mini-ht-coin">Ht</span><span class="chip-val">${chip.label}</span>`;
      btn.addEventListener('click', () => {
        selectedChip = chip.value;
        document.querySelectorAll('.chip-pill').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
      });
      row.appendChild(btn);
    });
  }

  function startLoadingSequence() {
    const bar = document.getElementById('loader-bar');
    const pctText = document.getElementById('loader-percent');
    const screen = document.getElementById('loading-screen');
    const circumference = 408.4;
    let pct = 0;

    const timer = setInterval(() => {
      const step = pct < 70 ? 3 : (pct < 92 ? 2 : 1);
      pct = Math.min(100, pct + step);
      pctText.textContent = pct + '%';
      bar.style.strokeDashoffset = circumference - (pct / 100) * circumference;

      if (pct === 100) {
        clearInterval(timer);
        setTimeout(() => {
          screen.classList.add('hidden');
        }, 450);
      }
    }, 65);
  }

  /* =========================================================================
     6. KONTROL PROFIL, SALDO (+10.000.000), & BETTING
  ========================================================================= */
  const avatarBox = document.getElementById('avatar-box');
  const avatarInput = document.getElementById('avatar-input');
  const avatarImg = document.getElementById('avatar-img');
  const avatarPlaceholder = document.getElementById('avatar-placeholder');

  avatarBox.addEventListener('click', () => avatarInput.click());
  avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      playerAvatarDataUrl = ev.target.result;
      avatarImg.src = playerAvatarDataUrl;
      avatarImg.style.display = 'block';
      avatarPlaceholder.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  function updateWalletUI() {
    document.getElementById('balance-display').textContent = balance.toLocaleString('id-ID');
    document.getElementById('daily-profit-display').textContent = Math.max(0, dailyProfit).toLocaleString('id-ID');
  }

  document.getElementById('btn-plus-balance').addEventListener('click', () => {
    balance += 10000000;
    updateWalletUI();
  });

  function updateBetBadges() {
    for (let i = 0; i < 8; i++) {
      const badge = document.getElementById(`bet-badge-${i}`);
      if (currentBets[i] > 0) {
        badge.textContent = formatShortNum(currentBets[i]);
        badge.classList.add('visible');
      } else {
        badge.classList.remove('visible');
      }
    }
  }

  function broadcastMyBet() {
    if (!syncChannel) return;
    syncChannel.postMessage({
      type: 'BET_SYNC',
      roundId: activeRoundId,
      playerId: devicePlayerId,
      payload: {
        name: document.getElementById('player-name').value || 'Player',
        avatar: playerAvatarDataUrl,
        bets: [...currentBets]
      }
    });
  }

  document.querySelectorAll('.fruit-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      if (currentPhase !== 'BETTING') return;
      const idx = Number(cell.dataset.index);
      if (balance < selectedChip) {
        alert('Saldo koin tidak cukup! Klik tombol (+) di kolom saldo untuk menambah 10.000.000 koin.');
        return;
      }
      balance -= selectedChip;
      currentBets[idx] += selectedChip;
      updateWalletUI();
      updateBetBadges();
      broadcastMyBet();
    });
  });

  /* =========================================================================
     7. INDIKATOR JARINGAN & PING (MS) PER-PERANGKAT
  ========================================================================= */
  function measureDevicePing() {
    const start = performance.now();
    const navConn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const baseRtt = (navConn && typeof navConn.rtt === 'number' && navConn.rtt > 0) ? navConn.rtt : 22;
    requestAnimationFrame(() => {
      const jitter = Math.round(performance.now() - start);
      const pingMs = navigator.onLine ? Math.max(12, baseRtt + jitter) : 999;
      const el = document.getElementById('net-indicator');
      const txt = document.getElementById('ping-text');
      el.classList.remove('net-good', 'net-mid', 'net-bad');

      if (!navigator.onLine || pingMs > 180) {
        el.classList.add('net-bad');
        txt.textContent = navigator.onLine ? `${pingMs}ms` : 'Offline';
      } else if (pingMs > 85) {
        el.classList.add('net-mid');
        txt.textContent = `${pingMs}ms`;
      } else {
        el.classList.add('net-good');
        txt.textContent = `${pingMs}ms`;
      }
    });
  }
  setInterval(measureDevicePing, 2000);
  measureDevicePing();

  /* =========================================================================
     8. PUTARAN PENENTU HALUS REAL-TIME (5 DETIK) & POP-UP HASIL (5 DETIK)
  ========================================================================= */
  let currentPhase = 'BETTING';

  function moveHandToCell(cellIndex) {
    const cell = document.querySelector(`.fruit-cell[data-index="${cellIndex}"]`);
    const frame = document.getElementById('board-frame');
    const hand = document.getElementById('hand-pointer');
    if (!cell || !frame || !hand) return;

    const cRect = cell.getBoundingClientRect();
    const fRect = frame.getBoundingClientRect();
    const x = (cRect.left - fRect.left) + cRect.width * 0.56;
    const y = (cRect.top - fRect.top) + cRect.height * 0.56;

    hand.style.left = x + 'px';
    hand.style.top = y + 'px';
  }

  function clearAllHighlights() {
    document.querySelectorAll('.fruit-cell').forEach(c => c.classList.remove('gold-highlight'));
  }

  function highlightCells(indices) {
    clearAllHighlights();
    indices.forEach(idx => {
      const c = document.querySelector(`.fruit-cell[data-index="${idx}"]`);
      if (c) c.classList.add('gold-highlight');
    });
  }

  function getSmoothSpinCellIndex(spinElapsedMs, targetFruitCellIndex) {
    const totalDuration = 5000;
    const t = Math.min(1, Math.max(0, spinElapsedMs / totalDuration));
    const eased = 1 - Math.pow(1 - t, 3);
    const targetRingPos = RING_ORDER.indexOf(targetFruitCellIndex);
    const totalLoops = 4;
    const totalSteps = totalLoops * RING_ORDER.length + (targetRingPos >= 0 ? targetRingPos : 0);
    const currentStep = Math.floor(eased * totalSteps);
    return RING_ORDER[currentStep % RING_ORDER.length];
  }

  function renderBottomHistory(dayKey, currentRoundIdx) {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';

    const count = Math.min(9, currentRoundIdx);
    if (count <= 0) {
      historyList.innerHTML = '<span style="font-size:11px;color:#7a6852;">Menunggu hasil ronde 1...</span>';
      return;
    }

    for (let i = 0; i < count; i++) {
      const rIdx = currentRoundIdx - 1 - i;
      const res = computeRoundOutcome(dayKey, rIdx);
      const fruitObj = CELLS[res.primaryFruitIndex];

      const item = document.createElement('div');
      item.className = 'history-item';
      item.innerHTML = FRUIT_SVGS[fruitObj.id].replace('fruit-svg', '') + (i === 0 ? '<span class="new-pill">new</span>' : '');
      item.querySelector('svg').style.width = '24px';
      item.querySelector('svg').style.height = '24px';
      historyList.appendChild(item);
    }
  }

  /* Render Tabel Riwayat: Gambar Buah Dipasang | Total Pemasangan Bet | Win Buah & Total Kemenangan */
  function renderBetHistoryModal() {
    const wrap = document.getElementById('log-table-wrap');
    if (betHistoryLogs.length === 0) {
      wrap.innerHTML = '<div class="empty-log-msg">Belum ada pemasangan yang tercatat.</div>';
      return;
    }

    let rowsHtml = '';
    betHistoryLogs.forEach(item => {
      // Kolom 1: Gambar buah yang dipasang
      const placedIconsHtml = item.placedFruits
        .map(f => `<span title="${f.name}" style="width:20px;height:20px;display:inline-flex;">${FRUIT_SVGS[f.id].replace('fruit-svg', '')}</span>`)
        .join('');

      // Kolom 3: Win buah + total kemenangan (atau 0 jika zonk)
      let winColHtml = '';
      if (item.winTotal > 0 && item.wonFruits.length > 0) {
        const winFruitNames = item.wonFruits.map(f => f.name).join('/');
        const winFruitIcons = item.wonFruits
          .map(f => `<span style="width:18px;height:18px;display:inline-flex;">${FRUIT_SVGS[f.id].replace('fruit-svg', '')}</span>`)
          .join('');
        winColHtml = `
          <div class="win-detail-cell" style="color:#ffd54f;">
            ${winFruitIcons}
            <span>Win ${winFruitNames} (${formatShortNum(item.winTotal)})</span>
          </div>
        `;
      } else {
        const resFruit = item.resultFruit;
        winColHtml = `
          <div class="win-detail-cell" style="color:#9e9e9e;">
            <span style="width:18px;height:18px;display:inline-flex;">${FRUIT_SVGS[resFruit.id].replace('fruit-svg', '')}</span>
            <span>0</span>
          </div>
        `;
      }

      rowsHtml += `
        <tr>
          <td><div class="placed-fruits-icons">${placedIconsHtml}</div></td>
          <td style="font-weight:800;color:#fff3c4;">${formatShortNum(item.totalBet)}</td>
          <td>${winColHtml}</td>
        </tr>
      `;
    });

    wrap.innerHTML = `
      <table class="bet-log-table">
        <thead>
          <tr>
            <th>Buah Dipasang</th>
            <th>Total Bet</th>
            <th>Win & Total</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll('svg').forEach(s => {
      s.style.width = '19px';
      s.style.height = '19px';
    });
  }

  function settleAndShowPopup(dayKey, roundIdx) {
    const outcome = computeRoundOutcome(dayKey, roundIdx);
    highlightCells(outcome.winningIndices);

    let myWinAmount = 0;
    let myTotalBet = currentBets.reduce((a, b) => a + b, 0);
    const placedFruitsList = [];
    const wonFruitsList = [];

    for (let i = 0; i < 8; i++) {
      if (currentBets[i] > 0) {
        placedFruitsList.push({ id: CELLS[i].id, name: CELLS[i].name });
      }
    }

    outcome.winningIndices.forEach(winIdx => {
      const betOnThisCol = currentBets[winIdx] || 0;
      if (betOnThisCol > 0) {
        myWinAmount += betOnThisCol * CELLS[winIdx].mult;
        wonFruitsList.push({ id: CELLS[winIdx].id, name: CELLS[winIdx].name });
      }
    });

    if (myWinAmount > 0) {
      balance += myWinAmount;
      dailyProfit += myWinAmount;
    }
    updateWalletUI();

    const primaryFruit = CELLS[outcome.primaryFruitIndex];

    // Jika tidak memasang (myTotalBet === 0), maka TIDAK terbaca/dicatat di riwayat
    if (myTotalBet > 0) {
      betHistoryLogs.unshift({
        placedFruits: placedFruitsList,
        totalBet: myTotalBet,
        wonFruits: wonFruitsList,
        resultFruit: { id: primaryFruit.id, name: primaryFruit.name },
        winTotal: myWinAmount
      });
      if (betHistoryLogs.length > 30) betHistoryLogs.pop();
    }

    // Susun Leaderboard Juara Teratas 1, 2, 3
    const participants = [];
    const myName = (document.getElementById('player-name').value || 'Player_01').trim();
    if (myTotalBet > 0 || Object.keys(remotePlayers).length === 0) {
      participants.push({
        name: myName,
        avatar: playerAvatarDataUrl,
        win: myWinAmount
      });
    }

    Object.values(remotePlayers).forEach(rp => {
      let rpWin = 0;
      outcome.winningIndices.forEach(winIdx => {
        if (rp.bets && rp.bets[winIdx] > 0) {
          rpWin += rp.bets[winIdx] * CELLS[winIdx].mult;
        }
      });
      participants.push({
        name: rp.name || 'Teman',
        avatar: rp.avatar || '',
        win: rpWin
      });
    });

    participants.sort((a, b) => b.win - a.win);
    const top3 = participants.slice(0, 3);

    const overlay = document.getElementById('result-overlay');
    const jpBanner = document.getElementById('jackpot-vertical-banner');
    const statusTitle = document.getElementById('popup-status-title');
    const fruitSlot = document.getElementById('popup-fruit-slot');
    const winTotalEl = document.getElementById('popup-win-total');
    const lbEl = document.getElementById('popup-leaderboard');

    if (outcome.isJackpot) {
      jpBanner.classList.add('show');
    } else {
      jpBanner.classList.remove('show');
    }

    if (myWinAmount > 0) {
      statusTitle.textContent = 'You Win!';
      statusTitle.className = 'popup-status-title win';
    } else {
      statusTitle.textContent = 'You Lose!';
      statusTitle.className = 'popup-status-title lose';
    }

    fruitSlot.innerHTML = '';
    if (outcome.isJackpot) {
      outcome.winningIndices.forEach(idx => {
        const wrap = document.createElement('div');
        wrap.innerHTML = FRUIT_SVGS[CELLS[idx].id];
        wrap.querySelector('svg').style.width = '24px';
        wrap.querySelector('svg').style.height = '24px';
        fruitSlot.appendChild(wrap);
      });
    } else {
      fruitSlot.innerHTML = FRUIT_SVGS[primaryFruit.id];
      fruitSlot.querySelector('svg').style.width = '48px';
      fruitSlot.querySelector('svg').style.height = '48px';
    }

    winTotalEl.textContent = formatShortNum(myWinAmount);

    lbEl.innerHTML = '';
    top3.forEach((player, i) => {
      const rank = i + 1;
      const row = document.createElement('div');
      row.className = 'lb-row';
      const avatarHtml = player.avatar
        ? `<img src="${player.avatar}" alt="Avatar" />`
        : `<span>👤</span>`;
      row.innerHTML = `
        <div class="lb-left">
          <div class="crown-badge">${getCrownSVG(rank)}</div>
          <div class="lb-avatar">${avatarHtml}</div>
          <div class="lb-name">${player.name}</div>
        </div>
        <div class="lb-right">
          <span class="mini-ht-coin">Ht</span>
          <span>${formatShortNum(player.win)}</span>
        </div>
      `;
      lbEl.appendChild(row);
    });

    overlay.classList.add('show');
  }

  /* =========================================================================
     9. LOOP UTAMA 1-SERVER REAL-TIME & COUNTDOWN WAKTU RESET
  ========================================================================= */
  let lastDayKey = -1;

  function updateResetCountdown(nowMs) {
    const countdownEl = document.getElementById('reset-countdown-text');
    if (!countdownEl) return;
    const diffMs = Math.max(0, getNextResetMs(nowMs) - nowMs);
    const totalSec = Math.floor(diffMs / 1000);
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    countdownEl.textContent = `${hrs}:${mins}:${secs}`;
  }

  function gameTick() {
    const now = Date.now();
    const dayStart = getGamingDayStartMs(now);

    if (lastDayKey !== dayStart) {
      lastDayKey = dayStart;
      dailyProfit = 0;
      betHistoryLogs = [];
      updateWalletUI();
    }

    updateResetCountdown(now);

    const elapsedMs = now - dayStart;
    const elapsedSec = Math.floor(elapsedMs / 1000);
    const roundIdx = Math.floor(elapsedSec / ROUND_DURATION_SEC);
    const secInRound = elapsedSec % ROUND_DURATION_SEC;
    const msInRound = elapsedMs % (ROUND_DURATION_SEC * 1000);

    if (activeRoundId !== roundIdx) {
      activeRoundId = roundIdx;
      currentBets.fill(0);
      remotePlayers = {};
      lastSpinCell = -1;
      updateBetBadges();
      clearAllHighlights();
      document.getElementById('result-overlay').classList.remove('show');
      document.getElementById('round-number').textContent = roundIdx;
      renderBottomHistory(dayStart, roundIdx);
    }

    const timerEl = document.getElementById('timer-display');
    const handEl = document.getElementById('hand-pointer');

    if (secInRound < 30) {
      currentPhase = 'BETTING';
      const remainingBetSec = 30 - secInRound;
      timerEl.textContent = remainingBetSec;
      handEl.classList.remove('hidden');

      if (lastHandStep !== secInRound) {
        lastHandStep = secInRound;
        const ringIdx = RING_ORDER[secInRound % RING_ORDER.length];
        moveHandToCell(ringIdx);
      }
    } else if (secInRound < 35) {
      currentPhase = 'SPINNING';
      const remainingSpinSec = 35 - secInRound;
      timerEl.textContent = remainingSpinSec;
      handEl.classList.add('hidden');

      const outcome = computeRoundOutcome(dayStart, roundIdx);
      const spinElapsedMs = msInRound - 30000;
      const targetCell = getSmoothSpinCellIndex(spinElapsedMs, outcome.primaryFruitIndex);

      if (lastSpinCell !== targetCell) {
        lastSpinCell = targetCell;
        highlightCells([targetCell]);
      }
    } else {
      currentPhase = 'RESULT';
      timerEl.textContent = '0';
      handEl.classList.add('hidden');

      if (settledRoundId !== roundIdx) {
        settledRoundId = roundIdx;
        settleAndShowPopup(dayStart, roundIdx);
        renderBottomHistory(dayStart, roundIdx + 1);
      }
    }

    requestAnimationFrame(gameTick);
  }

  document.getElementById('btn-open-log-modal').addEventListener('click', () => {
    renderBetHistoryModal();
    document.getElementById('log-modal').classList.add('show');
  });
  document.getElementById('close-log-modal').addEventListener('click', () => {
    document.getElementById('log-modal').classList.remove('show');
  });

  document.getElementById('btn-reset-modal').addEventListener('click', () => {
    document.getElementById('reset-modal').classList.add('show');
  });
  document.getElementById('close-reset-modal').addEventListener('click', () => {
    document.getElementById('reset-modal').classList.remove('show');
  });

  document.getElementById('btn-rules-modal').addEventListener('click', () => {
    document.getElementById('rules-modal').classList.add('show');
  });
  document.getElementById('close-rules-modal').addEventListener('click', () => {
    document.getElementById('rules-modal').classList.remove('show');
  });

  mountFruitIcons();
  buildWhiteBulbOrnaments();
  buildChipButtons();
  updateWalletUI();
  startLoadingSequence();
  requestAnimationFrame(gameTick);
})();