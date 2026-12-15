// scenes-outdoor.js — three painted outdoor scenes: harbor, night market, camp.
// paint(ctx, changed): `changed` holds the difference ids that differ in the twin.
import {
  W, H, seeded, skyGradient, circle, ellipse, rect, rrect, tri, poly, line,
  ring, star, heart, cloud, pineTree, roundTree, flower, gull, cat, lantern,
  windowPane, text,
} from './shapes.js';

/* ------------------------------------------------------------------ harbor */
function paintHarbor(ctx, changed) {
  skyGradient(ctx, [[0, '#7ec8e3'], [0.45, '#bfe8f5'], [0.68, '#ffe8c9'], [1, '#ffd9a0']]);
  // sun with rays
  const sx = 468, sy = 66;
  const glow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 90);
  glow.addColorStop(0, 'rgba(255,224,130,0.85)');
  glow.addColorStop(1, 'rgba(255,224,130,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx - 95, sy - 95, 190, 190);
  circle(ctx, sx, sy, 27, '#ffd93d');
  circle(ctx, sx, sy, 21, '#ffe873');
  cloud(ctx, 96, 52, 1.05);
  cloud(ctx, 268, 38, 0.8);
  cloud(ctx, 372, 96, 0.65, 'rgba(255,255,255,0.8)');
  gull(ctx, 150, 96, 1);
  gull(ctx, 196, 78, 0.8);
  if (!changed.has('gull')) gull(ctx, 392, 58, 1.05); // DIFF: gull
  gull(ctx, 428, 118, 0.7);

  // distant headland
  poly(ctx, [[0, 268], [120, 222], [250, 252], [360, 232], [560, 262], [560, 300], [0, 300]], '#7fb069');
  poly(ctx, [[0, 268], [120, 222], [250, 252], [200, 300], [0, 300]], '#679c52');

  // shore houses (left)
  const house = (x, y, w, h, wall, roof) => {
    rect(ctx, x, y, w, h, wall);
    tri(ctx, x - 7, y + 2, x + w + 7, y + 2, x + w / 2, y - 30, roof);
    rect(ctx, x + w / 2 - 8, y + h - 30, 16, 30, '#5d4630');
    circle(ctx, x + w / 2 + 4, y + h - 15, 2, '#ffd166');
  };
  house(26, 226, 72, 62, '#fff3d6', '#c75146');
  windowPane(ctx, 38, 240, 17, 20, !changed.has('window')); // DIFF: window
  windowPane(ctx, 68, 240, 17, 20, true);
  house(108, 240, 58, 48, '#d8f3dc', '#38618c');
  windowPane(ctx, 118, 252, 15, 17, false);
  windowPane(ctx, 140, 252, 15, 17, true);
  house(252, 238, 54, 50, '#ffe5ec', '#7b2d5b');
  windowPane(ctx, 262, 250, 14, 16, true);
  windowPane(ctx, 284, 250, 14, 16, false);
  roundTree(ctx, 206, 292, 0.85, '#2e9e5b', '#ef476f');
  roundTree(ctx, 330, 290, 0.7, '#40916c', '#ffd166');
  for (let i = 0; i < 7; i++) flower(ctx, 30 + i * 46 + (i % 2) * 9, 300, 0.85, ['#ef476f', '#ffd166', '#c77dff'][i % 3]);

  // lighthouse on rocks (right)
  poly(ctx, [[428, 300], [462, 272], [522, 272], [552, 300], [552, 316], [428, 316]], '#6c757d');
  poly(ctx, [[448, 300], [480, 278], [520, 292], [536, 316], [460, 316]], '#868e96');
  const lx = 492;
  poly(ctx, [[lx - 17, 276], [lx + 17, 276], [lx + 12, 196], [lx - 12, 196]], '#f8f9fa');
  poly(ctx, [[lx - 15.5, 252], [lx + 15.5, 252], [lx + 14, 228], [lx - 14, 228]], '#e63946');
  poly(ctx, [[lx - 13, 210], [lx + 13, 210], [lx + 12, 196], [lx - 12, 196]], '#e63946');
  rect(ctx, lx - 7, 254, 14, 22, '#5d4630');
  windowPane(ctx, lx - 5, 216, 10, 12, true);
  rect(ctx, lx - 15, 188, 30, 9, '#343a40');
  const lampOn = !changed.has('lamp'); // DIFF: lamp
  rect(ctx, lx - 10, 166, 20, 22, lampOn ? '#ffe873' : '#495057');
  if (lampOn) {
    poly(ctx, [[lx - 10, 170], [lx - 118, 142], [lx - 118, 196], [lx - 10, 186]], 'rgba(255,232,115,0.28)');
    circle(ctx, lx, 177, 5, '#fff3b0');
  }
  line(ctx, lx - 10, 166, lx - 10, 188, '#343a40', 3);
  line(ctx, lx + 10, 166, lx + 10, 188, '#343a40', 3);
  tri(ctx, lx - 16, 166, lx + 16, 166, lx, 146, '#343a40');
  circle(ctx, lx, 143, 3.5, '#e63946');

  // sea
  const sea = ctx.createLinearGradient(0, 292, 0, H);
  sea.addColorStop(0, '#4dabcf');
  sea.addColorStop(1, '#1d6f9f');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 292, W, H - 292);
  const rnd = seeded(42);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const wx = 12 + rnd() * 536, wy = 304 + rnd() * 104, wl = 14 + rnd() * 26;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + wl / 2, wy - 4, wx + wl, wy);
    ctx.stroke();
  }
  ellipse(ctx, 468, 318, 42, 6, 'rgba(255,217,61,0.35)');
  ellipse(ctx, 468, 340, 30, 5, 'rgba(255,217,61,0.28)');
  ellipse(ctx, 468, 362, 20, 4, 'rgba(255,217,61,0.22)');

  // big sailboat (centre-left)
  const bx = 168, by = 330;
  ellipse(ctx, bx, by + 26, 74, 9, 'rgba(13,60,90,0.35)');
  line(ctx, bx, by - 118, bx, by + 8, '#6b4226', 5);
  // mainsail with stripe
  poly(ctx, [[bx + 5, by - 114], [bx + 5, by - 8], [bx + 62, by - 8]], '#fff8ec');
  poly(ctx, [[bx + 5, by - 62], [bx + 5, by - 34], [bx + 34, by - 34]], changed.has('sail') ? '#06d6a0' : '#ef476f'); // DIFF: sail
  star(ctx, bx + 20, by - 86, 9, '#f4a261');
  // jib
  poly(ctx, [[bx - 5, by - 104], [bx - 5, by - 8], [bx - 52, by - 8]], '#ffe5ec');
  circle(ctx, bx - 22, by - 34, 7, '#118ab2');
  // pennant
  tri(ctx, bx, by - 118, bx, by - 104, bx + 24, by - 111, '#ffd166');
  // hull
  poly(ctx, [[bx - 66, by], [bx + 70, by], [bx + 50, by + 24], [bx - 44, by + 24]], '#b3541e');
  rect(ctx, bx - 66, by - 5, 136, 8, '#8a3d12');
  for (let i = 0; i < 4; i++) circle(ctx, bx - 36 + i * 24, by + 11, 5, '#ffe8c9');
  // sailor
  circle(ctx, bx - 34, by - 20, 8, '#f2c29b');
  tri(ctx, bx - 44, by - 26, bx - 24, by - 26, bx - 34, by - 38, '#ffd166');
  rect(ctx, bx - 41, by - 13, 14, 13, '#118ab2');

  // small fishing boat (right)
  const fx = 398, fy = 356;
  ellipse(ctx, fx, fy + 18, 52, 7, 'rgba(13,60,90,0.35)');
  poly(ctx, [[fx - 48, fy], [fx + 50, fy], [fx + 34, fy + 17], [fx - 32, fy + 17]], '#38618c');
  rect(ctx, fx - 48, fy - 4, 98, 7, '#274b6d');
  line(ctx, fx + 6, fy - 52, fx + 6, fy, '#6b4226', 4);
  poly(ctx, [[fx + 10, fy - 50], [fx + 10, fy - 6], [fx + 40, fy - 6]], '#d8f3dc');
  circle(ctx, fx - 22, fy - 14, 7, '#f2c29b');
  rect(ctx, fx - 29, fy - 8, 14, 10, '#e63946');
  line(ctx, fx - 26, fy - 10, fx - 62, fy - 34, '#6b4226', 2.5);
  line(ctx, fx - 62, fy - 34, fx - 62, fy - 12, 'rgba(255,255,255,0.8)', 1.4);
  circle(ctx, fx - 62, fy - 9, 3, '#ffd166');

  // buoy
  const ux = 308, uy = 368;
  ellipse(ctx, ux, uy + 16, 26, 5, 'rgba(13,60,90,0.4)');
  poly(ctx, [[ux - 16, uy + 14], [ux + 16, uy + 14], [ux + 9, uy - 12], [ux - 9, uy - 12]], changed.has('buoy') ? '#4361ee' : '#e63946'); // DIFF: buoy
  rect(ctx, ux - 13, uy, 26, 7, '#f8f9fa');
  circle(ctx, ux, uy - 18, 5, '#ffd166');
  line(ctx, ux, uy - 12, ux, uy - 14, '#343a40', 3);

  // dock foreground (bottom-left)
  poly(ctx, [[0, 420], [0, 386], [150, 372], [196, 420]], '#9c6644');
  for (let i = 0; i < 5; i++) line(ctx, 4 + i * 4, 392 + i * 6, 158 + i * 8, 378 + i * 6, '#7f5539', 2.5);
  rect(ctx, 128, 348, 9, 34, '#7f5539');
  // gull on the post
  ellipse(ctx, 132, 340, 13, 8, '#f8f9fa');
  circle(ctx, 144, 333, 6, '#f8f9fa');
  tri(ctx, 149, 332, 149, 336, 158, 334, '#f4a261');
  circle(ctx, 145, 332, 1.6, '#212529');
  // crates + barrel
  rrect(ctx, 22, 366, 40, 34, 3, '#bc8a5f');
  line(ctx, 22, 366, 62, 400, '#8a5a2b', 3);
  line(ctx, 62, 366, 22, 400, '#8a5a2b', 3);
  rrect(ctx, 68, 378, 34, 28, 3, '#a9713f');
  ellipse(ctx, 118, 396, 13, 16, '#7f5539');
  rect(ctx, 105, 388, 26, 4, '#5d4630');
  rect(ctx, 105, 400, 26, 4, '#5d4630');
  // jumping fish
  ctx.save();
  ctx.translate(262, 392);
  ctx.rotate(-0.5);
  ellipse(ctx, 0, 0, 15, 6, '#8ecae6');
  tri(ctx, -14, 0, -24, -7, -24, 7, '#118ab2');
  circle(ctx, 8, -1, 1.8, '#212529');
  ctx.restore();
  ellipse(ctx, 262, 404, 16, 3.5, 'rgba(255,255,255,0.55)');
}

