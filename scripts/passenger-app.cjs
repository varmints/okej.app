// Entry point of the small.pl Node.js site; scripts/deploy.ps1 uploads it as app.js.
// Each release has a folder of its own, releases/<name>, and current-release names the one to
// start. A process reads that name once and serves its own folder for as long as it runs: a new
// name changes nothing under it, and only the restart moves the site to the new release.
// Passenger loads app.js with require(), and the SvelteKit server is an ES module with top-level
// await, so this file stays CommonJS and imports the server dynamically.
'use strict';

const { readFileSync } = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const release = readFileSync(path.join(__dirname, 'current-release'), 'utf8').trim();
if (!/^\d{8}-\d{6}-[\da-f]{8}$/.test(release)) {
  throw new Error(`current-release does not name a release: "${release}"`);
}

// adapter-node builds absolute URLs from ORIGIN; behind Passenger it would otherwise guess them.
process.env.ORIGIN ??= 'https://okej.app';

const server = path.join(__dirname, 'releases', release, 'build', 'index.js');
import(pathToFileURL(server).href).catch(error => {
  console.error(error);
  process.exit(1);
});
