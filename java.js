// Elementos das telas e interface
const gameContainer = document.querySelector(".game-container");
const webcamVideo = document.getElementById("webcam-video");
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const playBtn = document.getElementById("play-btn");
const restartBtn = document.getElementById("restart-btn");
const menuBtn = document.getElementById("menu-btn");

const modeMouseBtn = document.getElementById("mode-mouse-btn");
const modeCameraBtn = document.getElementById("mode-camera-btn");
const startSubtitleEl = document.getElementById("start-subtitle");
const cameraStatusBox = document.getElementById("camera-status-box");
const cameraStatusText = document.getElementById("camera-status-text");
const startThumbsBar = document.getElementById("start-thumbs-bar");
const gesturePill = document.getElementById("gesture-pill");
const gestureStatusText = document.getElementById("gesture-status-text");
const gameoverCameraHint = document.getElementById("gameover-camera-hint");
const gameoverThumbsText = document.getElementById("gameover-thumbs-text");
const gameoverThumbsBar = document.getElementById("gameover-thumbs-bar");

const scoreEl = document.getElementById("score-value");
const scoreBoxEl = document.querySelector(".score-box");
const bestEl = document.getElementById("best-value");
const hudCoinsEl = document.getElementById("hud-coins");
const startCoinsEl = document.getElementById("start-coins");
const livesDisplayEl = document.getElementById("lives-display");
const soundBtn = document.getElementById("sound-btn");
const soundStatusEl = document.getElementById("sound-status");
const powerupDoublePill = document.getElementById("powerup-double-pill");
const powerupDoubleTimeEl = document.getElementById("powerup-double-time");
const powerupDoubleBarEl = document.getElementById("powerup-double-bar");
const powerupSlowPill = document.getElementById("powerup-slow-pill");
const powerupSlowTimeEl = document.getElementById("powerup-slow-time");
const powerupSlowBarEl = document.getElementById("powerup-slow-bar");

const gameOverOverlay = document.getElementById("gameover-overlay");
const gameOverReasonEl = document.getElementById("gameover-reason");
const finalScoreEl = document.getElementById("final-score");
const finalBestEl = document.getElementById("final-best");
const finalCoinsEl = document.getElementById("final-coins");

const openShopStartBtn = document.getElementById("open-shop-start-btn");
const openShopGameOverBtn = document.getElementById("open-shop-gameover-btn");
const shopOverlay = document.getElementById("shop-overlay");
const closeShopBtn = document.getElementById("close-shop-btn");
const shopCoinsEl = document.getElementById("shop-coins");
const shopTabs = document.querySelectorAll(".shop-tab");
const shopItemsGrid = document.getElementById("shop-items-grid");

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

// Configurações principais do jogo
const MAX_LIVES = 3;
const BASE_GRAVITY = 600; // gravidade inicial mais leve (px/s²)
const MAX_GRAVITY = 1050; // gravidade máxima conforme o jogo acelera (px/s²)
const BLADE_TRAIL_MAX_AGE = 140; // ms
const COMBO_WINDOW = 0.36; // segundos entre cortes para contar como combo
const POWERUP_DOUBLE_DURATION = 8; // segundos de 2x pontos
const POWERUP_SLOW_DURATION = 7; // segundos de câmera lenta
const SLOW_MOTION_SCALE = 0.45; // fator de velocidade na câmera lenta

// Catálogo da Lojinha: backgrounds, sets de frutas e lâminas
const SHOP_CATALOG = {
  backgrounds: [
    {
      id: "dojo",
      name: "Dojo Clássico",
      desc: "Madeira tradicional do dojo ninja.",
      price: 0,
      preview: "radial-gradient(circle, #6e391b, #2c1608)",
    },
    {
      id: "bamboo",
      name: "Jardim Zen",
      desc: "Floresta de bambu em tons esmeralda.",
      price: 30,
      preview: "radial-gradient(circle, #1b5e3a, #071e13)",
    },
    {
      id: "night",
      name: "Noite Neon",
      desc: "Céu noturno com brilho ciano e violeta.",
      price: 60,
      preview: "radial-gradient(circle, #1e293b, #020617)",
    },
    {
      id: "volcano",
      name: "Forja Vulcânica",
      desc: "Cenário incandescente de lava e obsidiana.",
      price: 100,
      preview: "radial-gradient(circle, #7c1d1d, #120303)",
    },
    {
      id: "sakura",
      name: "Pátio Sakura",
      desc: "Dojo sereno sob luz suave de cerejeiras.",
      price: 45,
      preview: "radial-gradient(circle, #5b233b, #1f0a14)",
    },
    {
      id: "ocean",
      name: "Abismo Oceânico",
      desc: "Águas profundas em azul turquesa luminoso.",
      price: 85,
      preview: "radial-gradient(circle, #0e4a63, #041827)",
    },
    {
      id: "galaxy",
      name: "Nebulosa Cósmica",
      desc: "Espaço estelar em tons violeta e magenta.",
      price: 160,
      preview: "radial-gradient(circle, #3b1764, #05020d)",
    },
  ],
  fruitSets: [
    {
      id: "classic",
      name: "Frutas Clássicas",
      desc: "Melancia, laranja, maçã, limão e ameixa.",
      price: 0,
      fruits: [
        { name: "Melancia", radius: 38, outerColor: "#2d8a3e", innerColor: "#ff4757", seedColor: "#1e1e1e" },
        { name: "Laranja", radius: 32, outerColor: "#ff7f11", innerColor: "#ffa93a", seedColor: "#fff2cc" },
        { name: "Maçã", radius: 31, outerColor: "#d62828", innerColor: "#fff1c1", seedColor: "#4a2c18" },
        { name: "Limão", radius: 29, outerColor: "#e9c46a", innerColor: "#f7e98e", seedColor: "#ffffff" },
        { name: "Ameixa", radius: 30, outerColor: "#6d28d9", innerColor: "#c084fc", seedColor: "#3b175f" },
      ],
    },
    {
      id: "citrus",
      name: "Pomar Cítrico",
      desc: "Tangerina, lima, toranja, yuzu e limão-siciliano.",
      price: 25,
      fruits: [
        { name: "Toranja", radius: 36, outerColor: "#f97316", innerColor: "#fb7185", seedColor: "#fff1f2" },
        { name: "Lima", radius: 28, outerColor: "#16a34a", innerColor: "#bef264", seedColor: "#ecfccb" },
        { name: "Siciliano", radius: 30, outerColor: "#facc15", innerColor: "#fef9c3", seedColor: "#ffffff" },
        { name: "Tangerina", radius: 31, outerColor: "#ea580c", innerColor: "#fed7aa", seedColor: "#fff7ed" },
        { name: "Yuzu", radius: 29, outerColor: "#eab308", innerColor: "#fef08a", seedColor: "#713f12" },
      ],
    },
    {
      id: "tropical",
      name: "Set Tropical",
      desc: "Abacaxi, kiwi, pitaya, coco e manga.",
      price: 40,
      fruits: [
        { name: "Abacaxi", radius: 37, outerColor: "#ca8a04", innerColor: "#fef08a", seedColor: "#713f12" },
        { name: "Kiwi", radius: 30, outerColor: "#78350f", innerColor: "#84cc16", seedColor: "#1a2e05" },
        { name: "Pitaya", radius: 33, outerColor: "#db2777", innerColor: "#fbcfe8", seedColor: "#111827" },
        { name: "Coco", radius: 34, outerColor: "#573b26", innerColor: "#f8fafc", seedColor: "#cbd5e1" },
        { name: "Manga", radius: 32, outerColor: "#ea580c", innerColor: "#fdba74", seedColor: "#fff7ed" },
      ],
    },
    {
      id: "autumn",
      name: "Colheita Dourada",
      desc: "Romã, figo, pera, caqui e uva-roxa.",
      price: 60,
      fruits: [
        { name: "Romã", radius: 35, outerColor: "#991b1b", innerColor: "#ef4444", seedColor: "#fecaca" },
        { name: "Figo", radius: 30, outerColor: "#581c87", innerColor: "#f43f5e", seedColor: "#fde68a" },
        { name: "Pera", radius: 32, outerColor: "#65a30d", innerColor: "#fefce8", seedColor: "#422006" },
        { name: "Caqui", radius: 33, outerColor: "#c2410c", innerColor: "#fb923c", seedColor: "#431407" },
        { name: "Uva-Roxa", radius: 29, outerColor: "#4c1d95", innerColor: "#a78bfa", seedColor: "#2e1065" },
      ],
    },
    {
      id: "candy",
      name: "Frutas Doces",
      desc: "Cores vibrantes estilo frutas cristalizadas.",
      price: 75,
      fruits: [
        { name: "Framboesa", radius: 31, outerColor: "#e11d48", innerColor: "#fda4af", seedColor: "#fff1f2" },
        { name: "Mirtilo", radius: 29, outerColor: "#2563eb", innerColor: "#93c5fd", seedColor: "#eff6ff" },
        { name: "Maçã Verde", radius: 33, outerColor: "#10b981", innerColor: "#a7f3d0", seedColor: "#064e3b" },
        { name: "Pêssego", radius: 32, outerColor: "#fb7185", innerColor: "#fde68a", seedColor: "#9f1239" },
        { name: "Uva Doce", radius: 30, outerColor: "#9333ea", innerColor: "#e9d5ff", seedColor: "#581c87" },
      ],
    },
    {
      id: "crystal",
      name: "Frutas Cristal",
      desc: "Joias elementais: rubi, safira e esmeralda.",
      price: 120,
      fruits: [
        { name: "Rubi", radius: 34, outerColor: "#dc2626", innerColor: "#fca5a5", seedColor: "#ffffff" },
        { name: "Safira", radius: 32, outerColor: "#0284c7", innerColor: "#7dd3fc", seedColor: "#f0f9ff" },
        { name: "Esmeralda", radius: 33, outerColor: "#059669", innerColor: "#6ee7b7", seedColor: "#ecfdf5" },
        { name: "Ametista", radius: 31, outerColor: "#7c3aed", innerColor: "#c4b5fd", seedColor: "#f5f3ff" },
        { name: "Topázio", radius: 30, outerColor: "#d97706", innerColor: "#fde68a", seedColor: "#fffbeb" },
      ],
    },
    {
      id: "galactic",
      name: "Frutas Cósmicas",
      desc: "Orbes estelares de plasma e poeira lunar.",
      price: 150,
      fruits: [
        { name: "Supernova", radius: 36, outerColor: "#be185d", innerColor: "#f9a8d4", seedColor: "#fef08a" },
        { name: "Cometa", radius: 32, outerColor: "#0891b2", innerColor: "#a5f3fc", seedColor: "#ffffff" },
        { name: "Nebulosa", radius: 34, outerColor: "#6d28d9", innerColor: "#ddd6fe", seedColor: "#38bdf8" },
        { name: "Aurora", radius: 31, outerColor: "#059669", innerColor: "#6ee7b7", seedColor: "#a7f3d0" },
        { name: "Estrela Solar", radius: 33, outerColor: "#b45309", innerColor: "#fde047", seedColor: "#ffffff" },
      ],
    },
  ],
  blades: [
    {
      id: "ice",
      name: "Lâmina Azul",
      desc: "Corte clássico com brilho azul celeste.",
      price: 0,
      stroke: "rgba(180, 240, 255, 0.9)",
      shadow: "#38bdf8",
      preview: "linear-gradient(90deg, #38bdf8, #e0f2fe)",
    },
    {
      id: "emerald",
      name: "Lâmina Veneno",
      desc: "Fio esmeralda com brilho ácido vibrante.",
      price: 20,
      stroke: "rgba(134, 239, 172, 0.95)",
      shadow: "#22c55e",
      preview: "linear-gradient(90deg, #16a34a, #4ade80, #bbf7d0)",
    },
    {
      id: "fire",
      name: "Lâmina de Fogo",
      desc: "Rastro flamejante em laranja e brasa.",
      price: 35,
      stroke: "rgba(255, 210, 120, 0.95)",
      shadow: "#f97316",
      preview: "linear-gradient(90deg, #ef4444, #fb923c, #fde047)",
    },
    {
      id: "sakura",
      name: "Lâmina Sakura",
      desc: "Corte delicado em rosa flor de cerejeira.",
      price: 55,
      stroke: "rgba(251, 207, 232, 0.95)",
      shadow: "#ec4899",
      preview: "linear-gradient(90deg, #db2777, #f472b6, #fce7f3)",
    },
    {
      id: "gold",
      name: "Lâmina Dourada",
      desc: "Katana reluzente forjada em ouro puro.",
      price: 70,
      stroke: "rgba(255, 245, 170, 0.95)",
      shadow: "#eab308",
      preview: "linear-gradient(90deg, #b45309, #fde047, #fef9c3)",
    },
    {
      id: "shadow",
      name: "Lâmina Sombria",
      desc: "Lâmina mística de energia roxa sombria.",
      price: 90,
      stroke: "rgba(216, 180, 254, 0.95)",
      shadow: "#9333ea",
      preview: "linear-gradient(90deg, #581c87, #a855f7, #e9d5ff)",
    },
    {
      id: "rainbow",
      name: "Lâmina Arco-Íris",
      desc: "Corte prismático multicolorido animado.",
      price: 110,
      rainbow: true,
      stroke: "#ffffff",
      shadow: "#ec4899",
      preview: "linear-gradient(90deg, #ef4444, #f59e0b, #10b981, #3b82f6, #a855f7)",
    },
    {
      id: "cyber",
      name: "Lâmina Cyber",
      desc: "Feixe elétrico oscilando entre ciano e magenta.",
      price: 145,
      cyber: true,
      stroke: "#22d3ee",
      shadow: "#ec4899",
      preview: "linear-gradient(90deg, #06b6d4, #22d3ee, #ec4899, #f43f5e)",
    },
  ],
};

function loadSavedJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Estado global do jogo
const state = {
  running: false,
  gameOver: false,
  score: 0,
  bestScore: Number(localStorage.getItem("fruitNinjaBestScore") || 0),
  coins: Number(localStorage.getItem("fruitNinjaCoins") || 0),
  unlocked: loadSavedJSON("fruitNinjaShopUnlocked", {
    backgrounds: ["dojo"],
    fruitSets: ["classic"],
    blades: ["ice"],
  }),
  equipped: loadSavedJSON("fruitNinjaShopEquipped", {
    background: "dojo",
    fruitSet: "classic",
    blade: "ice",
  }),
  activeShopCategory: "backgrounds",
  lives: MAX_LIVES,
  items: [],       // frutas e bombas em voo
  halves: [],      // metades das frutas cortadas
  particles: [],   // respingos de suco e faíscas
  splatters: [],   // manchas de suco no fundo do dojo
  slashFlashes: [], // clarão do corte na fruta
  shockwaves: [],  // ondas de choque ao cortar power-ups
  ambientMotes: [], // partículas contínuas enquanto power-up está ativo
  powerUpBanner: null, // banner animado de ativação de power-up
  floatingTexts: [], // textos como "+1" ou "Bomba!"
  bladePoints: [], // rastro da lâmina
  isSlicing: false,
  lastPointer: null,
  elapsedTime: 0,
  spawnTimer: 0,
  nextSpawnDelay: 1.9,
  lastFrameTime: 0,
  flashAlpha: 0,
  flashColor: "#ffffff",
  animationId: null,
  soundEnabled: true,
  lastSwipeSoundTime: 0,
  comboCount: 0,
  comboTimer: 0,
  comboX: 0,
  comboY: 0,
  doublePointsTimer: 0,
  slowMotionTimer: 0,
  controlMode: localStorage.getItem("fruitNinjaControlMode") === "camera" ? "camera" : "mouse",
  cameraReady: false,
  cameraStream: null,
  handsInstance: null,
  sendingFrame: false,
  cameraLoopId: null,
  handCursor: { visible: false, x: 0, y: 0, slicing: false },
  thumbsUpHold: 0,
  lastThumbsCheckTime: 0,
  lastGestureTriggerTime: 0,
};

bestEl.textContent = state.bestScore;

// Sistema de efeitos sonoros com Web Audio API (sem arquivos externos)
const AudioEngine = (() => {
  let ctxAudio = null;
  let noiseBuffer = null;

  function ensureContext() {
    if (!state.soundEnabled) return null;
    if (!ctxAudio) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctxAudio = new AudioCtx();
    }
    if (ctxAudio.state === "suspended") {
      ctxAudio.resume();
    }
    if (!noiseBuffer && ctxAudio) {
      const bufferSize = ctxAudio.sampleRate;
      noiseBuffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctxAudio;
  }

  function playNoise({ duration, filterType, startFreq, endFreq, gain = 0.2 }) {
    const audio = ensureContext();
    if (!audio || !noiseBuffer) return;

    const now = audio.currentTime;
    const source = audio.createBufferSource();
    source.buffer = noiseBuffer;

    const filter = audio.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    const amp = audio.createGain();
    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(amp);
    amp.connect(audio.destination);

    source.start(now);
    source.stop(now + duration);
  }

  function playTone({ type = "sine", startFreq, endFreq, duration, gain = 0.16, delay = 0 }) {
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const amp = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(gain, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(amp);
    amp.connect(audio.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    unlock: ensureContext,

    // Som energético ao iniciar ou recomeçar o jogo
    start() {
      playTone({ type: "triangle", startFreq: 330, endFreq: 440, duration: 0.12, gain: 0.14, delay: 0 });
      playTone({ type: "triangle", startFreq: 440, endFreq: 660, duration: 0.18, gain: 0.16, delay: 0.09 });
    },

    // Som de arremesso das frutas (e chiado curto se houver bomba na onda)
    launch(hasBomb) {
      playNoise({ duration: 0.16, filterType: "bandpass", startFreq: 260, endFreq: 780, gain: 0.1 });
      if (hasBomb) {
        playNoise({ duration: 0.22, filterType: "highpass", startFreq: 2200, endFreq: 4200, gain: 0.07 });
      }
    },

    // Som da lâmina cortando o ar ao deslizar o mouse
    swipe() {
      playNoise({ duration: 0.09, filterType: "bandpass", startFreq: 1900, endFreq: 620, gain: 0.12 });
    },

    // Som suculento ao acertar uma fruta
    slice() {
      const pitchShift = randomRange(0.92, 1.14);
      playTone({
        type: "sawtooth",
        startFreq: 780 * pitchShift,
        endFreq: 260 * pitchShift,
        duration: 0.09,
        gain: 0.13,
      });
      playNoise({
        duration: 0.12,
        filterType: "bandpass",
        startFreq: 1400 * pitchShift,
        endFreq: 420,
        gain: 0.18,
      });
    },

    // Alerta grave quando uma fruta cai sem ser cortada
    loseLife() {
      playTone({ type: "sawtooth", startFreq: 240, endFreq: 120, duration: 0.24, gain: 0.16 });
    },

    // Explosão forte ao cortar uma bomba
    bombExplosion() {
      playNoise({ duration: 0.65, filterType: "lowpass", startFreq: 900, endFreq: 70, gain: 0.36 });
      playTone({ type: "sawtooth", startFreq: 150, endFreq: 35, duration: 0.55, gain: 0.28 });
    },

    // Sequência descendente de Game Over por perda de vidas
    gameOver() {
      playTone({ type: "triangle", startFreq: 340, endFreq: 260, duration: 0.18, gain: 0.16, delay: 0.05 });
      playTone({ type: "triangle", startFreq: 260, endFreq: 170, duration: 0.28, gain: 0.18, delay: 0.22 });
    },

    // Acorde brilhante ao completar um combo de 3+ frutas
    combo(count) {
      const base = 520 + Math.min(4, count - 3) * 45;
      playTone({ type: "triangle", startFreq: base, endFreq: base * 1.25, duration: 0.11, gain: 0.15, delay: 0 });
      playTone({ type: "triangle", startFreq: base * 1.25, endFreq: base * 1.5, duration: 0.16, gain: 0.18, delay: 0.07 });
    },

    // Efeito mágico ao ativar um power-up
    powerUp(kind) {
      if (kind === "double") {
        playTone({ type: "sine", startFreq: 587, endFreq: 880, duration: 0.14, gain: 0.17, delay: 0 });
        playTone({ type: "sine", startFreq: 880, endFreq: 1174, duration: 0.2, gain: 0.18, delay: 0.08 });
      } else {
        playTone({ type: "sine", startFreq: 880, endFreq: 440, duration: 0.28, gain: 0.16, delay: 0 });
        playTone({ type: "triangle", startFreq: 660, endFreq: 330, duration: 0.3, gain: 0.12, delay: 0.06 });
      }
    },

    // Som de compra ou troca de item na lojinha
    purchase() {
      playTone({ type: "triangle", startFreq: 523, endFreq: 659, duration: 0.1, gain: 0.16, delay: 0 });
      playTone({ type: "triangle", startFreq: 659, endFreq: 1046, duration: 0.16, gain: 0.18, delay: 0.08 });
    },

    equip() {
      playTone({ type: "sine", startFreq: 440, endFreq: 620, duration: 0.1, gain: 0.14 });
    },

    // Golpe parcial na fruta gigante (tom sobe a cada corte)
    giantHit(progress) {
      const freq = 320 + progress * 340;
      playTone({ type: "sawtooth", startFreq: freq, endFreq: freq * 0.72, duration: 0.1, gain: 0.16 });
      playNoise({ duration: 0.09, filterType: "bandpass", startFreq: 1100 + progress * 600, endFreq: 450, gain: 0.16 });
    },

    // Explosão final ao terminar de cortar a fruta gigante
    giantBreak() {
      playNoise({ duration: 0.28, filterType: "bandpass", startFreq: 1500, endFreq: 260, gain: 0.28 });
      playTone({ type: "triangle", startFreq: 440, endFreq: 660, duration: 0.14, gain: 0.2, delay: 0 });
      playTone({ type: "triangle", startFreq: 660, endFreq: 990, duration: 0.24, gain: 0.22, delay: 0.08 });
    },
  };
})();

// Ajusta o tamanho do canvas para preencher a janela
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Utilitário de número aleatório entre min e max
function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

// Progressão gradual de dificuldade (0 no início até 1 no ritmo máximo)
function getDifficulty() {
  return Math.min(1, state.elapsedTime / 75 + state.score / 90);
}

// Gravidade atual aumenta gradativamente ao decorrer do jogo
function getCurrentGravity() {
  return BASE_GRAVITY + (MAX_GRAVITY - BASE_GRAVITY) * getDifficulty();
}

// Intervalo entre ondas diminui gradativamente para acelerar o jogo
function getNextSpawnDelay() {
  const d = getDifficulty();
  const minDelay = 1.75 - d * 0.9; // de 1.75s até 0.85s
  const maxDelay = 2.4 - d * 1.05; // de 2.40s até 1.35s
  return randomRange(minDelay, maxDelay);
}

// Alterna entre tela inicial e tela de jogo
function showScreen(screenToShow) {
  startScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  screenToShow.classList.add("active");
}

// Atualiza o placar e as vidas na HUD
function updateHUD() {
  scoreEl.textContent = state.score;
  bestEl.textContent = state.bestScore;
  hudCoinsEl.textContent = state.coins;

  const icons = livesDisplayEl.querySelectorAll(".life-icon");
  icons.forEach((icon, index) => {
    const isAlive = index < state.lives;
    icon.classList.toggle("active", isAlive);
    icon.classList.toggle("lost", !isAlive);
    icon.textContent = isAlive ? "●" : "✖";
  });
}

// Atualiza contadores de moedas em todas as telas
function updateCoinsUI() {
  startCoinsEl.textContent = state.coins;
  hudCoinsEl.textContent = state.coins;
  finalCoinsEl.textContent = state.coins;
  shopCoinsEl.textContent = state.coins;
}

// Soma pontos no placar e acumula moedas (1 ponto = 1 moeda)
function addScore(points) {
  state.score += points;
  state.coins += points;
  localStorage.setItem("fruitNinjaCoins", String(state.coins));
  updateHUD();
  updateCoinsUI();
}

// Helpers dos itens equipados na lojinha
function saveShopState() {
  localStorage.setItem("fruitNinjaShopUnlocked", JSON.stringify(state.unlocked));
  localStorage.setItem("fruitNinjaShopEquipped", JSON.stringify(state.equipped));
}

function applyEquippedBackground() {
  gameContainer.dataset.bg = state.equipped.background || "dojo";
}

function getActiveFruitSet() {
  const found = SHOP_CATALOG.fruitSets.find((set) => set.id === state.equipped.fruitSet);
  return found ? found.fruits : SHOP_CATALOG.fruitSets[0].fruits;
}

function getActiveBlade() {
  return SHOP_CATALOG.blades.find((b) => b.id === state.equipped.blade) || SHOP_CATALOG.blades[0];
}

applyEquippedBackground();
updateCoinsUI();

// --- Controle por Visão Computacional (Webcam + MediaPipe Hands) ---
function setCameraStatus(text, isError = false) {
  cameraStatusText.textContent = text;
  cameraStatusBox.classList.toggle("error", isError);
}

function updateThumbsProgressUI(ratio) {
  const pct = `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%`;
  startThumbsBar.style.width = pct;
  gameoverThumbsBar.style.width = pct;
}

function updateGestureHUD(text, modeClass = "") {
  gestureStatusText.textContent = text;
  gesturePill.classList.remove("slicing", "paused");
  if (modeClass) {
    gesturePill.classList.add(modeClass);
  }
}

function setControlMode(mode) {
  state.controlMode = mode === "camera" ? "camera" : "mouse";
  localStorage.setItem("fruitNinjaControlMode", state.controlMode);

  const isCamera = state.controlMode === "camera";
  gameContainer.dataset.mode = state.controlMode;
  modeMouseBtn.classList.toggle("active", !isCamera);
  modeCameraBtn.classList.toggle("active", isCamera);
  cameraStatusBox.classList.toggle("hidden", !isCamera);
  gesturePill.classList.toggle("hidden", !isCamera);
  gameoverCameraHint.classList.toggle("hidden", !isCamera);

  startSubtitleEl.textContent = isCamera
    ? "Modo Câmera: o fundo é sua webcam! Levante o dedo indicador para cortar, feche a mão para parar e faça 👍 joinha para iniciar."
    : "Segure o clique do mouse e deslize para ativar a lâmina e cortar as frutas. Não deixe nenhuma fruta cair e desvie das bombas!";

  state.thumbsUpHold = 0;
  updateThumbsProgressUI(0);
  stopSlicing();

  if (isCamera) {
    startCamera();
  } else {
    stopCamera();
  }
}

function stopCamera() {
  if (state.cameraLoopId) {
    cancelAnimationFrame(state.cameraLoopId);
    state.cameraLoopId = null;
  }
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach((track) => track.stop());
    state.cameraStream = null;
  }
  webcamVideo.srcObject = null;
  state.cameraReady = false;
  state.sendingFrame = false;
  state.handCursor.visible = false;
}

async function startCamera() {
  if (state.cameraReady && state.cameraStream) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setCameraStatus("Seu navegador não suporta acesso à webcam.", true);
    return;
  }

  if (typeof window.Hands !== "function") {
    setCameraStatus("Biblioteca MediaPipe Hands indisponível. Verifique sua conexão.", true);
    return;
  }

  try {
    setCameraStatus("📷 Solicitando acesso à webcam...");
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false,
    });

    if (state.controlMode !== "camera") {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }

    state.cameraStream = stream;
    webcamVideo.srcObject = stream;
    await webcamVideo.play();

    if (!state.handsInstance) {
      state.handsInstance = new window.Hands({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
      });
      state.handsInstance.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.6,
      });
      state.handsInstance.onResults(onHandResults);
    }

    state.cameraReady = true;
    state.lastThumbsCheckTime = performance.now();
    setCameraStatus("📷 Câmera ativa! Faça 👍 joinha para começar.");
    updateGestureHUD("🖐️ Mostre sua mão");

    const pumpFrame = async () => {
      if (state.controlMode !== "camera" || !state.cameraReady) return;
      if (webcamVideo.readyState >= 2 && !state.sendingFrame && state.handsInstance) {
        state.sendingFrame = true;
        try {
          await state.handsInstance.send({ image: webcamVideo });
        } catch {
          // Ignora erro transitório de quadro
        } finally {
          state.sendingFrame = false;
        }
      }
      state.cameraLoopId = requestAnimationFrame(pumpFrame);
    };

    state.cameraLoopId = requestAnimationFrame(pumpFrame);
  } catch (err) {
    setCameraStatus("Não foi possível abrir a webcam. Permita o acesso à câmera.", true);
    state.cameraReady = false;
  }
}

