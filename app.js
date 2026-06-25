const setOptions = [1, 2, 3, 4, 5, 6, "2-3", "3-4", "4-5", "5-6"];
const repOptions = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, "6-8", "8-10", "10-12", "12-15", "15-20", "20-30", "25-30", "10 each leg", "12 each leg", "15 each leg", "30 sec", "45 sec", "60 sec", "10 min", "20 min", "20-30 min", "30 min"];
const exerciseOptions = [
  "Dumbbell Bench Press",
  "Lunges",
  "Dumbbell Rows",
  "Towel Rows",
  "Chest Press",
  "Incline Chest Press",
  "Standing Shoulder Press",
  "Upright Row",
  "Triceps Pushdown",
  "DB Lateral Raise",
  "DB Floor Press",
  "Bent-over Row",
  "Face Pull",
  "Standing Row",
  "Reverse Grip Row",
  "Hammer Curl",
  "Alternating Curl",
  "Resistance Squat",
  "Romanian Deadlift",
  "Split Squat",
  "Calf Raise",
  "Glute Kickback",
  "Hip Abduction",
  "Cable Wood Chop",
  "Standing Crunch",
  "Plank",
  "30-Min Walk",
  "Stretching",
  "Mobility",
  "Heavy Chest Press",
  "Heavy Row",
  "Heavy Shoulder Press",
  "Pulldown Motion",
  "DB Shrug",
  "Biceps Curl",
  "Triceps Rope",
  "Squat",
  "Row",
  "Shoulder Press",
  "Curl",
  "Sit-ups"
];
const weeklyWorkoutPlan = {
  "Monday": [
    [
      "Chest Press",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Incline Chest Press",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Standing Shoulder Press",
      "3",
      "10-12",
      "#a78bfa"
    ],
    [
      "Upright Row",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "Triceps Pushdown",
      "3",
      "10-12",
      "#ff6f61"
    ],
    [
      "DB Lateral Raise",
      "3",
      "12-15",
      "#35b9ff"
    ],
    [
      "DB Floor Press",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Dumbbell Bench Press",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Tuesday": [
    [
      "Bent-over Row",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Face Pull",
      "3",
      "12-15",
      "#49e38b"
    ],
    [
      "Standing Row",
      "3",
      "10-12",
      "#a78bfa"
    ],
    [
      "Reverse Grip Row",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "Hammer Curl",
      "3",
      "10-12",
      "#ff6f61"
    ],
    [
      "Alternating Curl",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Lunges",
      "3",
      "10 each leg",
      "#49e38b"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Wednesday": [
    [
      "Resistance Squat",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Romanian Deadlift",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Dumbbell Rows",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Towel Rows",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Split Squat",
      "3",
      "10 each leg",
      "#ffca54"
    ],
    [
      "Calf Raise",
      "3",
      "15-20",
      "#a78bfa"
    ],
    [
      "Glute Kickback",
      "3",
      "12-15",
      "#ff6f61"
    ],
    [
      "Hip Abduction",
      "3",
      "12-15",
      "#49e38b"
    ],
    [
      "Cable Wood Chop",
      "3",
      "12-15",
      "#35b9ff"
    ],
    [
      "Standing Crunch",
      "3",
      "15-20",
      "#ffca54"
    ],
    [
      "Plank",
      "3",
      "30-60 sec",
      "#a78bfa"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Thursday": [
    [
      "30-Min Walk",
      "1",
      "30 min",
      "#49e38b"
    ],
    [
      "Stretching",
      "1",
      "20-30 min",
      "#35b9ff"
    ],
    [
      "Mobility",
      "1",
      "20-30 min",
      "#a78bfa"
    ],
    [
      "Dumbbell Bench Press",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Friday": [
    [
      "Heavy Chest Press",
      "3",
      "8-10",
      "#35b9ff"
    ],
    [
      "Heavy Row",
      "3",
      "8-10",
      "#49e38b"
    ],
    [
      "Heavy Shoulder Press",
      "3",
      "8-10",
      "#a78bfa"
    ],
    [
      "Pulldown Motion",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "DB Shrug",
      "3",
      "10-12",
      "#ff6f61"
    ],
    [
      "Biceps Curl",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Triceps Rope",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Lunges",
      "3",
      "10 each leg",
      "#ffca54"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Saturday": [
    [
      "Squat",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Chest Press",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Row",
      "3",
      "10-12",
      "#a78bfa"
    ],
    [
      "Shoulder Press",
      "3",
      "10-12",
      "#ffca54"
    ],
    [
      "Romanian Deadlift",
      "3",
      "10-12",
      "#ff6f61"
    ],
    [
      "Curl",
      "3",
      "10-12",
      "#35b9ff"
    ],
    [
      "Triceps Pushdown",
      "3",
      "10-12",
      "#49e38b"
    ],
    [
      "Plank",
      "3",
      "30-60 sec",
      "#a78bfa"
    ],
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ],
  "Sunday": [
    [
      "Sit-ups",
      "3",
      "25-30",
      "#49e38b"
    ]
  ]
};

const plan = [
  {
    "day": "Monday",
    "title": "U-Trainer Push + Sit-ups",
    "tags": [
      "Chest Press",
      "Dumbbell Bench",
      "Shoulders",
      "Sit-ups"
    ],
    "color": "#35b9ff"
  },
  {
    "day": "Tuesday",
    "title": "U-Trainer Pull + Lunges",
    "tags": [
      "Rows",
      "Face Pull",
      "Lunges",
      "Sit-ups"
    ],
    "color": "#49e38b"
  },
  {
    "day": "Wednesday",
    "title": "Legs + Rows + Core",
    "tags": [
      "Legs",
      "Dumbbell Rows",
      "Towel Rows",
      "Sit-ups"
    ],
    "color": "#a78bfa"
  },
  {
    "day": "Thursday",
    "title": "Recovery + Bench + Sit-ups",
    "tags": [
      "Walk",
      "Mobility",
      "Dumbbell Bench",
      "Sit-ups"
    ],
    "color": "#ffca54"
  },
  {
    "day": "Friday",
    "title": "Upper Strength + Lunges",
    "tags": [
      "Heavy Press",
      "Heavy Row",
      "Lunges",
      "Sit-ups"
    ],
    "color": "#ff6f61"
  },
  {
    "day": "Saturday",
    "title": "Full Body + Sit-ups",
    "tags": ["Squat", "Press", "Row", "Sit-ups"],
    "color": "#35b9ff"
  },
  {
    "day": "Sunday",
    "title": "Daily Sit-ups",
    "tags": ["Sit-ups"],
    "color": "#49e38b"
  }
];

let entries = JSON.parse(localStorage.getItem("pulseforgeEntries") || "[]");
let customWorkoutPlan = JSON.parse(localStorage.getItem("pulseforgeWorkoutPlan") || "null");
let deferredInstallPrompt = null;
const workoutPlanVersion = "2026-06-25-possono-situps-v1";
const dataVersion = "2026-06-25-possono-situps-v1";
const exerciseOnlyVersion = "2026-06-25-exercise-only-v6";
if (localStorage.getItem("pulseforgeDataVersion") !== dataVersion) {
  localStorage.removeItem("pulseforgeEntries");
  localStorage.removeItem("pulseforgeLastSaved");
  localStorage.setItem("pulseforgeDataVersion", dataVersion);
  entries = [];
}
if (localStorage.getItem("pulseforgeWorkoutPlanVersion") !== workoutPlanVersion) {
  localStorage.removeItem("pulseforgeWorkoutPlan");
  localStorage.setItem("pulseforgeWorkoutPlanVersion", workoutPlanVersion);
  customWorkoutPlan = null;
}
if (localStorage.getItem("pulseforgeExerciseOnlyVersion") !== exerciseOnlyVersion) {
  entries = entries.filter((entry) => entry.type === "Workout");
  localStorage.setItem("pulseforgeEntries", JSON.stringify(entries));
  localStorage.setItem("pulseforgeExerciseOnlyVersion", exerciseOnlyVersion);
}

function toDateValue(date) {
  const copy = new Date(date);
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
}
function getSelectedDate() { return document.querySelector("#entryDate")?.value || toDateValue(new Date()); }
function weekdayName(value = getSelectedDate()) { return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: "long" }); }
function friendlyDate(value) { return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }); }
function weekdayLabel(value) {
  const today = toDateValue(new Date());
  const yesterday = toDateValue(new Date(Date.now() - 86400000));
  const tomorrow = toDateValue(new Date(Date.now() + 86400000));
  if (value === today) return "Today";
  if (value === yesterday) return "Yesterday";
  if (value === tomorrow) return "Tomorrow";
  return weekdayName(value);
}
function optionHtml(values, selected) { return values.map((value) => `<option ${String(value) === String(selected) ? "selected" : ""}>${value}</option>`).join(""); }
function datalistHtml(values) { return values.map((value) => `<option value="${value}"></option>`).join(""); }
function selectedEntries() { return entries.filter((entry) => entry.date === getSelectedDate() && entry.type === "Workout"); }
function getWorkoutPlan() { return customWorkoutPlan || weeklyWorkoutPlan; }
function saveWorkoutPlan(planData = getWorkoutPlan()) {
  customWorkoutPlan = planData;
  localStorage.setItem("pulseforgeWorkoutPlan", JSON.stringify(customWorkoutPlan));
  renderAll();
}
function selectedPlan() {
  const day = weekdayName();
  return getWorkoutPlan()[day] || [];
}

function setEntryDate(value) {
  document.querySelector("#entryDate").value = value;
  document.querySelector("#entryWeekday").textContent = weekdayLabel(value);
  renderAll();
  setExerciseMode();
}

function saveEntryObject(entry) {
  entries.unshift(entry);
  entries = entries.slice(0, 200);
  localStorage.setItem("pulseforgeEntries", JSON.stringify(entries));
  localStorage.setItem("pulseforgeLastSaved", new Date().toISOString());
  renderAll();
}

function getExerciseStatus(name) {
  const item = selectedEntries().find((entry) => entry.type === "Workout" && entry.name === name);
  return item?.status || "Open";
}

function quickSaveExercise(name, sets, reps, status) {
  saveEntryObject({ type: "Workout", name, meta: `${sets} x ${reps}`, status, date: getSelectedDate() });
}

function updatePlanExercise(index, field, value) {
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]?.[index]) return;
  nextPlan[day][index][field === "sets" ? 1 : 2] = value;
  saveWorkoutPlan(nextPlan);
}

