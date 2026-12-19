"use strict";
/* unlock-sec Tier 0. Static, no dependencies. Progress in localStorage.
   Completion = lessons 20% + quizzes 50% + games 30%.
   Tier 1 unlocks only at exactly 100%: every lesson done and every
   quiz/game best score perfect. Retakes keep the best score. */
const KEY = "unlock-sec-v1";
const GATE = 100;

const LESSONS = [
  { id: "powershell", title: "PowerShell basics", xp: 40,
    blurb: "Open PowerShell and use Get-Help, Get-Location, cd, Get-ChildItem, New-Item, Get-Content, Get-ComputerInfo and ipconfig /all.",
    href: "tiers/00-beginner/powershell/basics.md" },
  { id: "features", title: "Browser features", xp: 40,
    blurb: "Profiles, containers, tracker blocking, encrypted DNS, cookies, permissions, tabs, shortcuts, DevTools and Manifest V3.",
    href: "tiers/00-beginner/browsers/features.md" },
  { id: "browsers", title: "Recommended browsers", xp: 40,
    blurb: "Firefox / LibreWolf, Brave, Edge and Vivaldi compared: privacy defaults, trade-offs, and who each one suits.",
    href: "tiers/00-beginner/browsers/recommended.md" },
];

const QUIZZES = [
  { id: "q-powershell", title: "Quiz: PowerShell", xp: 100, questions: [
    ["You meet a command you do not know. First move?", ["Run it and see", "Get-Help <command>", "Restart the PC", "Open it as administrator"], 1, "Get-Help prints the built-in instructions. Read help first."],
    ["Which command shows the folder you are currently in?", ["Get-ChildItem", "Set-Location", "Get-Location", "Get-Content"], 2, "Get-Location (alias pwd) prints your current folder."],
    ["What does cd .. do?", ["Goes home", "Goes one folder up", "Lists files", "Deletes a folder"], 1, ".. means the folder one level up."],
    ["Which lists files and folders in the current folder?", ["Get-ChildItem", "New-Item", "ipconfig /all", "Get-ComputerInfo"], 0, "Get-ChildItem, aliases ls and dir."],
    ["Create an empty text file called notes.txt:", ["Get-Content notes.txt", "New-Item -Name notes.txt -ItemType File", "cd notes.txt", "Get-Help notes.txt"], 1, "-Name is the name, -ItemType File says create a file."],
    ["Get-Content notes.txt does what?", ["Opens an editor", "Deletes the file", "Prints the text in the window", "Renames it"], 2, "It prints contents and changes nothing. Empty file prints nothing."],
    ["In Get-Command Get-*, the * means:", ["Multiply", "Any text (wildcard)", "Administrator only", "Hidden files"], 1, "The wildcard matches any text, so it finds commands starting Get-."],
    ["Which shows your IPv4 address, gateway and DNS servers?", ["Get-ComputerInfo", "Get-Location", "ipconfig /all", "Get-Help ipconfig"], 2, "ipconfig /all shows network adapter details. Do not post it all publicly."],
    ["Default Gateway is usually:", ["Your browser", "Your router, the door to the internet", "Your password", "A DNS name"], 1, "Traffic leaves your PC through the gateway, usually the router."],
    ["Do Tier 0 commands need administrator rights?", ["Yes, always", "Only ipconfig", "No — if asked, you opened the admin version", "Only on laptops"], 2, "Nothing in Tier 0 needs admin. Close it and open normal PowerShell."],
    ["You type Get-Loc and press Tab. PowerShell:", ["Deletes the line", "Completes the command name for you", "Runs it as administrator", "Opens File Explorer"], 1, "Tab completion finishes names. Press Tab again to cycle matches."],
    ["A command is stuck or printing forever. You press:", ["Ctrl + C to stop it", "Alt + F4", "The Windows key", "Enter repeatedly"], 0, "Ctrl + C stops the running command and returns the prompt."],
  ]},
  { id: "q-features", title: "Quiz: Browser features", xp: 100, questions: [
    ["A browser profile is:", ["A photo of you", "A separate identity with its own bookmarks, history and cookies", "A faster tab", "An extension"], 1, "Profiles keep accounts and cookies separate inside one browser."],
    ["Firefox containers mainly separate:", ["Windows", "Cookies per labelled tab group", "Downloads", "Passwords from history"], 1, "Banking and Shopping containers cannot use each other's cookies."],
    ["A tracker is:", ["A download manager", "Code from another company recording what you do across sites", "A bookmark", "A private window"], 1, "Trackers build a picture of habits, mainly for adverts."],
    ["Encrypted DNS (DoH) does what?", ["Makes you anonymous", "Sends DNS questions inside HTTPS encryption", "Blocks all adverts", "Deletes cookies"], 1, "The local network sees far less. Your DNS provider can still see questions."],
    ["Third-party cookies come from:", ["The site you are visiting", "A different company than the site you are visiting", "Windows", "Your router"], 1, "They are a classic tracking tool. Blocking them rarely breaks browsing."],
    ["A site asks for notifications you do not want. You should:", ["Allow, then ignore", "Deny unless you truly want alerts", "Allow location instead", "Install an extension"], 1, "Grant permissions on purpose, not by reflex."],
    ["Ctrl + Shift + T does what?", ["New tab", "Reopens the last closed tab", "Bookmarks the page", "Opens DevTools"], 1, "Press again for earlier closed tabs."],
    ["Ctrl + L does what?", ["Closes the tab", "Finds text", "Jumps to the address bar", "Opens a private window"], 2, "Ready to type a website or search."],
    ["A stranger tells you to paste code into the DevTools Console for free items. You:", ["Paste it quickly", "Close the tab — it is a self-XSS scam", "Paste it in a private window", "Ask for more code"], 1, "Pasting unknown code can hand over your account."],
    ["Manifest V3 in Chromium browsers:", ["Removes all extensions", "Limits powerful ways extensions watch/change traffic", "Is a browser", "Blocks DNS"], 1, "Safer in some ways, but limits advert/tracker blockers vs Firefox."],
    ["The padlock / HTTPS in the address bar means:", ["The site is honest", "The connection is encrypted — check the domain is really the right site", "No trackers", "The site is free"], 1, "HTTPS encrypts the connection. A scam site can have it too. Read the domain."],
    ["Before typing a password, the key check is:", ["The page looks right", "The domain in the address bar is exactly the real site", "There is a padlock", "The logo matches"], 1, "Logos and padlocks are easy to copy. The domain is the identity."],
  ]},
  { id: "q-browsers", title: "Quiz: Pick a browser", xp: 100, questions: [
    ["Best privacy + powerful extensions, learn properly:", ["Edge", "Firefox, then LibreWolf later", "Vivaldi", "Any download-site browser"], 1, "Firefox is not Chromium, has containers and full uBlock Origin."],
    ["Chrome-like feel with blocking built in, no setup:", ["Brave", "LibreWolf", "Edge", "Firefox"], 0, "Brave Shields block adverts/trackers by default."],
    ["Zero setup today, already on Windows:", ["Vivaldi", "Brave", "Edge, with settings tightened", "LibreWolf"], 2, "Edge is pre-installed but has the weakest privacy defaults of the four."],
    ["Customise everything, panels and workspaces:", ["Edge", "Vivaldi", "Firefox", "Brave"], 1, "Vivaldi can overwhelm beginners with options."],
    ["LibreWolf is:", ["A Chromium browser", "Firefox with privacy turned up and Mozilla telemetry removed", "An extension", "Edge without Microsoft"], 1, "Stronger defaults, occasionally breaks a site."],
    ["Telemetry means:", ["Tracker blocking", "Usage data a program sends back to its maker", "Encrypted DNS", "Tab sleeping"], 1, "Less telemetry generally means more privacy."],
    ["Download a browser only from:", ["A pop-up", "A random download site", "The maker's official website", "An advert"], 2, "Official site only, then keep it updated."],
    ["Extension rule for beginners:", ["Install lots, just in case", "Fewer is better, official store, check permissions", "Only from pop-ups", "Never update them"], 1, "Every extension is extra code with access to your browsing."],
    ["Brave trade-off to know:", ["No tracker blocking", "Extra wallet/rewards features you can ignore or disable", "Not on Windows", "No extensions at all"], 1, "Ignore or disable what you do not need."],
    ["Sensible setup after picking a daily browser:", ["Delete all others", "Keep a second as backup, apply the features checklist", "Share one password everywhere", "Turn updates off"], 1, "Backup for rare broken sites, unique passwords in a manager."],
    ["Set your chosen browser as the Windows default in:", ["The browser only", "Settings, then Apps, then Default apps", "File Explorer", "PowerShell"], 1, "Windows decides which browser opens links. Change it in Default apps."],
    ["Browser updates matter because they:", ["Add adverts", "Fix security holes attackers already know about", "Slow the PC", "Reset your settings"], 1, "Keep updates on. Check Settings, then About."],
  ]},
];

