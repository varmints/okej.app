<script lang="ts">
  import { page } from '$app/state';
  import { twoDigits } from '#lib/i18n/format';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, parsePublicPath, type Alternates } from '#lib/i18n/routes';
  import LanguageSwitch from './LanguageSwitch.svelte';
  import Logo from './Logo.svelte';
  import Led from './rack/Led.svelte';

  interface Props {
    locale: Locale;
    alternates: Alternates;
  }

  let { locale, alternates }: Props = $props();

  const m = $derived(t(locale));
  const here = $derived(parsePublicPath(page.url.pathname));
  const isHome = $derived(here !== null && here.section === undefined);

  /** A section's link is the current page on its list, and "true" on its entries. */
  const items = $derived([
    ...(['projects', 'notes', 'about'] as const).map(section => ({
      label: m.nav[section],
      path: href(locale, section),
      current:
        here?.section === section ? (here.slug ? ('true' as const) : ('page' as const)) : undefined,
    })),
    { label: m.nav.contact, path: `${href(locale, 'about')}#${m.contact.id}`, current: undefined },
  ]);
</script>

<!-- On phones the language switch stays beside the logo, and the navigation goes under them as a
     row of keys, like the steps of a sequencer (see .nav-keys). -->
<header
  class="flex flex-wrap items-center justify-between gap-x-3 gap-y-4 border-b border-line pt-4 pb-5 caps sm:gap-3 sm:py-5"
>
  <Logo href={href(locale)} current={isHome} intro={isHome} class="text-[26px]" />
  <div class="contents sm:flex sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-3">
    <nav aria-label={m.nav.label} class="order-last w-full sm:order-none sm:w-auto">
      <ul class="nav-keys flex flex-wrap gap-x-6 gap-y-1 text-base font-semibold tracking-[0.12em]">
        {#each items as item, index (item.path)}
          <li>
            <a
              href={item.path}
              aria-current={item.current}
              class="nav-key inline-flex min-h-11 items-center"
            >
              <span class="nav-key-face inline-flex items-baseline gap-1.5">
                <span aria-hidden="true" class="inline-flex items-center gap-1.5">
                  <span class="sm:hidden"><Led size="sm" lit={item.current !== undefined} /></span>
                  <span class="readout text-[10.5px] font-normal text-fg-muted">
                    {twoDigits(index + 1)}
                  </span>
                </span>
                <span class="nav-label">{item.label}</span>
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
    <LanguageSwitch {locale} {alternates} />
  </div>
</header>
