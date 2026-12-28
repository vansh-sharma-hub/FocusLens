// Hide every video title that doesn't contain the topic word
function hideOffTopicVideos(topic) {
  let titles = document.querySelectorAll("a.ytLockupMetadataViewModelTitle");
  let keyword = topic.toLowerCase();

  for (let title of titles) {
    let text = title.textContent.toLowerCase();
    if (!text.includes(keyword)) {
      // Hide the whole video card if we can find it, otherwise just the title
      let card = title.closest("ytd-rich-item-renderer") || title;
      card.style.display = "none";
    }
  }
}

// Read the saved session and filter only if it's still active
function applyFocus() {
  chrome.storage.local.get(["topic", "hours", "startedAt"], (data) => {
    if (!data.topic || !data.startedAt) {
      return;
    }

    let endsAt = data.startedAt + data.hours * 60 * 60 * 1000;
    if (Date.now() < endsAt) {
      hideOffTopicVideos(data.topic);
    }
  });
}

// Run now, then again every 2 seconds, because YouTube loads new videos as you scroll
applyFocus();
setInterval(applyFocus, 2000);