<script lang="ts">
  import type { ClassValue } from 'svelte/elements';
  import DymoLabel from './DymoLabel.svelte';
  import PanelScrews from './PanelScrews.svelte';

  interface Props {
    /** Letters down the panel, e.g. the name of the project beside it. */
    text: string;
    /** A strip of label-maker tape stuck across the top of the letters. */
    label?: string;
    class?: ClassValue;
  }

  let { text, label, class: className }: Props = $props();
</script>

<!-- Fills what is left of a column of panels, as a blank panel fills a rack; decoration only. -->
<div aria-hidden="true" class={['blank-slot', className]}>
  <div class="blank relative panel px-[22px] pb-2">
    <PanelScrews />
    <span class="blank-letters outline-letters" style:--chars={text.length}>{text}</span>
    {#if label}
      <DymoLabel text={label} class="top-12 left-1/2 -translate-x-1/2" />
    {/if}
    <PanelScrews />
  </div>
</div>
