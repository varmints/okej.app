import { twoDigits } from '#lib/i18n/format';
import type { ProjectLink } from './types';

/**
 * What a project is regardless of language. Texts in each language are in
 * src/content/projects/<id>/<locale>.md.
 */
export interface ProjectDefinition {
  /** Folder in src/content/projects and the slug of the project page in every language. */
  id: string;
  name: string;
  /** Color of the module's LED, stripe and patch cable. Never used for text. */
  color: string;
  platforms: readonly string[];
  stack: readonly string[];
  links: readonly ProjectLink[];
  /** Pointer angles of the three knobs; their labels come from the Markdown files. */
  knobAngles: readonly [number, number, number];
  /** Index of the knob whose pointer has the module's color. */
  accentKnob?: number;
  /** Label of the module's patch jack. */
  patch: 'in' | 'out';
}

/** The projects, in the order the rack shows them. */
export const projectDefinitions: readonly ProjectDefinition[] = [
  {
    id: 'endlessly',
    name: 'Endlessly',
    color: '#e5484d',
    platforms: ['Chrome', 'Edge', 'Firefox'],
    stack: ['WXT', 'Svelte 5', 'Tailwind 4', 'TypeScript'],
    links: [],
    knobAngles: [-60, 20, 110],
    patch: 'out',
  },
  {
    id: 'kosmische',
    name: 'Kosmische',
    color: '#f76b15',
    platforms: ['VST3', 'Web', 'Windows', 'Android'],
    stack: ['C++20', 'Flutter', 'WebAssembly', 'JUCE 9', 'TypeScript'],
    links: [
      { kind: 'app', url: 'https://kosmische.okej.app/' },
      { kind: 'play', url: 'https://play.google.com/store/apps/details?id=app.okej.kosmische' },
    ],
    knobAngles: [-100, 35, -20],
    accentKnob: 1,
    patch: 'in',
  },
  {
    id: 'befox-and-sleep',
    name: 'BeFox&Sleep',
    color: '#3e63dd',
    platforms: ['Chrome'],
    stack: ['WXT', 'Svelte 5', 'Tailwind', 'DaisyUI', 'TypeScript'],
    links: [{ kind: 'site', url: 'https://befoxandsleep.okej.app/' }],
    knobAngles: [70, -30, 130],
    patch: 'out',
  },
  {
    id: 'raw-automation',
    name: 'RAW Automation',
    color: '#12a594',
    platforms: ['Lightroom', 'Python'],
    stack: ['Python', 'Lua', 'Lightroom Classic SDK', 'Pillow'],
    links: [],
    knobAngles: [15, 80, -70],
    patch: 'out',
  },
];

/**
 * @param id
 * @returns The module color of a project; the accent for notes without a project.
 */
export function projectColor(id: string | undefined): string {
  return projectDefinitions.find(project => project.id === id)?.color ?? 'var(--color-accent)';
}

/**
 * @param id
 * @returns The name of a project; undefined for notes without one.
 */
export function projectName(id: string | undefined): string | undefined {
  return projectDefinitions.find(project => project.id === id)?.name;
}

/**
 * @param id
 * @returns The code printed on the project's module, e.g. "M-02" for the second one in the rack.
 */
export function moduleCode(id: string): string {
  return `M-${twoDigits(projectDefinitions.findIndex(project => project.id === id) + 1)}`;
}

/**
 * @param projects
 * @returns The codes of the first and the last module in a rack, e.g. "M-01 — M-04".
 */
export function moduleRange(projects: readonly { id: string }[]): string {
  const codes = projects.map(project => moduleCode(project.id));
  return codes.length > 1 ? `${codes[0]} — ${codes.at(-1)}` : (codes[0] ?? '');
}
