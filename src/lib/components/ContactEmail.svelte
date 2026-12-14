<script lang="ts">
  import type { ClassValue } from 'svelte/elements';
  import { site } from '#lib/site';

  interface Props {
    class?: ClassValue;
  }

  let { class: className }: Props = $props();
</script>

<!-- The address to write to, the same in every contact module. On phones it shows in a little
     display, the readout of the module; on wider screens it is an underlined line of mono type. -->
<p
  class={[
    'font-mono text-[14px] max-sm:rounded-[3px] max-sm:bg-scope max-sm:px-2 max-sm:py-2.5 max-sm:text-[12px] max-sm:text-trace max-sm:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.6)]',
    className,
  ]}
>
  <a href="mailto:{site.email}" class="underline underline-offset-[0.2em] max-sm:no-underline">
    {site.email}
  </a>
</p>
