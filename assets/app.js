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

let state = load();
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { lessons: {}, best: {} }; }
  catch { return { lessons: {}, best: {} }; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
function best(id) { return state.best[id] || 0; } // 0..1
function record(id, frac) { if (frac > best(id)) { state.best[id] = frac; save(); } }

function completion() {
  const lessonFrac = LESSONS.filter(l => state.lessons[l.id]).length / LESSONS.length;
  const quizFrac = QUIZZES.reduce((s, q) => s + best(q.id), 0) / QUIZZES.length;
  const gameFrac = GAMES.reduce((s, g) => s + best(g.id), 0) / GAMES.length;
  return Math.round((lessonFrac * 20 + quizFrac * 50 + gameFrac * 30) * 10) / 10;
}
function xp() {
  let total = LESSONS.filter(l => state.lessons[l.id]).reduce((s, l) => s + l.xp, 0);
  total += QUIZZES.reduce((s, q) => s + Math.round(best(q.id) * q.xp), 0);
  total += GAMES.reduce((s, g) => s + Math.round(best(g.id) * g.xp), 0);
  return total;
}
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function render() {
  const pct = completion();
  $("pct").textContent = (Number.isInteger(pct) ? pct : pct.toFixed(1)) + "%";
  $("barFill").style.width = pct + "%";
  $("barWrap").setAttribute("aria-valuenow", String(Math.round(pct)));
  $("xp").textContent = xp();
  $("rank").textContent = pct >= GATE ? "Amateur (unlocked)" : "Beginner";
  $("unlockMsg").hidden = pct < GATE;
  $("gateNote").textContent = pct >= GATE
    ? "100% reached. Tier 1 unlocked."
    : "Unlock gate at 100% — every lesson, quiz and game perfect. Lessons 20% · Quizzes 50% · Games 30%.";

  $("lessonGrid").innerHTML = LESSONS.map(l => {
    const done = !!state.lessons[l.id];
    return `<article class="card${done ? " done" : ""}">
      <span class="status ${done ? "ok" : "todo"}">${done ? "Done" : "Not done"} · ${l.xp} XP</span>
      <h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p>
      <a class="btn ghost" href="${l.href}">Read guide</a>
      <button class="btn" type="button" data-lesson="${l.id}">${done ? "Mark not done" : "I read it — mark done"}</button>
    </article>`;
  }).join("");
  document.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => {
    const id = b.dataset.lesson;
    state.lessons[id] = !state.lessons[id]; save(); render();
  });

  const card = (item, label, action) => {
    const b = best(item.id), perfect = b >= 1;
    return `<article class="card${perfect ? " done" : ""}">
      <span class="status ${perfect ? "ok" : "todo"}">${b ? "Best " + Math.round(b * 100) + "%" : "Not played"} · ${item.xp} XP</span>
      <h3>${esc(item.title)}</h3><p>${esc(item.blurb || (item.questions.length + " questions. 100% needed for the gate."))}</p>
      <button class="btn" type="button" data-${action}="${item.id}">${b ? "Retake" : label}</button>
    </article>`;
  };
  $("quizGrid").innerHTML = QUIZZES.map(q => card(q, "Start quiz", "quiz")).join("");
  $("gameGrid").innerHTML = GAMES.map(g => card(g, "Play", "game")).join("");
  document.querySelectorAll("[data-quiz]").forEach(b => b.onclick = () => runQuiz(QUIZZES.find(q => q.id === b.dataset.quiz)));
  document.querySelectorAll("[data-game]").forEach(b => b.onclick = () => runGame(GAMES.find(g => g.id === b.dataset.game)));

  $("tierList").innerHTML = RANKS.map((r, i) => {
    const open = i === 0 || (i === 1 && pct >= GATE);
    const label = i === 0 ? "Playable now" : i === 1 ? (pct >= GATE ? "Unlocked — building" : "Locked — needs 100%") : "Planned";
    return `<div class="tier ${open ? "open" : "locked"}"><strong>Tier ${i}: ${r}</strong>${label}</div>`;
  }).join("");
}

function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* Generic round runner: rounds = [{prompt, options[], answer, why}] */
function runRounds(panel, title, id, rounds) {
  panel.hidden = false;
  let i = 0, score = 0;
  const show = () => {
    if (i >= rounds.length) {
      const frac = score / rounds.length;
      record(id, frac); render();
      const perfect = frac >= 1;
      panel.innerHTML = `<h3>${esc(title)} — ${score}/${rounds.length} (${Math.round(frac * 100)}%)</h3>
        <p>${perfect ? "Perfect. That counts toward the 100% gate." : "Not perfect yet. The gate needs 100%, so retake when ready — best score is kept."}</p>
        <button class="btn" type="button" id="againBtn">Play again</button>
        <button class="btn ghost" type="button" id="closeBtn">Close</button>`;
      $("againBtn").onclick = () => runRounds(panel, title, id, shuffle(rounds));
      $("closeBtn").onclick = () => { panel.hidden = true; };
      panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    const r = rounds[i];
    panel.innerHTML = `<p class="qmeta">${esc(title)} · Question ${i + 1} of ${rounds.length} · Score ${score}</p>
      <h3>${esc(r.prompt)}</h3>
      <div class="options">${r.options.map((o, n) => `<button class="option" type="button" data-n="${n}">${esc(o)}</button>`).join("")}</div>
      <div id="fb"></div>`;
    panel.querySelectorAll(".option").forEach(btn => btn.onclick = () => {
      const n = Number(btn.dataset.n), right = n === r.answer;
      if (right) score++;
      panel.querySelectorAll(".option").forEach((b, m) => {
        b.disabled = true;
        if (m === r.answer) b.classList.add("correct");
        else if (m === n) b.classList.add("wrong");
      });
      $("fb").innerHTML = `<div class="feedback${right ? "" : " bad"}"><strong>${right ? "Correct." : "Not quite."}</strong> ${esc(r.why || "")}</div>
        <button class="btn" type="button" id="nextBtn">${i + 1 === rounds.length ? "See result" : "Next"}</button>`;
      $("nextBtn").onclick = () => { i++; show(); };
      $("nextBtn").focus();
    });
  };
  show();
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
    $("quizPanel").hidden = true; $("gamePanel").hidden = true;
  }
};
render();
