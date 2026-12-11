<script lang="ts">
  import { site } from '#lib/site';
  import Jack from './rack/Jack.svelte';

  interface Props {
    /** Makes the logo a link. */
    href?: string;
    /** The link goes to the page that is open. */
    current?: boolean;
    /** The cable drops into place when the page opens: for the home page. */
    intro?: boolean;
    /** The element of a logo that is not a link. */
    tag?: 'p' | 'h1';
    class?: string;
  }

  let { href, current = false, intro = false, tag = 'p', class: className }: Props = $props();

  /** The cable sags from the middle of one jack to the middle of the other; see .logo-cable. */
  const cable = 'M0 0C0 107 563 107 563 0';
</script>

<!-- A plug in a jack, with the cable coming out of it; the second one can blink. -->
{#snippet plug(end: boolean)}
  <svg aria-hidden="true" viewBox="0 0 16 16" class={['logo-plug', end && 'logo-plug-end']}>
    <circle
      cx="8"
      cy="8"
      r="7.6"
      class="fill-knob"
      stroke="black"
      stroke-opacity="0.45"
      stroke-width="0.6"
    />
    <circle
      cx="8"
      cy="8"
      r="6.4"
      fill="none"
      stroke="white"
      stroke-opacity="0.1"
      stroke-width="1.1"
      stroke-dasharray="1 1.3"
    />
    <circle cx="8" cy="8" r="3.4" class="logo-core" />
    {#if end}
      <circle cx="8" cy="8" r="3.4" class="logo-blink logo-blink-open" />
      <circle cx="8" cy="8" r="3.4" class="logo-blink logo-blink-hover" />
    {/if}
    <circle cx="6.9" cy="6.8" r="1.1" fill="white" opacity="0.35" />
  </svg>
{/snippet}

<svelte:element
  this={href ? 'a' : tag}
  {href}
  aria-current={href && current ? 'page' : undefined}
  class={['logo caps font-bold tracking-[0.06em]', intro && 'logo-intro', className]}
>
  <Jack class="logo-jack" />
  {site.name}
  <Jack class="logo-jack logo-jack-end" />
  <svg aria-hidden="true" viewBox="0 0 563 80" preserveAspectRatio="none" class="logo-cable">
    <g class="logo-sway">
      <path d={cable} class="logo-cord" />
      <path d={cable} pathLength="100" class="logo-pulse logo-pulse-open" />
      <path d={cable} pathLength="100" class="logo-pulse logo-pulse-hover" />
    </g>
  </svg>
  {@render plug(false)}
  {@render plug(true)}
</svelte:element>