export const harborScene = {
  id: 'harbor',
  title: 'Harbor Morning',
  difficulty: 'Gentle',
  blurb: 'Sailboats, gulls and one sleepy lighthouse. Click every spot where the twins disagree.',
  time: 120,
  hints: 3,
  paint: paintHarbor,
  diffs: [
    { id: 'sail', x: 184, y: 282, r: 36, label: 'the sail stripe changed colour' },
    { id: 'gull', x: 392, y: 58, r: 30, label: 'a seagull flew away' },
    { id: 'lamp', x: 492, y: 177, r: 34, label: 'the lighthouse lamp went dark' },
    { id: 'window', x: 46, y: 250, r: 28, label: 'a cottage window went dark' },
    { id: 'buoy', x: 308, y: 366, r: 32, label: 'the buoy changed colour' },
  ],
};

/* ------------------------------------------------------------------ market */
function paintMarket(ctx, changed) {
  skyGradient(ctx, [[0, '#1b1040'], [0.55, '#3d348b'], [0.8, '#7b2d5b'], [1, '#b3541e']]);
  const rnd = seeded(7);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * 190, r = 0.8 + rnd() * 1.7;
    circle(ctx, x, y, r, `rgba(255,244,214,${0.35 + rnd() * 0.6})`);
  }
  // moon
  if (changed.has('moon')) { // DIFF: moon (full)
    circle(ctx, 494, 56, 24, '#ffeec2');
    circle(ctx, 486, 48, 5, '#ecd9a8');
    circle(ctx, 503, 64, 4, '#ecd9a8');
  } else {
    circle(ctx, 494, 56, 24, '#ffeec2');
    circle(ctx, 506, 48, 20, '#241547');
  }
  // rooftops silhouette
  poly(ctx, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#2a1b52');
  poly(ctx, [[392, 210], [392, 142], [468, 110], [544, 142], [544, 210], [560, 210], [560, 150], [544, 142]], '#2a1b52');
  rect(ctx, 140, 168, 252, 44, '#241547');
  windowPane(ctx, 34, 168, 16, 20, true, '#1b1040');
  windowPane(ctx, 84, 168, 16, 20, false, '#1b1040');
  windowPane(ctx, 448, 160, 16, 20, true, '#1b1040');
  windowPane(ctx, 498, 160, 16, 20, true, '#1b1040');
  if (!changed.has('cat')) cat(ctx, 82, 128, 0.95, '#17102e'); // DIFF: cat

  // lantern strings across the street
  const stringLights = (x1, y1, x2, y2, sag, bulbs, offIndex = -1, swapIndex = -1) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    ctx.strokeStyle = 'rgba(20,12,44,0.9)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    const cols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#f72585', '#ffb703'];
    for (let i = 0; i < bulbs; i++) {
      const t = (i + 0.5) / bulbs;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      if (i === offIndex) { circle(ctx, x, y + 8, 5.5, '#3a2f5e'); continue; }
      const col = i === swapIndex ? '#06d6a0' : cols[i % cols.length];
      lantern(ctx, x, y + 14, 0.62, col);
    }
  };
  // top string: lantern #1 (red) turns teal; bulb #5 goes dark on second string
  stringLights(-6, 66, 300, 44, 66, 6, -1, changed.has('lantern') ? 1 : -1); // DIFF: lantern
  stringLights(258, 40, 566, 78, 72, 7, changed.has('bulb') ? 4 : -1); // DIFF: bulb
  stringLights(30, 150, 530, 138, 52, 9);

  // street
  rect(ctx, 0, 352, W, H - 352, '#3a2560');
  const cobble = seeded(11);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, cobble() * W, 360 + cobble() * 52, 14 + cobble() * 16, 4.5, 'rgba(255,209,102,0.10)');
  }
  ellipse(ctx, 280, 392, 250, 20, 'rgba(255,170,90,0.14)');

  // a market stall: posts, counter, striped awning, goods drawn by callback
  const stall = (x, awningA, awningB, goods) => {
    rect(ctx, x, 238, 8, 122, '#5d3a1a');
    rect(ctx, x + 142, 238, 8, 122, '#5d3a1a');
    rect(ctx, x - 6, 318, 162, 14, '#7f5539');
    rect(ctx, x, 332, 150, 28, '#6b4226');
    for (let i = 0; i < 6; i++) rect(ctx, x + 8 + i * 24, 336, 16, 20, 'rgba(0,0,0,0.18)');
    // awning with scalloped edge
    for (let i = 0; i < 8; i++) {
      const ax = x - 12 + i * 22;
      poly(ctx, [[ax, 244], [ax + 22, 244], [ax + 16, 202], [ax + 6, 202]], i % 2 ? awningB : awningA);
      ctx.beginPath();
      ctx.arc(ax + 11, 244, 11, 0, Math.PI);
      ctx.fillStyle = i % 2 ? awningB : awningA;
      ctx.fill();
    }
    rect(ctx, x - 12, 196, 176, 8, '#5d3a1a');
    goods(x);
  };

  // left stall: fruit pyramids
  stall(18, '#e63946', '#fff3d6', (x) => {
    const pile = (cx, col) => {
      for (let row = 0; row < 3; row++)
        for (let i = 0; i < 3 - row; i++)
          circle(ctx, cx - 14 + i * 14 + row * 7, 310 - row * 12, 7.5, col);
    };
    pile(x + 34, '#f4842c');
    pile(x + 82, '#d90429');
    pile(x + 128, '#ffd93d');
    rrect(ctx, x + 8, 300, 134, 18, 3, 'rgba(0,0,0,0.15)');
  });

  // centre stall: hanging banner + jars (awning colour is a diff)
  stall(205, changed.has('awning') ? '#c9184a' : '#ef476f', '#fff3d6', (x) => { // DIFF: awning
    // banner under the awning
    rect(ctx, x + 48, 252, 54, 40, '#fff3d6');
    rect(ctx, x + 48, 252, 54, 7, '#b3541e');
    if (changed.has('banner')) heart(ctx, x + 75, 274, 11, '#ef476f'); // DIFF: banner
    else star(ctx, x + 75, 274, 13, '#f4a261');
    // candy jars
    const jar = (jx, col) => {
      rrect(ctx, jx, 282, 26, 36, 5, 'rgba(200,235,255,0.75)');
      for (let i = 0; i < 5; i++) circle(ctx, jx + 6 + (i % 3) * 7, 308 - Math.floor(i / 3) * 10, 4.2, col);
      rect(ctx, jx + 2, 276, 22, 7, '#8a5a2b');
    };
    jar(x + 8, '#ef476f');
    jar(x + 116, '#06d6a0');
    circle(ctx, x + 75, 306, 10, '#ffd166');
    text(ctx, '5', x + 75, 307, 13, '#7a4a00');
  });

  // right stall: steamer baskets (count is a diff)
  stall(392, '#118ab2', '#fff3d6', (x) => {
    const baskets = changed.has('steamer') ? 2 : 3; // DIFF: steamer
    for (let i = 0; i < baskets; i++) {
      const byy = 302 - i * 17;
      ellipse(ctx, x + 42, byy, 30, 9, '#d9a05b');
      rect(ctx, x + 12, byy - 8, 60, 10, '#c98f45');
      ellipse(ctx, x + 42, byy - 8, 30, 8, '#e5b877');
    }
    ellipse(ctx, x + 42, 302 - baskets * 17, 30, 9, '#b57e3a');
    // steam curls
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const dx of [-14, 2, 16]) {
      ctx.beginPath();
      ctx.moveTo(x + 42 + dx, 244 - baskets * 4);
      ctx.quadraticCurveTo(x + 36 + dx, 230 - baskets * 4, x + 44 + dx, 218 - baskets * 4);
      ctx.stroke();
    }
    // bowls
    for (let i = 0; i < 3; i++) {
      const bxx = x + 96 + (i % 2) * 34, byy = 306 - Math.floor(i / 2) * 22;
      ctx.beginPath();
      ctx.arc(bxx, byy, 15, 0, Math.PI);
      ctx.fillStyle = ['#ef476f', '#ffd166', '#06d6a0'][i];
      ctx.fill();
      ellipse(ctx, bxx, byy, 15, 4, '#fff3d6');
    }
  });

  // shoppers' heads along the bottom edge
  const heads = [[70, '#f2c29b', '#3b3355'], [196, '#c68642', '#17102e'], [330, '#f2c29b', '#7b2d5b'], [462, '#8d5524', '#17102e']];
  for (const [hx, skin, hair] of heads) {
    circle(ctx, hx, 410, 17, skin);
    ctx.beginPath();
    ctx.arc(hx, 406, 17, Math.PI, Math.PI * 2);
    ctx.fillStyle = hair;
    ctx.fill();
    ellipse(ctx, hx, 428, 26, 14, hair);
  }
  lantern(ctx, 540, 330, 0.9, '#ef476f');
  lantern(ctx, 20, 330, 0.9, '#ffd166');
}

