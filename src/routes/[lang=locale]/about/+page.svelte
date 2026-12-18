<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import NewTab from '#lib/components/NewTab.svelte';
  import Prose from '#lib/components/Prose.svelte';
  import NotesSection from '#lib/components/NotesSection.svelte';
  import { t } from '#lib/i18n/messages';
  import type { PageProps } from './$types';
  import { site } from '#lib/site';
  let { data }: PageProps = $props();
  const locale = $derived(data.locale);
  const m = $derived(t(locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />
<div class="entry">
  <article>
    <h1 class="title">{data.page.title}</h1>
    <Prose html={data.page.html} />
  </article>
  <aside aria-label={m.nav.contact}>
    <p>{m.contact.text}</p>
    {#if site.email}<a href="mailto:{site.email}">{site.email}</a>{/if}
    <a href="/sitemap.xml" target="_blank" rel="noopener">
      {m.footer.sitemap}<NewTab {locale} />
    </a>
  </aside>
</div>
<NotesSection {locale} notes={data.notes} total={data.noteCount} />
