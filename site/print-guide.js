// Use the selected guide's actual text for printing, independent of screen
// width, the current interface language, dark mode and expanded photos.
function printGuide(g) {
  const prompts = {
    "schreiben-1":
      "Sara konnte nicht zu deiner Geburtstagsfeier kommen. Beschreibe die Feier, begründe, welches Geschenk dir am besten gefallen hat, und schlage ein Treffen vor.",
    "schreiben-2":
      "Sollte man jeden Tag Fastfood essen? Schreibe einen Beitrag für ein Onlineforum. Begründe deine Meinung mit einem Beispiel.",
    "schreiben-3":
      "Du kannst morgen nicht zum Gespräch mit Frau Müller kommen. Entschuldige dich, nenne den Grund und schlage einen neuen Termin vor.",
    "sprechen-1":
      "Ihr betreut die Tochter einer Nachbarin. Plant gemeinsam den Schulweg, die Hausaufgaben und das Pausenbrot.",
    "sprechen-2":
      "Sollte man in einem Sportverein trainieren? Sprich über deine Erfahrung, dein Heimatland, Vor- und Nachteile und deine Meinung.",
    "sprechen-3":
      "Dein Partner hat über Sportvereine gesprochen. Gib eine konkrete Rückmeldung und stelle eine Frage. Tauscht dann die Rollen.",
  };
  const label =
    (g.module === "schreiben" ? "Schreiben" : "Sprechen") + " · Teil " + g.part;
  const sheet = (n, title, content) => `<section class="sheet">
    <div class="sheet-head"><span><img src="favicon.svg" alt=""> B1 Kompass</span><b>${label}</b></div>
    <h2>${esc(title)}</h2>${content}
    <div class="sheet-foot"><span>Deutsch B1 &nbsp; / &nbsp; ${label}</span><b>${n} / 2</b></div>
  </section>`;
  const row = ([title, text], grammar = false) => {
    const marked =
      grammar && g.id === "schreiben-1"
        ? esc(text).replace(/\b(muss|komme)\b/g, "<strong>$1</strong>")
        : esc(text);
    return `<div class="sheet-row"><b>${esc(title)}</b><div>${marked}</div></div>`;
  };
  const first = sheet(
    1,
    g.title,
    `
    <p class="sheet-meta">${esc(g.meta)}</p>
    <p>${esc(g.intro)}</p>
    <h3>Aufbau</h3>
    <ol>${g.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
    <h3>Redemittel</h3>
    ${g.phrases.map((pair) => row(pair)).join("")}
    <div class="sheet-notes"><b>Meine Redemittel</b><i></i><i></i></div>`,
  );
  const second = sheet(
    2,
    "Satzbau und Beispiel",
    `
    <div class="sheet-grammar">${g.grammar.map((pair) => row(pair, true)).join("")}</div>
    ${g.id === "schreiben-1" ? '<p class="sheet-tip">Im Nebensatz mit „weil“, „dass“ oder „wenn“ steht das konjugierte Verb am Ende.</p>' : ""}
    <h3>Übungsaufgabe</h3><p>${esc(prompts[g.id])}</p>
    <h3>${g.module === "schreiben" ? "Beispieltext" : "Sprechbeispiel"}</h3>
    <div class="sheet-example">${esc(g.example)}</div>
    <div class="sheet-notes"><b>Meine Stichpunkte</b><i></i><i></i></div>
    <p class="sheet-source">Lernbeispiel · Eigene Formulierungen sind möglich.<br>Grundlage · ${esc(g.source)}</p>`,
  );
  return `<div class="print-guide ${g.id}" lang="de" dir="ltr">${first}${second}</div>`;
}
