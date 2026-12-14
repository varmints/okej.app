<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import NotesList from '#lib/components/NotesList.svelte';
  import PageIntro from '#lib/components/PageIntro.svelte';
  import PanelScrews from '#lib/components/rack/PanelScrews.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { t } from '#lib/i18n/messages';
  import { navNumber } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const m = $derived(t(data.locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />
<PageIntro
  kicker={m.notes.kicker}
  title={m.notes.title}
  lede={m.notes.lede}
  mark={navNumber('notes')}
/>
<RackFrame screws={false} cheeks={[`${site.name} · Rack 02`, 'N-01']} class="rise [--i:3]">
  <div class="panel px-4 pb-3.5 sm:px-[22px]">
    <PanelScrews label="N-01" />
    {#if data.notes.length > 0}
      <div class="mt-2">
        <NotesList notes={data.notes} locale={data.locale} detailed />
      </div>
    {:else}
      <p class="py-3 text-base text-panel-body">{m.notes.empty}</p>
    {/if}
  </div>
</RackFrame>
