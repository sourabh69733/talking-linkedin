# Useful LinkedIn: end-to-end plan

Draft, 2026-12-20. Not agreed yet. No code for it is started.

Background and the choice of approach: [ideas/useful-linkedin.md](../ideas/useful-linkedin.md).
Mockups, Plain look: [Jobs](../mockups/jobs.html), [Network](../mockups/network.html),
[Messages](../mockups/messages.html).

No session has seen signed-in LinkedIn. Page addresses and "hidden" lists below
are what I expect. Each one gets confirmed against the saved pages before it
is built. See "Not verified" at the end.

## 1. How it works

- **Nothing is added to the page.** No buttons, bars or panels of ours. The
  extension only adds CSS and sets two marks on the page's `<html>` tag.
- **Top bar.** It is LinkedIn's own bar, restyled. Items are hidden by their
  link address: Home and Notifications go, the rest stays (Search, Jobs,
  Messaging with its unread count, My Network, Me). The Jobs mockup shows an
  on/off switch in the page. That moves to the toolbar popup.
- **Two layers of CSS.**
  - *Look*: colours, fonts, spacing, lines. It can never hide anything. A test
    enforces that.
  - *Tidy*: hides clutter. It only switches on after the page passes a check.
- **Fallback.** A page that is not recognised, or fails its check, gets no CSS
  from us at all. That is normal LinkedIn.
- **Switches** in the popup: one main switch, plus Jobs, Network, Messages,
  Feed block, and a few items inside them.

## 2. Rules for every page

- Never click, type, scroll, send or open pages.
- Never read text: no names, messages, job details. The script looks only at
  the page address and at structure (which parts exist and are visible).
- Ads and sponsored items stay visible. That includes sponsored messages and
  Premium offers.
- Sign-in, security check and settings pages are never touched.
- Dialogs (Easy Apply, share, confirm) get the look only. Tidy never applies
  inside a dialog.
- No network requests, no analytics. Nothing leaves the browser.

Two of these sharpen what PROJECT.md says today. See open question 1.

## 3. Recognising a page

1. **Address to page kind.** A pure function, like the feed check that exists:
   `/jobs/search/` is `jobs-search`, `/messaging/thread/...` is `messages`, and
   so on. Unknown address means no page kind and no CSS.
2. **Look goes on at once.** The script sets `data-ul="jobs-search"` on `<html>`
   at page start, so the look applies as the page draws, with no flash.
3. **Check, then tidy.** LinkedIn draws its pages late, so the script waits up
   to 5 seconds for the parts that page kind must have (its "must find" list).
   - All found and visible: it sets `data-ul-tidy`, and the hide rules apply.
   - Not found, or found but hidden or zero size: it removes `data-ul` too.
     The page is normal LinkedIn. See section 10 for what happens next.
4. **In-page moves.** LinkedIn changes pages without loading. Each address
   change runs steps 1 to 3 again.

What the CSS and the check may rely on, best first:

- Page parts with a meaning: `main`, `header`, `nav`, `aside`, `footer`,
  `[role="dialog"]`, `[role="search"]`, `form`, headings.
- Link addresses: `a[href*="/jobs/view/"]`, `a[href*="/messaging/thread/"]`,
  `a[href^="/in/"]`, `a[href*="/feed/"]`.
- What a part contains, with `:has()`: "the list item that holds a job link".
- Named data attributes, if the saved pages show stable ones.
- Never: scrambled class names. Never: label text, because it changes with the
  user's language.

If a part can only be found by a scrambled class name, it does not get hidden.
It keeps the look and stays on the page.

## 4. Jobs

