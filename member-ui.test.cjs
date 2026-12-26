const { test } = require("node:test");
const assert = require("node:assert/strict");
const stats = require("./member-stats.js");

test("attendance distinguishes absent from not yet marked", () => {
  const members = [{ user_id: "a" }, { user_id: "b" }, { user_id: "c" }];
  const records = [{ member_id: "a", present: true }, { member_id: "b", present: false }];
  assert.deepEqual(stats.attendance(members, records), { present: 1, absent: 1, unmarked: 1, total: 3 });
});
test("attendance ignores records outside the displayed roster and handles an empty class", () => {
  assert.deepEqual(stats.attendance([], [{ member_id: "a", present: true }]), {
    present: 0, absent: 0, unmarked: 0, total: 0
  });
});
