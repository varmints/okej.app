<script lang="ts">
  import { moduleCode } from '#lib/content/projects';
  import type { Project } from '#lib/content/types';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import Jack from './rack/Jack.svelte';
  import Knob from './rack/Knob.svelte';
  import Led from './rack/Led.svelte';
  import PanelScrews from './rack/PanelScrews.svelte';
  import QcSticker from './rack/QcSticker.svelte';

  interface Props {
    project: Project;
    locale: Locale;
    /** Level of the project name: h3 under a rack heading, h2 directly under the page title. */
    heading?: 'h2' | 'h3';
    /** Place in the rack; modules come in one after another in this order. */
    index?: number;
    /** A QC sticker beside the jack. */
    sticker?: boolean;
  }

  let { project, locale, heading = 'h3', index = 0, sticker = false }: Props = $props();

  const m = $derived(t(locale));
  const url = $derived(href(locale, 'projects', project.slug));
  const specs = $derived([
    { label: m.module.platforms, value: project.platforms.join(' · ') },
    { label: m.module.stack, value: project.stack.join(' · ') },
  ]);
</script>

<article
  class="module rise flex min-w-0 flex-col panel px-[18px] pb-4"
  style:--module-color={project.color}
  style:--i={index}
  style:--rack-timeline="--rack-{index}"
>
  <PanelScrews label={moduleCode(project.id)} />
  <div class="mt-2.5 flex items-start justify-between gap-2">
    <div class="min-w-0">
      <svelte:element
        this={heading}
        class="caps text-[28px] leading-none font-bold tracking-[0.04em]"
      >
        <a href={url} class="line-in">{project.name}</a>
      </svelte:element>
      <p class="mt-1.5 caps text-xs font-semibold tracking-[0.12em] text-panel-muted">
        {project.category}
      </p>
    </div>
    <Led class="mt-1.5" />
  </div>
  <div aria-hidden="true" class="stripe mt-3 h-1 bg-(--module-color)"></div>
  <div
    aria-hidden="true"
    class="mt-4 flex justify-between caps text-[11px] font-semibold tracking-[0.1em] text-panel-muted"
  >
    {#each project.knobs as knob, knobIndex (knobIndex)}
      <Knob {...knob} />
    {/each}
  </div>
  <p class="mt-4 text-base leading-normal text-panel-body">{project.summary}</p>
  <dl
    class="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 border-t border-dashed border-panel-line pt-3 font-mono text-[11.5px] leading-[1.45]"
  >
    {#each specs as spec (spec.label)}
      <dt class="tracking-[0.06em] text-panel-muted uppercase">{spec.label}</dt>
      <dd>{spec.value}</dd>
    {/each}
  </dl>
  <div class="relative mt-auto flex flex-col items-center gap-2.5 pt-[18px]">
    <a
      href={url}
      class="flex min-h-11 items-center justify-center gap-2 self-stretch rounded-[3px] border-2 border-panel-fg caps text-[15px] font-bold tracking-[0.12em] transition-colors hover:bg-panel-fg hover:text-panel"
    >
      {m.module.open}<span class="sr-only">: {project.name}</span>
      <span aria-hidden="true" class="arrow">→</span>
    </a>
    <!-- The jack's center is 49px above the bottom of the module: the cable on phones meets it. -->
    <div
      aria-hidden="true"
      class="flex flex-col items-center gap-1 caps text-[11px] leading-4 font-semibold tracking-[0.12em] text-panel-muted"
    >
      <Jack />{project.patch}
    </div>
    {#if sticker}
      <QcSticker class="right-1 -bottom-1" />
    {/if}
  </div>
</article>