function removePlanExercise(index) {
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]) return;
  nextPlan[day].splice(index, 1);
  saveWorkoutPlan(nextPlan);
}

function addPlanExercise() {
  const name = document.querySelector("#addExerciseName").value.trim();
  if (!name) return;
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]) nextPlan[day] = [];
  nextPlan[day].push([name, document.querySelector("#addExerciseSets").value, document.querySelector("#addExerciseReps").value, "#35b9ff"]);
  if (!exerciseOptions.includes(name)) exerciseOptions.push(name);
  document.querySelector("#addExerciseName").value = "";
  saveWorkoutPlan(nextPlan);
}

function renderMoves() {
  const day = weekdayName();
  const moves = selectedPlan();
  const planItem = plan.find((item) => item.day === day);
  document.querySelector("#sessionTitle").textContent = planItem?.title || "Open Tracking";
  document.querySelector("#sessionDateLabel").textContent = friendlyDate(getSelectedDate());
  document.querySelector("#sessionCount").textContent = `${moves.length} moves`;
  document.querySelector("#workoutValue").textContent = day;
  document.querySelector("#todayMoves").innerHTML = moves.map(([name, sets, reps, color], index) => {
    const status = getExerciseStatus(name);
    return `
      <article class="movement ${status !== "Open" ? "movement-done" : ""}">
        <span class="move-icon" style="background:${color}">${index + 1}</span>
        <div class="move-copy">
          <strong>${name}</strong>
          <small>${sets} sets x ${reps} reps</small>
        </div>
        <div class="move-edit">
          <label><span>Sets</span><select data-plan-edit="${index}" data-field="sets">${optionHtml(setOptions, sets)}</select></label>
          <label><span>Reps</span><select data-plan-edit="${index}" data-field="reps">${optionHtml(repOptions, reps)}</select></label>
        </div>
        <div class="move-actions">
          <span class="badge">${status}</span>
          <button type="button" data-quick-log="${name}" data-sets="${sets}" data-reps="${reps}" data-status="Full">Full</button>
          <button type="button" data-quick-log="${name}" data-sets="${sets}" data-reps="${reps}" data-status="Partial">Partial</button>
          <button type="button" data-remove-exercise="${index}">Remove</button>
        </div>
      </article>`;
  }).join("");
  document.querySelector("#addExerciseSets").innerHTML = optionHtml(setOptions, 3);
  document.querySelector("#addExerciseReps").innerHTML = optionHtml(repOptions, "10-12");
  document.querySelectorAll("[data-quick-log]").forEach((button) => {
    button.addEventListener("click", () => quickSaveExercise(button.dataset.quickLog, button.dataset.sets, button.dataset.reps, button.dataset.status));
  });
  document.querySelectorAll("[data-plan-edit]").forEach((select) => {
    select.addEventListener("change", () => updatePlanExercise(Number(select.dataset.planEdit), select.dataset.field, select.value));
  });
  document.querySelectorAll("[data-remove-exercise]").forEach((button) => {
    button.addEventListener("click", () => removePlanExercise(Number(button.dataset.removeExercise)));
  });
}

