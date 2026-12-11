<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import Led from '#lib/components/rack/Led.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { formatDate } from '#lib/i18n/format';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const note = $derived(data.note);
  const project = $derived(data.project);
  const m = $derived(t(locale));
  /** The rack the notes live in, and the note's date and project. */
  const cheeks = $derived([
    `${site.name} · Rack 02`,
    project ? `${note.date} · ${project.name}` : note.date,
  ] as const);
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />

<article class="mt-4" style:--module-color={project?.color ?? 'var(--color-accent)'}>
  <div aria-hidden="true" class="read-progress"></div>
  <RackFrame screws={false} {cheeks} class="rise [--i:1]">
    <!-- On wide screens the project's name runs down beside the note and stays while it scrolls. -->
    <div class="xl:grid xl:grid-cols-[1fr_minmax(0,820px)_1fr]">
      <div aria-hidden="true" class="hidden justify-center xl:flex">
        <span
          class="outline-letters sticky top-8 self-start text-[88px] [--letters:var(--module-color)]"
        >
          {project?.name ?? site.name}
        </span>
      </div>
      <div class="mx-auto max-w-[820px] panel px-5 pb-8 sm:px-10 sm:pb-10">
        <PanelScrews />
        <header class="pt-4 sm:pt-6">
          <p class="flex flex-wrap items-center gap-x-3 readout text-[12px] text-panel-muted">
            <span class="inline-flex min-h-11 items-center">
              <span class="sr-only">{m.notes.published}:&nbsp;</span>
              <time datetime={note.date}>{formatDate(locale, note.date)}</time>
            </span>
            {#if project}
              <span aria-hidden="true" class="text-panel-line">/</span>
              <a
                href={href(locale, 'projects', project.slug)}
                class="inline-flex min-h-11 items-center gap-2 hover:text-panel-fg"
              >
                <Led size="sm" />
                <span class="sr-only">{m.notes.project}:&nbsp;</span><span class="line-in">
                  {project.name}
                </span>
              </a>
            {/if}
          </p>
          <h1
            class="mt-2 caps text-[clamp(34px,4.4vw,52px)] leading-[0.98] font-bold tracking-[0.02em] text-balance"
          >
            {note.title}
          </h1>
          <p class="mt-4 text-[20px] leading-[1.55] text-panel-body italic">{note.description}</p>
          <div aria-hidden="true" class="stripe mt-6 h-1 bg-(--module-color)"></div>
        </header>

        <div class="prose-rack mt-7">
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- Markdown from src/content, rendered at build time -->
          {@html note.html}
        </div>

        {#if note.updated}
          <p class="mt-10 readout text-[12px] text-panel-muted">
            {m.notes.updated}:
            <time datetime={note.updated}>{formatDate(locale, note.updated)}</time>
          </p>
        {/if}
      </div>
    </div>
  </RackFrame>

  <p class="mt-6">
    <a
      href={href(locale, 'notes')}
      class="inline-flex min-h-11 items-center gap-2 caps text-[15px] font-bold tracking-[0.12em] text-fg-muted hover:text-fg"
    >
      <span aria-hidden="true" class="arrow [--nudge:-4px_0]">←</span><span class="line-in">
        {m.notes.all}
      </span>
    </a>
  </p>
</article>
