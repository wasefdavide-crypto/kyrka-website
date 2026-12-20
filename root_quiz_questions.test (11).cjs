const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("./questions.js");
const questions = window.QUIZ_QUESTIONS;

test("varje nivå räcker till 50 olika slumpade frågor", () => {
  for (const level of ["easy", "medium", "hard", "extreme"]) {
    const group = questions.filter(question => question.level === level);
    assert.ok(group.length >= 50, `${level} har för få frågor`);
    assert.equal(new Set(group.map(question => question.id)).size, group.length);
    assert.equal(new Set(group.map(question => question.question)).size, group.length);
  }
});

test("frågorna har fyra olika svar och ett giltigt facit", () => {
  assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
  for (const question of questions) {
    assert.equal(question.options.length, 4, question.id);
    assert.equal(new Set(question.options).size, 4, question.id);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, question.id);
  }
});

test("frågebanken innehåller koptiska, grekiska och emojifrågor", () => {
  assert.ok(questions.some(question => /[\u2c80-\u2cff]/u.test(question.question)));
  assert.ok(questions.some(question => /[\u0370-\u03ff]/u.test(question.question)));
  assert.ok(questions.some(question => question.category === "Emoji"));
});
