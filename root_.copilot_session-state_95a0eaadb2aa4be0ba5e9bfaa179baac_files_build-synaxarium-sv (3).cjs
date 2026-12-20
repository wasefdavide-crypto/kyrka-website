const fs = require("node:fs");
const path = require("node:path");

global.window = {};
require("/root/synaxarium-data.js");
const source = window.COPTIC_SYNAXARIUM;
const unique = [...new Set(Object.values(source).flat())];
const translated = new Map();
const dir = __dirname;

for (let part = 0; part < 3; part++) {
  const rows = JSON.parse(fs.readFileSync(path.join(dir, `synax-sv-${part}.json`), "utf8"));
  if (!Array.isArray(rows)) throw new Error(`Del ${part} är inte en lista.`);
  for (const row of rows) {
    if (!Number.isInteger(row.id) || row.id < 0 || row.id >= unique.length ||
        row.id % 3 !== part || translated.has(row.id) ||
        typeof row.sv !== "string" || !row.sv.trim()) {
      throw new Error(`Ogiltig eller duplicerad översättning i del ${part}: ${JSON.stringify(row)}`);
    }
    translated.set(row.id, row.sv.trim());
  }
}
if (translated.size !== unique.length) throw new Error(`Översatta: ${translated.size}/${unique.length}.`);
const english = /\b(?:the|and|of|martyrdom|departure|saint|church|feast|bishop|monastery|council|commemoration|consecration|pope)\b/i;
for (const [id, value] of translated) {
  if (english.test(value)) throw new Error(`Möjlig engelsk text vid ${id}: ${value}`);
}

const bySource = new Map(unique.map((text, id) => [text, translated.get(id)]));
const result = Object.fromEntries(Object.entries(source).map(([date, entries]) =>
  [date, entries.map(entry => bySource.get(entry))]
));
const notice = `/*
 * Svensk översättning av synaxariets datumregister från coptic.io:
 * https://github.com/abanobmikaeel/coptic.io
 * Registret hänvisar till https://www.copticchurch.net/synaxarium/.
 * Översättningen omfattar endast registrets korta rubriker.
 *
 * coptic.io license:
 * The MIT License (MIT)
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */\n`;
fs.writeFileSync("/root/synaxarium-data-sv.js", `${notice}window.COPTIC_SYNAXARIUM_SV = ${JSON.stringify(result, null, 2)};\n`);
console.log(`Skapade svensk data för ${Object.keys(result).length} dagar och ${translated.size} unika rubriker.`);
