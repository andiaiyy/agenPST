const test = require("node:test");
const assert = require("node:assert/strict");

global.window = global;
require("../data.js");
const DATA = global.PST_HANDBOOK_DATA;
const allTopics = DATA.bagian.flatMap((b) => b.topik);

test("Lampiran 59 tidak ada lagi", () => {
  assert.equal(allTopics.some((t) => t.nomor === "59"), false);
  assert.equal(JSON.stringify(DATA).includes("Lampiran 59"), false);
});

test("totalTopik sama dengan jumlah topik", () => {
  assert.equal(DATA.meta.totalTopik, 59);
  assert.equal(DATA.meta.totalTopik, allTopics.length);
});

test("Lampiran 60 tetap bernomor 60", () => {
  const t60 = allTopics.find((t) => t.nomor === "60");
  assert.ok(t60);
  assert.equal(t60.bagianNomor, "11");
});
