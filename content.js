chrome.storage.local.get(["topic", "hours", "startedAt"], (data) => {
  if (!data.topic || !data.startedAt) {
    console.log("FocusLens: no focus session saved");
    return;
  }

  let endsAt = data.startedAt + data.hours * 60 * 60 * 1000;
  let now = Date.now();

  if (now < endsAt) {
    console.log("FocusLens: focus mode ON for", data.topic);
  } else {
    console.log("FocusLens: focus session ended");
  }
});