function dateDaysAgo(days) {
  return toDateValue(new Date(Date.now() - days * 86400000));
}

function exercisesForDate(dateValue) {
  return entries.filter((entry) => entry.date === dateValue && entry.type === "Workout");
}

function plannedForDate(dateValue) {
  return getWorkoutPlan()[weekdayName(dateValue)] || [];
}

function exerciseStatsForDate(dateValue) {
  const logged = exercisesForDate(dateValue);
  const planned = plannedForDate(dateValue);
  const full = logged.filter((entry) => entry.status === "Full").length;
  return {
    logged: logged.length,
    planned: planned.length,
    full,
    completionPct: planned.length ? Math.round((logged.length / planned.length) * 100) : 0,
    fullPct: logged.length ? Math.round((full / logged.length) * 100) : 0,
  };
}

function exerciseStatsForWindow(days) {
  const totals = { logged: 0, planned: 0, full: 0 };
  for (let i = 0; i < days; i += 1) {
    const daily = exerciseStatsForDate(dateDaysAgo(i));
    totals.logged += daily.logged;
    totals.planned += daily.planned;
    totals.full += daily.full;
  }
  return {
    avgLogged: (totals.logged / days).toFixed(1),
    completionPct: totals.planned ? Math.round((totals.logged / totals.planned) * 100) : 0,
    fullPct: totals.logged ? Math.round((totals.full / totals.logged) * 100) : 0,
    logged: totals.logged,
    planned: totals.planned,
  };
}

