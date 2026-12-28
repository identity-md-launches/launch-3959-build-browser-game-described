// Kelp Shepherd: seen from above, a diver herds glowing seahorses through a
// kelp forest into three pens before the tide turns, while a moray hunts the
// strays.
//
// This file is the rules of the run, which has four parts. Slack water: one pen
// is lit and the seahorses near it are easy. The ebb: the other two pens light,
// more seahorses come in, and jellyfish with them. The race: the last wave is by
// the moray's den, and a crab comes to cut the full nets. The turn: with all
// three pens full the tide swings, and the nets have to hold until it is over.
//
// The place and its numbers are in layout.ts, the cove in world.ts, the pens in
// pens.ts, the seahorses in flock.ts, the moray in eel.ts, the jellyfish in
// jelly.ts, the crab in crab.ts, the air vents in vents.ts, the diver in
// diver.ts, the fish and the manta in life.ts, what grows on the bottom in
// reef.ts, rings and ground shadows in effects.ts, sound in audio.ts, the
// picture in lens.ts and what is drawn over it in overlay.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunResult } from '../platform/kit/types';
import { createSound, type SoundName } from './audio';
import { Crab, type CrabEvents } from './crab';
import { buildDiver } from './diver';
import { makeRing, Patches, type Ring } from './effects';
import { Eel, type EelContext, type EelEvents } from './eel';
import { Flock, type FlockContext, type Horse } from './flock';
import { Jellies } from './jelly';
import { BOULDERS, FIRST_PEN, HERD_WAVES, kelpAt, NEEDED, PEN_NAMES, PEN_RADIUS, REACH, RULES, seabed, START, turnTo, WATER_OPTION, waterFor } from './layout';
import { createLens } from './lens';
import { Life } from './life';
import { clearOverlay, drawOverlay, FLOAT_TIME, type Floater, type Marker } from './overlay';
import { Particles } from './particles';
import { buildPens, type Pen } from './pens';
import { Vents } from './vents';
import { buildWorld } from './world';

const VIEW_DISTANCE = 24;
const VIEW_PITCH = 1.02;
const VIEW_ANGLE = 45;
const AMBER = '#ffc873';
const GREEN = '#7ff2cf';
const ROSE = '#ff8f9b';
const BLUE = '#93e6ff';

