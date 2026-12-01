let a2OfflinePlaying = null;
let a2OfflineFinish = null;
function a2StopOffline() {
  const finish = a2OfflineFinish;
  a2OfflinePlaying?.pause();
  finish?.(false);
}
function a2PlayOffline(task) {
  if (!a2OfflineAudio[task.id]) return speak(task.text);
  a2StopOffline();
  return new Promise(resolve => {
    const audio = new Audio(audioSource(a2OfflineAudio[task.id]));
    let settled = false;
    const finish = played => {
      if (settled) return;
      settled = true;
      audio.onended = audio.onerror = null;
      if (a2OfflinePlaying === audio) { a2OfflinePlaying = null; a2OfflineFinish = null; }
      resolve(played);
    };
    a2OfflinePlaying = audio; a2OfflineFinish = finish;
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    audio.play().catch(() => finish(false));
  });
}
const intensiveMap = new Map(intensiveCourse.map(pack => [pack.id, pack]));
const learningQuestions = new Map();
intensiveCourse.forEach((pack, pi) => {
  pack.questions.forEach((q, i) => {
    q.id = `extra:${pack.id}:${i}`;
    q.lessonId = pack.id;
    // Rotate answer positions as well as the rendered options.
    if (q.type === "choice") {
      const shift = (pi + i) % q.choices.length;
      q.choices = q.choices.slice(shift).concat(q.choices.slice(0, shift));
      q.key = (q.key - shift + q.choices.length) % q.choices.length;
    }
    learningQuestions.set(q.id, q);
  });
  const lesson = lessonMap.get(pack.id);
  pack.vocabulary = pack.vocabulary.map(([it, zh]) => [it.trim(), zh.trim()]);
  pack.vocabulary.forEach(([it, zh], i) => {
    const key = it.toLocaleLowerCase("it");
    if (wordLookup.has(key)) return;
    const word = { id: `extra-word-${pack.id}-${i}`, it, zh, lessonId: pack.id, ui: lesson.ui,
      context: pack.reading.split(/(?<=[.!?])\s+/).find(line => line.toLocaleLowerCase("it").includes(key)) || "" };
    vocabulary.push(word);
    wordLookup.set(key, word);
    wordMap.set(word.id, word);
    lesson.wordIds.push(word.id);
  });
});
studyMap.forEach((item, id) => item.solo.forEach((q, i) =>
  learningQuestions.set(`core:${id}:${i}`, { ...q, id: `core:${id}:${i}`, lessonId: id, skill: "language" })));

