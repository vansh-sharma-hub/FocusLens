const topicInput = document.getElementById("topic");
const hrInput = document.getElementById("hr");
const minInput = document.getElementById("min");
const secInput = document.getElementById("sec");
const startBtn = document.getElementById("startBtn");
const status = document.getElementById("status");
const recentBox = document.getElementById("recent");
const recentTitle = document.getElementById("recentTitle");

let timerId = null;

const pad = (n) => String(n).padStart(2, "0");

// Total seconds from the three boxes
function readSeconds() {
  return Number(hrInput.value || 0) * 3600
       + Number(minInput.value || 0) * 60
       + Number(secInput.value || 0);
}

// Write a number of seconds into the three boxes
function showTime(total) {
  hrInput.value = Math.floor(total / 3600);
  minInput.value = Math.floor((total % 3600) / 60);
  secInput.value = total % 60;
}

// Human label like "1h 30m" or "45m 10s"
function label(total) {
  let h = Math.floor(total / 3600);
  let m = Math.floor((total % 3600) / 60);
  let s = total % 60;
  return [h && h + "h", m && m + "m", s && s + "s"].filter(Boolean).join(" ") || "0s";
}

// Show recent topic-time pairs; clicking one fills the form
function renderRecent(list) {
  recentBox.innerHTML = "";
  recentTitle.style.display = list.length ? "block" : "none";

  for (let entry of list) {
    let row = document.createElement("div");
    row.className = "row";

    let name = document.createElement("span");
    name.textContent = entry.topic;

    let time = document.createElement("span");
    time.className = "time";
    time.textContent = label(entry.seconds);

    row.appendChild(name);
    row.appendChild(time);

    row.addEventListener("click", () => {
      topicInput.value = entry.topic;
      showTime(entry.seconds);
    });

    recentBox.appendChild(row);
  }
}

// Back to the idle state
function resetIdle() {
  clearInterval(timerId);
  startBtn.textContent = "Start";
  startBtn.classList.remove("stop");
  status.textContent = "";
  topicInput.disabled = false;
  [hrInput, minInput, secInput].forEach((el) => (el.disabled = false));
}

// Show a running session: counts down in the boxes and turns the button into Stop
function showActive(data) {
  startBtn.textContent = "Stop";
  startBtn.classList.add("stop");
  status.textContent = "Focusing on " + data.topic;
  topicInput.value = data.topic;
  topicInput.disabled = true;
  [hrInput, minInput, secInput].forEach((el) => (el.disabled = true));

  let endsAt = data.startedAt + data.hours * 3600 * 1000;

  function tick() {
    let left = Math.ceil((endsAt - Date.now()) / 1000);
    if (left <= 0) {
      chrome.storage.local.set({ startedAt: null });
      resetIdle();
      showTime(3600);
      return;
    }
    showTime(left);
  }

  tick();
  clearInterval(timerId);
  timerId = setInterval(tick, 1000);
}

// On open: show recent picks and any running session
chrome.storage.local.get(["startedAt", "hours", "topic", "recentSessions"], (data) => {
  renderRecent(data.recentSessions || []);

  let running = data.startedAt && data.hours &&
                data.startedAt + data.hours * 3600 * 1000 > Date.now();
  if (running) {
    showActive(data);
  } else {
    showTime(3600);
  }
});

// Start or stop the session
startBtn.addEventListener("click", () => {
  // Stop button: end the session now
  if (startBtn.textContent === "Stop") {
    chrome.storage.local.set({ startedAt: null }, () => {
      resetIdle();
      showTime(3600);
    });
    return;
  }

  let topic = topicInput.value.trim();
  let total = readSeconds();

  if (!topic) {
    status.textContent = "Enter a topic first.";
    return;
  }
  if (total <= 0) {
    status.textContent = "Set a time first.";
    return;
  }

  let hours = total / 3600;
  let startedAt = Date.now();

  chrome.storage.local.get(["recentSessions"], (data) => {
    let list = data.recentSessions || [];
    let entry = { topic: topic, seconds: total };
    let updated = [entry, ...list.filter((e) => !(e.topic === topic && e.seconds === total))].slice(0, 5);

    chrome.storage.local.set(
      { topic: topic, hours: hours, startedAt: startedAt, recentSessions: updated },
      () => window.close()  // close the popup once the session starts
    );
  });
});