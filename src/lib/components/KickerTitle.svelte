<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { ClassValue } from 'svelte/elements';
  import Led from './rack/Led.svelte';

  interface Props {
    /** A short label that runs down beside the title, with a line down to the end of the text. */
    kicker: string;
    /** An LED before the kicker. */
    led?: boolean;
    class?: ClassValue;
    /** The title and whatever goes under it. */
    children: Snippet;
  }

  let { kicker, led = true, class: className, children }: Props = $props();
</script>

<div class={['flex gap-3.5 sm:gap-5 lg:gap-7', className]}>
  <div class="flex flex-col items-center gap-3 lg:gap-4">
    <p
      class="rise flex items-center gap-2.5 caps text-[13px] font-semibold tracking-[0.2em] vertical text-accent sm:text-[15px]"
    >
      {#if led}<Led size="sm" />{/if}{kicker}
    </p>
    <span aria-hidden="true" class="kicker-line min-h-6 flex-1"></span>
  </div>
  <div class="min-w-0">
    {@render children()}
  </div>
</div>
