# Talking LinkedIn

Chrome side panel that lets you chat with the page you are viewing, with your resume as context. Reads a page only when you click. Never clicks, types, scrolls or sends anything on LinkedIn. See [PROJECT.md](PROJECT.md).

This repo also holds a second, separate extension: [Useful LinkedIn](useful-linkedin/README.md), which opens Jobs instead of the home feed. It changes how LinkedIn behaves, which LinkedIn's terms don't allow, so using it puts your account at some risk.

## Load unpacked

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and pick this folder.
4. Pin **Talking LinkedIn** from the puzzle icon in the toolbar.

After code changes, click the reload icon on the extension card.

## Use

1. Click the toolbar icon (or press `Alt+Shift+L`) on a LinkedIn tab to open the panel.
2. First time: in **Settings**, pick a provider, paste your API key and resume, and save.
3. Click **Use this page**, then ask a question or tap a suggestion.
4. Click **Copy** on a draft and send it yourself on LinkedIn.

If the panel says it has no access to the tab, right-click the page and choose **Use this page in Talking LinkedIn**. Chrome only grants tab access on the toolbar icon, shortcut or right-click menu, not on clicks inside the panel.

## Files

- `manifest.json` MV3 manifest (`activeTab`, `scripting`, `storage`, `sidePanel`, `contextMenus`)
- `background.js` opens the panel, handles the right-click capture
- `capture.js` one-shot read of `document.body.innerText`
- `sidepanel.*` UI
- `settings.js`, `history.js` local storage
- `llm.js` Claude and OpenAI calls
