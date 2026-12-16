import { execFileSync } from 'node:child_process';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

/**
 * Id of this build. /health reports it, so that scripts/deploy.ps1 can tell which build runs.
 * Processes started by the build (prerendering) inherit the environment variable and agree on it.
 * @returns The short commit hash ("local" outside git) and the build time.
 */
function buildId(): string {
  if (!process.env.OKEJ_BUILD_ID) {
    let commit = 'local';
    try {
      commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
    } catch {
      // Not a git checkout yet: keep "local".
    }
    const time = new Date()
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d+Z$/, 'Z');
    process.env.OKEJ_BUILD_ID = `${commit}-${time}`;
  }
  return process.env.OKEJ_BUILD_ID;
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
      },
      // adapter-node bundles devDependencies into build/, so the server needs no node_modules.
      adapter: adapter(),
      // The home document also runs at a nested URL while a preview is open.
      paths: { relative: false },
      // The crawler starts at the language gateway and both home pages and follows every link.
      prerender: { entries: ['*', '/pl', '/en'] },
      version: { name: buildId() },
    }),
  ],
  test: {
    expect: { requireAssertions: true },
    projects: [
      {
        extends: './vite.config.ts',
        test: {
          name: 'server',
          environment: 'node',
          include: ['src/**/*.{test,spec}.{js,ts}'],
          exclude: ['src/**/*.svelte.{test,spec}.{js,ts}'],
        },
      },
    ],
  },
});
