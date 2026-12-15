export type SkillEvidence = 'professional experience' | 'practical experience' | 'familiar with';

export interface SkillGroup {
  key: string;
  title: { en: string; vi: string };
  items: Array<{
    name: string;
    evidence: SkillEvidence;
    source?: string;
  }>;
}

export const skillGroups: SkillGroup[] = [
  {
    key: 'languages',
    title: { en: 'Programming languages', vi: 'Ngôn ngữ lập trình' },
    items: [{ name: 'VB.NET', evidence: 'professional experience', source: '2021 CV' }],
  },
  {
    key: 'backend',
    title: { en: 'Backend development', vi: 'Phát triển backend' },
    items: [
      { name: 'ASP.NET MVC', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'WinForms', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
    ],
  },
  {
    key: 'frontend',
    title: { en: 'Frontend development', vi: 'Phát triển frontend' },
    items: [
      { name: 'AngularJS', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'WebForms', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
    ],
  },
  {
    key: 'api',
    title: { en: 'API development', vi: 'Phát triển API' },
    items: [
      { name: 'Web API', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'Web Services', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
    ],
  },
  {
    key: 'databases',
    title: { en: 'Databases and reporting', vi: 'Cơ sở dữ liệu và báo cáo' },
    items: [
      { name: 'Oracle', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'Microsoft SQL Server', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'ExcelCreator', evidence: 'familiar with', source: '2021 CV' },
    ],
  },
  {
    key: 'architecture',
    title: { en: 'Software design foundations', vi: 'Nền tảng thiết kế phần mềm' },
    items: [
      { name: 'Detail design', evidence: 'professional experience', source: '2021 CV' },
      { name: 'Analysis and design', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'Object-oriented programming', evidence: 'familiar with', source: '2021 CV' },
    ],
  },
  {
    key: 'quality',
    title: { en: 'Testing and quality assurance', vi: 'Kiểm thử và đảm bảo chất lượng' },
    items: [
      { name: 'Unit testing', evidence: 'professional experience', source: '2021 CV' },
      { name: 'Code review', evidence: 'professional experience', source: '2021 CV' },
      { name: 'Bug fixing', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
      { name: 'Self-review', evidence: 'professional experience', source: '2021 CV' },
    ],
  },
  {
    key: 'tools',
    title: { en: 'Engineering tools', vi: 'Công cụ kỹ thuật' },
    items: [
      { name: 'TFS', evidence: 'familiar with', source: '2021 CV' },
      { name: 'SVN', evidence: 'familiar with', source: '2021 CV' },
      { name: 'Active Reports', evidence: 'professional experience', source: 'ERP work listed in 2021 CV' },
    ],
  },
];

export const unverifiedCategories = [
  { title: { en: 'Cloud and infrastructure', vi: 'Cloud và hạ tầng' }, en: 'Not documented in the supplied CV.', vi: 'Không có trong CV đã cung cấp.' },
  { title: { en: 'DevOps and CI/CD', vi: 'DevOps và CI/CD' }, en: 'Not documented in the supplied CV.', vi: 'Không có trong CV đã cung cấp.' },
  { title: { en: 'Security', vi: 'Bảo mật' }, en: 'Not documented in the supplied CV.', vi: 'Không có trong CV đã cung cấp.' },
  { title: { en: 'AI integration and AI-assisted development', vi: 'Tích hợp AI và phát triển có AI hỗ trợ' }, en: 'No project evidence was documented in the supplied CV.', vi: 'CV đã cung cấp chưa ghi nhận minh chứng dự án.' },
  { title: { en: 'Additional languages and frameworks', vi: 'Ngôn ngữ và framework khác' }, en: 'Python, Node.js, PHP/Laravel, TypeScript, React, and Docker appear in the roadmap brief, not in the supplied CV.', vi: 'Python, Node.js, PHP/Laravel, TypeScript, React và Docker nằm trong đề bài lộ trình, chưa được xác nhận trong CV.' },
];
