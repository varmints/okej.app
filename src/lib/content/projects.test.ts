import { describe, expect, it } from 'vitest';
import { moduleCode, moduleRange, projectColor, projectDefinitions, projectName } from './projects';

describe('project helpers', () => {
  it('numbers the modules in rack order', () => {
    expect(projectDefinitions.map(project => moduleCode(project.id))).toEqual([
      'M-01',
      'M-02',
      'M-03',
      'M-04',
    ]);
  });

  it('spans a rack from its first module to its last', () => {
    expect(moduleRange(projectDefinitions)).toBe('M-01 — M-04');
    expect(moduleRange([{ id: 'kosmische' }])).toBe('M-02');
    expect(moduleRange([])).toBe('');
  });

  it('names projects and leaves notes without one unnamed', () => {
    expect(projectName('kosmische')).toBe('Kosmische');
    expect(projectName(undefined)).toBeUndefined();
    expect(projectName('nothing')).toBeUndefined();
  });

  it('falls back to the accent color for notes without a project', () => {
    expect(projectColor('endlessly')).toBe('#e5484d');
    expect(projectColor(undefined)).toBe('var(--color-accent)');
  });
});
