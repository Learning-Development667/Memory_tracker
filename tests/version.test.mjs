// The version must match in the app, the website's version file and the offline copy's name,
// or phones will not know an update is ready.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APP_VERSION } from '../js/version.js';

test('the version is the same everywhere', () => {
  const file = JSON.parse(readFileSync(new URL('../version.json', import.meta.url), 'utf8')).version;
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8').match(/const CACHE = 'round-tuit-([^']+)'/)[1];
  assert.equal(file, APP_VERSION, 'version.json');
  assert.equal(sw, APP_VERSION, 'sw.js CACHE');
});
