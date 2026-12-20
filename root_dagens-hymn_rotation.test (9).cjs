const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const bundle = fs.readFileSync(path.join(__dirname, "assets/routes-BALvZEf9.js"), "utf8");
const start = bundle.indexOf("var J=[");
const end = bundle.indexOf(",Y={", start);
assert.ok(start >= 0 && end > start, "Hymnbiblioteket hittades inte");
const hymns = vm.runInNewContext(`${bundle.slice(start, end)}; J`);
const rotation = bundle.match(/function Se\(e\)\{[^}]+\}/);
assert.ok(rotation, "Datumrotationen hittades inte");
const pick = vm.runInNewContext(`const J = ${JSON.stringify(hymns)}; ${rotation[0]}; Se`);
const hymnDate = bundle.match(/function ye\(e=new Date\)\{return new Intl\.DateTimeFormat\(`en-CA`,\{[^}]+\}\)\.format\(e\)\}/);
assert.ok(hymnDate, "Hymnify-datumfunktionen hittades inte");
const dateKey = time => new Date(time).toISOString().slice(0, 10);
const day = 86400000;

test("dagens förslag roterar genom hela hymnbiblioteket innan det upprepas", () => {
  const startDate = Date.UTC(2026, 0, 1);
  const chosen = hymns.map((_, index) => pick(dateKey(startDate + index * day)).id);
  assert.equal(new Set(hymns.map(hymn => hymn.id)).size, hymns.length);
  assert.deepEqual(new Set(chosen), new Set(hymns.map(hymn => hymn.id)));
  assert.equal(pick(dateKey(startDate)).id, pick(dateKey(startDate + hymns.length * day)).id);
});

test("samma datum ger samma hymn och intilliggande datum ger olika hymner", () => {
  for (const date of ["2025-12-31", "2026-12-18", "2028-02-29"]) {
    const time = Date.parse(`${date}T00:00:00Z`);
    assert.equal(pick(date).id, pick(date).id);
    assert.notEqual(pick(date).id, pick(dateKey(time + day)).id);
  }
});

test("dagens hymn använder enhetens tidszon även vid datumgränsen", () => {
  process.env.TZ = "America/Los_Angeles";
  const getHymnDate = vm.runInNewContext(`${hymnDate[0]}; ye`);
  const nearUtcMidnight = new Date("2026-01-01T00:30:00Z");
  assert.equal(getHymnDate(nearUtcMidnight), "2025-12-31");
  assert.doesNotMatch(hymnDate[0], /timeZone:/);
});
