let topicInput = document.getElementById("topic");
let hoursInput = document.getElementById("hours");
let status = document.getElementById("status");

// Load both saved settings when the popup opens
chrome.storage.local.get(["topic", "hours"], (data) => {
  if (data.topic) {
    topicInput.value = data.topic;
  }
  if (data.hours) {
    hoursInput.value = data.hours;
  }
});

document.getElementById("save").addEventListener("click", () => {
  let topic = topicInput.value;
  let hours = Number(hoursInput.value);
  chrome.storage.local.set({ topic: topic, hours: hours }, () => {
    status.textContent = "Saved: " + topic + " for " + hours + " hour(s)";
  });
});