const GAMES = [
  { id: "g-match", title: "Game: Command Match", xp: 60,
    blurb: "Match each PowerShell command to what it does. 8 rounds.", kind: "match" },
  { id: "g-shortcut", title: "Game: Shortcut Sprint", xp: 60,
    blurb: "Pick the right Windows browser shortcut. 8 rounds.", kind: "shortcut" },
  { id: "g-scenario", title: "Game: Safe or Scam?", xp: 60,
    blurb: "Real beginner situations. Pick the safe move. 8 rounds.", kind: "scenario" },
];

const MATCH = [
  ["Get-Help Get-Location", "Read instructions for a command"],
  ["pwd", "Show current folder"],
  ["cd ~", "Go to your home folder"],
  ["Get-ChildItem *.txt", "List only text files here"],
  ["New-Item -Name practice -ItemType Directory", "Create a folder called practice"],
  ["Get-Content notes.txt", "Print a text file"],
  ["Get-ComputerInfo", "Show facts about your PC"],
  ["ipconfig /all", "Show network connection details"],
];
const SHORTCUTS = [
  ["Open a new tab", "Ctrl + T"], ["Reopen last closed tab", "Ctrl + Shift + T"],
  ["Jump to the address bar", "Ctrl + L"], ["Open DevTools", "Ctrl + Shift + I"],
  ["Bookmark this page", "Ctrl + D"], ["Find text on the page", "Ctrl + F"],
  ["Close current tab", "Ctrl + W"], ["Next tab", "Ctrl + Tab"],
];
const SCENARIOS = [
  ["A site says: paste this code in DevTools for free followers.", ["Paste it", "Close the tab", "Paste it privately"], 1, "Self-XSS scam. Pasting can hand over your account."],
  ["A random news site asks for notifications.", ["Allow", "Deny", "Allow location too"], 1, "Deny unless you truly want alerts."],
  ["You need a browser. A pop-up offers a fast download.", ["Use the pop-up", "Use the maker's official website", "Use any download site"], 1, "Official website only."],
  ["PowerShell asks for administrator permission in Tier 0.", ["Approve it", "Close it, open normal PowerShell", "Restart"], 1, "Tier 0 needs no admin rights."],
  ["A shopping site breaks with Strict tracking protection.", ["Turn protection off everywhere", "Lower it for that site only", "Delete the browser"], 1, "Per-site fix, keep protection elsewhere."],
  ["An extension wants to read all data on all websites, for a simple timer.", ["Install it", "Skip it — permissions do not fit", "Install two"], 1, "Check permissions before installing."],
  ["You want banking cookies kept apart from shopping.", ["Same tab", "Firefox container or separate profile", "Private window only"], 1, "Containers/profiles separate cookies."],
  ["Before posting ipconfig /all publicly, you should:", ["Post it all", "Check it first — it identifies your setup", "Add your password"], 1, "Useful for troubleshooting, check before sharing."],
];

