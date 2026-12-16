<script lang="ts">
  import type { Crumb } from '#lib/seo';
  let { crumbs, label }: { crumbs: readonly Crumb[]; label: string } = $props();
</script>

<nav class="crumbs" aria-label={label}>
  <!-- The role keeps the list in VoiceOver, which skips lists without markers. -->
  <ol role="list">
    {#each crumbs as crumb, i (crumb.path)}
      <li>
        {#if i}<span aria-hidden="true">/</span>{/if}
        {#if i < crumbs.length - 1}
          <a href={crumb.path}>{crumb.name}</a>
        {:else}
          <span aria-current="page">{crumb.name}</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
