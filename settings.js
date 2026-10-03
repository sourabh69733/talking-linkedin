// Settings live only in chrome.storage.local. Never log them.

export const DEFAULTS = {
  provider: 'claude',
  anthropicKey: '',
  openaiKey: '',
  claudeModel: 'claude-sonnet-5-5',
  openaiModel: 'gpt-4.1-mini',
  resume: '',
};

export async function loadSettings() {
  const { settings } = await chrome.storage.local.get('settings');
  return { ...DEFAULTS, ...settings };
}

export async function saveSettings(settings) {
  await chrome.storage.local.set({ settings });
}

export function hasKey(settings) {
  return Boolean(settings.provider === 'openai' ? settings.openaiKey : settings.anthropicKey);
}