const RANKS = ["Beginner","Amateur","Novice","Apprentice","Junior","Operator","Technician","Analyst","Specialist","Practitioner","Professional","Senior","Lead","Engineer","Architect","Consultant","Investigator","Hunter","Defender","Adversary","Strategist","Principal","Distinguished","Expert","Master"];

/* core:start */
/* Exact progression: integer units out of 3600, never rounded percentages.
   Lessons 720 units (20%), quizzes 1800 (50%), games 1080 (30%). */
const TOTAL_UNITS = 3600;
function catalogTotals() {
  const t = {};
  for (const q of QUIZZES) t[q.id] = q.questions.length;
  for (const g of GAMES) t[g.id] = 8;
  return t;
}
function sanitizeState(raw) {
  const out = { lessons: {}, best: {} };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const l of LESSONS) if (raw.lessons && raw.lessons[l.id] === true) out.lessons[l.id] = true;
  const totals = catalogTotals();
  for (const id of Object.keys(totals)) {
    const total = totals[id], v = raw.best && raw.best[id];
    let score = null;
    if (v && typeof v === "object" && Number.isInteger(v.score)) score = v.score;
    else if (typeof v === "number" && Number.isFinite(v)) score = Math.round(Math.min(1, Math.max(0, v)) * total); // migrate old fraction
    if (score !== null && score > 0) out.best[id] = { score: Math.min(total, score), total };
  }
  return out;
}
function bestEntry(st, id) { return st.best[id] || { score: 0, total: catalogTotals()[id] || 1 }; }
function isPerfect(st, id) { const b = bestEntry(st, id); return b.total > 0 && b.score >= b.total; }
function recordBest(st, id, score, total) {
  const cur = bestEntry(st, id);
  if (score * cur.total > cur.score * total) { st.best[id] = { score, total }; return true; }
  return false;
}
function progressUnits(st) {
  let units = LESSONS.filter(l => st.lessons[l.id]).length * 240;
  for (const q of QUIZZES) units += bestEntry(st, q.id).score * 50;   // 600 per quiz / 12
  for (const g of GAMES) units += bestEntry(st, g.id).score * 45;     // 360 per game / 8
  return units;
}
function isUnlocked(st) {
  return LESSONS.every(l => st.lessons[l.id] === true)
    && QUIZZES.every(q => isPerfect(st, q.id))
    && GAMES.every(g => isPerfect(st, g.id));
}
function sectionFractions(st) {
  const frac = items => items.reduce((sum, it) => { const b = bestEntry(st, it.id); return sum + b.score / b.total; }, 0) / items.length;
  return {
    lessons: LESSONS.filter(l => st.lessons[l.id]).length / LESSONS.length,
    quizzes: frac(QUIZZES), games: frac(GAMES),
  };
}
/* core:end */

