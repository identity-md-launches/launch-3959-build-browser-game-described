# Kelp Shepherd: design

A 3D browser game seen from above. A diver herds glowing seahorses through a kelp forest into three pens before the tide turns, while a moray hunts the strays. This describes stage 1 of 3 as built: the world and the core loop.

## Overview

One idea carries the look: **warm light in cold water**. Anything the player wants is amber and glows (seahorses, open pens, the diver's lantern, the meters). The sea is teal and dim. Danger is rose. A finished pen turns sea green. The game draws the world, and the platform kit draws every screen and read-out.

| Part | Source |
| --- | --- |
| Rules of a run, camera, controls, read-outs, end texts | `src/game/index.ts` |
| Positions, tuning numbers (`RULES`), height of the seabed | `src/game/layout.ts` |
| Seabed, rock, coral, kelp, light, fog, environment | `src/game/world.ts` |
| Pens / seahorses / moray / diver | `src/game/pens.ts`, `flock.ts`, `eel.ts`, `diver.ts` |
| Caustics, sway, thinning kelp over the diver | `src/game/shading.ts` |
| Textures and geometry made in code | `src/game/textures.ts`, `shapes.ts` |
| Bloom, vignette, water bend, bite flush | `src/game/lens.ts` |
| Edge arrows and labels | `src/game/overlay.ts` |
| Sound | `src/game/audio.ts` |

## Colors

Kit theme (`gameDefinition.theme` in `index.ts`): accent `#ffc05c`, ink `#eaf6f0`, surface `#04181f`.

| Job | Value | Where |
| --- | --- | --- |
| Water and fog, slack tide / turned tide | `#07323f` / `#1a2348` | `world.ts` |
| Open pen lantern / full pen lantern | `#ffb14a` / `#4ff0c0` | `pens.ts` |
| Seahorses | `#ffb23e` `#ff8a4a` `#ffd36a` `#ff6f7d` | `flock.ts` |
| Diver suit / trim and fins / tanks | `#27404c` / `#f0803a` / `#f2c33c` | `diver.ts` |
| Moray's strike warning ring | `#ff5468` | `index.ts` |
| Labels: pen / moray / seahorse arrow | `#ffc873` / `#ff8f9b` / `#ffe3a8` | `overlay.ts` |

Colour is never the only signal: labels say "Pen 2/6" and "Moray about to strike", the moray hisses as it coils, and a full pen draws its net across the mouth.

## Typography

Screens and read-outs use the kit's own type (`src/platform/shell.css`), which the game does not set. Labels in the world use one face and weight: `600 ui-sans-serif, system-ui`, 15px on a wide view and 13px on a phone, with a dark outline of 3.5px.

## Layout

The camera stands 24 m from the diver at a pitch the player can move between 0.84 and 1.34 radians. On a view narrower than 1.15:1 it stands up to 1.5 times further off, so an upright phone still shows the sea to either side. Behind a menu it drops lower, and on a wide view the diver moves right, clear of the panel.

Everything drawn on the HUD canvas is placed from `kit.hud.layout()` each frame, inside `free` with a margin of 20px (wide) or 12px (phone). Labels slide along their edge until they are clear of one another; one that cannot fit is left out.

## Elevation and shapes

Depth comes from light: one shadow-casting sun that follows the diver, fog, moving caustics, and a pool of light under each seahorse. Forms are round and weathered; only the pens are regular. Kelp between the camera and the diver thins to a dither instead of hiding them.

## Components

- **Pen**: ring of posts and net, radius 5 m, with a lantern each side of a mouth that faces the middle of the cove. States: open, filling (brighter), full (net drawn, sea green).
- **Rings**: amber for the chime (13 m), white for the flare (11 m), rose round a coiling moray.
- **Meters**: Air, Chime, Flares. **Counters**: Tide turns, Can lose, Score.
- **Edge arrow**: pens and moray with words, seahorses without.
- **Reduced motion**: no camera shake, water bend, blinking or throbbing; flashes are dimmed.

## Do and don't

- Take positions and numbers from `layout.ts`; put anything on the ground with `seabed(x, z)`.
- Give new surfaces a map and a bump from `textures.ts` and pass the material through `sea()`.
- Keep amber for what the player wants and rose for the moray.
- Set shader values through typed uniform objects, never `material.uniforms`.

## Validation of stage 1

Scope: title, play, pause, controls and end screens of the production export, plus the run itself. Browser: headless Chromium with a software GPU.

| Check | Result |
| --- | --- |
| `npm run build` (publisher's source check, then Vite) | Passed; 15 files clean |
| `npx tsc --noEmit` | Passed, no errors |
| Doing nothing, simulated at 30 steps a second | Lost at 100 s ("The tide has turned"); also seen in the export |
| Scripted players that chime and lead | Won in 135 s and 182 s; lost others at 100 to 258 s |
| Progress during every simulated run | Never went down; no invalid numbers |
| Look, move and kick through `InputState` | Turn, pitch, forward after a turn and kick all correct |
| Hovering next to the moray | Bitten to zero health: "Out of air" |
| Kicking the moray while it carries a seahorse | Seahorse released and counted as saved |
| `start()` called again and again on one page | Fresh run each time |
| Export at 390x844 and 740x360 (touch), 1000x620 | No page errors or failed requests; labels clear of the kit's pieces |
| Design probe (`taste.mjs`) at 320, 390, 1440 | 14 of 16 passed; see findings |

The probe timed out on the software GPU, so it ran through a wrapper that turned off WebGL drawing and stopped the frame loop. It measured the page around the canvas, not the 3D picture.

### Better Interface coverage

| Domain | Status |
| --- | --- |
| Accessibility | Checked: controls named, 44px targets, reduced motion in source. Not verified: screen reader, tab order, 200% zoom |
| Layout | Checked at the sizes above |
| Writing | Checked: verbs on buttons, prompts name the control of the device in use |
| Typography | Checked by the probe |
| Colors | Checked by the probe on the title panel. Not verified: contrast of labels over the moving sea |
| UI | Checked: open, full, charging, warning and end states |

### Findings

- Fixed, medium: the objective wrapped to three lines on a phone; shortened (`src/game/index.ts`, `readouts`).
- Fixed, medium: seahorses in view near an edge also had an arrow (`src/game/overlay.ts`).
- Fixed, medium: glow bleached the seahorses and rock colours were garish (`flock.ts`, `textures.ts`).
- Fixed, medium: the moray could bite again too soon (`src/game/eel.ts`, `settle`).
- Open, platform file: `index.html` has no favicon, description, `og:title` or `og:image`, and the title is "Game" until the kit sets it. The brief forbids editing it.
- Open, platform file: the kit's panel has both a border and a shadow (`src/platform/shell.css`).

### Limitations

- Frame rate was not measured on a real GPU. A frame at 320x180 submitted 740,464 triangles in 174 draw calls, shadows included.
- Sound was built and ran without errors, but nobody listened to it.
- Touch was emulated and controller input was simulated through `InputState`. No physical phone or controller was used, and Safari and Firefox were not run.
- `dist/` is committed for hosting; the publisher rebuilds from `src/game` and ignores it.
