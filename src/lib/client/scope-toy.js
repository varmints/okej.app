/**
 * The oscilloscope of the home page as a toy. A click on its screen (or Enter or Space) runs the
 * next of a few programs: a new waveform and its note, a Lissajous figure of a musical interval,
 * words and pictures drawn by the beam, a heartbeat, the spectrum of the waveform, a run of a
 * 16-step sequencer, an overload, a power cycle of the tube and, from the second round on, a
 * planet. The order is shuffled again for every round, so that the next click is hard to guess.
 * Most programs sound, quietly and briefly, as the module of a synthesizer would.
 *
 * The pages have no other JavaScript: Oscilloscope.svelte loads this file as a module script, and
 * the script finds the screen by its data attributes and draws into the paths already in it. The
 * motion keeps to the rules of the stylesheet: a program moves for a few seconds and stops, and
 * goes on while the pointer rests on the screen; with reduced motion it shows its last frame.
 */

const TAU = 2 * Math.PI;
const WIDTH = 480;
const HEIGHT = 260;
const MID = HEIGHT / 2;
/** Waveforms are sampled every STEP across the screen. */
const STEP = 2;
const SAMPLES = WIDTH / STEP + 1;
const AMP = 70;
/** A waveform runs left by one period in SCROLL seconds, as the saw does in the stylesheet. */
const SCROLL = 1.6;
/** Seconds in which one waveform turns into the next. */
const MORPH = 0.35;
const SEQ_STEP = 0.125;
const VOLUME = 0.22;
const LED_RED = '#ff4d4d';
/** A minor pentatonic, from A2 to A5, as MIDI notes. */
const SCALE = [45, 48, 50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81];
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
/** Milliseconds per division the timebase offers. */
const TIMEBASES = [0.2, 0.5, 1, 2, 5];
/** Intervals of the Lissajous figures, as ratios of the two frequencies. */
const INTERVALS = /** @type {const} */ ([
  ['octave', 1, 2],
  ['fifth', 2, 3],
  ['fourth', 3, 4],
  ['third', 4, 5],
  ['sixth', 3, 5],
]);
/** Programs of a round; the planet joins from the second round. */
const ROUND = ['wave', 'wave', 'wave', 'xy', 'xy', 'write', 'write', 'ecg', 'fft', 'seq'];
const MOTION_ONLY = ['glitch', 'power'];
/** When the heart drawn by the beam beats, in seconds after it starts. */
const HEARTBEATS = [1.9, 2.15];

/**
 * @typedef {object} Labels What the screen and the readout under it say.
 * @property {string} ch Top left: the channel.
 * @property {string} time Top right: the timebase.
 * @property {string} volt Bottom left: the scale.
 * @property {string} freq Bottom right: the frequency.
 * @property {string} wave The readout under the screen.
 */

/**
 * @typedef {object} Frame What the screen shows at one moment.
 * @property {number[][]} lines Polylines, each a flat list of x and y.
 * @property {number[]} [ys] Heights of a waveform, sampled every STEP from the left edge.
 * @property {number[]} [beam] Where the beam is while it draws, as x and y.
 * @property {number} [alpha] Brightness of the trace and the labels, 0 to 1.
 * @property {boolean} [dark] Hides the labels on the screen.
 * @property {string} [led] Color of the LED, or "off".
 * @property {Partial<Labels>} [labels] Labels that change as the program runs.
 */

/**
 * @typedef {object} Shape A waveform the oscillator makes.
 * @property {string} name Name on the readout.
 * @property {OscillatorType | 'fm' | 'noise'} osc How it sounds.
 * @property {number} level Loudness of its note; square waves sound louder than sines.
 * @property {(phase: number, t: number) => number} fn Level from -1 to 1 at a phase of a period,
 *   t seconds after the waveform appeared.
 * @property {number} [amp] Height on the screen, if not AMP.
 */

/**
 * @typedef {object} Wave A waveform as the screen shows it.
 * @property {string} shape Key of SHAPES.
 * @property {number} hz Frequency of the note.
 * @property {number} ms Milliseconds per division.
 * @property {number} period Screen units per period.
 * @property {number} amp Height on the screen.
 */

/**
 * @typedef {object} Program What a click starts.
 * @property {string} kind Key of PROGRAMS.
 * @property {number} duration Seconds it moves by itself.
 * @property {boolean} live Whether it goes on moving while the pointer rests on the screen.
 * @property {boolean} [restore] Whether the last waveform comes back when it ends.
 * @property {Labels} labels What the labels say while it runs.
 * @property {number} clock Seconds it has run.
 * @property {(t: number) => Frame} frame What the screen shows t seconds after it started.
 * @property {(sound: Sound, still: boolean) => void} [sound] Plays its sounds when it starts.
 * @property {(x: number, y: number) => void} [onBeam] Follows the beam while it draws.
 * @property {(screen: SVGSVGElement) => void} [effect] Moves the whole screen.
 * @property {Wave} [wave] The waveform it shows, if it shows one.
 */

/** @typedef {Program & { wave: Wave }} WaveProgram */

/**
 * @typedef {object} Texts Texts of the page's language, from src/lib/i18n/messages.
 * @property {string} button Name of the screen as a button.
 * @property {string[]} words Words the beam writes.
 * @property {string} ecg Name of an ECG.
 * @property {string} cosmos Readout of the planet.
 * @property {Record<string, string>} intervals Names of the intervals, by INTERVALS key.
 */

/**
 * @typedef {object} Context What a new program may draw on.
 * @property {WaveProgram} base The last waveform.
 * @property {Texts} texts Texts of the page's language.
 * @property {string} locale Language of the page, for numbers.
 * @property {() => number} random Source of chance, from 0 to 1.
 * @property {number[] | null} from Heights of the last frame, if it showed a waveform.
 */

