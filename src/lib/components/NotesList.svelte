<script lang="ts">
  import { projectColor, projectName } from '#lib/content/projects';
  import type { Note } from '#lib/content/types';
  import { twoDigits } from '#lib/i18n/format';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import Led from './rack/Led.svelte';

  interface Props {
    notes: readonly Note[];
    locale: Locale;
    /** Shows each note's description under its title, under a row of column names. */
    detailed?: boolean;
    /**
     * Names each note's project, under its title; off on the project's own page. In a narrow list
     * the date shares that line, at its right (see .note-grid).
     */
    showProject?: boolean;
  }

  let { notes, locale, detailed = false, showProject = true }: Props = $props();

  const m = $derived(t(locale));
</script>

<div class="@container">
  {#if detailed}
    <div
      aria-hidden="true"
      class="note-grid mt-1 border-b-2 border-panel-fg pb-2 readout text-[10.5px] text-panel-muted"
    >
      <span>{m.notes.number}</span><span></span><span>{m.notes.note}</span>
      <span class="hidden @md:block">{m.notes.date}</span>
    </div>
  {/if}
  <ol class={detailed ? '' : 'mt-2'}>
    {#each notes as note, index (note.id)}
      {@const project = showProject ? projectName(note.project) : undefined}
      <li class="not-last:border-b not-last:border-panel-line">
        <a
          href={href(locale, 'notes', note.slug)}
          class={['note-row note-grid', detailed ? 'py-4' : 'py-3']}
        >
          <span
            aria-hidden="true"
            class="readout text-[11px] leading-[23px] text-panel-muted [grid-area:num]"
          >
            {twoDigits(index + 1)}
          </span>
          <Led color={projectColor(note.project)} size="sm" class="mt-[7.5px] [grid-area:led]" />
          <span class="min-w-0 [grid-area:title]">
            <span class="block text-[17px] leading-[23px] font-medium">
              <span class="line-in">{note.title}</span>
            </span>
            {#if detailed}
              <span class="mt-1.5 block text-[15px] leading-normal text-panel-body">
                {note.description}
              </span>
            {/if}
          </span>
          {#if project}
            <span class="mt-1 readout text-[11px] leading-4 text-panel-muted [grid-area:meta]">
              {project}
            </span>
          {/if}
          <time
            datetime={note.date}
            class={[
              'mt-1 readout text-[12px] leading-4 text-panel-muted [grid-area:meta] @md:mt-0 @md:leading-[23px] @md:[grid-area:date]',
              project && 'justify-self-end @md:justify-self-auto',
            ]}
          >
            {note.date}
          </time>
        </a>
      </li>
    {/each}
  </ol>
</div>
