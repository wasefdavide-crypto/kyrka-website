const { test } = require("node:test");
const assert = require("node:assert/strict");
const calendar = require("./coptic-calendar.js");

test("Coptic dates include the leap day and the new year", () => {
  assert.deepEqual(calendar.dateParts(new Date(2023, 8, 11, 12)), { month: 13, day: 6 });
  assert.deepEqual(calendar.dateParts(new Date(2024, 8, 11, 12)), { month: 1, day: 1 });
});

test("available commemorations follow the selected Coptic date", () => {
  assert.deepEqual(calendar.entriesFor(new Date(2026, 11, 26, 12)), [
    ["lukeTitle", "lukeText"], ["elijahTitle", "elijahText"]
  ]);
  assert.deepEqual(calendar.entriesFor(new Date(2027, 0, 30, 12)), [["antonyTitle", "antonyText"]]);
  assert.deepEqual(calendar.entriesFor(new Date(2026, 11, 27, 12)), []);
});
