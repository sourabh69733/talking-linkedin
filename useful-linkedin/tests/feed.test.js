const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = (name) => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const JOBS = "https://www.linkedin.com/jobs/";
const FEED = "https://www.linkedin.com/feed/";

// feed.js is a plain browser script, so load it the way the browser does.
const page = vm.createContext({ URL });
vm.runInContext(read("feed.js"), page);

const cases = [
  ["https://www.linkedin.com/feed", true],
  ["https://www.linkedin.com/feed/", true],
  ["https://www.linkedin.com/feed/?x=1", true],
  ["https://www.linkedin.com/feed?x=1", true],
  ["https://www.linkedin.com/feed/#top", true],
  ["https://www.linkedin.com/feed/update/urn:li:activity:1/", false],
  ["https://www.linkedin.com/feed/hashtag/jobs/", false],
  ["https://www.linkedin.com/feedback/", false],
  ["https://www.linkedin.com/", false],
  ["https://www.linkedin.com/jobs/", false],
  ["https://www.linkedin.com/jobs/?next=/feed/", false],
  ["https://example.com/feed/", false],
  ["https://www.linkedin.com.example.com/feed/", false],
  ["http://www.linkedin.com/feed/", false],
  ["not an address", false],
];
for (const [address, expected] of cases) {
  test(`isHomeFeed ${address} is ${expected}`, () => {
    assert.equal(page.isHomeFeed(address), expected);
  });
}

// Runs content.js against a fake page. Returns the fake and the redirects it made.
function open(address, get) {
  const replaced = [];
  const listeners = {};
  const listen = (name, run) => { listeners[name] = run; };
  const location = { href: address, replace: (to) => replaced.push(to) };
  const context = vm.createContext({
    URL,
    location,
    chrome: { storage: { local: { get } } },
    navigation: { addEventListener: listen },
    window: { addEventListener: listen },
  });
  vm.runInContext(read("feed.js"), context);
  vm.runInContext(read("content.js"), context);
  return { location, listeners, replaced };
}
const settle = () => new Promise(setImmediate);
const unset = async (defaults) => defaults;

test("on by default: the feed goes to Jobs", async () => {
  const { replaced } = open(FEED, unset);
  await settle();
  assert.deepEqual(replaced, [JOBS]);
});

test("in-page move to the feed goes to Jobs", async () => {
  const fake = open("https://www.linkedin.com/mynetwork/", unset);
  await settle();
  assert.deepEqual(fake.replaced, []);
  fake.location.href = FEED;
  fake.listeners.currententrychange();
  await settle();
  assert.deepEqual(fake.replaced, [JOBS]);
});

test("off: the feed stays", async () => {
  const { replaced } = open(FEED, async () => ({ enabled: false }));
  await settle();
  assert.deepEqual(replaced, []);
});

test("setting can't be read: the feed stays", async () => {
  const { replaced } = open(FEED, async () => { throw new Error("no storage"); });
  await settle();
  assert.deepEqual(replaced, []);
});

test("user left the feed while the setting was being read: no redirect", async () => {
  const { location, replaced } = open(FEED, unset);
  location.href = "https://www.linkedin.com/messaging/";
  await settle();
  assert.deepEqual(replaced, []);
});
