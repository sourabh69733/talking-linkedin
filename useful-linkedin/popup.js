const toggle = document.getElementById("switch");
const error = document.getElementById("error");

function show(enabled) {
  toggle.setAttribute("aria-checked", String(enabled));
}

function fail(message) {
  error.textContent = message;
  error.hidden = false;
}

async function load() {
  try {
    const { enabled } = await chrome.storage.local.get({ enabled: true });
    show(enabled === true);
    toggle.disabled = false;
  } catch {
    fail("Can't read the setting, so LinkedIn stays normal.");
  }
}

toggle.addEventListener("click", async () => {
  const enabled = toggle.getAttribute("aria-checked") !== "true";
  toggle.disabled = true;
  error.hidden = true;
  try {
    await chrome.storage.local.set({ enabled });
    show(enabled);
  } catch {
    fail("Can't save the setting. Nothing changed.");
  }
  toggle.disabled = false;
  toggle.focus();
});

load();
