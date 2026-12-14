<script lang="ts">
  import type { Crumb } from '#lib/seo';
  import Led from './rack/Led.svelte';

  interface Props {
    /** From the home page to the current page. */
    crumbs: readonly Crumb[];
    label: string;
  }

  let { crumbs, label }: Props = $props();

  const trail = $derived(crumbs.slice(0, -1));
  const current = $derived(crumbs.at(-1));
  /**
   * On phones the page of a project or a note leaves its own name out of the trail: the title
   * right under it says the same, and a long one would take two more lines.
   */
  const entry = $derived(crumbs.length > 2);
</script>

<nav
  aria-label={label}
  class="rise flex items-start gap-2.5 pt-6 readout text-[12px] text-fg-muted"
>
  <!-- As tall as a row of links, so the LED stays by the first row when the trail wraps. -->
  <span class="flex h-11 shrink-0 items-center"><Led size="sm" /></span>
  <ol class="flex flex-wrap items-center gap-x-2.5">
    {#each trail as crumb, index (crumb.path)}
      <li class="flex items-center gap-2.5">
        <a href={crumb.path} class="inline-flex min-h-11 items-center hover:text-fg">
          <span class="line-in">{crumb.name}</span>
        </a>
        <span
          aria-hidden="true"
          class={['text-edge', entry && index === trail.length - 1 && 'max-sm:hidden']}
        >
          /
        </span>
      </li>
    {/each}
    {#if current}
      <li class={['py-3', entry && 'max-sm:hidden']}>
        <span aria-current="page" class="text-fg">{current.name}</span>
      </li>
    {/if}
  </ol>
</nav>
