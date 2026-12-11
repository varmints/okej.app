const entities: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

/**
 * @param value
 * @returns The text, safe inside XML elements and attribute values.
 */
export function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, character => entities[character] ?? character);
}

/**
 * @param value
 * @returns A CDATA section holding the text; a "]]>" inside is split across two sections.
 */
export function cdata(value: string): string {
  return `<![CDATA[${value.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
}
