// scenes.js — the campaign: six hand-painted scenes in rising difficulty.
// 5 differences at the harbor, up to 9 in the observatory; clocks shrink as
// the pictures get busier, so the hunt stays tense after the easy finds.
import { harborScene, marketScene, campScene } from './scenes-outdoor.js';
import { bakeryScene, reefScene, observatoryScene } from './scenes-indoor.js';

export const SCENES = [
  harborScene,       // 5 diffs, 2:00 — learn the ropes
  bakeryScene,       // 6 diffs, 2:10 — warm and readable
  marketScene,       // 7 diffs, 2:30 — busy night glow
  campScene,         // 7 diffs, 2:30 — dark sky, small details
  reefScene,         // 8 diffs, 2:50 — everything moves (it doesn't, but feels like it)
  observatoryScene,  // 9 diffs, 3:10 — the sharpest-eyes finale
];

export const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

export function sceneAt(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}
