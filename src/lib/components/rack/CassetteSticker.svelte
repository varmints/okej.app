<script lang="ts">
  import label from '#lib/assets/cassette-sticker.svg';
  import type { ClassValue } from 'svelte/elements';

  interface Props {
    /** Where the sticker sits; it is placed absolutely. */
    class?: ClassValue;
  }

  let { class: className }: Props = $props();
</script>

<!-- A cassette label, side A, stuck on the page. The picture is a file of its own, cached apart
     from the page, and its lettering is drawn as outlines, so it needs no font of its own. -->
<span aria-hidden="true" class={['sticker-cassette', className]}>
  <img src={label} alt="" width="200" height="130" draggable="false" />
</span>
