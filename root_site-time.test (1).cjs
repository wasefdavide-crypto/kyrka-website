const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

process.env.TZ = "America/Los_Angeles";
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(`${__dirname}/site-time.js`, "utf8"), context);
const time = context.window.SITE_TIME;

test("date keys and formatting use the device's civil date and time zone", () => {
  const beforeSwedishMidnight = new Date("2026-12-17T23:30:00Z");
  assert.equal(time.dateKey(beforeSwedishMidnight), "2026-12-17");
  assert.equal(time.format(beforeSwedishMidnight, { hour: "2-digit", minute: "2-digit" }), "15:30");
  assert.equal(time.weekday(beforeSwedishMidnight), 4);
});

test("datetime-local values round-trip as device wall time", () => {
  for (const local of ["2026-01-15T08:30", "2026-07-15T08:30"]) {
    const instant = time.fromDateTimeLocal(local);
    assert.ok(Number.isFinite(instant?.getTime()));
    assert.equal(time.toDateTimeLocal(instant), local);
  }
  assert.equal(time.fromDateTimeLocal("2026-03-08T02:30"), null);
});

test("date-only attendance fields do not shift by device time zone", () => {
  assert.equal(time.formatDateOnly("2026-12-18", { dateStyle: "long" }), "18 december 2026");
  assert.throws(
    () => time.formatDateOnly("not-a-date", { dateStyle: "long" }),
    error => error.name === "RangeError"
  );
});
