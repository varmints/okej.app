<script lang="ts">
  import type { ProjectCard } from '#lib/content/types';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { twoDigits } from '#lib/i18n/format';
  import { href, sections } from '#lib/i18n/routes';
  import Arrow from './Arrow.svelte';
  import CoverArt from './CoverArt.svelte';
  let {
    projects,
    locale,
    home = false,
  }: { projects: readonly ProjectCard[]; locale: Locale; home?: boolean } = $props();
  const m = $derived(t(locale));
</script>

<section class="catalogue" id={sections.projects[locale]}>
  <CoverArt />
  <div class="headline">
    {#if home}
      <h2><a href={href(locale, 'projects')}>{m.nav.projects}</a></h2>
      <div class="rotation" role="group" aria-label={m.projects.title}>
        <button
          type="button"
          class="autoplay"
          data-play={m.projects.play}
          data-pause={m.projects.pause}
          aria-label={m.projects.pause}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path class="pause" d="M5 3h5v18H5zm9 0h5v18h-5z" />
            <path class="play" d="M5 2l16 10L5 22z" />
          </svg>
        </button>
        <button type="button" class="previous" aria-label={m.projects.previous}><Arrow /></button>
        <span class="position" aria-hidden="true"></span>
        <span class="quiet" aria-live="polite"></span>
        <button type="button" class="next" aria-label={m.projects.next}><Arrow /></button>
      </div>
    {:else}
      <h1>
        {m.nav.projects}
      </h1>
    {/if}
    <div class="view" role="group" aria-label={m.projects.view}>
      <label>
        <input type="radio" name="view" value="covers" checked />
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path fill="currentColor" d="M1 1h8v8H1ZM11 1h8v8h-8ZM1 11h8v8H1ZM11 11h8v8h-8Z" />
        </svg>
        <span>{m.projects.covers}</span>
      </label>
      <label>
        <input id="index" type="radio" name="view" value="index" />
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path stroke="currentColor" stroke-width="2.5" d="M0 4h20M0 10h20M0 16h20" />
        </svg>
        <span>{m.projects.index}</span>
      </label>
    </div>
  </div>
  <div class="project-window">
    <div class="projects">
      {#each projects as project, i (project.id)}
        <a
          class="row"
          data-id={project.id}
          href={href(locale, 'projects', project.slug)}
          data-preview={home ? 'project-' + project.id : undefined}
        >
          <span class="num">{twoDigits(i + 1)}</span>
          <svg aria-hidden="true" class="glyph" viewBox="0 0 400 400">
            <use href="#cover-{project.id}" />
          </svg>
          <span class="name">{project.name}</span>
          <span class="kind">{project.category}</span>
          <span class="platform">{project.platforms.join(', ')}</span>
          <Arrow class="arrow" />
        </a>
      {/each}
    </div>
  </div>
</section>
