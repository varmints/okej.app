<script lang="ts">
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  let { locale }: { locale: Locale } = $props();
</script>

<!-- Part of a link's name that only screen readers read: a title is not read reliably. -->
<span class="quiet">{` (${t(locale).site.newTab})`}</span>
