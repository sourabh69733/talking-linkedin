// True only for the home feed itself. Single posts (/feed/update/...) are not the feed.
function isHomeFeed(address) {
  let url;
  try {
    url = new URL(address);
  } catch {
    return false;
  }
  return (
    url.origin === "https://www.linkedin.com" &&
    (url.pathname === "/feed" || url.pathname === "/feed/")
  );
}
