import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { projectDefinitions } from './projects';

describe('catalogue', () => {
  it('has a distinct cover for every project', async () => {
    const symbols = await readFile('src/lib/components/CoverArt.svelte', 'utf8');
    const ids = Array.from(symbols.matchAll(/id="cover-([^"]+)"/g), match => match[1]);
    expect(ids.sort()).toEqual(projectDefinitions.map(p => p.id).sort());
    expect(new Set(ids).size).toBe(ids.length);
  });
});
