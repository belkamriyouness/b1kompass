const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const B1 = require("../site/core");

test("every demo task has a local page and a correction", () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync("site/data.js", "utf8"), { window });
  const { items } = window.CATALOG;
  assert.deepEqual(Array.from(items, (i) => i.module), [
    "lesen", "horen", "schreiben", "sprechen",
  ]);
  for (const item of items) {
    assert.ok(fs.existsSync("site/" + item.pages[0].image));
    if (item.key) {
      const count = item.parts[0].questions[1];
      assert.equal(B1.score(item.key, item.key).correct, count);
    } else {
      const models = window.WRITING_EXAMPLES[item.id] || window.SPEAKING_EXAMPLES[item.id];
      assert.ok(B1.words(models[0]) > 20);
    }
  }
  assert.ok(fs.statSync("site/demo.mp3").size > 10000);
});
