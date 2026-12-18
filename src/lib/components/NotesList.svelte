<script lang="ts">
  import type { NoteCard } from '#lib/content/types';
  import type { Locale } from '#lib/i18n/locales';
  import { formatDate } from '#lib/i18n/format';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import Arrow from './Arrow.svelte';
  let {
    notes,
    locale,
    home = false,
    byYear = false,
  }: { notes: readonly NoteCard[]; locale: Locale; home?: boolean; byYear?: boolean } = $props();

  /* The notes come newest first, so the years do too. */
  const years = $derived.by(() => {
    const groups: [year: string, notes: NoteCard[]][] = [];
    for (const note of notes) {
      const year = note.date.slice(0, 4);
      const last = groups.at(-1);
      if (last?.[0] === year) last[1].push(note);
      else groups.push([year, [note]]);
    }
    return groups;
  });
</script>

{#snippet list(items: readonly NoteCard[])}
  <!-- The role keeps the list in VoiceOver, which skips lists without markers. -->
  <ol class="journal" role="list">
    {#each items as note (note.id)}
      <li>
        <a
          class="row"
          href={href(locale, 'notes', note.slug)}
          data-preview={home ? 'note-' + note.id : undefined}
        >
          <time datetime={note.date}>{formatDate(locale, note.date)}</time>
          <span class="name">{note.title}</span><Arrow class="arrow" />
        </a>
      </li>
    {/each}
  </ol>
{/snippet}

{#if !notes.length}
  <p>{t(locale).notes.empty}</p>
{:else if byYear}
  {#each years as [year, items] (year)}
    <section class="year" aria-labelledby="year-{year}">
      <h2 id="year-{year}">{year}</h2>
      {@render list(items)}
    </section>
  {/each}
{:else}
  {@render list(notes)}
{/if}
