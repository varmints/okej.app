<script lang="ts">
  import KickerTitle from './KickerTitle.svelte';

  interface Props {
    kicker: string;
    title: string;
    lede?: string;
    /** Big numerals beside the title, e.g. the number of the rack. */
    mark?: string;
  }

  let { kicker, title, lede, mark }: Props = $props();
</script>

<div class="flex items-end justify-between gap-8 pt-6 pb-10 sm:pb-12">
  <KickerTitle {kicker} class="min-w-0">
    <h1
      class="rise caps text-[clamp(44px,5.5vw,72px)] leading-[0.95] font-bold tracking-[0.01em] text-balance"
      style:--i="1"
    >
      {title}
    </h1>
    {#if lede}
      <p class="rise mt-5 max-w-[620px] text-[20px] leading-[1.55] text-lede" style:--i="2">
        {lede}
      </p>
    {/if}
  </KickerTitle>
  {#if mark}
    <p aria-hidden="true" class="rise outline-numeral hidden shrink-0 md:block" style:--i="2">
      {mark}
    </p>
  {/if}
</div>