const learningSyllabus = [
  { title: "声音与交际起步", grammar: "五个元音、c/g 软硬音、双辅音、词重音、问候与礼貌", topics: ["identity"], target: "听清姓名和熟悉词，用短句问候、介绍自己。" },
  { title: "个人信息与名词结构", grammar: "essere/avere、六个人称、数字、定冠词与不定冠词、性数、来源与住处", topics: ["identity", "family"], target: "交换姓名、国籍、职业、年龄、联系方式，介绍他人。" },
  { title: "餐饮与交易", grammar: "礼貌请求、数量、部分冠词、单复数、否定、价格与付款介词", topics: ["food"], target: "读菜单、点餐、说明配料需求、核对金额并付款。" },
  { title: "作息、学习与工作", grammar: "三类规则动词、-isc-、高频不规则、自反、时刻、频率与否定", topics: ["routine", "study"], target: "说清日常安排，理解课程和工作时间，描述先后顺序。" },
  { title: "城市与出行", grammar: "c’è/ci sono、简单及复合介词、位置、qualche/nessuno、日期与时长", topics: ["transport", "travel"], target: "问路、购票、换乘、读车次和站台信息、安排旅行。" },
  { title: "购物与喜好", grammar: "形容词配合、指示词、比较级、直接宾语 lo/la/li/le、piacere 与间接宾语", topics: ["shopping", "leisure"], target: "比较和选购物品，谈喜好、尺寸、退换货与支付条件。" },
  { title: "住所、人际与计划", grammar: "物主词和亲属、情态动词、间接宾语、邀请、季节、将来时", topics: ["housing", "family", "invitation", "leisure"], target: "介绍家人和住所，分配家务，邀请与改约，说明计划和天气。" },
  { title: "经历与背景", grammar: "近过去时、助动词与分词配合、未完成过去时、già/ancora、ci/ne", topics: ["past", "travel"], target: "按顺序叙述经历，区分背景、已完成事项和后续安排。" },
  { title: "健康与公共服务", grammar: "身体部位配合、da 的持续时间、关系代词 che、tu/Lei 指令与澄清", topics: ["health", "services"], target: "描述症状、预约服务、读懂指令、请求重复并确认要求。" },
  { title: "综合理解与表达", grammar: "条件与例外、真实条件句、连接词、现在/过去/将来时间线", topics: ["services", "study", "past", "invitation"], target: "理解公告和留言，写完整消息，连续描述并回应变化。" },
];
const learningIntervals = [1, 3, 7, 14, 30, 60];
const learningMinutes = [8, 12, 10, 15, 12, 3];
const learningExamParts = {
  plida: [["listening", "听力", 30, 18], ["reading", "阅读", 30, 18], ["writing", "写作", 30, 18], ["speaking", "口语", 30, 18]],
  cils: [["listening", "听力", 12, 7], ["reading", "阅读", 12, 7], ["language", "交际结构", 12, 7], ["writing", "写作", 12, 7], ["speaking", "口语", 12, 7]],
  celi: [["written", "笔试（按官方表换算）", 90, 54], ["speaking", "口试", 40, 25]],
};
function learningEmptyAttempt(ids) {
  return { ids: [...ids], values: ids.map(() => ""), first: null, at: 0, corrected: false, played: false, transcript: false };
}
function learningGrade(attempt) {
  return attempt.ids.map((id, i) => {
    const q = learningQuestions.get(id);
    return !!q && studyCorrect(q, attempt.values[i]);
  });
}
function learningCleanAttempt(value, allowedIds) {
  const entry = learningEmptyAttempt(allowedIds);
  if (!plain(value)) return entry;
  entry.values = allowedIds.map((id, i) => {
    const q = learningQuestions.get(id), text = a2CleanText(value.values?.[i], 180);
    return q.type === "choice" ? (/^\d+$/.test(text) && Number(text) < q.choices.length ? text : "") : text;
  });
  entry.at = Number.isFinite(value.at) ? Math.max(0, value.at) : 0;
  if (entry.at && Array.isArray(value.first) && value.first.length === allowedIds.length && value.first.every(v => typeof v === "boolean"))
    entry.first = [...value.first];
  entry.corrected = !!entry.first && value.corrected === true && learningGrade(entry).every(Boolean);
  entry.played = value.played === true;
  entry.transcript = value.transcript === true;
  return entry;
}
function cleanLearning(value) {
  const clean = { version: 1, reviews: {}, days: {}, official: [] };
  if (!plain(value)) return clean;
  if (plain(value.reviews)) Object.entries(value.reviews).forEach(([id, source]) => {
    if (!learningQuestions.has(id) || !plain(source)) return;
    clean.reviews[id] = {
      due: Number.isFinite(source.due) ? Math.max(0, source.due) : 0,
      last: Number.isFinite(source.last) ? Math.max(0, source.last) : 0,
      streak: Math.max(0, Math.min(6, Math.trunc(Number(source.streak) || 0))),
      lapses: Math.max(0, Math.min(10000, Math.trunc(Number(source.lapses) || 0))),
      history: Array.isArray(source.history) ? source.history.filter(h => plain(h) && Number.isFinite(h.at) && typeof h.correct === "boolean").slice(-12).map(h => ({ at: h.at, correct: h.correct })) : [],
    };
  });
  if (plain(value.days)) Object.entries(value.days).filter(([key]) => /^\d{4}-\d{2}-\d{2}:u(?:10|[1-9])l[1-4]$/.test(key)).sort(([a], [b]) => a.localeCompare(b)).slice(-370).forEach(([key, day]) => {
    if (!plain(day) || !intensiveMap.has(day.lessonId) || key.slice(11) !== day.lessonId) return;
    const pack = intensiveMap.get(day.lessonId);
    const reviewIds = Array.isArray(day.review?.ids) ? [...new Set(day.review.ids.filter(id => learningQuestions.has(id) && learningQuestions.get(id).skill !== "listening"))].slice(0, 12) : [];
    const production = plain(day.production) ? day.production : {};
    clean.days[key] = {
      lessonId: day.lessonId,
      minimum: Math.max(learningOutputMinimum(day.lessonId), Math.min(120, Math.trunc(Number(day.minimum) || 0))),
      review: learningCleanAttempt(day.review, reviewIds),
      practice: learningCleanAttempt(day.practice, pack.questions.map(q => q.id)),
      tasks: Array.isArray(day.tasks) ? [...new Set(day.tasks.filter(id => a2TaskMap.has(id)))].slice(0, 2) : [],
      production: {
        text: a2CleanText(production.text, 3000),
        spoken: [0, 1, 2].map(i => production.spoken?.[i] === true),
        notes: [0, 1, 2].map(i => a2CleanText(production.notes?.[i], 1000)),
        checks: [0, 1, 2, 3].map(i => production.checks?.[i] === true),
        saved: Number.isFinite(production.saved) ? Math.max(0, production.saved) : 0,
      },
      closed: Number.isFinite(day.closed) ? Math.max(0, day.closed) : 0,
    };
  });
  if (Array.isArray(value.official)) clean.official = value.official.filter(e =>
    plain(e) && learningExamParts[e.profile] && /^\d{4}-\d{2}-\d{2}$/.test(e.date) &&
    typeof e.source === "string" && e.source.trim() &&
    learningExamParts[e.profile].every(([id, , max]) => Number.isFinite(e.scores?.[id]) && e.scores[id] >= 0 && e.scores[id] <= max)
  ).slice(-40).map(e => ({ profile: e.profile, date: e.date, source: e.source.slice(0, 160), reviewer: a2CleanText(e.reviewer, 80) || "自评", scores: Object.fromEntries(learningExamParts[e.profile].map(([id]) => [id, e.scores[id]])) }));
  return clean;
}
function learningRecordResult(id, correct, now = Date.now()) {
  if (!learningQuestions.has(id) || learningQuestions.get(id).skill === "listening") return;
  const previous = state.learning.reviews[id];
  // Corrections and repeated attempts on the same day never lengthen the interval.
  if (previous && dateKey(new Date(previous.last)) === dateKey(new Date(now))) return;
  const streak = correct ? Math.min(6, (previous?.streak || 0) + 1) : 0;
  state.learning.reviews[id] = {
    due: now + (correct ? learningIntervals[streak - 1] : 1) * DAY,
    last: now, streak, lapses: (previous?.lapses || 0) + Number(!correct),
    history: [...(previous?.history || []), { at: now, correct }].slice(-12),
  };
}
function learningSeedReviews() {
  Object.entries(state.study.lessons).forEach(([id, record]) => {
    record.solo.forEach((answer, i) => {
      const key = `core:${id}:${i}`;
      if (state.learning.reviews[key] || answer.first === null) return;
      const at = record.completed || Date.now();
      learningRecordResult(key, answer.first === true && !answer.assisted && !answer.hint, at);
    });
  });
}
function learningDue(now = Date.now()) {
  return Object.entries(state.learning.reviews).filter(([id, r]) => learningQuestions.get(id)?.skill !== "listening" && r.due <= now)
    .sort((a, b) => a[1].due - b[1].due || b[1].lapses - a[1].lapses || a[0].localeCompare(b[0]));
}
function learningTaskChoice(skill, lesson, key, exclude = []) {
  const topics = new Set(learningSyllabus.slice(0, lesson.ui + 1).flatMap(s => s.topics));
  const pool = a2Content.tasks.filter(t => t.skill === skill && topics.has(t.topic) && !exclude.includes(t.id));
  return pool.sort((a, b) => {
    const x = state.a2.responses[a.id], y = state.a2.responses[b.id];
    return Number(!!x?.first) - Number(!!y?.first) || (x?.updated || 0) - (y?.updated || 0) || a2Hash(`${key}:${a.id}`) - a2Hash(`${key}:${b.id}`);
  })[0]?.id;
}
function learningDay() {
  learningSeedReviews();
  const plan = studyDay(), key = `${dateKey()}:${plan.lessonId}`;
  if (!state.learning.days[key]) {
    const pack = intensiveMap.get(plan.lessonId), lesson = lessonMap.get(plan.lessonId);
    const reviewIds = learningDue().map(([id]) => id).filter(id => learningQuestions.get(id).skill !== "listening").slice(0, 12);
    const tasks = [];
    if (lesson.ui >= 2) {
      const skill = Math.floor(Date.parse(`${dateKey()}T00:00:00Z`) / DAY) % 2 ? "listening" : "reading";
      const id = learningTaskChoice(skill, lesson, key);
      if (id) tasks.push(id);
      if (studyRecommendation().kind === "finished") {
        const other = learningTaskChoice(skill === "listening" ? "reading" : "listening", lesson, key, tasks);
        if (other) tasks.push(other);
      }
    }
    const previous = Object.entries(state.learning.days).filter(([, day]) => day.lessonId === pack.id).sort(([a], [b]) => b.localeCompare(a))[0]?.[1];
    const carry = previous && (!previous.practice.corrected || !learningProductionReady(previous));
    state.learning.days[key] = {
      lessonId: pack.id, review: learningEmptyAttempt(reviewIds),
      minimum: studyRecommendation().kind === "finished" ? 70 : learningOutputMinimum(pack.id),
      practice: carry ? JSON.parse(JSON.stringify(previous.practice)) : learningEmptyAttempt(pack.questions.map(q => q.id)), tasks,
      production: carry ? JSON.parse(JSON.stringify(previous.production)) : { text: "", notes: ["", "", ""], spoken: [false, false, false], checks: [false, false, false, false], saved: 0 },
      closed: 0,
    };
    // Bound long-running stores without dropping today's additional lessons.
    const keys = Object.keys(state.learning.days).sort();
    keys.slice(0, Math.max(0, keys.length - 370)).forEach(old => delete state.learning.days[old]);
    save();
  }
  return state.learning.days[key];
}
function learningOutputMinimum(id) {
  return [6, 12, 25, 30, 35, 40, 45, 55, 60, 70][lessonMap.get(id).ui];
}
function learningProductionReady(day) {
  const p = day.production, minimum = day.minimum || learningOutputMinimum(day.lessonId);
  return !!p.saved && italianWordCount(p.text) >= minimum && p.spoken.every(Boolean) && p.checks.every(Boolean) && p.notes.every(n => italianWordCount(n) >= (lessonMap.get(day.lessonId).ui < 2 ? 1 : 3));
}
function learningBlocks(day = learningDay()) {
  const item = studyMap.get(day.lessonId), entry = studyRecord(day.lessonId), plan = studyDay();
  const tasksDone = day.tasks.every(id => { const t = a2TaskMap.get(id), e = state.a2.responses[id]; return e?.submitted && a2Grade(t, e.values).every(Boolean) && dateKey(new Date(e.updated)) === dateKey(); });
  const checkpoint = plan.kind === "unit";
  return [
    { title: day.review.ids.length ? "到期回忆" : "词句回想", description: day.review.ids.length ? `${day.review.ids.length}道到期题，先独立回想，再订正。` : "完成8张词卡：先回想，翻面核对，再评价记忆。", done: day.review.ids.length ? day.review.corrected : getDay().review.length >= 8, path: day.review.ids.length ? "mixedreview" : "review" },
    { title: checkpoint ? "单元检查" : "听懂信息与跟读", description: checkpoint ? "独立完成8题，核对本单元的关键结构。" : "完整听本课音频，查信息，分段跟读并换词复述。", done: checkpoint ? studyUnitDone(plan.unit) : studyStepDone(item, entry, 0) && studyStepDone(item, entry, 1), path: checkpoint ? `checkpoint/${plan.unit}` : `learn/${item.id}`, step: 0 },
    { title: "结构练习", description: "2道带练、3道独立题，按解释订正；把规则用到新句子。", done: studyStepDone(item, entry, 2) && studyStepDone(item, entry, 3), path: `learn/${item.id}`, step: 2 },
    { title: "每日强化", description: `12题：6道语法应用、2道词句提取、3道短文理解、1道听辨。${day.tasks.length ? "另练一组A2听读专题。" : ""}`, done: day.practice.corrected && tasksDone, path: "intensive" },
    { title: "三轮口语与短写作", description: `回应、换条件、追问；再写至少${day.minimum || learningOutputMinimum(item.id)}词并自查。`, done: learningProductionReady(day), path: "production" },
    { title: "收尾与下次安排", description: "完成主课收尾，合上内容复述要点；系统按首次表现安排复习。", done: !!day.closed, path: "learningclose" },
  ];
}
function learningLinks() {
  return `<nav class="lab-links" aria-label="系统训练">${[["home", "今日60分钟"], ["intensive", "每日强化"], ["mixedreview", "间隔复习"], ["production", "说写训练"], ["mastery", "A2能力与验收"]].map(([path, title]) => btn(title, "go", `data-path="${path}"`)).join("")}</nav>`;
}
function renderLearningHome() {
  const day = learningDay(), lesson = lessonMap.get(day.lessonId), blocks = learningBlocks(day), done = blocks.filter(b => b.done).length;
  const next = blocks.find(b => !b.done) || blocks[blocks.length - 1];
  const due = learningDue().length;
  const progress = studyCourse.filter(c => studyCompleted(c.id)).length;
  const recommendation = studyRecommendation();
  const action = b => b.step !== undefined ? btn(b.done ? "回看" : "开始", "study-open", `data-id="${day.lessonId}" data-step="${b.step}"`) : btn(b.done ? "查看" : "开始", "go", `data-path="${b.path}"`);
  return heading("OGGI · 60 MINUTI", "每天练新知，也记牢旧知。", `${niceDate(dateKey())} · 每天60分钟，可分两次完成 · ${lesson.title}`,
    next.step !== undefined ? btn("继续今日学习", "study-open", `data-id="${day.lessonId}" data-step="${next.step}"`, true) : btn("继续今日学习", "go", `data-path="${next.path}"`, true)) +
    learningLinks() + mobileResumeCard() +
    `<div class="a2-metrics"><div><small>今日训练</small><strong>${done} / 6</strong><small>按实际作答和说写记录完成</small></div><div><small>基础课程</small><strong>${progress} / 40</strong><small>每4课一次单元检查</small></div><div><small>到期练习</small><strong>${due}</strong><small>每天优先复习12题，剩余顺延</small></div><div><small>每日强化题库</small><strong>${intensiveCourse.reduce((n, p) => n + p.questions.length, 0)}题</strong><small>${vocabulary.length}个课程词句</small></div></div>` +
    `<section class="panel"><div class="section-heading"><div><span class="tag">UNITÀ ${lesson.ui + 1} · LEZIONE ${lesson.li + 1}</span><h2>今日60分钟计划</h2><p class="inline-note">${due > 12 ? "复习积压时先清理旧题，新课可分到明天完成。" : "先提取旧知识，再学新内容；练后反馈，隔天再用。"}</p></div><span class="tag">60 MIN</span></div><div class="study-day-list">${blocks.map((b, i) => `<div class="stage-row ${b.done ? "is-done" : b === next ? "is-next" : ""}"><span class="study-day-number">${b.done ? "✓" : String(i + 1).padStart(2, "0")}</span><div><strong>${b.title}</strong><p>${b.description}</p></div><span class="stage-time">${learningMinutes[i]} MIN</span>${action(b)}</div>`).join("")}</div></section>` +
    `${day.closed ? `<section class="study-recommend"><div><span class="tag">今日训练已完成</span><h2>${recommendation.kind === "unit" ? "下一步：单元检查" : recommendation.kind === "finished" ? "继续A2专项与官方样题" : `下一课：${lessonMap.get(recommendation.id).title}`}</h2><p>保留复习间隔，明天先做到期题。</p></div>${btn("进入下一步", "study-next", "", true)}</section>` : ""}` +
    `<div class="study-overview-grid"><section class="panel"><h2>知识路线</h2><p>40课、10个单元。声音与基础结构 → 日常事务 → 经历与计划 → 综合理解和表达。</p>${btn("查看课程与语法", "go", 'data-path="route"')}</section><section class="panel"><h2>按分项检验A2</h2><p>查看听、读、写、说和语言运用的训练记录；用官方样题检查各项表现。</p>${btn("查看能力与考试验收", "go", 'data-path="mastery"', true)}</section></div>`;
}
function learningQuestionHtml(q, value, index, mode, submitted, assisted = false) {
  const id = `learning-${mode}-${index}`, attrs = `data-learning-answer="${mode}" data-index="${index}"`;
  let control;
  if (q.type === "choice") {
    const order = q.choices.map((text, key) => ({ text, key })).sort((a, b) => a2Hash(`${q.id}:${a.key}`) - a2Hash(`${q.id}:${b.key}`));
    control = `<fieldset><legend>${index + 1}. ${esc(q.prompt)}</legend><div class="a2-options">${order.map(o => `<label class="a2-option"><input type="radio" name="${id}" ${attrs} value="${o.key}" ${String(value) === String(o.key) ? "checked" : ""}><span>${esc(o.text)}</span></label>`).join("")}</div></fieldset>`;
  } else control = `<label class="study-input-label" for="${id}">${index + 1}. ${esc(q.prompt)}</label><input id="${id}" class="a2-answer" ${attrs} value="${esc(value)}" lang="it" autocomplete="off" spellcheck="false" maxlength="180">`;
  const correct = studyCorrect(q, value);
  return `<section class="a2-question study-question">${control}${submitted ? `<div class="a2-feedback ${correct ? "good" : "bad"}"><strong>${correct ? "✓ 正确" : "待订正"}${assisted ? " · 看原文作答" : ""}</strong><p>答案：${esc(q.type === "choice" ? q.choices[q.key] : q.answers.join(" / "))}</p><p>${esc(q.why)}</p></div>` : ""}</section>`;
}
function learningAttemptHtml(attempt, mode) {
  return attempt.ids.map((id, i) => learningQuestionHtml(learningQuestions.get(id), attempt.values[i], i, mode, !!attempt.first, attempt.transcript && learningQuestions.get(id).skill === "listening")).join("");
}
function learningAttemptSummary(attempt) {
  if (!attempt.first) return "整组提交后查看答案。";
  return `首次${attempt.first.filter(Boolean).length}/${attempt.ids.length}正确 · ${attempt.corrected ? "订正完成" : "完成订正后再继续"}`;
}
function renderIntensive() {
  const day = learningDay(), pack = intensiveMap.get(day.lessonId), item = studyMap.get(day.lessonId), attempt = day.practice;
  return heading("PRATICA · 12 ESERCIZI", "把今天的知识用熟。", pack.focus) + learningLinks() +
    `<section class="a2-guide"><strong>${lessonMap.get(day.lessonId).title} · ${learningAttemptSummary(attempt)}</strong><p>先完成主课讲解和例题，再练新句子与短文。</p>${btn("回看本课", "go", `data-path="learn/${day.lessonId}"`)}</section>` +
    learningSupportHtml(day.lessonId) +
    `<section class="panel"><h2>本课词句</h2><div class="study-vocab">${pack.vocabulary.map(([it, zh]) => `<div><strong lang="it">${esc(it)}</strong><small>${esc(zh)}</small>${audioButton(it)}</div>`).join("")}</div><p class="inline-note">先读词句，提取题提交后会加入间隔复习。</p></section>` +
    `<section class="panel"><h2>语法应用与词句提取</h2>${attempt.ids.slice(0, 8).map((id, i) => learningQuestionHtml(learningQuestions.get(id), attempt.values[i], i, "practice", !!attempt.first)).join("")}</section>` +
    `<section class="panel"><h2>读短文，找依据</h2><blockquote class="study-example study-reading-text" lang="it">${esc(pack.reading)}</blockquote>${attempt.ids.slice(8, 11).map((id, i) => learningQuestionHtml(learningQuestions.get(id), attempt.values[i + 8], i + 8, "practice", !!attempt.first)).join("")}</section>` +
    `<section class="panel"><h2>听懂一个细节</h2><div class="study-clip"><audio controls preload="none" aria-label="每日强化听力" data-learning-listen="true" src="${audioSource(studyAudio[day.lessonId].listen)}" playsinline></audio></div>${learningQuestionHtml(pack.questions[11], attempt.values[11], 11, "practice", !!attempt.first, attempt.transcript)}<details class="study-fold" data-learning-transcript="true" ${attempt.transcript ? "open" : ""}><summary>查看听力原文</summary><p lang="it">${esc(item.listening.transcript)}</p><p>${esc(item.listening.translation)}</p></details><p class="inline-note">${attempt.transcript ? "本题按阅读辅助练习记录。" : "完整听一遍，再提交本题。"}</p></section>` +
    `<section class="panel"><p role="status">${learningAttemptSummary(attempt)}</p>${btn(attempt.first ? "保存订正" : "提交12题", "learning-submit", 'data-mode="practice"', true)}</section>` +
    `${day.tasks.length ? `<section class="panel"><h2>加一组A2听读</h2><p>从第3单元开始，每天轮换一组已学主题的听力或阅读。</p>${day.tasks.map(id => { const t = a2TaskMap.get(id); return btn(`${t.title} · ${t.questions.length}题`, "go", `data-path="training/${id}"`); }).join("")}</section>` : ""}`;
}
function renderMixedReview() {
  const day = learningDay(), attempt = day.review, due = learningDue().length;
  if (!attempt.ids.length) return heading("RIPASSO", "今天先回想词句。", "当前没有到期的结构题。完成8张词卡，先回想，再翻面。", btn("开始词卡", "go", 'data-path="review"', true)) + learningLinks();
  return heading("RIPASSO · RECUPERO", "隔一段时间，再独立用一次。", `${attempt.ids.length}道到期题 · 当前共${due}题到期。答错的次日再练；独立答对逐步延长间隔。`) + learningLinks() +
    `<section class="a2-guide"><strong>1 → 3 → 7 → 14 → 30 → 60天</strong><p>这是起始复习阶梯。每题按你的独立首答调整；同日订正保留原来的复习日期。</p></section><section class="panel">${attempt.ids.map((id, i) => {
      const q = learningQuestions.get(id), source = q.skill === "reading" ? intensiveMap.get(q.lessonId).reading : "";
      return `${source ? `<blockquote class="study-example study-reading-text" lang="it">${esc(source)}</blockquote>` : ""}${learningQuestionHtml(q, attempt.values[i], i, "review", !!attempt.first)}`;
    }).join("")}<p role="status">${learningAttemptSummary(attempt)}</p>${btn(attempt.first ? "保存订正" : "提交本轮回忆", "learning-submit", 'data-mode="review"', true)}</section>`;
}
function learningSpeechPrompts(id) {
  const item = studyMap.get(id);
  return [item.respond[0], item.respond[2], lessonMap.get(id).ui < 2 ? "遮住例句，换一个人名或物品再说一次。" : "不看稿把信息连起来，再向对方提一个相关问题或请求确认。"];
}
function renderLearningProduction() {
  const day = learningDay(), p = day.production, item = studyMap.get(day.lessonId), minimum = day.minimum || learningOutputMinimum(day.lessonId);
  return heading("PARLARE E SCRIVERE · 12 MIN", "先说三轮，再写完整。", item.goal) + learningLinks() +
    `<section class="panel"><h2>三轮口语</h2><p>每轮先脱稿说，再记下自己说出的关键词。每轮可练30–60秒。</p>${learningSpeechPrompts(day.lessonId).map((prompt, i) => `<section class="a2-turn"><h3>第${i + 1}轮</h3><p>${esc(prompt)}</p><label class="a2-field">我实际说出的词句<textarea data-learning-note="${i}" lang="it" maxlength="1000">${esc(p.notes[i])}</textarea></label><label class="a2-check"><input type="checkbox" data-learning-spoken="${i}" ${p.spoken[i] ? "checked" : ""}>我已开口完成这一轮</label></section>`).join("")}</section>` +
    `<section class="panel"><h2>把信息写成自己的短文</h2><p>${esc(item.output[0])}${lessonMap.get(day.lessonId).ui < 2 ? "换一组人名或物品，再写一组短表达。" : "加入本课阅读中的一个新条件，写清原因或下一步。"}</p><p>本次至少${minimum}词。先独立写，再对照下面四点修改。</p><label class="sr-only" for="learning-draft">今日写作</label><textarea id="learning-draft" class="note-field" data-learning-draft="true" lang="it" maxlength="3000">${esc(p.text)}</textarea><p id="learning-word-count" class="a2-draft-status">${italianWordCount(p.text)}词 · 草稿自动保存</p>${["任务信息齐全", "先后、原因或转折清楚", "词汇符合场景", "检查了动词、性数、介词和拼写"].map((text, i) => `<label class="a2-check"><input type="checkbox" data-learning-check="${i}" ${p.checks[i] ? "checked" : ""}>${text}</label>`).join("")}${btn("保存说写与自查", "learning-production-save", "", true)}<div id="learning-production-status" role="status">${p.saved ? `<p>已保存${italianWordCount(p.text)}词和三轮口语自查。</p>${ruleFeedbackHtml(lintItalian(p.text), "常见规则检查完成。再按任务要求逐句核对。")}` : ""}</div></section>` +
    `<section class="a2-guide"><strong>逐步接到考试任务</strong><p>从单句到25–40词消息，再到55–80词短文。每周做一次完整写作和一次3轮互动，请老师或语伴按内容、衔接、词汇和语言四项给反馈。</p>${btn("完整写作与证书任务", "go", 'data-path="a2writing"')}${btn("三轮情境互动", "go", 'data-path="a2talk"')}</section>`;
}
function renderLearningClose() {
  const day = learningDay(), blocks = learningBlocks(day), entry = studyRecord(day.lessonId);
  const ready = blocks.slice(0, 5).every(b => b.done) && !!entry.completed;
  return heading("RIEPILOGO", "合上材料，说出今天的要点。", "回想一个表达、一个规则，再换个条件说一句。") + learningLinks() +
    `<section class="panel"><h2>今日记录</h2>${blocks.slice(0, 5).map(b => `<p>${b.done ? "✓" : "○"} ${b.title}</p>`).join("")}<p>${entry.completed ? "✓" : "○"} 主课收尾</p><div class="a2-actions">${btn("回到主课收尾", "study-open", `data-id="${day.lessonId}" data-step="5"`)}${btn(day.closed ? "今日已完成" : "结束今日训练", "learning-close", `${ready && !day.closed ? "" : "disabled"}`, true)}</div><p>今天的首次作答已用于安排复习。明天先做到期题，再进入下一课。</p></section>`;
}
function learningSkillEvidence(skill) {
  let correct = 0, total = 0;
  Object.values(state.learning.days).forEach(day => {
    if (!day.practice.first) return;
    day.practice.ids.forEach((id, i) => {
      const q = learningQuestions.get(id);
      if (q?.skill === skill && !(skill === "listening" && day.practice.transcript)) { total++; correct += Number(day.practice.first[i]); }
    });
  });
  a2Content.tasks.filter(t => t.skill === skill || (skill === "reading" && t.skill === "matching")).forEach(t => {
    const e = state.a2.responses[t.id];
    if (e?.first && !e.firstAssisted) { total += e.first.length; correct += e.first.filter(Boolean).length; }
  });
  return { correct, total };
}
function learningOfficialPassed(entry) {
  return learningExamParts[entry.profile].every(([id, , , pass]) => entry.scores[id] >= pass);
}
function learningOfficialStable(profile) {
  const runs = state.learning.official.filter(e => e.profile === profile && learningOfficialPassed(e));
  return runs.some((a, i) => runs.slice(i + 1).some(b => a.source.trim().toLocaleLowerCase() !== b.source.trim().toLocaleLowerCase() && Math.abs(Date.parse(a.date) - Date.parse(b.date)) >= 7 * DAY));
}
function renderMastery() {
  const completed = studyCourse.filter(c => studyCompleted(c.id)).length;
  const delayed = Object.entries(state.learning.reviews).filter(([, r]) => r.history.filter(h => h.correct).length >= 3 && r.streak >= 3 && r.history.at(-1).at - r.history[0].at >= 7 * DAY).length;
  const writing = Object.values(state.learning.days).filter(d => learningProductionReady(d)).length;
  const profile = learningExamParts[state.a2.profile] ? state.a2.profile : "plida";
  return heading("VERSO A2 · COMPETENZE", "按能力推进，用表现验收。", "基础课程 → 延迟回忆与新场景 → 分项训练 → 官方样题。") + learningLinks() +
    `<div class="a2-metrics"><div><small>基础课程</small><strong>${completed}/40</strong></div><div><small>已通过单元检查</small><strong>${studyChecks.filter((_, i) => studyUnitDone(i)).length}/10</strong></div><div><small>跨7天独立回忆稳定题</small><strong>${delayed}</strong><small>至少3次答对且连续成功</small></div><div><small>完整说写训练</small><strong>${writing}</strong><small>保存文本、三轮回应和四项自查</small></div></div>` +
    `<section class="panel"><h2>A2各项能力</h2><div class="a2-topic-grid">${[["listening", "听力", "听懂人物、时间、地点、需求、否定和最终决定。", "exam"], ["reading", "阅读", "从消息、菜单、广告、时间表和公告中找依据、比较条件。", "exam"], ["language", "语言运用", "在语篇里使用冠词、配合、动词、代词、介词和连接词。", "grammar"]].map(([skill, name, text, path]) => { const e = learningSkillEvidence(skill); return `<article class="a2-topic"><h3>${name}</h3><p>${text}</p><p>独立作答：${e.correct}/${e.total}正确</p>${btn("继续练习", "go", `data-path="${path}"`)}</article>`; }).join("")}<article class="a2-topic"><h3>写作</h3><p>写清目的、全部信息和下一步；用连接词组织55–80词短文。</p><p>${writing}次说写自查；完整证书任务见写作页。</p>${btn("完整写作", "go", 'data-path="a2writing"')}</article><article class="a2-topic"><h3>口语与发音</h3><p>可理解地描述日常、经历和计划；在三轮交流里提问、澄清、调整安排。</p><p>先跟读和脱稿回应，再请语伴或老师核对发音与互动。</p>${btn("情境互动", "go", 'data-path="a2talk"')}</article></div></section>` +
    `<section class="panel"><h2>完整知识路线</h2><p>每周约4次新课、2次复习与综合训练、1次轻量回顾。每4课通过单元检查后继续；错题和薄弱结构进入后续复习。</p><div class="learning-syllabus">${learningSyllabus.map((s, i) => { const group = lessons.filter(l => l.ui === i), done = group.filter(l => studyCompleted(l.id)).length; return `<article class="a2-guide"><span class="tag">单元${i + 1} · ${done}/4课</span><h3>${s.title}</h3><p>${s.grammar}</p><p>${s.target}</p><div class="a2-actions">${btn("进入课程", "go", `data-path="learn/${group[0].id}"`)}${btn("单元检查", "go", `data-path="checkpoint/${i}"`)}</div></article>`; }).join("")}</div></section>` +
    `<section class="panel"><h2>官方样题验收</h2><p>完成基础与专项后，使用两套不同官方材料，间隔至少7天按规定计时、播放和独立作答。写作、口语请结合官方评分表核对，优先由老师评阅。</p>${Object.keys(learningExamParts).map(key => `<p><strong>${a2Profiles[key].name}</strong>：${learningOfficialStable(key) ? "两套样题各分项均达线" : "积累两套不同样题的分项记录"} · ${learningExamParts[key].map(([, title, max, pass]) => `${title}${pass}/${max}`).join("；")}</p>`).join("")}<div class="a2-actions">${btn("打开官方样题与评分资料", "go", 'data-path="official"')}${btn("应用内综合测练", "go", 'data-path="assess"')}</div><hr><h3>记录一次样题结果</h3><div class="a2-filters"><label class="a2-field">证书<select id="learning-exam-profile" data-learning-exam-profile="true">${Object.keys(learningExamParts).map(key => `<option value="${key}" ${key === profile ? "selected" : ""}>${a2Profiles[key].name}</option>`).join("")}</select></label><label class="a2-field">练习日期<input id="learning-exam-date" type="date" value="${dateKey()}"></label><label class="a2-field">材料名称与场次<input id="learning-exam-source" maxlength="160" placeholder="例如：2018年3月官方样卷"></label><label class="a2-field">评阅者<input id="learning-exam-reviewer" maxlength="80" placeholder="自评 / 老师或语伴姓名"></label></div><div class="a2-filters">${learningExamParts[profile].map(([id, title, max]) => `<label class="a2-field">${title} / ${max}<input type="number" min="0" max="${max}" step="0.5" data-learning-score="${id}"></label>`).join("")}</div><label class="a2-check"><input type="checkbox" id="learning-exam-independent">我已按官方流程独立作答，写说结果已对照评分表</label>${btn("保存分项结果", "learning-official-save", "", true)}<div role="status">${state.learning.official.slice().reverse().map(e => `<div class="a2-guide"><strong>${a2Profiles[e.profile].name} · ${esc(e.date)} · ${learningOfficialPassed(e) ? "各项达线" : "继续补强未达线项"}</strong><p>${esc(e.source)} · 评阅：${esc(e.reviewer)}</p><p>${learningExamParts[e.profile].map(([id, title, max]) => `${title} ${e.scores[id]}/${max}`).join(" · ")}</p></div>`).join("")}</div></section>`;
}
function learningSubmit(mode) {
  const day = learningDay(), attempt = mode === "review" ? day.review : day.practice;
  if (!attempt.ids.length) return;
  const blank = attempt.values.findIndex(v => !String(v).trim());
  if (blank >= 0) { toast(`请完成第${blank + 1}题。`); return; }
  if (mode === "practice" && !attempt.played && !attempt.transcript) { toast("请先完整听一遍听力，再提交；需要时可查看原文。"); return; }
  const grade = learningGrade(attempt);
  if (!attempt.first) {
    attempt.first = [...grade];
    attempt.at = Date.now();
    attempt.ids.forEach((id, i) => {
      // Reading-assisted listening remains practice but supplies no listening evidence.
      if (learningQuestions.get(id).skill !== "listening" || !attempt.transcript)
        learningRecordResult(id, grade[i], attempt.at);
    });
  }
  attempt.corrected = grade.every(Boolean);
  save(); render();
  toast(attempt.corrected ? "本轮已完成，复习已安排。" : "首次结果已保存。按解释订正后，再保存。");
}
function learningHandleAction(button) {
  const action = button.dataset.action;
  if (!action?.startsWith("learning-")) return false;
  if (action === "learning-submit") learningSubmit(button.dataset.mode);
  else if (action === "learning-production-save") {
    const day = learningDay(), p = day.production;
    if (italianWordCount(p.text) < (day.minimum || learningOutputMinimum(day.lessonId)) || !p.spoken.every(Boolean) || !p.checks.every(Boolean) || p.notes.some(n => italianWordCount(n) < (lessonMap.get(day.lessonId).ui < 2 ? 1 : 3))) {
      toast(`请完成三轮口语和回应笔记，写满${day.minimum || learningOutputMinimum(day.lessonId)}词并自查四项。`); return true;
    }
    p.saved = Date.now(); save(); render(); toast("说写记录已保存。");
  } else if (action === "learning-close") {
    const day = learningDay();
    if (!learningBlocks(day).slice(0, 5).every(b => b.done) || !studyRecord(day.lessonId).completed) { toast("先完成今日各项训练和主课收尾。"); return true; }
    day.closed = Date.now(); save(); render(); toast("今日训练已完成。明天先复习，再学下一课。");
  } else if (action === "learning-official-save") {
    const profile = document.getElementById("learning-exam-profile").value;
    const source = document.getElementById("learning-exam-source").value.trim();
    const date = document.getElementById("learning-exam-date").value;
    const reviewer = document.getElementById("learning-exam-reviewer").value.trim() || "自评";
    const scores = {};
    let valid = !!learningExamParts[profile];
    learningExamParts[profile]?.forEach(([id, , max]) => {
      const input = main.querySelector(`[data-learning-score="${id}"]`), value = input?.value;
      scores[id] = Number(value);
      valid &&= String(value).trim() !== "" && Number.isFinite(scores[id]) && scores[id] >= 0 && scores[id] <= max;
    });
    if (!valid || !source || !validDate(date) || date > dateKey() || !document.getElementById("learning-exam-independent").checked) { toast("请填写有效日期、材料和全部分项成绩，并确认作答流程。"); return true; }
    if (state.learning.official.some(e => e.profile === profile && e.date === date && e.source.trim().toLocaleLowerCase() === source.toLocaleLowerCase())) { toast("这份材料当天的结果已经记录。"); return true; }
    state.learning.official.push({ profile, date, source, reviewer, scores });
    state.learning.official = state.learning.official.slice(-40); save(); render(); toast("样题分项结果已保存。");
  }
  return true;
}
function learningHandleInput(element) {
  if (!Object.keys(element.dataset || {}).some(key => key.startsWith("learning"))) return;
  const day = learningDay(), p = day.production;
  if (element.dataset.learningAnswer) {
    const attempt = element.dataset.learningAnswer === "review" ? day.review : day.practice, index = Number(element.dataset.index);
    if (!Number.isInteger(index) || index < 0 || index >= attempt.ids.length) return;
    attempt.values[index] = element.value.slice(0, 180);
    attempt.corrected = false;
    // Preserve the first-result explanation while the learner edits a correction.
    day.closed = 0;
  } else if (element.dataset.learningDraft) {
    p.text = element.value.slice(0, 3000); p.saved = 0; p.checks.fill(false); day.closed = 0;
    main.querySelectorAll("[data-learning-check]").forEach(input => input.checked = false);
    const count = document.getElementById("learning-word-count");
    if (count) count.textContent = `${italianWordCount(p.text)}词 · 草稿自动保存`;
    const status = document.getElementById("learning-production-status");
    if (status) status.textContent = "修改后请重新自查并保存。";
  } else if (element.dataset.learningNote !== undefined) {
    const i = Number(element.dataset.learningNote);
    if (!Number.isInteger(i) || i < 0 || i > 2) return;
    p.notes[i] = element.value.slice(0, 1000); p.spoken[i] = false; p.saved = 0; day.closed = 0;
    const checkbox = main.querySelector(`[data-learning-spoken="${i}"]`); if (checkbox) checkbox.checked = false;
  } else return;
  save();
}
function learningHandleChange(element) {
  const day = (element.dataset.learningSpoken !== undefined || element.dataset.learningCheck !== undefined) ? learningDay() : null;
  if (day) {
    const spoken = element.dataset.learningSpoken !== undefined, index = Number(spoken ? element.dataset.learningSpoken : element.dataset.learningCheck);
    if (!Number.isInteger(index) || index < 0 || index >= (spoken ? 3 : 4)) return;
    (spoken ? day.production.spoken : day.production.checks)[index] = element.checked;
    day.production.saved = 0; day.closed = 0; save();
  } else if (element.dataset.learningExamProfile) { state.a2.profile = element.value; save(); render(); }
}
function renderLearningPage(page) {
  if (page === "intensive") return renderIntensive();
  if (page === "mixedreview") return renderMixedReview();
  if (page === "production") return renderLearningProduction();
  if (page === "learningclose") return renderLearningClose();
  return renderMastery();
}
