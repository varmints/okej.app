<script lang="ts">
  import type { Knob } from '#lib/content/types';

  let { label, angle, accent }: Knob = $props();

  /** Eleven scale marks over the knob's travel, from -135° to 135°. */
  const marks = Array.from({ length: 11 }, (_, index) => -135 + index * 27);
</script>

<div class="flex flex-col items-center gap-1">
  <svg width="52" height="52" viewBox="0 0 52 52">
    {#each marks as mark, index (mark)}
      <path
        d="M26 2.5V5.5"
        class="stroke-panel-muted"
        stroke-width="1.2"
        stroke-linecap="round"
        opacity={index === 0 || index === marks.length - 1 ? 1 : 0.5}
        transform="rotate({mark} 26 26)"
      />
    {/each}
    <circle cx="26" cy="26" r="19" class="fill-panel-fg" />
    <circle
      cx="26"
      cy="26"
      r="17.25"
      fill="none"
      class="stroke-knob"
      stroke-width="1.5"
      stroke-dasharray="1.2 1.5"
    />
    <circle cx="26" cy="26" r="13.5" class="fill-knob" />
    <circle cx="24" cy="23" r="9" fill="white" opacity="0.06" />
    <path
      d="M26 26V12"
      class={['knob-pointer', accent ? 'stroke-(--module-color)' : 'stroke-fg']}
      stroke-width="3"
      stroke-linecap="round"
      style:--angle="{angle}deg"
    />
  </svg>
  {label}
</div>
