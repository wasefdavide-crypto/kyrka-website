const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const elements = new Map();
for (const id of ["arabizi-input", "arabizi-output", "arabizi-status", "arabizi-run", "arabizi-copy", "arabizi-clear", "arabizi-mapping"]) {
  elements.set(id, {
    value: "",
    textContent: "",
    append() {},
    addEventListener() {},
    focus() {}
  });
}
const context = {
  window: {},
  document: {
    getElementById: id => elements.get(id),
    createElement: () => ({ append() {} })
  },
  navigator: { clipboard: { writeText: async () => {} } },
  console
};
vm.runInNewContext(fs.readFileSync(`${__dirname}/arabizi.js`, "utf8"), context);
const transliterate = context.window.ARABIZI.transliterate;

test("Franko transliteration maps common Egyptian Arabic sounds and terms", () => {
  assert.equal(transliterate("أهلاً، إزيك؟"), "Ahlana, ezik?");
  assert.equal(transliterate("حبيبي يا عيني"), "Habibi ya 3ini");
  assert.equal(transliterate("خلاص!"), "Khlas!");
  assert.equal(transliterate("غالي"), "Ghali");
  assert.equal(transliterate("الرب"), "El Rabb");
});

test("transliteration reads Arabic vowel marks and preserves line breaks", () => {
  assert.equal(transliterate("السَّلَامُ عَلَيْكُمْ\n(يا رب!)"), "Elsalamo 3alaikom\n(Ya Rabb!)");
});

test("Coptic names, saints, feasts and liturgical terms use the vocabulary", () => {
  assert.equal(transliterate("القديس مار مينا والقديسة دميانة"), "El Qiddis Mar Mina wel Qiddisa Demiana");
  assert.equal(transliterate("الأنبا شنودة رئيس المتوحدين"), "El Anba Shenouda Rais el Motawahhedin");
  assert.equal(transliterate("عيد القيامة المجيد والسنكسار"), "Eid el Qiyama el Magid wel Synaxarion");
  assert.equal(transliterate("القداس الباسيلي ورفع بخور عشية"), "El Qoddas el Basilios we Raf3 Bakhour 3Ashiya");
});

test("known terms still match when Arabic harakat are present", () => {
  assert.equal(transliterate("القدِّيس مار مينا"), "El Qiddis Mar Mina");
});

test("Dawood is recognized with common Arabic spellings", () => {
  assert.equal(transliterate("داود وداؤد"), "Dawood we Dawood");
  assert.equal(transliterate("النبي داود"), "El Nabi Dawood");
});
