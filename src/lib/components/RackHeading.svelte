<script lang="ts">
  interface Props {
    id: string;
    title: string;
    /** Short note on the right, e.g. the number of modules. */
    aside?: string;
  }

  let { id, title, aside }: Props = $props();
</script>

<!-- On phones the ruler runs under the whole heading. -->
<div class="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1.5">
  <h2 {id} class="caps text-[28px] leading-none font-bold tracking-[0.08em]">{title}</h2>
  <span
    aria-hidden="true"
    class="ruler order-last h-[9px] w-full min-w-12 self-end sm:order-none sm:w-auto sm:flex-1"
  ></span>
  {#if aside}
    <p class="readout text-[12px] text-fg-muted">{aside}</p>
  {/if}
</div>
