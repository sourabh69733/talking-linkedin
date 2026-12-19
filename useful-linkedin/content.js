// Sends the home feed to Jobs. Uses only the page address, never page content.
const JOBS = "https://www.linkedin.com/jobs/";

async function leaveFeed() {
  if (!isHomeFeed(location.href)) return;
  try {
    const { enabled } = await chrome.storage.local.get({ enabled: true });
    // The user may have moved on while the setting was being read.
    if (enabled === true && isHomeFeed(location.href)) {
      // replace() swaps the feed's history entry, so Back skips the feed.
      location.replace(JOBS);
    }
  } catch {
    // Setting not readable: leave normal LinkedIn.
  }
}

// Full page load.
leaveFeed();
// In-page navigation: address changes without a load, including Back and Forward.
navigation.addEventListener("currententrychange", leaveFeed);
// Page restored by Back or Forward from Chrome's page cache.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) leaveFeed();
});
