const TILE = {
  PATH: 0,
  WALL: 1,
  DINO: 2,
  PLAYER_START: 3,
  ENEMY_START: 4
};

const levels = [
  {
    number: 1,
    name: "Tiny Triceratops Trail",
    enemySpeed: 760,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 2, 0, 0, 0, 2, 0, 1],
      [1, 0, 1, 0, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 1, 0, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 2, 1, 0, 0, 0, 2, 1],
      [1, 0, 1, 0, 0, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 4, 1],
      [1, 2, 0, 1, 0, 0, 1, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 2,
    name: "Raptor Ridge Run",
    enemySpeed: 660,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 1, 0, 0, 1, 2, 0, 1],
      [1, 0, 0, 1, 0, 1, 1, 0, 0, 1],
      [1, 1, 0, 0, 0, 1, 0, 0, 1, 1],
      [1, 0, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 1, 1, 2, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
      [1, 1, 0, 1, 0, 0, 0, 1, 4, 1],
      [1, 2, 0, 1, 0, 1, 2, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 3,
    name: "Stegosaurus Stomp",
    enemySpeed: 560,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 1, 0, 0, 1, 2, 0, 1],
      [1, 1, 0, 1, 0, 1, 1, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 1, 1],
      [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
      [1, 0, 0, 2, 0, 0, 0, 1, 0, 1],
      [1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 2, 4, 1],
      [1, 2, 1, 0, 0, 1, 0, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 4,
    name: "T-Rex Treasure Maze",
    enemySpeed: 500,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 1, 0, 1, 0, 2, 0, 1],
      [1, 0, 0, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 1, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 1, 0, 1, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 1, 2, 0, 0, 0, 1],
      [1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
      [1, 2, 0, 0, 0, 0, 0, 1, 4, 1],
      [1, 0, 0, 1, 1, 1, 0, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    number: 5,
    name: "Brontosaurus Star Lab",
    enemySpeed: 440,
    layout: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 3, 0, 1, 0, 1, 0, 2, 0, 1],
      [1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
      [1, 0, 2, 0, 0, 1, 0, 0, 0, 1],
      [1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
      [1, 2, 0, 1, 0, 0, 0, 1, 4, 1],
      [1, 0, 0, 1, 1, 1, 2, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  }
];

const evolutionStages = [
  { name: "Hatchling", emoji: "🦕", chompRange: 1, enemySlowMs: 0, scoreBonus: 0, shieldCharges: 0 },
  { name: "Swift Claws", emoji: "🦖", chompRange: 1, enemySlowMs: 80, scoreBonus: 0, shieldCharges: 0 },
  { name: "Mega Bite", emoji: "🐲", chompRange: 2, enemySlowMs: 120, scoreBonus: 1, shieldCharges: 0 },
  { name: "Roar Guard", emoji: "🦎", chompRange: 2, enemySlowMs: 160, scoreBonus: 1, shieldCharges: 1 },
  { name: "Dino Legend", emoji: "🌟", chompRange: 3, enemySlowMs: 220, scoreBonus: 2, shieldCharges: 1 }
];

const state = {
  phase: "ready",
  currentLevelIndex: 0,
  evolutionIndex: 0,
  score: 0,
  lives: 3,
  maxLives: 4,
  map: [],
  dinosTotal: 0,
  dinosCollected: 0,
  player: { row: 0, col: 0, startRow: 0, startCol: 0 },
  enemy: { row: 0, col: 0, startRow: 0, startCol: 0 },
  enemyTimer: null,
  overlayAction: null,
  shieldCharges: 0
};

const ui = {
  grid: document.getElementById("grid"),
  score: document.getElementById("score"),
  lives: document.getElementById("lives"),
  dinosLeft: document.getElementById("dinos-left"),
  levelLabel: document.getElementById("level-label"),
  evolutionLabel: document.getElementById("evolution-label"),
  progressFill: document.getElementById("progress-fill"),
  status: document.getElementById("status-message"),
  overlay: document.getElementById("overlay"),
  overlayTitle: document.getElementById("overlay-title"),
  overlayText: document.getElementById("overlay-text"),
  overlayAction: document.getElementById("overlay-action"),
  effectsLayer: document.getElementById("effects-layer"),
  startBtn: document.getElementById("start-btn"),
  pauseBtn: document.getElementById("pause-btn"),
  restartBtn: document.getElementById("restart-btn")
};

let audioContext = null;

function cloneLayout(layout) {
  return layout.map((row) => row.slice());
}

function currentLevel() {
  return levels[state.currentLevelIndex];
}

function currentEvolution() {
  return evolutionStages[state.evolutionIndex];
}

function resetRunState() {
  state.phase = "ready";
  state.currentLevelIndex = 0;
  state.evolutionIndex = 0;
  state.score = 0;
  state.lives = 3;
  state.shieldCharges = currentEvolution().shieldCharges;
  loadLevel(0);
  stopEnemyLoop();
  setStatus("Press Play to begin your dino adventure!");
  updateHud();
  drawGrid();
}

function loadLevel(levelIndex) {
  state.currentLevelIndex = levelIndex;
  const level = currentLevel();
  state.map = cloneLayout(level.layout);
  state.dinosTotal = 0;
  state.dinosCollected = 0;

  for (let row = 0; row < state.map.length; row++) {
    for (let col = 0; col < state.map[row].length; col++) {
      const tile = state.map[row][col];
      if (tile === TILE.DINO) {
        state.dinosTotal++;
      }
      if (tile === TILE.PLAYER_START) {
        state.player.row = row;
        state.player.col = col;
        state.player.startRow = row;
        state.player.startCol = col;
        state.map[row][col] = TILE.PATH;
      }
      if (tile === TILE.ENEMY_START) {
        state.enemy.row = row;
        state.enemy.col = col;
        state.enemy.startRow = row;
        state.enemy.startCol = col;
        state.map[row][col] = TILE.PATH;
      }
    }
  }

  state.shieldCharges = currentEvolution().shieldCharges;
}

function setStatus(message) {
  ui.status.textContent = message;
}

function updateHud() {
  const level = currentLevel();
  const evo = currentEvolution();
  const livesHearts = "❤️".repeat(Math.max(0, state.lives));
  ui.score.textContent = state.score;
  ui.lives.textContent = livesHearts || "💔";
  ui.dinosLeft.textContent = String(Math.max(0, state.dinosTotal - state.dinosCollected));
  ui.levelLabel.textContent = `${level.number} · ${level.name}`;
  ui.evolutionLabel.textContent = `${evo.emoji} ${evo.name}${state.shieldCharges ? ` · Shield ${state.shieldCharges}` : ""}`;

  const progress = state.dinosTotal === 0 ? 0 : Math.round((state.dinosCollected / state.dinosTotal) * 100);
  ui.progressFill.style.width = `${progress}%`;
}

function showOverlay(title, text, actionLabel, onAction) {
  state.phase = state.phase === "playing" ? "paused" : state.phase;
  ui.overlayTitle.textContent = title;
  ui.overlayText.textContent = text;
  ui.overlayAction.textContent = actionLabel;
  state.overlayAction = onAction;
  ui.overlay.classList.remove("hidden");
}

function hideOverlay() {
  ui.overlay.classList.add("hidden");
  state.overlayAction = null;
}

function drawGrid() {
  ui.grid.innerHTML = "";

  for (let row = 0; row < state.map.length; row++) {
    const rowEl = document.createElement("div");
    rowEl.className = "row";

    for (let col = 0; col < state.map[row].length; col++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      const tile = state.map[row][col];

      if (row === state.player.row && col === state.player.col) {
        cell.classList.add("player");
      } else if (row === state.enemy.row && col === state.enemy.col) {
        cell.classList.add("enemy");
        cell.textContent = "🤖";
      } else if (tile === TILE.WALL) {
        cell.classList.add("wall");
      } else if (tile === TILE.DINO) {
        cell.classList.add("dino");
        cell.textContent = "🦕";
      } else {
        cell.classList.add("path");
      }

      rowEl.appendChild(cell);
    }

    ui.grid.appendChild(rowEl);
  }
}

function stopEnemyLoop() {
  if (state.enemyTimer) {
    clearInterval(state.enemyTimer);
    state.enemyTimer = null;
  }
}

function startEnemyLoop() {
  stopEnemyLoop();

  if (state.phase !== "playing") {
    return;
  }

  const evo = currentEvolution();
  const level = currentLevel();
  const speedByProgress = Math.max(level.enemySpeed - state.dinosCollected * 20, 260);
  const interval = speedByProgress + evo.enemySlowMs;
  state.enemyTimer = setInterval(moveEnemy, interval);
}

function isInside(row, col) {
  return row >= 0 && row < state.map.length && col >= 0 && col < state.map[0].length;
}

function isBlocked(row, col) {
  if (!isInside(row, col)) {
    return true;
  }
  return state.map[row][col] === TILE.WALL;
}

function addScore(points) {
  state.score += points;
  updateHud();
}

function collectDino(row, col) {
  if (!isInside(row, col) || state.map[row][col] !== TILE.DINO) {
    return false;
  }

  state.map[row][col] = TILE.PATH;
  state.dinosCollected++;
  const gain = 1 + currentEvolution().scoreBonus;
  addScore(gain);
  spawnSparks(row, col, "chomp", 7);
  playSound("chomp");
  startEnemyLoop();
  return true;
}

function maybeUseShield() {
  if (state.shieldCharges <= 0) {
    return false;
  }

  state.shieldCharges--;
  setStatus("🛡️ Roar Guard saved you from damage!");
  updateHud();
  playSound("shield");
  return true;
}

function damagePlayer(message) {
  if (state.phase !== "playing") {
    return;
  }

  if (maybeUseShield()) {
    return;
  }

  state.lives--;
  spawnSparks(state.player.row, state.player.col, "damage", 10);
  playSound("hit");

  if (state.lives <= 0) {
    state.lives = 0;
    updateHud();
    endGame(false);
    return;
  }

  state.player.row = state.player.startRow;
  state.player.col = state.player.startCol;
  state.enemy.row = state.enemy.startRow;
  state.enemy.col = state.enemy.startCol;
  setStatus(message);
  updateHud();
  drawGrid();
}

function completeLevelIfNeeded() {
  if (state.dinosCollected < state.dinosTotal || state.phase !== "playing") {
    return;
  }

  stopEnemyLoop();
  playSound("level");
  spawnSparks(state.player.row, state.player.col, "celebrate", 18);

  const nextLevelIndex = state.currentLevelIndex + 1;
  if (nextLevelIndex >= levels.length) {
    endGame(true);
    return;
  }

  state.phase = "transition";
  const previousEvolution = currentEvolution().name;
  if (state.evolutionIndex < evolutionStages.length - 1) {
    state.evolutionIndex++;
  }

  const evolved = currentEvolution().name;
  state.lives = Math.min(state.maxLives, state.lives + 1);

  showOverlay(
    `Level ${currentLevel().number} Complete! 🎉`,
    `You evolved from ${previousEvolution} to ${evolved}! New chomp range: ${currentEvolution().chompRange}.`,
    `Go to Level ${levels[nextLevelIndex].number}`,
    () => {
      hideOverlay();
      state.phase = "playing";
      loadLevel(nextLevelIndex);
      updateHud();
      drawGrid();
      setStatus("Awesome! New level, new powers. Keep chomping!");
      startEnemyLoop();
    }
  );

  updateHud();
}

function endGame(victory) {
  stopEnemyLoop();
  state.phase = victory ? "victory" : "gameover";

  if (victory) {
    setStatus("You completed every level! Dino legend unlocked!");
    showOverlay(
      "Dino Champion! 🏆",
      `Liam, you cleared all ${levels.length} levels with a score of ${state.score}!`,
      "Play Again",
      () => {
        hideOverlay();
        resetRunState();
        startPlaying();
      }
    );
    playSound("win");
    return;
  }

  setStatus("Game over. You're brave—try again!");
  showOverlay(
    "Game Over 💥",
    "No worries! Hit restart and try a new dinosaur strategy.",
    "Try Again",
    () => {
      hideOverlay();
      resetRunState();
      startPlaying();
    }
  );
}

function startPlaying() {
  hideOverlay();

  if (state.phase === "playing") {
    return;
  }

  if (state.phase === "victory" || state.phase === "gameover") {
    resetRunState();
  }

  state.phase = "playing";
  setStatus("Chomp all dinos to evolve!");
  updateHud();
  drawGrid();
  startEnemyLoop();
}

function togglePause() {
  if (state.phase === "playing") {
    state.phase = "paused";
    stopEnemyLoop();
    setStatus("Paused. Press P or Play to continue.");
    return;
  }

  if (state.phase === "paused") {
    state.phase = "playing";
    setStatus("Back in action!");
    startEnemyLoop();
  }
}

function attemptMove(direction) {
  if (state.phase !== "playing") {
    return;
  }

  const delta = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1]
  }[direction];

  if (!delta) {
    return;
  }

  const targetRow = state.player.row + delta[0];
  const targetCol = state.player.col + delta[1];

  if (isBlocked(targetRow, targetCol)) {
    setStatus("Bump! Can't go that way.");
    playSound("blip");
    return;
  }

  state.player.row = targetRow;
  state.player.col = targetCol;

  const gotDino = collectDino(targetRow, targetCol);
  if (gotDino) {
    setStatus("Yum! Nice chomp!");
  }

  if (state.player.row === state.enemy.row && state.player.col === state.enemy.col) {
    damagePlayer("Ouch! The dino-bot caught you.");
  }

  drawGrid();
  updateHud();
  completeLevelIfNeeded();
}

function doChomp() {
  if (state.phase !== "playing") {
    return;
  }

  const range = currentEvolution().chompRange;
  let chomped = 0;

  for (let row = state.player.row - range; row <= state.player.row + range; row++) {
    for (let col = state.player.col - range; col <= state.player.col + range; col++) {
      const distance = Math.abs(row - state.player.row) + Math.abs(col - state.player.col);
      if (distance > range) {
        continue;
      }

      if (collectDino(row, col)) {
        chomped++;
      }
    }
  }

  if (chomped > 0) {
    setStatus(`CHOMP! You grabbed ${chomped} dino${chomped > 1 ? "s" : ""}!`);
  } else {
    setStatus("No dinos in range. Move closer then CHOMP!");
    playSound("blip");
  }

  drawGrid();
  updateHud();
  completeLevelIfNeeded();
}

function moveEnemy() {
  if (state.phase !== "playing") {
    return;
  }

  const next = findEnemyNextStep();
  if (!next) {
    return;
  }

  state.enemy.row = next.row;
  state.enemy.col = next.col;

  if (state.enemy.row === state.player.row && state.enemy.col === state.player.col) {
    damagePlayer("The dino-bot tagged you. Try a different path!");
  }

  drawGrid();
}

function findEnemyNextStep() {
  const queue = [{ row: state.enemy.row, col: state.enemy.col }];
  const visited = new Set([`${state.enemy.row},${state.enemy.col}`]);
  const parent = new Map();

  const directions = [
    { dr: -1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: 1 }
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    if (current.row === state.player.row && current.col === state.player.col) {
      break;
    }

    for (const dir of directions) {
      const nextRow = current.row + dir.dr;
      const nextCol = current.col + dir.dc;
      const key = `${nextRow},${nextCol}`;

      if (visited.has(key) || isBlocked(nextRow, nextCol)) {
        continue;
      }

      visited.add(key);
      parent.set(key, `${current.row},${current.col}`);
      queue.push({ row: nextRow, col: nextCol });
    }
  }

  const targetKey = `${state.player.row},${state.player.col}`;
  if (!visited.has(targetKey)) {
    return null;
  }

  let stepKey = targetKey;
  let previous = parent.get(stepKey);
  while (previous && previous !== `${state.enemy.row},${state.enemy.col}`) {
    stepKey = previous;
    previous = parent.get(stepKey);
  }

  const [row, col] = stepKey.split(",").map(Number);
  return { row, col };
}

function spawnSparks(row, col, type, count) {
  const firstCell = ui.grid.querySelector(".cell");
  if (!firstCell) {
    return;
  }

  const size = firstCell.offsetWidth;
  const centerX = col * size + size / 2;
  const centerY = row * size + size / 2;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement("div");
    spark.className = `spark ${type}`;
    spark.style.left = `${centerX}px`;
    spark.style.top = `${centerY}px`;
    spark.style.setProperty("--dx", `${(Math.random() - 0.5) * 52}px`);
    spark.style.setProperty("--dy", `${(Math.random() - 0.5) * 52}px`);

    ui.effectsLayer.appendChild(spark);
    setTimeout(() => {
      spark.remove();
    }, 460);
  }
}

function ensureAudio() {
  if (audioContext) {
    return;
  }

  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) {
    return;
  }

  audioContext = new Ctx();
}

function playSound(type) {
  if (!audioContext || audioContext.state === "suspended") {
    return;
  }

  const now = audioContext.currentTime;
  const master = audioContext.createGain();
  master.connect(audioContext.destination);

  // Helper: play one tone with frequency ramp, waveform, gain envelope
  function tone(t, freq, dur, wave, peak, freqEnd) {
    const osc = audioContext.createOscillator();
    const g = audioContext.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + t);
    if (freqEnd !== undefined && freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), now + t + dur);
    }
    g.gain.setValueAtTime(0.0001, now + t);
    g.gain.exponentialRampToValueAtTime(peak, now + t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(now + t);
    osc.stop(now + t + dur);
  }

  // Helper: short noise burst for percussive effects
  function noiseBurst(t, dur, peak, filterFreq) {
    const len = Math.floor(audioContext.sampleRate * dur);
    const buffer = audioContext.createBuffer(1, len, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = audioContext.createBufferSource();
    src.buffer = buffer;
    const filter = audioContext.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq || 1000;
    const g = audioContext.createGain();
    g.gain.setValueAtTime(peak, now + t);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(master);
    src.start(now + t);
    src.stop(now + t + dur);
  }

  const sounds = {
    // Chomp: quick descending crunch with a noise burst
    chomp() {
      tone(0, 600, 0.06, "square", 0.12, 200);
      noiseBurst(0.01, 0.08, 0.06, 800);
      tone(0.04, 320, 0.05, "square", 0.08, 120);
    },
    // Hit: harsh descending sawtooth + noise hit
    hit() {
      tone(0, 300, 0.15, "sawtooth", 0.18, 80);
      noiseBurst(0, 0.12, 0.1, 500);
      tone(0.06, 160, 0.12, "sawtooth", 0.12, 60);
    },
    // Level complete: happy ascending arpeggio
    level() {
      const notes = [523, 659, 784, 1047];
      notes.forEach((f, i) => tone(i * 0.09, f, 0.12, "triangle", 0.1));
      tone(notes.length * 0.09, 1319, 0.18, "triangle", 0.12);
    },
    // Win: triumphant fanfare
    win() {
      const notes = [523, 659, 784, 1047, 784, 1047, 1319];
      notes.forEach((f, i) => tone(i * 0.13, f, 0.16, "triangle", 0.12));
      tone(notes.length * 0.13, 1568, 0.3, "triangle", 0.14);
    },
    // Shield: shimmering protective sound
    shield() {
      tone(0, 440, 0.12, "sine", 0.1, 880);
      tone(0.06, 660, 0.12, "sine", 0.1, 1320);
      tone(0.12, 880, 0.18, "sine", 0.1, 1760);
    },
    // Blip: soft UI tick
    blip() {
      tone(0, 380, 0.05, "sine", 0.06, 280);
    }
  };

  const fn = sounds[type];
  if (fn) {
    fn();
  }
}

