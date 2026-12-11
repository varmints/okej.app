<script lang="ts">
  interface Props {
    color: string;
  }

  let { color }: Props = $props();
</script>

<!-- Connects the OUT jack of the first module to the IN jack of the second; four columns only. -->
<svg
  aria-hidden="true"
  viewBox="0 0 1152 150"
  preserveAspectRatio="none"
  class="pointer-events-none absolute inset-x-0 -bottom-[104px] hidden h-[150px] w-full overflow-visible lg:block"
>
  <path
    d="M138 0C138 150 430 150 430 0"
    fill="none"
    stroke={color}
    stroke-width="7"
    stroke-linecap="round"
    vector-effect="non-scaling-stroke"
    class="cable-path"
  />
  <rect x="131" y="-14" width="14" height="20" rx="3" class="fill-knob" />
  <rect x="423" y="-14" width="14" height="20" rx="3" class="fill-knob" />
</svg>
