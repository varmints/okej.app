<script lang="ts">
  import { localeInfo, locales, type Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, type Alternates } from '#lib/i18n/routes';
  import Led from './rack/Led.svelte';

  interface Props {
    locale: Locale;
    /** The current page in each language; languages without it link to their home page. */
    alternates: Alternates;
  }

  let { locale, alternates }: Props = $props();
</script>

<nav
  aria-label={t(locale).language.label}
  class="flex rounded-[5px] border border-line bg-cabinet p-[3px] shadow-[inset_0_1px_2px_rgb(0_0_0/0.6)]"
>
  {#each locales as language (language)}
    {@const current = language === locale}
    <a
      href={alternates[language] ?? href(language)}
      hreflang={language}
      lang={language}
      data-lang={language}
      aria-current={current ? 'page' : undefined}
      class={[
        'inline-flex min-h-11 items-center gap-2 rounded-[3px] px-3.5 text-[15px] font-bold tracking-[0.12em] transition-colors',
        current
          ? 'bg-knob text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]'
          : 'text-fg-muted hover:text-fg',
      ]}
    >
      <Led size="sm" lit={current} />
      {language}<span class="sr-only"> ({localeInfo[language].name})</span>
    </a>
  {/each}
</nav>
