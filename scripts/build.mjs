import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const page = readFileSync(root + 'index.html', 'utf8');
const start = '// BEGIN SYSTEMATIC LEARNING';
const end = '// END SYSTEMATIC LEARNING';
const audio = existsSync(root + 'src/a2-audio.json') ? JSON.parse(readFileSync(root + 'src/a2-audio.json','utf8')) : {};
const source = `const a2OfflineAudio = ${JSON.stringify(audio)};\n` + ['src/intensive-course.js', 'src/grammar-extension.js', 'src/learning-engine.js'].map(path => readFileSync(root + path, 'utf8').trim()).join('\n\n');
const code = `${start}\n${source}\n${end}`;
if (!page.includes(start) || !page.includes(end)) throw new Error('Generated learning block is missing.');
const built = page.slice(0, page.indexOf(start)) + code + page.slice(page.indexOf(end) + end.length);
if (process.argv.includes('--check')) {
  if (page.replace(/\r\n/g, '\n') !== built.replace(/\r\n/g, '\n')) throw new Error('Run node scripts/build.mjs to update index.html.');
} else writeFileSync(root + 'index.html', built.replace(/\r\n/g, '\n'));
