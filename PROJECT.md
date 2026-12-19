# Talking LinkedIn

Personal Chrome extension: a side panel that lets me chat with the LinkedIn page I am looking at.

Design concept (mockups + architecture): https://claude.ai/artifact/AN64NDLZ6gVwyFsER1dnFK

## 1. Goal (v0.1)

Open any LinkedIn page (job, profile, search results, feed), click "Use this page", then chat about it:

- "Which of these jobs fit my resume?"
- "Summarise this person's career. What could I learn from them?"
- "What's worth reading in this feed?"
- "Draft a connection note to this person."

I copy drafts and send them myself on LinkedIn.

## 2. Architecture

Fully client-side. No server, no sign-in.

- Chrome Manifest V3 extension with a side panel (`chrome.sidePanel`)
- On click: `activeTab` + `chrome.scripting.executeScript` grabs `document.body.innerText` of the current tab, once
- Resume text and API key (Claude or OpenAI) stored locally (`chrome.storage.local`)
- Model calls go straight from the extension to the provider using my own key
- Chat history kept per page URL

## 3. Rules (keep account risk low)

LinkedIn's terms ban scraping and extensions that modify or automate the site. This is a personal tool, so:

- Read a page only when I click. Never in the background.
- Never click, scroll, type or open pages on LinkedIn.
- Never send anything. Drafts are copied; I press Send.
- No `linkedin.com` host permission. Use `activeTab` only.
- Do not inject UI into LinkedIn pages in v0.1.

### Useful LinkedIn (separate extension)

The rules above stay as they are for the chat panel. The new extension that
restyles LinkedIn (plan: docs/plans/useful-linkedin.md) differs in two ways only:

- It may have the `www.linkedin.com` host permission.
- It may change how LinkedIn pages look: CSS and hiding clutter.

Limits on that:

- It adds nothing to the page. LinkedIn's top bar is restyled, not replaced.
- It may check page structure: which parts exist and are visible. It never
  reads text, and never stores or sends page content.
- Nothing inside Messages is ever hidden.
- It never clicks, types, scrolls or sends on LinkedIn.
- Ads stay visible.
- One switch brings back normal LinkedIn.
- Own browser only until publishing is decided separately.

## 4. Out of scope for v0.1

Job search across companies, LinkedIn data export upload, news brief, backend, sync.

## 5. Progress

- [x] Scaffold MV3 extension (manifest, side panel, service worker)
- [x] Settings: API key + resume (paste text)
- [x] "Use this page" capture
- [x] Chat with page + resume as context
- [x] Copy button on drafts
- [ ] Load unpacked and test on job, profile, search and feed pages

Useful LinkedIn:

- [x] Agree the look from the Jobs mockup
- [x] Extension shell: feed block, on/off switch (not yet tried on signed-in LinkedIn)
- [ ] Check the feed block on signed-in LinkedIn
- [ ] Test kit for saved pages
- [ ] Base: page kinds, check and fallback, popup switches
- [ ] Top bar
- [ ] Jobs restyle
- [ ] One week of real use
- [ ] Network restyle
- [ ] Messages restyle
- [ ] Two weeks with all three on

## 6. Decisions

- 2026-10-03: v0.1 is client-side only, user brings own API key.
- 2026-10-03: Do not drive chatgpt.com or automate LinkedIn. Read-on-click only.
- 2026-10-03: Plain JS ES modules, no build step. Load the repo folder unpacked.
- 2026-10-03: Chrome does not grant `activeTab` for clicks inside the side panel. The grant comes from opening the panel via the toolbar icon or Alt+Shift+L, or from the right-click item "Use this page in Talking LinkedIn". If the panel button gets an access error, it tells the user to use one of those.
- 2026-10-03: `contextMenus` permission added for that right-click item. It still reads only on click.
- 2026-10-03: Host permissions only for `api.anthropic.com` and `api.openai.com`. No LinkedIn host permission.
- 2026-10-03: Claude is called directly with the `anthropic-dangerous-direct-browser-access` header. Default model `claude-sonnet-5-5`; models are editable in Settings.
- 2026-10-03: Page text capped at 60k chars. Chats keyed by URL without hash and tracking params (`trk`, `refId`, ...).
- 2026-10-03: Non-streaming replies in v0.1.
- 2026-12-19: Useful LinkedIn will restyle LinkedIn's own pages, Jobs first, knowing this breaks their terms (User Agreement 8.2, item 15). It is a separate extension beside the chat panel, with its own rules in section 3.
- 2026-12-19: The look is "Plain" from docs/mockups/jobs.html. The extension lives in its own folder, `useful-linkedin/`, loaded unpacked separately from the chat panel.
- 2026-12-19: The repo is public on GitHub. Putting the extension in the Chrome Web Store is still undecided.
- 2026-12-20: Useful LinkedIn rules tightened: nothing is added to the page, structure checks only and never text, nothing hidden inside Messages.
- 2026-12-20: Build order is Jobs, Network, Messages. Messages is last because a missed message is the worst failure. Steps and gates: docs/plans/useful-linkedin.md section 9.
