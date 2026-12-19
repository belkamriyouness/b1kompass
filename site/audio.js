(function () {
  let cleanup = null;
  function setup() {
    cleanup?.();
    cleanup = null;
    const panel = $("#audio-lesson");
    if (!panel || !current) return;
    const item = current,
      source = window.AUDIO_LIBRARY[item.id];
    const original = source?.kind === "mp3";

    const info = { tracks: [{ part: 1, src: "demo.mp3" }] };
    const hosted =
      location.hostname.endsWith(".workers.dev") ||
      location.hostname.endsWith(".pages.dev");
    panel.innerHTML = `<div class="audio-controls">
      <strong>${original ? "Originalaufnahme" : "Übungsaudio · KI"}</strong>
      <select id="lesson-track" aria-label="Hörteil">${info.tracks.map((t) => `<option value="${t.part}">Teil ${t.part}</option>`).join("")}</select>
      <button class="btn small" id="rewind-audio">↶ 10 s</button>
      <audio id="lesson-audio" controls preload="metadata" dir="ltr"></audio>
      <select id="audio-rate" aria-label="Tempo">${[0.75, 0.9, 1, 1.1, 1.25, 1.5].map((rate) => `<option value="${rate}" ${rate === 1 ? "selected" : ""}>${rate}×</option>`).join("")}</select>
      <details><summary>Optionen</summary><div class="audio-extra">
      <button class="btn small" id="restart-audio">Von vorn</button>
      <a id="download-track" class="text-link" download>MP3 speichern ↓</a>
      ${source ? studyLink(source.source, original ? "Quelle" : "Ganzer Test auf YouTube") : ""}
      <label class="text-link" for="audio-file">Eigene Audiodatei auswählen</label>
      <input type="file" id="audio-file" accept="audio/*" hidden>
      <audio id="local-audio" controls hidden></audio><span id="audio-label"></span></div></details>
      </div>
      ${original ? "" : '<span class="audio-note">Kurze Übung mit synthetischer Stimme. Die Texte sind neu geschrieben.</span>'}
      <span id="audio-position" aria-live="polite"></span>`;
    let localUrl;
    const local = $("#local-audio");
    $("#audio-file").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (
        !file.type.startsWith("audio/") ||
        file.size > 200 * 1024 * 1024 ||
        !file.size
      ) {
        toast("Wähle eine Audiodatei bis 200 MB.");
        return;
      }
      if (localUrl) URL.revokeObjectURL(localUrl);
      local.src = localUrl = URL.createObjectURL(file);
      local.hidden = false;
      $("#audio-label").textContent = file.name;
      local.onerror = () => toast("Audiodatei nicht lesbar.");
    };
    local.onplay = () => player.pause();
    $("#lesson-audio").onplay = () => local.pause();
    const player = $("#lesson-audio"),
      select = $("#lesson-track");
    let track = null,
      restoring = false,
      lastSaved = -10;
    function savePosition() {
      if (!track || restoring || !Number.isFinite(player.currentTime)) return;
      const s = itemState(item.id),
        positions = {
          ...(s.audioPositions || {}),
          [track.part]: Math.round(player.currentTime),
        };
      update(item.id, { audioPositions: positions, audioTrack: track.part });
      lastSaved = player.currentTime;
    }
    let pending, objectURL;
    function releaseAudio() {
      pending?.abort();
      if (objectURL) URL.revokeObjectURL(objectURL);
      objectURL = null;
    }
    async function loadPart(number) {
      if (track && track.part === number) return;
      savePosition();
      player.pause();
      track = info.tracks.find((t) => t.part === number) || info.tracks[0];
      select.value = String(track.part);
      restoring = true;
      lastSaved = -10;
      releaseAudio();
      const message = $("#audio-position");
      $("#download-track").href = track.src;
      $("#download-track").download = `B1-${item.id}-Teil-${track.part}.mp3`;
      let src = track.src;
      if (hosted) {
        // The static host can ignore Range. A local blob supports seeking and resume.
        const controller = (pending = new AbortController());
        player.removeAttribute("src");
        player.load();
        message.textContent = "Audio wird geladen …";
        try {
          const response = await fetch(src, { signal: controller.signal });
          if (!response.ok) throw Error("Audio unavailable");
          const blob = await response.blob();
          if (controller.signal.aborted) return;
          src = objectURL = URL.createObjectURL(blob);
        } catch {
          if (controller.signal.aborted) return;
          // Keep native playback as a fallback if preloading is unavailable.
        }
      }
      message.textContent = "";
      player.src = src;
      player.load();
    }
    player.addEventListener("loadedmetadata", () => {
      if (!panel.isConnected) return;
      player.playbackRate = Number($("#audio-rate").value);
      const pos = Number(itemState(item.id).audioPositions?.[track.part] || 0);
      if (pos > 0 && pos < player.duration - 2) {
        player.currentTime = pos;
        $("#audio-position").textContent = "Fortgesetzt bei " + formatTime(pos);
      }
      restoring = false;
    });
    player.addEventListener("timeupdate", () => {
      if (
        panel.isConnected &&
        !restoring &&
        Math.abs(player.currentTime - lastSaved) >= 5
      )
        savePosition();
    });
    player.addEventListener("pause", () => {
      if (panel.isConnected) savePosition();
    });
    player.addEventListener("ended", savePosition);
    player.addEventListener("error", () => {
      if (!panel.isConnected) return;
      $("#audio-position").textContent =
        "Audio konnte nicht geladen werden. Seite neu laden oder MP3 direkt öffnen.";
      restoring = false;
    });
    select.addEventListener("change", () => {
      const number = Number(select.value);
      loadPart(number);
      const p = partFor(item, number);
      update(item.id, { part: number });
      if (p) changePage(p.page);
      renderWork();
    });
    $("#audio-rate").addEventListener("change", (e) => {
      player.playbackRate = Number(e.target.value);
    });
    $("#rewind-audio").addEventListener("click", () => {
      player.currentTime = Math.max(0, player.currentTime - 10);
      savePosition();
    });
    $("#restart-audio").addEventListener("click", () => {
      player.currentTime = 0;
      savePosition();
    });
    function partClick(e) {
      const button = e.target.closest("[data-part]");
      if (button) loadPart(Number(button.dataset.part));
    }
    document.addEventListener("click", partClick);
    const s = itemState(item.id);
    loadPart(s.part || s.audioTrack || 1);
    cleanup = () => {
      local.pause();
      if (localUrl) URL.revokeObjectURL(localUrl);
      savePosition();
      player.pause();
      releaseAudio();
      player.removeAttribute("src");
      player.load();
      document.removeEventListener("click", partClick);
    };
  }
  window.addEventListener("hashchange", setup);
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted && cleanup) cleanup();
  });
  setup();
})();
