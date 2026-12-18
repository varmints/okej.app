<script lang="ts">
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { site } from '#lib/site';
  import Arrow from './Arrow.svelte';
  let { locale }: { locale: Locale } = $props();
  const m = $derived(t(locale));
</script>

<footer id={m.contact.id}>
  <div class="wrap">
    <h2>{m.nav.contact}</h2>
    {#if site.email}<a href="mailto:{site.email}">{site.email}<Arrow /></a>{/if}
    {#if site.github}<a href={site.github} target="_blank" rel="noopener" title={m.site.newTab}>
        GitHub<Arrow />
      </a>{/if}
    {#if site.instagram}<a
        href={site.instagram}
        target="_blank"
        rel="noopener"
        title={m.site.newTab}
      >
        Instagram<Arrow />
      </a>{/if}
    {#if site.linkedin}<a href={site.linkedin} target="_blank" rel="noopener" title={m.site.newTab}>
        LinkedIn<Arrow />
      </a>{/if}
    <a class="up" href="#top" aria-label={m.footer.top}><Arrow /></a>
  </div>
</footer>
