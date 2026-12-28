// Hide every video title that doesn't contain the topic word
// Hide videos whose titles don't contain the topic, or restore them
function filterVideos(topic, focusOn) {
  let titles = document.querySelectorAll("a.ytLockupMetadataViewModelTitle");
  let keyword = topic.toLowerCase();

  for (let title of titles) {
    let text = title.textContent.toLowerCase();
    let card = title.closest("ytd-rich-item-renderer") || title;

    if (focusOn && !text.includes(keyword)) {
      card.style.display = "none";
    } else {
      card.style.display = "";
    }
  }
}

// Read the saved session and decide whether focus is active
function applyFocus() {
  chrome.storage.local.get(["topic", "hours", "startedAt"], (data) => {
    if (!data.topic || !data.startedAt) {
      return;
    }

    let endsAt = data.startedAt + data.hours * 60 * 60 * 1000;
    let focusOn = Date.now() < endsAt;
    filterVideos(data.topic, focusOn);
  });
}

// Run now, then every 2 seconds
applyFocus();
setInterval(applyFocus, 2000);