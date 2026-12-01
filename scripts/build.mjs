import { readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const template = readFileSync(root + 'src/page.html', 'utf8').replace(/\r\n/g, '\n');
const hash = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 12);
const files = new Map();
const asset = (label, extension, bytes) => {
  const path = `assets/${label}.${hash(bytes)}.${extension}`;
  files.set(path, bytes);
  return path;
};
const audio = JSON.parse(readFileSync(root + 'src/a2-audio.json', 'utf8'));
const studyAudio = JSON.parse(readFileSync(root + 'src/study-audio.json', 'utf8'));
const webAudio = Object.fromEntries(Object.entries(audio).map(([id, encoded]) => [id, asset(`audio/${id}`, 'mp3', Buffer.from(encoded, 'base64'))]));
const webStudyAudio = Object.fromEntries(Object.entries(studyAudio).map(([id, clips]) => [id,
  Object.fromEntries(Object.entries(clips).map(([kind, encoded]) => [kind, asset(`audio/${id}-${kind}`, 'mp3', Buffer.from(encoded, 'base64'))]))]));
const sources = ['src/intensive-course.js', 'src/grammar-extension.js', 'src/learning-engine.js', 'src/mobile-runtime.js']
  .filter(path => existsSync(root + path)).map(path => readFileSync(root + path, 'utf8').replace(/\r\n/g, '\n').trim()).join('\n\n');
const cssExtra = existsSync(root + 'src/mobile.css') ? readFileSync(root + 'src/mobile.css', 'utf8').replace(/\r\n/g, '\n') : '';
function assemble(audioMap, studyMap) {
  let html = template.replace('__STUDY_AUDIO__', JSON.stringify(studyMap));
  const start = '// BEGIN SYSTEMATIC LEARNING', end = '// END SYSTEMATIC LEARNING';
  if (!html.includes(start) || !html.includes(end)) throw new Error('Generated learning block is missing.');
  const code = `${start}\nconst a2OfflineAudio = ${JSON.stringify(audioMap)};\n${sources}\n${end}`;
  html = html.slice(0, html.indexOf(start)) + code + html.slice(html.indexOf(end) + end.length);
  return html.replace('    </style>', cssExtra + '\n    </style>');
}
let offline = assemble(audio, studyAudio).replace(/assets\/fonts\/[\w-]+\.woff2/g, path => `data:font/woff2;base64,${readFileSync(root + path).toString('base64')}`);
mkdirSync(root + '.tmp', { recursive: true });
writeFileSync(root + '.tmp/Italiano-Study.html', offline);
let web = assemble(webAudio, webStudyAudio);
const style = web.match(/<style>([\s\S]*?)<\/style>/)[1];
const cssPath = asset('styles', 'css', Buffer.from(style.replace(/assets\/fonts\//g, 'fonts/').trimEnd()));
web = web.replace(/<style>[\s\S]*?<\/style>/, `<link rel="stylesheet" href="${cssPath}">`);
const scripts = [...web.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (scripts.length !== 1) throw new Error('Expected one application script.');
const scriptPath = asset('app', 'js', Buffer.from(scripts[0][1].trimEnd()));
web = web.replace(scripts[0][0], `<script defer src="${scriptPath}"></script>`);
files.set('index.html', Buffer.from(web));
const generatedPaths = [...files.keys()].filter(path => path.startsWith('assets/')).sort();
files.set('assets/build-manifest.json', Buffer.from(JSON.stringify({ generated: generatedPaths }, null, 2) + '\n'));
if (check) {
  for (const [path, content] of files) {
    if (!existsSync(root + path) || !readFileSync(root + path).equals(content)) throw new Error(`Rebuild required: ${path}`);
  }
} else {
  const previous = existsSync(root + 'assets/build-manifest.json') ? JSON.parse(readFileSync(root + 'assets/build-manifest.json', 'utf8')).generated || [] : [];
  for (const path of previous) {
    if (!files.has(path) && /^assets\/(?:audio\/)?[a-z\d-]+\.[a-f\d]{12}\.(?:mp3|js|css)$/.test(path) && existsSync(root + path)) unlinkSync(root + path);
  }
  for (const [path, content] of files) {
    mkdirSync(dirname(root + path), { recursive: true });
    writeFileSync(root + path, content);
  }
}
console.log(`Web HTML ${files.get('index.html').length} bytes; script ${files.get(scriptPath).length} bytes; ${generatedPaths.filter(p => p.endsWith('.mp3')).length} audio clips load on demand.`);
