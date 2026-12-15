import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const profile = JSON.parse(await readFile(new URL('../src/data/profile.json', import.meta.url), 'utf8'));
assert.equal(profile.experience.endDate, '2021-04');
assert.equal(profile.splus.startDate, '2021-04');
assert.equal(profile.splus.endDate, '2026-12');
assert.equal(profile.splus.endDateExpected, true);
console.log('CV employment dates checked.');
