<script lang="ts">
  import { scriptTag } from '#lib/html';
  import { fallbackLocale, localeInfo, locales } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import {
    absoluteUrl,
    documentTitle,
    ogImageSize,
    serializeJsonLd,
    type PageMeta,
  } from '#lib/seo';
  import { site } from '#lib/site';

  interface Props {
    meta: PageMeta;
  }

  let { meta }: Props = $props();

  const url = $derived(absoluteUrl(meta.path));

  /** Language versions; hreflang only makes sense when there are at least two. */
  const versions = $derived(
    locales.flatMap(locale => {
      const path = meta.alternates[locale];
      return path ? [{ locale, url: absoluteUrl(path) }] : [];
    })
  );
  const defaultVersion = $derived(versions.find(version => version.locale === fallbackLocale));

  const jsonLd = $derived(
    meta.jsonLd?.length ? scriptTag(serializeJsonLd(meta.jsonLd), 'application/ld+json') : ''
  );
</script>

<svelte:head>
  <title>{documentTitle(meta)}</title>
  <meta name="description" content={meta.description} />
  {#if meta.noindex}
    <meta name="robots" content="noindex, follow" />
  {/if}
  <link rel="canonical" href={url} />
  {#if versions.length > 1}
    {#each versions as version (version.locale)}
      <link rel="alternate" hreflang={version.locale} href={version.url} />
    {/each}
    {#if defaultVersion}
      <link rel="alternate" hreflang="x-default" href={defaultVersion.url} />
    {/if}
  {/if}
  <link
    rel="alternate"
    type="application/rss+xml"
    title={t(meta.locale).notes.feedTitle}
    href={href(meta.locale, 'feed')}
  />
  <meta property="og:site_name" content={site.name} />
  <meta property="og:type" content={meta.type ?? 'website'} />
  <meta property="og:title" content={meta.fullTitle ?? meta.title} />
  <meta property="og:description" content={meta.description} />
  <meta property="og:url" content={url} />
  <meta property="og:locale" content={localeInfo[meta.locale].ogLocale} />
  {#each versions.filter(version => version.locale !== meta.locale) as version (version.locale)}
    <meta property="og:locale:alternate" content={localeInfo[version.locale].ogLocale} />
  {/each}
  {#if meta.type === 'article' && meta.published}
    <meta property="article:published_time" content={meta.published} />
    {#if meta.modified}
      <meta property="article:modified_time" content={meta.modified} />
    {/if}
  {/if}
  {#if meta.image}
    <meta property="og:image" content={absoluteUrl(meta.image.path)} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content={String(ogImageSize.width)} />
    <meta property="og:image:height" content={String(ogImageSize.height)} />
    <meta property="og:image:alt" content={meta.image.alt} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image:alt" content={meta.image.alt} />
  {:else}
    <meta name="twitter:card" content="summary" />
  {/if}
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD from our own data, with < escaped -->
  {@html jsonLd}
</svelte:head>