/** @type {Record<string, Shape>} */
export const SHAPES = {
  sine: { name: 'Sine', osc: 'sine', level: 0.34, fn: p => Math.sin(TAU * p) },
  square: { name: 'Square', osc: 'square', level: 0.15, fn: p => (p < 0.5 ? 1 : -1) },
  triangle: {
    name: 'Tri',
    osc: 'triangle',
    level: 0.34,
    fn: p => (p < 0.5 ? 4 * p - 1 : 3 - 4 * p),
  },
  saw: { name: 'Saw', osc: 'sawtooth', level: 0.18, fn: p => 2 * p - 1 },
  ramp: { name: 'Ramp', osc: 'sawtooth', level: 0.18, fn: p => 1 - 2 * p },
  pwm: {
    name: 'PWM',
    osc: 'square',
    level: 0.15,
    fn: (p, t) => (p < 0.5 + 0.38 * Math.sin(t * 2.2) ? 1 : -1),
  },
  fm: {
    name: 'FM',
    osc: 'fm',
    level: 0.3,
    fn: (p, t) => Math.sin(TAU * p + (1.5 + 1.3 * Math.sin(t * 1.6)) * Math.sin(TAU * 2 * p)),
  },
  noise: { name: 'Noise', osc: 'noise', level: 0.2, amp: 44, fn: () => Math.random() * 2 - 1 },
};

/**
 * @param {number} midi
 * @returns {number}
 */
export const midiToHz = midi => 440 * 2 ** ((midi - 69) / 12);

/**
 * @param {number} midi
 * @returns {string} E.g. A4.
 */
