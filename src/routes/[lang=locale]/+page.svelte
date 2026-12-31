<script lang="ts">
  import Catalogue from '#lib/components/Catalogue.svelte';
  import NotesSection from '#lib/components/NotesSection.svelte';
  import Preview from '#lib/components/Preview.svelte';
  import reader from '#lib/client/reader.js?url';
  import carousel from '#lib/client/carousel.js?url';
  import { t } from '#lib/i18n/messages';
  import { href, sections } from '#lib/i18n/routes';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
  const locale = $derived(data.locale);
  const m = $derived(t(locale));
</script>

<svelte:head>
  <script src={reader} defer></script>
  <script src={carousel} defer></script>
</svelte:head>
<Catalogue projects={data.projects} {locale} home />
<NotesSection notes={data.notes} total={data.noteCount} {locale} home />
<section class="about-summary" id={sections.about[locale]}>
  <h2><a href={href(locale, 'about')}>{m.nav.about}</a></h2>
  <p>{m.home.aboutText}</p>
</section>
{#each data.projects as entry (entry.id)}<Preview {entry} />{/each}
{#each data.notes as entry (entry.id)}<Preview {entry} />{/each}
