function timerView(s) {
  const minutes = s.timerMinutes ?? 20;
  return `<div class="countdown">
    <label><input type="number" id="timer-minutes" aria-label="Timer in Minuten" min="1" max="180" step="1" required value="${minutes}"> Min.</label>
    <span class="timer" id="timer" role="timer">${formatTime(s.remaining ?? minutes * 60)}</span>
    <button class="btn small primary" data-action="timer" id="timer-toggle">${s.remaining === 0 ? "Neu starten" : s.remaining < minutes * 60 ? "▶ Weiter" : "▶ Start"}</button>
    <button class="btn small" data-action="reset-time" aria-label="Timer zurücksetzen" title="Timer zurücksetzen">↺</button>
    <button class="btn small" data-action="chime" type="button" aria-label="Ton testen" title="Ton testen">♫</button><span role="status" id="timer-status">${s.remaining === 0 ? "Zeit abgelaufen" : ""}</span>
  </div>`;
}
function paintTimer() {
  if (!current || !$("#timer")) return;
  const s = itemState(current.id),
    running = timerStart !== null,
    limit = (s.timerMinutes ?? 20) * 60;
  $("#timer").textContent = formatTime(s.remaining ?? limit);
  $("#timer-minutes").disabled = running;
  $("#timer-toggle").textContent = running
    ? "Ⅱ Pause"
    : s.remaining === 0
      ? "Neu starten"
      : s.remaining < limit
        ? "▶ Weiter"
        : "▶ Start";
  $("#timer-status").textContent = s.remaining === 0 ? "Zeit abgelaufen" : "";
}
function tick() {
  if (!current || timerStart === null) return;
  const seconds = Math.floor((Date.now() - lastTick) / 1000);
  if (seconds <= 0) return;
  lastTick += seconds * 1000;
  const patch = B1.advanceTimer(itemState(current.id), seconds);
  update(current.id, patch);
  if (patch.remaining === 0) {
    clearInterval(timerId);
    timerId = timerStart = null;
    soundAlarm();
    toast("Zeit abgelaufen. Deine Antworten sind gespeichert.");
  }
  paintTimer();
}
function stopTimer() {
  if (timerStart === null) return;
  tick();
  clearInterval(timerId);
  timerId = timerStart = null;
  paintTimer();
}
function setMinutes(reset) {
  const field = $("#timer-minutes");
  if (!field.reportValidity()) return false;
  const minutes = field.valueAsNumber,
    s = itemState(current.id);
  if (reset || minutes !== s.timerMinutes || s.remaining === undefined) {
    update(current.id, { timerMinutes: minutes, remaining: minutes * 60 });
  }
  paintTimer();
  return true;
}
function toggleTimer() {
  if (timerStart !== null) return stopTimer();
  if (!setMinutes(itemState(current.id).remaining === 0)) return;
  enableAudio();
  timerStart = lastTick = Date.now();
  timerId = setInterval(tick, 250);
  paintTimer();
}
document.addEventListener("input", (e) => {
  if (e.target.id === "timer-minutes" && e.target.validity.valid)
    setMinutes(false);
});

let alarmContext;
function enableAudio() {
  try {
    alarmContext ??= new AudioContext();
    if (alarmContext.state === "suspended")
      alarmContext.resume().catch(() => {});
  } catch {}
}
function soundAlarm() {
  if (!alarmContext) return;
  const ctx = alarmContext;
  for (const [i, hz] of [659, 784, 988, 784, 988].entries()) {
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain(),
      start = ctx.currentTime + i * 0.29;
    oscillator.frequency.value = hz;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.54);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.55);
  }
}
document.addEventListener("click", (e) => {
  if (e.target.closest('[data-action="chime"]')) {
    enableAudio();
    soundAlarm();
  }
});
