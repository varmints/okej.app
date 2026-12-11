<script lang="ts">
  interface Props {
    edge: 'top' | 'bottom';
    /** Ten screws along the rail; Rack 02 has plain rails. */
    screws?: boolean;
  }

  let { edge, screws = true }: Props = $props();

  /** Each screw's slot at its own angle, as screws end up when they are tightened by hand. */
  const slots = Array.from({ length: 10 }, (_, index) => (index * 53) % 180);
</script>

<div
  aria-hidden="true"
  class={[
    'rail flex h-[22px] items-center justify-between px-[18px]',
    edge === 'top' ? 'sm:rounded-t-lg' : 'sm:rounded-b-lg',
  ]}
>
  {#if screws}
    {#each slots as slot, index (index)}
      <span class="screw screw-dark" style:--slot="{slot}deg"></span>
    {/each}
  {/if}
</div>
