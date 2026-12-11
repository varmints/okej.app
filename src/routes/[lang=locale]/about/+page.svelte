<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import ContactJacks from '#lib/components/ContactJacks.svelte';
  import PageIntro from '#lib/components/PageIntro.svelte';
  import BlankPanel from '#lib/components/rack/BlankPanel.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { t } from '#lib/i18n/messages';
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
  mark="02"
/>
<RackFrame screws={false} cheeks={[`${site.name} · Rack 02`, 'N-02 — N-03']} class="rise [--i:3]">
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
      <BlankPanel text={site.name} class="hidden lg:block" />
    </div>
  </div>
</RackFrame>
