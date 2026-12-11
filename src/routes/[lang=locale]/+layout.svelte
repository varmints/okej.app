<script lang="ts">
  import SiteChrome from '#lib/components/SiteChrome.svelte';
  import type { LayoutProps } from './$types';

  let { data, children }: LayoutProps = $props();
</script>

<SiteChrome locale={data.locale}>
  {@render children()}
</SiteChrome>
