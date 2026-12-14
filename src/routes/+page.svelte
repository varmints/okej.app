<script lang="ts">
  import Logo from '#lib/components/Logo.svelte';
  import { scriptTag } from '#lib/html';
  import { gatewayScript } from '#lib/i18n/gateway';
  import { fallbackLocale, localeInfo, locales } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';

  /*
   * The language gateway. Its script opens /pl for visitors in Poland and /en for everyone else
   * (or the language they chose before). Without JavaScript the browser goes to /en; the links
   * below are there for anyone the redirect does not reach.
   */
  const redirect = scriptTag(gatewayScript);
  const chooseLabel = locales.map(locale => t(locale).gateway.choose).join(' · ');
</script>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- the gateway script from #lib/i18n/gateway -->
  {@html redirect}
  <noscript><meta http-equiv="refresh" content="0; url={href(fallbackLocale)}" /></noscript>
</svelte:head>

<main class="mx-auto flex min-h-dvh max-w-[560px] flex-col justify-center px-5 py-16">
  <Logo tag="h1" class="text-[26px]" />
  {#each locales as locale (locale)}
    <p lang={locale} class="mt-3 text-[20px] leading-[1.55] text-lede">
      {t(locale).gateway.tagline}
    </p>
  {/each}
  <nav aria-label={chooseLabel} class="mt-8 flex flex-wrap gap-3">
    {#each locales as locale (locale)}
      <a
        href={href(locale)}
        hreflang={locale}
        lang={locale}
        data-lang={locale}
        class="btn border-2 border-edge text-fg hover:border-fg"
      >
        {localeInfo[locale].name}
      </a>
    {/each}
  </nav>
</main>
