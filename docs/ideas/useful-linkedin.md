# Useful LinkedIn

Direction agreed 2026-12-19: restyle LinkedIn's pages (option A), Jobs first,
in the Plain look. The feed block is built.

The full plan for Jobs, Network and Messages is in
[plans/useful-linkedin.md](../plans/useful-linkedin.md). Where the two differ, the plan wins.

Idea: a browser extension that keeps the useful parts of LinkedIn, drops the
rest, and looks and feels different. Anyone can use it. LinkedIn is first,
other apps may follow.

## Recommendation

Sourabh picked option A on 2026-12-19: hide and restyle LinkedIn's own pages.
Claude had suggested C first, for lower account risk.

Do A one section at a time, starting with Jobs, and include C's feed block from
day one. Skip option B.

This breaks LinkedIn's terms (section 8.2, item 15). Anyone else who installs it
must be told that first.

## What stays, what goes

| Stays | Goes |
|---|---|
| Jobs: search, saved, applied | Home feed |
| Messages | News, games, "people also viewed" style extras (only A or B can hide these) |
| Network: invites, connections | Notifications, off by default |
| Profiles and people search | |
| Single posts opened from a link or message | |

Each section gets an on/off switch, so other people can pick their own set.

## The conflict

PROJECT.md section 3 says no injected UI in v0.1, no `linkedin.com` host
permission, and read only on click. This idea needs at least the host
permission. Options A and B also need page changes. Sourabh agreed
to that for this extension only on 2026-12-19. "Never automate" stays in every option.

### What LinkedIn says

[User Agreement](https://www.linkedin.com/legal/user-agreement), effective
2025-11-03, section 8.2:

- Item 15 bans it directly: "Overlay or otherwise modify the Services or their
  appearance". Its examples are inserting elements and hiding ads.
- Item 14 bans "simulating the appearance or function of the Services".
- Item 2 bans browser plugins that "scrape or copy the Services".
- Item 12 bans deep links to LinkedIn for most purposes without consent. Read
  strictly, even a home screen with links to Jobs is covered.
- Section 3.4 lets them restrict, suspend or close an account for any of this.

The [help page on extensions](https://www.linkedin.com/help/linkedin/answer/a1341387)
also names extensions that modify the site's appearance, and says members who
use them risk a restricted account. It lists no exception for ad blockers or
accessibility tools.

### What the Chrome Web Store says

[Program policies](https://developer.chrome.com/docs/webstore/program-policies/policies):

- No rule against changing another site, or against breaking another site's terms.
- One narrow purpose per extension, and the fewest permissions that work.
- Don't infringe trademarks or imply LinkedIn made or approved it.
- A privacy policy is needed if it handles any user data.

### Real risk

**Users' accounts: low for C, low to medium for A, highest for B.** This is a
judgement, LinkedIn publishes no numbers.

- LinkedIn does check for extensions. Press reports say its site tests for
  about 6,000 known ones, and that it told BleepingComputer this is to catch
  scraping and other terms violations
  ([BleepingComputer](https://www.bleepingcomputer.com/news/security/linkedin-secretely-scans-for-6-000-plus-chrome-extensions-collects-data)).
  I only saw search summaries, the article itself would not load.
- The one enforcement case I found, Teamfluence, is a sales tool, not a feed hider.
- One [LinkedIn Feed Blocker](https://chromewebstore.google.com/detail/linkedin-feed-blocker/dijpdmknlincdehpemajfobhfcmjkhof/reviews)
  user says LinkedIn keeps kicking them out and thinks they are scraping. The
  cause isn't proven.
- The chance looks small, but the loss is big: a LinkedIn account matters most
  to someone job hunting. Users must be told before they install.

**Publishing: allowed by Chrome, but LinkedIn can object.**

- Similar extensions are live, checked 2026-12-19:
  [LinkOff](https://chromewebstore.google.com/detail/linkoff-filter-and-custom/maanaljajdhhnllllmhmiiboodmoffon)
  and LinkedIn Feed Blocker, about 2,000 users each.
- LinkedIn could still complain to Google, send a legal letter, or restrict the
  publisher's own account.
- Use a neutral name without "LinkedIn" or its logo. That also suits adding
  other apps later.

## Options

| | A. Hide and restyle | B. Our own interface on top | C. Own home, feed blocked |
|---|---|---|---|
| How | CSS and a content script on LinkedIn's pages | Read the loaded page, draw our own screens over it | Opening the feed lands on our page, which links to the chosen sections |
| Look we can change | Medium to high: colours, fonts, spacing, hidden parts. Layout is still theirs | All of it | Our home: all. LinkedIn's pages: none |
| Breaks when LinkedIn changes | Often | Most often, and worse: a missed message or job | Rarely: only if page addresses change |
| Against the terms | Yes, item 15 | Yes, items 15 and 14, and likely 2 | No page changes. Item 12 on a strict reading |
| Account risk | Low to medium | Highest | Low |
| Effort | Medium, then constant fixes | Large, then constant fixes | Small |

Breakage in A is real. LinkOff's developer wrote in June 2026 that LinkedIn
changes and scrambles the names such extensions rely on. Reviews from March to
August 2026 say it stopped working, and the
[project](https://github.com/njelich/LinkOff) is looking for a new maintainer.

B has one more problem: to send a message or apply from our screen, our buttons
would have to press LinkedIn's buttons. That breaks our own "never click, type
or send" rule.

## What none of them can do

- Touch the LinkedIn phone app or its notifications. On the phone, the move is
  to delete the app and use LinkedIn on the laptop.
- Show anything LinkedIn doesn't already show you.
- Change job ranking or stop LinkedIn's own tracking.

## Smallest first version

Jobs restyled, feed gone, on Sourabh's browser only.

- Opening the home feed goes to Jobs. Links to single posts still work.
- Jobs gets the new look: our colours, fonts and spacing, a slim top bar with
  only Jobs, Messages and Network, side clutter hidden.
- One switch turns everything off and brings back normal LinkedIn.
- Messages and Network keep LinkedIn's look until Jobs holds up.

How to keep it safe and less fragile:

- Mostly CSS, plus a small script that marks which section is open. It never
  reads, stores or sends page content, and never clicks, types or sends.
- Rely on page addresses, roles and labels, not LinkedIn's scrambled class names.
- If something isn't recognised, show LinkedIn's normal page. Never risk hiding
  a message or a job.
- Leave ads visible. The terms name hiding ads directly.
- Permissions: `storage` and `www.linkedin.com` only. No server, no AI key.

Worth continuing if, after a week, it is still switched on and hasn't broken.

### Steps

1. Mockup of the Jobs page, to agree the look before any code.
2. Extension shell: feed block, on/off switch.
3. Jobs restyle.
4. A week of real use, then Messages, then Network.
5. Publishing is a separate decision after that.

Step 3 needs a saved copy of the signed-in Jobs page from Sourabh, since no
session signs in to LinkedIn. It holds personal data, so it stays out of git.

## The v0.1 chat panel

Sits beside it, as a separate extension. Don't merge them:

- The chat panel keeps its stricter rules (no LinkedIn permission, read on click).
- Chrome wants one narrow purpose per extension.
- The chat panel needs an API key and sends page text to an AI. Most people
  won't set that up, and it adds risk for them.

## Settled

- 2026-12-19: PROJECT.md section 3 allows the `linkedin.com` permission and
  page changes for this extension only.
- 2026-12-19: The look is Plain, from the mockup.
