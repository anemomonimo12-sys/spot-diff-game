// main.js — boots Double Take: DOM wiring, the frame loop, input, overlays.
// The hunt rules live in game.js, the pictures in scenes-*.js, markers in render.js.
import { SCENES } from './scenes.js';
import { SpotGame } from './game.js';
import { paintSceneOffscreen, drawPanel, spawnConfetti, stepConfetti, drawConfetti } from './render.js';
import { shotPresetFromUrl } from './shots.js';
import {
  setSoundEnabled, soundEnabled, playFound, playWrong, playHint,
  playTick, playWin, playLose, playClick,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  remain: $('remain-count'), found: $('found-count'), score: $('score-count'),
  streak: $('streak-count'), time: $('time-count'), timePill: $('pill-time'),
  remainPill: $('pill-remain'), timebar: $('timebar'),
  kicker: $('level-kicker'), name: $('level-name'), blurb: $('level-blurb'),
  dots: $('level-dots'), message: $('message'),
  hintBtn: $('btn-hint'), hintCount: $('hint-count'),
  pauseBtn: $('btn-pause'), restartBtn: $('btn-restart'), soundBtn: $('btn-sound'),
  left: $('panel-left'), right: $('panel-right'),
  frameLeft: $('frame-left'), frameRight: $('frame-right'),
  overlay: $('overlay'), overlayKicker: $('overlay-kicker'),
  overlayTitle: $('overlay-title'), overlayStars: $('overlay-stars'),
  overlayText: $('overlay-text'), overlayStats: $('overlay-stats'),
  overlayMain: $('btn-overlay-main'), overlayAgain: $('btn-overlay-again'),
};

const game = new SpotGame();
let pictures = { left: null, right: null };
let confetti = [];
let reticle = null; // {x, y, panel} keyboard cursor, shown once arrows are used
let lastFrame = performance.now();
let lastShownSecond = -1;
const shot = shotPresetFromUrl();
const FROZEN_NOW = 100000; // screenshot mode: one fixed instant, no clock

/* ------------------------------------------------------------- persistence */
function loadProgress() {
  try {
    const raw = localStorage.getItem('double-take-progress');
    if (!raw) return;
    const data = JSON.parse(raw);
    for (const i of data.cleared ?? []) game.cleared.add(i);
    for (const [i, s] of Object.entries(data.stars ?? {})) game.bestStars.set(Number(i), s);
    if (data.sound === false) setSoundEnabled(false);
  } catch { /* private mode etc: play without saving */ }
}

function saveProgress() {
  try {
    localStorage.setItem('double-take-progress', JSON.stringify({
      cleared: [...game.cleared],
      stars: Object.fromEntries(game.bestStars),
      sound: soundEnabled(),
    }));
  } catch { /* ignore */ }
}

/* ------------------------------------------------------------------- HUD */
function setMessage(text, mood = '') {
  els.message.textContent = text;
  els.message.className = mood;
}

function bump(pill) {
  pill.classList.remove('bump');
  void pill.offsetWidth; // restart the animation
  pill.classList.add('bump');
}

function updateHud() {
  els.remain.textContent = String(game.remaining());
  els.found.textContent = `${game.foundCount()} / ${game.scene.diffs.length}`;
  els.score.textContent = game.totalScore.toLocaleString('en-US');
  els.streak.textContent = game.streak > 1 ? `×${game.streak}` : '×1';
  els.hintCount.textContent = String(game.hintsLeft);
  els.hintBtn.disabled = game.hintsLeft <= 0 || game.status !== 'playing';
  els.pauseBtn.textContent = game.status === 'paused' ? 'Resume' : 'Pause';
  updateClock();
}

function updateClock() {
  els.time.textContent = game.formatTime();
  const frac = Math.max(0, game.timeLeft / game.scene.time);
  els.timebar.style.width = `${frac * 100}%`;
  els.timePill.classList.toggle('danger', game.status === 'playing' && game.timeLeft <= 15);
}

function buildDots() {
  els.dots.innerHTML = '';
  SCENES.forEach((scene, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'level-dot';
    btn.textContent = String(i + 1);
    btn.title = `${scene.title} — ${scene.diffs.length} differences`;
    btn.setAttribute('aria-label', `Scene ${i + 1}: ${scene.title}`);
    if (i === game.sceneIndex) btn.classList.add('current');
    if (game.cleared.has(i)) btn.classList.add('cleared');
    btn.addEventListener('click', () => { playClick(); loadScene(i); });
    els.dots.appendChild(btn);
  });
}

/* ----------------------------------------------------------------- scenes */
function loadScene(index, keepMessage = null) {
  game.startScene(index);
  const scene = game.scene;
  pictures = {
    left: paintSceneOffscreen(scene, []),
    right: paintSceneOffscreen(scene, scene.diffs.map((d) => d.id)),
  };
  confetti = [];
  reticle = null;
  els.overlay.hidden = true;
  els.kicker.textContent = `Scene ${index + 1} of ${SCENES.length} · ${scene.difficulty} · ${scene.diffs.length} differences`;
  els.name.textContent = scene.title;
  els.blurb.textContent = scene.blurb;
  setMessage(keepMessage ?? `Find all ${scene.diffs.length} differences before the clock runs out. A wrong click costs 5 seconds.`);
  buildDots();
  updateHud();
}

