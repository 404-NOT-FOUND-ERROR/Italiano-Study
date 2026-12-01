import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';
const html = readFileSync(new URL('../.tmp/Italiano-Study.html', import.meta.url), 'utf8');
function app(t, saved = null, setup = () => {}) {
  const errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', error => errors.push(error));
  const dom = new JSDOM(html, {
    url: 'https://example.test/Italiano-Study/', pretendToBeVisual: true, runScripts: 'dangerously', virtualConsole: vc,
    beforeParse(window) {
      let now = Date.parse('2026-12-01T10:00:00+08:00');
      const NativeDate = window.Date;
      window.Date = class extends NativeDate { constructor(...args) { super(...(args.length ? args : [now])); } static now() { return now; } };
      window.advanceDays = n => { now += n * 86400000; };
      window.HTMLElement.prototype.scrollIntoView = () => {};
      window.HTMLMediaElement.prototype.pause = () => {};
      window.HTMLMediaElement.prototype.play = () => Promise.resolve();
      window.speechSynthesis = { cancel() {}, getVoices: () => [{lang:'it-IT',name:'Italiano',voiceURI:'it-IT'}], addEventListener() {} };
      window.confirm = () => true;
      if (saved) window.localStorage.setItem('piano-piano-a2-v1', JSON.stringify(saved));
      setup(window);
    },
  });
  t.after(() => dom.window.close());
  assert.equal(errors.length, 0, errors.map(e => e.stack).join('\n'));
  const w = dom.window;
  return { w, errors, run: code => w.eval(code), page: path => { w.location.hash = '#' + path; w.eval('render()'); return w.document.getElementById('main'); } };
}
const plain = object => JSON.parse(JSON.stringify(object));
test('saving errors stay visible and retry preserves draft input', t => {
  const a = app(t, null, w => {
    const original = w.Storage.prototype.setItem;
    w.allowStorage = () => { w.Storage.prototype.setItem = original; };
    w.Storage.prototype.setItem = () => { throw new w.DOMException('full', 'QuotaExceededError'); };
  });
  assert.equal(a.w.document.getElementById('saveWarning').hidden, false);
  assert.equal(a.w.document.getElementById('saveIndicator').dataset.status, 'error');
  const field = a.page('production').querySelector('[data-learning-draft]');
  field.value = 'Ciao mi chiamo Elena'; field.dispatchEvent(new a.w.Event('input', { bubbles: true }));
  assert.equal(a.run('learningDay().production.text'), 'Ciao mi chiamo Elena');
  a.w.allowStorage();
  a.run('mobileHandleAction({dataset:{action:"progress-retry"}})');
  assert.equal(a.w.document.getElementById('saveWarning').hidden, true);
  const stored = JSON.parse(a.w.localStorage.getItem('piano-piano-a2-v1'));
  assert.equal(Object.values(stored.learning.days)[0].production.text, 'Ciao mi chiamo Elena');
});
test('corrupt primary recovers a valid snapshot without silently overwriting the original', t => {
  const initial = app(t), saved = plain(initial.run('state'));
  saved.notes = 'saved snapshot';
  const a = app(t, null, w => {
    w.localStorage.setItem('piano-piano-a2-v1', '{broken');
    w.localStorage.setItem('piano-piano-a2-v1:checkpoint', JSON.stringify(saved));
  });
  assert.equal(a.run('state.notes'), 'saved snapshot');
  assert.equal(a.w.localStorage.getItem('piano-piano-a2-v1'), '{broken');
  assert.match(a.w.document.getElementById('saveWarning').textContent, /快照恢复/);
  a.run('mobileHandleAction({dataset:{action:"progress-accept-recovery"}})');
  assert.equal(JSON.parse(a.w.localStorage.getItem('piano-piano-a2-v1')).notes, 'saved snapshot');
  assert.equal(a.w.localStorage.getItem('piano-piano-a2-v1:unreadable'), '{broken');
});
test('unreadable state is protected from startup and background writes', t => {
  const a = app(t, null, w => w.localStorage.setItem('piano-piano-a2-v1', '{broken'));
  assert.equal(a.run('progressStorage.blocked'), 'unreadable');
  a.run('state.notes="new data";save()');
  a.w.dispatchEvent(new a.w.Event('pagehide'));
  assert.equal(a.w.localStorage.getItem('piano-piano-a2-v1'), '{broken');
  assert.equal(a.w.document.getElementById('saveWarning').hidden, false);
});
test('a stale tab never overwrites another tab and offers explicit recovery', t => {
  const a = app(t), other = plain(a.run('state'));
  other.notes = 'changed in other tab';
  const raw = JSON.stringify(other);
  a.w.localStorage.setItem('piano-piano-a2-v1', raw);
  a.w.dispatchEvent(new a.w.StorageEvent('storage', { key: 'piano-piano-a2-v1', newValue: raw }));
  a.run('state.notes="local unsaved input";save()');
  assert.equal(a.w.localStorage.getItem('piano-piano-a2-v1'), raw);
  assert.equal(a.run('state.notes'), 'local unsaved input');
  assert.equal(a.w.document.getElementById('saveIndicator').dataset.status, 'conflict');
  a.run('mobileHandleAction({dataset:{action:"progress-reload"}})');
  assert.equal(a.run('state.notes'), 'changed in other tab');
});
test('resume stores route and position and appears on home after reopening', t => {
  const a = app(t);
  a.page('intensive');
  a.run('progressStorage.route="intensive"');
  Object.defineProperty(a.w, 'scrollY', { configurable: true, value: 1250 });
  a.run('mobileRememberPosition()');
  const session = a.w.localStorage.getItem('piano-piano-a2-v1:session');
  assert.equal(JSON.parse(session).y, 1250);
  const b = app(t, plain(a.run('state')), w => w.localStorage.setItem('piano-piano-a2-v1:session', session));
  assert.match(b.w.document.getElementById('main').textContent, /继续上次学习/);
  assert.match(b.w.document.getElementById('main').textContent, /每日强化/);
  for (const route of ['home', 'records', 'route', 'practice', 'exam', 'grammar', 'output']) {
    b.run(`progressStorage.route=${JSON.stringify(route)};mobileRememberPosition()`);
    assert.equal(JSON.parse(b.w.localStorage.getItem('piano-piano-a2-v1:session')).path, 'intensive', route);
  }
});
test('download keeps the blob URL alive for mobile Safari and imported JSON survives a fresh session', async t => {
  const a = app(t);
  let clicks = 0, revoked = false;
  a.w.URL.createObjectURL = () => 'blob:backup';
  a.w.URL.revokeObjectURL = () => { revoked = true; };
  a.w.HTMLAnchorElement.prototype.click = () => { clicks++; };
  a.run('exportData()');
  assert.equal(clicks,1);
  assert.equal(revoked,false, 'Object URL remains valid while Safari starts the download.');
  const saved=plain(a.run('state'));
  saved.notes='JSON imported on phone';
  const file = new a.w.File([JSON.stringify(saved)],'learning.json',{type:'application/json'});
  a.w.testBackupFile=file;
  a.run('importData(window.testBackupFile)');
  await new Promise(resolve=>a.w.setTimeout(resolve,40));
  assert.equal(a.run('state.notes'),'JSON imported on phone');
  const b=app(t, JSON.parse(a.w.localStorage.getItem('piano-piano-a2-v1')));
  assert.equal(b.run('state.notes'),'JSON imported on phone');
});
test('pagehide flushes current progress and stops detached audio', t => {
  const a = app(t);
  a.run('state.notes="flushed on background"');
  a.w.dispatchEvent(new a.w.Event('pagehide'));
  assert.equal(JSON.parse(a.w.localStorage.getItem('piano-piano-a2-v1')).notes, 'flushed on background');
  const raw = a.w.localStorage.getItem('piano-piano-a2-v1');
  a.w.advanceDays(1);
  a.w.dispatchEvent(new a.w.Event('pagehide'));
  assert.equal(a.w.localStorage.getItem('piano-piano-a2-v1'), raw, 'An unchanged background tab does not write another revision.');
});
test('keyboard visibility responds to a reduced visual viewport without hiding navigation on ordinary focus', t => {
  const a = app(t);
  let height = 844;
  Object.defineProperty(a.w, 'visualViewport', { configurable: true, value: { get height() { return height; } } });
  a.w.matchMedia = () => ({ matches: true });
  const field = a.page('production').querySelector('textarea');
  field.focus(); a.run('progressStorage.viewportHeight=844;mobileViewportUpdate()');
  assert.equal(a.w.document.body.classList.contains('keyboard-open'), false);
  height = 440; a.run('mobileViewportUpdate()');
  assert.equal(a.w.document.body.classList.contains('keyboard-open'), true);
  field.blur(); a.run('mobileViewportUpdate()');
  assert.equal(a.w.document.body.classList.contains('keyboard-open'), false);
});
test('study, review, output and mastery pages highlight the correct bottom navigation', t => {
  const a = app(t);
  for (const page of ['intensive','production','mixedreview','learningclose']) {
    a.page(page);
    assert.equal(a.w.document.querySelector('#topNav [aria-current="page"]').dataset.nav, 'home');
  }
  a.page('mastery');
  assert.equal(a.w.document.querySelector('#topNav [aria-current="page"]').dataset.nav, 'skills');
});
test('standalone page boots with a six-block 60 minute plan and no external scripts', t => {
  const a = app(t);
  assert.match(a.w.document.getElementById('main').textContent, /今日60分钟计划/);
  assert.equal(a.run('learningMinutes.reduce((a,b)=>a+b,0)'), 60);
  assert.equal(a.run('learningBlocks().length'), 6);
  assert.equal(a.w.document.getElementById('timerValue').textContent, '60:00');
  assert.equal(a.w.document.querySelectorAll('script[src]').length, 0);
});
test('40 packs supply 480 unique, gradable questions, readings, audio and course vocabulary', t => {
  const a = app(t);
  assert.equal(a.run('intensiveCourse.length'), 40);
  assert.equal(a.run('intensiveCourse.reduce((n,p)=>n+p.questions.length,0)'), 480);
  assert.equal(a.run('grammarLab.length'), 24);
  assert.ok(a.run('vocabulary.length') > 350);
  const checks = a.run(`intensiveCourse.flatMap(p => [
    p.questions.length === 12, !!p.reading, !!studyAudio[p.id].listen,
    p.vocabulary.length === 8,
    ...p.questions.map(q=>q.type === "choice" ? new Set(q.choices).size===q.choices.length && q.key>=0 && q.key<q.choices.length && studyCorrect(q,String(q.key)) : q.answers.every(x=>x.trim() && studyCorrect(q,x)))
  ])`);
  assert.ok(checks.every(Boolean));
  assert.equal(a.run('a2Content.tasks.filter(t=>t.skill==="listening").every(t=>typeof a2OfflineAudio[t.id]==="string" && a2OfflineAudio[t.id].length>1000)'), true);
  assert.equal(a.run('Object.keys(a2OfflineAudio).length'), 19);
});
test('A2 listening works without installed voices and records only completed plays', async t => {
  const a = app(t);
  a.run('window.speechSynthesis.getVoices=()=>[]');
  a.w.Audio = class {
    constructor(src) { this.src=src; a.w.testAudio=this; }
    play() { return Promise.resolve(); }
    pause() { this.paused=true; }
  };
  a.page('training/identity-listen');
  assert.doesNotMatch(a.w.document.getElementById('main').textContent,/当前设备没有可用意大利语音色/);
  const pending=a.run('a2PlayAudio(a2TaskMap.get("identity-listen"),null)');
  assert.match(a.w.testAudio.src,/^data:audio\/mpeg;base64,/);
  assert.equal(a.run('a2Response(a2TaskMap.get("identity-listen")).plays'),0);
  a.w.testAudio.onended(); await pending;
  assert.equal(a.run('a2Response(a2TaskMap.get("identity-listen")).plays'),1);
  const interrupted=a.run('a2PlayAudio(a2TaskMap.get("identity-listen"),null)');
  a.run('a2StopOffline()'); await interrupted;
  assert.equal(a.run('a2Response(a2TaskMap.get("identity-listen")).plays'),1);
  a.run('a2StartSession("timed")');
  assert.equal(a.run('a2ActiveSession().taskIds.filter(id=>a2TaskMap.get(id).skill==="listening").some(id=>a2ActiveSession().answers[id].audioUnavailable)'),false);
});
test('repetition advances at 1,3,7,14,30,60 days and a failure resets to tomorrow', t => {
  const a = app(t);
  for (const days of [1,3,7,14,30,60]) {
    a.run('learningRecordResult("extra:u2l1:0",true)');
    assert.equal(a.run('(state.learning.reviews["extra:u2l1:0"].due-Date.now())/DAY'), days);
    a.w.advanceDays(days);
  }
  a.run('learningRecordResult("extra:u2l1:0",false)');
  assert.equal(a.run('state.learning.reviews["extra:u2l1:0"].streak'), 0);
  assert.equal(a.run('(state.learning.reviews["extra:u2l1:0"].due-Date.now())/DAY'), 1);
});
test('same-day corrections cannot promote a failed answer or move its due date', t => {
  const a = app(t);
  a.run('learningRecordResult("extra:u2l1:0",false)');
  const before = a.run('JSON.stringify(state.learning.reviews["extra:u2l1:0"])');
  a.run('learningRecordResult("extra:u2l1:0",true)');
  assert.equal(a.run('JSON.stringify(state.learning.reviews["extra:u2l1:0"])'), before);
});
test('due review is bounded, stable, excludes upcoming questions and keeps source for reading', t => {
  const a = app(t);
  a.run(`state.learning.days={};
    [...learningQuestions.values()].filter(q=>q.skill!=="listening").slice(0,20).forEach(q=>learningRecordResult(q.id,false));
    learningRecordResult("extra:u10l4:0",true);`);
  a.w.advanceDays(1);
  const ids = a.run('learningDay().review.ids.join("|")');
  assert.equal(a.run('learningDay().review.ids.length'), 12);
  assert.equal(a.run('learningDay().review.ids.join("|")'), ids);
  assert.ok(a.run('learningDue().length') > 12);
  const page = a.page('mixedreview');
  assert.ok(page.querySelector('blockquote'), 'Reading review includes its original passage.');
  assert.equal(a.run('learningDay().review.ids.some(id=>learningQuestions.get(id).skill==="listening")'), false);
});
test('a submitted practice keeps wrong first results through correction and a fresh reload', t => {
  const a = app(t);
  a.run(`{const p=learningDay().practice; p.transcript=true; p.values=p.ids.map(id=>{const q=learningQuestions.get(id);return q.type==="choice"?String(q.key):q.answers[0]});p.values[0]="wrong";learningSubmit("practice");}`);
  assert.equal(a.run('learningDay().practice.first[0]'), false);
  assert.equal(a.run('learningDay().practice.corrected'), false);
  a.run(`{const p=learningDay().practice;p.values[0]=learningQuestions.get(p.ids[0]).answers[0];learningSubmit("practice");}`);
  assert.equal(a.run('learningDay().practice.corrected'), true);
  assert.equal(a.run('learningDay().practice.first[0]'), false);
  const saved = plain(a.run('state'));
  const b = app(t, saved);
  assert.equal(b.run('learningDay().practice.first[0]'), false);
  assert.equal(b.run('learningDay().practice.corrected'), true);
  assert.equal(b.run('state.learning.reviews["extra:u1l1:0"].streak'), 0);
});
test('listening requires completed playback or transcript; text-assisted answers never become listening evidence', t => {
  const a = app(t);
  a.page('intensive');
  a.run(`{const p=learningDay().practice;p.values=p.ids.map(id=>{const q=learningQuestions.get(id);return q.type==="choice"?String(q.key):q.answers[0]});learningSubmit("practice");}`);
  assert.equal(a.run('learningDay().practice.first'), null);
  a.run('learningDay().practice.transcript=true;learningSubmit("practice")');
  assert.equal(a.run('learningSkillEvidence("listening").total'), 0);
  assert.equal(a.run('state.learning.reviews["extra:u1l1:11"]'), undefined);
});
test('actual playback completion unlocks listening submission', t => {
  const a = app(t);
  const page = a.page('intensive');
  page.querySelector('[data-learning-listen]').dispatchEvent(new a.w.Event('ended',{bubbles:true}));
  assert.equal(a.run('learningDay().practice.played'), true);
  a.run(`{const p=learningDay().practice;p.values=p.ids.map(id=>{const q=learningQuestions.get(id);return q.type==="choice"?String(q.key):q.answers[0]});learningSubmit("practice");}`);
  assert.equal(a.run('learningSkillEvidence("listening").total'), 1);
});
test('writing edits clear old self-checks and completion; spoken notes must accompany all turns', t => {
  const a = app(t);
  a.run(`{const d=learningDay();d.production={text:"Ciao mi chiamo Elena e sono studentessa",notes:["ciao","Elena","piacere"],spoken:[true,true,true],checks:[true,true,true,true],saved:Date.now()};d.closed=Date.now();}`);
  assert.equal(a.run('learningProductionReady(learningDay())'), true);
  const page = a.page('production'), draft = page.querySelector('[data-learning-draft]');
  draft.value += ' a Roma'; draft.dispatchEvent(new a.w.Event('input',{bubbles:true}));
  assert.equal(a.run('learningDay().production.saved'), 0);
  assert.equal(a.run('learningDay().production.checks.some(Boolean)'), false);
  assert.equal(a.run('learningDay().closed'), 0);
  assert.equal(page.querySelectorAll('[data-learning-check]:checked').length, 0);
});
test('a lesson completion alone cannot close a day', t => {
  const a = app(t);
  a.run('studyRecord(learningDay().lessonId).completed=Date.now()');
  a.run('learningHandleAction({dataset:{action:"learning-close"}})');
  assert.equal(a.run('learningDay().closed'), 0);
  assert.equal(a.run('studyRecommendation().id'), 'u1l1', 'Unfinished intensive work remains the next recommended lesson.');
});
test('unfinished intensive answers and writing carry across midnight', t => {
  const a = app(t);
  a.run('learningDay().practice.values[0]="ciao";learningDay().production.text="Ciao mi chiamo Elena"');
  a.w.advanceDays(1);
  assert.equal(a.run('learningDay().practice.values[0]'), 'ciao');
  assert.equal(a.run('learningDay().production.text'), 'Ciao mi chiamo Elena');
});
test('unit first result stays fixed while corrections unlock progression', t => {
  const a = app(t);
  a.run(`{const e=studyUnitRecord(0);e.answers=studyChecks[0].items.map((q,i)=>({...studyEmptyAnswer(),value:i<6?(q.type==="choice"?String(q.key):q.answers[0]):"wrong",checked:true,first:i<6}));e.submitted=true;e.history=[{at:Date.now(),score:6}];}`);
  assert.equal(a.run('studyUnitScore(0)'), 6);
  assert.equal(a.run('studyUnitDone(0)'), false);
  a.run(`{const e=studyUnitRecord(0);e.answers.forEach((answer,i)=>{const q=studyChecks[0].items[i];answer.value=q.type==="choice"?String(q.key):q.answers[0];answer.checked=true});}`);
  assert.equal(a.run('studyUnitScore(0)'), 6);
  assert.equal(a.run('studyUnitDone(0)'), true);
  assert.equal(a.run('studyUnitRecord(0).answers[7].first'), false);
});
test('a full valid daily record closes and is restored from the same storage key', t => {
  const a = app(t);
  a.run(`{const d=learningDay(),i=studyMap.get(d.lessonId),e=studyRecord(d.lessonId);
    e.read=e.example=e.spoke=true; e.completed=Date.now();
    e.guided=i.guided.map(q=>({...studyEmptyAnswer(),value:q.type==="choice"?String(q.key):q.answers[0],checked:true,first:true}));
    e.solo=i.solo.map(q=>({...studyEmptyAnswer(),value:q.type==="choice"?String(q.key):q.answers[0],checked:true,first:true}));
    e.output="Ciao mi chiamo Elena";e.outputChecked=true;e.checks=[true,true];
    getDay().review=vocabulary.slice(0,8).map(w=>w.id);
    d.practice.values=d.practice.ids.map(id=>{const q=learningQuestions.get(id);return q.type==="choice"?String(q.key):q.answers[0]});
    d.practice.first=d.practice.ids.map(()=>true);d.practice.at=Date.now();d.practice.corrected=true;d.practice.played=true;
    d.production={text:"Ciao mi chiamo Elena e sono studentessa",notes:["ciao","Elena","piacere"],spoken:[true,true,true],checks:[true,true,true,true],saved:Date.now()};
    learningHandleAction({dataset:{action:"learning-close"}});}`);
  assert.ok(a.run('learningDay().closed') > 0);
  const b = app(t, plain(a.run('state')));
  assert.ok(b.run('learningDay().closed') > 0);
  assert.equal(b.run('learningBlocks().every(b=>b.done)'), true);
});
test('previews preserve daily assignment and next-day practice advances without overwriting drafts', t => {
  const a = app(t);
  const original = a.run('learningDay().lessonId');
  a.page('learn/u8l1');
  assert.equal(a.run('learningDay().lessonId'), original);
  a.run('learningDay().production.text="draft one";studyAssign("u2l1","lesson",1)');
  assert.equal(a.run('learningDay().lessonId'), 'u2l1');
  assert.equal(a.run('Object.values(state.learning.days).find(d=>d.lessonId==="u1l1").production.text'), 'draft one');
  a.w.advanceDays(1);
  assert.equal(a.run('Object.values(state.learning.days).find(d=>d.lessonId==="u1l1").production.text'), 'draft one');
});
test('legacy backup migrates without manufacturing course mastery or losing custom data', t => {
  const a = app(t);
  const saved = plain(a.run('state'));
  delete saved.learning;
  saved.completed.u1l1 = '2026-11-30';
  saved.lessonDrafts.u2l1 = 'Sono cinese.';
  saved.notes = 'My notes';
  saved.customWords = { 'custom-1': {id:'custom-1',it:'ciao mondo',zh:'你好世界',context:'Ciao mondo!',created:1} };
  const b = app(t, saved);
  assert.equal(b.run('state.notes'), 'My notes');
  assert.equal(b.run('state.lessonDrafts.u2l1'), 'Sono cinese.');
  assert.equal(b.run('studyCompleted("u1l1")'), false);
  assert.ok(b.run('plain(state.learning)'));
});
test('official acceptance requires every subscore, distinct papers and seven days between passes', t => {
  const a = app(t);
  a.run(`state.learning.official=[{profile:"plida",date:"2026-11-01",source:"paper A",scores:{listening:30,reading:30,writing:30,speaking:17}}]`);
  assert.equal(a.run('learningOfficialPassed(state.learning.official[0])'), false);
  a.run(`state.learning.official[0].scores.speaking=18;state.learning.official.push({...state.learning.official[0],date:"2026-11-08"})`);
  assert.equal(a.run('learningOfficialStable("plida")'), false);
  a.run('state.learning.official[1].source="paper B";state.learning.official[1].date="2026-11-07"');
  assert.equal(a.run('learningOfficialStable("plida")'), false);
  a.run('state.learning.official[1].date="2026-11-08"');
  assert.equal(a.run('learningOfficialStable("plida")'), true);
});
test('clean import bounds attempts, question IDs, reviews and official scores', t => {
  const a = app(t);
  const clean = plain(a.run(`cleanLearning({reviews:{unknown:{due:1},"extra:u1l1:0":{due:-1,last:1,streak:99,history:[{at:1,correct:true}]}},official:[{profile:"celi",date:"2026-11-01",source:"x",scores:{written:100,speaking:40}}]})`));
  assert.equal(clean.reviews.unknown, undefined);
  assert.equal(clean.reviews['extra:u1l1:0'].due, 0);
  assert.equal(clean.reviews['extra:u1l1:0'].streak, 6);
  assert.equal(clean.official.length, 0);
});
test('new pages and every intensive lesson render without runtime errors', t => {
  const a = app(t);
  for (const id of a.run('lessons.map(l=>l.id)')) {
    a.run(`studyAssign(${JSON.stringify(id)},"lesson",lessonMap.get(${JSON.stringify(id)}).ui)`);
    for (const page of ['intensive','production','learningclose']) assert.ok(a.page(page).textContent.length > 100);
  }
  for (const page of ['home','mastery','mixedreview','route','grammar','grammar/future','coverage','official','exam','a2writing','a2talk','assess']) assert.ok(a.page(page).textContent.length > 50);
  assert.equal(a.errors.length, 0);
});
