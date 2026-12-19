/* All learner work stays in this browser. Exam pages are local files. */
const C = window.CATALOG,
  M = {
    lesen: { label: "Lesen", icon: "▤", minutes: 65, parts: 5 },
    horen: { label: "Hören", icon: "♫", minutes: 40, parts: 4 },
    schreiben: { label: "Schreiben", icon: "✎", minutes: 60, parts: 3 },
    sprechen: { label: "Sprechen", icon: "◉", minutes: 15, parts: 3 },
  };
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
let state = B1.empty(),
  readFailed = false,
  storageFailed = false,
  route = {},
  tab = "work",
  guideId = "schreiben-1",
  current = null,
  timerStart = null,
  timerId = null,
  lastTick = 0;
try {
  const raw = localStorage.getItem(B1.KEY);
  if (raw) state = B1.validate(JSON.parse(raw));
} catch {
  readFailed = storageFailed = true;
}
function itemState(id) {
  return (
    state.items[id] || {
      status: "new",
      page: 0,
      part: 1,
      elapsed: 0,
      drafts: {},
      answers: {},
      checks: {},
      notes: "",
      updated: "",
    }
  );
}
function persist() {
  try {
    if (readFailed) throw Error();
    localStorage.setItem(B1.KEY, JSON.stringify(state));
    if (storageFailed) $("#save-state").textContent = "";
    storageFailed = false;
  } catch {
    if (!storageFailed)
      $("#save-state").textContent =
        "Speichern fehlgeschlagen · Sicherung exportieren";
    storageFailed = true;
  }
}
function update(id, patch) {
  const s = itemState(id);
  state.items[id] = { ...s, ...patch, updated: new Date().toISOString() };
  persist();
}
function touch(item) {
  const s = itemState(item.id);
  state.lastId = item.id;
  update(item.id, { status: s.status === "new" ? "active" : s.status });
}
function toast(msg) {
  $("#toast").textContent = msg;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 3200);
}
function badge(item) {
  return `<span class="badge ${item.module}">${M[item.module].label}</span>`;
}
function statusBadge(s) {
  return `<span class="badge ${s === "done" ? "done" : "neutral"}">${{ new: "Noch offen", active: "In Arbeit", done: "Abgeschlossen" }[s]}</span>`;
}
function heading(eyebrow, title, desc, extra = "") {
  return `<div class="page-heading"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p class="subtext">${desc}</p></div>${extra}</div>`;
}
function stats() {
  const entries = Object.values(state.items);
  return {
    done: entries.filter((s) => s.status === "done").length,
    active: entries.filter((s) => s.status === "active").length,
    minutes: Math.floor(entries.reduce((a, s) => a + s.elapsed, 0) / 60),
  };
}
function resumeRow(item) {
  const s = itemState(item.id);
  return `<div class="resume-row ${item.module}"><span class="icon">${M[item.module].icon}</span><div><h3>${esc(item.title)} · ${M[item.module].label}</h3><p>${esc(item.collection)} · Seite ${Math.min(s.page + 1, item.pages.length)} von ${item.pages.length}</p></div><a class="btn small" href="#exam/${item.id}">Weiter ↗</a></div>`;
}
function home() {
  const st = stats(),
    last = C.items.find((x) => x.id === state.lastId);
  const active = C.items
    .filter((x) => itemState(x.id).status === "active")
    .sort((a, b) =>
      itemState(b.id).updated.localeCompare(itemState(a.id).updated),
    )
    .slice(0, 3);
  const date = new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
  return (
    heading(
      "GOETHE-ZERTIFIKAT B1",
      "Mein Lernplatz",
      "Wähle ein Modul oder setze deine letzte Übung fort.",
      `<div class="date-chip">◷ &nbsp; ${date}</div>`,
    ) +
    `<section class="hero"><div><div class="eyebrow">${last ? "DEIN NÄCHSTER SCHRITT" : "BEREIT FÜR DEINEN NÄCHSTEN SCHRITT?"}</div><h2>${last ? "Deine letzte Übung" : "Bereit für die erste Übung?"}</h2><p>${last ? esc(last.title) + " · " + M[last.module].label + " · Dein Stand ist gespeichert." : C.meta.uniquePractice + " Übungen aus deinen Materialien. In Ruhe lernen, Antworten prüfen und Fortschritt sehen."}</p><a class="btn gold" href="${last ? "#exam/" + last.id : "#library"}">${last ? "Weiterlernen" : "Sammlung entdecken"} <span>↗</span></a></div><div class="hero-art" aria-hidden="true"><img src="study.svg" alt=""></div></section>` +
    `<div class="section-heading"><h2>Deine vier Module</h2><a class="text-link" href="#library">Alle Übungen ansehen ↗</a></div><div class="module-grid">${Object.entries(
      M,
    )
      .map(([key, m]) => {
        const items = C.items.filter((x) => x.module === key),
          done = items.filter((x) => itemState(x.id).status === "done").length;
        return `<a class="module-card ${key}" href="#library/${key}"><span class="icon">${m.icon}</span><h3>${m.label}</h3><p>1 Übung · 1 Teil</p><progress max="${items.length}" value="${done}"></progress><div class="card-meta"><span>${done} / ${items.length} abgeschlossen</span><span>${Math.round((100 * done) / items.length)} %</span></div></a>`;
      })
      .join("")}</div>` +
    `<div class="lower-grid"><section class="panel"><div class="panel-header"><h2>${active.length ? "Zuletzt in Arbeit" : "Dein Anfang ist gemacht"}</h2><span class="badge neutral">${st.done} erledigt</span></div>${active.length ? active.map(resumeRow).join("") : `<p class="small-copy">Wähle eine Übung aus. Hier findest du anschließend deinen letzten Stand – mit Seite, Antworten und Notizen.</p>${resumeRow(C.items[0])}`}</section><section class="panel tip-panel"><div class="eyebrow">DEIN KLEINER LERNIMPULS</div><h2>Schreiben und Sprechen</h2><p>Aufbau, Redemittel und Satzmuster für alle Teile in Schreiben und Sprechen. Mit Beispielen zum Üben.</p><a class="text-link" href="#guides">Aufbau & Redemittel öffnen ↗</a></section></div>` +
    (storageFailed
      ? `<div class="notice">Der Browser konnte deine gespeicherten Daten nicht laden. Exportiere regelmäßig eine Sicherung; prüfe, ob lokaler Speicher erlaubt ist.</div>`
      : "")
  );
}
function card(item) {
  const s = itemState(item.id);
  return `<article class="exam-card ${item.module}"><div class="exam-card-top">${badge(item)}${statusBadge(s.status)}</div><h3>${esc(item.title)}</h3><p>${esc(item.collection)}${item.kind === "notes" ? " · Unterrichtsnotizen" : ""}</p><p>${esc(item.description)}</p><div class="exam-card-footer"><span class="badge ${item.key || item.hasKey ? "" : "neutral"}">${item.key || item.hasKey ? "✓ Lösungsschlüssel" : item.modelPages?.length ? "Lernlösung vorhanden" : item.module === "schreiben" || item.module === "sprechen" ? "Musterantworten" : "Schlüssel online"}</span><a class="btn small" href="#exam/${item.id}">${s.status === "new" ? "Üben" : "Öffnen"} ↗</a></div></article>`;
}
let filters = { search: "", status: "all", collection: "all" };
function library() {
  const module = Object.hasOwn(M, route.arg) ? route.arg : "all";
  return (
    heading(
      "Prüfungssammlung",
      module === "all" ? "Alle Übungen" : M[module].label + " üben",
      "Vier kurze Beispiele zum Ausprobieren.",
    ) +
    `<div class="pills">${[["all", "Alle Module"], ...Object.entries(M).map(([k, v]) => [k, v.label])].map(([k, v]) => `<a class="pill ${module === k ? "active" : ""}" href="#library${k === "all" ? "" : "/" + k}">${v}</a>`).join("")}</div><div class="filterbar"><label class="sr-only" for="search">Übungen suchen</label><input class="search" id="search" type="search" placeholder="Suchen: Test, Thema oder Text …" value="${esc(filters.search)}"><select class="select" id="collection-filter" aria-label="Sammlung"><option value="all">Alle Sammlungen</option>${[...new Set(C.items.map((x) => x.collection))].map((x) => `<option value="${esc(x)}" ${filters.collection === x ? "selected" : ""}>${esc(x)}</option>`).join("")}</select><select class="select" id="status-filter" aria-label="Bearbeitungsstand">${[
      ["all", "Jeder Stand"],
      ["new", "Noch offen"],
      ["active", "In Arbeit"],
      ["done", "Abgeschlossen"],
    ]
      .map(
        ([k, v]) =>
          `<option value="${k}" ${filters.status === k ? "selected" : ""}>${v}</option>`,
      )
      .join(
        "",
      )}</select></div><p id="result-count" class="legend"></p><div class="library-list" id="library-results"></div>`
  );
}
function filterLibrary() {
  const module = Object.hasOwn(M, route.arg) ? route.arg : "all",
    s = filters.search.toLocaleLowerCase("de");
  const list = C.items.filter(
    (x) =>
      (module === "all" || x.module === module) &&
      (filters.status === "all" || itemState(x.id).status === filters.status) &&
      (filters.collection === "all" || x.collection === filters.collection) &&
      (!s ||
        (
          x.title +
          " " +
          x.description +
          " " +
          x.collection +
          " " +
          (x.searchText || "")
        )
          .toLocaleLowerCase("de")
          .includes(s)),
  );
  $("#result-count").textContent = list.length === 1 ? "1 Übung gefunden" : `${list.length} Übungen gefunden`;
  $("#library-results").innerHTML = list.length
    ? list.map(card).join("")
    : '<div class="empty">Keine Übung gefunden. Passe deine Suche oder Filter an.</div>';
}
function guides() {
  const g = GUIDES.find((x) => x.id === guideId) || GUIDES[0];
  return (
    heading(
      "Aufbau & Redemittel",
      "Aufbau und Satzmuster",
      "Satzmuster, Grammatik und Beispiele für alle drei Teile in Schreiben und Sprechen.",
    ) +
    `<div class="guide-layout"><div class="guide-menu">${GUIDES.map((x) => `<button class="${g.id === x.id ? "active" : ""}" data-guide="${x.id}">${M[x.module].label} · Teil ${x.part}<br><strong>${esc(x.title)}</strong></button>`).join("")}</div><article class="guide-content"><div class="eyebrow">${M[g.module].label} · Teil ${g.part}</div><h2>${esc(g.title)}</h2><p>${esc(g.meta)}</p><p>${esc(g.intro)}</p><h3>Der Aufbau</h3><ol>${g.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol><h3>Deine Redemittel</h3>${g.phrases.map(([t, p]) => `<strong class="field-label">${esc(t)}</strong><div class="phrase" lang="de" dir="ltr">${esc(p)}</div>`).join("")}<h3>Satzbau</h3>${g.id === "schreiben-1" ? '<p class="hint">Vergleiche die markierten Verben. Nach „weil“ steht das Verb am Ende, nach „denn“ bleibt es an zweiter Stelle. Direkt nach „deshalb“ folgt das Verb.</p>' : ""}${g.grammar.map(([t, p]) => `<div class="grammar-row" lang="de" dir="ltr"><strong>${esc(t)}</strong><p>${g.id === "schreiben-1" ? esc(p).replace(/\b(muss|komme)\b/g, "<mark>$1</mark>") : esc(p)}</p></div>`).join("")}<h3>Ein Lernbeispiel</h3><p>Neu formuliertes Übungsbeispiel · keine offizielle Musterlösung. Passe es an die jeweilige Aufgabe an.${g.module === "sprechen" && g.part === 2 ? " Nutze es als Gerüst und ergänze eigene Beispiele für einen Vortrag von etwa drei Minuten." : ""}</p><div class="example" lang="de" dir="ltr">${esc(g.example)}</div><div class="notice info">Bei „weil“, „dass“ und „wenn“ steht das konjugierte Verb am Ende.</div><p class="file-source">Grundlage: ${esc(g.source)}. Prüfungsformat: <a class="inline-link" href="${GUIDE_SOURCE}" target="_blank" rel="noopener">Goethe-Institut · Übungsmaterialien</a>. ${g.module === "schreiben" ? "Die 60 Minuten kannst du selbst aufteilen." : ""}</p>${g.image ? `<details><summary>Dein ursprüngliches Tafelbild ansehen</summary><img class="source-image" src="${g.image}" alt="Unterrichtsnotizen ${M[g.module].label} Teil ${g.part}"></details>` : ""}<div class="split-actions"><a class="btn primary" href="#library/${g.module}">Passende Übungen öffnen ↗</a><button class="btn" data-action="print">Drucken</button></div></article></div>${printGuide(g)}`
  );
}
function progress() {
  const st = stats(),
    list = C.items
      .filter((x) => itemState(x.id).updated)
      .sort((a, b) =>
        itemState(b.id).updated.localeCompare(itemState(a.id).updated),
      );
  return (
    heading(
      "Mein Fortschritt",
      "Mein Lernverlauf",
      "Deine Antworten, Texte, Notizen und Seitenstände werden in diesem Browser gespeichert.",
    ) +
    `<div class="stats"><div class="stat"><strong>${st.done}</strong><span>Übungen abgeschlossen</span></div><div class="stat"><strong>${st.active}</strong><span>Übungen in Arbeit</span></div><div class="stat"><strong>${st.minutes}</strong><span>Minuten mit laufendem Timer</span></div></div><div class="panel"><div class="panel-header"><h2>Dein Lernverlauf</h2><span class="badge neutral">${list.length} begonnen</span></div>${
      list.length
        ? `<div class="scroll-table"><table class="history-table"><thead><tr><th>ÜBUNG</th><th>MODUL</th><th>STAND</th><th>ZULETZT</th></tr></thead><tbody>${list
            .map((x) => {
              const s = itemState(x.id);
              return `<tr><td><a href="#exam/${x.id}">${esc(x.title)}</a><div class="file-source">${esc(x.collection)} · Seite ${Math.min(s.page + 1, x.pages.length)}/${x.pages.length}</div></td><td>${M[x.module].label}</td><td>${statusBadge(s.status)}</td><td>${new Date(s.updated).toLocaleDateString("de-DE")}</td></tr>`;
            })
            .join("")}</tbody></table></div>`
        : '<p class="small-copy">Öffne deine erste Übung. Dein Lernverlauf erscheint dann hier.</p>'
    }</div><div class="notice">Dein Fortschritt gehört zu diesem Browser und dieser Webadresse. Ein anderer Browser, ein anderes Gerät oder das Löschen der Browserdaten übernimmt ihn nicht automatisch. Sichere deine Daten regelmäßig und importiere sie bei Bedarf wieder.</div><div class="toolbar"><button class="btn primary" data-action="export">↓ Fortschritt sichern</button><button class="btn" data-action="import">↑ Sicherung importieren</button></div><p class="small-copy">Eine Sicherung enthält alle eigenen Texte und Antworten. Beim Import werden bestehende Stände je Übung zusammengeführt; der zuletzt geänderte Stand bleibt erhalten.</p>`
  );
}
function sources() {
  return heading(
    "B1 Kompass",
    "Demo",
    "Vier kurze, selbst erstellte Übungen für den technischen Test. Die Hörübung verwendet eine synthetische Stimme.",
  );
}
function partFor(item, num) {
  return (item.parts || []).find((x) => x.number === num);
}
function options(item, q) {
  if (item.module === "lesen")
    return q <= 6
      ? ["Richtig", "Falsch"]
      : q <= 12
        ? ["a", "b", "c"]
        : q <= 19
          ? ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "0"]
          : q <= 26
            ? ["Ja", "Nein"]
            : ["a", "b", "c"];
  if (q <= 10)
    return item.answerFormat === "all-mc"
      ? ["a", "b", "c"]
      : q % 2
        ? ["Richtig", "Falsch"]
        : ["a", "b", "c"];
  return q <= 15
    ? ["a", "b", "c"]
    : q <= 22
      ? ["Richtig", "Falsch"]
      : ["a", "b", "c"];
}
function questionRange(item, part) {
  const p = partFor(item, part);
  if (p?.questions) return p.questions;
  return item.module === "lesen"
    ? [
        [1, 6],
        [7, 12],
        [13, 19],
        [20, 26],
        [27, 30],
      ][part - 1]
    : [
        [1, 10],
        [11, 15],
        [16, 22],
        [23, 30],
      ][part - 1];
}
let pageZoom = 100;
// Only older exports need extra ink. Preserve the contrast of the rebuilt PDFs.
document.addEventListener(
  "load",
  (event) => {
    const img = event.target;
    if (img.id === "exam-page")
      img.classList.toggle("compact-scan", img.naturalWidth <= 1501);
  },
  true,
);
function pageView(item) {
  const s = itemState(item.id),
    p = item.pages[Math.min(s.page, item.pages.length - 1)];
  const src = esc(p.image) + "?v=reader2";
  return `<div class="document-panel">
    <div class="page-toolbar" dir="ltr">
      <div><button class="btn small" data-action="prev" aria-label="Vorherige Seite" ${s.page <= 0 ? "disabled" : ""}>←</button><label for="page-jump">Seite</label><input id="page-jump" class="page-jump" type="number" min="1" max="${item.pages.length}" value="${s.page + 1}"><span>/ ${item.pages.length}</span><button class="btn small" data-action="next" aria-label="Nächste Seite" ${s.page >= item.pages.length - 1 ? "disabled" : ""}>→</button></div>
      <div class="page-tools">
        <div class="magnify">
          <button type="button" data-zoom="out" aria-label="Verkleinern" ${pageZoom === 100 ? "disabled" : ""}>−</button>
          <button type="button" data-zoom="fit" aria-label="An Breite anpassen" title="An Breite anpassen">${pageZoom}%</button>
          <button type="button" data-zoom="in" aria-label="Vergrößern" ${pageZoom === 300 ? "disabled" : ""}>+</button>
        </div>
        <a class="text-link" href="${src}" target="_blank" rel="noopener">Original ↗</a>
      </div>
    </div>
    <div class="page-window" data-size="${pageZoom}" tabindex="0" aria-label="${esc(p.label)}">
      <div class="scan"><img class="page-image" id="exam-page" data-page="${esc(p.image)}" src="${src}" alt="${esc(p.label)}" draggable="false"></div>
    </div>
  </div>`;
}
function zoomPage(action) {
  const view = $(".page-window");
  if (!view) return;
  const old = pageZoom;
  pageZoom =
    action === "fit"
      ? 100
      : Math.max(100, Math.min(300, old + (action === "in" ? 25 : -25)));
  view.dataset.size = pageZoom;
  view.scrollLeft *= pageZoom / old;
  $('[data-zoom="fit"]').textContent = pageZoom + "%";
  $('[data-zoom="out"]').disabled = pageZoom === 100;
  $('[data-zoom="in"]').disabled = pageZoom === 300;
}
document.addEventListener("pointerdown", (event) => {
  const view = event.target.closest(".page-window");
  if (
    !view ||
    event.pointerType !== "mouse" ||
    event.button !== 0 ||
    pageZoom === 100
  )
    return;
  const x = event.clientX + view.scrollLeft;
  view.setPointerCapture(event.pointerId);
  view.onpointermove = (e) => {
    view.scrollLeft = x - e.clientX;
  };
  view.onlostpointercapture = () => {
    view.onpointermove = null;
  };
});
function partsView(item) {
  const s = itemState(item.id);
  return `<div class="part-nav">${(item.parts || []).map((p) => `<button class="part-button ${s.part === p.number ? "active" : ""}" data-part="${p.number}">${s.checks[p.number] ? "✓ " : ""}Teil ${p.number}</button>`).join("")}</div>`;
}
function workView(item) {
  const s = itemState(item.id),
    part = partFor(item, s.part) || item.parts[0],
    n = part.number;
  let html = partsView(item) + `<h3>Teil ${n} · ${esc(part.label)}</h3>`;
  if (item.module === "lesen" || item.module === "horen") {
    const [from, to] = questionRange(item, n);
    html += `<p class="small-copy">Aufgaben ${from}–${to}. Trage deine Antworten ein. Lösungen bleiben bis zur Korrektur verborgen.</p><div class="answer-grid">${Array.from(
      { length: to - from + 1 },
      (_, i) => i + from,
    )
      .map(
        (q) =>
          `<label class="answer-item"><span>${q}</span><select data-answer="${q}" aria-label="Antwort ${q}"><option value="">–</option>${options(
            item,
            q,
          )
            .map(
              (a) =>
                `<option value="${a}" ${s.answers[q] === a ? "selected" : ""}>${a}</option>`,
            )
            .join("")}</select></label>`,
      )
      .join("")}</div>`;
  } else {
    const target = item.module === "schreiben" ? (n === 3 ? 40 : 80) : null;
    html += `<p class="small-copy">${item.module === "schreiben" ? "Schreibe deinen eigenen Text. Der Entwurf wird automatisch gespeichert." : "Notiere Stichwörter und übe anschließend laut. Frei sprechen, Beispiele nennen und auf die Zeit achten."}</p><label class="field-label" for="draft">${item.module === "schreiben" ? "Dein Text" : "Deine Stichpunkte"}</label><textarea id="draft" lang="de" spellcheck="true" placeholder="${item.module === "schreiben" ? "Hier beginnt dein Text …" : "Meine Ideen und Beispiele …"}">${esc(s.drafts[n] || "")}</textarea><div class="word-count" id="word-count">${B1.words(s.drafts[n] || "")} Wörter${target ? " · Richtwert: ca. " + target : ""}</div><a class="text-link" href="#guides/${item.module}-${n}">Aufbau & Redemittel für Teil ${n} ↗</a>`;
  }
  return (
    html +
    `<button type="button" class="btn small part-done" aria-pressed="${!!s.checks[n]}" data-complete="${n}">${s.checks[n] ? "Teil " + n + " wieder öffnen" : "Teil " + n + " abschließen"}</button><label class="field-label" for="notes">Merken für später</label><textarea class="notes" id="notes" placeholder="Hier habe ich aufgehört / neue Wörter / offene Fragen …">${esc(s.notes || "")}</textarea><div class="split-actions"><button class="btn primary" data-action="show-correction">Korrektur anzeigen</button></div>`
  );
}
const sessionReveals = new Set();
function reader(item) {
  const s = itemState(item.id),
    m = M[item.module];
  return `<a class="return-link" href="#library/${item.module}">← Zurück zu ${m.label}</a><div class="reader-heading"><div>${badge(item)} <span class="badge neutral">${esc(item.collection)}</span><h1>${esc(item.title)}</h1><p class="subtext">${esc(item.description)}</p></div><div class="reader-tools">${timerView(s)}<select class="select status-select" id="exam-status" aria-label="Bearbeitungsstand">${[
    ["active", "In Arbeit"],
    ["done", "Abgeschlossen"],
    ["new", "Noch offen"],
  ]
    .map(
      ([v, t]) =>
        `<option value="${v}" ${s.status === v ? "selected" : ""}>${t}</option>`,
    )
    .join(
      "",
    )}</select></div></div>${item.module === "horen" ? '<section id="audio-lesson" class="audio-panel"></section>' : ""}<div class="reader-grid"><div id="page-container">${pageView(item)}</div><section class="panel work-panel"><div class="work-tabs"><button data-tab="work" class="${tab === "work" ? "active" : ""}">Meine Bearbeitung</button><button data-tab="correction" class="${tab === "correction" ? "active" : ""}">Lösungen & Check</button></div><div id="work-content">${tab === "work" ? workView(item) : correctionView(item)}</div><p class="file-source" >Seite, Antworten und Entwürfe werden beim Bearbeiten gespeichert. Richtzeit für das Modul: ${m.minutes} Minuten${item.kind === "mixed" ? " · Gemischtes Training, keine vollständige Prüfung" : ""}.</p></section></div>`;
}
function formatTime(sec) {
  return (
    String(Math.floor(sec / 60)).padStart(2, "0") +
    ":" +
    String(Math.floor(sec % 60)).padStart(2, "0")
  );
}
function changePage(page) {
  const s = itemState(current.id);
  const n = Math.max(0, Math.min(current.pages.length - 1, page));
  update(current.id, { page: n });
  $("#page-container").innerHTML = pageView(current);
}
function renderWork() {
  if (!current) return;
  $("#work-content").innerHTML =
    tab === "work" ? workView(current) : correctionView(current);
  if (tab === "correction") $(".work-panel").scrollTop = 0;
  document
    .querySelectorAll("[data-tab]")
    .forEach((el) => el.classList.toggle("active", el.dataset.tab === tab));
}
function routePage() {
  stopTimer();
  current = null;
  const [name = "home", arg] = location.hash.slice(1).split("/");
  route = { name, arg };
  if (name === "guides" && arg && GUIDES.some((g) => g.id === arg))
    guideId = arg;
  document.body.classList.toggle("reader", name === "exam");
  document
    .querySelectorAll("[data-nav]")
    .forEach((el) =>
      el.classList.toggle(
        "active",
        el.dataset.nav === (name === "exam" ? "library" : name),
      ),
    );
  const titles = {
    home: "Mein Lernplatz",
    library: "Prüfungssammlung",
    guides: "Aufbau & Redemittel",
    progress: "Mein Fortschritt",
    sources: "Quellen & Lösungen",
    exam: "Prüfungssammlung / Übung",
  };
  $("#breadcrumb").textContent = Object.hasOwn(titles, name)
    ? titles[name]
    : titles.home;
  if (name === "exam") {
    const item = C.items.find((x) => x.id === arg);
    if (item) {
      current = item;
      tab = "work";
      touch(item);
      const s = itemState(item.id);
      if (s.page >= item.pages.length) update(item.id, { page: 0 });
      if (!partFor(item, s.part))
        update(item.id, { part: item.parts[0].number });
      $("#main").innerHTML = reader(item);
    } else
      $("#main").innerHTML =
        heading(
          "Nicht gefunden",
          "Diese Übung gibt es nicht.",
          "Öffne eine Übung aus deiner Sammlung.",
        ) + '<a class="btn" href="#library">Zur Sammlung</a>';
  } else {
    $("#main").innerHTML = (
      { __proto__: null, home, library, guides, progress, sources }[name] ||
      home
    )();
    if (name === "library") filterLibrary();
  }
  window.scrollTo(0, 0);
  if (storageFailed)
    $("#save-state").textContent =
      "Lokaler Speicher nicht verfügbar · bitte sichern";
}
document.addEventListener("click", (e) => {
  const el = e.target.closest("button,[data-action]");
  if (!el) return;
  if (el.dataset.zoom) {
    zoomPage(el.dataset.zoom);
    return;
  }
  if (el.dataset.guide) {
    guideId = el.dataset.guide;
    location.hash = "guides/" + guideId;
    return;
  }
  if (el.dataset.tab) {
    tab = el.dataset.tab;
    renderWork();
    return;
  }
  if (el.dataset.complete && current) {
    const n = el.dataset.complete,
      s = itemState(current.id),
      done = !s.checks[n];
    update(current.id, { checks: { ...s.checks, [n]: done } });
    el.setAttribute("aria-pressed", String(done));
    el.textContent = done
      ? "Teil " + n + " wieder öffnen"
      : "Teil " + n + " abschließen";
    document.querySelector(`[data-part="${n}"]`).textContent =
      (done ? "✓ " : "") + "Teil " + n;
    return;
  }
  if (el.dataset.part && current) {
    const number = Number(el.dataset.part),
      part = partFor(current, number);
    update(current.id, { part: number });
    if (part.page !== undefined) changePage(part.page);
    renderWork();
    return;
  }
  switch (el.dataset.action) {
    case "prev":
      changePage(itemState(current.id).page - 1);
      break;
    case "next":
      changePage(itemState(current.id).page + 1);
      break;
    case "timer":
      toggleTimer();
      break;
    case "reset-time":
      stopTimer();
      setMinutes(true);
      break;
    case "show-correction":
    case "reveal":
      revealCorrection(current);
      if ($(".work-panel").getBoundingClientRect().top < 0)
        $(".work-panel").scrollIntoView({ block: "start" });
      break;
    case "hide-correction":
      hideCorrection(current);
      tab = "work";
      renderWork();
      break;
    case "finish":
      stopTimer();
      update(current.id, { status: "done" });
      $("#exam-status").value = "done";
      toast("Übung abgeschlossen. Dein Stand ist gespeichert.");
      break;
    case "export": {
      tick();
      const blob = new Blob([JSON.stringify(state, null, 2)], {
          type: "application/json",
        }),
        url = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = url;
      a.download =
        "B1-Kompass-Fortschritt-" +
        new Date().toISOString().slice(0, 10) +
        ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Deine Sicherung wird heruntergeladen.");
      break;
    }
    case "import":
      $("#import-file").click();
      break;
    case "print":
      window.print();
      break;
  }
});
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "search") {
    filters.search = t.value;
    filterLibrary();
  }
  if (!current) return;
  const s = itemState(current.id);
  if (t.id === "draft") {
    update(current.id, { drafts: { ...s.drafts, [s.part]: t.value } });
    $("#word-count").textContent =
      `${B1.words(t.value)} Wörter` +
      (current.module === "schreiben"
        ? " · Richtwert: ca. " + (s.part === 3 ? 40 : 80)
        : "");
  }
  if (t.id === "notes") update(current.id, { notes: t.value });
});