function statChip(value, label) {
  return `<div class="stat-chip"><b>${value}</b><span>${label}</span></div>`;
}

function showOverlay() {
  const scene = game.scene;
  const last = game.sceneIndex === SCENES.length - 1;
  if (game.status === 'won') {
    const stars = game.stars();
    els.overlayKicker.textContent = last ? 'Final scene complete' : 'Scene complete';
    els.overlayTitle.textContent = stars === 3 ? 'Flawless eyes!' : stars === 2 ? 'Sharp eyes!' : 'You found them all!';
    els.overlayStars.innerHTML = [1, 2, 3]
      .map((n) => (n <= stars ? '★' : '<span class="dim">★</span>')).join('');
    els.overlayText.textContent = last
      ? `Every twin in every scene, unmasked. Final score ${game.totalScore.toLocaleString('en-US')}.`
      : `${scene.title} is solved. The next pair of twins is waiting.`;
    els.overlayStats.innerHTML =
      statChip(`+${game.winBonus}`, 'time bonus') +
      statChip(game.formatTime(), 'time left') +
      statChip(String(game.mistakes), game.mistakes === 1 ? 'mistake' : 'mistakes') +
      statChip(game.totalScore.toLocaleString('en-US'), 'total score');
    els.overlayMain.textContent = last ? 'Play again from scene 1' : 'Next scene';
  } else {
    els.overlayKicker.textContent = 'Time up';
    els.overlayTitle.textContent = 'The twins keep a secret…';
    els.overlayStars.innerHTML = '<span class="dim">★★★</span>';
    const left = game.remaining();
    els.overlayText.textContent =
      `${left} difference${left === 1 ? '' : 's'} still hiding — now ringed in pink so you can learn ${left === 1 ? 'it' : 'them'}.`;
    els.overlayStats.innerHTML =
      statChip(`${game.foundCount()} / ${scene.diffs.length}`, 'found') +
      statChip(String(game.mistakes), game.mistakes === 1 ? 'mistake' : 'mistakes') +
      statChip(game.totalScore.toLocaleString('en-US'), 'total score');
    els.overlayMain.textContent = 'Try this scene again';
  }
  els.overlay.hidden = false;
  buildDots();
  saveProgress();
}

/* ------------------------------------------------------------------ input */
function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

function handleGuess(x, y, frameEl, now) {
  const result = game.click(x, y, now);
  if (!result) return;
  if (result.type === 'found') {
    playFound(result.streak);
    bump(els.remainPill);
    const left = game.remaining();
    setMessage(
      left === 0
        ? `Found it — ${result.diff.label}! +${result.points}`
        : `Found it — ${result.diff.label}! +${result.points} · ${left} still hiding…`,
      'good',
    );
    if (game.status === 'won') {
      playWin();
      confetti = spawnConfetti();
      setTimeout(showOverlay, shot ? 0 : 900);
    }
  } else if (result.type === 'already') {
    setMessage(`Already found — ${result.diff.label}. ${game.remaining()} still hiding…`);
  } else {
    playWrong();
    frameEl.classList.remove('shake');
    void frameEl.offsetWidth;
    frameEl.classList.add('shake');
    setMessage(
      game.status === 'lost'
        ? 'That wrong click spent the last seconds…'
        : `Not there! −5 seconds${result.docked ? `, −${result.docked} points` : ''}. ${game.remaining()} still hiding…`,
      'bad',
    );
    if (game.status === 'lost') { playLose(); setTimeout(showOverlay, 700); }
  }
  updateHud();
}

for (const [canvas, frame] of [[els.left, els.frameLeft], [els.right, els.frameRight]]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = panelPoint(canvas, event);
    reticle = null;
    handleGuess(p.x, p.y, frame, performance.now());
  });
}

function useHint() {
  const result = game.useHint(performance.now());
  if (!result) {
    if (game.status === 'playing' && game.hintsLeft <= 0) setMessage('No hints left in this scene — trust your eyes!', 'bad');
    return;
  }
  playHint();
  setMessage(`Hint: something near the ${describeSpot(result.diff)} is not quite right… (−${result.docked} points)`);
  updateHud();
}

function describeSpot(diff) {
  const vert = diff.y < 140 ? 'top' : diff.y > 290 ? 'bottom' : 'middle';
  const horiz = diff.x < 190 ? 'left' : diff.x > 380 ? 'right' : 'centre';
  return vert === 'middle' && horiz === 'centre' ? 'centre' : `${vert}-${horiz}`;
}

