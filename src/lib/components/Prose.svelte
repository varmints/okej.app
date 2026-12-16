<script lang="ts">
  let { html }: { html: string } = $props();
</script>

<div class="prose">
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- repository Markdown rendered at build time -->
  {@html html}
</div>
