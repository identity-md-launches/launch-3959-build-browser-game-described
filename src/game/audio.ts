// Every sound is made here from oscillators and noise: the weight of the
// water, the tide, slow chords and a plucked tune that fill out as the pens do,
// a whale far off, the diver's breath, the shepherd's chime, and the moray. What
// happens in the cove is heard from the side it happens on.
// Everything connects to the kit's output, so volume and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'chime' | 'still' | 'flare' | 'kick' | 'penned' | 'closed' | 'leaves' | 'coil' | 'strike' | 'catch' | 'drop' | 'eaten' | 'bite' | 'driven' | 'tide' | 'ready' | 'sting' | 'wake' | 'stun' | 'parry' | 'crab' | 'snip' | 'toss' | 'ram' | 'burst' | 'lit' | 'wave' | 'low' | 'shove' | 'surge' | 'win' | 'lose';

export interface SoundState {
  /** 0 to 1: how full the pens are. */
  warmth: number;
  /** 0 to 1: how fast the diver swims. */
  speed: number;
  /** 0 to 1: how close the moray is while it hunts. */
  danger: number;
  /** 0 in slack water, 1 as the tide turns. */
  tide: number;
  /** 0 to 1: how far the run has built. Brings in the drum. */
  drive: number;
  /** 0 to 1: the lantern is held up. */
  lure: number;
  /** 0 to 1: breathing at a vent. */
  vent: number;
  playing: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** pan is -1 (left) to 1 (right). near is 0 to 1: how loud, by how close. */
  play(name: SoundName, step?: number, pan?: number, near?: number): void;
}

