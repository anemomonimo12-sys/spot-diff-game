// scenes-indoor.js — three painted indoor/underwater scenes: bakery, reef, observatory.
// paint(ctx, changed): `changed` holds the difference ids that differ in the twin.
import {
  W, H, seeded, skyGradient, circle, ellipse, rect, rrect, tri, poly, line,
  ring, star, heart, cloud, pineTree, roundTree, flower, gull, cat, lantern,
  windowPane, text,
} from './shapes.js';

/* ------------------------------------------------------------------ bakery */
function paintBakery(ctx, changed) {
  // warm wall + wainscot + floor
  skyGradient(ctx, [[0, '#ffe8c9'], [0.62, '#ffd9ae'], [1, '#f7c489']]);
  rect(ctx, 0, 300, W, 14, '#b57e3a');
  rect(ctx, 0, 314, W, H - 314, '#9c6644');
  for (let i = 0; i < 8; i++) line(ctx, i * 76, 314, i * 76 - 30, H, '#7f5539', 3);
  ellipse(ctx, 280, 392, 190, 22, 'rgba(193,39,45,0.35)');
  ellipse(ctx, 280, 392, 150, 16, 'rgba(255,243,214,0.5)');
  // wallpaper dots
  const dots = seeded(5);
  for (let i = 0; i < 70; i++) circle(ctx, dots() * W, dots() * 292, 2.4, 'rgba(180,84,30,0.16)');

  // arched window with morning view (left)
  rrect(ctx, 34, 44, 128, 168, 60, '#8a5a2b');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(44, 202);
  ctx.lineTo(44, 104);
  ctx.arc(98, 104, 54, Math.PI, 0);
  ctx.lineTo(152, 202);
  ctx.closePath();
  ctx.clip();
  skyGradient(ctx, [[0, '#aee3f5'], [0.5, '#d8f3dc'], [1, '#b7e4c7']]);
  circle(ctx, 128, 76, 17, '#ffd93d');
  cloud(ctx, 74, 82, 0.55);
  poly(ctx, [[34, 202], [80, 150], [120, 182], [162, 202]], '#74c69d');
  roundTree(ctx, 66, 196, 0.62, '#2e9e5b', '#ef476f');
  ctx.restore();
  line(ctx, 98, 52, 98, 202, '#8a5a2b', 5);
  line(ctx, 44, 140, 152, 140, '#8a5a2b', 5);
  // curtains
  poly(ctx, [[36, 52], [66, 60], [56, 150], [38, 168]], '#ef476f');
  poly(ctx, [[160, 52], [130, 60], [140, 150], [158, 168]], '#ef476f');
  // plant on the sill (flower colour is a diff)
  rect(ctx, 26, 206, 144, 10, '#8a5a2b');
  poly(ctx, [[82, 206], [114, 206], [108, 184], [88, 184]], '#c75146');
  const bloom = changed.has('plant') ? '#4361ee' : '#f72585'; // DIFF: plant
  flower(ctx, 90, 188, 1.05, bloom);
  flower(ctx, 106, 190, 0.9, bloom);
  flower(ctx, 98, 182, 1.15, bloom);

  // wall clock (hands are a diff)
  const kx = 452, ky = 86;
  circle(ctx, kx, ky, 42, '#8a5a2b');
  circle(ctx, kx, ky, 36, '#fff8ec');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, kx + Math.sin(a) * 29, ky - Math.cos(a) * 29, i % 3 === 0 ? 3.2 : 1.8, '#5d4630');
  }
  const hourA = changed.has('clock') ? (10.15 / 12) * Math.PI * 2 : (7.15 / 12) * Math.PI * 2; // DIFF: clock
  const minA = changed.has('clock') ? (50 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  line(ctx, kx, ky, kx + Math.sin(hourA) * 19, ky - Math.cos(hourA) * 19, '#33240f', 5);
  line(ctx, kx, ky, kx + Math.sin(minA) * 28, ky - Math.cos(minA) * 28, '#33240f', 3.5);
  circle(ctx, kx, ky, 4, '#c75146');

  // menu board (star count is a diff)
  rrect(ctx, 238, 40, 128, 104, 8, '#3d405b');
  rrect(ctx, 246, 48, 112, 88, 6, '#2f3249');
  text(ctx, 'TODAY', 302, 64, 16, '#ffd166');
  for (let i = 0; i < 3; i++) {
    rrect(ctx, 258, 80 + i * 17, 62 - i * 9, 6, 3, 'rgba(255,248,236,0.75)');
    circle(ctx, 340, 83 + i * 17, 4, '#ffd166');
  }
  const stars = changed.has('menu') ? 2 : 3; // DIFF: menu
  for (let i = 0; i < stars; i++) star(ctx, 282 + i * 20 - (stars - 1) * 10, 128, 8, '#ffd93d');

  // shelf with jars (one jar's sweets change colour)
  rect(ctx, 404, 196, 138, 10, '#8a5a2b');
  line(ctx, 418, 206, 418, 222, '#8a5a2b', 5);
  line(ctx, 528, 206, 528, 222, '#8a5a2b', 5);
  const shelfJar = (jx, col, hgt) => {
    rrect(ctx, jx, 196 - hgt, 30, hgt, 6, 'rgba(200,235,255,0.8)');
    for (let i = 0; i < 6; i++) circle(ctx, jx + 7 + (i % 3) * 8, 188 - Math.floor(i / 3) * 12, 4.6, col);
    rect(ctx, jx + 2, 190 - hgt, 26, 8, '#8a5a2b');
  };
  shelfJar(410, '#ef476f', 44);
  shelfJar(448, changed.has('jar') ? '#06d6a0' : '#f4842c', 54); // DIFF: jar
  shelfJar(486, '#c77dff', 40);
  // teapot
  ellipse(ctx, 532, 182, 17, 13, '#118ab2');
  tri(ctx, 546, 178, 546, 188, 560, 182, '#118ab2');
  ctx.beginPath();
  ctx.arc(514, 180, 8, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = '#118ab2';
  ctx.lineWidth = 4;
  ctx.stroke();
  circle(ctx, 532, 167, 4, '#ffd166');

  // bunting across the top
  ctx.beginPath();
  ctx.moveTo(170, 26);
  ctx.quadraticCurveTo(300, 66, 430, 22);
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  const flagCols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 170 + 2 * (1 - t) * t * 300 + t * t * 430;
    const y = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 66 + t * t * 22;
    const flagCol = changed.has('bunting') && i === 4 ? '#4361ee' : flagCols[i % flagCols.length]; // DIFF: bunting
    tri(ctx, x - 11, y, x + 11, y, x, y + 24, flagCol);
  }

  // display counter with glass case
  rrect(ctx, 92, 318, 376, 66, 8, '#7f5539');
  for (let i = 0; i < 5; i++) rrect(ctx, 108 + i * 72, 330, 56, 42, 6, 'rgba(0,0,0,0.16)');
  rect(ctx, 84, 306, 392, 14, '#a9713f');
  // glass dome case
  ctx.beginPath();
  ctx.moveTo(112, 306);
  ctx.lineTo(112, 252);
  ctx.quadraticCurveTo(112, 226, 150, 226);
  ctx.lineTo(410, 226);
  ctx.quadraticCurveTo(448, 226, 448, 252);
  ctx.lineTo(448, 306);
  ctx.closePath();
  ctx.fillStyle = 'rgba(190,230,250,0.30)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,170,200,0.8)';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, 140, 240, 118, 292, 'rgba(255,255,255,0.65)', 7);
  rect(ctx, 112, 272, 336, 6, '#c98f45');

  // cakes on the lower shelf
  const cake = (cx, base, icing, cherry = true) => {
    ellipse(ctx, cx, 304, 30, 6, '#e9e2d0');
    rrect(ctx, cx - 24, 278, 48, 24, 5, base);
    rrect(ctx, cx - 24, 278, 48, 10, 5, icing);
    for (let i = 0; i < 4; i++) circle(ctx, cx - 16 + i * 11, 289, 4.5, icing);
    if (cherry) {
      circle(ctx, cx, 272, 6, '#d90429');
      line(ctx, cx, 267, cx + 5, 259, '#2e7d4f', 2.2);
    }
  };
  cake(160, '#f7c8a0', '#ef476f', !changed.has('cherry')); // DIFF: cherry
  cake(248, '#8a5a2b', '#5d3a1a');
  cake(336, '#fff3d6', '#c77dff');
  // croissants
  for (const cx of [404, 428]) {
    ctx.beginPath();
    ctx.arc(cx, 294, 13, Math.PI * 0.95, Math.PI * 2.05);
    ctx.strokeStyle = '#d98e3a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  // cupcakes on the upper shelf
  const cupcake = (cx, frosting) => {
    poly(ctx, [[cx - 13, 248], [cx + 13, 248], [cx + 9, 270], [cx - 9, 270]], '#f4a261');
    line(ctx, cx - 6, 250, cx - 4, 268, '#d98e3a', 2.4);
    line(ctx, cx + 6, 250, cx + 4, 268, '#d98e3a', 2.4);
    circle(ctx, cx - 8, 246, 8, frosting);
    circle(ctx, cx + 8, 246, 8, frosting);
    circle(ctx, cx, 237, 9, frosting);
    circle(ctx, cx, 229, 3.6, '#d90429');
  };
  cupcake(158, '#ff8fab');
  cupcake(216, '#8ecae6');
  cupcake(274, '#b7e4c7');
  cupcake(332, '#ffd6a5');
  // bread loaves
  for (const cx of [388, 424]) {
    ellipse(ctx, cx, 260, 20, 12, '#d98e3a');
    for (let i = 0; i < 3; i++) line(ctx, cx - 10 + i * 10, 252, cx - 5 + i * 10, 258, '#a9713f', 2.6);
  }

  // baker behind the counter (right)
  const bx2 = 508;
  rrect(ctx, bx2 - 26, 262, 52, 58, 12, '#fff8ec');
  rect(ctx, bx2 - 26, 292, 52, 9, '#ef476f');
  circle(ctx, bx2, 238, 21, '#f2c29b');
  ellipse(ctx, bx2, 214, 22, 13, '#ffffff');
  circle(ctx, bx2 - 13, 206, 11, '#ffffff');
  circle(ctx, bx2 + 13, 206, 11, '#ffffff');
  circle(ctx, bx2, 200, 12, '#ffffff');
  circle(ctx, bx2 - 7, 237, 2.4, '#33240f');
  circle(ctx, bx2 + 7, 237, 2.4, '#33240f');
  ctx.beginPath();
  ctx.arc(bx2, 244, 7, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#b3541e';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, bx2 - 14, 245, 4.5, 'rgba(239,71,111,0.5)');
  circle(ctx, bx2 + 14, 245, 4.5, 'rgba(239,71,111,0.5)');
  // tray with a croissant in hand
  ellipse(ctx, bx2 - 40, 292, 26, 6, '#c0c8d0');
  ctx.beginPath();
  ctx.arc(bx2 - 40, 288, 11, Math.PI, Math.PI * 2);
  ctx.strokeStyle = '#d98e3a';
  ctx.lineWidth = 9;
  ctx.stroke();

  // cat asleep on a stool (left)
  rect(ctx, 36, 330, 54, 10, '#8a5a2b');
  rect(ctx, 42, 340, 8, 40, '#7f5539');
  rect(ctx, 76, 340, 8, 40, '#7f5539');
  ellipse(ctx, 63, 322, 26, 13, '#f4a261');
  circle(ctx, 86, 316, 11, '#f4a261');
  tri(ctx, 78, 308, 84, 307, 80, 298, '#f4a261');
  tri(ctx, 92, 308, 86, 307, 90, 298, '#f4a261');
  ctx.strokeStyle = '#d98e3a';
  ctx.lineWidth = 3;
  for (const dx of [-14, -4, 6]) {
    ctx.beginPath();
    ctx.arc(63 + dx, 320, 8, Math.PI * 1.1, Math.PI * 1.7);
    ctx.stroke();
  }
  text(ctx, 'z', 102, 300, 14, '#8a5a2b');
  // warm glow over the counter
  const lampGlow = ctx.createRadialGradient(280, 210, 10, 280, 210, 240);
  lampGlow.addColorStop(0, 'rgba(255,232,115,0.20)');
  lampGlow.addColorStop(1, 'rgba(255,232,115,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(40, 0, 480, 420);
}

export const bakeryScene = {
  id: 'bakery',
  title: 'The Cozy Bakery',
  difficulty: 'Gentle',
  blurb: 'Warm bread, a sleepy cat and six sweet little changes behind the glass.',
  time: 130,
  hints: 3,
  paint: paintBakery,
  diffs: [
    { id: 'plant', x: 98, y: 176, r: 34, label: 'the sill flowers changed colour' },
    { id: 'clock', x: 452, y: 86, r: 46, label: 'the clock shows a different time' },
    { id: 'menu', x: 302, y: 128, r: 34, label: 'the menu board lost a star' },
    { id: 'jar', x: 463, y: 168, r: 34, label: 'a jar of sweets changed colour' },
    { id: 'cherry', x: 160, y: 272, r: 30, label: 'the cherry left the cake' },
    { id: 'bunting', x: 300, y: 54, r: 32, label: 'the middle bunting flag changed colour' },
  ],
};

/* -------------------------------------------------------------------- reef */
function paintReef(ctx, changed) {
  const sea = ctx.createLinearGradient(0, 0, 0, H);
  sea.addColorStop(0, '#48cae4');
  sea.addColorStop(0.55, '#0096c7');
  sea.addColorStop(1, '#023e8a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, W, H);
  // sun rays through water
  ctx.fillStyle = 'rgba(255,255,220,0.13)';
  for (const [x, w] of [[60, 46], [170, 30], [300, 54], [440, 34]]) {
    poly(ctx, [[x, 0], [x + w, 0], [x + w + 90, H], [x + 40, H]], 'rgba(255,255,220,0.10)');
  }
  // distant rock silhouettes
  poly(ctx, [[0, 420], [0, 300], [90, 340], [150, 420]], 'rgba(2,62,138,0.55)');
  poly(ctx, [[560, 420], [560, 280], [470, 336], [420, 420]], 'rgba(2,62,138,0.55)');
  // sandy floor
  poly(ctx, [[0, 420], [0, 384], [140, 368], [300, 382], [440, 366], [560, 384], [560, 420]], '#f4e3b2');
  const sand = seeded(13);
  for (let i = 0; i < 60; i++) circle(ctx, sand() * W, 378 + sand() * 38, 1.8, 'rgba(180,140,70,0.5)');

  // seaweed (one frond shorter is a diff)
  const weed = (x, hgt, col = '#2a9d5c') => {
    ctx.beginPath();
    ctx.moveTo(x, 396);
    ctx.quadraticCurveTo(x - 12, 396 - hgt * 0.5, x + 4, 396 - hgt);
    ctx.quadraticCurveTo(x + 14, 396 - hgt * 0.5, x + 10, 396);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
  };
  weed(36, 118);
  weed(58, 84, '#37b06e');
  weed(516, 128);
  weed(492, changed.has('seaweed') ? 52 : 96, '#37b06e'); // DIFF: seaweed
  weed(150, 62, '#2a9d5c');

  // corals
  const branchCoral = (x, y, s, col) => {
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    const branch = (bx, by, len, ang, wid, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      ctx.lineWidth = wid;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      circle(ctx, ex, ey, wid * 0.62, col);
      if (depth === 0) return;
      branch(ex, ey, len * 0.72, ang - 0.5, wid * 0.72, depth - 1);
      branch(ex, ey, len * 0.72, ang + 0.45, wid * 0.72, depth - 1);
    };
    branch(x, y, 34 * s, -Math.PI / 2, 9 * s, 3);
  };
  branchCoral(96, 398, 1.05, '#ff7b9c');
  if (!changed.has('coral')) branchCoral(452, 400, 0.8, '#ffa62b'); // DIFF: coral
  branchCoral(196, 404, 0.62, '#c77dff');
  // brain coral + anemone
  ellipse(ctx, 262, 396, 34, 20, '#f72585');
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(262, 398, 10 + i * 8, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(ctx, 352, 398, 352 + Math.cos(a) * 26, 398 + Math.sin(a) * 26, '#06d6a0', 5);
    circle(ctx, 352 + Math.cos(a) * 28, 398 + Math.sin(a) * 28, 4, '#7bf1c8');
  }

  // treasure chest (gem colour is a diff)
  const tx = 404, ty = 384;
  rrect(ctx, tx - 34, ty - 16, 68, 34, 5, '#7f5539');
  ctx.beginPath();
  ctx.arc(tx, ty - 16, 34, Math.PI, 0);
  ctx.fillStyle = '#9c6644';
  ctx.fill();
  rect(ctx, tx - 34, ty - 20, 68, 7, '#5d3a1a');
  rect(ctx, tx - 5, ty - 48, 10, 66, '#ffd166');
  rrect(ctx, tx - 9, ty - 24, 18, 20, 4, '#f4a261');
  circle(ctx, tx, ty - 14, 4, '#5d3a1a');
  // spilling coins + gem
  for (const [cx, cy] of [[-46, 14], [-34, 19], [42, 16], [54, 20], [30, 21]]) {
    circle(ctx, tx + cx, ty + cy, 6, '#ffd93d');
    circle(ctx, tx + cx, ty + cy, 3.4, '#f4a261');
  }
  poly(ctx, [[tx + 44, ty - 8], [tx + 56, ty - 8], [tx + 50, ty + 6]], changed.has('gem') ? '#06d6a0' : '#ef476f'); // DIFF: gem
  poly(ctx, [[tx - 52, ty - 2], [tx - 42, ty - 2], [tx - 47, ty + 9]], '#4cc9f0');

  // starfish (dots are a diff)
  const starfish = (x, y, s, col, dots) => {
    star(ctx, x, y, 20 * s, col, -Math.PI / 2 + 0.3);
    if (dots) for (const [dx, dy] of [[0, -9], [-8, 4], [8, 4], [0, 2]]) circle(ctx, x + dx * s, y + dy * s, 2.4 * s, '#fff3d6');
  };
  starfish(128, 394, 1, '#ff8c42', !changed.has('starfish')); // DIFF: starfish
  starfish(316, 404, 0.7, '#f72585', true);

  // turtle (shell spot is a diff)
  const ux = 150, uy = 128;
  ellipse(ctx, ux - 34, uy + 22, 18, 8, '#57a773', 0.6);
  ellipse(ctx, ux + 30, uy + 24, 18, 8, '#57a773', -0.5);
  ellipse(ctx, ux, uy, 52, 34, '#2e7d4f');
  ellipse(ctx, ux, uy - 4, 44, 27, '#40916c');
  for (const [dx, dy, r] of [[-22, -12, 11], [4, -18, 12], [26, -8, 10], [-8, 6, 11], [20, 10, 9]]) {
    ellipse(ctx, ux + dx, uy + dy, r, r * 0.75, '#74c69d');
  }
  if (!changed.has('turtle')) circle(ctx, ux - 34, uy + 12, 6, '#ffd166'); // DIFF: turtle
  circle(ctx, ux + 58, uy - 8, 14, '#74c69d');
  circle(ctx, ux + 63, uy - 12, 2.6, '#123524');
  ctx.beginPath();
  ctx.arc(ux + 62, uy - 3, 5, Math.PI * 0.1, Math.PI * 0.7);
  ctx.strokeStyle = '#123524';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ellipse(ctx, ux + 34, uy - 28, 17, 7, '#57a773', -0.7);

  // fish school + hero fish (stripe colour is a diff)
  const fish = (x, y, s, body, stripe, flip = 1) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);
    tri(ctx, -16, 0, -30, -11, -30, 11, stripe);
    ellipse(ctx, 0, 0, 22, 13, body);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2);
    ctx.clip();
    rect(ctx, -4, -14, 9, 28, stripe);
    rect(ctx, 10, -14, 6, 28, stripe);
    ctx.restore();
    tri(ctx, -2, -12, 10, -12, 4, -20, stripe);
    circle(ctx, 13, -3, 3, '#ffffff');
    circle(ctx, 14, -3, 1.7, '#123524');
    ctx.restore();
  };
  fish(356, 150, 1.25, '#ffb703', changed.has('fish') ? '#7209b7' : '#fb8500'); // DIFF: fish
  fish(448, 104, 0.85, '#4cc9f0', '#4361ee');
  fish(500, 168, 0.7, '#ff8fab', '#ef476f');
  fish(292, 84, 0.75, '#06d6a0', '#049e75', -1);
  fish(84, 232, 0.8, '#ffd166', '#f4842c');
  fish(470, 248, 0.65, '#c77dff', '#7209b7', -1);
  // tiny silver school
  const school = seeded(17);
  for (let i = 0; i < 14; i++) {
    const x = 210 + school() * 130, y = 196 + school() * 46;
    ellipse(ctx, x, y, 7, 3, 'rgba(220,240,255,0.85)');
    tri(ctx, x - 7, y, x - 12, y - 3.4, x - 12, y + 3.4, 'rgba(220,240,255,0.85)');
  }

  // jellyfish (tentacle count is a diff)
  const jx = 492, jy = 66;
  ctx.beginPath();
  ctx.arc(jx, jy, 26, Math.PI, 0);
  ctx.quadraticCurveTo(jx + 18, jy + 12, jx + 8, jy + 10);
  ctx.quadraticCurveTo(jx, jy + 16, jx - 8, jy + 10);
  ctx.quadraticCurveTo(jx - 18, jy + 12, jx - 26, jy);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,143,171,0.9)';
  ctx.fill();
  circle(ctx, jx - 8, jy - 12, 5, 'rgba(255,255,255,0.55)');
  const tentacles = changed.has('jelly') ? 3 : 5; // DIFF: jelly
  ctx.strokeStyle = 'rgba(255,143,171,0.85)';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < tentacles; i++) {
    const txo = jx - 16 + i * (32 / Math.max(1, tentacles - 1 || 1)) * (tentacles === 3 ? 1 : 1);
    const startX = tentacles === 3 ? jx - 14 + i * 14 : txo;
    ctx.beginPath();
    ctx.moveTo(startX, jy + 10);
    ctx.quadraticCurveTo(startX - 7, jy + 30, startX + 3, jy + 48);
    ctx.stroke();
  }
  circle(ctx, jx - 7, jy - 2, 2.2, '#7b2d5b');
  circle(ctx, jx + 7, jy - 2, 2.2, '#7b2d5b');

  // bubbles (one bubble missing is a diff)
  const bubble = (x, y, r) => {
    ring(ctx, x, y, r, 'rgba(255,255,255,0.75)', 2);
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.9)');
  };
  bubble(238, 120, 9);
  bubble(256, 92, 6.5);
  if (!changed.has('bubble')) bubble(232, 66, 12); // DIFF: bubble
  bubble(404, 210, 7);
  bubble(420, 182, 5);
  bubble(66, 150, 6);
  bubble(330, 268, 8);
  // anchor half-buried
  ctx.strokeStyle = '#495057';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(206, 344);
  ctx.lineTo(206, 392);
  ctx.stroke();
  ring(ctx, 206, 336, 9, '#495057', 5);
  ctx.beginPath();
  ctx.arc(206, 376, 26, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  line(ctx, 184, 356, 228, 356, '#495057', 6);
}