function togglePause() {
  if (game.status !== 'playing' && game.status !== 'paused') return;
  game.togglePause();
  playClick();
  setMessage(game.status === 'paused' ? 'Paused. The twins wait patiently.' : 'Back to the hunt!');
  updateHud();
}

els.hintBtn.addEventListener('click', useHint);
els.pauseBtn.addEventListener('click', togglePause);
els.restartBtn.addEventListener('click', () => { playClick(); loadScene(game.sceneIndex); });
els.soundBtn.addEventListener('click', () => {
  setSoundEnabled(!soundEnabled());
  els.soundBtn.textContent = soundEnabled() ? 'Sound on' : 'Sound off';
  els.soundBtn.setAttribute('aria-pressed', String(soundEnabled()));
  if (soundEnabled()) playClick();
  saveProgress();
});
els.overlayMain.addEventListener('click', () => {
  playClick();
  if (game.status === 'won' && game.sceneIndex < SCENES.length - 1) loadScene(game.sceneIndex + 1);
  else if (game.status === 'won') { game.totalScore = 0; loadScene(0); }
  else loadScene(game.sceneIndex);
});
els.overlayAgain.addEventListener('click', () => { playClick(); loadScene(game.sceneIndex); });

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key >= '1' && key <= String(SCENES.length)) { loadScene(Number(key) - 1); return; }
  if (key === 'h') { useHint(); return; }
  if (key === 'p') { togglePause(); return; }
  if (key === 'r') { loadScene(game.sceneIndex); return; }
  if (key === 'm') { els.soundBtn.click(); return; }
  if (key.startsWith('arrow')) {
    event.preventDefault();
    if (!reticle) reticle = { x: 280, y: 210, panel: 'right' };
    const step = event.shiftKey ? 42 : 16;
    if (key === 'arrowleft') reticle.x = Math.max(8, reticle.x - step);
    if (key === 'arrowright') reticle.x = Math.min(552, reticle.x + step);
    if (key === 'arrowup') reticle.y = Math.max(8, reticle.y - step);
    if (key === 'arrowdown') reticle.y = Math.min(412, reticle.y + step);
    setMessage('Keyboard cursor: arrows move, Enter marks the spot, Tab switches panel.');
    return;
  }
  if (key === 'tab' && reticle) {
    event.preventDefault();
    reticle.panel = reticle.panel === 'right' ? 'left' : 'right';
    return;
  }
  if ((key === 'enter' || key === ' ') && reticle && game.status === 'playing') {
    event.preventDefault();
    handleGuess(reticle.x, reticle.y, reticle.panel === 'left' ? els.frameLeft : els.frameRight, performance.now());
  }
});

/* ------------------------------------------------------------ frame loop */
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const renderNow = shot ? FROZEN_NOW : now;
  if (!shot) {
    const event = game.tick(dt);
    if (event === 'tick') playTick();
    if (event === 'lost') {
      playLose();
      setMessage('Time up! The hidden differences are ringed in pink.', 'bad');
      showOverlay();
      updateHud();
    }
    const whole = Math.ceil(game.timeLeft);
    if (whole !== lastShownSecond) {
      lastShownSecond = whole;
      updateClock();
      if (game.status === 'playing' && whole === 30) setMessage('Thirty seconds! Trust your first glance.', 'bad');
    }
    if (confetti.length) confetti = stepConfetti(confetti, dt);
  }
  drawPanel(els.left, pictures.left, game, renderNow, reticle?.panel === 'left' ? reticle : null);
  drawPanel(els.right, pictures.right, game, renderNow, reticle?.panel === 'right' ? reticle : null);
  if (confetti.length) {
    drawConfetti(els.left, confetti);
    drawConfetti(els.right, confetti);
  }
  requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------- boot */
loadProgress();
els.soundBtn.textContent = soundEnabled() ? 'Sound on' : 'Sound off';
els.soundBtn.setAttribute('aria-pressed', String(soundEnabled()));
const startScene = Number(new URLSearchParams(location.search).get('scene'));
loadScene(Number.isInteger(startScene) && startScene >= 1 && startScene <= SCENES.length ? startScene - 1 : 0);

if (shot) {
  // Screenshot preset: a genuine mid-hunt state, frozen for the camera.
  const p = shot.preset;
  loadScene(p.scene, p.message);
  for (const id of p.found) {
    game.found.add(id);
    game.foundAt.set(id, FROZEN_NOW - 2000);
  }
  game.totalScore = p.score;
  game.sceneScore = p.score;
  game.streak = p.streak;
  game.timeLeft = p.timeLeft;
  if (p.hintsLeft !== undefined) game.hintsLeft = p.hintsLeft;
  if (p.hintOn) {
    game.hintTarget = {
      diff: game.scene.diffs.find((d) => d.id === p.hintOn),
      until: FROZEN_NOW + 4000,
    };
  }
  if (p.won) {
    game.winScene();
    showOverlay();
  }
  updateHud();
}

requestAnimationFrame(frame);
