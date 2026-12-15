# Double Take — Spot the Difference

A complete spot-the-difference game that plays offline in a desktop browser
from its own static files. Six hand-painted scenes (every picture is drawn in
code on canvas — no image assets), two near-identical panels side by side,
and a clock that does not care about your feelings.

![Double Take](https://img.shields.io/badge/spot-the--difference-ef476f)

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## The hunt

- **6 scenes, rising difficulty** — Harbor Morning (5 differences) through
  the Cozy Bakery, Lantern Night Market and Mountain Camp (6–7), to the
  Coral Reef (8) and the Clockwork Observatory (9).
- **Click either panel** to mark a difference. Found spots get a green ring
  and check badge on both pictures; the big counter always shows how many
  are still hiding.
- **Timer pressure** — each scene has its own clock and a draining time bar;
  under 15 seconds the timer pulses and ticks.
- **Scoring** — 100 points per find, +25 for each chained streak find,
  a 10-points-per-second time bonus for finishing early.
- **Wrong clicks hurt** — a red cross, −5 seconds, −50 points, streak reset.
- **Hints behave** — 3 per scene, −150 points, a sonar ring locks onto one
  hidden difference for a few seconds.
- **Win / lose states** — star rating, confetti and scene stats on a win;
  on time-up the still-hidden differences are ringed in pink so you learn
  them before retrying.
- **Keyboard play** — arrows move a reticle, Enter marks, Tab switches
  panel; H hint, P pause, R restart, 1–6 jump to a scene, M mute.
- **Synth sound** — WebAudio pops that climb with your streak, hint chimes,
  win arpeggio. No audio files, no network requests, no libraries.

Progress (cleared scenes, best stars, sound choice) is kept in localStorage.

## Layout

- `game/index.html` + `game/style.css` — page chrome and HUD
- `game/src/scenes-outdoor.js`, `game/src/scenes-indoor.js` — the six painted
  scenes and their difference tables
- `game/src/shapes.js` — shared canvas drawing primitives
- `game/src/game.js` — hunt rules: timer, scoring, streaks, hints, penalties
- `game/src/render.js` — panel rendering: markers, hint pulse, confetti
- `game/src/audio.js` — tiny WebAudio synth
- `game/src/shots.js` — deterministic mid-hunt states for screenshots
  (`?shot=cover|play|hint|win`)
- `game/src/main.js` — DOM wiring, input, frame loop, overlays
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — four real renders of the game (first by name is the cover)

## License

MIT — see `LICENSE`.