function renderExerciseDashboard() {
  const today = exerciseStatsForDate(getSelectedDate());
  const seven = exerciseStatsForWindow(7);
  const thirty = exerciseStatsForWindow(30);
  const rows = [
    { name: "Today Logged", value: `${today.logged} / ${today.planned}`, pct: today.completionPct, color: "#35b9ff" },
    { name: "Today Full", value: `${today.full} full`, pct: today.fullPct, color: "#49e38b" },
    { name: "7 Day Full", value: `${seven.fullPct}%`, pct: seven.fullPct, color: "#ffca54" },
    { name: "30 Day Full", value: `${thirty.fullPct}%`, pct: thirty.fullPct, color: "#ff6f61" },
  ];
  document.querySelector("#heroMetrics").innerHTML = rows.map((row) => {
    return `<div class="ring" style="--pct:${row.pct};--ring:${row.color}"><span>${row.pct}%</span><small>${row.name}</small></div>`;
  }).join("");
  const html = rows.map((row) => `<div class="macro"><div><strong>${row.name}</strong><small>${row.value} (${row.pct}%)</small></div><span class="bar"><i style="--value:${row.pct}%;--color:${row.color}"></i></span></div>`).join("");
  document.querySelector("#progressRows").innerHTML = html;
  document.querySelector("#avg7Exercises").textContent = seven.avgLogged;
  document.querySelector("#avg7Full").textContent = `${seven.fullPct}%`;
  document.querySelector("#avg30Exercises").textContent = thirty.avgLogged;
  document.querySelector("#avg30Full").textContent = `${thirty.fullPct}%`;
}

function renderPlan() {
  document.querySelector("#planList").innerHTML = plan.map((item) => `<article class="plan-card"><header><div><p class="eyebrow" style="color:${item.color}">${item.day}</p><h2>${item.title}</h2></div><span class="badge">planned</span></header><div class="chips">${item.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div></article>`).join("");
}
function renderTimeline() {
  const list = selectedEntries();
  document.querySelector("#entryCount").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
  document.querySelector("#todayLogged").textContent = `${list.length} exercises`;
  if (!list.length) {
    document.querySelector("#timeline").innerHTML = `<div class="empty-log">No entries yet. Use the session window or fast entry to start tracking.</div>`;
    return;
  }
  document.querySelector("#timeline").innerHTML = list.slice(0, 20).map((entry) => `<article class="timeline-item"><div><small>${friendlyDate(entry.date)} · ${entry.type}</small><strong>${entry.name}</strong><small>${entry.meta}</small></div><span class="badge">${entry.status}</span></article>`).join("");
}
function renderTimeline() {
  const list = selectedEntries();
  document.querySelector("#entryCount").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
  document.querySelector("#todayLogged").textContent = `${list.length} exercises`;
  if (!list.length) {
    document.querySelector("#timeline").innerHTML = `<div class="empty-log">No entries yet. Use the session window or fast entry to start tracking.</div>`;
    return;
  }
  document.querySelector("#timeline").innerHTML = list.slice(0, 20).map((entry) => `<article class="timeline-item"><div><small>${friendlyDate(entry.date)} - Exercise</small><strong>${entry.name}</strong><small>${entry.meta}</small></div><span class="badge">${entry.status}</span></article>`).join("");
}

