import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const basePath = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
const errors = [];

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await walk(fullPath));
    else found.push(fullPath);
  }
  return found;
}

function decodeAttribute(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>');
}

function localFileForUrl(url, sourceFile) {
  let pathname = decodeURIComponent(url.pathname);
  if (basePath && basePath !== '/') {
    if (pathname === basePath) pathname = '/';
    else if (pathname.startsWith(`${basePath}/`)) pathname = pathname.slice(basePath.length);
    else return { error: `path does not use configured base ${basePath}` };
  }

  let candidate = pathname.startsWith('/')
    ? path.resolve(dist, `.${pathname}`)
    : path.resolve(path.dirname(sourceFile), pathname);
  if (!candidate.startsWith(`${dist}${path.sep}`) && candidate !== dist) return { error: 'path escapes dist' };

  if (pathname.endsWith('/')) candidate = path.join(candidate, 'index.html');
  return { candidate };
}

try {
  const allFiles = await walk(dist);
  const htmlFiles = allFiles.filter((file) => file.endsWith('.html'));
  if (htmlFiles.length === 0) throw new Error('dist contains no HTML files. Run npm run build first.');
  const contentByFile = new Map(await Promise.all(htmlFiles.map(async (file) => [file, await readFile(file, 'utf8')])));
  const idsByFile = new Map();
  const idPattern = /\bid=["']([^"']+)["']/g;
  for (const [file, content] of contentByFile) {
    idsByFile.set(file, new Set([...content.matchAll(idPattern)].map((match) => decodeAttribute(match[1]))));
  }

  const attributePattern = /\b(href|src)=(["'])(.*?)\2/gis;
  for (const [sourceFile, content] of contentByFile) {
    const relativeSource = path.relative(dist, sourceFile).replaceAll(path.sep, '/');
    for (const match of content.matchAll(attributePattern)) {
      const value = decodeAttribute(match[3].trim());
      if (!value || value.startsWith('mailto:') || value.startsWith('tel:') || value.startsWith('data:') || value.startsWith('javascript:')) continue;
      let url;
      try {
        url = new URL(value, `https://portfolio.invalid/${relativeSource}`);
      } catch {
        errors.push(`${relativeSource}: invalid ${match[1]} value: ${value}`);
        continue;
      }
      if (url.origin !== 'https://portfolio.invalid') continue;

      const resolved = value.startsWith('#') ? { candidate: sourceFile } : localFileForUrl(url, sourceFile);
      if (resolved.error) {
        errors.push(`${relativeSource}: ${resolved.error}: ${value}`);
        continue;
      }

      let targetFile = resolved.candidate;
      try {
        const targetStat = await stat(targetFile);
        if (targetStat.isDirectory()) targetFile = path.join(targetFile, 'index.html');
      } catch {
        const directoryIndex = path.join(targetFile, 'index.html');
        try {
          await stat(directoryIndex);
          targetFile = directoryIndex;
        } catch {
          errors.push(`${relativeSource}: missing local target: ${value}`);
          continue;
        }
      }

      if (url.hash && targetFile.endsWith('.html')) {
        const anchor = decodeURIComponent(url.hash.slice(1));
        if (anchor && !idsByFile.get(targetFile)?.has(anchor)) {
          errors.push(`${relativeSource}: missing anchor #${anchor} in ${path.relative(dist, targetFile).replaceAll(path.sep, '/')}`);
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Found ${errors.length} broken internal link(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exitCode = 1;
  } else {
    console.log(`Checked ${htmlFiles.length} HTML pages; all local href/src targets resolve.`);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
