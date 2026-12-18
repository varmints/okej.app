<script lang="ts">
  import type { NoteCard, ProjectCard } from '#lib/content/types';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import { formatDate } from '#lib/i18n/format';
  import Arrow from './Arrow.svelte';
  let { entry }: { entry: ProjectCard | NoteCard } = $props();
  const project = $derived('name' in entry);
  const id = $derived((project ? 'project-' : 'note-') + entry.id);
  const m = $derived(t(entry.locale));
  const page = $derived(href(entry.locale, project ? 'projects' : 'notes', entry.slug));
  const label = $derived(
    'category' in entry ? entry.category : formatDate(entry.locale, entry.date)
  );
  const pageName = $derived(project ? m.home.fullProject : m.home.fullNote);
</script>

<dialog {id} aria-labelledby="{id}-title">
  <div class="bar">
    <!-- Screen readers hear where the link goes, not only the category or the date. -->
    <a href={page}>{label}<Arrow /><span class="quiet">: {pageName}</span></a>
    <form method="dialog"><button aria-label={m.home.close}>×</button></form>
  </div>
  <article>
    <!-- The dialog opens with focus on its title, not on the first link of the bar. -->
    <!-- svelte-ignore a11y_autofocus -->
    <h2 class="title" id="{id}-title" tabindex="-1" autofocus>
      {'name' in entry ? entry.name : entry.title}
    </h2>
    <p
      role="status"
      data-loading={m.home.loading}
      data-loaded={m.home.loaded}
      data-error={m.home.previewError}
    ></p>
    <a class="more" href={page}>
      {pageName}<Arrow />
    </a>
  </article>
</dialog>
