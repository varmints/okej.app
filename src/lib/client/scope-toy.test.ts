import { describe, expect, it } from 'vitest';
import en from '#lib/i18n/messages/en';
import pl from '#lib/i18n/messages/pl';
import {
  SHAPES,
  canWrite,
  ecgLevel,
  makeProgram,
  melody,
  midiToHz,
  noteName,
  partial,
  powerFrame,
  sampleWave,
  shuffleRound,
  spectrum,
  timebase,
  toPath,
  wavePlayer,
  wordLines,
} from './scope-toy.js';

/**
 * A repeatable random sequence (mulberry32).
 * @param seed
 * @returns Numbers from 0 to 1.
 */
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let x = Math.imul(state ^ (state >>> 15), 1 | state);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

const kinds = ['wave', 'xy', 'write', 'ecg', 'fft', 'seq', 'glitch', 'power', 'cosmos'];

/**
 * What a program gets when the screen shows a waveform of `shape`.
 * @param seed
 * @param shape
 * @returns The context of a new program.
 */
function context(seed: number, shape = 'saw') {
  const wave = { shape, hz: 750, ms: 1, period: 80, amp: 70 };
  const labels = { ch: 'CH1', time: '1 ms/div', volt: '1 V/div', freq: '750 Hz', wave: 'Saw' };
  const base = wavePlayer(wave, labels, null);
  return {
    base,
    texts: pl.home.scopeToy,
    locale: 'pl',
    random: seeded(seed),
    from: base.frame(0).ys ?? null,
  };
}

describe('scope toy: notes and drawing', () => {
  it('names notes and their frequencies', () => {
    expect(midiToHz(69)).toBe(440);
    expect(noteName(69)).toBe('A4');
    expect(noteName(61)).toBe('C#4');
  });

  it('picks a timebase that shows one to four periods', () => {
    for (let midi = 45; midi <= 81; midi++) {
      const { period } = timebase(midiToHz(midi), seeded(midi));
      expect(period).toBeGreaterThanOrEqual(50);
      expect(period).toBeLessThanOrEqual(240);
    }
  });

  it('draws the saw of the page where the page draws it', () => {
    const ys = sampleWave({ shape: 'saw', hz: 750, ms: 1, period: 80, amp: 70 }, 0);
    expect(ys[0]).toBe(200);
    expect(ys[20]).toBe(130);
  });

  it('can write every word of every language', () => {
    for (const word of [...pl.home.scopeToy.words, ...en.home.scopeToy.words]) {
      expect(canWrite(word), word).toBe(true);
      const lines = wordLines(word).flat();
      expect(Math.min(...lines.filter((_, i) => i % 2 === 0))).toBeGreaterThan(40);
      expect(Math.max(...lines.filter((_, i) => i % 2 === 0))).toBeLessThan(440);
    }
    expect(canWrite('XYZ')).toBe(false);
  });
});

describe('scope toy: programs', () => {
  it('keeps every frame of every program finite and on the screen', () => {
    /** Coordinates off the screen (or not numbers), with where they came from. */
    const off: string[] = [];
    let slowest = 0;
    for (const shape of Object.keys(SHAPES)) {
      for (const kind of kinds) {
        const program = makeProgram(kind, context(kinds.indexOf(kind) + 1, shape));
        expect(program.labels.wave.length).toBeGreaterThan(0);
        for (let t = 0; t <= program.duration + 1; t += 0.07) {
          const started = performance.now();
          const { lines } = program.frame(t);
          slowest = Math.max(slowest, performance.now() - started);
          const values = lines.flat();
          const bad = values.findIndex(
            (value, i) => !(value >= -1 && value <= (i % 2 ? 261 : 481))
          );
          if (bad >= 0) off.push(`${kind} ${shape} at ${t.toFixed(2)}: ${values[bad]}`);
        }
      }
    }
    expect(off).toEqual([]);
    // A frame must leave time for the browser in a frame of 60 Hz.
    expect(slowest).toBeLessThan(8);
  });

  it('shows the harmonics of a square wave: odd ones, falling as 1/n', () => {
    const levels = spectrum(SHAPES.square.fn, 0);
    expect(levels[1]).toBeLessThan(1e-9);
    expect(levels[0] / levels[2]).toBeCloseTo(3, 1);
    expect(spectrum(SHAPES.sine.fn, 0)[1]).toBeLessThan(1e-9);
  });

  it('peaks the heartbeat at the R wave', () => {
    expect(ecgLevel(0.26)).toBeGreaterThan(0.9);
    expect(Math.abs(ecgLevel(0.7))).toBeLessThan(0.01);
  });

  it('writes a phrase of 16 steps in the scale', () => {
    const notes = melody(seeded(3));
    expect(notes).toHaveLength(16);
    expect(notes[0]).not.toBeNull();
  });

  it('draws part of a line up to the beam', () => {
    const line = [0, 0, 10, 0, 20, 0, 30, 0];
    expect(partial([line], 0.5)).toEqual({ lines: [[0, 0, 10, 0]], beam: [10, 0] });
    expect(partial([line], 1)).toEqual({ lines: [line] });
    expect(toPath([line])).toBe('M0 0L10 0L20 0L30 0');
  });

  it('turns the tube off to darkness and on again', () => {
    const ys = sampleWave({ shape: 'sine', hz: 440, ms: 1, period: 136, amp: 70 }, 0);
    expect(powerFrame(ys, 1).dark).toBe(true);
    expect(powerFrame(ys, 1.9).lines[0]).toHaveLength(ys.length * 2);
  });

  it('shuffles rounds with a waveform first and no program twice in a row', () => {
    let last = '';
    for (let index = 0; index < 20; index++) {
      const round = shuffleRound(index, last, seeded(index));
      if (index === 0) expect(round[0]).toBe('wave');
      expect(round[0]).not.toBe(last);
      round.forEach((kind, i) => expect(kind).not.toBe(round[i + 1]));
      expect(round.includes('cosmos')).toBe(index > 0);
      last = round.at(-1) ?? '';
    }
    expect(shuffleRound(1, '', seeded(1), true)).not.toContain('glitch');
  });
});