// Converte ponto normalizado da webcam espelhada (object-fit: cover) para coordenadas do canvas
function mapLandmarkToCanvas(lm) {
  const vw = webcamVideo.videoWidth || 1280;
  const vh = webcamVideo.videoHeight || 720;
  const cw = canvas.width || window.innerWidth;
  const ch = canvas.height || window.innerHeight;

  const videoRatio = vw / vh;
  const screenRatio = cw / ch;

  let drawW = cw;
  let drawH = ch;
  let offsetX = 0;
  let offsetY = 0;

  if (screenRatio > videoRatio) {
    drawW = cw;
    drawH = cw / videoRatio;
    offsetY = (ch - drawH) / 2;
  } else {
    drawH = ch;
    drawW = ch * videoRatio;
    offsetX = (cw - drawW) / 2;
  }

  // Espelhamento horizontal para acompanhar a imagem da câmera como espelho
  const mirroredX = 1 - lm.x;
  return {
    x: Math.max(0, Math.min(cw, offsetX + mirroredX * drawW)),
    y: Math.max(0, Math.min(ch, offsetY + lm.y * drawH)),
  };
}

function landmarkDist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// Identifica gestos: dedo indicador levantado, mão fechada e joinha
function classifyHandGesture(lm) {
  const wrist = lm[0];
  const handScale = landmarkDist(wrist, lm[9]) || 0.1;

  const isExtended = (pipIdx, tipIdx) => {
    const dTip = landmarkDist(wrist, lm[tipIdx]);
    const dPip = landmarkDist(wrist, lm[pipIdx]);
    return dTip > dPip * 1.1 && dTip > handScale * 1.25;
  };

  const indexUp = isExtended(6, 8);
  const middleUp = isExtended(10, 12);
  const ringUp = isExtended(14, 16);
  const pinkyUp = isExtended(18, 20);

  const fourFingersClosed = !indexUp && !middleUp && !ringUp && !pinkyUp;

  const thumbExtended =
    landmarkDist(lm[4], lm[5]) > handScale * 0.45 &&
    landmarkDist(lm[4], wrist) > landmarkDist(lm[3], wrist) * 1.05;
  const thumbPointingUp =
    lm[4].y < lm[3].y - handScale * 0.12 &&
    lm[4].y < lm[5].y &&
    lm[4].y < lm[9].y;
  const isThumbsUp = fourFingersClosed && thumbExtended && thumbPointingUp;

  return {
    indexUp,
    isFist: fourFingersClosed && !isThumbsUp,
    isThumbsUp,
  };
}

function onHandResults(results) {
  if (state.controlMode !== "camera") return;

  const now = performance.now();
  const camDt = Math.min(0.1, Math.max(0.001, (now - state.lastThumbsCheckTime) / 1000));
  state.lastThumbsCheckTime = now;

  const landmarks = results.multiHandLandmarks && results.multiHandLandmarks[0];
  if (!landmarks) {
    state.handCursor.visible = false;
    state.thumbsUpHold = 0;
    updateThumbsProgressUI(0);
    if (state.running && !state.gameOver) {
      stopSlicing();
      updateGestureHUD("🖐️ Mostre sua mão");
    } else {
      setCameraStatus("📷 Câmera ativa! Mostre a mão e faça 👍 joinha para começar.");
    }
    return;
  }

  // A lâmina sempre segue o dedo indicador (landmark 8)
  const rawPos = mapLandmarkToCanvas(landmarks[8]);
  if (!state.handCursor.visible) {
    state.handCursor.x = rawPos.x;
    state.handCursor.y = rawPos.y;
  } else {
    state.handCursor.x += (rawPos.x - state.handCursor.x) * 0.58;
    state.handCursor.y += (rawPos.y - state.handCursor.y) * 0.58;
  }
  state.handCursor.visible = true;

  const gesture = classifyHandGesture(landmarks);
  const shopClosed = shopOverlay.classList.contains("hidden");
  const waitingToStartOrRestart =
    shopClosed && (!state.running && (startScreen.classList.contains("active") || state.gameOver));

  // Joinha (👍) para começar na tela inicial ou recomeçar no Game Over
  if (waitingToStartOrRestart) {
    if (gesture.isThumbsUp && now - state.lastGestureTriggerTime > 1600) {
      state.thumbsUpHold += camDt;
      const ratio = state.thumbsUpHold / 0.45;
      updateThumbsProgressUI(ratio);
      setCameraStatus("👍 Joinha detectado! Segure para iniciar...");
      gameoverThumbsText.textContent = "👍 Joinha detectado! Recomeçando...";

      if (state.thumbsUpHold >= 0.45) {
        state.thumbsUpHold = 0;
        state.lastGestureTriggerTime = now;
        updateThumbsProgressUI(0);
        startGame();
      }
    } else {
      state.thumbsUpHold = Math.max(0, state.thumbsUpHold - camDt * 2.5);
      updateThumbsProgressUI(state.thumbsUpHold / 0.45);
      setCameraStatus("📷 Câmera ativa! Faça 👍 joinha para começar.");
      gameoverThumbsText.textContent = "👍 Faça joinha para recomeçar!";
    }
    return;
  }

  if (!state.running || state.gameOver) return;

  // Durante a partida: dedo levantado corta; mão fechada para de cortar
  const shouldSlice = gesture.indexUp && !gesture.isThumbsUp;
  state.handCursor.slicing = shouldSlice;

  const pt = {
    x: state.handCursor.x,
    y: state.handCursor.y,
    time: now,
  };

  if (shouldSlice) {
    if (!state.isSlicing) {
      state.isSlicing = true;
      state.lastPointer = pt;
      state.bladePoints = [pt];
      checkBladeCollisions(pt, pt, true);
    } else {
      if (state.lastPointer) {
        const dist = Math.hypot(pt.x - state.lastPointer.x, pt.y - state.lastPointer.y);
        if (dist > 24 && now - state.lastSwipeSoundTime > 130) {
          AudioEngine.swipe();
          state.lastSwipeSoundTime = now;
        }
        checkBladeCollisions(state.lastPointer, pt);
      }
      state.lastPointer = pt;
      state.bladePoints.push(pt);
    }
    updateGestureHUD("☝️ Dedo levantado • Cortando", "slicing");
  } else {
    if (state.isSlicing) {
      stopSlicing();
    }
    updateGestureHUD(gesture.isFist ? "✊ Mão fechada • Lâmina parada" : "✋ Lâmina parada", "paused");
  }
}

