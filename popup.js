
let topicInput = document.getElementById("topic");
let status = document.getElementById("status");

// Load the saved topic when the popup opens
chrome.storage.local.get("topic", (data) => {
  if (data.topic) {
    topicInput.value = data.topic;
  }
});

document.getElementById("save").addEventListener("click", () => {
  let topic = topicInput.value;
  chrome.storage.local.set({ topic: topic }, () => {
    status.textContent = "Saved: " + topic;
  });
});