<script lang="ts">
  import '@fontsource-variable/fraunces/full.css';
  import '@fontsource-variable/fraunces/full-italic.css';
  import '@fontsource/barlow-condensed/600.css';
  import '@fontsource/barlow-condensed/700.css';
  import '@fontsource/dm-mono/400.css';
  import './layout.css';
  import { page } from '$app/state';
  import Seo from '#lib/components/Seo.svelte';
  import { scriptTag } from '#lib/html';
  import { rememberLanguageScript } from '#lib/i18n/gateway';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  /** Chromium prerenders a page while the pointer rests on a link to it. */
  const speculationRules = {
    prerender: [
      {
        where: {
          and: [{ href_matches: '/*' }, { not: { href_matches: ['/*.xml', '/health'] } }],
        },
        eagerness: 'moderate',
      },
    ],
  };

  const headScripts =
    scriptTag(rememberLanguageScript) +
    scriptTag(JSON.stringify(speculationRules), 'speculationrules');
</script>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- inline scripts built from our constants -->
  {@html headScripts}
</svelte:head>

{#if page.data.meta}
  <Seo meta={page.data.meta} />
{/if}

{@render children()}
