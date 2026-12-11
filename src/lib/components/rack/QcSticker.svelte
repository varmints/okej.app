<script lang="ts">
  import type { ClassValue } from 'svelte/elements';

  interface Props {
    /** Where the sticker sits; it is placed absolutely. */
    class?: ClassValue;
  }

  let { class: className }: Props = $props();
</script>

<!-- A round sticker a module gets when it passes its test, with the month it was tested;
     decoration only. -->
<span aria-hidden="true" class={['sticker-qc', className]}>
  <span class="sticker-qc-small">QC</span>
  <span class="sticker-qc-mark">OK</span>
  <span class="sticker-qc-small">12·26</span>
</span>
