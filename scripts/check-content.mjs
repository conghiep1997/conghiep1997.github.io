import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const profile = JSON.parse(await readFile(new URL('../src/data/profile.json', import.meta.url), 'utf8'));
const resumes = JSON.parse(await readFile(new URL('../src/data/resumes.json', import.meta.url), 'utf8'));

assert.equal(profile.experience.startDate, '2019-04');
assert.equal(profile.experience.endDate, '2021-04');
assert.equal(profile.splus.startDate, '2021-04');
assert.equal(profile.splus.endDate, '2026-12');
assert.equal(profile.splus.endDateExpected, true);
assert.equal(resumes.common.experience.period, 'April 2019 – April 2021');
assert.equal(resumes.common.splus.period, 'April 2021 – December 2026 (expected)');

assert.equal(profile.education.institution, 'University of Science - HCMUS');
assert.equal(profile.education.program, 'Software Engineering');
assert.equal(profile.education.dates, '2015–2019');
assert.equal(profile.education.completionConfirmed, true);
assert.equal(profile.education.credential.en, 'College Diploma');
assert.equal(profile.education.credential.vi, 'Bằng cao đẳng');
assert.equal(resumes.common.education, 'University of Science (HCMUS) | College Diploma, Software Engineering | 2015–2019');

for (const field of ['name', 'kind', 'source', 'site']) {
  assert.equal(profile.personalProject[field], resumes.common.personalProject[field]);
}
assert.equal(profile.personalProject.summary.en, resumes.common.personalProject.summary);
assert.equal(resumes.common.personalProject.kind, 'AI-assisted personal project');
assert.equal(resumes.common.email, profile.publicEmail);
assert.equal(resumes.common.languages.en, profile.language.description.en);
assert.equal(resumes.common.languages.vi, profile.language.description.vi);
assert.equal(resumes.common.links.find(link => link.label === 'GitHub').url, profile.social.github);
assert.deepEqual(resumes.common.selectedProjects.map(project => project.name), ['B2R', 'Hipe Studio']);
assert.equal(resumes.variants.aiReady.title, 'Backend & AI-Assisted Automation Engineer');
assert.equal(Object.hasOwn(resumes.common, 'sourceNote'), false);

for (const filename of ['backend-software-engineer.pdf', 'ai-ready-software-engineer.pdf']) {
  await access(new URL(`../public/resume/${filename}`, import.meta.url));
}
const currentBackendPdf = await readFile(new URL('../public/resume/backend-software-engineer.pdf', import.meta.url));
const legacyPdf = await readFile(new URL('../public/resume/Nguyen_Cong_Hiep_CV_Black.pdf', import.meta.url));
assert.deepEqual(legacyPdf, currentBackendPdf, 'Legacy inbound PDF URL must serve the current backend CV.');
assert.doesNotMatch(resumes.common.experience.project, /PROCES\.S[56]/i);
for (const relativePath of ['src/components/SitePage.astro', 'src/components/ResumeDocument.astro', 'src/pages/index.astro', 'src/pages/vi/index.astro', 'src/pages/resume/[variant].astro', 'src/i18n/messages.ts']) {
  const text = await readFile(new URL(`../${relativePath}`, import.meta.url), 'utf8');
  assert.doesNotMatch(text, /2015[–-]2020|degree completion is not confirmed|chưa xác nhận tình trạng tốt nghiệp|Nguyen_Cong_Hiep_CV_Black\.pdf|PROCES\.S[56]/i);
}
console.log('CV employment and education dates, project data, and current PDF targets checked.');
