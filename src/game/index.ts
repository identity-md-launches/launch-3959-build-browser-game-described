// Kelp Shepherd: seen from above, a diver herds glowing seahorses through a
// kelp forest into three pens before the tide turns, while a moray hunts the
// strays.
//
// This file is the rules of the run. The place and its numbers are in
// layout.ts, the cove in world.ts, the pens in pens.ts, the seahorses in
// flock.ts, the moray in eel.ts, the diver in diver.ts, sound in audio.ts,
// the picture in lens.ts and what is drawn over it in overlay.ts.
import * as THREE from 'three';
import type { Game, GameDefinition, InputState, Kit, RunResult } from '../platform/kit/types';
import { createSound } from './audio';
import { buildDiver } from './diver';
import { Eel, type EelContext, type EelEvents } from './eel';
import { Flock, type FlockContext } from './flock';
import { BOULDERS, kelpAt, NEEDED, REACH, RULES, seabed, START, turnTo } from './layout';
import { createLens } from './lens';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { buildPens } from './pens';
import { buildWorld } from './world';

const VIEW_DISTANCE = 24;
const VIEW_PITCH = 1.02;

const clockText = (seconds: number): string => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.5, 260);
  kit.renderer.toneMappingExposure = 1.12;
  const world = buildWorld(kit, scene);
  const pens = buildPens(kit, scene, world.uniforms);
  const diver = buildDiver(kit, scene);
  const flock = new Flock(kit, scene, world.uniforms);
  const eel = new Eel(kit, scene);
  const particles = new Particles(kit.quality === 'low' ? 500 : 1400);
  scene.add(particles.points);
  const sound = createSound(kit);
  const lens = createLens(kit, scene, camera);

  // Rings that run out from the chime and the flare, and the one that closes on a coiling moray.
  const ring = (color: number): { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number } => {
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.974, 1, 96).rotateX(-Math.PI / 2), material);
    mesh.visible = false;
    mesh.renderOrder = 3;
    scene.add(mesh);
    return { mesh, material, age: 1 };
  };
  const chimeRing = ring(0xffc873);
  const flareRing = ring(0xdffcff);
  const threatRing = ring(0xff5468);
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

  const word = (input: InputState, keyboard: string, pad: string, touch: string): string => (input.device === 'touch' ? touch : input.device === 'gamepad' ? pad : keyboard);
  /** 0 in slack water, rising to 1 over the last 40 seconds. */
  const turn = (): number => Math.min(1, Math.max(0, 1 - tide / 40));

  const finish = (result: RunResult): void => {
    if (over) return;
    over = true;
    sound.play(result.won ? 'win' : 'lose');
    kit.end({
      ...result,
      results: [
        { label: 'Seahorses penned', value: `${penned} of ${NEEDED}` },
        { label: 'Pens closed', value: `${closed} of ${pens.list.length}` },
        { label: 'Saved from the moray', value: String(rescued) },
        { label: 'Lost to the moray', value: String(eaten) },
        { label: 'Time in the water', value: clockText(Math.floor(time)) },
      ],
    });
  };

  const events: EelEvents = {
    leaves() { sound.play('leaves'); if (taught < 3) { taught = 3; kit.hud.say('The moray is out. It goes for seahorses that stray far from you.', 5); } },
    coils() { sound.play('coil'); },
    strikes() { sound.play('strike'); },
    catches(horse) {
      sound.play('catch');
      particles.burst(horse.x, horse.y, horse.z, 26, 4, 0.8, 0.3, 2, 0.6, 0.4);
      kit.hud.say('The moray has one. Flare or kick into it before it gets home.', 4.5);
    },
    drops(horse) {
      rescued += 1;
      score += 75;
      sound.play('drop');
      particles.burst(horse.x, horse.y, horse.z, 40, 5, 1, 0.3, 2, 1.4, 0.5, 1);
      kit.hud.say('It let go.', 2.5);
    },
    eats() {
      eaten += 1;
      sound.play('eaten');
      const spare = RULES.herd - eaten - NEEDED;
      kit.hud.say(spare > 0 ? `Lost one. You can spare ${spare} more.` : spare === 0 ? 'Lost one. You cannot spare another.' : 'Too few are left.', 4.5);
    },
    bites(fromX, fromZ) {
      if (over || safe > 0) return false;
      health = Math.max(0, health - RULES.bite);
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
  };

  const flockContext: FlockContext = {
    diverX: 0, diverZ: 0, playing: false, threat: null, currentX: 0, currentZ: 0, pens: pens.list,
    penned(horse, pen) {
      pen.count += 1;
      penned += 1;
      score += 100;
      tide += RULES.tidePerSeahorse;
      sound.play('penned', penned - 1);
      particles.burst(horse.x, horse.y, horse.z, 24, 4, 0.9, 0.26, 2, 1.3, 0.5, 1);
      if (pen.count < RULES.penHolds) {
        if (penned === 1) kit.hud.say('Penned. Each one safe holds the tide back a little longer.', 4.5);
        return;
      }
      pen.closed = true;
      closed += 1;
      score += 250;
      tide += RULES.tidePerPen;
      health = Math.min(1, health + RULES.bite);
      sound.play('closed');
      particles.burst(pen.x, 3, pen.z, 90, 8, 1.8, 0.3, 0.5, 2, 1.5, 1);
      if (closed < pens.list.length) kit.hud.say(`That pen is full. ${pens.list.length - closed === 1 ? 'One' : 'Two'} to go, and the moray is getting bolder.`, 5);
    },
  };
  const eelContext: EelContext = { diverX: 0, diverZ: 0, diverKicking: false, pace: 1, flock, pens: pens.list };

  const placeCamera = (dt: number, snap: boolean, menu: boolean): void => {
    // On a narrow view, stand further off so there is as much sea to either side.
    const far = VIEW_DISTANCE * Math.min(1.5, Math.max(1, 1.15 / camera.aspect));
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
    if (eel.hunting && Math.random() < dt * 14) particles.emit({ x: eel.x, y: seabed(eel.x, eel.z) + 0.4, z: eel.z, vx: (Math.random() - 0.5) * 1.4, vy: 0.5, vz: (Math.random() - 0.5) * 1.4, life: 1.6, size: 0.5, r: 0.16, g: 0.18, b: 0.12, drag: 0.8 });
  };

  const growRing = (r: typeof chimeRing, dt: number, reach: number, seconds: number): void => {
    if (r.age >= 1) return;
    r.age = Math.min(1, r.age + dt / seconds);
    const eased = 1 - Math.pow(1 - r.age, 2.4);
    r.mesh.visible = r.age < 1;
    r.mesh.scale.setScalar(0.5 + eased * (reach - 0.5));
    r.material.opacity = (1 - r.age) * (kit.reducedMotion ? 0.45 : 0.85);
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
    diver.update(dt, { time: clock, speed, kicking: kick > 0, ringing, turning });
    diver.lantern.intensity = 46 + ringing * 60;
    flash.intensity = Math.max(0, flash.intensity - flash.intensity * dt * 5);
    growRing(chimeRing, dt, RULES.chimeReach, 1);
    growRing(flareRing, dt, RULES.flareReach, 0.55);
    threatRing.mesh.visible = eel.warning > 0.02;
    if (threatRing.mesh.visible) {
      threatRing.mesh.position.set(eel.x, seabed(eel.x, eel.z) + 0.4, eel.z);
      threatRing.mesh.scale.setScalar(2.4 + (kit.reducedMotion ? 0 : Math.sin(clock * 16) * 0.2));
      threatRing.material.opacity = eel.warning * 0.9;
    }
    ambient(dt);
    world.update(dt, clock, player, turn());
    pens.update(dt, clock);
    flock.draw(clock, camera, player);
    kit.renderer.getDrawingBufferSize(buffer);
    particles.update(dt, buffer.y, camera.fov);
    lens.time.value = clock;
    lens.tide.value = turn();
    const low = Math.max(0, 0.5 - health) * 1.1;
    lens.hurt.value = Math.min(0.85, low + (kit.reducedMotion ? hurt * 0.3 : hurt * 0.8));
  };

  const swim = (dt: number, input: InputState): number => {
    yaw -= input.look.x;
    pitch = Math.max(0.84, Math.min(1.34, pitch - input.look.y));
    const wantX = -Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x;
    const wantZ = -Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x;
    const want = Math.hypot(wantX, wantZ);
    const weed = kelpAt(player.x, player.z);
    const top = RULES.swim * (1 - weed * 0.32);

    const rested = kickRest <= 0;
    kickRest = Math.max(0, kickRest - dt);
    if (!rested && kickRest <= 0) sound.play('ready');
    if (input.pressed('dash')) {
      if (kickRest <= 0) {
        kick = RULES.kickTime;
        kickRest = RULES.kickRest;
        if (want > 0.2) kickWay.set(wantX / want, 0, wantZ / want); else kickWay.set(Math.sin(facing), 0, Math.cos(facing));
        sound.play('kick');
        particles.burst(player.x - kickWay.x, player.y, player.z - kickWay.z, 22, 3, 1, 0.24, 0.5, 0.9, 1, 2);
      } else sound.play('still');
    }
    if (kick > 0) {
      kick -= dt;
      velocity.copy(kickWay).multiplyScalar(RULES.kick);
    } else {
      const ease = 1 - Math.exp(-dt * (want > 0.05 ? 7 : 3.2));
      velocity.x += (wantX * top - velocity.x) * ease;
      velocity.z += (wantZ * top - velocity.z) * ease;
    }
    player.x += velocity.x * dt;
    player.z += velocity.z * dt;
    for (const b of BOULDERS) {
      const dx = player.x - b.x;
      const dz = player.z - b.z;
      const d = Math.hypot(dx, dz) || 0.01;
      if (d < b.r + 0.7) { player.x = b.x + (dx / d) * (b.r + 0.7); player.z = b.z + (dz / d) * (b.r + 0.7); }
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
        const heard = flock.call(player.x, player.z);
        eel.hear(player.x, player.z);
        particles.burst(diver.lampAt.x, diver.lampAt.y, diver.lampAt.z, 30, 5, 1, 0.22, 2, 1.4, 0.5);
        if (taught < 2) {
          taught = 2;
          kit.hud.say(heard > 0 ? 'They follow the chime for a few breaths. Lead them to an amber pen. The moray hears it too.' : 'Nothing close enough to hear it. Get nearer to a glow first.', 6);
        }
      } else sound.play('still');
    }
    if (input.pressed('secondary')) {
      if (flares >= 1) {
        flares -= 1;
        flareRing.age = 0;
        flareRing.mesh.position.set(player.x, player.y, player.z);
        flash.position.set(player.x, player.y + 3, player.z);
        flash.intensity = kit.reducedMotion ? 130 : 520;
        sound.play('flare');
        particles.burst(player.x, player.y, player.z, 70, 13, 0.8, 0.26, 1.4, 2, 2.1);
        flock.scatter(player.x, player.z, 6, 1.1);
        if (eel.dazzle(player.x, player.z, RULES.flareReach, events)) { score += 25; sound.play('driven'); }
      } else sound.play('still');
    }
  };

  const readouts = (input: InputState): void => {
    const hud = kit.hud;
    hud.objective(`Pen the seahorses: ${penned} of ${NEEDED}`);
    hud.meter('air', 'Air', health);
    hud.meter('chime', 'Chime', chime);
    hud.meter('flare', 'Flares', flares / RULES.flareCharges);
    hud.counter('tide', 'Tide turns', clockText(tide));
    hud.counter('spare', 'Can lose', String(Math.max(0, RULES.herd - eaten - NEEDED)));
    hud.counter('score', 'Score', String(score));
    if (taught === 0 && time > 0.4) {
      taught = 1;
      hud.say(`Seahorses back away as you swim at them. ${word(input, 'Click or press F', 'Pull the right trigger', 'Tap Chime')} to make them follow you.`, 7);
    }
    const markers: Marker[] = [];
    if (eel.hunting) {
      const metres = Math.round(Math.hypot(eel.x - player.x, eel.z - player.z));
      markers.push({ x: eel.x, y: 3.4, z: eel.z, kind: 'moray', text: eel.mood === 'carry' ? `Moray has one, ${Math.max(0, Math.round(eel.homeward))} m from home` : eel.mood === 'coil' ? 'Moray about to strike' : `Moray ${metres} m` });
    }
    for (const pen of pens.list) if (!pen.closed) markers.push({ x: pen.x, y: 5.4, z: pen.z, kind: 'pen', text: `Pen ${pen.count}/${RULES.penHolds}, ${Math.round(Math.hypot(pen.x - player.x, pen.z - player.z))} m` });
    const loose = flock.horses.filter((h) => h.state === 'free').map((h) => ({ h, d: Math.hypot(h.x - player.x, h.z - player.z) })).sort((a, b) => a.d - b.d);
    for (const { h } of loose.slice(0, 8)) markers.push({ x: h.x, y: h.y, z: h.z, kind: 'seahorse', text: '' });
    drawOverlay(hud.canvas, hud.layout(), camera, markers);
  };

  const game: Game = {
    scene,
    camera,
    render: (renderer) => lens.render(renderer),
    start() {
      player.set(START.x, seabed(START.x, START.z) + 2.7, START.z);
      velocity.set(0, 0, 0);
      facing = Math.PI;
      yaw = 0;
      pitch = VIEW_PITCH;
      time = 0; tide = RULES.tideStart; score = 0; health = 1; safe = 0; hurt = 0; shake = 0;
      kick = 0; kickRest = 0; chime = 1; flares = RULES.flareCharges; ringing = 0;
      penned = 0; closed = 0; rescued = 0; eaten = 0; warned = 0; taught = 0;
      over = false;
      chimeRing.age = 1; flareRing.age = 1; chimeRing.mesh.visible = false; flareRing.mesh.visible = false;
      flash.intensity = 0;
      flock.reset();
      pens.reset();
      eel.reset();
      particles.clear();
      placeCamera(0, true, false);
    },
    update(dt, input) {
      time += dt;
      tide -= dt;
      safe = Math.max(0, safe - dt);
      const speed = swim(dt, input);
      tools(dt, input);

      // The tide pulls harder, and swings round, as it gets ready to turn.
      const pull = 0.2 + turn() * 1.5;
      flockContext.currentX = Math.cos(time * 0.05 + 0.6) * pull;
      flockContext.currentZ = Math.sin(time * 0.05 + 0.6) * pull;
      flockContext.diverX = player.x;
      flockContext.diverZ = player.z;
      flockContext.playing = true;
      flockContext.threat = eel.threatening ? eel : null;
      flock.update(dt, clock, flockContext);
      eelContext.diverX = player.x;
      eelContext.diverZ = player.z;
      eelContext.diverKicking = kick > 0;
      eelContext.pace = 1 + closed * 0.16;
      eel.update(dt, eelContext, events);

      placeCamera(dt, false, false);
      animate(dt, speed);
      const danger = eel.hunting ? Math.max(0, 1 - Math.hypot(eel.x - player.x, eel.z - player.z) / 26) : 0;
      sound.update(dt, { warmth: penned / NEEDED, speed, danger, tide: turn(), playing: true });
      for (const mark of [30, 10]) {
        if (tide < mark && (warned === 0 || warned > mark)) {
          warned = mark;
          sound.play('tide');
          kit.hud.say(mark === 30 ? 'The tide is about to turn. Pen a seahorse to hold it.' : 'Ten seconds.', 4);
        }
      }
      if (tide > 34) warned = 0;
      readouts(input);

      if (closed === pens.list.length) {
        score += Math.round(tide) * 5 + Math.round(health * 200) + (RULES.herd - NEEDED - eaten) * 150;
        finish({ won: true, title: 'Safe before the tide', reason: 'All three pens are full, and the seahorses will ride out the turn of the tide inside them.' });
      } else if (health <= 0) {
        finish({ won: false, title: 'Out of air', reason: 'The moray bit you once too often and you had to surface without your herd.' });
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
      turning = 0;
      safe = 0;
      flockContext.playing = false;
      flockContext.threat = null;
      flockContext.currentX = 0;
      flockContext.currentZ = 0;
      flock.update(dt, clock, flockContext);
      eel.idle(dt, pens.list);
      placeCamera(dt, false, true);
      animate(dt, 0);
      sound.update(dt, { warmth: penned / NEEDED, speed: 0, danger: 0, tide: over ? turn() : 0, playing: false });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score,
        progress: Math.min(1, penned / NEEDED),
        health,
        stats: {
          swimSpeed: RULES.swim,
          kickSpeed: RULES.kick,
          chimeRange: RULES.chimeReach,
          chimeHolds: RULES.chimeHolds,
          flareRange: RULES.flareReach,
          flares: Math.floor(flares),
          bitesToDrown: Math.round(1 / RULES.bite),
          herdLeft: RULES.herd - eaten,
          tideSeconds: Math.max(0, Math.round(tide)),
        },
      };
    },
  };
  yaw = 0.6;
  player.y = seabed(player.x, player.z) + 2.7;
  placeCamera(0, true, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Kelp Shepherd',
  tagline: 'Herd the glow. Beat the tide.',
  briefing: 'Glowing seahorses are loose in the kelp and the tide is about to turn. Lead or drive six into each of the three pens. A moray eel hunts the strays, so do not leave them alone for long.',
  theme: { accent: '#ffc05c', ink: '#eaf6f0', surface: '#04181f' },
  actions: { primary: 'Chime', secondary: 'Flare', dash: 'Kick' },
  setup,
};
