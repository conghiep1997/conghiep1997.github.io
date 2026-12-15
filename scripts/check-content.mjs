import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const readJson = async (relativePath) => JSON.parse(await readFile(path.join(root, relativePath), 'utf8'));

const [profile, resumes] = await Promise.all([
  readJson('src/data/profile.json'),
  readJson('src/data/resumes.json'),
]);

assert.equal(profile.name, resumes.common.name, 'Profile and resume names must match.');
assert.equal(profile.cvAsOf, '2021-01-30', 'The source CV date must remain explicit.');
assert.equal(profile.experience.startDate, '2019-04', 'Employment start date must match the source CV.');
assert.equal(profile.experience.endDate, null, 'Do not infer a current employment end date.');
assert.equal(profile.experience.currentInSource, true, 'Preserve that “Present” is only the source CV wording.');
assert.equal(profile.education.completionConfirmed, false, 'Do not imply a degree was completed without confirmation.');
assert.equal(profile.language.currentLevelConfirmed, false, 'Do not imply a current English level without confirmation.');
assert.equal(profile.publicEmail, null, 'Do not add an unapproved public email.');
assert.equal(profile.social.github, 'https://github.com/conghiep1997', 'Use the connected public GitHub profile.');
assert.equal(profile.social.linkedin, null, 'Do not add an unverified LinkedIn profile.');
assert.equal('customer' in profile.experience.project, false, 'Do not retain unapproved client data in portfolio content.');
assert.equal('sourceNames' in profile.experience.project, false, 'Keep confidential product names out of portfolio data.');

for (const [key, resume] of Object.entries(resumes.variants)) {
  assert.ok(resume.title && resume.summary, `${key} resume needs a title and summary.`);
  assert.ok(Array.isArray(resume.skills) && resume.skills.length > 0, `${key} resume needs skill evidence.`);
}
assert.ok(resumes.variants.backend.summary.includes('post-2021 experience need confirmation'));
assert.ok(resumes.variants.aiReady.summary.includes('not documented in the supplied CV'));

console.log('Profile and resume source checks passed.');
