const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

// fonts
const FONT_DISPLAY = "'Orbitron', monospace";
const FONT_MONO = "'Share Tech Mono', monospace";
const FONT_BODY = "'Rajdhani', sans-serif";

// colors
const C = {
  cyan:   '#00f5ff',
  accent: '#ff3cac',
  gold:   '#ffd700',
  green:  '#39ff14',
  white:  '#e2e8f0',
  muted:  '#4b5563',
  bg:     '#060d18',
};

// ─── GAME STATE ───
let state = 'start'; // start | playing | paused | dead
let score = 0, hiScore = 0, lives = 3, level = 1, wave = 1;
let frameCount = 0, lastFpsTime = performance.now(), fps = 60;
let combo = 0, lastCollectTime = 0;
let boostCooldown = 0;
let particles = [], nodes = [], enemies = [], bullets = [];

// ─── PLAYER ───
const player = {
  x: W / 2, y: H - 60,
  w: 28, h: 18,
  vx: 0, vy: 0,
  speed: 5,
  boosting: false,
  boostTimer: 0,
  trail: [],
  invincible: 0,
};

// ─── INPUT ───
const keys = {};
document.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'KeyP' && state === 'playing') pauseGame();
  else if (e.code === 'KeyP' && state === 'paused') resumeGame();
  if (e.code === 'Space') e.preventDefault();
});
document.addEventListener('keyup', e => { keys[e.code] = false; });

// ─── BUTTONS ───
document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', startGame);

function showOverlay(id) {
  ['startScreen','gameOverScreen','pauseScreen'].forEach(s => {
    document.getElementById(s).classList.add('hidden');
  });
  if (id) document.getElementById(id).classList.remove('hidden');
}

function startGame() {
  score = 0; lives = 3; level = 1; wave = 1; combo = 0;
  particles = []; nodes = []; enemies = []; bullets = [];
  player.x = W / 2; player.y = H - 60;
  player.vx = 0; player.vy = 0; player.trail = [];
  player.invincible = 0; player.boosting = false; boostCooldown = 0;
  spawnWave();
  showOverlay(null);
  state = 'playing';
  updateHUD();
}

function pauseGame() {
  state = 'paused';
  showOverlay('pauseScreen');
}

function resumeGame() {
  state = 'playing';
  showOverlay(null);
}

function gameOver() {
  state = 'dead';
  if (score > hiScore) {
    hiScore = score;
    document.getElementById('new-hi-text').style.display = 'block';
  } else {
    document.getElementById('new-hi-text').style.display = 'none';
  }
  document.getElementById('final-score').textContent = String(score).padStart(4,'0');
  showOverlay('gameOverScreen');
  updateHUD();
}

// ─── SPAWN ───
function spawnWave() {
  const count = 3 + wave * 2;
  for (let i = 0; i < count; i++) spawnEnemy();
  for (let i = 0; i < 5; i++) spawnNode();
  document.getElementById('wave-text').textContent = `WAVE ${String(wave).padStart(2,'0')}`;
  document.getElementById('status-text').textContent = `STATUS: WAVE ${wave} ACTIVE`;
}

function spawnEnemy() {
  const side = Math.random() < 0.5 ? 'top' : Math.random() < 0.5 ? 'left' : 'right';
  let x, y;
  if (side === 'top')   { x = Math.random() * W; y = -20; }
  else if (side === 'left')  { x = -20; y = Math.random() * (H * 0.7); }
  else                      { x = W + 20; y = Math.random() * (H * 0.7); }
  const speed = 1.2 + wave * 0.25 + Math.random() * 0.8;
  enemies.push({ x, y, w: 18, h: 18, speed, angle: 0, hp: 1 });
}

function spawnNode() {
  nodes.push({
    x: 30 + Math.random() * (W - 60),
    y: 30 + Math.random() * (H * 0.65),
    r: 6,
    pulse: Math.random() * Math.PI * 2,
    type: Math.random() < 0.15 ? 'special' : 'normal',
  });
}

