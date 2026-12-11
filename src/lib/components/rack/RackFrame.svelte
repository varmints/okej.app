<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { ClassValue } from 'svelte/elements';
  import Rail from './Rail.svelte';

  interface Props {
    screws?: boolean;
    /**
     * Labels down the cabinet's left and right side, on wide screens: where the rack is and what
     * it holds, e.g. "okej.app · Rack 01" and "M-01 — M-04".
     */
    cheeks?: readonly [string, string];
    class?: ClassValue;
    children: Snippet;
  }

  let { screws = true, cheeks, class: className, children }: Props = $props();
</script>

<!-- On phones the cabinet runs from edge to edge of the screen, as a rack seen up close. -->
<div class={['cabinet -mx-5 sm:mx-0 sm:rounded-lg', className]}>
  <Rail edge="top" {screws} />
  <div class="flex">
    {#if cheeks}
      <div aria-hidden="true" class="cheek hidden lg:flex">
        <span class="vertical">{cheeks[0]}</span>
      </div>
    {/if}
    <div class={['min-w-0 flex-1 p-3 sm:px-6 sm:py-5', cheeks && 'lg:px-0']}>
      {@render children()}
    </div>
    {#if cheeks}
      <div aria-hidden="true" class="cheek hidden lg:flex">
        <span class="vertical">{cheeks[1]}</span>
      </div>
    {/if}
  </div>
  <Rail edge="bottom" {screws} />
</div>
