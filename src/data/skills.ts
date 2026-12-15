export type SkillEvidence = 'professional experience' | 'practical experience' | 'familiar with';
export interface SkillGroup { key: string; title: { en: string; vi: string }; items: Array<{name: string; evidence: SkillEvidence; source?: string}> }
const group = (key: string, en: string, vi: string, names: string[], evidence: SkillEvidence = 'professional experience'): SkillGroup => ({key, title:{en,vi}, items:names.map(name => ({name,evidence,source:'CV'}))});
export const skillGroups: SkillGroup[] = [
 group('languages','Languages and frameworks','Ngôn ngữ và framework',['Python','PHP/Laravel','VB.NET','.NET']),
 group('databases','Databases','Cơ sở dữ liệu',['MySQL','PostgreSQL','SQL Server','Oracle']),
 group('engineering','Engineering','Kỹ thuật phần mềm',['REST APIs','OOP','SOLID','Unit testing','Code review','Production debugging']),
 group('cloud','Cloud and tools','Cloud và công cụ',['AWS','CI/CD','TFS','SVN','AI coding agents'],'familiar with'),
 group('frontend','Frontend exposure','Kinh nghiệm frontend',['React','AngularJS'],'familiar with'),
 group('erp','Enterprise application technologies','Công nghệ ứng dụng doanh nghiệp',['Windows Forms','Web Forms','ASP.NET MVC','Web services','ActiveReports']),
];