// ─── UPDATE ───
function update(dt) {
  if (state !== 'playing') return;
  frameCount++;

  // FPS
  const now = performance.now();
  if (now - lastFpsTime > 500) {
    fps = Math.round(frameCount / ((now - lastFpsTime) / 1000));
    frameCount = 0; lastFpsTime = now;
    document.getElementById('fps-counter').textContent = `${fps} FPS`;
  }

  // Player movement
  const spd = player.boosting ? player.speed * 1.7 : player.speed;
  if (keys['ArrowLeft']  || keys['KeyA']) player.vx -= 0.8;
  if (keys['ArrowRight'] || keys['KeyD']) player.vx += 0.8;
  if (keys['ArrowUp']    || keys['KeyW']) player.vy -= 0.6;
  if (keys['ArrowDown']  || keys['KeyS']) player.vy += 0.6;

  player.vx *= 0.82;
  player.vy *= 0.82;
  player.vx = Math.max(-spd, Math.min(spd, player.vx));
  player.vy = Math.max(-spd, Math.min(spd, player.vy));
  player.x += player.vx;
  player.y += player.vy;
  player.x = Math.max(player.w/2, Math.min(W - player.w/2, player.x));
  player.y = Math.max(player.h/2, Math.min(H - player.h/2, player.y));

  // Boost
  if (keys['Space'] && boostCooldown <= 0) {
    player.boosting = true;
    player.boostTimer = 30;
    boostCooldown = 120;
    spawnParticles(player.x, player.y, C.cyan, 8);
  }
  if (player.boostTimer > 0) player.boostTimer--;
  else player.boosting = false;
  if (boostCooldown > 0) boostCooldown--;

  // Trail
  player.trail.unshift({ x: player.x, y: player.y });
  if (player.trail.length > 14) player.trail.pop();

  // Invincibility
  if (player.invincible > 0) player.invincible--;

  // Nodes
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    n.pulse += 0.08;
    const dx = player.x - n.x, dy = player.y - n.y;
    if (Math.hypot(dx, dy) < player.w / 2 + n.r + 4) {
      // collect
      const now2 = Date.now();
      if (now2 - lastCollectTime < 1500) combo++;
      else combo = 1;
      lastCollectTime = now2;
      const pts = n.type === 'special' ? 50 * combo : 10 * combo;
      score += pts;
      spawnParticles(n.x, n.y, n.type === 'special' ? C.gold : C.cyan, 12);
      showCombo(n.x, n.y, combo > 1 ? `x${combo} +${pts}` : `+${pts}`);
      nodes.splice(i, 1);
      if (nodes.length === 0 && enemies.length === 0) nextWave();
      updateHUD();
    }
  }

  // Enemies
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    const dx = player.x - e.x, dy = player.y - e.y;
    const dist = Math.hypot(dx, dy);
    e.x += (dx / dist) * e.speed;
    e.y += (dy / dist) * e.speed;
    e.angle += 0.04;

    // shoot bullets occasionally
    if (frameCount % Math.max(60, 150 - wave * 10) === i % 40) {
      const ang = Math.atan2(player.y - e.y, player.x - e.x);
      bullets.push({ x: e.x, y: e.y, vx: Math.cos(ang) * 2.5, vy: Math.sin(ang) * 2.5 });
    }

    if (dist < player.w / 2 + e.w / 2 && player.invincible <= 0) {
      hitPlayer(e.x, e.y);
      enemies.splice(i, 1);
    }
  }

  // Bullets
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.vx; b.y += b.vy;
    if (b.x < 0 || b.x > W || b.y < 0 || b.y > H) { bullets.splice(i, 1); continue; }
    const dx = player.x - b.x, dy = player.y - b.y;
    if (Math.hypot(dx, dy) < player.w / 2 + 5 && player.invincible <= 0) {
      hitPlayer(b.x, b.y);
      bullets.splice(i, 1);
    }
  }

  // Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    p.life -= p.decay;
    p.vx *= 0.95; p.vy *= 0.95;
    if (p.life <= 0) particles.splice(i, 1);
  }
}

function hitPlayer(ex, ey) {
  lives--;
  combo = 0;
  player.invincible = 90;
  spawnParticles(player.x, player.y, C.accent, 20);
  updateHUD();
  if (lives <= 0) gameOver();
}

function nextWave() {
  wave++;
  level = Math.ceil(wave / 3);
  setTimeout(() => {
    spawnWave();
    updateHUD();
  }, 800);
}

function spawnParticles(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 1 + Math.random() * 4;
    particles.push({
      x, y, color,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 1, decay: 0.03 + Math.random() * 0.04,
      size: 1.5 + Math.random() * 3,
    });
  }
}

function showCombo(x, y, text) {
  const wrap = document.getElementById('canvas-wrap');
  const el = document.createElement('div');
  el.className = 'combo-popup';
  el.textContent = text;
  el.style.left = (x - 20) + 'px';
  el.style.top = (y - 10) + 'px';
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}

