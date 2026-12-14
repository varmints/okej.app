<script lang="ts">
  interface Props {
    /** A small code printed between the screws, e.g. the module's number. */
    label?: string;
  }

  let { label }: Props = $props();
</script>

<div aria-hidden="true" class="flex items-center justify-between pt-2">
  <span class="screw" style:--slot="35deg"></span>
  {#if label}
    <span class="readout text-[11px] leading-none text-panel-muted">{label}</span>
  {/if}
  <span class="screw" style:--slot="-20deg"></span>
</div>
