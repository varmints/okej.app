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
</script>

<dialog {id} aria-labelledby="{id}-title">
  <div class="bar">
    <a href={href(entry.locale, project ? 'projects' : 'notes', entry.slug)}>
      {'category' in entry ? entry.category : formatDate(entry.locale, entry.date)}<Arrow />
    </a>
    <form method="dialog"><button aria-label={m.home.close}>×</button></form>
  </div>
  <article>
    <h2 class="title" id="{id}-title">{'name' in entry ? entry.name : entry.title}</h2>
    <p
      role="status"
      data-loading={m.home.loading}
      data-loaded={m.home.loaded}
      data-error={m.home.previewError}
    ></p>
    <a class="more" href={href(entry.locale, project ? 'projects' : 'notes', entry.slug)}>
      {project ? m.home.fullProject : m.home.fullNote}<Arrow />
    </a>
  </article>
</dialog>
