// render.js — draws one panel per frame: the pre-painted picture plus the
// living layer (found markers, hint pulse, wrong crosses, keyboard reticle).
import { W, H, circle, ring, line } from './shapes.js';

// Paint a scene variant once into an offscreen canvas (original or twin).
export function paintSceneOffscreen(scene, changedIds) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  scene.paint(ctx, new Set(changedIds));
  return canvas;
}

function drawFoundMarker(ctx, diff, ageMs, now) {
  // Pop-in: ring springs from 1.9x down to size with a little overshoot.
  const t = Math.min(1, ageMs / 380);
  const ease = 1 - Math.pow(1 - t, 3);
  const scale = 1.9 - 0.9 * ease + Math.sin(t * Math.PI) * 0.08;
  const r = Math.max(20, diff.r * 0.82) * scale;
  const pulse = 1 + Math.sin(now / 420 + diff.x) * 0.03;
  // soft halo, white keyline, then the green ring — readable on any scene
  ring(ctx, diff.x, diff.y, r * pulse + 5, 'rgba(6,214,160,0.28)', 9);
  ring(ctx, diff.x, diff.y, r * pulse, 'rgba(255,255,255,0.95)', 7);
  ring(ctx, diff.x, diff.y, r * pulse, '#06d6a0', 4);
  // check badge at the ring's shoulder
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  circle(ctx, bx, by, 11, '#06d6a0');
  ring(ctx, bx, by, 11, '#ffffff', 2.6);
  ctx.beginPath();
  ctx.moveTo(bx - 5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  // sparkle burst while the marker is fresh
  if (ageMs < 650) {
    const fade = 1 - ageMs / 650;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const d0 = r + 6 + (1 - fade) * 16;
      circle(ctx, diff.x + Math.cos(a) * d0, diff.y + Math.sin(a) * d0, 3.2 * fade + 0.6, `rgba(255,209,102,${fade})`);
    }
  }
}

function drawHintPulse(ctx, diff, now) {
  const phase = (now % 1100) / 1100;
  const base = Math.max(26, diff.r + 14);
  // expanding sonar rings + a steady dashed ring so it reads in a still frame
  for (let i = 0; i < 2; i++) {
    const p = (phase + i * 0.5) % 1;
    ring(ctx, diff.x, diff.y, base + p * 34, `rgba(255,209,102,${0.75 * (1 - p)})`, 4);
  }
  ctx.save();
  ctx.setLineDash([9, 7]);
  ctx.lineDashOffset = -now / 28;
  ring(ctx, diff.x, diff.y, base, '#ffd166', 4.5);
  ring(ctx, diff.x, diff.y, base, 'rgba(64,38,10,0.55)', 1.6);
  ctx.restore();
  // corner brackets, like a camera focus lock
  const b = base + 12;
  const len = 15;
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    ctx.beginPath();
    ctx.moveTo(diff.x + sx * b, diff.y + sy * b - sy * len);
    ctx.lineTo(diff.x + sx * b, diff.y + sy * b);
    ctx.lineTo(diff.x + sx * b - sx * len, diff.y + sy * b);
    ctx.stroke();
  }
}

function drawWrongCross(ctx, mark, ageMs) {
  const fade = Math.max(0, 1 - ageMs / 900);
  if (fade <= 0) return;
  const s = 13 + (1 - fade) * 5;
  ctx.save();
  ctx.globalAlpha = fade;
  circle(ctx, mark.x, mark.y, s + 6, 'rgba(217,4,41,0.22)');
  line(ctx, mark.x - s, mark.y - s, mark.x + s, mark.y + s, '#ffffff', 8);
  line(ctx, mark.x + s, mark.y - s, mark.x - s, mark.y + s, '#ffffff', 8);
  line(ctx, mark.x - s, mark.y - s, mark.x + s, mark.y + s, '#d90429', 4.5);
  line(ctx, mark.x + s, mark.y - s, mark.x - s, mark.y + s, '#d90429', 4.5);
  ctx.restore();
}

function drawRevealMarker(ctx, diff, now) {
  // After a loss the still-hidden differences throb magenta so you learn them.
  const r = Math.max(20, diff.r * 0.82) * (1 + Math.sin(now / 260) * 0.09);
  ring(ctx, diff.x, diff.y, r + 4, 'rgba(247,37,133,0.3)', 9);
  ring(ctx, diff.x, diff.y, r, '#ffffff', 6.5);
  ring(ctx, diff.x, diff.y, r, '#f72585', 4);
}

export function drawReticle(ctx, x, y, now) {
  const r = 24 + Math.sin(now / 200) * 2.5;
  ctx.save();
  ctx.setLineDash([7, 6]);
  ring(ctx, x, y, r, 'rgba(255,255,255,0.95)', 5);
  ring(ctx, x, y, r, '#3d348b', 2.6);
  ctx.restore();
  circle(ctx, x, y, 3, '#ef476f');
  ring(ctx, x, y, 3, '#ffffff', 1.6);
}

// Draw one panel: picture + markers. `side` is 'left' | 'right' (same markers).
export function drawPanel(canvas, picture, game, now, reticle) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(picture, 0, 0);
  // gentle vignette so the picture sits in its frame
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(20,10,40,0.20)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);

  for (const diff of game.scene.diffs) {
    if (game.isFound(diff.id)) {
      drawFoundMarker(ctx, diff, now - (game.foundAt.get(diff.id) ?? now - 1000), now);
    } else if (game.status === 'lost') {
      drawRevealMarker(ctx, diff, now);
    }
  }
  if (game.hintTarget && now < game.hintTarget.until && game.status === 'playing') {
    drawHintPulse(ctx, game.hintTarget.diff, now);
  }
  for (const mark of game.wrongMarks) drawWrongCross(ctx, mark, now - mark.at);
  if (reticle) drawReticle(ctx, reticle.x, reticle.y, now);
  if (game.status === 'paused') {
    ctx.fillStyle = 'rgba(18,10,42,0.66)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#f6f1ff';
    ctx.font = '800 40px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Paused', W / 2, H / 2 - 14);
    ctx.font = '700 17px "Trebuchet MS", Verdana, sans-serif';
    ctx.fillStyle = '#c9bdf5';
    ctx.fillText('press P or Pause to keep hunting', W / 2, H / 2 + 24);
  }
}

// Confetti burst over the panels on a win (DOM-free: main owns the particles).
export function stepConfetti(particles, dt) {
  for (const p of particles) {
    p.vy += 520 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    p.life -= dt;
  }
  return particles.filter((p) => p.life > 0 && p.y < H + 30);
}

export function spawnConfetti(count = 130) {
  const cols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#ffb703'];
  const parts = [];
  for (let i = 0; i < count; i++) {
    parts.push({
      x: Math.random() * W,
      y: -20 - Math.random() * 150,
      vx: (Math.random() - 0.5) * 90,
      vy: 40 + Math.random() * 130,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 9,
      col: cols[i % cols.length],
      life: 2.6 + Math.random() * 1.4,
    });
  }
  return parts;
}

export function drawConfetti(canvas, particles) {
  const ctx = canvas.getContext('2d');
  for (const p of particles) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.min(1, p.life);
    ctx.fillStyle = p.col;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
}
