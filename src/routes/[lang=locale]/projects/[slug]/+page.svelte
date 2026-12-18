<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import Prose from '#lib/components/Prose.svelte';
  import Arrow from '#lib/components/Arrow.svelte';
  import NewTab from '#lib/components/NewTab.svelte';
  import CoverArt from '#lib/components/CoverArt.svelte';
  import NotesList from '#lib/components/NotesList.svelte';
  import { t } from '#lib/i18n/messages';
  import type { PageProps } from './$types';
  import { href } from '#lib/i18n/routes';
  let { data }: PageProps = $props();
  const locale = $derived(data.locale);
  const m = $derived(t(locale));
  const project = $derived(data.project);
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />

<CoverArt />
<div class="entry">
  <aside data-id={project.id} aria-label={project.name}>
    <svg class="glyph" viewBox="0 0 400 400" aria-hidden="true">
      <use href="#cover-{project.id}" />
    </svg>
    <dl>
      <dt>{m.project.platforms}</dt>
      <dd>{project.platforms.join(', ')}</dd>
      <dt>{m.project.stack}</dt>
      <dd>{project.stack.join(', ')}</dd>
    </dl>
  </aside>
  <article>
    <p class="eyebrow">{project.category}</p>
    <h1 class="title">{project.name}</h1>
    {#if project.links.length}
      <div class="actions">
        {#each project.links as link (link.url)}
          <a href={link.url} target="_blank" rel="noopener">
            {m.project.linkKinds[link.kind]}<Arrow /><NewTab {locale} />
          </a>
        {/each}
      </div>
    {/if}
    <Prose html={project.html} />
    <a class="more" href={href(locale, 'projects')}>{m.project.all}<Arrow /></a>
  </article>
</div>
{#if data.notes.length}
  <section>
    <div class="headline"><h2>{m.project.notes}</h2></div>
    <NotesList {locale} notes={data.notes} />
  </section>
{/if}
