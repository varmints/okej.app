<script lang="ts">
  import ContactJacks from '#lib/components/ContactJacks.svelte';
  import KickerTitle from '#lib/components/KickerTitle.svelte';
  import ModuleGrid from '#lib/components/ModuleGrid.svelte';
  import NotesList from '#lib/components/NotesList.svelte';
  import Oscilloscope from '#lib/components/Oscilloscope.svelte';
  import RackHeading from '#lib/components/RackHeading.svelte';
  import Led from '#lib/components/rack/Led.svelte';
  import CassetteSticker from '#lib/components/rack/CassetteSticker.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { moduleRange } from '#lib/content/projects';
  import { countLabel, twoDigits } from '#lib/i18n/format';
  import { locales } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, sections } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const m = $derived(t(locale));
  /**
   * The title breaks after its first word, and a sticker sits right behind that word's end. The
   * title is kept narrow, so the rest takes two lines on every screen and covers only the sticker's
   * corner.
   */
  const titleBreak = $derived(m.home.title.indexOf(' '));
  /** The rest of the title; a one-letter word keeps to the word after it, as Polish typesetting wants. */
  const titleTail = $derived(
    m.home.title.slice(titleBreak + 1).replace(/(?<=^|\s)(\p{L}) /gu, '$1\u00a0')
  );
  const aboutText = $derived(
    site.authorName ? `${site.authorName}. ${m.home.aboutText}` : m.home.aboutText
  );
  /** What the studio works with, as the about text names it. */
  const tools = $derived(['Svelte', 'C++', 'Python', m.home.aiAgents]);
  const status = $derived([
    countLabel(locale, data.projects.length, m.modules),
    countLabel(locale, data.noteCount, m.noteCount),
    locales.map(language => language.toUpperCase()).join(' / '),
  ]);
  const panelTitle = 'caps text-[28px] leading-none font-bold tracking-[0.04em]';
  const panelLink =
    'caps inline-flex min-h-11 items-center gap-2 text-[15px] font-bold tracking-[0.12em]';
  /** About and contact: on phones two narrow modules side by side, so a little smaller. */
  const sidePanel = 'flex min-w-0 flex-col panel px-3.5 sm:px-[22px]';
  const sideTitle = 'caps text-[24px] leading-none font-bold tracking-[0.04em] sm:text-[28px]';
  const sideLink =
    'caps inline-flex min-h-11 items-center gap-2 text-[14px] font-bold tracking-[0.1em] sm:text-[15px] sm:tracking-[0.12em]';
</script>

<section
  aria-labelledby="hero-title"
  class="flex flex-wrap items-center gap-10 pt-14 pb-14 sm:pt-[72px] sm:pb-16"
