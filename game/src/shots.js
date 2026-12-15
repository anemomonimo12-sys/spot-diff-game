// shots.js — deterministic mid-hunt states for screenshots (?shot=cover etc).
// Each preset is a real game state reached by playing: some differences found
// and ringed, several still hiding, the counter showing how many remain.
export const SHOT_PRESETS = {
  // Cover: lantern market, 3 ringed, 4 still hiding.
  cover: {
    scene: 2,
    found: ['cat', 'banner', 'steamer'],
    score: 1050,
    streak: 3,
    timeLeft: 97,
    message: 'Found it — the banner star became a heart! +150 · 4 still hiding…',
  },
  // Camp by firelight, 3 ringed, 4 still hiding.
  play: {
    scene: 3,
    found: ['constellation', 'tentdoor', 'mug'],
    score: 1425,
    streak: 2,
    timeLeft: 84,
    message: 'Found it — the mug changed colour! +125 · 4 still hiding…',
  },
  // Reef with a hint ring locked on, 4 ringed, 4 still hiding.
  hint: {
    scene: 4,
    found: ['turtle', 'fish', 'starfish', 'gem'],
    score: 1980,
    streak: 0,
    timeLeft: 112,
    hintOn: 'jelly',
    hintsLeft: 2,
    message: 'Hint: something near the top-right is not quite right…',
  },
  // Bakery cleared: the win card over the finished pair.
  win: {
    scene: 1,
    found: ['plant', 'clock', 'menu', 'jar', 'cherry', 'bunting'],
    score: 2475,
    streak: 6,
    timeLeft: 58,
    won: true,
    message: 'Every difference found. The bakery twins agree at last!',
  },
};

export function shotPresetFromUrl() {
  const name = new URLSearchParams(location.search).get('shot');
  return name && SHOT_PRESETS[name] ? { name, preset: SHOT_PRESETS[name] } : null;
}
