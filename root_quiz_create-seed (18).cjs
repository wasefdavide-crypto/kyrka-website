const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "questions.js"), "utf8"), context, { timeout: 5000 });
const questions = context.window.QUIZ_QUESTIONS;
if (!Array.isArray(questions) || !questions.length) throw new Error("Frågebanken är tom.");
const ids = new Set();
const levels = new Set(["easy", "medium", "hard", "extreme"]);
const quote = value => `'${value.replace(/'/g, "''")}'`;
for (const q of questions) {
  if (!q || typeof q.id !== "string" || !q.id || ids.has(q.id) || !levels.has(q.level) ||
      typeof q.category !== "string" || !q.category || typeof q.question !== "string" || !q.question ||
      !Array.isArray(q.options) || q.options.length !== 4 ||
      q.options.some(option => typeof option !== "string" || !option.trim()) ||
      new Set(q.options).size !== 4 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    throw new Error(`Ogiltig eller duplicerad fråga: ${q?.id || "(utan id)"}`);
  }
  ids.add(q.id);
}
console.log("begin;");
for (const q of questions) {
  console.log(`insert into public.quiz_questions (id, level, category, question, options, answer) values (${quote(q.id)}, ${quote(q.level)}, ${quote(q.category)}, ${quote(q.question)}, ${quote(JSON.stringify(q.options))}::jsonb, ${q.answer}) on conflict (id) do update set level = excluded.level, category = excluded.category, question = excluded.question, options = excluded.options, answer = excluded.answer;`);
}
console.log("commit;");