export const noteName = midi => `${NOTE_NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;

/**
 * @template T
 * @param {readonly T[]} items
 * @param {() => number} random
 * @returns {T}
 */
const pick = (items, random) => items[Math.floor(random() * items.length)];

/**
 * @param {number} value
 * @returns {number}
 */
const clamp01 = value => Math.max(0, Math.min(1, value));

/**
 * @param {number} value
 * @returns {number}
 */
const ease = value => 1 - (1 - clamp01(value)) ** 3;

/**
 * A short swell that starts at 0 and dies away.
 * @param {number} u Seconds since it started.
 * @returns {number}
 */
const bump = u => (u < 0 ? 0 : Math.min(1, u * 40) * Math.exp(-u * 12));

/**
 * A timebase that shows between one and four periods of a frequency.
 * @param {number} hz
 * @param {() => number} random
 * @returns {{ ms: number, period: number }}
 */
export function timebase(hz, random) {
  const fits = TIMEBASES.filter(ms => {
    const period = 60000 / hz / ms;
    return period >= 50 && period <= 240;
  });
  const ms = fits.length ? pick(fits, random) : 1;
  return { ms, period: 60000 / hz / ms };
}

/**
 * Heights of a waveform across the screen.
 * @param {Wave} wave
 * @param {number} t Seconds since the waveform appeared.
 * @param {number} [gain] Share of the full height.
 * @returns {number[]}
 */
export function sampleWave(wave, t, gain = 1) {
  const { fn } = SHAPES[wave.shape];
  const offset = (t / SCROLL) * wave.period;
  const ys = [];
  for (let i = 0; i < SAMPLES; i++) {
    const phase = ((((i * STEP + offset) / wave.period) % 1) + 1) % 1;
    ys.push(MID - wave.amp * gain * fn(phase, t));
  }
  return ys;
}

/**
 * @param {number[]} ys
 * @returns {number[]}
 */
const waveLine = ys => ys.flatMap((y, i) => [i * STEP, y]);

/** @returns {number[]} */
const flatLine = () => Array.from({ length: SAMPLES }, () => MID);

/**
 * @param {number[][]} lines
 * @returns {string} Path data, with coordinates to a tenth.
 */
export function toPath(lines) {
  let d = '';
  for (const line of lines) {
    for (let i = 0; i + 1 < line.length; i += 2) {
      d += `${i ? 'L' : 'M'}${Math.round(line[i] * 10) / 10} ${Math.round(line[i + 1] * 10) / 10}`;
    }
  }
  return d;
}

/**
 * Points along a polyline, at most `spacing` apart, so that the beam draws it at an even speed.
 * @param {number[]} line
 * @param {number} [spacing]
 * @returns {number[]}
 */
export function resample(line, spacing = 3) {
  const out = [line[0], line[1]];
  for (let i = 2; i + 1 < line.length; i += 2) {
    const [x0, y0, x1, y1] = [line[i - 2], line[i - 1], line[i], line[i + 1]];
    const count = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / spacing));
    for (let k = 1; k <= count; k++) {
      out.push(x0 + ((x1 - x0) * k) / count, y0 + ((y1 - y0) * k) / count);
    }
  }
  return out;
}

/**
 * The part of the lines the beam has drawn so far, and where the beam is.
 * @param {number[][]} lines
 * @param {number} fraction
 * @returns {Frame}
 */
export function partial(lines, fraction) {
  if (fraction >= 1) return { lines };
  const total = lines.reduce((sum, line) => sum + line.length / 2, 0);
  let left = Math.round(clamp01(fraction) * total);
  const shown = [];
  for (const line of lines) {
    if (left <= 0) break;
    const take = Math.min(line.length / 2, left);
    shown.push(line.slice(0, take * 2));
    left -= take;
  }
  const last = shown.at(-1);
  return { lines: shown, beam: last ? last.slice(-2) : undefined };
}

/**
 * Points on an arc of an ellipse; y grows downwards, so angles from 0 to π are its lower half.
 * @param {number} cx
 * @param {number} cy
 * @param {number} rx
 * @param {number} ry
 * @param {number} from
 * @param {number} to
 * @param {number} [count]
 * @returns {number[]}
 */
function arc(cx, cy, rx, ry, from, to, count = 64) {
  const line = [];
  for (let i = 0; i <= count; i++) {
    const angle = from + ((to - from) * i) / count;
    line.push(cx + rx * Math.cos(angle), cy + ry * Math.sin(angle));
  }
  return line;
}

/* The beam's letters: strokes in a cell 4 wide and 6 high, y down, angular like a vector display. */
const ACUTE = [1.6, -0.7, 2.8, -1.9];
const C = [4, 1, 3, 0, 1, 0, 0, 1, 0, 5, 1, 6, 3, 6, 4, 5];
const S = [4, 1, 3, 0, 1, 0, 0, 1, 0, 2, 1, 3, 3, 3, 4, 4, 4, 5, 3, 6, 1, 6, 0, 5];

/** @type {Record<string, number[][]>} */
const GLYPHS = {
  C: [C],
  Ć: [C, ACUTE],
  E: [
    [4, 0, 0, 0, 0, 6, 4, 6],
    [0, 3, 3, 3],
  ],
  H: [
    [0, 0, 0, 6],
    [4, 0, 4, 6],
    [0, 3, 4, 3],
  ],
  J: [[1, 0, 4, 0, 4, 5, 3, 6, 1, 6, 0, 5]],
  K: [
    [0, 0, 0, 6],
    [4, 0, 0, 3.5],
    [1.4, 2.3, 4, 6],
  ],
  L: [[0, 0, 0, 6, 4, 6]],
  O: [[1, 0, 3, 0, 4, 1, 4, 5, 3, 6, 1, 6, 0, 5, 0, 1, 1, 0]],
  S: [S],
  Ś: [S, ACUTE],
  Y: [
    [0, 0, 2, 3, 4, 0],
    [2, 3, 2, 6],
  ],
  Z: [[0, 0, 4, 0, 0, 6, 4, 6]],
  '!': [
    [2, 0, 2, 4],
    [2, 5.4, 2, 6],
  ],
  ' ': [],
};

/**
 * @param {string} word
 * @returns {boolean} Whether the beam has a letter for every character of the word.
 */
export const canWrite = word => word.length > 0 && [...word].every(char => char in GLYPHS);

/**
 * A word in the beam's letters, in the middle of the screen.
 * @param {string} word
 * @returns {number[][]}
 */
export function wordLines(word) {
  const chars = [...word];
  const units = chars.length * 6 - 2;
  const size = Math.min(17, 380 / units);
  const left = WIDTH / 2 - (units * size) / 2;
  const top = MID - 3 * size;
  return chars.flatMap((char, index) =>
    (GLYPHS[char] ?? []).map(stroke =>
      resample(stroke.map((v, i) => (i % 2 ? top + v * size : left + (index * 6 + v) * size)))
    )
  );
}

/**
 * A heart that beats twice once it is drawn.
 * @param {number} t
 * @returns {number[][]}
 */
function heartLines(t) {
  const scale = 6 * (1 + 0.08 * bump(t - HEARTBEATS[0]) + 0.05 * bump(t - HEARTBEATS[1]));
  const line = [];
  for (let i = 0; i <= 240; i++) {
    const a = (i / 240) * TAU;
    const x = 16 * Math.sin(a) ** 3;
    const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
    line.push(WIDTH / 2 + x * scale, 122 - y * scale);
  }
  return [resample(line)];
}

/**
 * A smiling face that winks once it is drawn.
 * @param {number} t
 * @returns {number[][]}
 */
function smileLines(t) {
  const leftEye = t > 2.1 ? [199, 106, 223, 106] : [211, 94, 211, 116];
  return [
    arc(240, 130, 96, 96, -Math.PI / 2, 1.5 * Math.PI, 160),
    resample(leftEye),
    resample([269, 94, 269, 116]),
    arc(240, 126, 56, 52, 0.18 * Math.PI, 0.82 * Math.PI, 40),
  ];
}

/**
 * Magnitudes of the first harmonics of one period of a waveform.
 * @param {(phase: number, t: number) => number} fn
 * @param {number} t
 * @param {number} [count]
 * @returns {number[]}
 */
export function spectrum(fn, t, count = 16) {
  const size = 128;
  const levels = Array.from({ length: size }, (_, k) => fn(k / size, t));
  return Array.from({ length: count }, (_, index) => {
    let re = 0;
    let im = 0;
    levels.forEach((level, k) => {
      re += level * Math.cos((TAU * (index + 1) * k) / size);
      im -= level * Math.sin((TAU * (index + 1) * k) / size);
    });
    return (Math.hypot(re, im) * 2) / size;
  });
}

/**
 * A heartbeat as an ECG shows it: P wave, QRS and T wave.
 * @param {number} u Seconds since the beat began.
 * @returns {number}
 */
export function ecgLevel(u) {
  /**
   * @param {number} at
   * @param {number} width
   * @param {number} height
   * @returns {number}
   */
  const wave = (at, width, height) => height * Math.exp(-(((u - at) / width) ** 2) / 2);
  return (
    wave(0.12, 0.022, 0.12) +
    wave(0.235, 0.008, -0.14) +
    wave(0.26, 0.011, 1) +
    wave(0.285, 0.009, -0.28) +
    wave(0.46, 0.04, 0.3)
  );
}

/**
 * A 16-step phrase in the scale: a call of eight steps with a few rests, and its answer.
 * @param {() => number} random
 * @returns {(number | null)[]}
 */
export function melody(random) {
  let index = 4 + Math.floor(random() * 6);
  /** @type {(number | null)[]} */
  const call = [];
  for (let i = 0; i < 8; i++) {
    call.push(i > 0 && random() < 0.2 ? null : SCALE[index]);
    index = Math.max(2, Math.min(13, index + Math.floor(random() * 5) - 2));
  }
  return [...call, ...call.slice(0, 6), SCALE[index], SCALE[Math.max(2, index - 2)]];
}

/**
 * Plays a waveform as a note.
 * @param {Sound} sound
 * @param {Wave} wave
 * @param {number} delay
 * @param {number} length
 */
function playWave(sound, wave, delay, length) {
  const { osc, level } = SHAPES[wave.shape];
  if (osc === 'noise') sound.noise(delay, length, level);
  else if (osc === 'fm') sound.fm(wave.hz, delay, length, level);
  else sound.note(osc, wave.hz, delay, length, level);
}

/**
 * Shows a waveform: it grows out of the last one, runs for a while and stops.
 * @param {Wave} wave
 * @param {Labels} labels
 * @param {number[] | null} from
 * @returns {WaveProgram}
 */
export function wavePlayer(wave, labels, from) {
  return {
    kind: 'wave',
    duration: from ? 2.4 : 0,
    live: true,
    labels,
    clock: 0,
    wave,
    frame: t => {
      const ys = sampleWave(wave, t);
      if (from && t < MORPH) {
        const k = ease(t / MORPH);
        ys.forEach((y, i) => (ys[i] = from[i] + (y - from[i]) * k));
      }
      return { lines: [waveLine(ys)], ys };
    },
    sound: sound => playWave(sound, wave, 0, 0.45),
  };
}

/**
 * A new waveform, on a note of the scale.
 * @param {Context} ctx
 * @returns {WaveProgram}
 */
function waveProgram(ctx) {
  const shape = pick(
    Object.keys(SHAPES).filter(key => key !== ctx.base.wave.shape),
    ctx.random
  );
  const midi = pick(SCALE, ctx.random);
  const hz = midiToHz(midi);
  const { ms, period } = timebase(hz, ctx.random);
  const { name, amp = AMP } = SHAPES[shape];
  const noise = shape === 'noise';
  return wavePlayer(
    { shape, hz, ms, period, amp },
    {
      ch: 'CH1',
      time: `${ms.toLocaleString(ctx.locale)} ms/div`,
      volt: '1 V/div',
      freq: noise ? '— Hz' : `${Math.round(hz)} Hz`,
      wave: noise ? name : `${name} · ${noteName(midi)}`,
    },
    ctx.from
  );
}

/**
 * Labels of the X-Y mode, where one channel moves the beam across and the other up and down.
 * @param {string} freq
 * @param {string} wave
 * @returns {Labels}
 */
const xyLabels = (freq, wave) => ({ ch: 'CH1 · CH2', time: 'X-Y', volt: '1 V/div', freq, wave });

/**
 * A Lissajous figure of two notes a musical interval apart, turning slowly.
 * @param {Context} ctx
 * @returns {Program}
 */
function xyProgram(ctx) {
  const [key, low, high] = pick(INTERVALS, ctx.random);
  const root = midiToHz(pick([45, 48, 50, 52, 55], ctx.random));
  /**
   * @param {number} phase
   * @returns {number[]}
   */
  const figure = phase => {
    const line = [];
    for (let i = 0; i <= 600; i++) {
      const angle = (i / 600) * TAU;
      line.push(WIDTH / 2 + 150 * Math.sin(low * angle + phase), MID - 95 * Math.sin(high * angle));
    }
    return line;
  };
  return {
    kind: 'xy',
    duration: 4,
    live: true,
    labels: xyLabels(`${high}:${low}`, `X-Y · ${ctx.texts.intervals[key] ?? key}`),
    clock: 0,
    frame: t => partial([figure(t * 0.9)], t / 0.9),
    sound: sound => {
      sound.note('triangle', root, 0, 1.6, 0.26, 0.03);
      sound.note('triangle', (root * high) / low, 0, 1.6, 0.26, 0.03);
    },
  };
}

/**
 * A word, a heart or a face drawn by the beam, which hums at the pitch of its height.
 * @param {Context} ctx
 * @returns {Program}
 */
function writeProgram(ctx) {
  const item = pick([...ctx.texts.words.filter(canWrite), 'heart', 'smile'], ctx.random);
  const draw = 1.6;
  const word = item === 'heart' || item === 'smile' ? [] : wordLines(item);
  /** @type {(t: number) => number[][]} */
  const lines = item === 'heart' ? heartLines : item === 'smile' ? smileLines : () => word;
  /** @type {((hz: number) => void) | undefined} */
  let glide;
  return {
    kind: 'write',
    duration: 2.6,
    live: false,
    labels: xyLabels('— Hz', 'X-Y'),
    clock: 0,
    frame: t => partial(lines(t), t / draw),
    sound: (sound, still) => {
      if (!still) glide = sound.voice(draw);
      if (item === 'heart') HEARTBEATS.forEach(at => sound.thump(at, 0.5));
    },
    onBeam: (x, y) => glide?.(160 + (HEIGHT - y) * 2.2 + x * 0.25),
  };
}

/**
 * An ECG sweep: the beam writes the trace from left to right over the last one.
 * @param {number} t
 * @param {number} beat Seconds per beat.
 * @returns {Frame}
 */
function ecgFrame(t, beat) {
  const speed = 300;
  const head = (t * speed) % WIDTH;
  /**
   * @param {number} tau
   * @returns {number}
   */
  const level = tau => 150 - 80 * ecgLevel(((tau % beat) + beat) % beat);
  const now = [];
  const before = [];
  for (let x = 0; x <= WIDTH; x++) {
    if (x <= head) now.push(x, level(t - (head - x) / speed));
    const tau = t - (head + WIDTH - x) / speed;
    if (x >= head + 24 && tau >= 0) before.push(x, level(tau));
  }
  const u = ((t % beat) + beat) % beat;
  return {
    lines: [now, before],
    beam: [head, level(t)],
    led: u > 0.25 && u < 0.4 ? LED_RED : undefined,
  };
}

/**
 * A heartbeat with its thumps.
 * @param {Context} ctx
 * @returns {Program}
 */
function ecgProgram(ctx) {
  const bpm = 60 + Math.floor(ctx.random() * 31);
  const beat = 60 / bpm;
  const duration = 4.2;
  return {
    kind: 'ecg',
    duration,
    live: true,
    labels: {
      ch: 'CH1',
      time: '200 ms/div',
      volt: '1 mV/div',
      freq: `${bpm} BPM`,
      wave: ctx.texts.ecg,
    },
    clock: 0,
    frame: t => ecgFrame(t, beat),
    sound: sound => {
      for (let at = 0.26; at < duration; at += beat) {
        sound.thump(at, 0.7);
        sound.thump(at + 0.2, 0.35);
      }
    },
  };
}

/**
 * The spectrum of the last waveform: its first 16 harmonics, 10 dB per division.
 * @param {Context} ctx
 * @returns {Program}
 */
function fftProgram(ctx) {
  const { wave } = ctx.base;
  const shape = SHAPES[wave.shape];
  return {
    kind: 'fft',
    duration: 2.4,
    live: true,
    labels: {
      ch: 'FFT',
      time: '10 dB/div',
      volt: 'H1–H16',
      freq: wave.shape === 'noise' ? '— Hz' : `${Math.round(wave.hz)} Hz`,
      wave: `FFT · ${shape.name}`,
    },
    clock: 0,
    frame: t => {
      const levels = spectrum(shape.fn, t);
      const top = Math.max(...levels) || 1;
      const lines = levels.map((level, i) => {
        const db = 20 * Math.log10(level / top || 1e-9);
        const grow = ease((t - i * 0.05) / 0.5) * (1 + 0.04 * Math.sin(t * 9 + i * 1.7));
        const x = 30 + i * 28;
        return [x, 234, x, 234 - Math.max(0, (db + 35) / 35) * 182 * grow];
      });
      return { lines };
    },
    sound: sound => playWave(sound, wave, 0, 0.8),
  };
}

/**
 * A run of the sequencer: 16 steps of a phrase in the last waveform. Each note shows as its
 * waveform, as tall as the note is loud, and the LED flashes with it.
 * @param {Context} ctx
 * @returns {Program}
 */
function seqProgram(ctx) {
  const shape = ctx.base.wave.shape === 'noise' ? 'saw' : ctx.base.wave.shape;
  const notes = melody(ctx.random);
  /**
   * @param {number} hz
   * @returns {Wave}
   */
  const waveAt = hz => ({ shape, hz, ms: 2, period: 30000 / hz, amp: AMP });
  return {
    kind: 'seq',
    duration: notes.length * SEQ_STEP + 0.2,
    live: false,
    restore: true,
    labels: { ch: 'CH1', time: '2 ms/div', volt: '1 V/div', freq: '— Hz', wave: 'Seq · 16' },
    clock: 0,
    frame: t => {
      const index = Math.min(notes.length - 1, Math.floor(t / SEQ_STEP));
      const note = notes[index];
      const local = t - index * SEQ_STEP;
      if (note === null)
        return { lines: [waveLine(flatLine())], led: 'off', labels: { freq: '— Hz' } };
      const hz = midiToHz(note);
      const ys = sampleWave(waveAt(hz), local, Math.exp(-local * 6));
      return {
        lines: [waveLine(ys)],
        ys,
        led: local < 0.06 ? undefined : 'off',
        labels: { freq: `${Math.round(hz)} Hz` },
      };
    },
    sound: sound =>
      notes.forEach((note, i) => {
        if (note !== null) playWave(sound, waveAt(midiToHz(note)), i * SEQ_STEP, SEQ_STEP * 1.4);
      }),
  };
}

/**
 * An overload: the waveform clips, tears and shakes the screen, then comes back.
 * @param {Context} ctx
 * @returns {Program}
 */
function glitchProgram(ctx) {
  const { base, random } = ctx;
  return {
    kind: 'glitch',
    duration: 1.1,
    live: false,
    restore: true,
    labels: { ...base.labels, freq: 'CLIP', wave: 'Overload' },
    clock: 0,
    frame: t => {
      const drive = 1 + 1.9 * (1 - t / 1.1);
      const tear = random() < 0.3 ? Math.floor(random() * SAMPLES) : SAMPLES;
      const ys = (base.frame(base.clock).ys ?? flatLine()).map((y, i) => {
        const level = MID + (y - MID) * drive + (random() - 0.5) * 10 + (i > tear ? 18 : 0);
        return Math.max(8, Math.min(HEIGHT - 8, level));
      });
      return {
        lines: [waveLine(ys)],
        alpha: 0.7 + random() * 0.3,
        led: random() < 0.5 ? LED_RED : 'off',
      };
    },
    sound: sound => {
      sound.note('sawtooth', base.wave.hz / 2, 0, 0.5, 0.2);
      sound.noise(0, 0.35, 0.25, 5000);
    },
    effect: screen => {
      const frames = Array.from({ length: 9 }, () => ({
        transform: `translate(${(random() - 0.5) * 7}px, ${(random() - 0.5) * 4}px)`,
        filter: `brightness(${1 + random() * 0.9}) hue-rotate(${Math.round((random() - 0.5) * 50)}deg)`,
        easing: 'steps(1)',
      }));
      screen.animate([...frames, { transform: 'none', filter: 'none' }], { duration: 650 });
    },
  };
}

/**
 * A frame of the tube turning off and on: the trace collapses to a line, then to a dot that fades,
 * the screen stays dark for a moment and the trace comes back with a flicker.
 * @param {number[]} ys
 * @param {number} t
 * @returns {Frame}
 */
export function powerFrame(ys, t) {
  if (t < 0.22) {
    const k = 1 - ease(t / 0.22);
    return { lines: [waveLine(ys.map(y => MID + (y - MID) * k))] };
  }
  if (t < 0.45) {
    const half = (WIDTH / 2) * (1 - ease((t - 0.22) / 0.23)) + 1;
    return { lines: [[WIDTH / 2 - half, MID, WIDTH / 2 + half, MID]], dark: true };
  }
  if (t < 1.3) {
    const alpha = Math.max(0, 1 - (t - 0.45) / 0.4);
    return { lines: [[WIDTH / 2 - 1, MID, WIDTH / 2 + 1, MID]], alpha, dark: true, led: 'off' };
  }
  const k = (t - 1.3) / 0.6;
  const alpha = k < 0.08 ? k * 9 : k < 0.14 ? 0.15 : Math.min(1, 0.15 + (k - 0.14) * 4);
  return { ...partial([waveLine(ys)], k * 1.4), alpha };
}

/**
 * The tube turns off and on again.
 * @param {Context} ctx
 * @returns {Program}
 */
function powerProgram(ctx) {
  const { base } = ctx;
  return {
    kind: 'power',
    duration: 1.9,
    live: false,
    restore: true,
    labels: base.labels,
    clock: 0,
    frame: t => powerFrame(base.frame(base.clock).ys ?? flatLine(), t),
    sound: sound => {
      sound.sweep(1400, 50, 0, 0.45);
      sound.thump(1.3, 0.4);
    },
  };
}

/**
 * A planet with a ring and a moon, as wireframe, turning among a few stars.
 * @param {number} t
 * @returns {number[][]}
 */
function planetLines(t) {
  const radius = 58;
  const tilt = 0.38;
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @returns {number[]}
   */
  const project = (x, y, z) => [
    WIDTH / 2 + radius * x,
    MID - radius * (y * Math.cos(tilt) - z * Math.sin(tilt)),
  ];
  /**
   * @param {(a: number) => number[]} point
   * @param {number} [count]
   * @returns {number[]}
   */
  const loop = (point, count = 64) =>
    Array.from({ length: count + 1 }, (_, i) => point((i / count) * TAU)).flat();
  const spin = t * 0.6;
  const meridians = [0, 1, 2, 3, 4, 5].map(m => {
    const lon = spin + (m * Math.PI) / 6;
    return loop(a =>
      project(Math.cos(a) * Math.sin(lon), Math.sin(a), Math.cos(a) * Math.cos(lon))
    );
  });
  const parallels = [-0.75, 0, 0.75].map(lat =>
    loop(a => project(Math.cos(lat) * Math.sin(a), Math.sin(lat), Math.cos(lat) * Math.cos(a)))
  );
  const rings = [1.85, 2.1].map(r => loop(a => project(r * Math.cos(a), 0, r * Math.sin(a)), 96));
  const [mx, my] = project(
    2.7 * Math.cos(t * 1.1),
    0.3 * Math.sin(t * 1.1),
    2.7 * Math.sin(t * 1.1)
  );
  return [...meridians, ...parallels, ...rings, arc(mx, my, 6, 6, 0, TAU, 24)];
}

/**
 * The rare one: a planet, and a pad that sounds like space.
 * @param {Context} ctx
 * @returns {Program}
 */
function cosmosProgram(ctx) {
  const stars = Array.from({ length: 14 }, () => {
    const x = 6 + ctx.random() * (WIDTH - 12);
    const y = 6 + ctx.random() * (HEIGHT - 12);
    return [x, y, x + 1.2, y];
  });
  return {
    kind: 'cosmos',
    duration: 5,
    live: true,
    labels: xyLabels('∞ Hz', ctx.texts.cosmos),
    clock: 0,
    frame: t => partial([...stars, ...planetLines(t)], t / 1.4),
    sound: sound => sound.pad([110, 164.81, 220], 4),
  };
}

/** @type {Record<string, (ctx: Context) => Program>} */
const PROGRAMS = {
  wave: waveProgram,
  xy: xyProgram,
  write: writeProgram,
  ecg: ecgProgram,
  fft: fftProgram,
  seq: seqProgram,
  glitch: glitchProgram,
  power: powerProgram,
  cosmos: cosmosProgram,
};

/**
 * @param {string} kind
 * @param {Context} ctx
 * @returns {Program}
 */
export const makeProgram = (kind, ctx) => (PROGRAMS[kind] ?? waveProgram)(ctx);

/**
 * The programs of a round, shuffled, with no program twice in a row. The first round starts with a
 * new waveform, so that the first click shows plainly what clicks do.
 * @param {number} index Number of the round, from 0.
 * @param {string} last The program that ran last.
 * @param {() => number} random
 * @param {boolean} [still] Leaves out the programs that are nothing but motion.
 * @returns {string[]}
 */
export function shuffleRound(index, last, random, still = false) {
  const kinds = [...ROUND, ...MOTION_ONLY, ...(index > 0 ? ['cosmos'] : [])].filter(
    kind => !still || !MOTION_ONLY.includes(kind)
  );
  for (let attempt = 0; attempt < 100; attempt++) {
    for (let i = kinds.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
    }
    if (index === 0) kinds.unshift(...kinds.splice(kinds.indexOf('wave'), 1));
    if (kinds[0] !== last && kinds.every((kind, i) => kind !== kinds[i + 1])) break;
  }
  return kinds;
}

/**
 * Short sounds of the programs, through one quiet output. Each program plays into a bus of its
 * own, which the next program fades out.
 */
class Sound {
  constructor() {
    this.ctx = new AudioContext();
    this.master = this.ctx.createGain();
    this.master.gain.value = VOLUME;
    this.master.connect(this.ctx.destination);
    this.bus = this.ctx.createGain();
    this.bus.connect(this.master);
  }

  /** Fades out what the last program still plays and gives the next one a bus of its own. */
  next() {
    const old = this.bus;
    old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.02);
    setTimeout(() => old.disconnect(), 500);
    this.bus = this.ctx.createGain();
    this.bus.connect(this.master);
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  /**
   * @param {number} delay
   * @returns {number} The time of the audio clock `delay` seconds from now.
   */
  at(delay) {
    return this.ctx.currentTime + 0.01 + delay;
  }

  /**
   * A gain into the bus that opens in `attack` seconds and dies away by `end`.
   * @param {number} start
   * @param {number} end
   * @param {number} peak
   * @param {number} [attack]
   * @returns {GainNode}
   */
  envelope(start, end, peak, attack = 0.005) {
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0005, end);
    gain.connect(this.bus);
    return gain;
  }

  /**
   * @param {OscillatorType} type
   * @param {number} hz
   * @param {number} start
   * @param {number} end
   * @param {AudioNode} output
   * @returns {OscillatorNode}
   */
  oscillator(type, hz, start, end, output) {
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(hz, start);
    osc.connect(output);
    osc.start(start);
    osc.stop(end + 0.05);
    return osc;
  }

  /**
   * @param {OscillatorType} type
   * @param {number} hz
   * @param {number} delay
   * @param {number} length
   * @param {number} [peak]
   * @param {number} [attack]
   */
  note(type, hz, delay, length, peak = 0.3, attack = 0.005) {
    const start = this.at(delay);
    this.oscillator(
      type,
      hz,
      start,
      start + length,
      this.envelope(start, start + length, peak, attack)
    );
  }

  /**
   * A bell-like FM note whose brightness fades.
   * @param {number} hz
   * @param {number} delay
   * @param {number} length
   * @param {number} peak
   */
  fm(hz, delay, length, peak) {
    const start = this.at(delay);
    const end = start + length;
    const carrier = this.oscillator('sine', hz, start, end, this.envelope(start, end, peak));
    const depth = this.ctx.createGain();
    depth.gain.setValueAtTime(hz * 2.8, start);
    depth.gain.linearRampToValueAtTime(hz * 0.4, end);
    depth.connect(carrier.frequency);
    this.oscillator('sine', hz * 2, start, end, depth);
  }

  /**
   * @param {number} delay
   * @param {number} length
   * @param {number} peak
   * @param {number} [cutoff]
   */
  noise(delay, length, peak, cutoff = 3000) {
    const start = this.at(delay);
    const { sampleRate } = this.ctx;
    const buffer = this.ctx.createBuffer(1, Math.ceil(sampleRate * length), sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.frequency.value = cutoff;
    source.connect(filter).connect(this.envelope(start, start + length, peak));
    source.start(start);
  }

  /**
   * A low thump, as of a heart or a relay.
   * @param {number} delay
   * @param {number} peak
   */
  thump(delay, peak) {
    const start = this.at(delay);
    const end = start + 0.22;
    const osc = this.oscillator('sine', 110, start, end, this.envelope(start, end, peak, 0.004));
    osc.frequency.exponentialRampToValueAtTime(42, start + 0.12);
  }

  /**
   * @param {number} from
   * @param {number} to
   * @param {number} delay
   * @param {number} length
   */
  sweep(from, to, delay, length) {
    const start = this.at(delay);
    const osc = this.oscillator(
      'sine',
      from,
      start,
      start + length,
      this.envelope(start, start + length, 0.25)
    );
    osc.frequency.exponentialRampToValueAtTime(to, start + length);
  }

  /**
   * A soft tone for the beam while it draws.
   * @param {number} length
   * @returns {(hz: number) => void} Sets its pitch.
   */
  voice(length) {
    const start = this.at(0);
    const end = start + length;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.12, start + 0.05);
    gain.gain.setValueAtTime(0.12, end - 0.1);
    gain.gain.linearRampToValueAtTime(0, end);
    gain.connect(this.bus);
    const osc = this.oscillator('triangle', 300, start, end, gain);
    return hz => osc.frequency.setTargetAtTime(hz, this.ctx.currentTime, 0.015);
  }

  /**
   * A slow chord of detuned saws through a filter that opens and closes.
   * @param {number[]} chord
   * @param {number} length
   */
  pad(chord, length) {
    const start = this.at(0);
    const end = start + length;
    const filter = this.ctx.createBiquadFilter();
    filter.Q.value = 6;
    filter.frequency.setValueAtTime(200, start);
    filter.frequency.exponentialRampToValueAtTime(1800, start + length / 2);
    filter.frequency.exponentialRampToValueAtTime(300, end);
    filter.connect(this.envelope(start, end, 0.16, 0.8));
    for (const hz of chord) {
      for (const detune of [-8, 8]) {
        this.oscillator('sawtooth', hz, start, end, filter).detune.value = detune;
      }
    }
  }
}

/** @returns {Sound | null} Sound, where the browser has it. */
function makeSound() {
  try {
    return typeof AudioContext === 'function' ? new Sound() : null;
  } catch {
    return null;
  }
}

/** The screen: its trace, the beam, the labels and the LED. */
class Screen {
  /**
   * @param {HTMLElement} figure
   * @param {SVGGElement} trace
   */
  constructor(figure, trace) {
    const [glow, line] = trace.querySelectorAll('path');
    this.trace = trace;
    this.paths = [glow, line];
    /** @type {Record<string, Element>} */
    this.slots = {};
    for (const slot of figure.querySelectorAll('[data-slot]')) {
      this.slots[slot.getAttribute('data-slot') ?? ''] = slot;
    }
    const led = figure.querySelector('.led');
    this.led = led instanceof HTMLElement ? led : null;
    this.ledColor = this.led?.style.getPropertyValue('--led') ?? '';
    this.beam = [this.dot(7, 'var(--color-trace)', 0.3), this.dot(2.6, '#eafff1', 1)];
    this.d = '';
    /** @type {number[] | null} */
    this.lastYs = null;
  }

  /**
   * @param {number} r
   * @param {string} fill
   * @param {number} opacity
   * @returns {SVGCircleElement}
   */
  dot(r, fill, opacity) {
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', String(r));
    dot.style.fill = fill;
    dot.style.opacity = String(opacity);
    dot.style.display = 'none';
    this.trace.append(dot);
    return dot;
  }

  /** @returns {Labels} What the labels say now. */
  read() {
    /**
     * @param {string} key
     * @returns {string}
     */
    const text = key => this.slots[key]?.textContent ?? '';
    return {
      ch: text('ch'),
      time: text('time'),
      volt: text('volt'),
      freq: text('freq'),
      wave: text('wave'),
    };
  }

  /** Stops the motion of the stylesheet, so that the programs draw alone. */
  takeOver() {
    this.trace.style.animation = 'none';
    for (const path of this.paths) {
      path.style.animation = 'none';
      path.style.strokeDasharray = 'none';
    }
  }

  /** @param {Partial<Labels>} labels */
  label(labels) {
    for (const [key, text] of Object.entries(labels)) {
      const slot = this.slots[key];
      if (slot && slot.textContent !== text) slot.textContent = text;
    }
  }

  /** @param {Frame} frame */
  render(frame) {
    const d = toPath(frame.lines);
    if (d !== this.d) {
      for (const path of this.paths) path.setAttribute('d', d);
      this.d = d;
    }
    this.lastYs = frame.ys ?? null;
    const alpha = frame.alpha ?? 1;
    this.trace.style.opacity = String(alpha);
    const texts = this.slots.ch?.parentElement;
    if (texts) texts.style.opacity = frame.dark ? '0' : String(0.75 * alpha);
    for (const dot of this.beam) {
      dot.style.display = frame.beam ? '' : 'none';
      if (frame.beam) {
        dot.setAttribute('cx', String(frame.beam[0]));
        dot.setAttribute('cy', String(frame.beam[1]));
      }
    }
    this.light(frame.led ?? this.ledColor);
    if (frame.labels) this.label(frame.labels);
  }

  /** @param {string} color A color, or "off". */
  light(color) {
    if (!this.led) return;
    this.led.classList.toggle('led-off', color === 'off');
    if (color !== 'off') this.led.style.setProperty('--led', color);
  }
}

/**
 * @param {string | null} json
 * @returns {Texts | null}
 */
function readTexts(json) {
  try {
    /** @type {unknown} */
    const texts = JSON.parse(json ?? '');
    return isTexts(texts) ? texts : null;
  } catch {
    return null;
  }
}

/**
 * @param {unknown} value
 * @returns {value is Texts}
 */
function isTexts(value) {
  return (
    typeof value === 'object' && value !== null && 'words' in value && Array.isArray(value.words)
  );
}

/** The toy: picks the programs and runs them on the screen. */
class Toy {
  /**
   * @param {SVGSVGElement} svg
   * @param {Screen} screen
   * @param {Texts} texts
   */
  constructor(svg, screen, texts) {
    this.svg = svg;
    this.screen = screen;
    this.texts = texts;
    this.locale = document.documentElement.lang || 'en';
    this.still = matchMedia('(prefers-reduced-motion: reduce)');
    /** @type {WaveProgram} */
    this.base = wavePlayer(
      { shape: 'saw', hz: 750, ms: 1, period: 80, amp: AMP },
      screen.read(),
      null
    );
    /** @type {Program} */
    this.current = this.base;
    screen.lastYs = this.base.frame(0).ys ?? null;
    /** @type {string[]} */
    this.round = [];
    this.rounds = 0;
    this.last = '';
    this.hovered = false;
    this.taken = false;
    this.raf = 0;
    this.then = 0;
    /** @type {Sound | null | undefined} */
    this.sound = undefined;
  }

  /** Runs the next program. */
  play() {
    if (!this.taken) {
      this.screen.takeOver();
      this.taken = true;
    }
    const still = this.still.matches;
    if (!this.round.length) this.round = shuffleRound(this.rounds++, this.last, Math.random, still);
    this.last = this.round.shift() ?? 'wave';
    const program = makeProgram(this.last, {
      base: this.base,
      texts: this.texts,
      locale: this.locale,
      random: Math.random,
      from: this.screen.lastYs,
    });
    if (program.kind === 'wave' && program.wave) this.base = /** @type {WaveProgram} */ (program);
    this.current = program;
    this.screen.label(program.labels);
    if (this.sound === undefined) this.sound = makeSound();
    if (this.sound) {
      this.sound.next();
      program.sound?.(this.sound, still);
    }
    if (!still) program.effect?.(this.svg);
    this.run();
  }

  /** Starts the frames, or with reduced motion shows the last frame of the program. */
  run() {
    if (this.still.matches) {
      if (this.taken) this.screen.render(this.current.frame(this.current.duration));
    } else if (!this.raf && this.taken) {
      this.then = performance.now();
      this.raf = requestAnimationFrame(now => this.tick(now));
    }
  }

  /** @param {number} now */
  tick(now) {
    let program = this.current;
    // Slow devices skip frames rather than slow down; after a hidden tab the program jumps ahead.
    program.clock += Math.min(0.25, Math.max(0, (now - this.then) / 1000));
    this.then = now;
    if (program.restore && program.clock >= program.duration) {
      program = this.current = this.base;
      this.screen.label(program.labels);
    }
    const frame = program.frame(program.clock);
    this.screen.render(frame);
    if (frame.beam) program.onBeam?.(frame.beam[0], frame.beam[1]);
    const moving = program.clock < program.duration || (this.hovered && program.live);
    this.raf = moving ? requestAnimationFrame(next => this.tick(next)) : 0;
  }

  /** Makes the screen a button and listens to it. */
  listen() {
    const { svg } = this;
    svg.setAttribute('role', 'button');
    svg.setAttribute('tabindex', '0');
    svg.setAttribute('aria-label', this.texts.button);
    svg.classList.add('scope-toy');
    this.screen.slots.wave?.setAttribute('aria-live', 'polite');
    svg.addEventListener('click', () => this.play());
    svg.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) this.play();
    });
    svg.addEventListener('pointerenter', () => {
      this.hovered = true;
      this.run();
    });
    svg.addEventListener('pointerleave', () => (this.hovered = false));
  }
}

if (typeof document !== 'undefined') {
  for (const figure of document.querySelectorAll('[data-scope-toy]')) {
    const svg = figure.querySelector('svg');
    const trace = figure.querySelector('.scope-trace');
    const texts = readTexts(figure.getAttribute('data-scope-toy'));
    if (figure instanceof HTMLElement && svg && trace instanceof SVGGElement && texts) {
      new Toy(svg, new Screen(figure, trace), texts).listen();
    }
  }
}
