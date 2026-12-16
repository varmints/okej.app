<script lang="ts">
  import type { Messages } from '#lib/i18n/messages/pl';
  let { palette }: { palette?: Messages['palette'] } = $props();
</script>

<svg viewBox="0 0 541 534" aria-hidden="true">
  <path
    fill="currentColor"
    fill-rule="evenodd"
    d="M0 316C0 129 148 0 325 0C456 0 541 90 541 222C541 403 396 534 215 534C82 534 0 445 0 316ZM204 276C204 215 235 178 280 178C319 178 336 205 336 254C336 316 305 356 260 356C221 356 204 325 204 276Z"
  />
</svg><span>kej</span><i>
  {#if palette}
    <button
      hidden
      id="pigment"
      type="button"
      aria-keyshortcuts="Shift+Enter"
      aria-label={palette.hint}
      title={palette.hint}
      data-names={palette.names.join('|')}
    ></button>
  {/if}
</i><span>app</span>
