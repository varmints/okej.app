<script lang="ts">
  import { page } from '$app/state';
  import { locales, localeInfo, type Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, navSections, parsePublicPath, sections, type Alternates } from '#lib/i18n/routes';
  import Logo from './Logo.svelte';
  import Arrow from './Arrow.svelte';

  let { locale, alternates }: { locale: Locale; alternates: Alternates } = $props();
  const here = $derived(parsePublicPath(page.url.pathname));
  const home = $derived(page.url.pathname === href(locale));
  const m = $derived(t(locale));
</script>

<header>
  <div class="top wrap">
    <nav class="primary" aria-label={m.nav.label}>
      {#each navSections as section (section)}
        <a
          href={home ? '#' + sections[section][locale] : href(locale, section)}
          aria-current={here?.section === section ? (here.slug ? 'true' : 'page') : undefined}
        >
          {m.nav[section]}
        </a>
      {/each}
      <a href="#{m.contact.id}">{m.nav.contact}<Arrow /></a>
    </nav>
    <div class="language" role="group" aria-label={m.language.label}>
      {#each locales as lang, i (lang)}
        {#if i}<span aria-hidden="true">/</span>{/if}
        <a
          href={alternates[lang] ?? href(lang)}
          hreflang={lang}
          {lang}
          data-lang={lang}
          aria-label="{lang.toUpperCase()} – {localeInfo[lang].name}"
          aria-current={lang === locale ? 'page' : undefined}
        >
          {lang.toUpperCase()}
        </a>
      {/each}
    </div>
  </div>
  {#if home}
    <div class="mast wrap">
      <h1 class="wordmark" aria-label="okej.app"><Logo palette={m.palette} /></h1>
      <div id="palette-status" role="status"></div>
      <div class="caption">
        <p>{m.home.lede}</p>
        <a class="down" href="#{sections.projects[locale]}" aria-label={m.nav.projects}>
          <Arrow />
        </a>
      </div>
    </div>
  {:else}
    <div class="wrap">
      <a class="wordmark compact" href={href(locale)} aria-label="okej.app"><Logo /></a>
    </div>
  {/if}
</header>
