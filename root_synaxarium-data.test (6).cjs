const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

global.window = {};
require("./synaxarium-data.js");
require("./synaxarium-data-sv.js");
const original = window.COPTIC_SYNAXARIUM;
const translated = window.COPTIC_SYNAXARIUM_SV;

test("alla datum och synaxarieposter har en svensk rubrik", () => {
  assert.deepEqual(Object.keys(translated), Object.keys(original));
  for (const [date, entries] of Object.entries(original)) {
    assert.equal(translated[date].length, entries.length, date);
    for (const title of translated[date]) {
      assert.equal(typeof title, "string", date);
      assert.ok(title.trim(), date);
      assert.doesNotMatch(title, /\b(?:the|and|of|martyrdom|departure|saint|church|feast|bishop|monastery|council|commemoration|consecration|pope)\b/i, date);
    }
  }
});

test("kalenderns datum under en skottårscykel finns i den svenska datan", () => {
  const html = fs.readFileSync(`${__dirname}/index.html`, "utf8");
  const start = html.indexOf("const copticMonthNames = ");
  const end = html.indexOf("let copticDate = ", start);
  assert.ok(start >= 0 && end > start, "Kalenderfunktionen hittades inte");
  const calendar = vm.runInNewContext(`${html.slice(start, end)}; copticDateOf`);
  const seen = new Set();
  for (let time = Date.UTC(2024, 0, 1); time < Date.UTC(2028, 0, 1); time += 86400000) {
    const date = calendar(new Date(time));
    const key = `${date.day} ${date.monthName}`;
    assert.ok(Array.isArray(translated[key]) && translated[key].length, key);
    seen.add(key);
  }
  assert.equal(seen.size, 366);
});