const ROOT = 130.81;
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
// Four slow chords, open and low. The chime and the pens are tuned to the scale they share.
const CHORDS: number[][] = [[-12, -5, 2, 4], [-15, -8, 0, 7], [-10, -3, 5, 9], [-17, -5, 0, 4]];
/** The tune: which notes of the chord it runs through, and how full the music has to be before each one sounds. */
const TUNE: Array<[number, number]> = [[0, 0], [2, 0.42], [4, 0.2], [3, 0.62], [5, 0.1], [2, 0.5], [6, 0.3], [4, 0.75], [1, 0], [3, 0.42], [5, 0.24], [2, 0.66], [7, 0.12], [4, 0.55], [3, 0.36], [6, 0.8]];
const SCALE = [12, 14, 16, 19, 21, 24, 26, 28, 31, 33, 36, 38, 40, 43, 45, 48];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  // Everything goes through one limiter, so a flare on top of a ram on top of the drum never clips.
  const bus = ctx.createDynamicsCompressor();
  bus.threshold.value = -15;
  bus.knee.value = 9;
  bus.ratio.value = 7;
  bus.attack.value = 0.004;
  bus.release.value = 0.2;
  const level = ctx.createGain();
  level.gain.value = 0.82;
  bus.connect(level).connect(out);
  const dry = ctx.createGain();
  dry.connect(bus);
  /** Where the next sound goes in: dry, or a place to one side made for it by play(). */
  let into: AudioNode = dry;

  // The room is water: a long, dull tail.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 3.2), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let low = 0;
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      low += (Math.random() * 2 - 1 - low) * (0.5 - t * 0.38);
      data[i] = low * Math.pow(1 - t, 2.6) * 1.6;
    }
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.42;
  room.connect(wet).connect(bus);
  const send = ctx.createGain();
  send.connect(room);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grains = hiss.getChannelData(0);
  for (let i = 0; i < grains.length; i += 1) grains[i] = Math.random() * 2 - 1;
  const band = (type: BiquadFilterType, frequency: number, q: number, level: number): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = level;
    source.connect(filter).connect(gain).connect(dry);
    source.start(0, Math.random());
    return { filter, gain };
  };
  const deep = band('lowpass', 140, 0.6, 0.34);
  const surge = band('bandpass', 320, 0.8, 0.06);
  const swim = band('bandpass', 620, 0.9, 0);

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 420;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(send);
  const voices = CHORDS[0].map((n) => [-6, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.detune.value = cents;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  // The moray: two low notes that beat against each other.
  const dreadGain = ctx.createGain();
  dreadGain.gain.value = 0;
  dreadGain.connect(dry);
  for (const f of [46, 49.2]) { const osc = ctx.createOscillator(); osc.type = 'triangle'; osc.frequency.value = f; osc.connect(dreadGain); osc.start(); }

  // The lantern held up: a soft fifth that swells. The vent: a rush of bubbles.
  const lureGain = ctx.createGain();
  lureGain.gain.value = 0;
  lureGain.connect(dry);
  lureGain.connect(send);
  for (const n of [12, 19, 24.06]) { const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = note(n); osc.connect(lureGain); osc.start(); }
  const fizz = band('bandpass', 1500, 0.7, 0);

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo = 0.3, attack = 0.008): void => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(into);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(send); }
    osc.start(start);
    osc.stop(start + length + 0.05);
  };
  const wash = (type: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, echo = 0.2, attack = 0.01, q = 0.8): void => {
    const source = ctx.createBufferSource();
    source.buffer = hiss;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter).connect(gain).connect(into);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(send); }
    source.start(start, Math.random());
    source.stop(start + length + 0.05);
  };
  /** A struck bell: a few partials that are not quite in tune with each other. */
  const bell = (n: number, start: number, peak: number, length: number): void => {
    for (const [ratio, level, last] of [[1, 1, 1], [2.01, 0.45, 0.7], [2.76, 0.3, 0.5], [5.4, 0.12, 0.25]]) tone('sine', note(n) * ratio, note(n) * ratio, start, length * last, peak * level, 0.8, 0.004);
  };
  const bubbles = (start: number, amount: number, peak: number): void => {
    for (let i = 0; i < amount; i += 1) { const f = 380 + Math.random() * 700; tone('sine', f, f * 1.9, start + i * 0.055 + Math.random() * 0.05, 0.07 + Math.random() * 0.06, peak * (0.5 + Math.random() * 0.5), 0.4, 0.01); }
  };

  /** A plucked reed: a soft round note with a little wood at the front. */
  const pluck = (n: number, start: number, peak: number): void => {
    tone('triangle', note(n), note(n), start, 0.9, peak, 0.9, 0.006);
    tone('sine', note(n) * 2, note(n) * 2, start, 0.34, peak * 0.42, 0.7, 0.004);
    tone('sine', note(n) * 3.98, note(n) * 3.98, start, 0.07, peak * 0.3, 0.2, 0.002);
  };
  /** Far off, once in a while. */
  const whale = (start: number): void => {
    const low = 5 + Math.floor(Math.random() * 3) * 2;
    tone('sine', note(low - 12), note(low - 5), start, 2.2, 0.03, 1, 0.8);
    tone('sine', note(low - 5), note(low - 10), start + 2, 2.8, 0.035, 1, 0.7);
    tone('triangle', note(low - 17), note(low - 12), start + 0.3, 3.6, 0.014, 1, 1);
  };

  let chord = 0;
  let stepAt = 0;
  let steps = 0;
  let whaleAt = 14;
  let breathAt = 0;
  let clock = 0;
  let beatAt = 0;
  let beat = 0;

  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      deep.gain.gain.setTargetAtTime(0.3 + Math.sin(clock * 0.23) * 0.06 + state.tide * 0.12, now, 0.5);
      surge.filter.frequency.setTargetAtTime(280 + Math.sin(clock * 0.31) * 120 + state.tide * 260, now, 0.5);
      surge.gain.gain.setTargetAtTime(0.05 + Math.sin(clock * 0.41) * 0.025 + state.tide * 0.12, now, 0.5);
      swim.gain.gain.setTargetAtTime(state.speed * 0.045 * (0.7 + 0.3 * Math.sin(clock * 6)), now, 0.09);
      padFilter.frequency.setTargetAtTime(360 + state.warmth * 1300 - state.tide * 120, now, 1);
      padGain.gain.setTargetAtTime(0.042 + state.warmth * 0.02, now, 1.4);
      dreadGain.gain.setTargetAtTime(state.danger * 0.2, now, 0.25);
      lureGain.gain.setTargetAtTime(state.lure * 0.045 * (1 + Math.sin(clock * 5) * 0.25), now, 0.12);
      fizz.gain.gain.setTargetAtTime(state.vent * 0.1, now, 0.12);
      // A drum like a heart, that comes in as the run builds and quickens at the end.
      if (beatAt < now - 1) beatAt = now;
      while (state.playing && state.drive > 0.05 && beatAt < now + 0.12) {
        const strong = beat % 4 === 0;
        if (strong || beat % 4 === 1 || (state.drive > 0.6 && beat % 2 === 0)) tone('sine', strong ? 82 : 66, 38, beatAt, 0.26, 0.07 + state.drive * (strong ? 0.2 : 0.12), 0.15);
        if (state.drive > 0.75 && beat % 2 === 1) wash('highpass', 5200, 3600, beatAt, 0.07, 0.022 * state.drive, 0.2);
        if (state.drive > 0.4 && beat % 8 === 6) tone('triangle', note(CHORDS[chord][1]), note(CHORDS[chord][1]), beatAt, 0.5, 0.05 * state.drive, 0.4);
        beat += 1;
        beatAt += 0.46 - state.drive * 0.14;
      }
      // The tune. It thins as the moray closes in and fills out with every pen.
      if (stepAt < now - 1) stepAt = now + 0.05;
      const fullness = state.playing ? 0.24 + state.warmth * 0.46 + state.drive * 0.3 - state.danger * 0.3 : 0.4;
      while (stepAt < now + 0.15) {
        if (steps % 32 === 0) {
          chord = (chord + 1) % CHORDS.length;
          const next = stepAt;
          voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(CHORDS[chord][v]), next, 0.9)));
          tone('sine', note(CHORDS[chord][0] - 12), note(CHORDS[chord][0] - 12), next, 3.4, 0.11, 0.3, 0.09);
        }
        const [place, needs] = TUNE[steps % TUNE.length];
        if (needs <= fullness) pluck(CHORDS[chord][place % 4] + 12 * (1 + Math.floor(place / 4)), stepAt, (0.034 + state.warmth * 0.016) * (steps % 8 === 0 ? 1.25 : 0.85 + Math.random() * 0.2));
        steps += 1;
        stepAt += 0.3 - state.drive * 0.06;
      }
      whaleAt -= dt;
      if (whaleAt <= 0) { whaleAt = 26 + Math.random() * 22; if (state.danger < 0.2) whale(now); }
      if (breathAt < now - 6) breathAt = now + 1;
      if (state.playing && now >= breathAt) {
        breathAt = now + 3.8 - state.speed;
        wash('bandpass', 900, 1500, now, 0.9, 0.028, 0.2, 0.35, 2.4);
        bubbles(now + 1.25, 5, 0.03);
      }
    },
    play(name, step = 0, pan = 0, near = 1) {
      const now = ctx.currentTime + 0.005;
      into = dry;
      if (Math.abs(pan) > 0.04 || near < 0.98) {
        const side = ctx.createStereoPanner();
        side.pan.value = pan;
        const far = ctx.createGain();
        far.gain.value = near;
        side.connect(far).connect(dry);
        into = side;
      }
      if (name === 'chime') { bell(19, now, 0.17, 2.6); bell(24, now + 0.16, 0.13, 2.4); bell(28, now + 0.32, 0.1, 2.2); }
      else if (name === 'still') tone('triangle', 200, 150, now, 0.12, 0.09, 0.1);
      else if (name === 'flare') { wash('lowpass', 3800, 240, now, 1, 0.55, 0.6, 0.008); tone('sine', 150, 44, now, 0.7, 0.5, 0.3); tone('triangle', 1250, 420, now, 0.5, 0.08, 0.8); }
      else if (name === 'kick') { wash('bandpass', 380, 1300, now, 0.36, 0.34, 0.3, 0.03, 1.1); bubbles(now + 0.06, 6, 0.06); }
      else if (name === 'penned') { const n = SCALE[Math.min(SCALE.length - 1, step)]; bell(n, now, 0.15, 1.8); bubbles(now + 0.05, 4, 0.05); }
      else if (name === 'closed') { [0, 4, 7, 12, 16].forEach((n, i) => bell(n + 12, now + i * 0.11, 0.13, 2.8)); wash('lowpass', 260, 700, now, 1.2, 0.22, 0.5, 0.2); }
      else if (name === 'leaves') { tone('sawtooth', 52, 38, now, 1.8, 0.12, 0.6, 0.5); wash('lowpass', 180, 420, now, 1.6, 0.3, 0.5, 0.5); }
      else if (name === 'coil') { wash('highpass', 1600, 4600, now, 0.85, 0.15, 0.4, 0.6); tone('sawtooth', 70, 118, now, 0.85, 0.12, 0.3, 0.6); }
      else if (name === 'strike') { wash('bandpass', 1500, 260, now, 0.4, 0.55, 0.4, 0.01, 1); tone('sine', 130, 40, now, 0.35, 0.4, 0.2); }
      else if (name === 'catch') { tone('square', 150, 62, now, 0.22, 0.14, 0.3); bell(13, now + 0.02, 0.12, 1.1); bell(18, now + 0.1, 0.1, 1.1); }
      else if (name === 'drop') { [12, 16, 19, 24].forEach((n, i) => bell(n, now + i * 0.07, 0.12, 1.4)); bubbles(now, 9, 0.06); }
      else if (name === 'eaten') { tone('sine', note(7), note(-5), now, 1.4, 0.16, 0.9, 0.02); tone('sine', note(3), note(-9), now + 0.12, 1.5, 0.13, 0.9, 0.02); wash('lowpass', 300, 90, now, 0.9, 0.4, 0.5); }
      else if (name === 'bite') { tone('square', 118, 44, now, 0.3, 0.2, 0.2); wash('lowpass', 620, 130, now, 0.35, 0.6, 0.3); bubbles(now + 0.05, 14, 0.07); }
      else if (name === 'driven') { tone('sawtooth', 210, 52, now, 0.8, 0.13, 0.7); wash('bandpass', 1700, 320, now, 0.7, 0.24, 0.6); }
      else if (name === 'tide') { tone('sine', note(-12), note(-12), now, 2.8, 0.34, 0.7, 0.12); tone('sine', note(-5), note(-5), now + 0.02, 2.4, 0.16, 0.7, 0.12); }
      else if (name === 'sting') { [0, 0.05, 0.1, 0.17].forEach((t) => tone('sawtooth', 900 + Math.random() * 900, 180, now + t, 0.07, 0.1, 0.4)); tone('sine', 520, 120, now, 0.4, 0.14, 0.6); }
      else if (name === 'wake') { bell(24, now, 0.1, 0.9); bell(31, now + 0.08, 0.08, 0.9); }
      else if (name === 'stun') { [0, 0.06, 0.12, 0.2, 0.3].forEach((t) => tone('sawtooth', 1300 - t * 1800, 90, now + t, 0.1, 0.12, 0.5)); tone('sine', 190, 40, now, 0.9, 0.35, 0.5); bell(26, now + 0.1, 0.1, 1.5); }
      else if (name === 'parry') { tone('sine', 210, 48, now, 0.32, 0.5, 0.3); wash('bandpass', 2100, 500, now, 0.25, 0.4, 0.4); [19, 26].forEach((n, i) => bell(n, now + i * 0.06, 0.14, 1.2)); }
      else if (name === 'crab') [0, 0.12, 0.24, 0.42].forEach((t) => wash('bandpass', 2300, 1500, now + t, 0.05, 0.3, 0.3, 0.004, 5));
      else if (name === 'snip') { wash('highpass', 2600, 5200, now, 0.06, 0.2, 0.25, 0.004); tone('square', 640, 420, now + 0.05, 0.04, 0.05, 0.2); }
      else if (name === 'toss') { tone('triangle', 240, 620, now, 0.28, 0.2, 0.4); wash('bandpass', 700, 1800, now, 0.24, 0.3, 0.3); bubbles(now + 0.05, 7, 0.05); }
      else if (name === 'ram') { tone('sine', 105, 34, now, 0.6, 0.6, 0.4); wash('lowpass', 900, 160, now, 0.4, 0.5, 0.5); tone('triangle', 310, 170, now, 0.3, 0.12, 0.5); }
      else if (name === 'burst') { wash('bandpass', 2600, 300, now, 0.8, 0.5, 0.6); [16, 11, 7, 2].forEach((n, i) => bell(n, now + i * 0.1, 0.13, 1.4)); }
      else if (name === 'lit') { [7, 12, 19].forEach((n, i) => bell(n, now + i * 0.13, 0.12, 2.4)); }
      else if (name === 'wave') { [12, 19, 16, 24, 28].forEach((n, i) => bell(n, now + i * 0.09, 0.06, 1.6)); }
      else if (name === 'low') { tone('sine', 74, 44, now, 0.16, 0.34, 0.1); tone('sine', 68, 42, now + 0.2, 0.16, 0.24, 0.1); }
      else if (name === 'shove') wash('bandpass', 500, 1500, now, 0.4, 0.2, 0.5, 0.05, 2);
      else if (name === 'surge') { wash('lowpass', 140, 900, now, 3.4, 0.6, 0.6, 1.4); [-12, -5, 0].forEach((n) => tone('sawtooth', note(n), note(n), now + 0.3, 3.2, 0.07, 0.7, 0.8)); }
      else if (name === 'ready') tone('sine', note(31), note(31), now, 0.3, 0.035, 0.6);
      else if (name === 'win') [0, 4, 7, 12, 16, 19, 24, 28].forEach((n, i) => bell(n + 7, now + i * 0.15, 0.13, 3));
      else [7, 4, 0, -5, -12].forEach((n, i) => tone('triangle', note(n), note(n - 0.4), now + i * 0.36, 2, 0.16, 0.9, 0.04));
      into = dry;
    },
  };
}
