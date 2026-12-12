<script lang="ts">
  import scopeToyScript from '#lib/client/scope-toy.js?url';
  import type { Messages } from '#lib/i18n/messages';
  import Led from './rack/Led.svelte';
  import PanelScrews from './rack/PanelScrews.svelte';

  interface Props {
    /** A sawtooth for the home page, a flat line for error pages. */
    signal: 'saw' | 'flat';
    /** Text alternative of the screen. */
    label: string;
    source: string;
    reading: string;
    /**
     * Texts of the toy the screen becomes when its script runs (src/lib/client/scope-toy.js):
     * a click shows something else. Without them the screen is only a picture.
     */
    toy?: Messages['home']['scopeToy'];
  }

  let { signal, label, source, reading, toy }: Props = $props();

  /** The saw runs one period (80) past the screen, so that the scrolling trace loops seamlessly. */
  const traces = {
    saw: 'M0 200L80 60V200L160 60V200L240 60V200L320 60V200L400 60V200L480 60V200L560 60',
    flat: 'M0 130H480',
  };

  /** Divisions are 60 wide and 52 high: at 1 ms and 1 V per division the saw is 750 Hz. */
  const frequencies = { saw: '750 Hz', flat: '— Hz' };

  /** Small marks on the axes every fifth of a division. */
  const axisMarks = [
    ...Array.from({ length: 41 }, (_, index) => `M${index * 12} 127V133`),
    ...Array.from({ length: 26 }, (_, index) => `M237 ${index * 10.4}H243`),
  ].join('');

  const trace = $derived(traces[signal]);
  const sweepId = $derived(`scope-sweep-${signal}`);
</script>

<svelte:head>
  {#if toy}
    <script type="module" src={scopeToyScript}></script>
  {/if}
</svelte:head>

<figure
  class="scope m-0 min-w-0 panel px-3.5 pb-3.5"
  data-scope-toy={toy ? JSON.stringify(toy) : undefined}
>
  <PanelScrews label="OSC" />
  <svg
    viewBox="0 0 480 260"
    role="img"
    aria-label={label}
    class="scope-screen mt-2 block h-auto w-full rounded-[3px] bg-scope shadow-[inset_0_0_0_1px_rgb(0_0_0/0.6)]"
  >
    <defs>
      <linearGradient id={sweepId} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="var(--color-trace)" stop-opacity="0" />
        <stop offset="0.8" stop-color="var(--color-trace)" stop-opacity="0.14" />
        <stop offset="1" stop-color="var(--color-trace)" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M0 52H480M0 104H480M0 156H480M0 208H480M60 0V260M120 0V260M180 0V260M300 0V260M360 0V260M420 0V260"
      class="stroke-scope-grid"
      stroke-width="1"
    />
    <path d="M0 130H480M240 0V260" class="stroke-scope-axis" stroke-width="1.5" />
    <path d={axisMarks} class="stroke-scope-axis" stroke-width="1" />
    <g class={{ 'scope-trace': signal === 'saw' }}>
      <path
        d={trace}
        fill="none"
        class="stroke-trace"
        stroke-width="7"
        stroke-linejoin="round"
        opacity="0.18"
      />
      <path
        d={trace}
        fill="none"
        class="scope-line stroke-trace"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
    </g>
    <rect class="scope-sweep" x="-160" width="140" height="260" fill="url(#{sweepId})" />
    <g class="fill-trace font-mono" font-size="12" opacity="0.75">
      <text x="12" y="22" data-slot="ch">CH1</text>
      <text x="468" y="22" text-anchor="end" data-slot="time">1 ms/div</text>
      <text x="12" y="248" data-slot="volt">1 V/div</text>
      <text x="468" y="248" text-anchor="end" data-slot="freq">{frequencies[signal]}</text>
    </g>
  </svg>
  <figcaption
    class="mt-3 flex items-center justify-between gap-3 caps text-[13px] font-semibold tracking-[0.14em] text-panel-muted"
  >
    <span class="flex items-center gap-2">
      <Led size="sm" color="#2fbf71" lit={signal === 'saw'} />{source}
    </span>
    <span class="readout text-[12px] font-normal" data-slot="wave">{reading}</span>
  </figcaption>
</figure>
