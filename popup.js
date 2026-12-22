document.getElementById("save").addEventListener("click", () => {
  let topic = document.getElementById("topic").value;
  chrome.storage.local.set({ topic: topic }, () => {
    document.getElementById("status").textContent = "Saved: " + topic;
  });
});