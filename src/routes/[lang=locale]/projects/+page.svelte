<script lang="ts">
  import Breadcrumbs from '#lib/components/Breadcrumbs.svelte';
  import Catalogue from '#lib/components/Catalogue.svelte';
  import { t } from '#lib/i18n/messages';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
  const locale = $derived(data.locale);
  const m = $derived(t(locale));
</script>

<Breadcrumbs crumbs={data.crumbs} label={m.breadcrumbs.label} /><Catalogue
  {locale}
  projects={data.projects}
/>