// Atualiza as pílulas de power-ups ativos na tela
function updatePowerUpHUD() {
  const hasDouble = state.doublePointsTimer > 0;
  powerupDoublePill.classList.toggle("hidden", !hasDouble);
  powerupDoublePill.classList.toggle("ending", hasDouble && state.doublePointsTimer <= 2);
  scoreBoxEl.classList.toggle("double-active", hasDouble);
  if (hasDouble) {
    powerupDoubleTimeEl.textContent = `${state.doublePointsTimer.toFixed(1)}s`;
    const pct = Math.max(0, Math.min(100, (state.doublePointsTimer / POWERUP_DOUBLE_DURATION) * 100));
    powerupDoubleBarEl.style.width = `${pct}%`;
  }

  const hasSlow = state.slowMotionTimer > 0;
  powerupSlowPill.classList.toggle("hidden", !hasSlow);
  powerupSlowPill.classList.toggle("ending", hasSlow && state.slowMotionTimer <= 2);
  if (hasSlow) {
    powerupSlowTimeEl.textContent = `${state.slowMotionTimer.toFixed(1)}s`;
    const pct = Math.max(0, Math.min(100, (state.slowMotionTimer / POWERUP_SLOW_DURATION) * 100));
    powerupSlowBarEl.style.width = `${pct}%`;
  }
}

// Inicia ou reinicia uma partida
function startGame() {
  state.running = true;
  state.gameOver = false;
  state.score = 0;
  state.lives = MAX_LIVES;
  state.items = [];
  state.halves = [];
  state.particles = [];
  state.splatters = [];
  state.slashFlashes = [];
  state.shockwaves = [];
  state.ambientMotes = [];
  state.powerUpBanner = null;
  state.floatingTexts = [];
  state.bladePoints = [];
  state.isSlicing = false;
  state.lastPointer = null;
  state.elapsedTime = 0;
  state.nextSpawnDelay = getNextSpawnDelay();
  state.spawnTimer = state.nextSpawnDelay;
  state.flashAlpha = 0;
  state.comboCount = 0;
  state.comboTimer = 0;
  state.doublePointsTimer = 0;
  state.slowMotionTimer = 0;

  gameOverOverlay.classList.add("hidden");
  showScreen(gameScreen);
  resizeCanvas();
  updateHUD();
  updatePowerUpHUD();

  // Lança uma primeira leva logo ao iniciar
  AudioEngine.unlock();
  AudioEngine.start();
  launchWave();

  if (state.animationId) {
    cancelAnimationFrame(state.animationId);
  }
  state.lastFrameTime = performance.now();
  state.animationId = requestAnimationFrame(gameLoop);
}

// Encerra a partida e abre o painel de Game Over
function triggerGameOver(reason) {
  if (state.gameOver) return;

  state.gameOver = true;
  state.running = false;
  state.isSlicing = false;
  state.comboCount = 0;
  state.comboTimer = 0;
  state.doublePointsTimer = 0;
  state.slowMotionTimer = 0;
  updatePowerUpHUD();

  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem("fruitNinjaBestScore", String(state.bestScore));
  }

  updateHUD();
  updateCoinsUI();
  gameOverReasonEl.textContent = reason;
  finalScoreEl.textContent = state.score;
  finalBestEl.textContent = state.bestScore;
  gameOverOverlay.classList.remove("hidden");
}

// Cria uma fruta, bomba ou power-up na parte inferior com ângulo e força aleatórios
function spawnItem(itemKind = "fruit") {
  const margin = Math.min(100, canvas.width * 0.14);
  const x = randomRange(margin, canvas.width - margin);
  const y = canvas.height + 45;
  const gravity = getCurrentGravity();

  // Força vertical proporcional à altura da tela e à gravidade atual
  const minForce = Math.sqrt(2 * gravity * (canvas.height * 0.56));
  const maxForce = Math.sqrt(2 * gravity * (canvas.height * 0.84));
  const force = randomRange(minForce, maxForce);

  // Define um ângulo aleatório apontando para cima, mantendo o arco dentro da tela
  const maxAngleOffset = Math.min(0.38, Math.atan2(canvas.width * 0.35, force));
  const minAngle = x < canvas.width * 0.35 ? 0.04 : -maxAngleOffset;
  const maxAngle = x > canvas.width * 0.65 ? -0.04 : maxAngleOffset;
  const angle = -Math.PI / 2 + randomRange(minAngle, maxAngle);

  const vx = Math.cos(angle) * force;
  const vy = Math.sin(angle) * force;

  if (itemKind === "bomb") {
    state.items.push({
      type: "bomb",
      x,
      y,
      vx,
      vy,
      gravity,
      radius: 32,
      rotation: randomRange(0, Math.PI * 2),
      rotationSpeed: randomRange(-2.2, 2.2),
      sliced: false,
    });
    return;
  }

  if (itemKind === "powerup-double" || itemKind === "powerup-slow") {
    state.items.push({
      type: "powerup",
      powerKind: itemKind === "powerup-double" ? "double" : "slow",
      x,
      y,
      vx,
      vy,
      gravity,
      radius: 34,
      rotation: randomRange(0, Math.PI * 2),
      rotationSpeed: randomRange(-2.0, 2.0),
      sliced: false,
    });
    return;
  }

  if (itemKind === "giant") {
    const activeFruits = getActiveFruitSet();
    const baseFruit = activeFruits[0];
    const giantGravity = gravity * 0.72;
    const gMinForce = Math.sqrt(2 * giantGravity * (canvas.height * 0.62));
    const gMaxForce = Math.sqrt(2 * giantGravity * (canvas.height * 0.78));
    const gForce = randomRange(gMinForce, gMaxForce);
    const maxHits = Math.floor(randomRange(4, 7)); // 4 a 6 cortes necessários

    state.items.push({
      type: "giant",
      fruit: {
        ...baseFruit,
        name: `${baseFruit.name} Gigante`,
        radius: 64,
      },
      x,
      y: canvas.height + 70,
      vx: Math.cos(angle) * gForce,
      vy: Math.sin(angle) * gForce,
      gravity: giantGravity,
      radius: 64,
      rotation: randomRange(0, Math.PI * 2),
      rotationSpeed: randomRange(-1.4, 1.4),
      hits: 0,
      maxHits,
      cracks: [],
      hitPulse: 0,
      isBladeInside: false,
      lastHitTime: 0,
      sliced: false,
    });
    return;
  }

  const activeFruits = getActiveFruitSet();
  const fruitInfo = activeFruits[Math.floor(Math.random() * activeFruits.length)];
  state.items.push({
    type: "fruit",
    fruit: fruitInfo,
    x,
    y,
    vx,
    vy,
    gravity,
    radius: fruitInfo.radius,
    rotation: randomRange(0, Math.PI * 2),
    rotationSpeed: randomRange(-2.8, 2.8),
    sliced: false,
  });
}

// Lança frutas (e eventualmente bomba ou power-up) aumentando a quantidade aos poucos
function launchWave() {
  const d = getDifficulty();
  let minCount = 1;
  let maxCount = 2;

  if (d >= 0.55) {
    minCount = 2;
    maxCount = 4;
  } else if (d >= 0.2) {
    minCount = 1;
    maxCount = 3;
  }

  const count = Math.floor(randomRange(minCount, maxCount + 1));
  let bombsInWave = 0;
  let powerUpsInWave = 0;
  let giantInWave = state.items.some((it) => it.type === "giant") ? 1 : 0;

  for (let i = 0; i < count; i++) {
    const canSpawnBomb = bombsInWave === 0 && state.score >= 2;
    const bombChance = 0.14 + d * 0.14;
    if (canSpawnBomb && Math.random() < bombChance) {
      bombsInWave++;
      spawnItem("bomb");
      continue;
    }

    const canSpawnGiant = giantInWave === 0 && state.score >= 4;
    if (canSpawnGiant && Math.random() < 0.15) {
      giantInWave++;
      spawnItem("giant");
      continue;
    }

    const canSpawnPowerUp = powerUpsInWave === 0 && state.score >= 3;
    if (canSpawnPowerUp && Math.random() < 0.14) {
      powerUpsInWave++;
      const kind = Math.random() < 0.5 ? "powerup-double" : "powerup-slow";
      spawnItem(kind);
      continue;
    }

    spawnItem("fruit");
  }

  AudioEngine.launch(bombsInWave > 0);
}

// Verifica se o segmento da lâmina (p1 -> p2) intercepta um círculo (cx, cy, r)
function segmentIntersectsCircle(p1, p2, cx, cy, r) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const lengthSq = dx * dx + dy * dy;

  if (lengthSq === 0) {
    const distSq = (cx - p1.x) ** 2 + (cy - p1.y) ** 2;
    return distSq <= r * r;
  }

  let t = ((cx - p1.x) * dx + (cy - p1.y) * dy) / lengthSq;
  t = Math.max(0, Math.min(1, t));

  const closestX = p1.x + t * dx;
  const closestY = p1.y + t * dy;
  const distSq = (cx - closestX) ** 2 + (cy - closestY) ** 2;

  return distSq <= r * r;
}

// Finaliza a janela de combo e concede bônus se 3 ou mais frutas foram cortadas juntas
function resolveCombo() {
  if (state.comboCount >= 3 && state.running && !state.gameOver) {
    const multiplier = state.doublePointsTimer > 0 ? 2 : 1;
    const bonus = state.comboCount * multiplier;
    addScore(bonus);
    AudioEngine.combo(state.comboCount);

    state.floatingTexts.push({
      text: `COMBO x${state.comboCount}! +${bonus}`,
      x: Math.max(115, Math.min(canvas.width - 115, state.comboX)),
      y: Math.max(110, state.comboY - 36),
      vy: -45,
      color: "#38bdf8",
      alpha: 1,
      fontSize: 30,
    });
  }

  state.comboCount = 0;
  state.comboTimer = 0;
}