let storageError = "";
let state = load();
function load() {
  let rawText;
  try { rawText = localStorage.getItem(KEY); }
  catch { storageError = "Progress cannot be read in this browser session, so it may not be saved. Check private browsing or site-data settings."; return { lessons: {}, best: {} }; }
  if (!rawText) return { lessons: {}, best: {} };
  try { return sanitizeState(JSON.parse(rawText)); }
  catch {
    storageError = "Saved progress was damaged and could not be read. Starting fresh here; the damaged copy was kept aside where possible.";
    try { localStorage.setItem(KEY + "-damaged-backup", rawText); } catch { /* nothing else recoverable */ }
    return { lessons: {}, best: {} };
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); if (storageError.startsWith("Progress could not be saved")) storageError = ""; return true; }
  catch {
    storageError = "Progress could not be saved in this browser. It will work until you close the tab, but may be lost after that. Check private browsing or site-data settings.";
    showStorageError();
    return false;
  }
}
function showStorageError() {
  const el = document.getElementById("storageMsg");
  if (!el) return;
  el.hidden = !storageError;
  el.textContent = storageError;
}
const scrollOpts = block => ({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block });
function best(id) { const b = bestEntry(state, id); return b.score / b.total; }
function record(id, score, total) { if (recordBest(state, id, score, total)) save(); }
function completion() { return progressUnits(state) / 36; } // display only; gate uses isUnlocked()
function parts() { return sectionFractions(state); }
function xp() {
  let total = LESSONS.filter(l => state.lessons[l.id]).reduce((s, l) => s + l.xp, 0);
  for (const it of [...QUIZZES, ...GAMES]) { const b = bestEntry(state, it.id); total += Math.round(b.score * it.xp / b.total); }
  return Math.min(600, total);
}
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function render() {
  const pct = completion();
  const unlocked = isUnlocked(state);
  showStorageError();
  const part = parts();
  const pctText = (unlocked ? "100" : Math.min(99.9, Math.round(pct * 10) / 10).toFixed(1).replace(/\.0$/, "")) + "%";
  $("pct").textContent = pctText;
  $("headerPct").textContent = pctText;
  $("sidePct").textContent = pctText;
  $("barFill").style.width = pct + "%";
  $("barWrap").setAttribute("aria-valuenow", String(Math.round(pct)));
  $("barWrap").setAttribute("aria-valuetext", pctText + " of Tier 0 done");
  $("bdLessons").textContent = LESSONS.filter(l => state.lessons[l.id]).length + " of " + LESSONS.length + " completed";
  $("bdQuizzes").textContent = Math.round(part.quizzes * 100) + "%";
  $("bdGames").textContent = Math.round(part.games * 100) + "%";
  $("xp").textContent = xp() + " / 600";
    $("rank").textContent = unlocked ? "Amateur (unlocked)" : "Beginner";
  $("unlockMsg").hidden = !unlocked;
  $("gateNote").textContent = unlocked
    ? "100% reached. Tier 1 is unlocked."
    : "The unlock gate is 100%. Nothing less opens Tier 1.";

  const firstLesson = LESSONS.findIndex(l => !state.lessons[l.id]);
  const firstQuiz = QUIZZES.findIndex(q => !isPerfect(state, q.id));
  const firstGame = GAMES.findIndex(g => !isPerfect(state, g.id));
  $("nextLine").innerHTML = unlocked
    ? "Tier 1 is unlocked. Its content is still being built."
    : firstLesson >= 0 ? `Next step: <a href="#lessons">lesson ${firstLesson + 1}, ${esc(LESSONS[firstLesson].title)}</a>.`
    : firstQuiz >= 0 ? `Lessons done. Next step: <a href="#quizzes">${esc(QUIZZES[firstQuiz].title.toLowerCase())}</a>.`
    : `Nearly there. Next step: <a href="#games">${esc(GAMES[firstGame].title.toLowerCase())}</a>.`;

  const navState = (done, text) =>
    `<span class="nav-state${done ? " done" : ""}">${done ? "Done" : text}</span>`;
  $("navLessons").innerHTML = LESSONS.map(l =>
    `<li><a href="#lessons" data-nav-read="${l.id}"><span>${esc(l.title)}</span>${navState(!!state.lessons[l.id], "")}</a></li>`).join("");
  $("navQuizzes").innerHTML = QUIZZES.map(q => {
    const b = best(q.id);
    return `<li><a href="#quizzes" data-nav-quiz="${q.id}"><span>${esc(q.title.replace(/^Quiz: /, ""))}</span>${navState(isPerfect(state, q.id), b ? Math.round(b * 100) + "%" : "")}</a></li>`;
  }).join("");
  $("navGames").innerHTML = GAMES.map(g => {
    const b = best(g.id);
    return `<li><a href="#games" data-nav-game="${g.id}"><span>${esc(g.title.replace(/^Game: /, ""))}</span>${navState(isPerfect(state, g.id), b ? Math.round(b * 100) + "%" : "")}</a></li>`;
  }).join("");
  document.querySelectorAll("[data-nav-read]").forEach(a => a.onclick = () => {
    closeNav(); openLesson(LESSONS.find(l => l.id === a.dataset.navRead));
  });
  document.querySelectorAll("[data-nav-quiz]").forEach(a => a.onclick = () => {
    closeNav(); runQuiz(QUIZZES.find(q => q.id === a.dataset.navQuiz));
  });
  document.querySelectorAll("[data-nav-game]").forEach(a => a.onclick = () => {
    closeNav(); runGame(GAMES.find(g => g.id === a.dataset.navGame));
  });

  $("lessonGrid").innerHTML = LESSONS.map((l, i) => {
    const done = !!state.lessons[l.id];
    return `<div class="item">
      <h3>${i + 1}. ${esc(l.title)}</h3>
      <p>${esc(l.blurb)}</p>
      <p class="status">${done ? '<span class="done">Completed</span>' : '<span class="todo">Not completed yet</span>'} · ${l.xp} XP</p>
      <div class="item-actions">
        <button class="btn${done ? "" : " primary"}" type="button" data-read="${l.id}">${done ? "Read again" : "Read guide"}</button>
      </div>
    </div>`;
  }).join("");
  document.querySelectorAll("[data-read]").forEach(b => b.onclick = () =>
    openLesson(LESSONS.find(l => l.id === b.dataset.read)));

  const item = (it, i, label, action, blurb) => {
    const b = best(it.id), perfect = isPerfect(state, it.id);
    return `<div class="item">
      <h3>${i + 1}. ${esc(it.title.replace(/^(Quiz|Game): /, ""))}</h3>
      <p>${esc(blurb)}</p>
      <p class="status">${perfect ? '<span class="done">Perfect score</span>' : b ? "Best score " + Math.round(b * 100) + "%" : '<span class="todo">Not played yet</span>'} · ${it.xp} XP</p>
      <div class="item-actions">
        <button class="btn${perfect ? "" : " primary"}" type="button" data-${action}="${it.id}">${b ? "Retake" : label}</button>
      </div>
    </div>`;
  };
  $("quizGrid").innerHTML = QUIZZES.map((q, i) =>
    item(q, i, "Start quiz", "quiz", q.questions.length + " questions. You need 100% for the gate.")).join("");
  $("gameGrid").innerHTML = GAMES.map((g, i) => item(g, i, "Play", "game", g.blurb)).join("");
  document.querySelectorAll("[data-quiz]").forEach(b => b.onclick = () => runQuiz(QUIZZES.find(q => q.id === b.dataset.quiz)));
  document.querySelectorAll("[data-game]").forEach(b => b.onclick = () => runGame(GAMES.find(g => g.id === b.dataset.game)));

  $("tierList").innerHTML = RANKS.map((r, i) => {
    const open = i === 0 || (i === 1 && unlocked);
    const label = i === 0 ? "Playable now" : i === 1 ? (unlocked ? "Unlocked, being built" : "Locked, needs 100%") : "Planned";
    return `<tr class="${open ? "" : "locked"}"><td>Tier ${i}</td><td>${r}</td><td>${label}</td></tr>`;
  }).join("");
}