const clockText = (seconds: number): string => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(VIEW_ANGLE, 16 / 9, 0.5, 260);
  kit.renderer.toneMappingExposure = 1.12;
  const world = buildWorld(kit, scene);
  const pens = buildPens(kit, scene, world.uniforms);
  const diver = buildDiver(kit, scene);
  const flock = new Flock(kit, scene, world.uniforms);
  const eel = new Eel(kit, scene);
  const jellies = new Jellies(kit, scene);
  const crab = new Crab(kit, scene);
  const vents = new Vents(kit, scene, world.uniforms);
  flock.cover = (x, z) => vents.covers(x, z);
  const particles = new Particles(kit.quality === 'low' ? 500 : 1400);
  scene.add(particles.points);
  const sound = createSound(kit);
  const lens = createLens(kit, scene, camera);

  const life = new Life(kit, scene);
  const patches = new Patches(kit, scene, 64);

  // Rings that run out from the chime and the flare, and the one that closes on a coiling moray.
  const chimeRing = makeRing(scene, 0xffc873);
  const flareRing = makeRing(scene, 0xdffcff);
  const threatRing = makeRing(scene, 0xff5468, 9);
  const lureRing = makeRing(scene, 0xffa53a, 40);
  const closeRing = makeRing(scene, 0x4ff0c0);
  const gulpRing = makeRing(scene, 0xa884ff);
  const flash = new THREE.PointLight(0xe8fbff, 0, 40, 1.3);
  scene.add(flash);

  // ---- the run -------------------------------------------------------------
  const player = new THREE.Vector3(START.x, 0, START.z);
  const velocity = new THREE.Vector3();
  const kickWay = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const buffer = new THREE.Vector2();
  let facing = Math.PI;
  let turning = 0;
  let yaw = 0;
  let pitch = VIEW_PITCH;
  let shake = 0;
  let clock = 0;

  let over = false;
  let time = 0;
  let tide = RULES.tideStart as number;
  let score = 0;
  let health = 1;
  let safe = 0;
  let hurt = 0;
  let kick = 0;
  let kickRest = 0;
  let chime = 1;
  let flares: number = RULES.flareCharges;
  let ringing = 0;
  let penned = 0;
  let closed = 0;
  let rescued = 0;
  let eaten = 0;
  let warned = 0;
  let taught = 0;
  let water = waterFor({});
  let luring = 0;
  let shoved = false;
  let breathing = 0;
  let drift = 0;
  let punch = 0;
  let slow = 0;
  /** The most that have been penned at once, so nothing is paid for twice and progress never goes back. */
  let best = 0;
  let chain = 0;
  let chainFor = 0;
  let longest = 0;
  let wavesIn = 0;
  /** The tide has begun to turn: the nets have to hold. */
  let turningTide = false;
  let hold: number = RULES.hold;
  let bittenAt = -99;
  let stungAt = -99;
  let beatAt = 0;
  let gasped = false;
  let quiet = 0;
  /** Things worth saying once, said one at a time when nothing more urgent is up. */
  const lessons: string[] = [];
  const told = new Set<string>();
  const floaters: Floater[] = [];

  /** What the player is holding, so a hint can name the control it means. */
  let device: InputState['device'] = 'keyboard';
  const word = (keyboard: string, pad: string, touch: string): string => (device === 'touch' ? touch : device === 'gamepad' ? pad : keyboard);
  const kickInto = (): string => word('Press Shift to kick into it', 'Press B to kick into it', 'Tap Kick to dash into it');
  const flareOrKick = (): string => word('Press G to flare it or Shift to kick into it', 'Pull the left trigger to flare it or press B to kick into it', 'Tap Flare, or Kick to dash into it');
  /** 0 in slack water, rising to 1 over the last 40 seconds, and 1 while the nets have to hold. */
  const turn = (): number => (turningTide ? 1 : Math.min(0.85, Math.max(0, 1 - tide / 40)));

  /** Something that matters now. */
  const say = (text: string, seconds: number): void => { kit.hud.say(text, seconds); quiet = seconds; };
  /** Something to learn, once a run, when there is a moment for it. */
  const teach = (id: string, text: string): void => { if (!told.has(id)) { told.add(id); lessons.push(text); } };
  const float = (x: number, y: number, z: number, text: string, color: string): void => {
    if (floaters.length > 7) floaters.shift();
    floaters.push({ x, y, z, text, color, age: 0 });
  };
  const pay = (points: number): number => { const n = Math.round(points * water.score); score += n; return n; };

  const bring = (wave: number): void => {
    if (wave >= HERD_WAVES.length || wavesIn > wave) return;
    wavesIn = wave + 1;
    for (const h of flock.bring(wave)) particles.burst(h.x, h.y, h.z, 14, 2.5, 1.4, 0.24, 1.6, 1.1, 0.5, 0.6);
    if (wave > 0) sound.play('wave');
  };

  /** Plays a sound from where it happens: to that side, and quieter the further off it is. */
  const from = (name: SoundName, x: number, z: number, step = 0): void => {
    const dx = x - player.x;
    const dz = z - player.z;
    const side = dx * Math.cos(yaw) - dz * Math.sin(yaw);
    sound.play(name, step, Math.max(-0.8, Math.min(0.8, side / 18)), Math.max(0.35, Math.min(1, 1.15 - Math.hypot(dx, dz) / 55)));
  };

  const finish = (result: RunResult): void => {
    if (over) return;
    over = true;
    sound.play(result.won ? 'win' : 'lose');
    kit.end({
      ...result,
      results: [
        { label: 'Seahorses penned', value: `${penned}/${NEEDED}` },
        { label: 'Pens closed', value: `${closed}/${pens.list.length}` },
        { label: 'Saved from the moray', value: String(rescued) },
        { label: 'Lost to the moray', value: String(eaten) },
        { label: 'Most at once', value: String(longest) },
        { label: 'Time in the water', value: clockText(Math.floor(time)) },
      ],
    });
  };

  const events: EelEvents = {
    leaves() { from('leaves', eel.x, eel.z); if (taught < 3) { taught = 3; say('The moray is out. It goes for seahorses that stray far from you.', 5); } else if (turningTide) say('The moray is out. It wants the nets.', 3); },
    coils(atDiver, atPen) {
      from('coil', eel.x, eel.z);
      if (atPen) teach('net', `It coils in front of a net before it rams it. ${flareOrKick()}.`);
      else if (atDiver) teach('parry', `It coils before it strikes. ${kickInto()} then and it breaks off.`);
    },
    strikes() { from('strike', eel.x, eel.z); silt(eel.x, eel.z, 14); life.startle(eel.x, eel.z, 10); },
    catches(horse) {
      from('catch', horse.x, horse.z);
      particles.burst(horse.x, horse.y, horse.z, 26, 4, 0.8, 0.3, 2, 0.6, 0.4);
      say(`The moray has one. ${flareOrKick()} before it gets home.`, 4.5);
    },
    drops(horse) {
      rescued += 1;
      float(horse.x, horse.y + 1, horse.z, `Saved +${pay(75)}`, AMBER);
      from('drop', horse.x, horse.z);
      particles.burst(horse.x, horse.y, horse.z, 40, 5, 1, 0.3, 2, 1.4, 0.5, 1);
      say('It let go.', 2.5);
    },
    eats() {
      eaten += 1;
      from('eaten', eel.x, eel.z);
      const spare = RULES.herd - eaten - NEEDED;
      say(spare > 0 ? `Lost one. You can spare ${spare} more.` : spare === 0 ? 'Lost one. You cannot spare another.' : 'Too few are left.', 4.5);
    },
    bites(fromX, fromZ) {
      if (over || safe > 0) return false;
      health = Math.max(0, health - RULES.bite);
      bittenAt = time;
      float(player.x, player.y + 1.4, player.z, 'Bitten, air lost', ROSE);
      safe = 1.4;
      hurt = 1;
      const d = Math.hypot(player.x - fromX, player.z - fromZ) || 1;
      velocity.x += ((player.x - fromX) / d) * 12;
      velocity.z += ((player.z - fromZ) / d) * 12;
      shake = 0.5;
      sound.play('bite');
      particles.burst(player.x, player.y, player.z, 50, 5, 1.4, 0.3, 0.7, 1, 1.1, 3);
      return true;
    },
    parried() {
      lens.shock(player, 0.9);
      const back = flares < RULES.flareCharges;
      flares = Math.min(RULES.flareCharges, flares + 1);
      from('parry', eel.x, eel.z);
      jar(0.35);
      const n = pay(60);
      float(eel.x, 3, eel.z, back ? `Strike broken +${n}, flare back` : `Strike broken +${n}`, GREEN);
      particles.burst(eel.x, 1.6, eel.z, 46, 9, 0.7, 0.3, 0.9, 2, 1.7);
    },
    stung() {
      gulpRing.age = 0;
      gulpRing.mesh.position.set(eel.x, seabed(eel.x, eel.z) + 1, eel.z);
      from('stun', eel.x, eel.z);
      jar(0.3);
      float(eel.x, 3, eel.z, `Moray stung +${pay(90)}`, GREEN);
      particles.burst(eel.x, 1.6, eel.z, 70, 8, 1.1, 0.32, 1.1, 0.8, 2.2);
      say('It struck a jellyfish and it is stunned.', 3);
    },
    rams(pen) {
      const index = pens.list.indexOf(pen);
      pen.wear += 1;
      pen.jolt = 1;
      shake = Math.max(shake, 0.3);
      from('ram', eel.x, eel.z);
      particles.burst(eel.x, 1.5, eel.z, 40, 7, 0.9, 0.34, 1.6, 0.7, 0.6);
      silt(eel.x, eel.z, 16);
      lens.shock(player.clone().set(eel.x, 1.5, eel.z), 0.7);
      if (pen.wear >= water.rams) open(pen, index, 'rammed');
      else say(`The ${PEN_NAMES[index]} net is holding. ${pen.wear + 1 === water.rams ? 'One more ram will' : 'Two more rams will'} open it.`, 3.5);
    },
  };

  /** A cloud of sand kicked up off the bottom. */
  const silt = (x: number, z: number, amount: number): void => {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const v = 0.8 + Math.random() * 2.4;
      particles.emit({ x, y: seabed(x, z) + 0.3, z, vx: Math.cos(a) * v, vy: 0.5 + Math.random() * 0.9, vz: Math.sin(a) * v, life: 1.2 + Math.random() * 1.2, size: 0.7 + Math.random() * 0.7, r: 0.13, g: 0.13, b: 0.1, drag: 1.5 });
    }
  };

  /** A blow that lands: the view jolts and the moment hangs. */
  const jar = (amount: number): void => {
    shake = Math.max(shake, amount);
    if (!kit.reducedMotion) slow = 0.1;
  };

  /** A full pen comes open and the last two in get out. */
  const open = (pen: Pen, index: number, how: string): void => {
    pen.closed = false;
    pen.wear = 0;
    pen.jolt = 1;
    const out = flock.escape(index, pen, 2);
    pen.count -= out.length;
    penned -= out.length;
    closed -= 1;
    for (const h of out) particles.burst(h.x, h.y, h.z, 20, 4, 0.9, 0.28, 2, 1, 0.5);
    from('burst', pen.x, pen.z);
    say(`The ${PEN_NAMES[index]} pen is ${how} open and two are out. ${turningTide ? 'Herd them back in before the reseal clock runs out.' : 'Herd them back in.'}`, 5);
  };

  const crabEvents: CrabEvents = {
    sets(pen, name) { from('crab', crab.x, crab.z); say(`A crab is going for the ${name} net. ${kickInto()}. Light does not scare it.`, 5); },
    snips() {
      const near = Math.max(0, 1 - Math.hypot(crab.x - player.x, crab.z - player.z) / 40);
      if (near > 0.1) from('snip', crab.x, crab.z);
      const pen = pens.list[crab.target];
      if (pen) pen.jolt = Math.max(pen.jolt, 0.4);
      particles.burst(crab.x, 1.2, crab.z, 6, 3, 0.5, 0.2, 1.6, 1.3, 0.8);
    },
    cuts(pen) { open(pen, pens.list.indexOf(pen), 'cut'); },
    tossed() {
      from('toss', crab.x, crab.z);
      jar(0.22);
      float(crab.x, 2.4, crab.z, `Crab off +${pay(50)}`, GREEN);
      silt(crab.x, crab.z, 18);
      lens.shock(player, 0.6);
    },
  };

  const flockContext: FlockContext = {
    diverX: 0, diverZ: 0, playing: false, threat: null, currentX: 0, currentZ: 0, pens: pens.list, lure: false, jellies: jellies.list,
    stings: (x, z) => jellies.touching(x, z) !== null,
    stung(horse) {
      from('sting', horse.x, horse.z);
      particles.burst(horse.x, horse.y, horse.z, 18, 4, 0.7, 0.24, 1, 0.7, 2.1);
      teach('numb', 'A stung seahorse hangs numb. Brush against it to wake it before the moray comes.');
    },
    woke(horse) {
      sound.play('wake');
      float(horse.x, horse.y + 1, horse.z, 'Awake', AMBER);
      particles.burst(horse.x, horse.y, horse.z, 22, 4, 0.9, 0.24, 2, 1.4, 0.6, 1);
    },
    penned(horse, pen) {
      pen.count += 1;
      penned += 1;
      chain = chainFor > 0 ? chain + 1 : 1;
      chainFor = RULES.chainTime;
      longest = Math.max(longest, chain);
      if (penned > best) {
        // Each one that comes in close behind another holds the tide longer.
        best = penned;
        const together = Math.min(RULES.chainMost, chain) - 1;
        const held = water.tidePerSeahorse + together * 1.5;
        if (!turningTide) tide += held;
        const n = pay(100 + together * 30);
        float(horse.x, horse.y + 1.4, horse.z, chain > 1 ? `${chain} together +${n}, tide +${Math.round(held)} s` : `+${n}, tide +${Math.round(held)} s`, chain > 1 ? GREEN : AMBER);
      }
      from('penned', horse.x, horse.z, penned - 1);
      particles.burst(horse.x, horse.y, horse.z, 24, 4, 0.9, 0.26, 2, 1.3, 0.5, 1);
      if (pen.count < RULES.penHolds) {
        if (penned === 1) teach('together', 'Penned. Each one holds the tide back, and longer when they come in together.');
        return;
      }
      pen.closed = true;
      closed += 1;
      pen.wear = 0;
      from('closed', pen.x, pen.z);
      lens.shock(player.clone().set(pen.x, 1.5, pen.z), 0.6);
      closeRing.age = 0;
      closeRing.mesh.position.set(pen.x, seabed(pen.x, pen.z) + 0.6, pen.z);
      particles.burst(pen.x, 3, pen.z, 90, 8, 1.8, 0.3, 0.5, 2, 1.5, 1);
      if (pen.paid) { say('That net is drawn again.', 3); return; }
      pen.paid = true;
      if (!turningTide) tide += RULES.tidePerPen;
      health = Math.min(1, health + RULES.bite);
      float(pen.x, 4.6, pen.z, `Pen full +${pay(250)}, tide +${RULES.tidePerPen} s`, GREEN);
      if (closed < pens.list.length) {
        for (const p of pens.list) p.lit = true;
        if (pens.list.filter((p) => p.paid).length === 1) { sound.play('lit'); say('That pen is full. The other two are lit, and more seahorses have come in to the east.', 6); }
        else say('Two pens are full. One to go, and the moray is getting bolder.', 5);
      }
    },
  };
  const eelContext: EelContext = { diverX: 0, diverZ: 0, diverKicking: false, pace: 1, flock, pens: pens.list, jellies, awake: false, ramming: false };

  const placeCamera = (dt: number, snap: boolean, menu: boolean): void => {
    // On a narrow view, stand further off so there is as much sea to either side.
    const far = VIEW_DISTANCE * Math.min(1.5, Math.max(1, 1.15 / camera.aspect)) * (1 + drift * 0.1);
    const angleOfView = VIEW_ANGLE + (kit.reducedMotion ? 0 : punch * 6 - luring * 2.5);
    if (Math.abs(camera.fov - angleOfView) > 0.01) { camera.fov = angleOfView; camera.updateProjectionMatrix(); }
    // Behind a menu the diver sits to the right of the panel.
    const aside = menu && camera.aspect > 1.2 ? -5.5 : 0;
    const lead = menu ? 0 : 0.22;
    const x = player.x + velocity.x * lead + Math.cos(yaw) * aside;
    const z = player.z + velocity.z * lead - Math.sin(yaw) * aside;
    const k = snap ? 1 : 1 - Math.exp(-dt * 6);
    focus.x += (x - focus.x) * k;
    focus.z += (z - focus.z) * k;
    focus.y += (player.y - focus.y) * k;
    const angle = menu ? 0.62 : pitch;
    const flat = Math.cos(angle) * far;
    camera.position.set(focus.x + Math.sin(yaw) * flat, focus.y + Math.sin(angle) * far, focus.z + Math.cos(yaw) * flat);
    camera.position.y = Math.max(camera.position.y, seabed(camera.position.x, camera.position.z) + 5);
    if (shake > 0.001) {
      if (!kit.reducedMotion) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; }
      shake *= Math.max(0, 1 - dt * 7);
    }
    camera.lookAt(focus);
    // The turning tide rocks the view.
    if (drift > 0.02 && !kit.reducedMotion) camera.rotateZ(Math.sin(clock * 0.9) * 0.022 * drift);
    camera.updateMatrixWorld(true);
  };

  const ambient = (dt: number): void => {
    // Plankton all round, bubbles from the diver, silt off the moray.
    if (Math.random() < dt * 26) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 19;
      particles.emit({ x: focus.x + Math.cos(a) * r, y: 0.5 + Math.random() * 10, z: focus.z + Math.sin(a) * r, vx: flockContext.currentX * 0.8, vy: 0.08, vz: flockContext.currentZ * 0.8, life: 5, size: 0.1, r: 0.35, g: 0.75, b: 0.65 });
    }
    if (Math.sin(clock * 1.7) > 0.55 && Math.random() < dt * 22) {
      particles.emit({ x: player.x + Math.sin(facing) * 1.3 + (Math.random() - 0.5) * 0.3, y: player.y + 0.3, z: player.z + Math.cos(facing) * 1.3 + (Math.random() - 0.5) * 0.3, vx: (Math.random() - 0.5) * 0.5, vy: 1.2, vz: (Math.random() - 0.5) * 0.5, life: 2.4, size: 0.16 + Math.random() * 0.12, r: 0.5, g: 0.85, b: 0.9, lift: 1.4, drag: 0.4 });
    }
    // The turning tide carries everything small along with it.
    if (Math.random() < dt * 90 * drift) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 20;
      particles.emit({ x: focus.x + Math.cos(a) * r - flockContext.currentX * 3, y: 0.5 + Math.random() * 5, z: focus.z + Math.sin(a) * r - flockContext.currentZ * 3, vx: flockContext.currentX * 6, vy: 0.2, vz: flockContext.currentZ * 6, life: 1.6, size: 0.12 + Math.random() * 0.16, r: 0.7, g: 0.85, b: 1.4 });
    }
    // The crab's feet stir the sand as it walks.
    if (crab.mood === 'walk' && Math.random() < dt * 9) silt(crab.x + (Math.random() - 0.5) * 2, crab.z + (Math.random() - 0.5) * 2, 1);
    // Sparks from whatever is following, drawn to the lantern.
    if (luring > 0.3) for (const h of flock.horses) if (h.state === 'free' && h.called > 0 && Math.random() < dt * 5) {
      particles.emit({ x: h.x, y: h.y + 0.5, z: h.z, vx: (diver.lampAt.x - h.x) * 0.9, vy: 0.3, vz: (diver.lampAt.z - h.z) * 0.9, life: 0.9, size: 0.17, r: 2, g: 1.3, b: 0.5 });
    }
    if (eel.mood === 'stun' && Math.random() < dt * 30) particles.emit({ x: eel.x + (Math.random() - 0.5) * 1.6, y: 2 + Math.random(), z: eel.z + (Math.random() - 0.5) * 1.6, vx: 0, vy: 1, vz: 0, life: 0.5, size: 0.26, r: 1.2, g: 0.8, b: 2.4 });
    if (eel.hunting && Math.random() < dt * 14) particles.emit({ x: eel.x, y: seabed(eel.x, eel.z) + 0.4, z: eel.z, vx: (Math.random() - 0.5) * 1.4, vy: 0.5, vz: (Math.random() - 0.5) * 1.4, life: 1.6, size: 0.5, r: 0.16, g: 0.18, b: 0.12, drag: 0.8 });
  };

  const growRing = (r: Ring, dt: number, reach: number, seconds: number): void => {
    if (r.age >= 1) return;
    r.age = Math.min(1, r.age + dt / seconds);
    const eased = 1 - Math.pow(1 - r.age, 2.4);
    r.mesh.visible = r.age < 1;
    r.mesh.scale.setScalar(0.5 + eased * (reach - 0.5));
    r.opacity.value = (1 - r.age) * (kit.reducedMotion ? 0.55 : 1.3);
  };

  /** Everything that moves whether or not a run is being played. */
  const animate = (dt: number, speed: number): void => {
    clock += dt;
    ringing = Math.max(0, ringing - dt * 1.1);
    hurt = Math.max(0, hurt - dt * 1.6);
    player.y += (seabed(player.x, player.z) + 2.7 - player.y) * Math.min(1, dt * 5);
    diver.group.position.copy(player);
    diver.group.rotation.y = facing;
    diver.group.visible = !(safe > 0 && !over && !kit.reducedMotion && Math.floor(clock * 12) % 2 === 0);
    diver.update(dt, { time: clock, speed, kicking: kick > 0, ringing: Math.max(ringing, luring * 0.4), turning });
    diver.lantern.intensity = 34 + ringing * 26 + luring * 30;
    diver.lantern.distance = 18 + luring * 8;
    punch = Math.max(0, punch - dt * 3.2);
    drift += ((turningTide || turn() > 0.6 ? 1 : 0) - drift) * Math.min(1, dt * 0.8);
    lureRing.mesh.visible = luring > 0.05;
    if (lureRing.mesh.visible) {
      lureRing.mesh.position.set(player.x, seabed(player.x, player.z) + 0.6, player.z);
      lureRing.mesh.scale.setScalar(RULES.lureReach * luring * (kit.reducedMotion ? 1 : 1 + Math.sin(clock * 7) * 0.012));
      lureRing.opacity.value = luring * 0.62;
      lureRing.turn.value = kit.reducedMotion ? 0 : clock * 1.6;
    }
    growRing(closeRing, dt, PEN_RADIUS * 3, 1.4);
    growRing(gulpRing, dt, 5, 0.6);
    jellies.draw(clock, kit.reducedMotion);
    crab.draw(dt, clock);
    vents.update(dt, clock, focus, particles);
    for (let i = floaters.length - 1; i >= 0; i -= 1) { floaters[i].age += dt; if (floaters[i].age > FLOAT_TIME) floaters.splice(i, 1); }
    flash.intensity = Math.max(0, flash.intensity - flash.intensity * dt * 5);
    growRing(chimeRing, dt, RULES.chimeReach, 1);
    growRing(flareRing, dt, RULES.flareReach, 0.55);
    threatRing.mesh.visible = eel.warning > 0.02;
    if (threatRing.mesh.visible) {
      threatRing.mesh.position.set(eel.x, seabed(eel.x, eel.z) + 0.4, eel.z);
      threatRing.mesh.scale.setScalar(2.4 + (kit.reducedMotion ? 0 : Math.sin(clock * 16) * 0.2));
      threatRing.opacity.value = eel.warning * 1.6;
      threatRing.turn.value = kit.reducedMotion ? 0 : clock * 9;
    }
    ambient(dt);
    world.update(dt, clock, player, turn());
    pens.update(dt, clock, player);
    const out = eel.hunting || eel.mood === 'slip';
    life.update(dt, clock, player, eel.hunting ? eel : null, world.detail());
    if (out) world.uniforms.uHunter.value.set(eel.x, seabed(eel.x, eel.z) + 1.2, eel.z); else world.uniforms.uHunter.value.y = -99;
    // Dark under everything that swims or walks.
    patches.begin();
    patches.put(player.x, player.z, 2.6, 5.4, facing);
    if (out) for (const t of [0.02, 0.2, 0.4, 0.6, 0.8]) { const p = eel.along01(t); patches.put(p.x, p.z, 2.8 - t * 1.4); }
    if (crab.mood !== 'away') patches.put(crab.x, crab.z, 4.6, 4);
    for (const j of jellies.list) if (j.live) patches.put(j.x, j.z, 3.4 * j.shown);
    for (const h of flock.horses) if (h.state !== 'away' && h.state !== 'gone') patches.put(h.x, h.z, 1.9 * h.shown);
    patches.end(kit.quality !== 'low');
    flock.draw(clock, camera, player);
    kit.renderer.getDrawingBufferSize(buffer);
    particles.update(dt, buffer.y, camera.fov);
    lens.update(dt);
    lens.time.value = clock;
    lens.tide.value = turn();
    const low = Math.max(0, 0.4 - health) * 1.4;
    lens.hurt.value = Math.min(0.85, low + (kit.reducedMotion ? hurt * 0.3 : hurt * 0.8));
  };

  const swim = (dt: number, input: InputState): number => {
    yaw -= input.look.x;
    pitch = Math.max(0.84, Math.min(1.34, pitch - input.look.y));
    const wantX = -Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x;
    const wantZ = -Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x;
    const want = Math.hypot(wantX, wantZ);
    const weed = kelpAt(player.x, player.z);
    const top = RULES.swim * (1 - weed * 0.32) * (1 - luring * (1 - RULES.lureSwim));

    const rested = kickRest <= 0;
    kickRest = Math.max(0, kickRest - dt);
    if (!rested && kickRest <= 0) sound.play('ready');
    if (input.pressed('dash')) {
      if (kickRest <= 0) {
        kick = RULES.kickTime;
        shoved = false;
        kickRest = RULES.kickRest;
        if (want > 0.2) kickWay.set(wantX / want, 0, wantZ / want); else kickWay.set(Math.sin(facing), 0, Math.cos(facing));
        sound.play('kick');
        punch = 1;
        silt(player.x, player.z, 7);
        life.startle(player.x, player.z, 5);
        health -= RULES.kickAir;
        particles.burst(player.x - kickWay.x, player.y, player.z - kickWay.z, 22, 3, 1, 0.24, 0.5, 0.9, 1, 2);
      } else sound.play('still');
    }
    if (kick > 0) {
      kick -= dt;
      velocity.copy(kickWay).multiplyScalar(RULES.kick);
      if (Math.random() < 0.7) particles.emit({ x: player.x - kickWay.x * 1.6, y: player.y, z: player.z - kickWay.z * 1.6, vx: -kickWay.x * 3, vy: 0.8, vz: -kickWay.z * 3, life: 0.8, size: 0.3, r: 0.6, g: 1.1, b: 1.2, drag: 1 });
      if (jellies.shove(player.x, player.z, kickWay.x, kickWay.z) > 0 && !shoved) { shoved = true; sound.play('shove'); }
      crab.toss(player.x, player.z, crabEvents);
    } else {
      const ease = 1 - Math.exp(-dt * (want > 0.05 ? 7 : 3.2));
      velocity.x += (wantX * top - velocity.x) * ease;
      velocity.z += (wantZ * top - velocity.z) * ease;
    }
    // The turning tide drags at the diver as well.
    player.x += (velocity.x + flockContext.currentX * drift * 0.8) * dt;
    player.z += (velocity.z + flockContext.currentZ * drift * 0.8) * dt;
    for (const b of BOULDERS) {
      const dx = player.x - b.x;
      const dz = player.z - b.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d > b.r + 0.7) continue;
      player.x = b.x + (dx / d) * (b.r + 0.7);
      player.z = b.z + (dz / d) * (b.r + 0.7);
      // Swum at head on, a rock is slid round and not stopped at.
      const into = -(velocity.x * dx + velocity.z * dz) / d;
      if (into > 0) {
        const way = velocity.z * dx - velocity.x * dz >= 0 ? 1 : -1;
        player.x -= (dz / d) * way * into * 0.75 * dt;
        player.z += (dx / d) * way * into * 0.75 * dt;
      }
    }
    const out = Math.hypot(player.x, player.z);
    if (out > REACH) { player.x *= REACH / out; player.z *= REACH / out; }
    const speed = Math.hypot(velocity.x, velocity.z);
    const before = facing;
    if (speed > 0.6) facing = turnTo(facing, Math.atan2(velocity.x, velocity.z), dt * 9);
    turning = (facing - before) / Math.max(dt, 0.001);
    return Math.min(1, speed / RULES.swim);
  };

  const tools = (dt: number, input: InputState): void => {
    if (chime < 1) { chime = Math.min(1, chime + dt / RULES.chimeRest); if (chime >= 1) sound.play('ready'); }
    if (flares < RULES.flareCharges) flares = Math.min(RULES.flareCharges, flares + dt / RULES.flareRest);
    if (input.pressed('primary')) {
      if (chime >= 1) {
        chime = 0;
        ringing = 1;
        chimeRing.age = 0;
        chimeRing.mesh.position.set(player.x, player.y, player.z);
        sound.play('chime');
        lens.shock(player, 0.4);
        const heard = flock.call(player.x, player.z);
        eel.hear(player.x, player.z);
        particles.burst(diver.lampAt.x, diver.lampAt.y, diver.lampAt.z, 30, 5, 1, 0.22, 2, 1.4, 0.5);
        if (heard > 0 && taught < 2) { taught = 2; teach('chime', 'They follow the chime for a few breaths, four at a time. The moray hears it too.'); }
        if (heard === 0) float(player.x, player.y + 1.4, player.z, 'Too far to hear', BLUE);
      } else sound.play('still');
    }
    if (input.pressed('secondary')) {
      if (flares >= 1) {
        flares -= 1;
        flareRing.age = 0;
        flareRing.mesh.position.set(player.x, player.y, player.z);
        flash.position.set(player.x, player.y + 6, player.z);
        lens.shock(player, 1);
        life.startle(player.x, player.z, 13);
        // Less motion means no flash of light: the ring and the sparks show it went off.
        flash.intensity = kit.reducedMotion ? 0 : 300;
        sound.play('flare');
        particles.burst(player.x, player.y, player.z, 70, 13, 0.8, 0.26, 1.4, 2, 2.1);
        flock.scatter(player.x, player.z, 6, 1.1);
        if (jellies.light(player.x, player.z, RULES.flareReach) > 0) teach('lit', 'A flare lights jellyfish up. For a few seconds they sting further: you, the herd, and the moray.');
        if (eel.dazzle(player.x, player.z, RULES.flareReach, events)) { float(eel.x, 3, eel.z, `Driven off +${pay(25)}`, GREEN); from('driven', eel.x, eel.z); }
      } else sound.play('still');
    }
  };

  /** The tank: it runs down, faster with the lantern up, and fills at a vent. */
  const air = (dt: number): void => {
    const got = vents.breathe(dt, player.x, player.z, 1 - health);
    breathing += ((got > 0 ? 1 : 0) - breathing) * Math.min(1, dt * 8);
    if (got > 0) {
      health = Math.min(1, health + got);
      if (Math.random() < dt * 30) particles.emit({ x: player.x + (Math.random() - 0.5) * 1.4, y: player.y - 0.4, z: player.z + (Math.random() - 0.5) * 1.4, vx: 0, vy: 2, vz: 0, life: 0.9, size: 0.24, r: 0.5, g: 1.2, b: 1.4 });
      teach('vent', 'A vent runs dry for a while once you have used it. Seahorses in its bubbles are hidden from the moray.');
    } else health -= (dt / water.tank) * (1 + luring * (RULES.lureAir - 1));

    if (safe <= 0 && kick <= 0) {
      const jelly = jellies.touching(player.x, player.z);
      if (jelly) {
        const dx = player.x - jelly.x;
        const dz = player.z - jelly.z;
        const d = Math.hypot(dx, dz) || 1;
        health -= RULES.sting;
        stungAt = time;
        safe = 1.6;
        hurt = 0.7;
        shake = Math.max(shake, 0.3);
        velocity.set((dx / d) * 11, 0, (dz / d) * 11);
        sound.play('sting');
        float(player.x, player.y + 1.4, player.z, 'Stung, air lost', ROSE);
        particles.burst(player.x, player.y, player.z, 40, 6, 0.9, 0.28, 1.1, 0.7, 2.2);
        teach('shove', `${word('Press Shift to kick', 'Press B to kick', 'Tap Kick')} beside a jellyfish and the wake shoves it away.`);
      }
    }
    health = Math.max(0, health);
    if (health < 0.62) teach('air', 'Your air is running down. Breathe in the bubbles of a vent, marked in blue.');
    if (health > 0.4) gasped = false;
    if (health < 0.25) {
      if (!gasped) { gasped = true; say('Almost out of air. Get to a vent.', 4); }
      if (time > beatAt) { beatAt = time + 0.5 + health * 2.4; sound.play('low'); }
    }
  };

  /** Moves the run on: waves, hazards and the turn of the tide. */
  const direct = (dt: number): void => {
    chainFor = Math.max(0, chainFor - dt);
    if (chainFor <= 0) chain = 0;
    const filled = pens.list.filter((p) => p.paid).length;
    const loose = flock.count('free') + (eel.held ? 1 : 0);
    if (filled >= 1 && wavesIn === 1) bring(1);
    else if (wavesIn === 2 && (best >= 14 || loose <= 2)) {
      bring(2);
      say('The last seahorses have come in to the north, close to the moray\'s den.', 5);
    }
    if (filled >= 1) {
      jellies.bring(best >= 16 ? water.jellies[1] : water.jellies[0], player.x, player.z);
      teach('jelly', `Jellyfish drift with the tide and sting. Lead the herd round them, or ${word('press Shift', 'press B', 'tap Kick')} beside one to shove it off.`);
    }
    // Never leave the player with an unlit pen and nothing to herd.
    if (wavesIn === 1 && loose === 0) { for (const p of pens.list) p.lit = true; bring(1); }

    if (!turningTide && closed === pens.list.length) {
      turningTide = true;
      hold = RULES.hold;
      tide = Math.min(tide, water.grace);
      warned = 0;
      flares = RULES.flareCharges;
      sound.play('surge');
      shake = 0.5;
      say('The tide is turning. Keep all three nets shut until it is over.', 6);
    }
    if (turningTide && closed === pens.list.length) hold -= dt;

    // The opening, a thing at a time: drive one in, then the chime, then the lantern.
    if (taught === 0 && time > 0.4) { taught = 1; say('Swim at a seahorse and it backs away. Drive it west, into the lit pen.', 7); }
    if (taught < 2 && time > 13) teach('call', `${word('Click or press F', 'Pull the right trigger', 'Tap Chime')} to ring the chime. The nearest four follow it.`);
    if (best >= 3 || time > 45) teach('lure', `${word('Hold E', 'Hold X', 'Hold Lantern')} and everything near follows for as long as you hold it. It burns air and draws the moray.`);
    quiet -= dt;
    const lesson = lessons[0];
    if (quiet <= 0 && lesson) { lessons.shift(); say(lesson, 5.5); }
  };

  const eelText = (): string => {
    const metres = Math.round(Math.hypot(eel.x - player.x, eel.z - player.z));
    if (eel.mood === 'stun') return 'Moray stunned';
    if (eel.pen >= 0) return eel.mood === 'coil' ? `Moray about to ram the ${PEN_NAMES[eel.pen]} net` : `Moray after the ${PEN_NAMES[eel.pen]} net, ${metres} m`;
    if (eel.mood === 'carry') return `Moray has one, ${Math.max(0, Math.round(eel.homeward))} m from home`;
    return eel.mood === 'coil' ? 'Moray about to strike' : `Moray ${metres} m`;
  };

  const readouts = (input: InputState): void => {
    const hud = kit.hud;
    const shut = closed === pens.list.length;
    const first = pens.list[FIRST_PEN];
    hud.objective(turningTide ? (shut ? 'Keep the nets shut' : 'Herd them back in') : first.paid || pens.list.every((p) => p.lit) ? `Pen seahorses: ${penned}/${NEEDED}` : `Fill west pen: ${first.count}/${RULES.penHolds}`);
    hud.meter('air', 'Air', health);
    hud.meter('chime', 'Chime', chime);
    hud.meter('flare', 'Flares', flares / RULES.flareCharges);
    hud.counter('tide', 'Tide turns', turningTide ? null : clockText(tide));
    // A net open during the hold runs a clock of its own: the time left to shut it.
    hud.counter('reseal', 'Reseal in', turningTide && !shut ? clockText(tide) : null);
    hud.counter('hold', 'Hold for', turningTide ? clockText(hold) : null);
    hud.counter('spare', 'Can lose', String(Math.max(0, RULES.herd - eaten - NEEDED)));
    hud.counter('score', 'Score', String(score));
    const markers: Marker[] = [];
    if (eel.hunting) {
      markers.push({ x: eel.x, y: 3.4, z: eel.z, kind: 'moray', text: eelText() });
    }
    if (crab.active) {
      const metres = Math.round(Math.hypot(crab.x - player.x, crab.z - player.z));
      markers.push({ x: crab.x, y: 2.6, z: crab.z, kind: 'crab', text: crab.mood === 'snip' ? `Crab cutting the net ${Math.round(crab.cut * 100)}%, ${metres} m` : `Crab ${metres} m` });
    }
    for (const pen of pens.list) {
      if (!pen.lit) continue;
      const metres = Math.round(Math.hypot(pen.x - player.x, pen.z - player.z));
      if (!pen.closed) markers.push({ x: pen.x, y: 5.4, z: pen.z, kind: 'pen', text: `Pen ${pen.count}/${RULES.penHolds}, ${metres} m` });
      else if (turningTide) markers.push({ x: pen.x, y: 5.4, z: pen.z, kind: 'shut', text: pen.wear > 0 ? `Net torn, ${metres} m` : `Net shut, ${metres} m` });
    }
    if (health < 0.62) {
      // The nearest vent that still gives air: any that has not run dry, as in Vents.breathe.
      const near = vents.list.filter((v) => v.rest <= 0).map((v) => ({ v, d: Math.hypot(v.x - player.x, v.z - player.z) })).sort((a, b) => a.d - b.d)[0];
      if (near && near.d > RULES.ventReach) markers.push({ x: near.v.x, y: 1.6, z: near.v.z, kind: 'vent', text: `Air ${Math.round(near.d)} m` });
    }
    const loose = flock.horses.filter((h) => h.state === 'free').map((h) => ({ h, d: Math.hypot(h.x - player.x, h.z - player.z) })).sort((a, b) => a.d - b.d);
    for (const { h } of loose.slice(0, 8)) markers.push({ x: h.x, y: h.y, z: h.z, kind: 'seahorse', text: '' });
    drawOverlay(hud.canvas, hud.layout(), camera, markers, floaters, kit.reducedMotion);
  };

  const homeAndDry = (horses: Horse[]): void => { for (const h of horses) if (h.state === 'penned') particles.burst(h.x, h.y, h.z, 16, 5, 1.8, 0.28, 1.4, 1.9, 1, 1.4); };

  const game: Game = {
    scene,
    camera,
    render: (renderer) => lens.render(renderer),
    start(options) {
      water = waterFor(options);
      player.set(START.x, seabed(START.x, START.z) + 2.7, START.z);
      velocity.set(0, 0, 0);
      facing = Math.PI;
      yaw = 0;
      pitch = VIEW_PITCH;
      time = 0; tide = RULES.tideStart; score = 0; health = 1; safe = 0; hurt = 0; shake = 0;
      kick = 0; kickRest = 0; chime = 1; flares = RULES.flareCharges; ringing = 0;
      penned = 0; closed = 0; rescued = 0; eaten = 0; warned = 0; taught = 0;
      luring = 0; breathing = 0; drift = 0; punch = 0; slow = 0; best = 0; chain = 0; chainFor = 0; longest = 0; wavesIn = 0;
      turningTide = false; hold = RULES.hold; bittenAt = -99; stungAt = -99; beatAt = 0; gasped = false; quiet = 0;
      lessons.length = 0; floaters.length = 0; told.clear();
      over = false;
      chimeRing.age = 1; flareRing.age = 1; closeRing.age = 1; gulpRing.age = 1; gulpRing.mesh.visible = false; chimeRing.mesh.visible = false; flareRing.mesh.visible = false; closeRing.mesh.visible = false;
      flash.intensity = 0;
      flock.reset();
      pens.reset();
      eel.reset();
      jellies.reset();
      crab.reset();
      vents.reset();
      particles.clear();
      bring(0);
      placeCamera(0, true, false);
    },
    update(step, input) {
      device = input.device;
      // A blow that lands holds the moment for a tenth of a second.
      const dt = slow > 0 ? step * 0.25 : step;
      slow = Math.max(0, slow - step);
      time += dt;
      // Once the tide is turning, its clock runs only while a net is open.
      const waiting = turningTide && closed === pens.list.length;
      if (!waiting) tide -= dt;
      safe = Math.max(0, safe - dt);
      const lifted = input.held('use') && kick <= 0;
      luring += ((lifted ? 1 : 0) - luring) * Math.min(1, dt * 7);
      const speed = swim(dt, input);
      tools(dt, input);
      air(dt);

      // The tide pulls harder, and swings round, as it gets ready to turn.
      const pull = 0.2 + turn() * 1.3 + (turningTide ? Math.max(0, Math.sin(time * 0.9)) * 0.8 : 0);
      flockContext.currentX = Math.cos(time * 0.05 + 0.6) * pull;
      flockContext.currentZ = Math.sin(time * 0.05 + 0.6) * pull;
      flockContext.diverX = player.x;
      flockContext.diverZ = player.z;
      flockContext.playing = true;
      flockContext.lure = lifted;
      jellies.update(dt, clock, flockContext.currentX, flockContext.currentZ);
      flockContext.threat = eel.threatening ? eel : null;
      flock.update(dt, clock, flockContext);
      eelContext.diverX = player.x;
      eelContext.diverZ = player.z;
      eelContext.diverKicking = kick > 0;
      if (lifted) eel.hear(player.x, player.z);
      eelContext.pace = water.moray * (1 + (Math.min(best, NEEDED) / NEEDED) * 0.45);
      eelContext.awake = best >= 4 || time > 40;
      eelContext.ramming = turningTide;
      eel.update(dt, eelContext, events);
      crab.update(dt, pens.list, best >= 12, water.snip, turningTide ? water.crabRest * 0.8 : water.crabRest, crabEvents);
      direct(dt);

      placeCamera(dt, false, false);
      animate(dt, speed);
      const danger = eel.hunting ? Math.max(0, 1 - Math.hypot(eel.x - player.x, eel.z - player.z) / 26) : 0;
      sound.update(dt, { warmth: penned / NEEDED, speed, danger, tide: turn(), drive: turningTide ? 1 : Math.min(0.75, best * 0.03 + turn() * 0.35), lure: luring, vent: breathing, playing: true });
      if (!waiting) for (const mark of [30, 10]) {
        if (tide < mark && (warned === 0 || warned > mark)) {
          warned = mark;
          sound.play('tide');
          say(mark === 30 ? (turningTide ? 'Thirty seconds to shut that net.' : 'The tide is about to turn. Pen a seahorse to hold it.') : 'Ten seconds.', 4);
        }
      }
      if (tide > 34) warned = 0;
      readouts(input);

      if (turningTide && hold <= 0) {
        pay(Math.round(tide) * 5 + Math.round(health * 200) + (RULES.herd - NEEDED - eaten) * 150);
        homeAndDry(flock.horses);
        finish({ won: true, title: 'Safe through the tide', reason: 'The tide has turned, the nets held, and all three pens are full of light.' });
      } else if (health <= 0) {
        finish({ won: false, title: 'Out of air', reason: time - bittenAt < 4 ? 'The moray bit you once too often and you had to surface without your herd.' : time - stungAt < 4 ? 'A jellyfish sting took the last of your air and you had to surface without your herd.' : 'Your tank ran dry and you had to surface without your herd. The vents would have filled it.' });
      } else if (RULES.herd - eaten < NEEDED) {
        finish({ won: false, title: 'The herd is gone', reason: `The moray took ${eaten} seahorses, and too few are left to fill the pens.` });
      } else if (tide <= 0) {
        finish({ won: false, title: 'The tide has turned', reason: `The current swept the kelp and took ${NEEDED - penned === 1 ? 'the last seahorse' : 'the seahorses'} you had not penned.` });
      }
    },
    idle(dt) {
      // Title and end screens: the cove stays alive and the camera drifts round it.
      yaw += dt * (kit.reducedMotion ? 0.015 : 0.05);
      velocity.multiplyScalar(Math.max(0, 1 - dt * 3));
      kick = 0;
      luring *= Math.max(0, 1 - dt * 5);
      breathing = 0;
      turning = 0;
      safe = 0;
      flockContext.playing = false;
      flockContext.threat = null;
      flockContext.currentX = 0;
      flockContext.currentZ = 0;
      flockContext.lure = false;
      jellies.update(dt, clock, 0.2, 0.1);
      flock.update(dt, clock, flockContext);
      eel.idle(dt, pens.list);
      crab.hide();
      placeCamera(dt, false, true);
      animate(dt, 0);
      sound.update(dt, { warmth: penned / NEEDED, speed: 0, danger: 0, tide: over ? turn() : 0, drive: 0, lure: 0, vent: 0, playing: false });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score,
        progress: Math.min(1, (best / NEEDED) * 0.85 + (turningTide ? (1 - Math.max(0, hold) / RULES.hold) * 0.15 : 0)),
        health,
        stats: {
          swimSpeed: RULES.swim,
          kickSpeed: RULES.kick,
          chimeRange: RULES.chimeReach,
          chimeHolds: RULES.chimeHolds,
          flareRange: RULES.flareReach,
          flares: Math.floor(flares),
          bitesToDrown: Math.ceil(1 / RULES.bite),
          lanternRange: RULES.lureReach,
          tankSeconds: water.tank,
          tidePerSeahorse: water.tidePerSeahorse,
          jellyfish: jellies.count,
          ramsToOpen: water.rams,
          holdSeconds: Math.max(0, Math.round(hold)),
          herdLeft: RULES.herd - eaten,
          tideSeconds: Math.max(0, Math.round(tide)),
        },
      };
    },
  };
  // Something to look at behind the title.
  pens.reset();
  for (let wave = 0; wave < HERD_WAVES.length; wave += 1) flock.bring(wave);
  jellies.bring(3, START.x, START.z);
  yaw = 0.6;
  player.y = seabed(player.x, player.z) + 2.7;
  placeCamera(0, true, true);
  // Build every shader now, the hidden animals' too, so none of them stalls a frame when it first comes out.
  const target = kit.quality === 'low' ? null : new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
  kit.renderer.setRenderTarget(target);
  kit.renderer.compile(scene, camera);
  kit.renderer.setRenderTarget(null);
  if (target) target.dispose();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Kelp Shepherd',
  tagline: 'Herd the glow. Beat the tide.',
  briefing: 'Glowing seahorses are loose in the kelp and the tide is about to turn. Herd eight into each of the three pens, breathe at the vents, and hold the nets shut when it does. A moray eel hunts the strays.',
  theme: { accent: '#ffc05c', ink: '#eaf6f0', surface: '#04181f' },
  actions: { primary: 'Chime', secondary: 'Flare', dash: 'Kick', use: 'Lantern' },
  options: [WATER_OPTION],
  setup,
};
