// Side panel UI.
import { DEFAULTS, loadSettings, saveSettings, hasKey } from './settings.js';
import { captureTab, isAccessError } from './capture.js';
import { pageKey, getChat, saveChat, getLastKey, clearAllChats } from './history.js';

const $ = (id) => document.getElementById(id);
const FIELDS = ['provider', 'anthropicKey', 'openaiKey', 'claudeModel', 'openaiModel', 'resume'];
const ACCESS_HINT =
  'Chrome has not given this extension access to the tab yet.\n' +
  'Right-click on the page and choose "Use this page in Talking LinkedIn", ' +
  'or reopen the panel from the toolbar icon on this tab, then try again.';

let settings = { ...DEFAULTS };
let key = null;   // storage key of the current page
let chat = null;  // { url, title, text, capturedAt, messages }

init();

async function init() {
  settings = await loadSettings();
  bindSettings();
  bindChat();

  key = await getLastKey();
  if (key) chat = await getChat(key);
  render();

  // Captures started from the right-click menu arrive via session storage.
  const { pendingCapture } = await chrome.storage.session.get('pendingCapture');
  if (pendingCapture) handlePending(pendingCapture);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'session' && changes.pendingCapture && changes.pendingCapture.newValue) {
      handlePending(changes.pendingCapture.newValue);
    }
  });

  if (!hasKey(settings)) showSettings(true);
}

// ---- Page capture ----

async function onUsePage() {
  hideNotice();
  $('useBtn').disabled = true;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || tab.id == null) throw new Error('No active tab found.');
    await usePage(await captureTab(tab.id));
  } catch (err) {
    showNotice(isAccessError(err) ? ACCESS_HINT : 'Could not read the page: ' + err.message);
  } finally {
    $('useBtn').disabled = false;
  }
}

async function handlePending(p) {
  await chrome.storage.session.remove('pendingCapture');
  showSettings(false);
  if (p.error) showNotice(isAccessError({ message: p.error }) ? ACCESS_HINT : 'Could not read the page: ' + p.error);
  else await usePage(p);
}

async function usePage(page) {
  hideNotice();
  if (!page.text) {
    showNotice('The page has no visible text yet. Wait for it to load, then try again.');
    return;
  }
  key = pageKey(page.url);
  const old = await getChat(key);
  chat = { ...page, messages: old ? old.messages : [] };
  await saveChat(key, chat);
  render();
}

// ---- Chat ----

function bindChat() {
  $('useBtn').addEventListener('click', onUsePage);
  $('clearBtn').addEventListener('click', async () => {
    if (!chat || !confirm('Clear the chat for this page?')) return;
    chat.messages = [];
    await saveChat(key, chat);
    render();
  });
}

function render() {
  const hasPage = Boolean(chat);
  $('clearBtn').hidden = !hasPage || chat.messages.length === 0;
  $('input').disabled = !hasPage;
  $('askBtn').disabled = !hasPage;
  $('suggestions').hidden = !hasPage || chat.messages.length > 0;

  const info = $('pageInfo');
  info.textContent = '';
  if (hasPage) {
    const t = document.createElement('strong');
    t.textContent = chat.title || chat.url;
    info.append(t, ` · ${ago(chat.capturedAt)} · ${chat.text.length.toLocaleString()} chars`);
    info.title = chat.url;
  } else {
    info.textContent = 'No page yet';
    info.title = '';
  }

  const box = $('messages');
  box.textContent = '';
  if (!hasPage) {
    box.append(el('p', 'empty', 'Open a LinkedIn page and click "Use this page".'));
    return;
  }
  for (const m of chat.messages) box.append(renderMessage(m));
  box.scrollTop = box.scrollHeight;
}

function renderMessage(m) {
  const wrap = el('div', 'msg ' + m.role);
  wrap.append(el('div', 'body', m.content));
  return wrap;
}

// ---- Settings ----

function bindSettings() {
  $('settingsBtn').addEventListener('click', () => showSettings($('settingsView').hidden));
  $('cancelSettings').addEventListener('click', () => showSettings(false));
  $('provider').addEventListener('change', syncProviderFields);
  $('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const next = {};
    for (const f of FIELDS) next[f] = $(f).value.trim();
    next.claudeModel ||= DEFAULTS.claudeModel;
    next.openaiModel ||= DEFAULTS.openaiModel;
    await saveSettings(next);
    settings = next;
    showSettings(false);
  });
  $('clearAllBtn').addEventListener('click', async () => {
    if (!confirm('Delete chat history for all pages?')) return;
    await clearAllChats();
    key = null;
    chat = null;
    render();
    showSettings(false);
  });
}

function showSettings(show) {
  if (show) {
    for (const f of FIELDS) $(f).value = settings[f] ?? '';
    syncProviderFields();
  }
  $('settingsView').hidden = !show;
  $('chatView').hidden = show;
  $('settingsBtn').textContent = show ? 'Back' : 'Settings';
}

function syncProviderFields() {
  const p = $('provider').value;
  for (const el of document.querySelectorAll('[data-for]')) el.hidden = el.dataset.for !== p;
}

// ---- Helpers ----

function showNotice(text) {
  $('notice').textContent = text;
  $('notice').hidden = false;
}

function hideNotice() {
  $('notice').hidden = true;
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function ago(ts) {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return new Date(ts).toLocaleDateString();
}
