function revealCorrection(item) {
  sessionReveals.add(item.id);
  tab = "correction";
  renderWork();
}
function hideCorrection(item) {
  sessionReveals.delete(item.id);
}
function studyLink(url, label) {
  return `<a class="text-link inline-link" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
}

function answerComparison(item, s) {
  const score = B1.score(s.answers, item.key);
  return `<span class="badge done">Lösungsschlüssel · Demo</span>
    <div class="score">${score.correct} / ${score.total}</div>
    <p class="small-copy">${score.correct} richtig · ${score.answered - score.correct} falsch · ${score.total - score.answered} offen</p>
    ${item.parts
      .map((part) => {
        const [first, last] = questionRange(item, part.number);
        const entries = Object.entries(item.key).filter(
          ([q]) => q >= first && q <= last,
        );
        return `<h4>Teil ${part.number}</h4><div class="solution-list">${entries
          .map(([q, a]) => {
            const answer = s.answers[q],
              ok = answer === a;
            return `<div class="${answer ? (ok ? "correct" : "incorrect") : ""}"><b>${q}</b> ${esc(a)}${!answer ? "" : ok ? " ✓" : `<small>Deine Wahl: ${esc(answer)}</small>`}</div>`;
          })
          .join("")}</div>`;
      })
      .join("")}
    <p class="file-source">${esc(item.keySource)}. ${esc(item.keyNote)}</p>
    <small>Demo · B1 Kompass</small>`;
}

function sampleComparison(item, s) {
  const writing = item.module === "schreiben";
  const examples =
    item.examples ||
    (writing ? window.WRITING_EXAMPLES : window.SPEAKING_EXAMPLES)[item.id];
  const selected = partFor(item, s.part)?.number || item.parts[0].number;
  return `<span class="badge done">Musterantworten</span>
    <p class="small-copy">${writing ? "Vergleiche die Inhalte, den Ton und den Aufbau." : "Übe die kurzen Beispiele mit eigenen Details. Für die Präsentation ist ein Thema ausgewählt."} Die Beispiele wurden zum Üben erstellt. Andere Antworten sind möglich.</p>
    ${item.parts
      .map(({ number: n }) => {
        const guide = GUIDES.find(
          (g) => g.module === item.module && g.part === n,
        );
        const example = examples[n - 1];
        return `<details class="practice-example" ${n === selected ? "open" : ""}><summary>Teil ${n} · ${esc(guide.title)}</summary>
      ${s.drafts[n] ? `<h4>${writing ? "Dein Text" : "Deine Stichpunkte"}</h4><div class="phrase">${esc(s.drafts[n])}</div>` : ""}
      <h4>${writing ? "Beispiel · " + B1.words(example) + " Wörter" : ["", "Beispieldialog", "Kurzpräsentation", "Rückmeldung und Frage"][n]}</h4>
      <div class="example">${esc(example)}</div>
      <a class="text-link" href="#guides/${guide.id}">Aufbau & Redemittel →</a></details>`;
      })
      .join("")}
    <div class="reference-links">
    ${item.referenceUrl ? studyLink(item.referenceUrl, "Module B1 · weitere Beispiele zur Einheit") : ""}
    ${writing ? studyLink("https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf#page=44", "Goethe-Institut · Schreibbeispiele im Modellsatz") : studyLink("https://www.youtube.com/watch?v=YggtVH9BoSE", "Goethe-Institut · Beispielprüfung auf YouTube")}
    </div>`;
}
function correctionView(item) {
  const s = itemState(item.id);
  if (!sessionReveals.has(item.id))
    return `<h3>Bereit zum Vergleichen?</h3><p class="small-copy">Öffne die Lösungen, wenn du mit deiner Bearbeitung fertig bist.</p><button class="btn primary" data-action="reveal">Korrektur anzeigen</button>`;
  let html = "";
  if (item.key) html = answerComparison(item, s);
  else if (item.module === "schreiben" || item.module === "sprechen")
    html = sampleComparison(item, s);
  return (
    html +
    `<div class="split-actions"><button class="btn" data-action="hide-correction">Lösungen ausblenden</button><button class="btn primary" data-action="finish">Als abgeschlossen markieren ✓</button></div>`
  );
}
