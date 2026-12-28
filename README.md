# Focus Lens

Focus Lens is a Chrome extension that helps you stay on one topic. Pick a topic and a time, and while the session runs, YouTube hides videos whose titles don't mention that topic. When the time is up, everything comes back.

## Features

- **Topic focus:** Videos on YouTube whose titles don't contain your topic are hidden during a session.
- **Session timer:** Set hours, minutes, and seconds, and watch the countdown in the popup.
- **Recent sessions:** Your last five topic-and-time combinations appear as one-click picks.
- **Stop anytime:** End a session early with the Stop button.
## How to install (no coding needed)

1. Download this repository. Click the green **Code** button on GitHub, then **Download ZIP**, and unzip it.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped `focuslens` folder.
5. Pin the Focus Lens icon from the puzzle-piece menu in the toolbar.
## Screenshots
<img width="439" height="298" alt="Screenshot 2026-12-28 at 9 16 50 PM" src="https://github.com/user-attachments/assets/8a49ce49-3fc5-43b2-ad9e-845ad62af790" />

<img width="384" height="318" alt="Screenshot 2026-12-28 at 9 20 43 PM" src="https://github.com/user-attachments/assets/02c63c48-6491-47f6-9a72-04dcc021def3" />

img width="1211" height="882" alt="Screenshot 2026-12-28 at 9 19 47 PM" src="https://github.com/user-attachments/assets/42493634-a7fd-430b-929b-d858cfe55731" />


<img width="1229" height="811" alt="Screenshot 2026-12-28 at 9 21 28 PM" src="https://github.com/user-attachments/assets/6e62ecf0-012a-4c57-b3d2-5442e5953f04" />

## How to use

1. Click the Focus Lens icon.
2. Type what you want to focus on, such as `DSA` or `cricket`.
3. Set the time, then click **Start**. The popup closes and the session begins.
4. Open YouTube. Videos without your topic word in the title are hidden.
5. To end early, reopen the popup and click **Stop**.

## Limitations

- Matching is based on the video title only, using a simple keyword check. A video about your topic that doesn't use the keyword in its title will be hidden.
- Works only on YouTube in Chrome (or Chromium-based browsers like Edge and Brave).
- YouTube changes its page layout from time to time. If filtering stops working, the selector in `content.js` may need updating.

## Project files

- `manifest.json`: extension settings and permissions
- `popup.html` / `popup.js`: the popup window and timer
- `content.js`: runs on YouTube and filters videos
- `PARKING_LOT.md`: ideas saved for later versions

## Roadmap

See `PARKING_LOT.md` for planned features, including smarter topic matching, minute-based input, and a Chrome Web Store release.

## Privacy

Focus Lens stores your topic, time settings, and recent sessions only in your browser's local storage. Nothing is sent to any server.

## License

MIT