export const marketScene = {
  id: 'market',
  title: 'Lantern Night Market',
  difficulty: 'Tricky',
  blurb: 'Steam, string lights and a cat on the roof. Seven changes are hiding in the glow.',
  time: 150,
  hints: 3,
  paint: paintMarket,
  diffs: [
    { id: 'moon', x: 494, y: 56, r: 34, label: 'the crescent moon filled in' },
    { id: 'lantern', x: 69, y: 96, r: 30, label: 'a lantern changed colour' },
    { id: 'bulb', x: 455, y: 92, r: 28, label: 'a string light went out' },
    { id: 'cat', x: 82, y: 104, r: 34, label: 'the roof cat vanished' },
    { id: 'awning', x: 280, y: 224, r: 40, label: 'the middle awning changed colour' },
    { id: 'banner', x: 280, y: 272, r: 32, label: 'the banner star became a heart' },
    { id: 'steamer', x: 434, y: 272, r: 38, label: 'a steamer basket is missing' },
  ],
};

/* -------------------------------------------------------------------- camp */
function paintCamp(ctx, changed) {
  skyGradient(ctx, [[0, '#0d1b3e'], [0.5, '#1d3557'], [0.78, '#2a5a7b'], [1, '#3d7a8c']]);
  const rnd = seeded(23);
  for (let i = 0; i < 130; i++) {
    circle(ctx, rnd() * W, rnd() * 210, 0.7 + rnd() * 1.6, `rgba(255,255,255,${0.3 + rnd() * 0.7})`);
  }
  // a little dipper constellation (one star is a diff)
  const dipper = [[66, 62], [98, 50], [130, 56], [158, 76], [188, 74], [206, 96], [180, 108]];
  ctx.strokeStyle = 'rgba(174,216,255,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  dipper.forEach(([x, y], i) => {
    if (changed.has('constellation') && i === 3) return; // DIFF: constellation
    star(ctx, x, y, 6, '#fff3b0');
  });
  // moon
  circle(ctx, 478, 62, 26, '#f4f1de');
  circle(ctx, 468, 54, 6, '#ddd8bd');
  circle(ctx, 488, 74, 4.5, '#ddd8bd');
  circle(ctx, 484, 48, 3.5, '#ddd8bd');
  cloud(ctx, 330, 66, 0.8, 'rgba(180,205,235,0.35)');
  cloud(ctx, 120, 130, 0.7, 'rgba(180,205,235,0.28)');

  // mountains
  poly(ctx, [[0, 300], [110, 168], [210, 262], [300, 150], [420, 268], [500, 196], [560, 252], [560, 320], [0, 320]], '#274156');
  poly(ctx, [[110, 168], [136, 200], [118, 206], [104, 192], [88, 202]], '#e8f4f8');
  poly(ctx, [[300, 150], [330, 188], [310, 194], [296, 178], [276, 190]], '#e8f4f8');
  poly(ctx, [[500, 196], [522, 222], [506, 226], [494, 214]], '#d7e9f2');
  // pine forest band
  for (let i = 0; i < 12; i++) {
    const x = 16 + i * 47 + (i % 3) * 7;
    pineTree(ctx, x, 322, 0.75 + (i % 4) * 0.14, '#173f35');
  }
  // meadow
  const ground = ctx.createLinearGradient(0, 308, 0, H);
  ground.addColorStop(0, '#1e5c46');
  ground.addColorStop(1, '#123c2e');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 308, W, H - 308);
  ellipse(ctx, 292, 368, 150, 34, 'rgba(255,170,80,0.20)'); // firelight pool

  // owl on a branch (right)
  line(ctx, 560, 128, 438, 150, '#3d2b1f', 9);
  line(ctx, 486, 142, 470, 118, '#3d2b1f', 5);
  pineTree(ctx, 540, 150, 0.9, '#173f35');
  const ox = 452, oy = 138;
  ellipse(ctx, ox, oy, 17, 21, '#8a5a2b');
  ellipse(ctx, ox, oy + 7, 11, 13, '#e5c99a');
  circle(ctx, ox, oy - 18, 14, '#a9713f');
  tri(ctx, ox - 13, oy - 26, ox - 4, oy - 28, ox - 11, oy - 38, '#8a5a2b');
  tri(ctx, ox + 13, oy - 26, ox + 4, oy - 28, ox + 11, oy - 38, '#8a5a2b');
  if (changed.has('owl')) { // DIFF: owl (asleep)
    ctx.strokeStyle = '#3d2b1f';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (const dx of [-6, 6]) {
      ctx.beginPath();
      ctx.arc(ox + dx, oy - 20, 4.5, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
    text(ctx, 'z', ox + 20, oy - 34, 15, '#aed8ff');
    text(ctx, 'z', ox + 29, oy - 46, 19, '#aed8ff');
  } else {
    circle(ctx, ox - 6, oy - 19, 5.5, '#fff8ec');
    circle(ctx, ox + 6, oy - 19, 5.5, '#fff8ec');
    circle(ctx, ox - 6, oy - 19, 2.6, '#212529');
    circle(ctx, ox + 6, oy - 19, 2.6, '#212529');
  }
  tri(ctx, ox - 3, oy - 12, ox + 3, oy - 12, ox, oy - 7, '#f4a261');
  line(ctx, ox - 7, oy + 20, ox - 7, oy + 25, '#f4a261', 3);
  line(ctx, ox + 7, oy + 20, ox + 7, oy + 25, '#f4a261', 3);

  // big pine with snow (right, snow is a diff)
  pineTree(ctx, 508, 356, 1.5, '#1e6f4e', !changed.has('snowpine')); // DIFF: snowpine
  pineTree(ctx, 40, 348, 1.25, '#1e6f4e');
  pineTree(ctx, 88, 360, 0.95, '#256f52');

  // tent (left-centre)
  const tx = 176, ty = 356;
  ellipse(ctx, tx, ty + 4, 96, 12, 'rgba(0,0,0,0.3)');
  poly(ctx, [[tx - 88, ty], [tx + 88, ty], [tx, ty - 104]], '#e76f51');
  poly(ctx, [[tx, ty - 104], [tx + 88, ty], [tx + 30, ty]], '#d45d3d');
  poly(ctx, [[tx - 88, ty], [tx, ty - 104], [tx - 30, ty]], '#f08a5d');
  // door flap (colour is a diff)
  poly(ctx, [[tx - 30, ty], [tx + 30, ty], [tx, ty - 72]], changed.has('tentdoor') ? '#118ab2' : '#f4a261'); // DIFF: tentdoor
  poly(ctx, [[tx, ty - 72], [tx + 30, ty], [tx + 6, ty]], 'rgba(0,0,0,0.22)');
  line(ctx, tx, ty - 104, tx, ty - 122, '#6b4226', 4);
  tri(ctx, tx, ty - 122, tx, ty - 108, tx + 26, ty - 115, '#ffd166');
  // guy ropes + pegs
  line(ctx, tx - 70, ty - 34, tx - 112, ty + 2, 'rgba(255,243,214,0.7)', 2);
  line(ctx, tx + 70, ty - 34, tx + 112, ty + 2, 'rgba(255,243,214,0.7)', 2);
  // lantern by the tent
  lantern(ctx, tx - 104, ty - 26, 0.8, '#ffd166');
  line(ctx, tx - 104, ty - 52, tx - 104, ty - 4, '#3d2b1f', 4);

  // campfire (centre)
  const cx = 330, cy = 366;
  ellipse(ctx, cx, cy + 16, 52, 12, 'rgba(0,0,0,0.35)');
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ellipse(ctx, cx + Math.cos(a) * 40, cy + 12 + Math.sin(a) * 9, 9, 6, '#6c757d');
  }
  line(ctx, cx - 26, cy + 12, cx + 24, cy - 2, '#6b4226', 9);
  line(ctx, cx + 26, cy + 12, cx - 24, cy - 2, '#7f5539', 9);
  // flames
  const flame = (fx, fh, col) => {
    ctx.beginPath();
    ctx.moveTo(fx - 15, cy + 6);
    ctx.quadraticCurveTo(fx - 16, cy - fh * 0.55, fx, cy - fh);
    ctx.quadraticCurveTo(fx + 16, cy - fh * 0.55, fx + 15, cy + 6);
    ctx.quadraticCurveTo(fx, cy + 12, fx - 15, cy + 6);
    ctx.fillStyle = col;
    ctx.fill();
  };
  flame(cx, 62, '#e85d04');
  flame(cx - 4, 46, '#f48c06');
  flame(cx + 3, 32, '#ffba08');
  flame(cx, 18, '#ffe8a3');
  for (const [ex, ey] of [[-20, -66], [14, -80], [26, -52], [-8, -92]]) circle(ctx, cx + ex, cy + ey, 2.4, '#ffb703');
  // marshmallow stick (missing is a diff)
  if (!changed.has('marshmallow')) { // DIFF: marshmallow
    line(ctx, cx + 58, cy + 22, cx + 22, cy - 26, '#8a5a2b', 3.5);
    rrect(ctx, cx + 12, cy - 40, 17, 15, 6, '#fff8ec');
    ellipse(ctx, cx + 20, cy - 33, 8, 5, '#f2d8b3');
  }
  // log seats + mug (mug colour is a diff)
  rrect(ctx, cx - 96, cy + 18, 74, 17, 8, '#7f5539');
  circle(ctx, cx - 92, cy + 26, 8, '#d9a05b');
  rrect(ctx, cx + 34, cy + 22, 80, 17, 8, '#7f5539');
  circle(ctx, cx + 110, cy + 30, 8, '#d9a05b');
  const mugCol = changed.has('mug') ? '#ffd166' : '#e63946'; // DIFF: mug
  rrect(ctx, cx + 66, cy + 2, 17, 20, 3, mugCol);
  ctx.beginPath();
  ctx.arc(cx + 86, cy + 12, 6, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = mugCol;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ellipse(ctx, cx + 74, cy + 3, 8, 2.6, '#5d3a1a');
  // backpack
  rrect(ctx, 258, 352, 34, 42, 10, '#4361ee');
  rrect(ctx, 266, 368, 18, 18, 5, '#ffd166');
  rrect(ctx, 262, 344, 26, 12, 6, '#3a0ca3');

  // signpost (arrow direction is a diff)
  const gx = 66, gy = 398;
  rect(ctx, gx - 4, gy - 58, 8, 58, '#6b4226');
  const dir = changed.has('sign') ? -1 : 1; // DIFF: sign
  poly(ctx, [
    [gx - 30 * dir, gy - 58], [gx + 26 * dir, gy - 58], [gx + 42 * dir, gy - 48],
    [gx + 26 * dir, gy - 38], [gx - 30 * dir, gy - 38],
  ], '#a9713f');
  star(ctx, gx + 2 * dir, gy - 48, 7, '#fff3d6');
  poly(ctx, [[gx - 24, gy - 34], [gx + 20, gy - 34], [gx + 20, gy - 20], [gx - 24, gy - 20]], '#8a5a2b');
  circle(ctx, gx - 2, gy - 27, 4.5, '#ffd166');

  // fireflies + grass tufts
  const ff = seeded(31);
  for (let i = 0; i < 16; i++) circle(ctx, 20 + ff() * 520, 300 + ff() * 100, 2, 'rgba(255,240,160,0.85)');
  ctx.strokeStyle = '#2e9e5b';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  const gr = seeded(37);
  for (let i = 0; i < 30; i++) {
    const x = 10 + gr() * 540, y = 356 + gr() * 56;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 10);
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x + 7, y - 9);
    ctx.stroke();
  }
}

export const campScene = {
  id: 'camp',
  title: 'Mountain Camp',
  difficulty: 'Tricky',
  blurb: 'Firelight, a watchful owl and a sky full of stars. Seven changes by moonlight.',
  time: 150,
  hints: 3,
  paint: paintCamp,
  diffs: [
    { id: 'constellation', x: 158, y: 76, r: 30, label: 'a star fell out of the dipper' },
    { id: 'owl', x: 452, y: 122, r: 36, label: 'the owl fell asleep' },
    { id: 'snowpine', x: 508, y: 262, r: 40, label: 'the snowy pine lost its snow' },
    { id: 'tentdoor', x: 176, y: 322, r: 38, label: 'the tent door changed colour' },
    { id: 'marshmallow', x: 360, y: 338, r: 34, label: 'the marshmallow stick vanished' },
    { id: 'mug', x: 404, y: 378, r: 28, label: 'the mug changed colour' },
    { id: 'sign', x: 66, y: 350, r: 40, label: 'the signpost points the other way' },
  ],
};
