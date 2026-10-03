// Side panel UI.
import { DEFAULTS, loadSettings, saveSettings, hasKey } from './settings.js';

const $ = (id) => document.getElementById(id);
const FIELDS = ['provider', 'anthropicKey', 'openaiKey', 'claudeModel', 'openaiModel', 'resume'];

let settings = { ...DEFAULTS };

init();

async function init() {
  settings = await loadSettings();
  bindSettings();
  if (!hasKey(settings)) showSettings(true);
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
