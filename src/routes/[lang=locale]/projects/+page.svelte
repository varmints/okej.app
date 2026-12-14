<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import ModuleGrid from '#lib/components/ModuleGrid.svelte';
  import PageIntro from '#lib/components/PageIntro.svelte';
  import RackFrame from '#lib/components/rack/RackFrame.svelte';
  import { moduleRange } from '#lib/content/projects';
  import { t } from '#lib/i18n/messages';
  import { navNumber } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const m = $derived(t(data.locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} />
<PageIntro
  kicker={m.projects.kicker}
  title={m.projects.title}
  lede={m.projects.lede}
  mark={navNumber('projects')}
/>
<RackFrame cheeks={[`${site.name} · Rack 01`, moduleRange(data.projects)]}>
  <ModuleGrid projects={data.projects} locale={data.locale} heading="h2" />
</RackFrame>