| Page | Address | Stays | Hidden by tidy | Must find |
|---|---|---|---|---|
| Search: list and detail | `/jobs/search/`, `/jobs/collections/` | Search boxes, filters, job list, paging, full job detail, Apply, Save, company and hiring team, job alert switch | Footer links, side extras outside the list and detail | `main`, a search form, and either a job link or LinkedIn's "no results" block |
| One job | `/jobs/view/<id>/` | The whole job, Apply, Save, similar jobs | Footer, side extras | `main`, one top heading |
| Jobs home | `/jobs/` | Search, recent searches, recommended jobs, link to My jobs | "Post a job" and career-tip promos, footer | `main`, a search form |
| My jobs | `/my-items/saved-jobs/` | Tabs (saved, applied), list | Footer, side extras | `main`, a job link or the empty block |
| Easy Apply | dialog on a job page | Everything | Nothing | Dialogs get the look only |

- **Empty and error states.** "No matching jobs" and "something went wrong" are
  LinkedIn's own blocks. They stay, in our fonts and colours. A page that fails
  to load usually fails its check too, so it falls back to normal.
- **Look.** As in the mockup: white, one green accent, list rows split by thin
  lines, a big job title, facts in a row, text kept to a readable width.
- **Needs from you.** Saved pages: search with a job open, a search with no
  results, one job page, Jobs home, My jobs. Optional: Easy Apply open.
- **Done when**
  - Tests pass, including "nothing lost" (section 7) on every saved Jobs page.
  - Every job, Apply button and Save button on the saved pages is still visible.
  - The fallback drill passes: remove a must-find part from a saved page, get
    normal LinkedIn and a toolbar mark.
  - The manual check below passes on real LinkedIn.
- **Manual check**
  1. Search for a job. The list and the detail show in the new look.
  2. Click three jobs. Each detail opens. Apply and Save are there.
  3. Save a job, then find it in My jobs.
  4. Open Easy Apply and close it without sending. All fields were visible.
  5. Search for nonsense. LinkedIn's "no results" message shows.
  6. Switch Jobs off in the popup. Normal LinkedIn Jobs returns.
  7. Count the jobs on the first page with the switch on and off. Same number.

## 5. Network

| Page | Address | Stays | Hidden by tidy | Must find |
|---|---|---|---|---|
| Network home | `/mynetwork/`, `/mynetwork/grow/` | Invitations, the menu (Connections, Following and so on) | Suggestion grids such as "People you may know" (own switch), games, newsletter and event suggestions, footer | `main`, a link to the invitations page |
| Invitations | `/mynetwork/invitation-manager/`, `.../sent/` | Every invitation, its note, Accept, Ignore, Withdraw, tabs | Footer, side extras | `main`, a profile link or the empty block |
| Connections | `/mynetwork/invite-connect/connections/` | List, search, sort, Message | Footer, side extras | `main`, a profile link or the empty block |
| People search | `/search/results/people/` | Results, filters, Connect, Message, Follow, paging | Side promos, footer | `main`, a profile link or the "no results" block |
| Profile | `/in/<name>/` | Everything | Nothing | Top bar only in this plan |

- **Empty and error states.** "No pending invitations" and "no results" stay,
  restyled. Load errors fall back as in Jobs.
- **Look.** As in the mockup: a plain menu on the left, one person per row,
  the main action as a green button.
- **Needs from you.** Saved pages: Network home, invitations received, sent,
  connections, a people search. Plus your own profile page for the top bar.
- **Done when** the same four points as Jobs hold, and no invitation or its
  buttons are missing on any saved page.
- **Manual check**
  1. Open Network. Pending invitations show, with Accept and Ignore.
  2. Compare the invitation count with the switch on and off. Same number.
  3. Open Connections and search for a name you know. It is found.
  4. Search for people. Results show, with Connect or Message on each.
  5. Open a profile. It looks like normal LinkedIn, under our top bar.
  6. Switch "Suggestions" on. "People you may know" comes back.
  7. Switch Network off. Normal LinkedIn returns.

## 6. Messages

| Page | Address | Stays | Hidden by tidy | Must find |
|---|---|---|---|---|
| Conversation | `/messaging/`, `/messaging/thread/<id>/` | Everything in the Messages area: list, tabs, filters, search, the thread, the writing box, attachments, sponsored messages | Nothing | `main`, a conversation link or the empty block, a writing box |
| New message | `/messaging/thread/new/` | Everything | Nothing | `main`, a writing box |
| Chat windows docked on other pages | any | Everything, in LinkedIn's own look | Nothing | Not touched at all |