// Lança duas metades cortadas voando em direções opostas e cria clarão de corte
function spawnSplitHalves(fruitInfo, item, cutAngle) {
  const nx = -Math.sin(cutAngle);
  const ny = Math.cos(cutAngle);
  const baseUpwardVy = Math.min(item.vy * 0.45, 75) - 140;

  for (const side of [-1, 1]) {
    state.halves.push({
      fruit: fruitInfo,
      x: item.x + nx * side * 9,
      y: item.y + ny * side * 9,
      vx: item.vx + nx * side * 195,
      vy: baseUpwardVy + ny * side * 135,
      gravity: item.gravity,
      radius: item.radius,
      rotation: cutAngle,
      rotationSpeed: side * randomRange(3.2, 5.4),
      side,
    });
  }

  // Clarão rápido na linha do corte
  const blade = getActiveBlade();
  state.slashFlashes.push({
    x: item.x,
    y: item.y,
    angle: cutAngle,
    length: item.radius * 2.8,
    color: blade.rainbow ? "#ffffff" : blade.shadow,
    life: 0.2,
    maxLife: 0.2,
  });
}

// Cria mancha orgânica de suco no fundo após o corte
function spawnSplatter(x, y, color, baseRadius = 32) {
  const blobs = [];
  const blobCount = 5;
  for (let i = 0; i < blobCount; i++) {
    const angle = randomRange(0, Math.PI * 2);
    const dist = i === 0 ? 0 : randomRange(baseRadius * 0.25, baseRadius * 0.9);
    blobs.push({
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      r: i === 0 ? baseRadius * 0.72 : randomRange(baseRadius * 0.16, baseRadius * 0.38),
    });
  }

  state.splatters.push({
    x,
    y,
    color,
    blobs,
    life: 4.5,
    maxLife: 4.5,
  });

  if (state.splatters.length > 16) {
    state.splatters.shift();
  }
}

// Cria efeito de fruta cortada ao meio e respingos de suco
function sliceFruit(item, cutAngle) {
  item.sliced = true;
  const points = state.doublePointsTimer > 0 ? 2 : 1;
  addScore(points);
  AudioEngine.slice();

  // Registra corte na janela de combo
  state.comboCount += 1;
  state.comboTimer = COMBO_WINDOW;
  state.comboX = item.x;
  state.comboY = item.y;

  // Lança as duas metades cortadas e mancha de suco no fundo
  spawnSplitHalves(item.fruit, item, cutAngle);
  spawnSplatter(item.x, item.y, item.fruit.innerColor, item.radius);

  // Partículas de suco
  for (let i = 0; i < 18; i++) {
    const pAngle = randomRange(0, Math.PI * 2);
    const speed = randomRange(80, 300);
    state.particles.push({
      x: item.x,
      y: item.y,
      vx: Math.cos(pAngle) * speed,
      vy: Math.sin(pAngle) * speed,
      radius: randomRange(3, 7),
      color: item.fruit.innerColor,
      alpha: 1,
      life: randomRange(0.35, 0.7),
      maxLife: 0.7,
    });
  }

  state.floatingTexts.push({
    text: `+${points}`,
    x: item.x,
    y: item.y - 10,
    vy: -70,
    color: points > 1 ? "#fde047" : "#ffcc33",
    alpha: 1,
  });
}

// Ativa power-up ao ser cortado (2x pontos ou câmera lenta)
function slicePowerUp(item, cutAngle = 0) {
  item.sliced = true;
  const isDouble = item.powerKind === "double";

  if (isDouble) {
    state.doublePointsTimer = POWERUP_DOUBLE_DURATION;
    state.flashColor = "#ffd166";
    state.flashAlpha = 0.22;
  } else {
    state.slowMotionTimer = POWERUP_SLOW_DURATION;
    state.flashColor = "#67e8f9";
    state.flashAlpha = 0.22;
  }

  updatePowerUpHUD();
  AudioEngine.powerUp(item.powerKind);

  // Lança as duas metades do power-up cortado
  spawnSplitHalves(
    {
      outerColor: isDouble ? "#f59e0b" : "#06b6d4",
      innerColor: isDouble ? "#fef08a" : "#cffafe",
      seedColor: "#ffffff",
    },
    item,
    cutAngle
  );

  const particleColor = isDouble ? "#ffd166" : "#67e8f9";

  // Ondas de choque expansivas no ponto do corte
  state.shockwaves.push({
    x: item.x,
    y: item.y,
    radius: item.radius * 0.7,
    maxRadius: 210,
    color: particleColor,
    life: 0.45,
    maxLife: 0.45,
    lineWidth: 8,
  });
  state.shockwaves.push({
    x: item.x,
    y: item.y,
    radius: item.radius * 0.4,
    maxRadius: 140,
    color: "#ffffff",
    life: 0.32,
    maxLife: 0.32,
    lineWidth: 4,
  });

  // Banner animado central anunciando o power-up
  state.powerUpBanner = {
    title: isDouble ? "★ 2X PONTOS ATIVADO! ★" : "❄ CÂMERA LENTA ATIVADA! ❄",
    subtitle: isDouble ? "Pontos e combos em dobro!" : "Tempo desacelerado!",
    color: particleColor,
    life: 1.45,
    maxLife: 1.45,
  };

  for (let i = 0; i < 28; i++) {
    const pAngle = randomRange(0, Math.PI * 2);
    const speed = randomRange(110, 360);
    state.particles.push({
      x: item.x,
      y: item.y,
      vx: Math.cos(pAngle) * speed,
      vy: Math.sin(pAngle) * speed,
      radius: randomRange(3, 8),
      color: i % 2 === 0 ? particleColor : "#ffffff",
      alpha: 1,
      life: randomRange(0.45, 0.85),
      maxLife: 0.85,
    });
  }

  state.floatingTexts.push({
    text: isDouble ? "2X PONTOS!" : "CÂMERA LENTA!",
    x: Math.max(115, Math.min(canvas.width - 115, item.x)),
    y: item.y - 14,
    vy: -60,
    color: particleColor,
    alpha: 1,
    fontSize: 28,
  });
}

// Efeito de explosão ao cortar uma bomba -> Game Over imediato
function sliceBomb(item) {
  item.sliced = true;
  state.lives = 0;
  state.flashColor = "#ff4d4d";
  state.flashAlpha = 0.75;
  AudioEngine.bombExplosion();

  for (let i = 0; i < 32; i++) {
    const pAngle = randomRange(0, Math.PI * 2);
    const speed = randomRange(100, 420);
    state.particles.push({
      x: item.x,
      y: item.y,
      vx: Math.cos(pAngle) * speed,
      vy: Math.sin(pAngle) * speed,
      radius: randomRange(4, 10),
      color: i % 2 === 0 ? "#ff6b2b" : "#ffd166",
      alpha: 1,
      life: randomRange(0.4, 0.85),
      maxLife: 0.85,
    });
  }

  state.floatingTexts.push({
    text: "KABOOM!",
    x: item.x,
    y: item.y,
    vy: -50,
    color: "#ff4d4d",
    alpha: 1,
  });

  triggerGameOver("Você cortou uma bomba!");
}

// Registra um corte na fruta gigante; após vários cortes ela se parte e dá bônus
function sliceGiantFruit(item, cutAngle) {
  const now = performance.now();
  if (now - item.lastHitTime < 90) return;

  item.lastHitTime = now;
  item.hits += 1;
  item.hitPulse = 1;
  item.cracks.push({ angle: cutAngle - item.rotation });

  const multiplier = state.doublePointsTimer > 0 ? 2 : 1;
  const hitPoints = 1 * multiplier;
  addScore(hitPoints);

  const blade = getActiveBlade();
  state.slashFlashes.push({
    x: item.x,
    y: item.y,
    angle: cutAngle,
    length: item.radius * 2.3,
    color: blade.rainbow ? "#ffffff" : blade.shadow,
    life: 0.18,
    maxLife: 0.18,
  });

  // Pequenos respingos a cada corte
  for (let i = 0; i < 10; i++) {
    const pAngle = randomRange(0, Math.PI * 2);
    const speed = randomRange(70, 220);
    state.particles.push({
      x: item.x,
      y: item.y,
      vx: Math.cos(pAngle) * speed,
      vy: Math.sin(pAngle) * speed,
      radius: randomRange(3, 6),
      color: item.fruit.innerColor,
      alpha: 1,
      life: randomRange(0.28, 0.55),
      maxLife: 0.55,
    });
  }

  if (item.hits < item.maxHits) {
    // Mantém a fruta gigante no ar por mais um instante a cada corte
    item.vy = Math.min(item.vy, -110) - 55;
    AudioEngine.giantHit(item.hits / item.maxHits);

    state.floatingTexts.push({
      text: `+${hitPoints} (${item.hits}/${item.maxHits})`,
      x: item.x,
      y: item.y - item.radius - 10,
      vy: -55,
      color: "#ffd166",
      alpha: 1,
      fontSize: 22,
    });
    return;
  }

  // Corte final: fruta gigante se parte ao meio com grande bônus!
  item.sliced = true;
  const bonus = 5 * multiplier;
  addScore(bonus);
  AudioEngine.giantBreak();
  spawnSplitHalves(item.fruit, item, cutAngle);
  spawnSplatter(item.x, item.y, item.fruit.innerColor, item.radius);

  state.shockwaves.push({
    x: item.x,
    y: item.y,
    radius: item.radius * 0.8,
    maxRadius: 240,
    color: item.fruit.innerColor,
    life: 0.45,
    maxLife: 0.45,
    lineWidth: 9,
  });

  for (let i = 0; i < 28; i++) {
    const pAngle = randomRange(0, Math.PI * 2);
    const speed = randomRange(110, 380);
    state.particles.push({
      x: item.x,
      y: item.y,
      vx: Math.cos(pAngle) * speed,
      vy: Math.sin(pAngle) * speed,
      radius: randomRange(4, 9),
      color: i % 3 === 0 ? "#ffd166" : item.fruit.innerColor,
      alpha: 1,
      life: randomRange(0.45, 0.85),
      maxLife: 0.85,
    });
  }

  state.floatingTexts.push({
    text: `FRUTA GIGANTE! +${bonus}`,
    x: Math.max(130, Math.min(canvas.width - 130, item.x)),
    y: item.y - 20,
    vy: -65,
    color: "#fde047",
    alpha: 1,
    fontSize: 30,
  });
}

// Checa colisão da lâmina com todos os itens ativos
function checkBladeCollisions(fromPoint, toPoint, isNewClick = false) {
  if (!state.running || state.gameOver || !state.isSlicing) return;

  const cutAngle = Math.atan2(toPoint.y - fromPoint.y, toPoint.x - fromPoint.x);

  for (const item of state.items) {
    if (item.sliced) continue;

    const hit = segmentIntersectsCircle(fromPoint, toPoint, item.x, item.y, item.radius);
    if (hit) {
      if (item.type === "bomb") {
        sliceBomb(item);
        break;
      } else if (item.type === "powerup") {
        slicePowerUp(item, cutAngle);
      } else if (item.type === "giant") {
        if (!item.isBladeInside || isNewClick) {
          item.isBladeInside = true;
          sliceGiantFruit(item, cutAngle);
        }
      } else {
        sliceFruit(item, cutAngle);
      }
    } else if (item.type === "giant") {
      item.isBladeInside = false;
    }
  }
}

