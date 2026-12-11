<script lang="ts">
  import type { ClassValue } from 'svelte/elements';
  import type { Locale } from '#lib/i18n/locales';
  import { t } from '#lib/i18n/messages';
  import { href } from '#lib/i18n/routes';
  import { site } from '#lib/site';
  import Jack from './rack/Jack.svelte';

  interface Props {
    locale: Locale;
    /** On phones the jacks stand one under another, labels beside them: for a narrow module. */
    stacked?: boolean;
    class?: ClassValue;
  }

  let { locale, stacked = false, class: className }: Props = $props();

  const m = $derived(t(locale));

  /** E-mail, GitHub (once site.github is set) and the notes feed, as patch jacks. */
  const jacks = $derived([
    { label: m.contact.email, url: `mailto:${site.email}` },
    ...(site.github ? [{ label: m.contact.github, url: site.github }] : []),
    { label: m.contact.feed, url: href(locale, 'feed') },
  ]);
</script>

<ul
  class={[
    'flex flex-wrap gap-x-5 gap-y-3 caps text-xs font-semibold tracking-[0.12em] sm:gap-x-7',
    stacked && 'max-sm:flex-col max-sm:gap-y-1',
    className,
  ]}
>
  {#each jacks as jack (jack.url)}
    <li>
      <a
        href={jack.url}
        class={[
          'group flex min-w-[52px] flex-col items-center gap-1',
          stacked && 'max-sm:min-h-11 max-sm:flex-row max-sm:gap-3',
        ]}
      >
        <span
          class="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5"
        >
          <Jack size={30} />
        </span>
        <span class="line-in">{jack.label}</span>
      </a>
    </li>
  {/each}
</ul>