- **Messages has no tidy file.** The only things hidden on these pages are the
  Home and Notifications items in the top bar. See section 11.
- **Empty and error states.** "No messages", a search with no results, and
  LinkedIn's "message failed to send" stay. The error keeps LinkedIn's own
  colours so it still stands out.
- **Look.** As in the mockup: conversation rows split by lines, unread ones
  bold with a dot, your own messages on a light green block, a clear Send button.
- **Needs from you.** Saved pages: a conversation open with at least one unread
  one in the list, the new message screen, a message search with no results,
  and a Jobs page with a chat window docked. These hold other people's messages,
  so they matter most to keep private.
- **Done when**
  - "Nothing lost" passes with an empty hide list for the Messages area: every
    part visible before is visible after, on every saved Messages page.
  - On the saved page, unread rows still look different from read rows.
  - The fallback drill passes.
  - The manual check passes on real LinkedIn.
- **Manual check**
  1. Count conversations on the first screen, switch on and off. Same number.
  2. An unread conversation is bold with a dot. The top bar count matches.
  3. Open a long thread. Scroll up. Older messages load.
  4. Send a message to yourself or a friend. It appears in the thread.
  5. Attach a file and remove it. The buttons were all there.
  6. Check the Other tab and message requests. They open.
  7. On a Jobs page, open a docked chat window. It works as normal.
  8. Switch Messages off. Normal LinkedIn Messages returns.

## 7. Saved pages and testing

**Saving.** On each page: Chrome menu, Save page as, "Webpage, Complete", into
`~/useful-linkedin-pages/` (outside the repo). One subfolder per section. Save
at your normal window size. The repo is public, so these never go in it.
`.gitignore` gets a line for the folder name as a second guard.

**How a worker uses them**

- `tools/serve-saved.js` serves the folder to a throwaway Chrome as if it were
  `www.linkedin.com`, the way the shell was tested. Scripts in the saved pages
  are switched off and the browser is offline, so nothing can call LinkedIn.
- `tools/compare.js` loads each saved page twice, extension off and on, and
  checks "nothing lost": every part visible with it off is still visible with
  it on, unless it is on that page's hide list. It prints what was hidden, so a
  person can read the list.
- The worker reads the saved pages to find stable parts, builds the CSS, and
  takes screenshots next to the mockup.
- Workers never copy text from the saved pages into code, tests, commits or
  reports.

**Tests in the repo** use small hand-written pages with made-up content that
copy only the structure we depend on. They run with `node --test`.

**What saved pages can't show:** parts that load on scroll, hover menus, moving
between pages, and LinkedIn's later changes. The manual check on the real site
is the last gate for each section.

## 8. Code layout

```
useful-linkedin/
  manifest.json
  feed.js  content.js        feed block (exists)
  pages.js                   address to page kind, pure
  guard.js                   the check: sets or removes the marks on <html>
  background.js              toolbar mark when a page fell back
  styles/
    tokens.css               Plain colours, fonts, spacing
    bar.css                  LinkedIn's top bar, footer
    jobs.look.css      jobs.tidy.css
    network.look.css   network.tidy.css
    messages.look.css        no tidy file, on purpose
  popup.html  popup.css  popup.js   switches and status
  tests/
    feed.test.js (exists)  pages.test.js  guard.test.js
    css-rules.test.js        look files can't hide; tidy needs the checked mark
    pages/                   hand-written test pages, made-up content
  tools/
    serve-saved.js  compare.js     for the private saved pages
```

- Every rule starts with `html[data-ul~="<page kind>"]`. Tidy rules also need
  `[data-ul-tidy]`. Removing the marks removes everything.
- `css-rules.test.js` fails if a look file uses `display: none`, `visibility`,
  `opacity`, zero sizes, clipping or off-screen positions, or if a tidy rule
  lacks the checked mark.