// Obtém posição relativa ao canvas
function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
    time: performance.now(),
  };
}

// Controles do mouse: segurar o clique ativa o corte; soltar o clique desativa
canvas.addEventListener("mousedown", (event) => {
  if (state.controlMode !== "mouse" || event.button !== 0 || !state.running || state.gameOver) return;
  AudioEngine.unlock();
  const pt = getCanvasPoint(event);
  state.isSlicing = true;
  state.lastPointer = pt;
  state.bladePoints = [pt];
  checkBladeCollisions(pt, pt, true);
});

canvas.addEventListener("mousemove", (event) => {
  if (state.controlMode !== "mouse" || !state.running || state.gameOver || !state.isSlicing) return;
  const pt = getCanvasPoint(event);

  if (state.lastPointer) {
    const dist = Math.hypot(pt.x - state.lastPointer.x, pt.y - state.lastPointer.y);
    if (dist > 22 && pt.time - state.lastSwipeSoundTime > 130) {
      AudioEngine.swipe();
      state.lastSwipeSoundTime = pt.time;
    }
    checkBladeCollisions(state.lastPointer, pt);
  }

  state.lastPointer = pt;
  state.bladePoints.push(pt);
});

function stopSlicing() {
  state.isSlicing = false;
  state.lastPointer = null;
  for (const item of state.items) {
    if (item.type === "giant") {
      item.isBladeInside = false;
    }
  }
}

window.addEventListener("mouseup", stopSlicing);
window.addEventListener("blur", stopSlicing);
canvas.addEventListener("mouseleave", stopSlicing);

// Suporte básico a toque (para telas touch)
canvas.addEventListener("touchstart", (event) => {
  if (state.controlMode !== "mouse" || !state.running || state.gameOver) return;
  AudioEngine.unlock();
  const touch = event.touches[0];
  if (!touch) return;
  const pt = getCanvasPoint(touch);
  state.isSlicing = true;
  state.lastPointer = pt;
  state.bladePoints = [pt];
  checkBladeCollisions(pt, pt, true);
}, { passive: true });

canvas.addEventListener("touchmove", (event) => {
  if (state.controlMode !== "mouse" || !state.running || state.gameOver || !state.isSlicing) return;
  const touch = event.touches[0];
  if (!touch) return;
  const pt = getCanvasPoint(touch);
  if (state.lastPointer) {
    const dist = Math.hypot(pt.x - state.lastPointer.x, pt.y - state.lastPointer.y);
    if (dist > 22 && pt.time - state.lastSwipeSoundTime > 130) {
      AudioEngine.swipe();
      state.lastSwipeSoundTime = pt.time;
    }
    checkBladeCollisions(state.lastPointer, pt);
  }
  state.lastPointer = pt;
  state.bladePoints.push(pt);
}, { passive: true });

window.addEventListener("touchend", stopSlicing);

// Atualiza física e lógica do jogo
function update(dt) {
  const now = performance.now();

  // Remove pontos antigos do rastro da lâmina
  state.bladePoints = state.bladePoints.filter((p) => now - p.time <= BLADE_TRAIL_MAX_AGE);

  if (state.flashAlpha > 0) {
    state.flashAlpha = Math.max(0, state.flashAlpha - dt * 1.8);
  }

  // Atualiza timers de combo e power-ups em tempo real
  if (state.comboTimer > 0) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) {
      resolveCombo();
    }
  }

  let powerUpChanged = false;
  if (state.doublePointsTimer > 0) {
    state.doublePointsTimer = Math.max(0, state.doublePointsTimer - dt);
    powerUpChanged = true;
  }
  if (state.slowMotionTimer > 0) {
    state.slowMotionTimer = Math.max(0, state.slowMotionTimer - dt);
    powerUpChanged = true;
  }
  if (powerUpChanged) {
    updatePowerUpHUD();
  }

  // Câmera lenta desacelera frutas, bombas e surgimento de ondas
  const timeScale = state.slowMotionTimer > 0 ? SLOW_MOTION_SCALE : 1;
  const worldDt = dt * timeScale;

  if (state.running && !state.gameOver) {
    state.elapsedTime += worldDt;
    state.spawnTimer -= worldDt;
    if (state.spawnTimer <= 0) {
      launchWave();
      state.nextSpawnDelay = getNextSpawnDelay();
      state.spawnTimer = state.nextSpawnDelay;
    }
  }

  const currentGravity = getCurrentGravity();

  // Atualiza frutas, bombas e power-ups
  const remainingItems = [];
  for (const item of state.items) {
    if (item.sliced) continue;

    item.vy += item.gravity * worldDt;
    item.x += item.vx * worldDt;
    item.y += item.vy * worldDt;
    item.rotation += item.rotationSpeed * worldDt;
    if (item.hitPulse > 0) {
      item.hitPulse = Math.max(0, item.hitPulse - dt * 6);
    }

    // Saiu por baixo enquanto caía (vy > 0)
    const fellOffScreen = item.vy > 0 && item.y - item.radius > canvas.height + 30;
    if (fellOffScreen) {
      if (item.type === "fruit" && state.running && !state.gameOver) {
        state.lives -= 1;
        state.flashColor = "#e63946";
        state.flashAlpha = 0.35;
        state.floatingTexts.push({
          text: "-1 Vida",
          x: Math.max(60, Math.min(canvas.width - 60, item.x)),
          y: canvas.height - 40,
          vy: -60,
          color: "#ff6b6b",
          alpha: 1,
        });
        updateHUD();

        if (state.lives <= 0) {
          AudioEngine.gameOver();
          triggerGameOver("Você deixou 3 frutas caírem!");
        } else {
          AudioEngine.loseLife();
        }
      }
      continue;
    }

    remainingItems.push(item);
  }
  state.items = remainingItems;

  // Atualiza metades cortadas
  state.halves = state.halves.filter((half) => {
    half.vy += half.gravity * worldDt;
    half.x += half.vx * worldDt;
    half.y += half.vy * worldDt;
    half.rotation += half.rotationSpeed * worldDt;
    return half.y - half.radius <= canvas.height + 80;
  });

  // Atualiza partículas
  state.particles = state.particles.filter((p) => {
    p.vy += currentGravity * 0.45 * worldDt;
    p.x += p.vx * worldDt;
    p.y += p.vy * worldDt;
    p.life -= worldDt;
    p.alpha = Math.max(0, p.life / p.maxLife);
    return p.life > 0;
  });

  // Atualiza manchas de suco no fundo
  state.splatters = state.splatters.filter((sp) => {
    sp.life -= dt;
    return sp.life > 0;
  });

  // Atualiza clarões de corte
  state.slashFlashes = state.slashFlashes.filter((sf) => {
    sf.life -= dt;
    return sf.life > 0;
  });

  // Atualiza ondas de choque dos power-ups cortados
  state.shockwaves = state.shockwaves.filter((sw) => {
    sw.life -= dt;
    const progress = 1 - Math.max(0, sw.life / sw.maxLife);
    sw.currentRadius = sw.radius + (sw.maxRadius - sw.radius) * (1 - (1 - progress) ** 2);
    return sw.life > 0;
  });

  // Atualiza banner animado de ativação de power-up
  if (state.powerUpBanner) {
    state.powerUpBanner.life -= dt;
    if (state.powerUpBanner.life <= 0) {
      state.powerUpBanner = null;
    }
  }

  // Gera e anima partículas ambientais enquanto algum power-up está sob efeito
  if (state.running && !state.gameOver) {
    if (state.slowMotionTimer > 0 && state.ambientMotes.length < 36 && Math.random() < 0.45) {
      state.ambientMotes.push({
        kind: "slow",
        x: randomRange(20, canvas.width - 20),
        y: -15,
        vx: randomRange(-22, 22),
        vy: randomRange(45, 95),
        size: randomRange(10, 18),
        rotation: randomRange(0, Math.PI * 2),
        rotationSpeed: randomRange(-1.4, 1.4),
        life: 3.5,
        maxLife: 3.5,
      });
    }
    if (state.doublePointsTimer > 0 && state.ambientMotes.length < 36 && Math.random() < 0.45) {
      state.ambientMotes.push({
        kind: "double",
        x: randomRange(20, canvas.width - 20),
        y: canvas.height + 15,
        vx: randomRange(-25, 25),
        vy: randomRange(-130, -70),
        size: randomRange(11, 19),
        rotation: randomRange(0, Math.PI * 2),
        rotationSpeed: randomRange(-2.5, 2.5),
        life: 2.8,
        maxLife: 2.8,
      });
    }
  }

  state.ambientMotes = state.ambientMotes.filter((m) => {
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    m.rotation += m.rotationSpeed * dt;
    m.life -= dt;
    return m.life > 0 && m.y >= -40 && m.y <= canvas.height + 40;
  });

  // Atualiza textos flutuantes
  state.floatingTexts = state.floatingTexts.filter((ft) => {
    ft.y += ft.vy * dt;
    ft.alpha -= dt * 1.4;
    return ft.alpha > 0;
  });
}

