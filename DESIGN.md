# Kelp Shepherd: design

A 3D browser game seen from above. A diver herds glowing seahorses through a kelp forest into three pens before the tide turns, while a moray hunts the strays. This describes the finished game (stage 3 of 3).

## Overview

One idea carries the look: **warm light in cold water**. Anything the player wants is amber and glows (seahorses, open pens, the diver's lantern, the meters). The sea is teal, dim and textured. Each danger has its own colour: rose for the moray, orange-red for the crab, violet for jellyfish. Air is pale blue. A finished pen turns sea green. The game draws the world, and the platform kit draws every screen and read-out.

| Part | Source |
| --- | --- |
| Rules of a run, camera, controls, read-outs, end texts | `src/game/index.ts` |
| Positions, tuning numbers (`RULES`), difficulty (`Water`), height of the seabed | `src/game/layout.ts` |
| Seabed, rock, coral, kelp, light, fog, environment, quality settings | `src/game/world.ts` |
| Anemones, urchins, starfish, shells | `src/game/reef.ts` |
| Fish shoals and the manta | `src/game/life.ts` |
| Pens / seahorses / moray / diver | `src/game/pens.ts`, `flock.ts`, `eel.ts`, `diver.ts` |
| Jellyfish / crab / air vents | `src/game/jelly.ts`, `crab.ts`, `vents.ts` |
| Rings of light and ground shadows | `src/game/effects.ts` |
| Caustics, sway, thinning kelp over the diver and the moray | `src/game/shading.ts` |
| Textures and geometry made in code | `src/game/textures.ts`, `shapes.ts` |
| Bloom, colour grade, vignette, water bend, ripples, bite flush | `src/game/lens.ts` |
| Edge arrows, labels and rising words | `src/game/overlay.ts` |
| Small points of light: bubbles, plankton, sparks, silt | `src/game/particles.ts` |
| Sound | `src/game/audio.ts` |

## The run

| Part | Begins | What is new |
| --- | --- | --- |
| Slack water | Start | Only the west pen is lit. Ten seahorses near it. The moray stays in until four are penned or 40 s pass |
| The ebb | First pen full | Other two pens light, ten more seahorses to the east, jellyfish drift in |
| The race | 14 penned, or two or fewer loose | Last ten come in by the den. A crab from 12 penned, more jellyfish from 16. The moray speeds up with every seahorse penned |
| The turn | All three pens full | Hold every net shut for 35 s while the moray rams them. The hold waits while a net is open, and the reseal clock runs instead |

Losing: out of air, the tide clock at zero, or fewer than 24 seahorses left.

### Mechanics and how they meet

- **Herding.** Seahorses back away from the diver. The chime calls the nearest four for 5.5 s. The lantern calls everything within 11 m for as long as it is held, but slows the diver, burns air 3.2 times as fast and draws the moray.
- **Air.** One tank is the diver's health. It runs down all the time, a kick costs a little, bites and stings cost more. Four vents fill it, and each runs dry and rests 34 s. Seahorses in the bubbles are hidden from the moray.
- **Together.** Seahorses penned within 4.5 s of each other hold the tide longer and score more, so one big, slow, risky herd beats many small ones.
- **Moray.** Hunts strays, carries them home at 3.3 m/s (half the diver's speed, so it can be caught), then rests about 17 s. It can be flared or kicked into letting go. A kick into it as it coils breaks the strike and gives a flare back. If its strike meets a jellyfish it is stunned.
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
| Moray's lights / eyes | `#ff5f78` / `#d6ff3a` | `eel.ts` |
| Jellyfish bell / reach ring | `#c8b4ff` / `#a884ff` | `jelly.ts` |
| Crab shell | `#ff6a4a` | `crab.ts` |
| Vent pool / edge | `#58d8ff` / `#7fe6ff` | `vents.ts` |
| Fish shoals (never amber) | `#9fd8e6` `#5f8fe8` `#b9a6e8` `#8fe0c4` | `life.ts` |
| Label plate | `rgba(2, 16, 22, 0.8)` | `overlay.ts` |
| Labels: pen / full pen / moray / crab / air / seahorse arrow | `#ffc873` / `#7ff2cf` / `#ff8f9b` / `#ffa07f` / `#93e6ff` / `#ffe3a8` | `overlay.ts` |

Label contrast on the plate, computed with pure white behind it (worse than the sea ever gets): pen 7.0, full pen 7.9, moray 4.9, crab 5.4, air 7.6 to 1.

Colour is never the only signal: labels say "Pen 2/8", "Moray about to strike" and "Crab cutting the net 74%", each opponent has its own sound, and a full pen draws its net across the mouth.

## Typography

Screens and read-outs use the kit's own type (`src/platform/shell.css`), which the game does not set. Labels and rising words in the world use one face and weight: `600 ui-sans-serif, system-ui`, 15px on a wide view and 13px on a phone, on a rounded dark plate 23px or 21px tall.

## Layout

The camera stands 24 m from the diver at a pitch the player can move between 0.84 and 1.34 radians. On a view narrower than 1.15:1 it stands up to 1.5 times further off, so an upright phone still shows the sea to either side. Behind a menu it drops lower, and on a wide view the diver moves right, clear of the panel.

Everything drawn on the HUD canvas is placed from `kit.hud.layout()` each frame, inside `free` with a margin of 20px (wide) or 12px (phone). Labels slide along their edge until they are clear of one another; one that cannot fit is left out. Rising words are placed first and dropped if they would leave the free area. The objective is kept to 20 characters, short enough for one line on an upright phone.

## Elevation and light

- **Light.** One sun casts shadows and follows the diver in whole steps of its shadow map, so edges do not crawl. The diver carries a point light and a beam. One lamp serves whichever pen is nearest, another the nearest vent, another the herd. Lamps hang above what they stand for, so nothing beside them burns to white.
- **On the ground.** Every animal, rock, coral and pen post also has a soft dark patch under it, laid on the slope of the sand. It is stronger at low quality, where shadows are off.
- **Air and water.** Exponential fog, moving caustics, plankton, shafts of light that fade as the camera nears them. As the tide turns the kelp lies over, the picture cools to violet and silt streams past.
- **Reflections.** `scene.environment` is a small sea scene made in code, so every surface shares one sky.
- **Picture.** Bloom on bright things, then one pass: fuller colour, bluer shadows, darker corners, a slow bend, and ripples from a chime, a flare or a blow.

Forms are round and weathered; only the pens are regular.

### Quality

| | High | Medium | Low |
| --- | --- | --- | --- |
| Shadow map | 2048 | 1024 | None |
| Kelp, grass and fish drawn | 100% | 70% | 45% |
| Bloom and picture pass | Yes, smoothed | Yes | No |
| Triangles in one title view | 1.13 million | 1.01 million | 0.51 million |

Post-processing buffers are exactly the size of the drawing buffer. The chain is rebuilt when smoothing changes and freed at low quality. The setting can be changed during a run. Growth is set out in squares of the seabed, so squares out of view are not drawn.

## Components

- **Pen**: ring of posts and net, radius 5 m, mouth facing the middle of the cove. States: waiting (dark, shut), open, filling (brighter), full (net drawn, sea green), struck (shakes, rose).
- **Rings** (`makeRing`): one bright line with a faint haze inside. Amber for the chime (13 m), beaded amber for the lantern (11 m), white for the flare (11 m), beaded rose round a coiling moray, violet when it is stung, green from a pen that fills.
- **Moray**: two rows of rose lights down its back that brighten as it coils. Kelp thins over it, but less than over the diver.
- **Meters**: Air, Chime, Flares. **Counters**: Tide turns, Can lose, Score. Once the tide is turning, Hold for takes the place of Tide turns, and Reseal in shows beside it while a net is open.
- **Edge arrow**: pens, moray, crab and the nearest vent that has not run dry (when air is under 62%) with words, seahorses without.
- **Rising words**: what each act was worth, for 1.5 s.
- **Lessons**: said once a run, one at a time, only when nothing urgent is showing. A lesson or warning that asks for a chime, lantern, kick or flare names the key, button or touch control of the device in use.
- **Reduced motion**: no camera shake, roll, zoom, water bend, ripples, blinking, throbbing or held blows. A flare and a pen that lights or fills throw no flash of light on the scene; their rings and sparks still show.

## Sound

Everything is made from oscillators and noise and goes through one limiter to `kit.audio.out`.

- **Bed**: deep water, surge, four slow chords, and a plucked tune whose notes come in one by one as the pens fill and drop out as the moray closes in. A bass note marks each chord. A whale calls now and then.
- **Pressure**: a drum joins and quickens as the run builds; two low notes beat against each other when the moray is near; a heartbeat when air is low.
- **Events**: 32 sounds, one for each act and danger. Those that happen somewhere are heard from that side, and quieter from far off.

## Do and don't

- Take positions and numbers from `layout.ts`; put anything on the ground with `seabed(x, z)`.
- Give new surfaces a map and a bump from `textures.ts` and pass the material through `sea()`.
- Set out anything repeated with `place()` in `world.ts`, and put a patch under it.
- Keep amber for what the player wants. Give a new danger its own colour, sound and answer.
- Set shader values through typed uniform objects, never `material.uniforms`.
- Do not take out the normal guard at the head of `shading.ts`. Without it, one bad pixel floods the picture with white through the bloom.

## Install, preview, rebuild

`npm install`, then `npm run build`, then `npx vite preview` to see `dist/`. `npm run dev` runs from source.

## Validation of stage 3

Browser: headless Chromium with a software GPU. "Scripted player" means a program that sent real key, touch or controller events through the kit's own input and frame loop, sped up, with drawing off.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed; 21 files clean |
| `npx tsc --noEmit` | Passed, no errors |
| Export in `dist/`, drawn in full, under a sub-path, at 1280x720 (keys), 390x844 and 844x390 (touch) | Starts, chime answers, pauses, returns to title; no page errors; it loads only its own three files |
| Scripted player, Steady, 6 runs on each of keyboard, touch upright, touch on its side, controller | Won 1, 3, 0 and 2, in 211 to 330 s; losses at 134 to 347 s |
| Scripted player, Gentle | Won 6 of 6 on keyboard, 1 of 2 on each of the others |
| Scripted player, Fierce, keyboard | Won 0 of 6; the best reached 95% |
| Doing nothing | Lost at 100 s (Steady, Gentle) and 80 s (Fierce) |
| Progress and numbers in every run | Progress never fell; no invalid numbers |
| Pause on each input | The menu showed and the tide clock stopped |
| Read-outs, 7,103 samples across the three layouts | Nothing the game drew touched a kit piece, the edge of the view, or a menu |
| Title view at 12 angles, wide and phone on its side | Brightest block 144 of 255 (before: 255) |
| Scene count | 351 lit meshes, all textured; environment, fog and shadows on; 8 lights |
| Sound rendered to a buffer and measured | Bed from -20 dB (opening) to -14 dB (last stand); highest peak 0.79 with six loud sounds at once, so it does not clip |
| Frame cost against stage 2, same software GPU, 1280x720 | 382 / 391 / 420 ms against 382 / 408 / 422 ms in three scenes |
| Design probe (`taste.mjs`) at 320, 390, 1440 | 14 of 16 passed; see findings |

### Revision checks

Each reported defect was reproduced in the build before the change, then run again after it. Same browser; the game was set to the reported state through a scratch build that is not delivered.

| Check | Before | After |
| --- | --- | --- |
| Main buffer, 390x844 at 2x, High (drawing buffer 780x1688) | 1560x3376, 4 samples | 780x1688, 4 samples |
| The same after switching to Medium (585x1266) | 1170x2532, 4 samples | No multisampled buffer |
| High to Medium and back four times | - | Textures and shaders in memory did not grow |
| Flare with Reduce motion, mean green in the first frame | 112 to 141 | 112 to 115, from the ring and sparks |
| Pen fills with Reduce motion, its lamp in the first frame | 23 to 109 | Stays at 23 |
| Herded seahorse crossing an open mouth, 24 starts at 30 / 20 frames a second | 7 / 15 thrown back | None |
| Low air, 3.3 m from a vent at 19% | No Air marker | "Air 3 m"; gone once the vent is dry |
| Net opened during the hold | "Tide turns" | "Reseal in", gone when shut |
| Kick and flare hints on keyboard, touch, controller | Named no control | Name the control |
| Read-outs with that extra counter at 1280x720, 390x844, 844x390 | - | No overlap, nothing off view |
| Scripted keyboard, 5 full runs and 3 begun at the hold | - | No errors, progress never fell; the 3 holds were won |

The five full runs, played by a simpler script than the one above, were all lost (6 to 16 penned). They check that a run is sound, not its balance.

### Better Interface coverage

| Domain | Status |
| --- | --- |
| Accessibility | Checked: controls named, targets, reduced motion in source. Not verified: screen reader, tab order, 200% zoom |
| Layout | Checked at the sizes above |
| Writing | Checked: prompts name the control of the device in use; each loss says why |
| Typography | Checked by the probe |
| Colors | Title panel checked by the probe; labels computed on their plate |
| UI | Checked: waiting, open, full, charging, warning, struck and end states |

### Findings

- Fixed, high: some title and end views turned white. Rock geometry has points with no normal; the light there was not a number and the bloom spread it (`src/game/shading.ts:9`).
- Fixed, high: a keyboard player swimming straight at a rock stopped dead, and could run out of air there. The diver now slides round (`src/game/index.ts`, `swim`).
- Fixed, high: the moray got home and came back too fast to answer, and most losses were to it alone (`src/game/layout.ts:69`).
- Fixed, medium: the lantern and pens burned nearby seahorses to white (`src/game/diver.ts`, `src/game/pens.ts:51`).
- Fixed, medium: the moray could not be seen in kelp (`src/game/eel.ts`, `src/game/shading.ts:71`).
- Fixed, medium: labels had an outline only, and were weak over bright sand (`src/game/overlay.ts:35`).
- Fixed, medium: sound had no limiter (`src/game/audio.ts:45`).
- Fixed, low: animals' shaders were built when they first came out, which can stall a frame (`src/game/index.ts`, end of `setup`).
- Fixed, high: post-processing buffers were twice the size they should be on a 2x screen, and kept their smoothing at Medium (`src/game/lens.ts`, `render`).
- Fixed, high: a flare, and a pen lighting or filling, flashed the scene with Reduce motion on (`src/game/index.ts`, `tools`; `src/game/pens.ts`, `update`).
- Fixed, medium: at 30 frames a second a pen could throw back a seahorse in its open mouth (`src/game/pens.ts`, `netPush`).
- Fixed, medium: the Air marker left out vents that still gave air, and the reseal deadline was called another turn of the tide (`src/game/index.ts`, `readouts`).
- Fixed, low: hints asked for a kick or a flare without naming the control (`src/game/index.ts`).
- Open, platform file: `index.html` has no favicon, description, `og:title` or `og:image`, and its title is "Game" until the kit sets it. The brief forbids editing it.
- Open, platform file: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Limitations

- **30 frames a second was not measured.** No real GPU was available. A frame in play at 1280x720 is about 1.02 million triangles in about 330 draw calls. The kit lowers the resolution if the rate stays low.
- Balance was tuned with scripted players, not people. Fierce was not won on the final numbers.
- Sound was measured, not listened to.
- Touch and controller were emulated. No physical phone or controller was used, and Safari and Firefox were not run.
- A tap shorter than one frame can be missed by the kit's touch buttons. It showed only at the software GPU's two or three frames a second.
- `dist/` is committed for hosting; the publisher rebuilds from `src/game` and ignores it.