export const reefScene = {
  id: 'reef',
  title: 'Coral Reef',
  difficulty: 'Expert',
  blurb: 'A turtle, a treasure chest and eight changes drifting in the blue.',
  time: 170,
  hints: 3,
  paint: paintReef,
  diffs: [
    { id: 'bubble', x: 232, y: 66, r: 26, label: 'the biggest bubble popped' },
    { id: 'jelly', x: 492, y: 92, r: 38, label: 'the jellyfish lost two tentacles' },
    { id: 'turtle', x: 116, y: 140, r: 32, label: 'a golden spot left the turtle shell' },
    { id: 'fish', x: 356, y: 150, r: 38, label: 'the big fish changed its stripes' },
    { id: 'seaweed', x: 496, y: 330, r: 38, label: 'a seaweed frond shrank' },
    { id: 'coral', x: 452, y: 356, r: 40, label: 'the orange coral vanished' },
    { id: 'gem', x: 454, y: 378, r: 28, label: 'the spilled gem changed colour' },
    { id: 'starfish', x: 128, y: 394, r: 30, label: 'the starfish lost its spots' },
  ],
};

/* -------------------------------------------------------------- observatory */
function paintObservatory(ctx, changed) {
  // deep teal walls, wooden floor
  skyGradient(ctx, [[0, '#1d3557'], [0.7, '#24425f'], [1, '#2c4a63']]);
  rect(ctx, 0, 336, W, H - 336, '#5d3a1a');
  for (let i = 0; i < 9; i++) line(ctx, i * 70, 336, i * 70 - 24, H, '#472b12', 3);
  // rug (diamond colour is a diff)
  ellipse(ctx, 280, 388, 196, 30, '#7b2d5b');
  ellipse(ctx, 280, 388, 168, 24, '#93355f');
  const diamond = changed.has('rug') ? '#06d6a0' : '#ffd166'; // DIFF: rug
  for (let i = 0; i < 5; i++) {
    const x = 168 + i * 56;
    poly(ctx, [[x, 374], [x + 15, 388], [x, 402], [x - 15, 388]], diamond);
  }

  // tall arched window with night sky (moon is a diff)
  rrect(ctx, 206, 26, 148, 196, 70, '#3d2b1f');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(216, 212);
  ctx.lineTo(216, 100);
  ctx.arc(280, 100, 64, Math.PI, 0);
  ctx.lineTo(344, 212);
  ctx.closePath();
  ctx.clip();
  skyGradient(ctx, [[0, '#0d1b3e'], [0.6, '#1d3557'], [1, '#2a5a7b']]);
  const stars = seeded(41);
  for (let i = 0; i < 60; i++) circle(ctx, 210 + stars() * 140, 30 + stars() * 180, 0.8 + stars() * 1.5, 'rgba(255,255,255,0.9)');
  if (changed.has('windowmoon')) { // DIFF: windowmoon (crescent)
    circle(ctx, 312, 72, 19, '#ffeec2');
    circle(ctx, 323, 64, 16, '#14264a');
  } else {
    circle(ctx, 312, 72, 19, '#ffeec2');
    circle(ctx, 305, 65, 4, '#ecd9a8');
    circle(ctx, 319, 80, 3.4, '#ecd9a8');
  }
  poly(ctx, [[206, 222], [258, 176], [306, 204], [354, 222]], '#173f35');
  ctx.restore();
  line(ctx, 280, 34, 280, 212, '#3d2b1f', 6);
  line(ctx, 216, 140, 344, 140, '#3d2b1f', 6);
  rect(ctx, 198, 214, 164, 12, '#3d2b1f');
  // curtains
  poly(ctx, [[208, 40], [238, 52], [228, 190], [210, 208]], '#7209b7');
  poly(ctx, [[352, 40], [322, 52], [332, 190], [350, 208]], '#7209b7');
  circle(ctx, 226, 150, 5, '#ffd166');
  circle(ctx, 334, 150, 5, '#ffd166');

  // bookshelves left + right (one spine colour is a diff)
  const shelf = (x, y, w, rows, seed, swapAt) => {
    rrect(ctx, x, y, w, rows * 62 + 14, 6, '#4a2f18');
    const rnd = seeded(seed);
    const cols = ['#c75146', '#38618c', '#2e9e5b', '#f4a261', '#7209b7', '#118ab2', '#b3541e', '#4361ee'];
    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const sy = y + 10 + r * 62;
      let bx = x + 9;
      while (bx < x + w - 20) {
        const bw = 11 + rnd() * 8;
        const bh = 40 + rnd() * 10;
        let col = cols[Math.floor(rnd() * cols.length)];
        if (idx === swapAt) col = changed.has('book') ? '#06d6a0' : '#e63946'; // DIFF: book
        if (rnd() < 0.12) { bx += 14; idx++; continue; } // gap with a leaning book
        rrect(ctx, bx, sy + 52 - bh, bw, bh, 2, col);
        rect(ctx, bx + 2, sy + 58 - bh, bw - 4, 3, 'rgba(255,243,214,0.65)');
        bx += bw + 2.5;
        idx++;
      }
      rect(ctx, x + 4, sy + 52, w - 8, 7, '#6b4226');
    }
  };
  shelf(16, 44, 150, 4, 101, 14);
  shelf(394, 44, 150, 4, 202, -1);

  // star chart pinned left of window (constellation star is a diff)
  rrect(ctx, 176, 246, 66, 52, 4, '#f4ead2');
  const chart = [[188, 282], [200, 266], [214, 272], [224, 258], [234, 268]];
  ctx.strokeStyle = 'rgba(61,64,91,0.6)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  chart.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  chart.forEach(([x, y], i) => {
    if (changed.has('chart') && i === 2) return; // DIFF: chart
    star(ctx, x, y, 4.6, '#3d405b');
  });
  circle(ctx, 209, 252, 4, '#e63946');

  // telescope on tripod (aim is a diff)
  const px = 150, py = 330;
  line(ctx, px, py - 44, px - 38, py + 40, '#6b4226', 7);
  line(ctx, px, py - 44, px + 40, py + 40, '#6b4226', 7);
  line(ctx, px, py - 44, px + 2, py + 42, '#7f5539', 7);
  const aim = changed.has('telescope') ? -0.62 : -0.95; // DIFF: telescope
  ctx.save();
  ctx.translate(px, py - 52);
  ctx.rotate(aim);
  rrect(ctx, -16, -13, 118, 26, 12, '#b8860b');
  rrect(ctx, 62, -16, 42, 32, 10, '#8a5a2b');
  ellipse(ctx, 104, 0, 6, 15, '#aee3f5');
  rrect(ctx, -34, -8, 20, 16, 6, '#5d4630');
  rect(ctx, 18, -13, 8, 26, '#8a5a2b');
  ctx.restore();
  circle(ctx, px, py - 52, 9, '#5d4630');

  // desk with globe, candles, potion (several diffs live here)
  rrect(ctx, 330, 306, 196, 16, 5, '#6b4226');
  rect(ctx, 342, 322, 14, 52, '#54331a');
  rect(ctx, 500, 322, 14, 52, '#54331a');
  rrect(ctx, 356, 326, 62, 34, 4, 'rgba(0,0,0,0.18)');
  circle(ctx, 406, 343, 3.4, '#ffd166');
  // globe (continent shape is a diff)
  const gx = 384, gy = 262;
  line(ctx, gx, gy + 34, gx, gy + 44, '#8a5a2b', 6);
  ellipse(ctx, gx, gy + 46, 24, 6, '#8a5a2b');
  circle(ctx, gx, gy, 34, '#4dabcf');
  ctx.save();
  ctx.beginPath();
  ctx.arc(gx, gy, 34, 0, Math.PI * 2);
  ctx.clip();
  ellipse(ctx, gx - 14, gy - 10, 15, 10, '#2e9e5b', 0.5);
  ellipse(ctx, gx + 16, gy + 12, 13, 9, '#40916c', -0.4);
  if (!changed.has('globe')) ellipse(ctx, gx + 12, gy - 18, 10, 7, '#74c69d', 0.3); // DIFF: globe
  ellipse(ctx, gx - 4, gy + 22, 9, 6, '#2e9e5b');
  ctx.restore();
  ctx.beginPath();
  ctx.arc(gx, gy, 37, Math.PI * 0.7, Math.PI * 1.75);
  ctx.strokeStyle = '#b8860b';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  // candle cluster (one flame out is a diff)
  const candle = (cx, hgt, lit) => {
    rrect(ctx, cx - 7, 306 - hgt, 14, hgt, 4, '#fff3d6');
    ellipse(ctx, cx, 306 - hgt, 7, 3, '#f2d8b3');
    if (lit) {
      ellipse(ctx, cx, 306 - hgt - 11, 4.6, 8.5, '#ffba08');
      ellipse(ctx, cx, 306 - hgt - 8, 2.4, 4.6, '#ffe8a3');
      const g = ctx.createRadialGradient(cx, 306 - hgt - 10, 2, cx, 306 - hgt - 10, 34);
      g.addColorStop(0, 'rgba(255,186,8,0.4)');
      g.addColorStop(1, 'rgba(255,186,8,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, 306 - hgt - 10, 34, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  candle(446, 34, true);
  candle(466, 48, !changed.has('candle')); // DIFF: candle
  candle(484, 27, true);
  // potion bottle (colour is a diff)
  const potionCol = changed.has('potion') ? '#f72585' : '#06d6a0'; // DIFF: potion
  circle(ctx, 512, 290, 16, potionCol);
  ellipse(ctx, 506, 284, 6, 4, 'rgba(255,255,255,0.55)', -0.6);
  rect(ctx, 507, 262, 10, 16, potionCol);
  rrect(ctx, 505, 254, 14, 10, 3, '#c98f45');
  circle(ctx, 516, 296, 3, 'rgba(255,255,255,0.7)');
  circle(ctx, 508, 300, 2.2, 'rgba(255,255,255,0.7)');
  // open book + quill on desk
  poly(ctx, [[338, 306], [368, 298], [368, 306]], '#f4ead2');
  poly(ctx, [[398, 306], [368, 298], [368, 306]], '#e9dcbc');
  line(ctx, 344, 302, 362, 298, 'rgba(61,64,91,0.55)', 2);
  line(ctx, 374, 298, 392, 302, 'rgba(61,64,91,0.55)', 2);

  // owl on a perch by the shelf + hanging planet mobile
  line(ctx, 280, 0, 280, 30, 'rgba(255,243,214,0.6)', 2);
  circle(ctx, 280, 44, 13, '#f4a261');
  ctx.beginPath();
  ctx.ellipse(280, 44, 24, 7, -0.35, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  line(ctx, 238, 0, 238, 44, 'rgba(255,243,214,0.5)', 1.6);
  circle(ctx, 238, 54, 8, '#4cc9f0');
  if (!changed.has('mobile')) { // DIFF: mobile (small planet missing)
    line(ctx, 324, 0, 324, 38, 'rgba(255,243,214,0.5)', 1.6);
    circle(ctx, 324, 47, 7, '#ef476f');
  }
  // armchair + cat (left bottom)
  rrect(ctx, 34, 300, 84, 62, 16, '#7209b7');
  rrect(ctx, 24, 326, 26, 44, 12, '#5a0791');
  rrect(ctx, 102, 326, 26, 44, 12, '#5a0791');
  rrect(ctx, 44, 338, 64, 26, 10, '#9333c9');
  cat(ctx, 76, 344, 0.85, '#2b2140');
  // floor lamp right
  line(ctx, 540, 252, 540, 374, '#3d2b1f', 5);
  tri(ctx, 518, 252, 562, 252, 540, 214, '#f4a261');
  circle(ctx, 540, 256, 6, '#ffe873');
  ellipse(ctx, 540, 378, 18, 5, '#3d2b1f');
}

export const observatoryScene = {
  id: 'observatory',
  title: 'The Clockwork Observatory',
  difficulty: 'Expert',
  blurb: 'Books, brass and candlelight. Nine small changes for the sharpest eyes.',
  time: 190,
  hints: 3,
  paint: paintObservatory,
  diffs: [
    { id: 'windowmoon', x: 312, y: 72, r: 34, label: 'the window moon became a crescent' },
    { id: 'book', x: 131, y: 145, r: 36, label: 'a book spine changed colour' },
    { id: 'chart', x: 214, y: 272, r: 30, label: 'a star left the star chart' },
    { id: 'telescope', x: 196, y: 238, r: 44, label: 'the telescope aims lower' },
    { id: 'globe', x: 396, y: 244, r: 34, label: 'an island vanished from the globe' },
    { id: 'candle', x: 466, y: 252, r: 32, label: 'the tall candle went out' },
    { id: 'potion', x: 512, y: 284, r: 32, label: 'the potion changed colour' },
    { id: 'rug', x: 280, y: 388, r: 40, label: 'the rug diamonds changed colour' },
    { id: 'mobile', x: 324, y: 47, r: 28, label: 'a planet left the mobile' },
  ],
};
