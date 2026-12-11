/**
 * Builds a script element for Svelte's html tag. Svelte components cannot contain the closing tag
 * of a script element in their own script, so it is built here.
 * @param content Script code or JSON; every "</" is escaped so it cannot close the element.
 * @param type Value of the type attribute, e.g. application/ld+json.
 * @returns The element as HTML.
 */
export function scriptTag(content: string, type?: string): string {
  const typeAttribute = type ? ` type="${type}"` : '';
  return `<script${typeAttribute}>${content.replace(/<\//g, '<\\/')}</script>`;
}
