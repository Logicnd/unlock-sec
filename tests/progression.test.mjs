import assert from "node:assert";
import fs from "node:fs";
const src = fs.readFileSync(new URL("../assets/app.js", import.meta.url), "utf8");
// Stub catalogs, then eval only the marked core block.
const LESSONS = [{id:"powershell"},{id:"features"},{id:"browsers"}];
const QUIZZES = [{id:"q-powershell",questions:Array(12)},{id:"q-features",questions:Array(12)},{id:"q-browsers",questions:Array(12)}];
const GAMES = [{id:"g-match"},{id:"g-shortcut"},{id:"g-scenario"}];
const core = src.slice(src.indexOf("/* core:start */"), src.indexOf("/* core:end */"));
const api = new Function("LESSONS","QUIZZES","GAMES", core + "; return {sanitizeState,recordBest,progressUnits,isUnlocked,isPerfect,TOTAL_UNITS};")(LESSONS,QUIZZES,GAMES);
const empty = api.sanitizeState(null);
assert.equal(api.progressUnits(empty), 0);
assert.equal(api.isUnlocked(empty), false);
// Corrupt / hostile shapes sanitise, never inflate.
assert.equal(api.progressUnits(api.sanitizeState({lessons:{powershell:"yes"},best:{"q-powershell":99,"g-match":{score:999}}})), 600+360);
assert.equal(api.progressUnits(api.sanitizeState("junk")), 0);
// Old fraction format migrates to integer scores.
const migrated = api.sanitizeState({best:{"q-powershell":11/12,"g-match":7/8}});
assert.deepEqual(migrated.best["q-powershell"], {score:11,total:12});
assert.deepEqual(migrated.best["g-match"], {score:7,total:8});
// One miss anywhere: gate stays shut, units exact, display would be 98.6%.
const nearly = api.sanitizeState({lessons:{powershell:true,features:true,browsers:true},
  best:{"q-powershell":{score:12},"q-features":{score:12},"q-browsers":{score:11},
        "g-match":{score:8},"g-shortcut":{score:8},"g-scenario":{score:8}}});
assert.equal(api.isUnlocked(nearly), false);
assert.equal(api.progressUnits(nearly), 3550);
// Perfect everything: exactly 3600 units, unlocked. No float equality involved.
const full = api.sanitizeState({lessons:{powershell:true,features:true,browsers:true},
  best:Object.fromEntries([...QUIZZES.map(q=>[q.id,{score:12}]),...GAMES.map(g=>[g.id,{score:8}])])});
assert.equal(api.progressUnits(full), api.TOTAL_UNITS);
assert.equal(api.isUnlocked(full), true);
// Retakes never lower a best score.
assert.equal(api.recordBest(full,"q-powershell",3,12), false);
assert.equal(full.best["q-powershell"].score, 12);
assert.equal(api.recordBest(nearly,"q-browsers",12,12), true);
assert.equal(api.isUnlocked(nearly), true);
// Weights: lessons 720, quizzes 1800, games 1080.
assert.equal(api.progressUnits(api.sanitizeState({lessons:{powershell:true,features:true,browsers:true}})), 720);
console.log("progression tests pass");
