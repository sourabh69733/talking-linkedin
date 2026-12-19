# Useful LinkedIn

Chrome extension that opens Jobs instead of LinkedIn's home feed. Single posts still open. It looks only at the page address, never at page content, and sends nothing anywhere.

LinkedIn's terms don't allow changing how their site works, so there is some risk to your account. See [the plan](../docs/ideas/useful-linkedin.md).

## Load unpacked

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and pick this `useful-linkedin` folder, not the repo root.
3. Pin **Useful LinkedIn** from the puzzle icon.
4. Reload any LinkedIn tabs that were already open.

The switch is in the toolbar popup. A change applies the next time the feed opens.

## Tests

From the repo root:

```bash
node --test useful-linkedin/tests/feed.test.js
```

## Manual check

1. Open `https://www.linkedin.com/feed/`. You should land on Jobs.
2. Open Messaging, then click **Home**. You should land on Jobs.
3. Press Back. You should return to Messaging, not bounce to Jobs.
4. Open a single post, for example from a message. It should open.
5. Turn the switch off and click **Home**. The normal feed should open.
