// Service worker. Opens the side panel and handles the right-click "Use this page" item.
// It never reads a page on its own: capture only runs inside a user click handler.
import { captureTab } from './capture.js';

const MENU_ID = 'use-page';

chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch(() => {});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID,
      title: 'Use this page in Talking LinkedIn',
      contexts: ['page', 'selection', 'link', 'image'],
    });
  });
});

// A context menu click grants activeTab for that tab.
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab || tab.id == null) return;
  // Must run synchronously inside the user gesture.
  chrome.sidePanel.open({ windowId: tab.windowId }).catch(() => {});
  captureTab(tab.id)
    .then((page) => chrome.storage.session.set({ pendingCapture: page }))
    .catch((err) => chrome.storage.session.set({ pendingCapture: { error: String(err.message || err) } }));
});
