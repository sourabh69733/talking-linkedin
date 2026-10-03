// Per-page records in chrome.storage.local: { url, title, text, capturedAt, messages }.

const PREFIX = 'chat:';
const TRACKING = /^(trk|trkInfo|trackingId|refId|lipi|originalSubdomain|midToken|midSig|eBP)$/i;

// Same page with different tracking params or hash maps to one chat.
export function pageKey(url) {
  try {
    const u = new URL(url);
    u.hash = '';
    for (const k of [...u.searchParams.keys()]) if (TRACKING.test(k)) u.searchParams.delete(k);
    return PREFIX + u.toString();
  } catch {
    return PREFIX + url;
  }
}

export async function getChat(key) {
  const got = await chrome.storage.local.get(key);
  return got[key] || null;
}

export async function saveChat(key, chat) {
  await chrome.storage.local.set({ [key]: chat, lastKey: key });
}

export async function getLastKey() {
  const { lastKey } = await chrome.storage.local.get('lastKey');
  return lastKey || null;
}

export async function clearAllChats() {
  const all = await chrome.storage.local.get(null);
  const keys = Object.keys(all).filter((k) => k.startsWith(PREFIX));
  await chrome.storage.local.remove([...keys, 'lastKey']);
}