// ─── DRAW ───
function drawPlayer() {
  const p = player;
  const flash = p.invincible > 0 && Math.floor(p.invincible / 6) % 2 === 0;
  if (flash) return;

  // Trail
  for (let i = p.trail.length - 1; i >= 0; i--) {
    const t = p.trail[i];
    const alpha = (1 - i / p.trail.length) * 0.3;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.boosting ? C.gold : C.cyan;
    ctx.beginPath();
    ctx.arc(t.x, t.y, 3 - i * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ship body
  ctx.save();
  ctx.translate(p.x, p.y);

  // Engine glow
  if (p.boosting) {
    ctx.shadowColor = C.gold;
    ctx.shadowBlur = 20;
  } else {
    ctx.shadowColor = C.cyan;
    ctx.shadowBlur = 12;
  }

  const col = p.boosting ? C.gold : C.cyan;
  ctx.strokeStyle = col;
  ctx.fillStyle = 'rgba(0,245,255,0.08)';
  ctx.lineWidth = 1.5;

  // Diamond ship
  ctx.beginPath();
  ctx.moveTo(0, -p.h);
  ctx.lineTo(p.w / 2, p.h / 2);
  ctx.lineTo(0, 0);
  ctx.lineTo(-p.w / 2, p.h / 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Core dot
  ctx.beginPath();
  ctx.arc(0, -2, 3, 0, Math.PI * 2);
  ctx.fillStyle = col;
  ctx.fill();

  ctx.restore();
}

function drawEnemy(e) {
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(e.angle);
  ctx.shadowColor = C.accent;
  ctx.shadowBlur = 10;
  ctx.strokeStyle = C.accent;
  ctx.fillStyle = 'rgba(255,60,172,0.1)';
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
    const r = 9;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawNode(n) {
  const pulse = Math.sin(n.pulse) * 2;
  const col = n.type === 'special' ? C.gold : C.cyan;
  ctx.save();
  ctx.translate(n.x, n.y);
  ctx.shadowColor = col;
  ctx.shadowBlur = 12 + pulse;

  // Outer ring
  ctx.beginPath();
  ctx.arc(0, 0, n.r + 3 + pulse, 0, Math.PI * 2);
  ctx.strokeStyle = col + '55';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner dot
  ctx.beginPath();
  ctx.arc(0, 0, n.r, 0, Math.PI * 2);
  ctx.fillStyle = col;
  ctx.fill();

  // Cross mark
  ctx.strokeStyle = n.type === 'special' ? '#000' : C.bg;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-3, 0); ctx.lineTo(3, 0);
  ctx.moveTo(0, -3); ctx.lineTo(0, 3);
  ctx.stroke();

  ctx.restore();
}

function drawBullet(b) {
  ctx.save();
  ctx.shadowColor = C.accent;
  ctx.shadowBlur = 8;
  ctx.fillStyle = C.accent;
  ctx.beginPath();
  ctx.arc(b.x, b.y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawParticle(p) {
  ctx.save();
  ctx.globalAlpha = p.life;
  ctx.shadowColor = p.color;
  ctx.shadowBlur = 6;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHUD() {
  // Boost bar
  const bw = 120, bh = 4;
  const bx = W - bw - 10, by = H - 12;
  const fill = Math.max(0, (120 - boostCooldown) / 120);
  ctx.fillStyle = '#1a2030';
  ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = boostCooldown <= 0 ? C.cyan : '#2a3a50';
  ctx.fillRect(bx, by, bw * fill, bh);

  ctx.font = `8px ${FONT_MONO}`;
  ctx.fillStyle = C.muted;
  ctx.textAlign = 'right';
  ctx.fillText('BOOST', bx - 6, by + 4);

  // Combo ring
  if (combo > 1) {
    ctx.font = `bold 10px ${FONT_DISPLAY}`;
    ctx.fillStyle = C.gold;
    ctx.textAlign = 'left';
    ctx.shadowColor = C.gold;
    ctx.shadowBlur = 10;
    ctx.fillText(`COMBO x${combo}`, 10, H - 8);
    ctx.shadowBlur = 0;
  }
}

function drawScanline() {
  const y = (frameCount * 1.5) % (H + 4) - 2;
  ctx.fillStyle = 'rgba(0,245,255,0.04)';
  ctx.fillRect(0, y, W, 2);
}

function draw() {
  ctx.clearRect(0, 0, W, H);

  // bg
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(0,245,255,0.04)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x < W; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Vignette
  const vig = ctx.createRadialGradient(W/2, H/2, H*0.2, W/2, H/2, H*0.8);
  vig.addColorStop(0, 'transparent');
  vig.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Game objects
  particles.forEach(drawParticle);
  nodes.forEach(drawNode);
  enemies.forEach(drawEnemy);
  bullets.forEach(drawBullet);

  if (state === 'playing' || state === 'paused') drawPlayer();

  drawHUD();
  drawScanline();
}

function updateHUD() {
  document.getElementById('score-display').textContent = String(score).padStart(4,'0');
  document.getElementById('hi-display').textContent = String(hiScore).padStart(4,'0');
  const lArr = ['♦ ♦ ♦','♦ ♦ ◇','♦ ◇ ◇','◇ ◇ ◇'];
  document.getElementById('lives-display').textContent = lArr[Math.max(0, 3 - lives)] || '◇ ◇ ◇';
  document.getElementById('level-display').textContent = String(level).padStart(2,'0');
}

// ─── LOOP ───
let lastTime = 0;
function loop(ts) {
  const dt = (ts - lastTime) / 16.67;
  lastTime = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);