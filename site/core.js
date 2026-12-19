(function (root) {
  const KEY = "b1kompass-demo-v1";
  function empty() {
    return { version: 1, items: {}, lastId: null, guideChecks: {} };
  }
  function validate(value) {
    if (
      !value ||
      value.version !== 1 ||
      typeof value.items !== "object" ||
      Array.isArray(value.items) ||
      value.items === null
    )
      throw new Error("Keine gültige Sicherung für B1 Kompass.");
    const out = empty();
    out.lastId = typeof value.lastId === "string" ? value.lastId : null;
    for (const [id, s] of Object.entries(value.items)) {
      if (
        !s ||
        typeof s !== "object" ||
        ["__proto__", "constructor", "prototype"].includes(id)
      )
        continue;
      const clean = (out.items[id] = {
        status: ["new", "active", "done"].includes(s.status) ? s.status : "new",
        page: Number.isSafeInteger(s.page) && s.page >= 0 ? s.page : 0,
        part:
          Number.isInteger(s.part) && s.part >= 1 && s.part <= 5 ? s.part : 1,
        elapsed: Number.isFinite(s.elapsed) && s.elapsed >= 0 ? s.elapsed : 0,
        updated:
          typeof s.updated === "string" &&
          Number.isFinite(Date.parse(s.updated))
            ? s.updated
            : "",
        notes: typeof s.notes === "string" ? s.notes : "",
        drafts: {},
        answers: {},
        checks: {},
      });
      if (
        s.selfChecks &&
        typeof s.selfChecks === "object" &&
        !Array.isArray(s.selfChecks)
      ) {
        clean.selfChecks = Object.fromEntries(
          Object.entries(s.selfChecks).filter(
            ([key, val]) =>
              /^[1-3]-[0-9]$/.test(key) && typeof val === "boolean",
          ),
        );
      }
      for (const k of ["drafts", "answers", "checks"]) {
        if (!s[k] || typeof s[k] !== "object" || Array.isArray(s[k])) continue;
        for (const [a, b] of Object.entries(s[k])) {
          if (!/^[1-9][0-9]?$/.test(a)) continue;
          if (k === "checks" && typeof b === "boolean" && Number(a) <= 5)
            clean.checks[a] = b;
          if (k === "drafts" && typeof b === "string" && Number(a) <= 5)
            clean.drafts[a] = b;
          if (
            k === "answers" &&
            typeof b === "string" &&
            Number(a) <= 30 &&
            /^(?:Richtig|Falsch|Ja|Nein|[a-j0])?$/.test(b)
          )
            clean.answers[a] = b;
        }
      }
      if (s.audioPositions && typeof s.audioPositions === "object")
        out.items[id].audioPositions = Object.fromEntries(
          Object.entries(s.audioPositions)
            .filter(
              ([k, v]) => /^[1-4]$/.test(k) && Number.isFinite(v) && v >= 0,
            )
            .map(([k, v]) => [k, Math.floor(v)]),
        );
      if (
        Number.isInteger(s.audioTrack) &&
        s.audioTrack >= 1 &&
        s.audioTrack <= 4
      )
        out.items[id].audioTrack = s.audioTrack;
      if (
        Number.isInteger(s.timerMinutes) &&
        s.timerMinutes >= 1 &&
        s.timerMinutes <= 180
      ) {
        out.items[id].timerMinutes = s.timerMinutes;
        if (
          Number.isInteger(s.remaining) &&
          s.remaining >= 0 &&
          s.remaining <= 60 * s.timerMinutes
        )
          out.items[id].remaining = s.remaining;
      }
    }
    out.guideChecks =
      value.guideChecks && typeof value.guideChecks === "object"
        ? Object.fromEntries(
            Object.entries(value.guideChecks).filter(
              ([k, v]) => /^[a-z0-9-]+$/.test(k) && typeof v === "boolean",
            ),
          )
        : {};
    return out;
  }
  function score(answers, key) {
    let correct = 0,
      answered = 0;
    for (const [q, a] of Object.entries(key)) {
      if (answers[q]) answered++;
      if (String(answers[q] || "").toLowerCase() === String(a).toLowerCase())
        correct++;
    }
    return { correct, answered, total: Object.keys(key).length };
  }
  function words(text) {
    return (text.trim().match(/\S+/g) || []).length;
  }
  function advanceTimer(s, seconds) {
    const spent = Math.min(s.remaining, Math.max(0, Math.floor(seconds)));
    return { elapsed: s.elapsed + spent, remaining: s.remaining - spent };
  }
  function isBackup(file) {
    return (
      /\.json$/i.test(file.name) &&
      file.size > 0 &&
      file.size <= 8 * 1024 * 1024
    );
  }
  const api = { KEY, isBackup, empty, validate, score, words, advanceTimer };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.B1 = api;
})(typeof window !== "undefined" ? window : globalThis);
