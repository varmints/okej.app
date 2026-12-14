<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import NotesList from '#lib/components/NotesList.svelte';
  import BlankPanel from '#lib/components/rack/BlankPanel.svelte';
  import Jack from '#lib/components/rack/Jack.svelte';
  import Knob from '#lib/components/rack/Knob.svelte';
  import Led from '#lib/components/rack/Led.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { moduleCode } from '#lib/content/projects';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const project = $derived(data.project);
  const m = $derived(t(locale));
  const asideTitle = 'caps text-[20px] leading-none font-bold tracking-[0.06em]';
  /** The module's place in the rack, and the platforms it runs on. */
  const cheeks = $derived([
    `${site.name} · ${moduleCode(project.id)}`,
    project.platforms.join(' · '),
  ] as const);
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />

<article class="mt-4" style:--module-color={project.color}>
  <div aria-hidden="true" class="read-progress"></div>
  <RackFrame {cheeks} class="rise [--i:1]">
    <header class="module panel px-[18px] pb-6 sm:px-6">
      <PanelScrews label={moduleCode(project.id)} />
      <div class="mt-2.5 flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h1
            class="caps text-[clamp(44px,5.5vw,72px)] leading-[0.95] font-bold tracking-[0.02em] text-balance"
          >
            {project.name}
          </h1>
          <p class="mt-2 caps text-[15px] font-semibold tracking-[0.12em] text-panel-muted">
            {project.category}
          </p>
        </div>
        <Led class="mt-2" />
      </div>
      <div aria-hidden="true" class="stripe mt-4 h-1 bg-(--module-color)"></div>
      <div class="mt-5 flex flex-wrap items-end justify-between gap-6">
        <p
          class="max-w-[640px] min-w-0 flex-[1_1_420px] text-[20px] leading-[1.55] text-panel-body"
        >
          {project.summary}
        </p>
        <div
          aria-hidden="true"
          class="flex gap-5 caps text-[11px] font-semibold tracking-[0.1em] text-panel-muted"
        >
          {#each project.knobs as knob, index (index)}
            <Knob {...knob} />
          {/each}
        </div>
      </div>
      {#if project.links.length > 0}
        <ul aria-label={m.project.links} class="mt-6 flex flex-wrap gap-3">
          {#each project.links as link (link.url)}
            <li>
              <a
                href={link.url}
                class="btn border-2 border-panel-fg hover:bg-panel-fg hover:text-panel"
              >
                {m.project.linkKinds[link.kind]}<span
                  aria-hidden="true"
                  class="arrow [--nudge:3px_-3px]"
                >
                  ↗
                </span>
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </header>

    <div class="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div class="min-w-0 panel px-5 pb-6 sm:px-8 sm:pb-8">
        <PanelScrews />
        <div class="prose-rack mt-4 sm:mt-6">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- Markdown from src/content, rendered at build time -->
          {@html project.html}
        </div>
      </div>

      <aside class="flex flex-col gap-4">
        <section aria-labelledby="platforms" class="panel px-[22px] pb-[18px]">
          <PanelScrews />
          <h2 id="platforms" class={[asideTitle, 'mt-2.5']}>{m.project.platforms}</h2>
          <ul
            class="mt-4 flex flex-wrap gap-x-4 gap-y-3 caps text-xs font-semibold tracking-[0.1em] text-panel-muted"
          >
            {#each project.platforms as platform (platform)}
              <li class="flex flex-col items-center gap-1"><Jack />{platform}</li>
            {/each}
          </ul>
          <h2 class={[asideTitle, 'mt-7']}>{m.project.stack}</h2>
          <ul class="mt-3 flex flex-wrap gap-1.5 readout text-[12px]">
            {#each project.stack as item (item)}
              <li class="rounded-[2px] border border-panel-line bg-panel-code/60 px-2 py-1">
                {item}
              </li>
            {/each}
          </ul>
        </section>

        {#if data.notes.length > 0}
          <section aria-labelledby="project-notes" class="panel px-[22px] pb-3.5">
            <PanelScrews />
            <h2 id="project-notes" class={[asideTitle, 'mt-2.5']}>{m.project.notes}</h2>
            <div aria-hidden="true" class="stripe mt-3 h-1 bg-(--module-color)"></div>
            <NotesList notes={data.notes} {locale} showProject={false} />
          </section>
        {/if}
        <BlankPanel
          text={project.name}
          label="{m.project.owner} {site.name}"
          class="hidden lg:block"
        />
      </aside>
    </div>
  </RackFrame>

  <p class="mt-6">
    <a
      href={href(locale, 'projects')}
      class="inline-flex min-h-11 items-center gap-2 caps text-[15px] font-bold tracking-[0.12em] text-fg-muted hover:text-fg"
    >
      <span aria-hidden="true" class="arrow [--nudge:-4px_0]">←</span><span class="line-in">
        {m.project.all}
      </span>
    </a>
  </p>
</article>