document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.id === "collection-filter") {
    filters.collection = t.value;
    filterLibrary();
  }
  if (t.id === "status-filter") {
    filters.status = t.value;
    filterLibrary();
  }
  if (t.id === "import-file" && t.files[0]) {
    try {
      const file = t.files[0];
      if (!B1.isBackup(file)) throw Error();
      const raw = JSON.parse(await file.text());
      const imported = B1.validate(raw);
      if (
        !Object.keys(imported.items).some((id) =>
          C.items.some((item) => item.id === id),
        ) &&
        !Object.keys(imported.guideChecks).length &&
        Object.keys(raw.items).length
      )
        throw Error();
      const before = state;
      state = { ...state, items: { ...state.items } };
      for (const [id, s] of Object.entries(imported.items))
        if (
          C.items.some((x) => x.id === id) &&
          (!state.items[id] ||
            (s.updated || "") >= (state.items[id].updated || ""))
        )
          state.items[id] = s;
      state.guideChecks = { ...state.guideChecks, ...imported.guideChecks };
      if (!state.lastId) state.lastId = imported.lastId;
      persist();
      if (storageFailed) {
        state = before;
        throw Error();
      }
      toast("Sicherung importiert. Deine Stände wurden zusammengeführt.");
      routePage();
    } catch (err) {
      toast(
        "Import fehlgeschlagen. Prüfe die JSON-Sicherung (max. 8 MB) und den Speicherplatz.",
      );
    }
    t.value = "";
  }
  if (!current) return;
  const s = itemState(current.id);
  if (t.dataset.answer)
    update(current.id, {
      answers: { ...s.answers, [t.dataset.answer]: t.value },
    });
  if (t.id === "exam-status") {
    if (t.value === "done") stopTimer();
    update(current.id, { status: t.value });
    toast("Bearbeitungsstand gespeichert.");
  }
  if (t.id === "page-jump") {
    const n = Number(t.value);
    if (Number.isFinite(n)) changePage(Math.floor(n) - 1);
  }
});
window.addEventListener("hashchange", routePage);
window.addEventListener("pagehide", stopTimer);
document.addEventListener("visibilitychange", tick);
$("#nav-count").textContent = C.items.length;
routePage();
