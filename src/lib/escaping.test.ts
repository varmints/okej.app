import { describe, expect, it } from 'vitest';
import { scriptTag } from './html';
import { serializeJsonLd } from './seo';
import { cdata, escapeXml } from './xml';

describe('escapeXml', () => {
  it('escapes markup characters and quotes', () => {
    expect(escapeXml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&apos;s&lt;/a&gt;'
    );
  });
});

describe('cdata', () => {
  it('wraps text and splits a closing sequence inside it', () => {
    expect(cdata('<p>a</p>')).toBe('<![CDATA[<p>a</p>]]>');
    expect(cdata('a]]>b')).toBe('<![CDATA[a]]]]><![CDATA[>b]]>');
  });
});

describe('scriptTag', () => {
  it('keeps the content from closing the element', () => {
    expect(scriptTag('a("</script>")')).toBe('<script>a("<\\/script>")</script>');
    expect(scriptTag('{}', 'application/ld+json')).toBe(
      '<script type="application/ld+json">{}</script>'
    );
  });
});

describe('serializeJsonLd', () => {
  it('escapes "<" so the JSON cannot end its script element', () => {
    const json = serializeJsonLd({ name: '</script><b>' });
    expect(json).not.toContain('<');
    expect(JSON.parse(json)).toEqual({ name: '</script><b>' });
  });
});
