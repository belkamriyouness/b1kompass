const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const B1 = require("../site/core");
test("answer comparison distinguishes unanswered and wrong answers", () => {
  assert.deepEqual(
    B1.score({ 1: "Richtig", 2: "a" }, { 1: "Richtig", 2: "b", 3: "Falsch" }),
    { correct: 1, answered: 2, total: 3 },
  );
});
test("progress backup preserves drafts, answers, notes and page", () => {
  const s = B1.empty();
  s.lastId = "neu-01-schreiben";
  s.items[s.lastId] = {
    status: "active",
    page: 2,
    part: 3,
    elapsed: 133,
    drafts: { 3: "Sehr geehrte Frau Müller,\nleider bin ich krank." },
    answers: { 1: "Richtig" },
    checks: { 3: true },
    notes: "Nächste Woche üben",
    updated: "2026-12-17T12:00:00Z",
  };
  assert.deepEqual(B1.validate(JSON.parse(JSON.stringify(s))), s);
});
test("invalid backup data is rejected and unsafe fields ignored", () => {
  assert.throws(() => B1.validate({ items: [] }));
  const s = B1.validate(
    JSON.parse(
      '{"version":1,"items":{"__proto__":{"status":"done"},"x":{"status":"bad","page":-9,"part":99,"elapsed":-1,"drafts":{"__proto__":"x","1":"hello"}}}}',
    ),
  );
  assert.equal(Object.hasOwn(s.items, "__proto__"), false);
  assert.equal(s.items.x.page, 0);
  assert.equal(s.items.x.status, "new");
  assert.equal(s.items.x.elapsed, 0);
  assert.equal(s.items.x.drafts[1], "hello");
});
test("word counter handles German characters and line breaks", () => {
  assert.equal(B1.words("  Grüße aus Marokko!\nWie geht es dir? "), 7);
  assert.equal(B1.words(" \n "), 0);
});
