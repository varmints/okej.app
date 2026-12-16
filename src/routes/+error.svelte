<script lang="ts">
  import { page } from '$app/state';
  import Seo from '#lib/components/Seo.svelte';
  import SiteChrome from '#lib/components/SiteChrome.svelte';
  import { fallbackLocale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, localeFromPath } from '#lib/i18n/routes';
  const locale = $derived(localeFromPath(page.url.pathname) ?? fallbackLocale);
  const m = $derived(t(locale));
  const title = $derived(page.status === 404 ? m.error.notFoundTitle : m.error.otherTitle);
  const text = $derived(page.status === 404 ? m.error.notFoundText : m.error.otherText);
</script>

<Seo
  meta={{
    locale,
    title,
    description: text,
    path: page.url.pathname,
    alternates: {},
    noindex: true,
  }}
/>
<SiteChrome {locale}>
  <article>
    <p class="eyebrow">{m.error.status} {page.status}</p>
    <h1 class="title">{title}</h1>
    <p>{text}</p>
    <div class="actions">
      <a href={href(locale)}>{m.error.home}</a><a href={href(locale, 'projects')}>
        {m.nav.projects}
      </a>
    </div>
  </article>
</SiteChrome>
