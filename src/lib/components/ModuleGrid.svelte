<script lang="ts">
  import { moduleCode } from '#lib/content/projects';
  import type { Project } from '#lib/content/types';
  import type { Locale } from '#lib/i18n/locales';
  import ProjectModule from './ProjectModule.svelte';
  import Led from './rack/Led.svelte';
  import PatchCable from './rack/PatchCable.svelte';

  interface Props {
    projects: readonly Project[];
    locale: Locale;
    heading?: 'h2' | 'h3';
  }

  let { projects, locale, heading = 'h3' }: Props = $props();

  /** The cable is drawn for a full row of four modules, into the second one. */
  const cableInto = $derived(projects.length === 4 ? projects[1] : undefined);
  /** On phones each module names its place in the row, for the LEDs under it; see .rack-steps. */
  const timelines = $derived(projects.map((_, index) => `--rack-${index}`).join(', '));
</script>

<!-- On phones the modules sit side by side in one row that scrolls sideways, as in a real rack;
     LEDs under the row light up for the module in view. -->
<div style:timeline-scope={timelines}>
  <div class="rack-row relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {#each projects as project, index (project.id)}
      <ProjectModule {project} {locale} {heading} {index} sticker={index === projects.length - 1} />
    {/each}
    {#if cableInto}
      <PatchCable color={cableInto.color} />
      <svg aria-hidden="true" viewBox="0 0 100 82" preserveAspectRatio="none" class="rack-cable">
        <path
          d="M0 0C0 98 100 98 100 0"
          fill="none"
          stroke={cableInto.color}
          stroke-width="6"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
          class="cable-path"
        />
        <path
          d="M0 -7V-1M100 -7V-1"
          class="stroke-knob"
          stroke-width="14"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    {/if}
  </div>
  <div aria-hidden="true" class="rack-steps">
    {#each projects as project, index (project.id)}
      <span
        class="rack-step"
        style:--module-color={project.color}
        style:--rack-timeline="--rack-{index}"
      >
        <Led size="sm" />{moduleCode(project.id)}
      </span>
    {/each}
  </div>
</div>
