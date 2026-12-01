import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { JSDOM, ResourceLoader, VirtualConsole } from 'jsdom';
const root = fileURLToPath(new URL('../', import.meta.url));
const html = readFileSync(root + 'index.html', 'utf8');
test('web build loads from the repository subpath and requests no audio at startup', async t => {
  const requests = [], errors = [];
  class Loader extends ResourceLoader {
    fetch(url) {
      const path = new URL(url).pathname.replace(/^\/Italiano-Study\//, '');
      assert.ok(path.startsWith('assets/') && !path.includes('..'));
      assert.ok(existsSync(root + path), path);
      requests.push(path);
      return Promise.resolve(readFileSync(root + path));
    }
  }
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errors.push(e));
  const dom = new JSDOM(html, {
    url: 'https://example.test/Italiano-Study/', runScripts: 'dangerously', pretendToBeVisual: true,
    resources: new Loader(), virtualConsole: vc,
    beforeParse(w) { w.HTMLElement.prototype.scrollIntoView=()=>{}; w.HTMLMediaElement.prototype.pause=()=>{}; },
  });
  t.after(()=>dom.window.close());
  await new Promise(resolve=>dom.window.addEventListener('load',resolve,{once:true}));
  assert.equal(errors.length,0,errors.map(e=>e.stack).join('\n'));
  assert.match(dom.window.document.querySelector('main').textContent,/今日60分钟计划/);
  assert.ok(Buffer.byteLength(html)<30000);
  assert.ok(requests.some(path=>path.endsWith('.js')));
  assert.equal(requests.filter(path=>path.endsWith('.mp3')).length,0);
  dom.window.eval('location.hash="#learn/u1l1";render()');
  const audio=dom.window.document.querySelector('audio');
  assert.match(audio.src,/https:\/\/example.test\/Italiano-Study\/assets\/audio\/.+\.mp3$/);
  assert.equal(audio.preload,'none');
  assert.match(dom.window.eval('audioSource(a2OfflineAudio["identity-listen"])'),/^assets\/audio\//);
});
