import type { ProjectLink } from './types';

/**
 * What a project is regardless of language. Texts in each language are in
 * src/content/projects/<id>/<locale>.md.
 */
export interface ProjectDefinition {
  /** Folder in src/content/projects and the slug of the project page in every language. */
  id: string;
  name: string;
  platforms: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
}

/** The projects, in catalogue order. */
export const projectDefinitions: readonly ProjectDefinition[] = [
  {
    id: 'kosmische',
    name: 'Kosmische',
    platforms: ['VST3', 'Web', 'Windows', 'Android'],
    stack: ['C++20', 'Flutter', 'WebAssembly', 'JUCE 9', 'TypeScript'],
    links: [
      { kind: 'app', url: 'https://kosmische.okej.app/' },
      { kind: 'play', url: 'https://play.google.com/store/apps/details?id=app.okej.kosmische' },
    ],
  },
  {
    id: 'befox-and-sleep',
    name: 'BeFox&Sleep',
    platforms: ['Chrome', 'Edge'],
    stack: ['WXT', 'Svelte 5', 'Tailwind', 'DaisyUI', 'TypeScript'],
    links: [{ kind: 'site', url: 'https://befoxandsleep.okej.app/' }],
  },
  {
    id: 'the-last-cut',
    name: 'The Last Cut',
    platforms: ['Web'],
    stack: ['Flutter', 'TypeScript', 'Node.js', 'WebSocket'],
    links: [{ kind: 'app', url: 'https://lastcut.okej.app/' }],
  },
  {
    id: 'endlessly',
    name: 'Endlessly',
    platforms: ['Chrome', 'Edge', 'Firefox'],
    stack: ['WXT', 'Svelte 5', 'Tailwind 4', 'TypeScript'],
    links: [],
  },
  {
    id: 'raw-automation',
    name: 'RAW Automation',
    platforms: ['Lightroom Classic', 'Python'],
    stack: ['Python', 'Lua', 'Lightroom Classic SDK', 'Pillow'],
    links: [],
  },
];
