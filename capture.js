// Reads the visible text of one tab, once. Only ever called from a user click.
// Uses activeTab + scripting. The injected function only reads; it never clicks, types or scrolls.

const MAX_CHARS = 60000;

export async function captureTab(tabId) {
  const [res] = await chrome.scripting.executeScript({
    target: { tabId },
    func: () => ({
      url: location.href,
      title: document.title,
      text: document.body ? document.body.innerText : '',
    }),
  });
  if (!res || !res.result) throw new Error('The page returned nothing.');
  const { url, title, text } = res.result;
  return { url, title, text: clean(text), capturedAt: Date.now() };
}

export function isAccessError(err) {
  return /cannot access|permission|activeTab|cannot be scripted|chrome:\/\//i.test(String(err && err.message));
}

function clean(text) {
  const out = String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return out.length > MAX_CHARS ? out.slice(0, MAX_CHARS) + '\n[...truncated]' : out;
}