// Desenha a fruta gigante com sombreamento 3D, rachaduras de cortes e indicador
function drawGiantFruit(item) {
  const { fruit, x, y, radius, rotation, hits, maxHits, cracks, hitPulse } = item;
  const scale = 1 + hitPulse * 0.14;
  const progress = hits / maxHits;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Aura dourada pulsante
  const auraPulse = 1 + Math.sin(performance.now() * 0.008) * 0.05;
  ctx.beginPath();
  ctx.arc(0, 0, (radius + 12) * auraPulse, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 209, 102, 0.22)";
  ctx.fill();

  // Sombra
  ctx.beginPath();
  ctx.arc(6, 10, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
  ctx.fill();

  ctx.save();
  ctx.rotate(rotation);

  // Corpo com gradiente 3D
  const bodyGrad = ctx.createRadialGradient(-radius * 0.32, -radius * 0.32, radius * 0.1, 0, 0, radius);
  bodyGrad.addColorStop(0, fruit.outerColor);
  bodyGrad.addColorStop(0.85, fruit.outerColor);
  bodyGrad.addColorStop(1, "rgba(0, 0, 0, 0.35)");

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = fruit.outerColor;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  const shadeGrad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, radius * 0.1, 0, 0, radius);
  shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.28)");
  shadeGrad.addColorStop(0.55, "rgba(255, 255, 255, 0)");
  shadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.32)");
  ctx.fillStyle = shadeGrad;
  ctx.fill();

  // Contorno dourado
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#ffd166";
  ctx.stroke();

  // Brilho especular
  ctx.beginPath();
  ctx.ellipse(-radius * 0.34, -radius * 0.34, radius * 0.24, radius * 0.13, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
  ctx.fill();

  // Folhinha dupla + caule
  ctx.beginPath();
  ctx.moveTo(0, -radius + 2);
  ctx.quadraticCurveTo(4, -radius - 12, 10, -radius - 14);
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-8, -radius + 2, 11, 18, -Math.PI / 4, 0, Math.PI * 2);
  ctx.ellipse(9, -radius + 3, 10, 16, Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = "#52b788";
  ctx.fill();

  // Marcas dos cortes já sofridos
  for (const crack of cracks) {
    ctx.save();
    ctx.rotate(crack.angle);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.45)";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-radius * 0.78, 0);
    ctx.lineTo(radius * 0.78, 0);
    ctx.stroke();

    ctx.strokeStyle = fruit.innerColor;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-radius * 0.75, 0);
    ctx.lineTo(radius * 0.75, 0);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  // Anel de progresso dos cortes ao redor
  if (hits > 0) {
    ctx.beginPath();
    ctx.arc(0, 0, radius + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  // Contador de cortes restantes
  const remaining = maxHits - hits;
  ctx.fillStyle = "rgba(18, 9, 4, 0.72)";
  ctx.beginPath();
  ctx.arc(0, 0, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(253, 224, 71, 0.75)";
  ctx.stroke();

  ctx.fillStyle = "#fde047";
  ctx.font = "900 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${remaining}`, 0, 1);

  ctx.restore();
}

// Desenha uma fruta inteira com iluminação 3D, caule e folha
function drawFruit(item) {
  const { fruit, x, y, radius, rotation } = item;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // Sombra suave
  ctx.beginPath();
  ctx.arc(4, 7, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.fill();

  // Casca da fruta
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = fruit.outerColor;
  ctx.fill();

  // Sombreamento esférico 3D
  const shadeGrad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, radius * 0.08, 0, 0, radius);
  shadeGrad.addColorStop(0, "rgba(255, 255, 255, 0.28)");
  shadeGrad.addColorStop(0.55, "rgba(255, 255, 255, 0)");
  shadeGrad.addColorStop(1, "rgba(0, 0, 0, 0.28)");
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = shadeGrad;
  ctx.fill();

  // Borda sutil
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.stroke();

  // Brilho especular
  ctx.beginPath();
  ctx.ellipse(-radius * 0.34, -radius * 0.34, radius * 0.22, radius * 0.12, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
  ctx.fill();

  // Caule e folhinha
  ctx.beginPath();
  ctx.moveTo(0, -radius + 2);
  ctx.quadraticCurveTo(3, -radius - 8, 6, -radius - 9);
  ctx.strokeStyle = "#78350f";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(-4, -radius + 1, 6, 11, -Math.PI / 5, 0, Math.PI * 2);
  ctx.fillStyle = "#52b788";
  ctx.fill();

  ctx.restore();
}

// Desenha uma metade de fruta após o corte (com face interna exposta)
function drawFruitHalf(half) {
  const { fruit, x, y, radius, rotation, side } = half;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  const startAngle = side === 1 ? 0 : Math.PI;
  const endAngle = side === 1 ? Math.PI : Math.PI * 2;

  // Sombra suave da metade
  ctx.beginPath();
  ctx.arc(3, 5, radius, startAngle, endAngle);
  ctx.closePath();
  ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
  ctx.fill();

  // Casca externa
  ctx.beginPath();
  ctx.arc(0, 0, radius, startAngle, endAngle);
  ctx.closePath();
  ctx.fillStyle = fruit.outerColor;
  ctx.fill();

  // Polpa interna
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.84, startAngle, endAngle);
  ctx.closePath();
  ctx.fillStyle = fruit.innerColor;
  ctx.fill();

  // Face plana do corte em perspectiva 3D
  ctx.beginPath();
  ctx.ellipse(0, 0, radius * 0.96, radius * 0.24, 0, 0, Math.PI * 2);
  ctx.fillStyle = fruit.outerColor;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, 0, radius * 0.84, radius * 0.19, 0, 0, Math.PI * 2);
  ctx.fillStyle = fruit.innerColor;
  ctx.fill();

  // Reflexo brilhante na borda cortada
  ctx.beginPath();
  ctx.ellipse(0, 0, radius * 0.65, radius * 0.08, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
  ctx.fill();

  // Sementes na polpa
  ctx.fillStyle = fruit.seedColor;
  for (let i = -1; i <= 1; i++) {
    const sx = i * (radius * 0.28);
    const sy = side * (radius * 0.36);
    ctx.beginPath();
    ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// Desenha uma bomba metálica com aura de alerta e pavio aceso
function drawBomb(item) {
  const { x, y, radius, rotation } = item;
  const dangerPulse = 0.2 + Math.abs(Math.sin(performance.now() * 0.01)) * 0.25;

  ctx.save();
  ctx.translate(x, y);

  // Aura de perigo pulsante
  ctx.beginPath();
  ctx.arc(0, 0, radius + 9, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(239, 68, 68, ${dangerPulse})`;
  ctx.fill();

  ctx.rotate(rotation);

  // Sombra
  ctx.beginPath();
  ctx.arc(4, 7, radius, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
  ctx.fill();

  // Corpo metálico da bomba
  const grad = ctx.createRadialGradient(-10, -10, 4, 0, 0, radius);
  grad.addColorStop(0, "#64748b");
  grad.addColorStop(0.45, "#27272a");
  grad.addColorStop(1, "#09090b");

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(255, 77, 77, 0.55)";
  ctx.stroke();

  // Brilho metálico
  ctx.beginPath();
  ctx.ellipse(-radius * 0.34, -radius * 0.34, radius * 0.22, radius * 0.11, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
  ctx.fill();

  // Base do pavio
  ctx.fillStyle = "#52525b";
  ctx.fillRect(-8, -radius - 6, 16, 9);
  ctx.strokeStyle = "#a1a1aa";
  ctx.lineWidth = 1;
  ctx.strokeRect(-8, -radius - 6, 16, 9);

  // Pavio curvo
  ctx.beginPath();
  ctx.moveTo(0, -radius - 6);
  ctx.quadraticCurveTo(10, -radius - 19, 19, -radius - 14);
  ctx.strokeStyle = "#d4a373";
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  ctx.stroke();

  // Faísca dupla no pavio
  ctx.beginPath();
  ctx.arc(20, -radius - 14, randomRange(5, 8), 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 107, 43, 0.65)";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(20, -radius - 14, randomRange(2.5, 4.5), 0, Math.PI * 2);
  ctx.fillStyle = "#fef08a";
  ctx.fill();

  // Símbolo de perigo
  ctx.fillStyle = "#ff4d4d";
  ctx.font = "bold 22px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("☠", 0, 2);

  ctx.restore();
}

// Desenha uma fruta especial de power-up (2x pontos ou câmera lenta)
function drawPowerUp(item) {
  const { x, y, radius, rotation, powerKind } = item;
  const isDouble = powerKind === "double";
  const now = performance.now();
  const pulse = 1 + Math.sin(now * 0.008) * 0.08;

  ctx.save();
  ctx.translate(x, y);

  // Aura brilhante
  ctx.beginPath();
  ctx.arc(0, 0, (radius + 11) * pulse, 0, Math.PI * 2);
  ctx.fillStyle = isDouble ? "rgba(255, 209, 102, 0.28)" : "rgba(103, 232, 249, 0.28)";
  ctx.fill();

  // Anel orbital giratório tracejado
  ctx.save();
  ctx.rotate(now * 0.003);
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, radius + 7, 0, Math.PI * 2);
  ctx.strokeStyle = isDouble ? "#fde047" : "#a5f3fc";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  ctx.rotate(rotation);

  // Corpo do power-up
  const grad = ctx.createRadialGradient(-9, -9, 4, 0, 0, radius);
  if (isDouble) {
    grad.addColorStop(0, "#fef9c3");
    grad.addColorStop(0.55, "#fbbf24");
    grad.addColorStop(1, "#d97706");
  } else {
    grad.addColorStop(0, "#ecfeff");
    grad.addColorStop(0.55, "#22d3ee");
    grad.addColorStop(1, "#0284c7");
  }

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();

  // Reflexo brilhante
  ctx.beginPath();
  ctx.ellipse(-radius * 0.3, -radius * 0.3, radius * 0.22, radius * 0.11, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
  ctx.fill();

  // Texto/ícone central legível
  ctx.rotate(-rotation);
  ctx.fillStyle = isDouble ? "#451a03" : "#083344";
  ctx.font = isDouble ? "900 22px sans-serif" : "900 26px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(isDouble ? "2X" : "❄", 0, 1);

  ctx.restore();
}

// Desenha o rastro da lâmina com núcleo branco afiado + aura colorida
function drawBlade() {
  if (state.bladePoints.length < 2) return;

  const blade = getActiveBlade();
  const now = performance.now();
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (let i = 1; i < state.bladePoints.length; i++) {
    const p1 = state.bladePoints[i - 1];
    const p2 = state.bladePoints[i];
    const age = now - p2.time;
    const lifeRatio = Math.max(0, 1 - age / BLADE_TRAIL_MAX_AGE);

    // Camada externa luminosa
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);

    if (blade.rainbow) {
      const hue = (now * 0.35 + i * 24) % 360;
      ctx.strokeStyle = `hsla(${hue}, 95%, 65%, ${lifeRatio * 0.92})`;
      ctx.shadowColor = `hsl(${hue}, 95%, 60%)`;
    } else if (blade.cyber) {
      const useCyan = Math.floor(now * 0.02 + i) % 2 === 0;
      ctx.strokeStyle = useCyan ? `rgba(34, 211, 238, ${lifeRatio * 0.95})` : `rgba(236, 72, 153, ${lifeRatio * 0.95})`;
      ctx.shadowColor = useCyan ? "#06b6d4" : "#ec4899";
    } else {
      ctx.strokeStyle = blade.stroke;
      ctx.globalAlpha = lifeRatio * 0.9;
      ctx.shadowColor = blade.shadow;
    }

    ctx.lineWidth = Math.max(2, 13 * lifeRatio);
    ctx.shadowBlur = 14;
    ctx.stroke();

    // Núcleo branco nítido da lâmina
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.strokeStyle = "#ffffff";
    ctx.globalAlpha = lifeRatio * 0.85;
    ctx.shadowBlur = 0;
    ctx.lineWidth = Math.max(1, 4.5 * lifeRatio);
    ctx.stroke();
  }

  ctx.restore();
}

// Renderiza toda a cena do jogo
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Marca d'água sutil do emblema do dojo (apenas fora do modo câmera para manter a webcam nítida)
  if (state.controlMode !== "camera") {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.045)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(canvas.width, canvas.height) * 0.17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Manchas de suco no fundo do dojo
  for (const sp of state.splatters) {
    const fade = Math.min(1, sp.life / 1.5) * 0.28;
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.globalAlpha = fade;
    ctx.fillStyle = sp.color;
    for (const b of sp.blobs) {
      ctx.beginPath();
      ctx.arc(b.dx, b.dy, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Efeitos ambientais contínuos enquanto power-ups estão ativos
  const nowPulse = performance.now() * 0.005;

  if (state.slowMotionTimer > 0) {
    const icePulse = 0.25 + Math.sin(nowPulse) * 0.1;
    const iceGrad = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      Math.min(canvas.width, canvas.height) * 0.28,
      canvas.width / 2,
      canvas.height / 2,
      Math.max(canvas.width, canvas.height) * 0.72
    );
    iceGrad.addColorStop(0, "rgba(103, 232, 249, 0)");
    iceGrad.addColorStop(1, `rgba(6, 182, 212, ${icePulse})`);
    ctx.save();
    ctx.fillStyle = iceGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = `rgba(165, 243, 252, ${0.42 + Math.sin(nowPulse) * 0.18})`;
    ctx.lineWidth = 10;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  if (state.doublePointsTimer > 0) {
    const goldPulse = 0.2 + Math.sin(nowPulse * 1.4) * 0.08;
    const goldGrad = ctx.createRadialGradient(
      canvas.width / 2,
      canvas.height / 2,
      Math.min(canvas.width, canvas.height) * 0.3,
      canvas.width / 2,
      canvas.height / 2,
      Math.max(canvas.width, canvas.height) * 0.72
    );
    goldGrad.addColorStop(0, "rgba(253, 224, 71, 0)");
    goldGrad.addColorStop(1, `rgba(245, 158, 11, ${goldPulse})`);
    ctx.save();
    ctx.fillStyle = goldGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = `rgba(253, 224, 71, ${0.38 + Math.sin(nowPulse * 1.4) * 0.18})`;
    ctx.lineWidth = 8;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  // Partículas contínuas (flocos de gelo e estrelas douradas)
  for (const m of state.ambientMotes) {
    const alpha = Math.min(1, m.life / m.maxLife) * 0.75;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rotation);
    ctx.globalAlpha = alpha;
    ctx.font = `bold ${Math.round(m.size)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = m.kind === "slow" ? "#cffafe" : "#fde047";
    ctx.shadowColor = m.kind === "slow" ? "#06b6d4" : "#f59e0b";
    ctx.shadowBlur = 10;
    ctx.fillText(m.kind === "slow" ? "❄" : "★", 0, 0);
    ctx.restore();
  }

  // Metades cortadas
  for (const half of state.halves) {
    drawFruitHalf(half);
  }

  // Frutas, bombas, power-ups e fruta gigante inteiros
  for (const item of state.items) {
    if (item.type === "bomb") {
      drawBomb(item);
    } else if (item.type === "powerup") {
      drawPowerUp(item);
    } else if (item.type === "giant") {
      drawGiantFruit(item);
    } else {
      drawFruit(item);
    }
  }

  // Partículas
  for (const p of state.particles) {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    ctx.restore();
  }

  // Textos flutuantes
  for (const ft of state.floatingTexts) {
    ctx.save();
    ctx.globalAlpha = ft.alpha;
    ctx.font = `900 ${ft.fontSize || 24}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = ft.color;
    ctx.strokeStyle = "rgba(0,0,0,0.6)";
    ctx.lineWidth = 4;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  // Rastro da lâmina
  drawBlade();

  // Indicador da lâmina seguindo o dedo indicador no Modo Câmera
  if (state.controlMode === "camera" && state.running && !state.gameOver && state.handCursor.visible) {
    const blade = getActiveBlade();
    const { x, y, slicing } = state.handCursor;
    ctx.save();
    ctx.translate(x, y);

    if (slicing) {
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.strokeStyle = blade.rainbow ? "#ffffff" : blade.shadow;
      ctx.shadowColor = blade.shadow;
      ctx.shadowBlur = 18;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Ponta de lâmina ativa acompanhando o dedo indicador
      ctx.rotate(-Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(12, 0);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
    } else {
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(226, 232, 240, 0.8)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(226, 232, 240, 0.85)";
      ctx.fill();
    }

    ctx.restore();
  }

  // Clarões rápidos nos cortes das frutas
  for (const sf of state.slashFlashes) {
    const ratio = Math.max(0, sf.life / sf.maxLife);
    ctx.save();
    ctx.translate(sf.x, sf.y);
    ctx.rotate(sf.angle);
    ctx.globalAlpha = ratio;
    ctx.strokeStyle = "#ffffff";
    ctx.shadowColor = sf.color;
    ctx.shadowBlur = 14;
    ctx.lineWidth = Math.max(2, 7 * ratio);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-sf.length * 0.5, 0);
    ctx.lineTo(sf.length * 0.5, 0);
    ctx.stroke();
    ctx.restore();
  }

  // Ondas de choque expansivas ao cortar power-ups
  for (const sw of state.shockwaves) {
    const ratio = Math.max(0, sw.life / sw.maxLife);
    ctx.save();
    ctx.globalAlpha = ratio * 0.9;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, sw.currentRadius || sw.radius, 0, Math.PI * 2);
    ctx.strokeStyle = sw.color;
    ctx.shadowColor = sw.color;
    ctx.shadowBlur = 18;
    ctx.lineWidth = Math.max(1.5, sw.lineWidth * ratio);
    ctx.stroke();
    ctx.restore();
  }

  // Banner animado de ativação de power-up
  if (state.powerUpBanner) {
    const b = state.powerUpBanner;
    const elapsed = b.maxLife - b.life;
    const popScale = elapsed < 0.18 ? 0.5 + (elapsed / 0.18) * 0.6 : 1 + Math.sin(elapsed * 8) * 0.03;
    const fadeAlpha = b.life < 0.35 ? Math.max(0, b.life / 0.35) : 1;

    ctx.save();
    ctx.translate(canvas.width / 2, Math.min(185, canvas.height * 0.25));
    ctx.scale(popScale, popScale);
    ctx.globalAlpha = fadeAlpha;
    ctx.textAlign = "center";

    ctx.font = "900 32px sans-serif";
    ctx.strokeStyle = "rgba(0, 0, 0, 0.75)";
    ctx.lineWidth = 6;
    ctx.shadowColor = b.color;
    ctx.shadowBlur = 20;
    ctx.strokeText(b.title, 0, 0);
    ctx.fillStyle = b.color;
    ctx.fillText(b.title, 0, 0);

    ctx.shadowBlur = 0;
    ctx.font = "700 16px sans-serif";
    ctx.strokeText(b.subtitle, 0, 28);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(b.subtitle, 0, 28);
    ctx.restore();
  }

  // Flash de tela (perda de vida ou explosão de bomba)
  if (state.flashAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = state.flashAlpha;
    ctx.fillStyle = state.flashColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }
}

// Loop principal do jogo
function gameLoop(timestamp) {
  const dt = Math.min(0.05, (timestamp - state.lastFrameTime) / 1000);
  state.lastFrameTime = timestamp;

  update(dt);
  render();

  // Continua animando partículas e metades mesmo logo após o Game Over
  const hasActiveEffects =
    state.running ||
    state.halves.length > 0 ||
    state.particles.length > 0 ||
    state.splatters.length > 0 ||
    state.slashFlashes.length > 0 ||
    state.shockwaves.length > 0 ||
    state.ambientMotes.length > 0 ||
    state.powerUpBanner !== null ||
    state.floatingTexts.length > 0 ||
    state.flashAlpha > 0;

  if (hasActiveEffects) {
    state.animationId = requestAnimationFrame(gameLoop);
  } else {
    state.animationId = null;
  }
}

// Mapeamento de categoria da lojinha -> chave equipada e lista desbloqueada
const CATEGORY_META = {
  backgrounds: { equipKey: "background" },
  fruitSets: { equipKey: "fruitSet" },
  blades: { equipKey: "blade" },
};

function renderShop() {
  updateCoinsUI();
  const category = state.activeShopCategory;
  const items = SHOP_CATALOG[category] || [];
  const unlockedList = state.unlocked[category] || [];
  const equippedId = state.equipped[CATEGORY_META[category].equipKey];

  shopTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.category === category);
  });

  shopItemsGrid.innerHTML = "";

  for (const item of items) {
    const isUnlocked = unlockedList.includes(item.id);
    const isEquipped = equippedId === item.id;
    const canAfford = state.coins >= item.price;

    const card = document.createElement("div");
    card.className = `shop-card${isEquipped ? " equipped" : ""}`;

    // Preview visual por categoria
    const preview = document.createElement("div");
    preview.className = "shop-preview";

    if (category === "backgrounds") {
      preview.style.background = item.preview;
    } else if (category === "fruitSets") {
      preview.style.background = "rgba(0, 0, 0, 0.25)";
      item.fruits.slice(0, 4).forEach((f) => {
        const dot = document.createElement("span");
        dot.className = "preview-fruit-dot";
        dot.style.background = f.outerColor;
        preview.appendChild(dot);
      });
    } else {
      preview.style.background = "rgba(15, 23, 42, 0.85)";
      const line = document.createElement("span");
      line.className = "preview-blade-line";
      line.style.background = item.preview;
      line.style.boxShadow = `0 0 12px ${item.shadow}`;
      preview.appendChild(line);
    }

    const title = document.createElement("div");
    title.className = "shop-card-title";
    title.textContent = item.name;

    const desc = document.createElement("div");
    desc.className = "shop-card-desc";
    desc.textContent = item.desc;

    const btn = document.createElement("button");
    btn.type = "button";

    if (isEquipped) {
      btn.className = "shop-item-btn btn-equipped";
      btn.textContent = "✓ Equipado";
      btn.disabled = true;
    } else if (isUnlocked) {
      btn.className = "shop-item-btn btn-equip";
      btn.textContent = "Equipar";
      btn.addEventListener("click", () => handleShopAction(category, item));
    } else {
      btn.className = "shop-item-btn btn-buy";
      btn.textContent = `Comprar — 🪙 ${item.price}`;
      btn.disabled = !canAfford;
      btn.addEventListener("click", () => handleShopAction(category, item));
    }

    card.appendChild(preview);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(btn);
    shopItemsGrid.appendChild(card);
  }
}

function handleShopAction(category, item) {
  AudioEngine.unlock();
  const unlockedList = state.unlocked[category];
  const equipKey = CATEGORY_META[category].equipKey;

  if (!unlockedList.includes(item.id)) {
    if (state.coins < item.price) return;
    state.coins -= item.price;
    localStorage.setItem("fruitNinjaCoins", String(state.coins));
    unlockedList.push(item.id);
    AudioEngine.purchase();
  } else {
    AudioEngine.equip();
  }

  state.equipped[equipKey] = item.id;
  saveShopState();
  applyEquippedBackground();
  renderShop();
}

function openShop() {
  AudioEngine.unlock();
  renderShop();
  shopOverlay.classList.remove("hidden");
}

function closeShop() {
  shopOverlay.classList.add("hidden");
}

// Botões da interface
modeMouseBtn.addEventListener("click", () => {
  AudioEngine.unlock();
  setControlMode("mouse");
});
modeCameraBtn.addEventListener("click", () => {
  AudioEngine.unlock();
  setControlMode("camera");
});

playBtn.addEventListener("click", () => {
  if (state.controlMode === "camera" && !state.cameraReady) {
    startCamera();
  }
  startGame();
});
restartBtn.addEventListener("click", startGame);
menuBtn.addEventListener("click", () => {
  state.running = false;
  state.gameOver = false;
  gameOverOverlay.classList.add("hidden");
  updateCoinsUI();
  showScreen(startScreen);
});

// Inicializa o modo salvo (Mouse ou Câmera)
setControlMode(state.controlMode);

openShopStartBtn.addEventListener("click", openShop);
openShopGameOverBtn.addEventListener("click", openShop);
closeShopBtn.addEventListener("click", closeShop);
shopOverlay.addEventListener("click", (event) => {
  if (event.target === shopOverlay) closeShop();
});

shopTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    state.activeShopCategory = tab.dataset.category;
    renderShop();
  });
});

soundBtn.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundStatusEl.textContent = state.soundEnabled ? "🔊" : "🔇";
  soundBtn.classList.toggle("muted", !state.soundEnabled);
  if (state.soundEnabled) {
    AudioEngine.unlock();
    AudioEngine.start();
  }
});
