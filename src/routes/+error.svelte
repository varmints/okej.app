<script lang="ts">
  import { page } from '$app/state';
  import KickerTitle from '#lib/components/KickerTitle.svelte';
  import Oscilloscope from '#lib/components/Oscilloscope.svelte';
  import Seo from '#lib/components/Seo.svelte';
  import SiteChrome from '#lib/components/SiteChrome.svelte';
  import { fallbackLocale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, localeFromPath } from '#lib/i18n/routes';

  const locale = $derived(localeFromPath(page.url.pathname) ?? fallbackLocale);
  const m = $derived(t(locale));
  const notFound = $derived(page.status === 404);
  const title = $derived(notFound ? m.error.notFoundTitle : m.error.otherTitle);
  const text = $derived(notFound ? m.error.notFoundText : m.error.otherText);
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
  <div class="flex flex-wrap items-center gap-10 py-16 sm:py-[72px]">
    <KickerTitle
      kicker="{m.error.status} {page.status}"
      led={false}
      class="min-w-0 flex-[1_1_480px]"
    >
      <h1
        class="rise caps text-[clamp(48px,6.25vw,80px)] leading-[0.95] font-bold tracking-[0.01em] text-balance"
        style:--i="1"
      >
        {title}
      </h1>
      <p class="rise mt-5 max-w-[560px] text-[19px] leading-[1.55] text-lede" style:--i="2">
        {text}
      </p>
      <div class="rise mt-7 flex flex-wrap gap-2.5 sm:gap-3" style:--i="3">
        <a
          href={href(locale)}
          class="btn bg-accent text-panel-fg hover:bg-accent-bright max-sm:grow max-sm:px-3.5"
        >
          {m.error.home}
        </a>
        <a
          href={href(locale, 'projects')}
          class="btn border-2 border-edge text-fg hover:border-fg max-sm:grow max-sm:px-3.5"
        >
          {m.nav.projects}
        </a>
      </div>
    </KickerTitle>
    <div class="min-w-0 flex-[1_1_380px]">
      <Oscilloscope signal="flat" label={m.error.scope} source="okej.app · In" reading="0.00 V" />
    </div>
  </div>
</SiteChrome>
