// Checks questions.js. Run it after editing: node tools/check-questions.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const source = fs.readFileSync(path.join(__dirname, "..", "questions.js"), "utf8");
const { CATEGORIES, FINALS } = vm.runInNewContext(`${source}\n;({ CATEGORIES, FINALS })`);

const MIN_CATEGORIES = { dnd: 18, newyear: 4, fantasy: 8 };
const LEVELS = [100, 200, 300, 400, 500];
const problems = [];
const seenAnswers = new Map();
const seenNames = new Set();
let total = 0;

const plain = (text) => text.toLowerCase().replace(/[^a-z0-9+ ]/g, "");
const core = (answer) => plain(answer).replace(/^(who|what|where|when) (is|are|was|were) /, "").replace(/^(a|an|the) /, "").trim();

function checkClue(where, { clue, answer } = {}, maxLength) {
  if (typeof clue !== "string" || typeof answer !== "string") return problems.push(`${where}: needs clue and answer text`);
  total++;
  if (clue.length > maxLength) problems.push(`${where}: clue is ${clue.length} characters, max ${maxLength}`);
  if (!/^(Who|What|Where|When) (is|are|was|were) .+\?$/.test(answer)) problems.push(`${where}: answer must look like "What is a mimic?"`);
  if (answer.length > 60) problems.push(`${where}: answer is too long`);
  const key = core(answer);
  if (` ${plain(clue)} `.includes(` ${key} `)) problems.push(`${where}: the clue gives away "${key}"`);
  if (seenAnswers.has(key)) problems.push(`${where}: "${key}" is already the answer at ${seenAnswers.get(key)}`);
  seenAnswers.set(key, where);
}

for (const [group, min] of Object.entries(MIN_CATEGORIES)) {
  const count = CATEGORIES.filter((c) => c.group === group).length;
  if (count < min) problems.push(`group "${group}" has ${count} categories, needs ${min}`);
}
for (const category of CATEGORIES) {
  const { name, group, clues } = category;
  if (!(group in MIN_CATEGORIES)) problems.push(`${name}: unknown group "${group}"`);
  if (name.length > 20) problems.push(`${name}: name is over 20 characters`);
  if (seenNames.has(name)) problems.push(`${name}: duplicate name`);
  seenNames.add(name);
  for (const level of LEVELS) {
    const list = clues[level] || [];
    if (list.length < 2) problems.push(`${name} ${level}: needs at least 2 clues`);
    list.forEach((item, i) => checkClue(`${name} ${level} #${i + 1}`, item, 140));
  }
}
if (FINALS.length < 25) problems.push(`only ${FINALS.length} finals, needs 25`);
FINALS.forEach((item, i) => {
  if (!item.category || item.category.length > 30) problems.push(`final #${i + 1}: needs a category of 30 characters or fewer`);
  checkClue(`final #${i + 1}`, item, 180);
});

console.log(`${CATEGORIES.length} categories, ${FINALS.length} finals, ${total} clues`);
if (problems.length) {
  console.log(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log("All good.");
}