>
  <KickerTitle kicker={m.home.kicker} class="min-w-0 flex-[1_1_520px]">
    <h1
      id="hero-title"
      class="rise over-sticker isolate max-w-[7em] caps text-[clamp(48px,6.25vw,80px)] leading-[0.95] font-bold tracking-[0.01em] text-balance"
      style:--i="1"
    >
      {m.home.title.slice(0, titleBreak)}<span class="relative inline-block">
        <CassetteSticker />
      </span> <span class="block">{titleTail}</span>
    </h1>
    <p class="rise mt-5 max-w-[560px] text-[20px] leading-[1.55] text-lede" style:--i="2">
      {m.home.lede}
    </p>
    <!-- On phones the two buttons share the row, like two keys side by side. -->
    <div class="rise mt-7 flex flex-wrap gap-2.5 sm:gap-3" style:--i="3">
      <a
        href="#{sections.projects[locale]}"
        class="btn bg-accent text-panel-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_8px_20px_-10px_var(--color-accent)] hover:bg-accent-bright max-sm:grow max-sm:px-3.5"
      >
        {m.home.seeRack}<span aria-hidden="true" class="arrow [--nudge:0_3px]">↓</span>
      </a>
      <a
        href="#{sections.notes[locale]}"
        class="btn border-2 border-edge text-fg hover:border-fg max-sm:grow max-sm:px-3.5"
      >
        {m.home.seeNotes}<span aria-hidden="true" class="arrow [--nudge:0_3px]">↓</span>
      </a>
    </div>
    <ul
      class="readout-strip rise mt-8 flex flex-wrap gap-x-5 gap-y-2 readout text-[12px] text-fg-muted"
      style:--i="4"
    >
      {#each status as item, index (item)}
        <li class="flex items-center gap-2">
          <Led size="sm" lit={index === 0} />{item}
        </li>
      {/each}
    </ul>
  </KickerTitle>
  <div class="rise min-w-0 flex-[1_1_420px]" style:--i="2">
    <Oscilloscope
      signal="saw"
      label={m.home.scope}
      source={m.home.scopeSource}
      reading={m.home.scopeWave}
      toy={m.home.scopeToy}
    />
  </div>
</section>

<section id={sections.projects[locale]} aria-labelledby="rack-projects" class="scroll-mt-6">
  <RackHeading
    id="rack-projects"
    title={m.home.rackProjects}
    aside={countLabel(locale, data.projects.length, m.modules)}
  />
  <RackFrame cheeks={[`${site.name} · Rack 01`, moduleRange(data.projects)]}>
    <ModuleGrid projects={data.projects} {locale} />
  </RackFrame>
</section>

<section aria-labelledby="rack-studio" class="mt-16">
  <RackHeading id="rack-studio" title={m.home.rackStudio} aside={m.home.studioContents} />
  <RackFrame screws={false} cheeks={[`${site.name} · Rack 02`, 'N-01 — N-03']} class="reveal">
    <!-- Notes take the wide slot; about and contact share the other one, one above the other. On
         phones about and contact sit side by side under the notes, as two narrow modules. -->
    <div
      class="grid gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
    >
      <article
        id={sections.notes[locale]}
        class="flex min-w-0 scroll-mt-6 flex-col panel px-4 pb-3.5 min-[360px]:col-span-2 sm:px-[22px] lg:col-span-1 lg:row-span-2"
      >
        <PanelScrews label="N-01" />
        <div class="mt-2.5 flex items-baseline justify-between gap-3">
          <h3 class={panelTitle}>{m.nav.notes}</h3>
          <p aria-hidden="true" class="readout text-[11px] text-panel-muted">
            {twoDigits(data.notes.length)} / {twoDigits(data.noteCount)}
          </p>
        </div>
        <div aria-hidden="true" class="stripe mt-3 h-1 bg-accent"></div>
        <NotesList notes={data.notes} {locale} />
        <a href={href(locale, 'notes')} class={[panelLink, 'mt-auto pt-1']}>
          <span class="line-in">{m.home.allNotes}</span><span aria-hidden="true" class="arrow">
            →
          </span>
        </a>
      </article>

      <article class={[sidePanel, 'pb-4 sm:pb-[18px]']}>
        <PanelScrews label="N-02" />
        <h3 class={[sideTitle, 'mt-2.5']}>{m.nav.about}</h3>
        <div aria-hidden="true" class="stripe mt-3 h-1 bg-rail" style:--i="1"></div>
        <p class="mt-4 text-[15px] leading-[1.55] text-panel-body sm:text-base">{aboutText}</p>
        <ul class="mt-4 flex flex-wrap gap-1.5 readout text-[11px]">
          {#each tools as tool (tool)}
            <li class="rounded-[2px] border border-panel-line bg-panel-code/60 px-2 py-0.5">
              {tool}
            </li>
          {/each}
        </ul>
        <a href={href(locale, 'about')} class={[sideLink, 'mt-auto pt-3']}>
          <span class="line-in">{m.home.aboutMore}</span><span aria-hidden="true" class="arrow">
            →
          </span>
        </a>
      </article>

      <article class={[sidePanel, 'pb-4 sm:pb-[18px]']}>
        <PanelScrews label="N-03" />
        <h3 class={[sideTitle, 'mt-2.5']}>{m.contact.title}</h3>
        <div aria-hidden="true" class="stripe mt-3 h-1 bg-rail" style:--i="2"></div>
        <p class="mt-4 text-[15px] leading-[1.55] text-panel-body">{m.contact.text}</p>
        <!-- On phones the address shows in a little display under the text, and the jacks stand
             in a column at the bottom of the module. -->
        <div
          class="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-4 max-sm:contents"
        >
          <p
            class="font-mono text-[14px] max-sm:mt-4 max-sm:rounded-[3px] max-sm:bg-scope max-sm:px-2 max-sm:py-2.5 max-sm:text-[12px] max-sm:text-trace max-sm:shadow-[inset_0_0_0_1px_rgb(0_0_0/0.6)]"
          >
            <a href="mailto:{site.email}" class="line-in">{site.email}</a>
          </p>
          <ContactJacks {locale} stacked class="max-sm:mt-auto max-sm:pt-4" />
        </div>
      </article>
    </div>
  </RackFrame>
</section>
