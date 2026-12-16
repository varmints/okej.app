<script lang="ts">
  import './layout.css';
  import './pigment.css';
  import { page } from '$app/state';
  import Seo from '#lib/components/Seo.svelte';
  import { scriptTag } from '#lib/html';
  import { rememberLanguageScript } from '#lib/i18n/gateway';
  import palette from '#lib/client/palette.js?raw';
  import placesUrl from '#lib/client/places.json?url';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  /**
   * Chromium prerenders a page while the pointer rests on a link to it. A link with a preview opens
   * a dialog instead, so its page would be loaded for nothing.
   */
  const speculationRules = {
    prerender: [
      {
        where: {
          and: [
            { href_matches: '/*' },
            { not: { href_matches: ['/*.xml', '/health'] } },
            { not: { selector_matches: '[data-preview]' } },
          ],
        },
        eagerness: 'moderate',
      },
    ],
  };

  const headScripts =
    scriptTag(`(() => {\n${palette}\ninstallPalette(${JSON.stringify(placesUrl)});\n})();`) +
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