function handleOverlayAction() {
  ensureAudio();
  if (audioContext && audioContext.state === "suspended") {
    audioContext.resume();
  }

  if (typeof state.overlayAction === "function") {
    const fn = state.overlayAction;
    state.overlayAction = null;
    fn();
  }
}

function bindEvents() {
  ui.startBtn.addEventListener("click", () => {
    ensureAudio();
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume();
    }
    if (state.phase === "paused") {
      togglePause();
      return;
    }
    startPlaying();
  });

  ui.pauseBtn.addEventListener("click", () => {
    togglePause();
  });

  ui.restartBtn.addEventListener("click", () => {
    ensureAudio();
    resetRunState();
    startPlaying();
  });

  ui.overlayAction.addEventListener("click", handleOverlayAction);

  document.querySelectorAll(".touch-btn[data-direction]").forEach((button) => {
    button.addEventListener("click", () => {
      ensureAudio();
      attemptMove(button.dataset.direction);
    });
  });

  document.querySelectorAll(".touch-btn[data-action='chomp']").forEach((button) => {
    button.addEventListener("click", () => {
      ensureAudio();
      doChomp();
    });
  });

  document.addEventListener("keydown", (event) => {
    ensureAudio();

    const key = event.key.toLowerCase();

    if (key === "p") {
      togglePause();
      event.preventDefault();
      return;
    }

    if (key === " " || key === "enter") {
      if (!ui.overlay.classList.contains("hidden")) {
        handleOverlayAction();
      } else {
        doChomp();
      }
      event.preventDefault();
      return;
    }

    const mapKey = {
      arrowup: "up",
      w: "up",
      arrowdown: "down",
      s: "down",
      arrowleft: "left",
      a: "left",
      arrowright: "right",
      d: "right"
    };

    const direction = mapKey[key];
    if (direction) {
      attemptMove(direction);
      event.preventDefault();
    }
  });
}

bindEvents();
resetRunState();
showOverlay(
  "Welcome, Liam! 🦖",
  "Collect all dinos in each maze. Press Space to CHOMP nearby dinos and evolve every level!",
  "Start Adventure",
  () => {
    hideOverlay();
    startPlaying();
  }
);