- Switches are stored in `chrome.storage.local`. A section that is off gets no
  page kind.
- Permissions stay as they are: `storage` and `www.linkedin.com`.

## 9. Order and size

S is about one worker session. M is two or three.

| # | Step | Who | Size | Before it starts |
|---|---|---|---|---|
| 0 | Check the feed block on real LinkedIn | You | 10 min | Nothing |
| 1 | Save the Jobs pages | You | 15 min | Nothing |
| 2 | Test kit: serve saved pages, "nothing lost" compare | Worker | S | Step 1 |
| 3 | Base: page kinds, check and fallback, popup switches, toolbar mark | Worker | M | Step 0 passes, step 2 |
| 4 | Top bar | Worker | S | Step 3 |
| 5 | Jobs: search first, then one job, home, My jobs | Worker | M | Step 4 |
| 6 | Use Jobs for a week | You | 1 week | Jobs manual check passes |
| 7 | Network | Worker | M | Gate A, Network pages saved |
| 8 | Messages | Worker | M | Gate B, Messages pages saved |
| 9 | Use all three for two weeks | You | 2 weeks | Messages manual check passes |
| 10 | Decide about other people (section 12) | You | - | Step 9 |

- **Gate A, after the week on Jobs:** still switched on; no job or button went
  missing; any break ended in normal LinkedIn with a toolbar mark.
- **Gate B, before Messages:** Network passed its check and ran three days
  clean; LinkedIn's email alerts for new messages are on.
- One worker at a time. Steps 3, 4, 5, 7 and 8 share the same files.
- This puts Network before Messages. The earlier doc had Messages first. See
  open question 2.

## 10. Breakage

LinkedIn will change its pages. The plan is to fail towards normal LinkedIn,
make that visible, and make the fix small.

**What happens on a break**

- A must-find part is gone: the check fails, and the page is normal LinkedIn
  within 5 seconds.
- A part we hide can no longer be found: it shows again. Clutter comes back.
  Nothing is lost.
- A look rule stops matching: that part shows in LinkedIn's look. Ugly, safe.
- Not caught: LinkedIn adds something new that our look makes hard to see.
  The manual check and the "nothing lost" compare on fresh saved pages find it.

**How it gets noticed**

- The toolbar icon shows a mark. The popup says which page kind fell back and
  when: "Jobs search: LinkedIn changed, showing the normal page".
- Stored for that: page kind, date, extension version. No address, no text.
- A "Report" link opens a new GitHub issue with those three facts filled in.
  The user presses submit. Nothing is sent on its own.

**How it gets fixed fast**

1. Save the broken page again.
2. Run `compare.js`. It shows which must-find part or hide rule failed.
3. A worker fixes the one page kind. The files are small and split by section.
4. Reload the unpacked extension. Same day on your own browser.

For other people a fix waits on store review, days or more. Until then they
get normal LinkedIn on that page, which is the point of the fallback.

## 11. Messages safety

The worst failure is a message you never see. The design rules it out in layers:

1. **Nothing in the Messages area is hidden.** There is no tidy file for it,
   and "nothing lost" runs with an empty hide list for that area.
2. **Look rules can't hide.** `css-rules.test.js` blocks every hiding trick in
   look files, for all sections.
3. **Unread stays unread.** The look never sets weight or colour on a whole
   conversation row. A test on the saved page checks unread rows still differ.
4. **The top bar keeps Messaging and its count** on every page. A test checks
   no rule can match a link to `/messaging/`.
5. **Docked chat windows are not touched** on any page.
6. **The check is stricter here.** No conversation list or no writing box means
   normal LinkedIn. The script also checks both have a real size on screen
   after the look applies.
7. **We never touch sending.** No key handling, no clicks, no change to the
   writing box beyond colour and font.
8. **Its own switch, built last,** after the method held up on Jobs and Network.
9. **A backstop outside the extension:** keep LinkedIn's email alerts for new
   messages on. If the page ever fails in a way we didn't foresee, the email
   still arrives.

