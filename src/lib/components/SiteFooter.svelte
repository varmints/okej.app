<script lang="ts">
  import { projectDefinitions } from '#lib/content/projects';
  import { twoDigits } from '#lib/i18n/format';
  import { localeInfo, locales, type Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href, type Alternates } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import Logo from './Logo.svelte';
  import Led from './rack/Led.svelte';

  interface Props {
    locale: Locale;
    alternates: Alternates;
  }

  let { locale, alternates }: Props = $props();

  const m = $derived(t(locale));
  const year = new Date().getUTCFullYear();
  const years = year > site.since ? `${site.since}–${year}` : `${site.since}`;
  /**
   * Every page is built to HTML at once: this is the day the site was built, by the clock of the
   * machine that built it.
   */
  const now = new Date();
  const built = `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
  const siteLinks = $derived([
    { label: m.nav.notes, url: href(locale, 'notes') },
    { label: m.nav.about, url: href(locale, 'about') },
    { label: m.nav.contact, url: `${href(locale, 'about')}#${m.contact.id}` },
    { label: m.footer.feed, url: href(locale, 'feed') },
    { label: m.footer.sitemap, url: '/sitemap.xml' },
  ]);
  const headingClass = 'readout text-[13px] text-fg-muted';
  const listClass = 'mt-3 caps text-base font-semibold tracking-[0.1em] text-lede';
  const linkClass = 'inline-flex min-h-10 items-center gap-2.5 hover:text-fg';
</script>

<!-- On phones projects and site links stand side by side, the projects as wide as their longest
     name, and the two languages share a row. -->
<footer class="reveal mt-16 border-t border-line pt-10">
  <div
    class="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-9 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]"
  >
    <div class="col-span-2 sm:col-span-1">
      <Logo class="text-[26px]" />
      <p class="mt-3 max-w-[340px] text-base leading-[1.55] text-fg-muted">{m.footer.tagline}</p>
    </div>
    <nav aria-labelledby="footer-projects">
      <p id="footer-projects" class={headingClass}>{m.footer.projects}</p>
      <ul class={listClass}>
        {#each projectDefinitions as project (project.id)}
          <li>
            <a href={href(locale, 'projects', project.id)} class={linkClass}>
              <Led color={project.color} size="sm" /><span class="line-in">{project.name}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
    <nav aria-labelledby="footer-site">
      <p id="footer-site" class={headingClass}>{m.footer.site}</p>
      <ul class={listClass}>
        {#each siteLinks as link (link.url)}
          <li>
            <a href={link.url} class={linkClass}><span class="line-in">{link.label}</span></a>
          </li>
        {/each}
      </ul>
    </nav>
    <nav aria-labelledby="footer-language" class="col-span-2 sm:col-span-1">
      <p id="footer-language" class={headingClass}>{m.footer.language}</p>
      <ul class={[listClass, 'flex gap-x-7 sm:block']}>
        {#each locales as language (language)}
          <li>
            <a
              href={alternates[language] ?? href(language)}
              hreflang={language}
              lang={language}
              data-lang={language}
              aria-current={language === locale ? 'page' : undefined}
              class={[linkClass, 'aria-[current=page]:text-fg']}
            >
              <Led size="sm" lit={language === locale} />
              <span class="line-in">{localeInfo[language].name}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  </div>
  <div
    class="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-4 readout text-xs text-fg-muted"
  >
    <p>© {years} {site.name}</p>
    <p>{m.footer.built} <time datetime={built}>{built}</time></p>
  </div>
</footer>
