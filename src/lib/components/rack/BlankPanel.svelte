<script lang="ts">
  import type { ClassValue } from 'svelte/elements';
  import PanelScrews from './PanelScrews.svelte';

  interface Props {
    /** Letters down the panel, e.g. the name of the project beside it. */
    text: string;
    class?: ClassValue;
  }

  let { text, class: className }: Props = $props();
</script>

<!-- Fills what is left of a column of panels, as a blank panel fills a rack; decoration only. -->
<div aria-hidden="true" class={['blank-slot', className]}>
  <div class="blank panel px-[22px] pb-2">
    <PanelScrews />
    <span class="blank-letters outline-letters" style:--chars={text.length}>{text}</span>
    <PanelScrews />
  </div>
</div>