What is left: low-contrast text from a colour clash with something new. The
manual check covers it, and Messages colours stay close to black on white.

## 12. Other people using it

A separate decision, after step 9. Nothing here is started.

**What others did**

- Display-only extensions are live in the store. Control Panel for Twitter
  shows about 200,000 users on its
  [Chrome listing](https://chromewebstore.google.com/detail/control-panel-for-twitter/kpmjjdhbcfebfjgdnpjagcndoelnidfj).
  I found no report of pushback, but did not search hard for one.
- LinkOff, which hides parts of LinkedIn, is live with about 2,000 users.
- Unfollow Everything got a cease-and-desist and a lifetime ban from Facebook
  in 2021. Facebook pointed to automation and to its trademark
  ([the maker's account](https://knightcolumbia.org/content/facebook-banned-me-for-life-because-i-help-people-use-it-less)).
  We do neither, but it shows a platform can act against the maker.

**Steps if you go ahead**

1. **Name.** No "LinkedIn" in it, and wide enough for other sites later.
2. **Warning before install**, in the store text and on first run. Draft:
   "This changes how linkedin.com looks. LinkedIn's terms don't allow that,
   and LinkedIn says accounts using such tools can be restricted. Use it only
   if you accept that risk. Not made or approved by LinkedIn."
3. **Privacy policy page.** Short and true: settings and the last fallback note
   are stored in the browser; nothing is sent anywhere.
4. **Store account.** A one-time fee. New publishers can have two published
   extensions, so this and the chat panel would use both
   ([Google's publish page](https://developer.chrome.com/docs/webstore/publish)).
5. **Store forms.** One narrow purpose, a reason for each permission, the data
   use statement, "no remote code".
6. **Review.** Most finish "within a few days", some take "up to a few weeks".
   New developers and new extensions get a closer look
   ([review process](https://developer.chrome.com/docs/webstore/review-process)).
7. **Support.** Issues on GitHub. Every LinkedIn change means a new version
   and a new review.

**Risks to weigh then**

- Users' accounts: see the ideas doc. Low, not zero, and theirs to accept.
- Your own LinkedIn account, as the named maker.
- LinkedIn can see the changes from inside the page. We add nothing to hide
  from it, on purpose.
- A complaint from LinkedIn to Google can remove the listing.

## 13. Out of scope

- The phone app and LinkedIn's mobile site.
- Anything in the feed: filtering posts, a "better feed".
- Hiding ads, sponsored items or Premium offers.
- Any automation: auto connect, auto apply, auto reply, bulk actions.
- Reading or exporting data: job trackers, contact lists, message search of ours.
- AI features. The chat panel stays a separate extension.
- Restyling profiles, company pages, Learning, Recruiter, Sales Navigator, settings.
- A dark look, other looks, Firefox and Safari.
- Other sites, until LinkedIn has held up through step 9.
- The store listing itself, until you decide on section 12.

## 14. Open questions

1. **Rule wording.** OK to change PROJECT.md section 3 for this extension to:
   - "It adds nothing to the page. LinkedIn's top bar is restyled, not replaced."
     (Today it says "our own top bar".)
   - "It may check page structure: which parts exist and are visible. It never
     reads text."
   - "Nothing inside Messages is ever hidden."
2. **Order.** Network before Messages, so the riskiest section comes last?
3. **Suggestions.** Hide "People you may know" by default, with a switch?
4. **Mockups.** Do Messages and Network look right?

## Not verified

- Page addresses and what is on each page: from general knowledge, not from
  your signed-in pages.
- Whether LinkedIn's pages have enough stable parts to find things without
  scrambled class names. LinkOff's maker says LinkedIn scrambles them. If a
  section can't be done safely, it keeps the look and hides less.
- That saved pages keep the structure well enough to test against.
- "Control Panel for Twitter had no pushback": not found is not proof.
- The store fee amount, and whether the store allows sharing with a few
  testers only: not on the pages I read.
- When the two-extension limit began. Google's page states the limit but no date.
