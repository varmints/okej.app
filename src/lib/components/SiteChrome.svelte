<script lang="ts">
  import type { Snippet } from 'svelte';
  import { page } from '$app/state';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { alternates } from '#lib/i18n/routes';
  import SiteFooter from './SiteFooter.svelte';
  import SiteHeader from './SiteHeader.svelte';

  interface Props {
    locale: Locale;
    children: Snippet;
  }

  let { locale, children }: Props = $props();

  /** Language links point to this page in the other language, or to its home page. */
  const pageAlternates = $derived(page.data.meta?.alternates ?? alternates());
</script>

<a
  href="#main"
  class="sr-only rounded-[3px] bg-accent px-4 py-3 caps text-base font-bold tracking-[0.12em] text-panel-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
>
  {t(locale).site.skipLink}
</a>
<div class="mx-auto flex min-h-dvh max-w-[1200px] flex-col px-5 pb-8 sm:px-10">
  <SiteHeader {locale} alternates={pageAlternates} />
  <main id="main" tabindex="-1" class="flex-1 outline-none">
    {@render children()}
  </main>
  <SiteFooter {locale} alternates={pageAlternates} />
</div>