/* Lesson reader: fetch the guide Markdown and render it in the page, so
   readers never land on a raw .md file. Small safe renderer: escape first,
   then headings, lists, tables, code fences, quotes, bold, code, links. */
function inlineMd(t, lesson) {
  return esc(t)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
      if (/^https?:/.test(href)) return `<a href="${href}" rel="noopener">${label}</a>`;
      if (!lesson) return label;
      const resolved = new URL(href, "https://unlock-sec.invalid/" + lesson.href).pathname.slice(1);
      const target = LESSONS.find(l => l.href === resolved);
      if (target) return `<a href="#lessons" data-open-lesson="${target.id}">${label}</a>`;
      if (resolved === "tiers/00-beginner/README.md") return `<a href="#overview">${label}</a>`;
      return `<a href="https://github.com/Logicnd/unlock-sec/blob/main/${resolved}" rel="noopener">${label}</a>`;
    });
}
function taskItem(text, lesson) {
  const m = text.match(/^\[( |x|X)\] (.*)$/);
  if (!m) return inlineMd(text, lesson);
  return `<input type="checkbox" disabled${m[1].toLowerCase() === "x" ? " checked" : ""} aria-label="Checklist item">${inlineMd(m[2], lesson)}`;
}
function renderMd(md, lesson) {
  const lines = md.replace(/\r/g, "").split("\n");
  let html = "", i = 0;
  const isTableRow = l => /^\s*\|.*\|\s*$/.test(l);
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      html += "<pre><code>" + esc(buf.join("\n")) + "</code></pre>";
    } else if (/^#{1,3} /.test(line)) {
      const level = Math.min(4, line.match(/^#+/)[0].length + 1);
      html += `<h${level}>${inlineMd(line.slice(line.match(/^#+/)[0].length + 1), lesson)}</h${level}>`; i++;
    } else if (isTableRow(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const cells = l => l.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
      html += '<div class="table-scroll" tabindex="0" role="region" aria-label="Guide table"><table><thead><tr>' + cells(line).map(c => `<th>${inlineMd(c, lesson)}</th>`).join("") + "</tr></thead><tbody>";
      i += 2;
      while (i < lines.length && isTableRow(lines[i])) {
        html += "<tr>" + cells(lines[i]).map(c => `<td>${inlineMd(c, lesson)}</td>`).join("") + "</tr>"; i++;
      }
      html += "</tbody></table></div>";
    } else if (/^\s*[-*] /.test(line)) {
      html += "<ul>";
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) { const rawItem = lines[i++].replace(/^\s*[-*] /, ""); html += `<li${/^\[( |x|X)\] /.test(rawItem) ? ' class="task"' : ""}>${taskItem(rawItem, lesson)}</li>`; }
      html += "</ul>";
    } else if (/^\s*\d+\. /.test(line)) {
      html += "<ol>";
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) html += `<li>${inlineMd(lines[i++].replace(/^\s*\d+\. /, ""), lesson)}</li>`;
      html += "</ol>";
    } else if (/^> /.test(line)) {
      const buf = [];
      while (i < lines.length && /^> ?/.test(lines[i])) buf.push(lines[i++].replace(/^> ?/, ""));
      html += `<blockquote>${inlineMd(buf.join(" "), lesson)}</blockquote>`;
    } else if (/^---+$/.test(line.trim())) {
      html += "<hr>"; i++;
    } else if (!line.trim()) {
      i++;
    } else {
      const buf = [line.trim()]; i++;
      while (i < lines.length && lines[i].trim() && !/^(#{1,3} |```|\s*[-*] |\s*\d+\. |> )/.test(lines[i]) && !isTableRow(lines[i])) buf.push(lines[i++].trim());
      html += `<p>${inlineMd(buf.join(" "), lesson)}</p>`;
    }
  }
  return html;
}
async function openLesson(lesson) {
  const reader = $("reader");
  reader.hidden = false;
  reader.innerHTML = `<div class="reader-bar"><strong>${esc(lesson.title)}</strong>
    <span class="actions"><button class="btn small" type="button" id="readerClose">Close</button></span></div>
    <p class="reader-loading" role="status">Loading guide…</p>`;
  $("readerClose").onclick = () => { reader.hidden = true; };
  reader.scrollIntoView(scrollOpts("start"));
  try {
    const res = await fetch(lesson.href);
    if (!res.ok) throw new Error(res.status);
    const md = await res.text();
    const done = !!state.lessons[lesson.id];
    reader.innerHTML = `<div class="reader-bar"><strong>${esc(lesson.title)}</strong>
      <span class="actions">
        <button class="btn small${done ? "" : " primary"}" type="button" id="readerDone" ${done ? "disabled" : ""}>${done ? "Lesson complete" : "Complete lesson"}</button>
        <button class="btn small" type="button" id="readerClose">Close</button>
      </span></div>
      <p class="small" id="readerMsg" role="status">${done ? "This lesson is complete. You do not need to reread it. Resetting progress is the only way to clear it." : "When you have finished reading, use Complete lesson. Completion cannot be undone except by resetting all progress."}</p>
      <div class="reader-body">${renderMd(md, lesson)}</div>`;
    $("readerClose").onclick = () => { reader.hidden = true; };
    reader.querySelectorAll("[data-open-lesson]").forEach(a => a.onclick = () =>
      openLesson(LESSONS.find(l => l.id === a.dataset.openLesson)));
    $("readerDone").onclick = () => {
      if (state.lessons[lesson.id]) return;
      state.lessons[lesson.id] = true;
      const saved = save(); render();
      const btn = $("readerDone");
      if (btn) { btn.disabled = true; btn.textContent = "Lesson complete"; btn.classList.remove("primary"); }
      const msg = $("readerMsg");
      if (msg) msg.textContent = saved
        ? "Lesson complete and saved on this device."
        : "Lesson complete for this session, but progress could not be saved in this browser.";
    };
  } catch {
    reader.innerHTML = `<div class="reader-bar"><strong>${esc(lesson.title)}</strong>
      <span class="actions"><button class="btn small" type="button" id="readerClose">Close</button></span></div>
      <p class="reader-loading" role="alert">The guide could not load here, so this lesson cannot be completed yet. <a href="https://github.com/Logicnd/unlock-sec/blob/main/${lesson.href}">Read it on GitHub instead</a>.</p>`;
    $("readerClose").onclick = () => { reader.hidden = true; };
  }
}

function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* Generic round runner: rounds = [{prompt, options[], answer, why}] */
function runRounds(panel, title, id, rounds) {
  panel.hidden = false;
  let i = 0, score = 0;
  const show = () => {
    if (i >= rounds.length) {
      const frac = score / rounds.length;
      record(id, score, rounds.length); render();
      const perfect = score === rounds.length;
      panel.innerHTML = `<div role="status"><p class="result-score">${esc(title)}</p>
        <h3 tabindex="-1" id="resultTitle">${score} of ${rounds.length} — ${Math.round(frac * 100)}%</h3>
        <p class="result-note">${perfect ? "Perfect. That counts toward the 100% gate." : "Not perfect yet. The gate needs 100%, so retake when ready — your best score is kept."}</p>
        <div class="panel-actions">
          <button class="btn primary" type="button" id="againBtn">Play again</button>
          <button class="btn" type="button" id="closeBtn">Close</button>
        </div></div>`;
      const rt = panel.querySelector("#resultTitle"); if (rt) rt.focus({ preventScroll: true });
      $("againBtn").onclick = () => runRounds(panel, title, id, shuffle(rounds));
      $("closeBtn").onclick = () => { panel.hidden = true; };
      panel.scrollIntoView(scrollOpts("nearest"));
      return;
    }
    const r = rounds[i];
    panel.innerHTML = `<div class="panel-top">
        <span class="qmeta">${esc(title)} · ${i + 1} of ${rounds.length} · Score ${score}</span>
        <span class="qbar" aria-hidden="true"><span class="qbar-fill" style="display:block;width:${Math.round(i / rounds.length * 100)}%"></span></span>
      </div>
      <h3 tabindex="-1" id="qPrompt">${esc(r.prompt)}</h3>
      <div class="options">${r.options.map((o, n) => `<button class="option" type="button" data-n="${n}"><span class="letter" aria-hidden="true">${"ABCD"[n]}</span><span>${esc(o)}</span></button>`).join("")}</div>
      <div id="fb" aria-live="polite"></div>`;
    const promptEl = panel.querySelector("#qPrompt");
    if (i > 0 && promptEl) promptEl.focus({ preventScroll: true });
    panel.querySelectorAll(".option").forEach(btn => btn.onclick = () => {
      const n = Number(btn.dataset.n), right = n === r.answer;
      if (right) score++;
      panel.querySelectorAll(".option").forEach((b, m) => {
        b.disabled = true;
        if (m === r.answer) { b.classList.add("correct"); b.insertAdjacentHTML("beforeend", ' <span class="answer-tag">Correct answer</span>'); }
        else if (m === n) { b.classList.add("wrong"); b.insertAdjacentHTML("beforeend", ' <span class="answer-tag">Your answer</span>'); }
      });
      $("fb").innerHTML = `<div class="feedback${right ? "" : " bad"}" role="status"><strong>${right ? "Correct." : "Not quite."}</strong> ${esc(r.why || "")}</div>
        <div class="panel-actions"><button class="btn primary" type="button" id="nextBtn">${i + 1 === rounds.length ? "See result" : "Next question"}</button></div>`;
      $("nextBtn").onclick = () => { i++; show(); };
      $("nextBtn").focus();
    });
  };
  show();
  panel.scrollIntoView(scrollOpts("nearest"));
}

function runQuiz(quiz) {
  const rounds = shuffle(quiz.questions).map(([prompt, options, answer, why]) => {
    const opts = shuffle(options.map((text, n) => ({ text, right: n === answer })));
    return { prompt, options: opts.map(o => o.text), answer: opts.findIndex(o => o.right), why };
  });
  runRounds($("quizPanel"), quiz.title, quiz.id, rounds);
}

function runGame(game) {
  let rounds;
  if (game.kind === "match") {
    rounds = shuffle(MATCH).map(([cmd, meaning]) => {
      const opts = shuffle([meaning, ...shuffle(MATCH.filter(m => m[1] !== meaning)).slice(0, 3).map(m => m[1])]);
      return { prompt: "What does this do?  " + cmd, options: opts, answer: opts.indexOf(meaning), why: cmd + " — " + meaning + "." };
    });
  } else if (game.kind === "shortcut") {
    rounds = shuffle(SHORTCUTS).map(([task, keys]) => {
      const opts = shuffle([keys, ...shuffle(SHORTCUTS.filter(s => s[1] !== keys)).slice(0, 3).map(s => s[1])]);
      return { prompt: task + " — which shortcut?", options: opts, answer: opts.indexOf(keys), why: keys + " — " + task.toLowerCase() + "." };
    });
  } else {
    rounds = shuffle(SCENARIOS).map(([prompt, options, answer, why]) => ({ prompt, options, answer, why }));
  }
  runRounds($("gamePanel"), game.title, game.id, rounds);
}

$("resetBtn").onclick = () => {
  if (confirm("Reset all unlock-sec progress on this device?")) {
    state = { lessons: {}, best: {} }; save(); render();
    $("quizPanel").hidden = true; $("gamePanel").hidden = true; $("reader").hidden = true;
  }
};

/* Mobile drawer: sidebar slides over the page. Esc or the dimmed area
   closes it, focus returns to the Contents button. */
const menuBtn = $("menuBtn"), scrim = $("scrim");
function setBackgroundInert(on) {
  for (const el of [document.querySelector(".topbar"), $("main")]) {
    if (!el) continue;
    if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
  }
}
function openNav() {
  document.body.classList.add("nav-open");
  scrim.hidden = false;
  setBackgroundInert(true);
  menuBtn.setAttribute("aria-expanded", "true");
  menuBtn.setAttribute("aria-label", "Close navigation");
  $("closeBtn").focus();
}
function closeNav() {
  if (!document.body.classList.contains("nav-open")) return;
  document.body.classList.remove("nav-open");
  scrim.hidden = true;
  setBackgroundInert(false);
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Open navigation");
}
menuBtn.onclick = () => document.body.classList.contains("nav-open") ? (closeNav(), menuBtn.focus()) : openNav();
$("closeBtn").onclick = () => { closeNav(); menuBtn.focus(); };
scrim.onclick = () => { closeNav(); menuBtn.focus(); };
document.addEventListener("keydown", e => {
  if (!document.body.classList.contains("nav-open")) return;
  if (e.key === "Escape") { closeNav(); menuBtn.focus(); return; }
  if (e.key !== "Tab") return;
  const focusable = [...$("sidebar").querySelectorAll("a[href], button:not([disabled])")]
    .filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
document.querySelectorAll("[data-nav]").forEach(a => a.addEventListener("click", closeNav));

/* Mark the sidebar link for the section currently on screen. */
const navLinks = [...document.querySelectorAll("[data-nav]")];
const spy = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    navLinks.forEach(a => a.removeAttribute("aria-current"));
    const link = navLinks.find(a => a.getAttribute("href") === "#" + e.target.id);
    if (link) link.setAttribute("aria-current", "true");
  }
}, { rootMargin: "-30% 0px -60% 0px" });
["overview", "progress", "lessons", "quizzes", "games", "roadmap", "about"].forEach(id => { const el = $(id); if (el) spy.observe(el); });

render();

matchMedia("(min-width: 861px)").addEventListener("change", e => { if (e.matches) closeNav(); });
