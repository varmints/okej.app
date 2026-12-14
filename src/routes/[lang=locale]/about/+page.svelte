<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import ContactJacks from '#lib/components/ContactJacks.svelte';
  import NotesList from '#lib/components/NotesList.svelte';
  import PageIntro from '#lib/components/PageIntro.svelte';
  import BlankPanel from '#lib/components/rack/BlankPanel.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { twoDigits } from '#lib/i18n/format';
  import { t } from '#lib/i18n/messages';
  import { href, navNumber } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const locale = $derived(data.locale);
  const m = $derived(t(locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />
<PageIntro
  kicker={m.home.rackStudio}
  title={data.page.title}
  lede={data.page.description}
  mark={navNumber('about')}
/>
<RackFrame screws={false} cheeks={[`${site.name} · Rack 02`, 'N-01 — N-03']} class="rise [--i:3]">
  <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
    <div class="min-w-0 panel px-5 pb-6 sm:px-8 sm:pb-8">
      <PanelScrews label="N-02" />
      <div class="prose-rack mt-4 sm:mt-6">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- Markdown from src/content, rendered at build time -->
        {@html data.page.html}
      </div>
    </div>

    <div class="flex flex-col gap-4">
      <section
        id={m.contact.id}
        aria-labelledby="contact-title"
        class="flex scroll-mt-6 flex-col panel px-[22px] pb-[18px]"
      >
        <PanelScrews label="N-03" />
        <h2
          id="contact-title"
          class="mt-2.5 caps text-[28px] leading-none font-bold tracking-[0.04em]"
        >
          {m.contact.title}
        </h2>
        <div aria-hidden="true" class="stripe mt-3 h-1 bg-rail"></div>
        <p class="mt-4 text-base leading-[1.55] text-panel-body">{m.contact.text}</p>
        <p class="mt-3 font-mono text-[14px]">
          <a href="mailto:{site.email}" class="underline underline-offset-[0.2em]">{site.email}</a>
        </p>
        <ContactJacks {locale} class="mt-6" />
      </section>
      <!-- The latest notes, as on the home page: the text beside is long, so the column gets one
           more module before the blank panel fills the rest. -->
      <section aria-labelledby="notes-title" class="flex flex-col panel px-[22px] pb-3.5">
        <PanelScrews label="N-01" />
        <div class="mt-2.5 flex items-baseline justify-between gap-3">
          <h2 id="notes-title" class="caps text-[28px] leading-none font-bold tracking-[0.04em]">
            {m.nav.notes}
          </h2>
          <p aria-hidden="true" class="readout text-[11px] text-panel-muted">
            {twoDigits(data.notes.length)} / {twoDigits(data.noteCount)}
          </p>
        </div>
        <div aria-hidden="true" class="stripe mt-3 h-1 bg-accent"></div>
        <NotesList notes={data.notes} {locale} />
        <a
          href={href(locale, 'notes')}
          class="inline-flex min-h-11 items-center gap-2 pt-1 caps text-[15px] font-bold tracking-[0.12em]"
        >
          <span class="line-in">{m.home.allNotes}</span><span aria-hidden="true" class="arrow">
            →
          </span>
        </a>
      </section>
      <BlankPanel text={site.name} class="hidden lg:block" />
    </div>
  </div>
</RackFrame>
