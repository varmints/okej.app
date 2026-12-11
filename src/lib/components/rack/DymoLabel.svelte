<script lang="ts">
  import type { ClassValue } from 'svelte/elements';

  interface Props {
    text: string;
    /** Where the label sits; it is placed absolutely. */
    class?: ClassValue;
  }

  let { text, class: className }: Props = $props();

  /** A label maker presses letters one by one, so each sits a little off the line. */
  const offsets = [0, 0.6, -0.3, 0.3, -0.6, 0.4, 0, -0.4, 0.5, -0.2, 0.2, -0.5];
  const letters = $derived(
    [...text].map((char, index) => ({ char, dy: offsets[index % offsets.length] }))
  );
</script>

<!-- A strip of embossed plastic tape from a label maker, stuck on by hand; decoration only. -->
<span aria-hidden="true" class={['dymo', className]}>
  {#each letters as letter, index (index)}
    <span style:--dy="{letter.dy}px">{letter.char}</span>
  {/each}
</span>
