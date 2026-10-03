// Service worker. Opens the side panel from the toolbar icon. Never reads pages on its own.

chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch(() => {});
