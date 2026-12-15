// game.js — pure hunt logic: timer, scoring, streaks, hints, penalties.
// No DOM here; main.js feeds it clicks and clock ticks and renders the result.
import { SCENES, sceneAt } from './scenes.js';

export const WRONG_TIME_PENALTY = 5;   // seconds
export const WRONG_SCORE_PENALTY = 50;
export const HINT_SCORE_COST = 150;
export const FIND_POINTS = 100;
export const STREAK_BONUS = 25;        // extra per chained find
export const TIME_BONUS_PER_SECOND = 10;

export class SpotGame {
  constructor() {
    this.sceneIndex = 0;
    this.totalScore = 0;
    this.cleared = new Set(); // scene indexes finished at least once
    this.bestStars = new Map();
    this.startScene(0);
  }

  get scene() {
    return sceneAt(this.sceneIndex);
  }

  startScene(index) {
    this.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, index));
    const scene = this.scene;
    this.found = new Set();
    this.foundAt = new Map(); // diff id -> timestamp, for the marker pop-in
    this.wrongMarks = [];     // {x, y, at} fading red crosses
    this.streak = 0;
    this.mistakes = 0;
    this.hintsLeft = scene.hints;
    this.hintsUsed = 0;
    this.timeLeft = scene.time;
    this.sceneScore = 0;
    this.status = 'playing'; // playing | paused | won | lost
    this.hintTarget = null;  // {diff, until}
    this.lastTickSecond = Math.ceil(this.timeLeft);
    this.winBonus = 0;
  }

  remaining() {
    return this.scene.diffs.length - this.found.size;
  }

  foundCount() {
    return this.found.size;
  }

  isFound(diffId) {
    return this.found.has(diffId);
  }

  // Advance the clock. Returns 'tick' when a whole second passes under 11s,
  // 'lost' on the frame time runs out, otherwise null.
  tick(dtSeconds) {
    if (this.status !== 'playing') return null;
    this.timeLeft = Math.max(0, this.timeLeft - dtSeconds);
    const whole = Math.ceil(this.timeLeft);
    let event = null;
    if (whole !== this.lastTickSecond) {
      this.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) event = 'tick';
    }
    if (this.timeLeft <= 0 && this.remaining() > 0) {
      this.status = 'lost';
      event = 'lost';
    }
    return event;
  }

  // A click in scene coordinates (either panel — the twins share geometry).
  // Returns {type:'found', diff, points} | {type:'already', diff}
  //       | {type:'wrong'} | null when not playing.
  click(x, y, now) {
    if (this.status !== 'playing') return null;
    // Nearest difference whose forgiving radius contains the click wins.
    let best = null;
    let bestDist = Infinity;
    for (const diff of this.scene.diffs) {
      const d = Math.hypot(x - diff.x, y - diff.y);
      if (d <= diff.r && d < bestDist) {
        best = diff;
        bestDist = d;
      }
    }
    if (best && this.found.has(best.id)) return { type: 'already', diff: best };
    if (best) {
      this.found.add(best.id);
      this.foundAt.set(best.id, now);
      this.streak += 1;
      const points = FIND_POINTS + STREAK_BONUS * (this.streak - 1);
      this.sceneScore += points;
      this.totalScore += points;
      if (this.hintTarget && this.hintTarget.diff.id === best.id) this.hintTarget = null;
      if (this.remaining() === 0) this.winScene();
      return { type: 'found', diff: best, points, streak: this.streak };
    }
    // Wrong click: red cross, time and score penalty, streak resets.
    this.mistakes += 1;
    this.streak = 0;
    this.wrongMarks.push({ x, y, at: now });
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_TIME_PENALTY);
    const docked = Math.min(WRONG_SCORE_PENALTY, this.totalScore);
    this.totalScore -= docked;
    this.sceneScore -= docked;
    if (this.timeLeft <= 0) this.status = 'lost';
    return { type: 'wrong', docked };
  }

  // Reveal one unfound difference with a pulsing ring for a few seconds.
  useHint(now) {
    if (this.status !== 'playing' || this.hintsLeft <= 0) return null;
    const hidden = this.scene.diffs.filter((d) => !this.found.has(d.id));
    if (hidden.length === 0) return null;
    // Hint the one hiding longest in plain sight: the smallest target.
    const diff = hidden.reduce((a, b) => (b.r < a.r ? b : a));
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.streak = 0;
    const docked = Math.min(HINT_SCORE_COST, this.totalScore);
    this.totalScore -= docked;
    this.sceneScore -= docked;
    this.hintTarget = { diff, until: now + 4200 };
    return { diff, docked };
  }

  winScene() {
    this.status = 'won';
    this.winBonus = Math.round(this.timeLeft) * TIME_BONUS_PER_SECOND;
    this.sceneScore += this.winBonus;
    this.totalScore += this.winBonus;
    this.cleared.add(this.sceneIndex);
    const stars = this.stars();
    if (stars > (this.bestStars.get(this.sceneIndex) ?? 0)) {
      this.bestStars.set(this.sceneIndex, stars);
    }
  }

  // 3 stars: fast and clean. Mistakes and hints each cost shine.
  stars() {
    if (this.status !== 'won') return 0;
    const timeFrac = this.timeLeft / this.scene.time;
    let stars = 1;
    if (timeFrac > 0.25) stars += 1;
    if (timeFrac > 0.45 && this.mistakes <= 1 && this.hintsUsed === 0) stars += 1;
    else if (this.mistakes === 0 && this.hintsUsed <= 1 && timeFrac > 0.35) stars += 1;
    return Math.min(3, stars);
  }

  togglePause() {
    if (this.status === 'playing') this.status = 'paused';
    else if (this.status === 'paused') this.status = 'playing';
    return this.status;
  }

  formatTime() {
    const total = Math.ceil(this.timeLeft);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }
}
