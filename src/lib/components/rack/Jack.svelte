<script lang="ts">
  interface Props {
    /** Width and height in pixels. */
    size?: number;
    class?: string;
  }

  let { size = 26, class: className }: Props = $props();
</script>

<svg
  aria-hidden="true"
  width={size}
  height={size}
  viewBox="0 0 26 26"
  class={['shrink-0', className]}
>
  <circle
    cx="13"
    cy="13"
    r="12"
    class="fill-jack"
    stroke="black"
    stroke-opacity="0.25"
    stroke-width="0.75"
  />
  <circle cx="13" cy="13" r="8" class="fill-rail" />
  <circle cx="13" cy="13" r="5" class="fill-panel-fg" />
  <path
    d="M6.5 8.5A8 8 0 0 1 11 5.2"
    fill="none"
    stroke="white"
    stroke-opacity="0.45"
    stroke-width="1"
    stroke-linecap="round"
  />
</svg>
