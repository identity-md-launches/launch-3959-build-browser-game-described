# Kelp Shepherd: design

A 3D browser game seen from above. A diver herds glowing seahorses through a kelp forest into three pens before the tide turns, while a moray hunts the strays. This describes stage 2 of 3 as built: the whole run, its mechanics and its opponents.

## Overview

One idea carries the look: **warm light in cold water**. Anything the player wants is amber and glows (seahorses, open pens, the diver's lantern, the meters). The sea is teal and dim. Each danger has its own colour: rose for the moray, orange-red for the crab, violet for jellyfish. Air is pale blue. A finished pen turns sea green. The game draws the world, and the platform kit draws every screen and read-out.

| Part | Source |
| --- | --- |
| Rules of a run, camera, controls, read-outs, end texts | `src/game/index.ts` |
| Positions, tuning numbers (`RULES`), difficulty (`Water`), height of the seabed | `src/game/layout.ts` |
| Seabed, rock, coral, kelp, light, fog, environment | `src/game/world.ts` |
| Pens / seahorses / moray / diver | `src/game/pens.ts`, `flock.ts`, `eel.ts`, `diver.ts` |
| Jellyfish / crab / air vents | `src/game/jelly.ts`, `crab.ts`, `vents.ts` |
| Caustics, sway, thinning kelp over the diver | `src/game/shading.ts` |
| Textures and geometry made in code | `src/game/textures.ts`, `shapes.ts` |
| Bloom, vignette, water bend, bite flush, tide grade | `src/game/lens.ts` |
| Edge arrows, labels and rising words | `src/game/overlay.ts` |
| Sound | `src/game/audio.ts` |

## The run

| Part | Begins | What is new |
| --- | --- | --- |
| Slack water | Start | Only the west pen is lit. Ten seahorses near it. The moray stays in until four are penned or 40 s pass |
| The ebb | First pen full | Other two pens light, ten more seahorses to the east, jellyfish drift in |
| The race | 14 penned, or two or fewer loose | Last ten come in by the den. A crab from 12 penned, more jellyfish from 16. The moray speeds up with every seahorse penned |
| The turn | All three pens full | Hold every net shut for 35 s while the moray rams them. The hold waits while a net is open, and a last tide clock runs instead |

Losing: out of air, the tide clock at zero, or fewer than 24 seahorses left.

### Mechanics and how they meet

- **Herding.** Seahorses back away from the diver. The chime calls the nearest four for 5.5 s. The lantern calls everything within 11 m for as long as it is held, but slows the diver, burns air 3.2 times as fast and draws the moray.
- **Air.** One tank is the diver's health. It runs down all the time, a kick costs a little, bites and stings cost more. Four vents fill it, and each runs dry and rests 34 s. Seahorses in the bubbles are hidden from the moray.
- **Together.** Seahorses penned within 4.5 s of each other hold the tide longer and score more, so one big, slow, risky herd beats many small ones.
- **Moray.** Hunts strays, carries them off, and can be flared or kicked into letting go. A kick into it as it coils breaks the strike and gives a flare back. If its strike meets a jellyfish it is stunned.
- **Jellyfish.** Do not hunt. They sting the diver and leave seahorses numb, which the moray prefers. A kick shoves them; a flare makes them sting 1.9 times further.
- **Crab.** Walks to a full pen and cuts the net. Ignores flares; only a kick moves it. An opened pen lets two out.

### Water (difficulty)

| | Steady (default) | Gentle | Fierce |
| --- | --- | --- | --- |
| Tide held per seahorse | 8 s | 13 s | 6 s |
| Tank | 105 s | 160 s | 80 s |
| Moray's speed | 0.95 | 0.8 | 1.12 |
| Jellyfish, early / late | 3 / 5 | 2 / 3 | 5 / 8 |
| Crab's cut / rest | 10 / 26 s | 16 / 45 s | 8 / 20 s |
| Rams to open a net | 2 | 3 | 2 |
| Score | x1 | x0.7 | x1.5 |

## Colors

Kit theme (`gameDefinition.theme` in `index.ts`): accent `#ffc05c`, ink `#eaf6f0`, surface `#04181f`.

| Job | Value | Where |
| --- | --- | --- |
| Water and fog, slack tide / turned tide | `#07323f` / `#1a2348` | `world.ts` |
| Pen lantern: waiting / open / full / struck | `#2a6a7a` / `#ffb14a` / `#4ff0c0` / `#ff5468` | `pens.ts` |
| Seahorses / numb seahorse | `#ffb23e` `#ff8a4a` `#ffd36a` `#ff6f7d` / `#6a4cd0` | `flock.ts` |
| Diver suit / trim and fins / tanks | `#27404c` / `#f0803a` / `#f2c33c` | `diver.ts` |
| Jellyfish bell / reach ring | `#c8b4ff` / `#a884ff` | `jelly.ts` |
| Crab shell | `#ff6a4a` | `crab.ts` |
| Vent pool / edge | `#58d8ff` / `#7fe6ff` | `vents.ts` |
| Moray's strike warning ring | `#ff5468` | `index.ts` |
| Labels: pen / full pen / moray / crab / air / seahorse | `#ffc873` / `#7ff2cf` / `#ff8f9b` / `#ffa07f` / `#93e6ff` / `#ffe3a8` | `overlay.ts` |

Colour is never the only signal: labels say "Pen 2/8", "Moray about to strike" and "Crab cutting the net 74%", each opponent has its own sound, and a full pen draws its net across the mouth.

## Typography

Screens and read-outs use the kit's own type (`src/platform/shell.css`), which the game does not set. Labels and rising words in the world use one face and weight: `600 ui-sans-serif, system-ui`, 15px on a wide view and 13px on a phone, with a dark outline of 3.5px.

## Layout

The camera stands 24 m from the diver at a pitch the player can move between 0.84 and 1.34 radians. On a view narrower than 1.15:1 it stands up to 1.5 times further off, so an upright phone still shows the sea to either side. Behind a menu it drops lower, and on a wide view the diver moves right, clear of the panel.

Everything drawn on the HUD canvas is placed from `kit.hud.layout()` each frame, inside `free` with a margin of 20px (wide) or 12px (phone). Labels slide along their edge until they are clear of one another; one that cannot fit is left out. Rising words are placed first and dropped if they would leave the free area. The objective is kept to 20 characters, short enough for one line on an upright phone.

## Elevation and shapes

Depth comes from light: one shadow-casting sun that follows the diver, fog, moving caustics, and a pool of light under each seahorse and jellyfish. Forms are round and weathered; only the pens are regular. Kelp between the camera and the diver thins to a dither instead of hiding them. As the tide turns the kelp lies over, the picture cools to violet and silt streams past.

## Components

- **Pen**: ring of posts and net, radius 5 m, mouth facing the middle of the cove. States: waiting (dark, shut), open, filling (brighter), full (net drawn, sea green), struck (shakes, rose).
- **Rings**: amber for the chime (13 m) and lantern (11 m), white for the flare (11 m), rose round a coiling moray, violet for a jellyfish's reach, blue for a vent's bubbles, green from a pen that fills.
- **Meters**: Air, Chime, Flares. **Counters**: Tide turns, Can lose, Score, and Hold for while the tide turns.
- **Edge arrow**: pens, moray, crab and the nearest vent (when air is under 62%) with words, seahorses without.
- **Rising words**: what each act was worth, for 1.5 s.
- **Lessons**: said once a run, one at a time, only when nothing urgent is showing.
- **Reduced motion**: no camera shake, roll, zoom, water bend, blinking, throbbing or held blows; flashes are dimmed.

## Do and don't

- Take positions and numbers from `layout.ts`; put anything on the ground with `seabed(x, z)`.
- Give new surfaces a map and a bump from `textures.ts` and pass the material through `sea()`.
- Keep amber for what the player wants. Give a new danger its own colour, sound and answer.
- Set shader values through typed uniform objects, never `material.uniforms`.

## Install, preview, rebuild

`npm install`, then `npm run build`, then `npx vite preview` to see `dist/`. `npm run dev` runs from source.

## Validation of stage 2

Browser: headless Chromium with a software GPU. Scripted players ran the real rules with drawing and sound stubbed, at 30 steps a second.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed; 18 files clean |
| `npx tsc --noEmit` | Passed, no errors |
| 26 checks of single mechanics (each claim above that can be stepped) | All passed |
| Careful scripted player, Steady | Won 4 of 6, in 200 to 320 s |
| Quick but careless scripted player, Gentle | Won 2 of 2, in 217 and 305 s |
| Careful scripted player, Fierce | Won 3 of 12, in 204 to 313 s |
| Doing nothing | Lost at 100 s (Steady, Gentle) and 80 s (Fierce) |
| Progress and numbers in every simulated run | Progress never fell; no invalid numbers |
| Export at 1280x720 (keyboard), 390x844 and 844x390 (touch) | Every action changed play; end screen and Play again worked; no page errors or failed requests |
| Pictures at 960x540, 900x506, 800x450, 390x844, 844x390 | Labels clear of the kit's pieces and of each other |
| Design probe (`taste.mjs`) at 320, 390, 1440 | 14 of 16 passed; see findings |

The probe and the export checks ran with WebGL drawing turned off, because the software GPU takes seconds a frame. The pictures were drawn in full.

### Better Interface coverage

| Domain | Status |
| --- | --- |
| Accessibility | Checked: controls named, targets at least 24px, reduced motion in source. Not verified: screen reader, tab order, 200% zoom |
| Layout | Checked at the sizes above |
| Writing | Checked: prompts name the control of the device in use; each loss says why |
| Typography | Checked by the probe |
| Colors | Checked by the probe on the title panel. Not verified: contrast of labels over the moving sea |
| UI | Checked: waiting, open, full, charging, warning, struck and end states |

### Findings

- Fixed, high: the last part of a run could go on without end while a net stood open; a last tide clock now limits it (`src/game/index.ts`, `update`).
- Fixed, medium: the hold countdown kept the label "Tide turns"; it has its own counter (`src/game/index.ts`, `readouts`).
- Fixed, medium: the objective wrapped on an upright phone; shortened (`src/game/index.ts`, `readouts`).
- Fixed, medium: a seahorse called by a diver inside a pen pressed against the net; it now goes round to the mouth (`src/game/flock.ts`, `roam`).
- Fixed, medium: kicking away from a jellyfish barely moved it (`src/game/jelly.ts`, `shove`).
- Fixed, low: end screen values wrapped on a phone on its side (`src/game/index.ts`, `finish`).
- Open, platform file: `index.html` has no favicon, description, `og:title` or `og:image`, and the title is "Game" until the kit sets it. The brief forbids editing it.
- Open, platform file: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Limitations

- Frame rate was not measured on a real GPU. A frame at 1280x720 submitted about 1.13 million triangles in 157 draw calls, shadows included, against 1.07 million in 138 for stage 1.
- Balance was tuned with scripted players, not people.
- Sound was built and ran without errors, but nobody listened to it.
- Touch was emulated. No physical phone or controller was used, and Safari and Firefox were not run.
- `dist/` is committed for hosting; the publisher rebuilds from `src/game` and ignores it.
