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
  }: { notes: readonly NoteCard[]; locale: Locale; home?: boolean } = $props();
</script>

{#if notes.length}
  <!-- The role keeps the list in VoiceOver, which skips lists without markers. -->
  <ol class="journal" role="list">
    {#each notes as note (note.id)}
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
{:else}
  <p>{t(locale).notes.empty}</p>
{/if}
