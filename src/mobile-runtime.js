function audioSource(value) {
  return String(value).startsWith("assets/") ? value : `data:audio/mpeg;base64,${value}`;
}
// Persistence keeps the existing storage key and cleanState schema compatible.
const progressStorage = {
  raw: null, lastSaved: 0, lastCheckpoint: 0, blocked: "", conflict: false,
  viewportHeight: 0, initialized: false, route: "", scrollTimer: null,
};
function progressParse(raw) {
  if (!raw) return null;
  return cleanState(JSON.parse(raw));
}
function progressLoad() {
  let raw, backup;
  try {
    raw = localStorage.getItem(STORAGE);
    progressStorage.raw = raw;
    try {
      const parsed = progressParse(raw);
      if (parsed) { progressStorage.lastSaved = Number(parsed.savedAt) || 0; return parsed; }
    } catch { /* Try the last valid snapshot before offering recovery. */ }
    backup = localStorage.getItem(`${STORAGE}:checkpoint`);
    try {
      const parsed = progressParse(backup);
      if (parsed) {
        progressStorage.blocked = "recovered";
        progressStorage.lastSaved = Number(parsed.savedAt) || 0;
        return parsed;
      }
    } catch { /* Keep unreadable records untouched. */ }
    if (raw || backup) progressStorage.blocked = "unreadable";
  } catch {
    storageAvailable = false;
    progressStorage.blocked = "unavailable";
  }
  return defaultState();
}
function progressStatus() {
  if (progressStorage.conflict) return ["conflict", "另一页面有更新"];
  if (progressStorage.blocked === "unreadable") return ["error", "记录需要恢复"];
  if (!storageAvailable) return ["error", "暂未保存"];
  if (progressStorage.blocked === "recovered") return ["error", "已恢复上次记录"];
  return ["saved", progressStorage.lastSaved ? "已保存在此浏览器" : "本机自动保存"];
}
function progressUpdateStatus() {
  const [status, text] = progressStatus();
  const indicator = document.getElementById("saveIndicator");
  if (indicator) {
    indicator.dataset.status = status;
    if (indicator.textContent !== text) indicator.textContent = text;
    indicator.title = progressStorage.lastSaved ? `最近保存：${new Date(progressStorage.lastSaved).toLocaleString("zh-CN")}` : text;
  }
  const warning = document.getElementById("saveWarning");
  if (!warning) return;
  warning.hidden = status === "saved";
  if (progressStorage.conflict) warning.innerHTML = `另一页面已更新学习记录。当前输入仍保留，请先导出，再载入最新记录。 <button type="button" class="text-btn" data-action="export">导出本页记录</button> <button type="button" class="text-btn" data-action="progress-reload">载入最新</button>`;
  else if (progressStorage.blocked === "unreadable") warning.innerHTML = `原记录暂时无法读取，已保留原文件。 <button type="button" class="text-btn" data-action="progress-raw-export">导出原记录</button> <button type="button" class="text-btn" data-action="import">导入备份</button>`;
  else if (progressStorage.blocked === "recovered") warning.innerHTML = `已从本机快照恢复记录，请检查后继续。 <button type="button" class="text-btn" data-action="progress-accept-recovery">使用恢复记录</button> <button type="button" class="text-btn" data-action="export">导出备份</button>`;
  else warning.innerHTML = `本次修改尚未保存。 <button type="button" class="text-btn" data-action="progress-retry">重试保存</button> <button type="button" class="text-btn" data-action="export">导出备份</button>`;
}
function progressSave() {
  if (progressStorage.conflict || ["unreadable", "recovered"].includes(progressStorage.blocked)) { progressUpdateStatus(); return false; }
  try {
    const current = localStorage.getItem(STORAGE);
    if (current !== progressStorage.raw) {
      progressStorage.conflict = true;
      progressUpdateStatus();
      return false;
    }
    if (JSON.stringify(state) === current) {
      storageAvailable = true;
      progressStorage.blocked = "";
      progressUpdateStatus();
      return true;
    }
    const now = Date.now();
    // Keep one earlier valid snapshot; failure to keep an extra copy never blocks the main save.
    if (current && now - progressStorage.lastCheckpoint >= 30000) {
      try { progressParse(current); localStorage.setItem(`${STORAGE}:checkpoint`, current); progressStorage.lastCheckpoint = now; } catch { /* Main save still runs. */ }
    }
    state.savedAt = now;
    const next = JSON.stringify(state);
    localStorage.setItem(STORAGE, next);
    progressStorage.raw = next;
    progressStorage.lastSaved = now;
    progressStorage.blocked = "";
    storageAvailable = true;
    progressUpdateStatus();
    return true;
  } catch {
    storageAvailable = false;
    progressStorage.blocked = "unavailable";
    progressUpdateStatus();
    return false;
  }
}
function progressDownload(text, filename) {
  const blob = new Blob([text], { type: "application/json" }), url = URL.createObjectURL(blob), anchor = document.createElement("a");
  anchor.href = url; anchor.download = filename; anchor.hidden = true;
  document.body.append(anchor); anchor.click(); anchor.remove();
  // iOS Safari needs the URL to remain alive until download navigation begins.
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
function progressDownloadBackup() {
  progressDownload(JSON.stringify(state, null, 2), `piano-piano-a2-${dateKey()}.json`);
  toast("备份已生成，请保存到设备的下载或文件中。");
}
function progressStorageSummary() {
  const saved = progressStorage.lastSaved ? new Date(progressStorage.lastSaved).toLocaleString("zh-CN") : "开始学习后自动保存";
  return `<section class="panel"><h2>手机上的学习记录</h2><div class="storage-summary"><p><strong>${progressStatus()[1]}</strong></p><p>最近保存：${esc(saved)}</p><p>同一手机、同一浏览器、同一网址，刷新或关页后可继续。网站更新保留原来的进度。</p><p>不同浏览器、无痕窗口、微信内置浏览器各自保存。更换浏览器或设备时，先导出JSON，再在新浏览器导入。</p><p>清除网站数据会清除本机进度，建议每周导出一次备份。</p></div><div class="backup-row">${btn("导出学习备份", "export", "", true)}${btn("导入备份", "import")}</div></section>`;
}
function mobileRouteValid(path) {
  return typeof path === "string" && /^(?:home|route|words|word|intensive|mixedreview|production|learningclose|mastery|learn|checkpoint|recall|studyreview|training|a2writing|a2talk|assess|a2results|a2review|review|practice|scenario|exam|grammar|output|coverage|official|records|skills|lesson|daily|quiz|mistakes)(?:\/[A-Za-z0-9_-]{1,100})?$/.test(path);
}
function mobileReadSession() {
  try {
    const value = JSON.parse(localStorage.getItem(`${STORAGE}:session`) || "null");
    if (!value || !mobileRouteValid(value.path)) return null;
    return { path: value.path, y: Math.max(0, Math.min(2000000, Number(value.y) || 0)), step: Number.isInteger(value.step) ? value.step : null, at: Number(value.at) || 0 };
  } catch { return null; }
}
const mobileBrowseRoutes = new Set(["home", "records", "mastery", "route", "words", "skills", "coverage", "official", "practice", "exam", "grammar", "output", "studyreview", "a2results", "a2review", "mistakes"]);
function mobileRememberPosition() {
  const path = progressStorage.route || (location.hash || "#home").slice(1);
  if (!mobileRouteValid(path)) return;
  const lesson = path.startsWith("learn/") ? state.study.lessons[path.slice(6)] : null;
  const session = { path, y: Math.round(window.scrollY || 0), step: lesson?.step ?? null, at: Date.now() };
  if (!mobileBrowseRoutes.has(path)) {
    try { localStorage.setItem(`${STORAGE}:session`, JSON.stringify(session)); } catch { /* State save status handles storage errors. */ }
  }
  progressStorage.positions ||= {};
  progressStorage.positions[path] = session;
}
function mobileResumeCard() {
  const session = mobileReadSession();
  if (!session || ["home", "records", "mastery"].includes(session.path)) return "";
  const [page, id] = session.path.split("/");
  const labels = { intensive: "每日强化", production: "说写训练", mixedreview: "间隔复习", learningclose: "今日收尾", training: "A2专项", a2writing: "写作任务", a2talk: "口语互动", assess: "综合测练", review: "词卡复习", checkpoint: "单元检查", recall: "延迟回忆", scenario: "情境对话", exam: "题型练习", grammar: "语法应用", output: "表达练习", lesson: "课程学习", daily: "每日学习", quiz: "课程测验", word: "词句练习" };
  const label = page === "learn" ? lessonMap.get(id)?.title : labels[page];
  if (!label) return "";
  return `<section class="resume-card"><div><strong>接着上次的位置</strong><p>${esc(label)} · 答案和草稿已保留</p></div>${btn("继续上次学习", "mobile-resume", `data-path="${esc(session.path)}"`, true)}</section>`;
}
function mobileRestorePosition(path, fallback = false) {
  const stored = progressStorage.positions?.[path] || mobileReadSession();
  if (!stored || stored.path !== path || stored.y < 1) return false;
  if (path.startsWith("learn/") && state.study.lessons[path.slice(6)]?.step !== stored.step) return false;
  requestAnimationFrame(() => { window.scrollTo({ top: stored.y, behavior: "auto" }); });
  return true;
}
function mobilePrepareRender() {
  if (progressStorage.initialized && progressStorage.route === (location.hash || "#home").slice(1)) mobileRememberPosition();
}
function mobileAfterRender() {
  progressUpdateStatus();
  if (main.dataset.page === "records") main.insertAdjacentHTML("beforeend", progressStorageSummary());
  const path = (location.hash || "#home").slice(1);
  if (progressStorage.route === path && !path.startsWith("learn/")) mobileRestorePosition(path);
  progressStorage.route = path;
  const step = main.querySelector('.study-steps [aria-current="step"]');
  if (step && window.matchMedia?.("(max-width: 980px)").matches) {
    const rail = step.parentElement;
    rail.scrollLeft = Math.max(0, step.offsetLeft - rail.offsetLeft - (rail.clientWidth - step.clientWidth) / 2);
  }
}
function mobileViewportUpdate() {
  const height = window.visualViewport?.height || window.innerHeight;
  if (!progressStorage.viewportHeight || (!document.activeElement?.matches("input, textarea, select") && height > progressStorage.viewportHeight)) progressStorage.viewportHeight = height;
  const editing = document.activeElement?.matches('textarea, input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select');
  const narrow = window.matchMedia?.("(max-width: 980px)").matches;
  const keyboard = !!(narrow && editing && (progressStorage.viewportHeight - height > 140));
  document.body.classList.toggle("keyboard-open", keyboard);
  if (keyboard) document.activeElement?.scrollIntoView({ block: "nearest", behavior: "auto" });
}
function mobileHandleAction(button) {
  const action = button.dataset.action;
  if (action === "mobile-resume") {
    const path = button.dataset.path;
    if (!mobileRouteValid(path)) return true;
    progressStorage.restoreNext = true;
    go(path); return true;
  }
  if (!action?.startsWith("progress-")) return false;
  if (action === "progress-retry") { progressStorage.blocked = ""; save(); }
  else if (action === "progress-raw-export") {
    try { progressDownload(localStorage.getItem(STORAGE) || "{}", `piano-piano-original-${dateKey()}.json`); } catch { toast("原记录无法导出。请保留当前浏览器页面。"); }
  } else if (action === "progress-accept-recovery") {
    try { localStorage.setItem(`${STORAGE}:unreadable`, progressStorage.raw || ""); } catch { /* Preserve checkpoint itself. */ }
    progressStorage.blocked = ""; save(); render();
  } else if (action === "progress-reload") {
    if (!confirm("载入另一页面的最新记录。当前未保存的输入将被替换，请先导出本页备份。继续吗？")) return true;
    progressStorage.conflict = false;
    state = progressLoad(); render();
  }
  return true;
}
function mobileInitialize() {
  progressStorage.initialized = true;
  progressStorage.route = (location.hash || "#home").slice(1);
  if (history && "scrollRestoration" in history) history.scrollRestoration = "manual";
  mobileRestorePosition(progressStorage.route);
  progressUpdateStatus();
  mobileViewportUpdate();
  window.addEventListener("scroll", () => {
    clearTimeout(progressStorage.scrollTimer);
    progressStorage.scrollTimer = setTimeout(mobileRememberPosition, 180);
  }, { passive: true });
  document.addEventListener("focusin", mobileViewportUpdate);
  document.addEventListener("focusout", () => requestAnimationFrame(mobileViewportUpdate));
  window.visualViewport?.addEventListener("resize", mobileViewportUpdate);
  window.addEventListener("resize", mobileViewportUpdate);
  window.addEventListener("pagehide", () => { mobileRememberPosition(); save(); a2StopOffline(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { mobileRememberPosition(); save(); }
    else { mobileViewportUpdate(); progressUpdateStatus(); }
  });
  window.addEventListener("storage", event => {
    if (event.key !== STORAGE || event.newValue === progressStorage.raw) return;
    progressStorage.conflict = true;
    progressUpdateStatus();
  });
}
