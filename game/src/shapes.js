// shapes.js — tiny canvas drawing primitives shared by every painted scene.
// All scenes are drawn in a 560x420 logical space, in code: no image assets.

export const W = 560;
export const H = 420;

// Deterministic scatter: both panels must grow identical stars, speckles, etc.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

// Rounded rectangle path (caller fills/strokes).
export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function rrect(ctx, x, y, w, h, r, fill) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function ring(ctx, x, y, r, stroke, width = 3) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s, x + s * 1.3, y, x, y + s * 0.9);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function cloud(ctx, x, y, s, fill = 'rgba(255,255,255,0.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, fill);
  ellipse(ctx, x - 24 * s, y + 5 * s, 22 * s, 11 * s, fill);
  ellipse(ctx, x + 25 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(ctx, x + 2 * s, y - 10 * s, 22 * s, 14 * s, fill);
}

export function pineTree(ctx, x, y, s, green = '#1e6f4e', snow = false) {
  rect(ctx, x - 3 * s, y - 16 * s, 6 * s, 16 * s, '#6b4226');
  tri(ctx, x - 22 * s, y - 12 * s, x + 22 * s, y - 12 * s, x, y - 52 * s, green);
  tri(ctx, x - 17 * s, y - 34 * s, x + 17 * s, y - 34 * s, x, y - 70 * s, green);
  tri(ctx, x - 12 * s, y - 54 * s, x + 12 * s, y - 54 * s, x, y - 86 * s, green);
  if (snow) {
    tri(ctx, x - 6.5 * s, y - 68 * s, x + 6.5 * s, y - 68 * s, x, y - 86 * s, 'rgba(255,255,255,0.92)');
    ellipse(ctx, x - 6 * s, y - 52 * s, 9 * s, 3.4 * s, 'rgba(255,255,255,0.75)');
    ellipse(ctx, x + 7 * s, y - 33 * s, 10 * s, 3.6 * s, 'rgba(255,255,255,0.7)');
    ellipse(ctx, x - 9 * s, y - 15 * s, 11 * s, 3.8 * s, 'rgba(255,255,255,0.65)');
  }
}

export function roundTree(ctx, x, y, s, leaf = '#2e9e5b', fruit = null) {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 34 * s, '#7a4a21');
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 42 * s, 20 * s, leaf);
  circle(ctx, x + 24 * s, y - 42 * s, 20 * s, leaf);
  circle(ctx, x - 8 * s, y - 68 * s, 12 * s, 'rgba(255,255,255,0.18)');
  if (fruit) {
    const spots = [[-16, -52], [10, -70], [20, -44], [-2, -40], [-26, -36]];
    for (const [dx, dy] of spots) circle(ctx, x + dx * s, y + dy * s, 4 * s, fruit);
  }
}

export function flower(ctx, x, y, s, petal, center = '#ffd166') {
  line(ctx, x, y, x, y - 12 * s, '#2e7d4f', 2.2 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 5.5 * s, y - 15 * s + Math.sin(a) * 5.5 * s, 4.6 * s, petal);
  }
  circle(ctx, x, y - 15 * s, 3.6 * s, center);
}

export function gull(ctx, x, y, s, stroke = '#33566e') {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function cat(ctx, x, y, s, fur = '#3b3355', eye = '#ffd166') {
  // Sitting cat silhouette: body, head, ears, curled tail.
  ellipse(ctx, x, y - 12 * s, 15 * s, 14 * s, fur);
  circle(ctx, x, y - 32 * s, 11 * s, fur);
  tri(ctx, x - 10 * s, y - 38 * s, x - 3 * s, y - 40 * s, x - 8 * s, y - 50 * s, fur);
  tri(ctx, x + 10 * s, y - 38 * s, x + 3 * s, y - 40 * s, x + 8 * s, y - 50 * s, fur);
  ctx.beginPath();
  ctx.arc(x + 17 * s, y - 6 * s, 9 * s, Math.PI * 0.9, Math.PI * 1.9);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, x - 4 * s, y - 33 * s, 1.7 * s, eye);
  circle(ctx, x + 4 * s, y - 33 * s, 1.7 * s, eye);
}

export function lantern(ctx, x, y, s, body, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
    g.addColorStop(0, 'rgba(255,209,102,0.5)');
    g.addColorStop(1, 'rgba(255,209,102,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 34 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, 13 * s, 16 * s, body);
  ellipse(ctx, x, y, 7 * s, 15 * s, 'rgba(255,255,255,0.22)');
  rect(ctx, x - 6 * s, y - 19 * s, 12 * s, 4 * s, '#8a5a2b');
  rect(ctx, x - 6 * s, y + 15 * s, 12 * s, 4 * s, '#8a5a2b');
  line(ctx, x, y + 19 * s, x, y + 28 * s, '#ffd166', 2 * s);
  circle(ctx, x, y + 30 * s, 2.6 * s, '#ffd166');
}

export function windowPane(ctx, x, y, w, h, lit, frame = '#5d4630') {
  rrect(ctx, x - 2, y - 2, w + 4, h + 4, 3, frame);
  rect(ctx, x, y, w, h, lit ? '#ffe29a' : '#33566e');
  if (lit) rect(ctx, x, y, w, h * 0.4, 'rgba(255,255,255,0.35)');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 2.5);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 2.5);
}

export function text(ctx, str, x, y, size, fill, align = 'center', weight = 800) {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
