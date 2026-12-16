<script lang="ts">
  import type { Snippet } from 'svelte';
  import { page } from '$app/state';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { alternates } from '#lib/i18n/routes';
  import SiteHeader from './SiteHeader.svelte';
  import SiteFooter from './SiteFooter.svelte';

  let { locale, children }: { locale: Locale; children: Snippet } = $props();
</script>

<a href="#main" class="skip">{t(locale).site.skipLink}</a>
<SiteHeader {locale} alternates={page.data.meta?.alternates ?? alternates()} />
<main id="main" class="wrap" tabindex="-1">{@render children()}</main>
<SiteFooter {locale} />
