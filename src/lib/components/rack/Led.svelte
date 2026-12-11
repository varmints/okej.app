<script lang="ts">
  import type { ClassValue } from 'svelte/elements';

  interface Props {
    /** Color of the light; the module's color (or the accent) by default. */
    color?: string;
    size?: 'sm' | 'md';
    /** An unlit LED is dark. */
    lit?: boolean;
    class?: ClassValue;
  }

  let { color, size = 'md', lit = true, class: className }: Props = $props();
</script>

<span
  aria-hidden="true"
  class={['led', size === 'sm' && 'led-sm', !lit && 'led-off', className]}
  style:--led={color}
></span>