function renderMeasurements() {
  const today = exerciseStatsForDate(getSelectedDate());
  const seven = exerciseStatsForWindow(7);
  const thirty = exerciseStatsForWindow(30);
  document.querySelector("#weightValue").textContent = "Exercise";
  document.querySelector("#measureGrid").innerHTML = [
    ["Today Logged", `${today.logged} / ${today.planned}`, "moves"],
    ["Today Full", today.fullPct, "%"],
    ["7 Day Avg", seven.avgLogged, "per day"],
    ["30 Day Avg", thirty.avgLogged, "per day"],
  ].map(([label, value, unit]) => `<div><small>${label}</small><strong>${value}</strong><span>${unit}</span></div>`).join("");
}
function renderAll() {
  renderMoves();
  renderExerciseDashboard();
  renderTimeline();
  renderMeasurements();
  document.querySelector("#storageStatus").textContent = `${entries.length} local ${entries.length === 1 ? "entry" : "entries"} saved on this device`;
}

function setExerciseMode() {
  document.querySelector("#entryNameLabel").textContent = "Exercise";
  document.querySelector("#entryOptions").innerHTML = datalistHtml(exerciseOptions);
  const firstPlanned = selectedPlan()[0]?.[0] || "";
  document.querySelector("#entryName").value = firstPlanned;
}

function saveEntry(event) {
  event.preventDefault();
  const name = document.querySelector("#entryName").value || "Exercise";
  const date = getSelectedDate();
  saveEntryObject({ type: "Workout", name, date, meta: `${document.querySelector("#setsSelect").value} x ${document.querySelector("#repsSelect").value}`, status: document.querySelector("#completionSelect").value });
}

function activateTab(screen) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("screen-active", el.dataset.screen === screen));
  document.querySelectorAll("[data-tab]").forEach((el) => el.classList.toggle("tab-active", el.dataset.tab === screen));
  if (location.hash.slice(1) !== screen) history.replaceState(null, "", `#${screen}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function exportLocalData() {
  const blob = new Blob([JSON.stringify({ app: "PulseForge", exportedAt: new Date().toISOString(), entries }, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `pulseforge-local-data-${toDateValue(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}
function clearLocalData() {
  if (!window.confirm("Clear exercise entries stored on this device?")) return;
  entries = [];
  localStorage.removeItem("pulseforgeEntries");
  localStorage.removeItem("pulseforgeLastSaved");
  renderAll();
}
async function installApp() {
  if (!deferredInstallPrompt) {
    document.querySelector("#installButton").textContent = "Use Share > Add";
    setTimeout(() => document.querySelector("#installButton").textContent = "Install", 2400);
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
}
function registerOfflineApp() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}
function init() {
  document.querySelector("#setsSelect").innerHTML = optionHtml(setOptions, 3);
  document.querySelector("#repsSelect").innerHTML = optionHtml(repOptions, "10-12");
  setEntryDate(toDateValue(new Date()));
  setExerciseMode();
  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => activateTab(button.dataset.tab)));
  document.querySelectorAll("[data-tab-jump]").forEach((button) => button.addEventListener("click", () => activateTab(button.dataset.tabJump)));
  document.querySelector("#entryDate").addEventListener("change", (event) => setEntryDate(event.target.value));
  document.querySelectorAll("[data-date-shift]").forEach((button) => button.addEventListener("click", () => setEntryDate(toDateValue(new Date(Date.now() + Number(button.dataset.dateShift) * 86400000)))));
  document.querySelector("#entryForm").addEventListener("submit", saveEntry);
  document.querySelector("#exportButton").addEventListener("click", exportLocalData);
  document.querySelector("#clearButton").addEventListener("click", clearLocalData);
  document.querySelector("#addExerciseButton").addEventListener("click", addPlanExercise);
  document.querySelector("#installButton").addEventListener("click", installApp);
  window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); deferredInstallPrompt = event; });
  renderPlan();
  renderAll();
  registerOfflineApp();
  const launchScreen = location.hash.replace("#", "");
  if (["today", "log", "progress", "plan"].includes(launchScreen)) activateTab(launchScreen);
}
init();
