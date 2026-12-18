<script lang="ts">
  import type { NoteCard } from '#lib/content/types';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, sections } from '#lib/i18n/routes';
  import NotesList from './NotesList.svelte';
  import Arrow from './Arrow.svelte';
  import NewTab from './NewTab.svelte';
  let {
    notes,
    locale,
    total,
    home = false,
  }: { notes: readonly NoteCard[]; locale: Locale; total?: number; home?: boolean } = $props();
  const m = $derived(t(locale));
</script>

<section id={sections.notes[locale]} class:recent={total !== undefined}>
  <div class="headline">
    {#if total !== undefined}
      <h2><a href={href(locale, 'notes')}>{m.nav.notes}</a></h2>
    {:else}
      <h1>{m.nav.notes}</h1>
    {/if}
    <a class="rss" href={href(locale, 'feed')} target="_blank" rel="noopener">
      RSS <Arrow /><NewTab {locale} />
    </a>
  </div>
  <NotesList {notes} {locale} {home} byYear={total === undefined} />
  {#if total && total > notes.length}
    <a class="more" href={href(locale, 'notes')}>
      {m.notes.all}<Arrow />
    </a>
  {/if}
</section>
