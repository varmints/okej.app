<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import Prose from '#lib/components/Prose.svelte';
  import Arrow from '#lib/components/Arrow.svelte';
  import { t } from '#lib/i18n/messages';
  import type { PageProps } from './$types';
  import { formatDate } from '#lib/i18n/format';
  import { href } from '#lib/i18n/routes';
  let { data }: PageProps = $props();
  const locale = $derived(data.locale);
  const m = $derived(t(locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />
<div class="entry">
  <aside>
    <dl>
      <dt>{m.notes.published}</dt>
      <dd><time datetime={data.note.date}>{formatDate(locale, data.note.date)}</time></dd>
      {#if data.note.updated}<dt>{m.notes.updated}</dt>
        <dd>
          <time datetime={data.note.updated}>{formatDate(locale, data.note.updated)}</time>
        </dd>{/if}
      {#if data.project}<dt>{m.notes.project}</dt>
        <dd>
          <a href={href(locale, 'projects', data.project.slug)}>{data.project.name}<Arrow /></a>
        </dd>{/if}
    </dl>
  </aside>
  <article>
    <h1 class="title">{data.note.title}</h1>
    <Prose html={data.note.html} />
    {#if data.newer || data.older}
      <nav class="siblings" aria-label={m.notes.siblings}>
        <!-- In the order of the list of notes: the newer one first. -->
        <ul class="journal" role="list">
          {#each [{ note: data.newer, label: m.notes.newer }, { note: data.older, label: m.notes.older }] as { note, label } (label)}
            {#if note}
              <li>
                <a class="row" href={href(locale, 'notes', note.slug)}>
                  <span class="label">{label}</span>
                  <span class="name">{note.title}</span><Arrow class="arrow" />
                </a>
              </li>
            {/if}
          {/each}
        </ul>
      </nav>
    {/if}
    <a class="more" href={href(locale, 'notes')}>{m.notes.all}<Arrow /></a>
  </article>
</div>
