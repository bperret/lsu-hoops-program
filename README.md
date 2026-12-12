# LSU Hoops Gameday Program

A living gameday program for the 2026-27 LSU men's basketball season. Built as one self-contained page (`index.html`) and published as a Claude artifact. A new edition every Monday afternoon, after the AP and Coaches polls come out.

- **Cadence:** weekly, Mondays
- **Current version:** 3.0.1
- **Data as of:** Dec. 7, 2026 edition (10-0, AP No. 14, Coaches No. 16). Polls Dec. 7; NET Dec. 6; Torvik ratings and win chances Dec. 7; player averages through Dec. 5. Tournament odds (`MAKE`, `PROJ`, `TITLE`) are older and carry their own dates.

## At A Glance

| Item | Detail |
|---|---|
| App | Live site: https://lsu-hoops-program.vercel.app. Claude artifact: https://claude.ai/artifact/YSuoNvg6KJe1rpYfKpmVos |
| Status | Seasonal (2026-27 season) |
| Users and access | Public. Benton edits. |
| Hosting | GitHub (`main`) deployed by Vercel, plus the Claude artifact (slug `fea96e7f-7452-45a0-91d6-48a795b5189e`) |
| Code | `index.html` (the whole site); `tools/` for odds and team averages |
| Data | Plain constants at the top of the script in `index.html` (see Where the data lives) |
| Automation | Two scheduled tasks: the daily result patch and the Monday edition (both also update the Arizona app) |
| Changelog | The Changelog section at the end of this README (the daily result patch writes there) and the page's `LOG` constant |
| Version | In the bullet list above (the scheduled tasks update it) |
| Related docs | [MONDAY.md](MONDAY.md), sister app [Arizona Hoops](https://github.com/bperret/arizona-hoops-program), [App Documentation Standard](https://claude.ai/artifact/UFpn4v3AfbNLw3tGeZheRZ) |

## Making Changes

Follow the shared checklist in the [App Documentation Standard](https://claude.ai/artifact/UFpn4v3AfbNLw3tGeZheRZ). Specific to this app:

- The scheduled tasks edit the version and data-date bullets at the top of this README and its Changelog section. Keep those names and keep the changelog here, or update both scheduled tasks and MONDAY.md in the same change.
- Edit data, not styles, in routine updates. Never hard-code what is derived from `G`.
- Run `node --check` on the last script block and the Playwright check at 390 and 1280 wide before every push.

## Pages

| Page | What it holds |
|---|---|
| Cover | Record, ranking, tournament odds, ticket stub for the next game |
| Schedule | Next-game card with countdown, upcoming and results views, filters, Torvik win odds, box scores, calendar links |
| Roster | Player cards with season stats; tap for background, stats, highlights, YouTube link; coaching staff |
| Stats | Team vs opponent, NCAA NET, Torvik ratings and four factors, sortable player table |
| March odds | Tournament odds, seed projections, title odds, how the 76-team field works |
| How we play | Scouting report and press diagram |
| Legend of tPear | Will Wade's saga (`SAGA`, `LORE`, `ERAS`); add to the Epilogue as the season goes |
| Storylines | SEC vote, how the roster came together, Rumor Mill |
| Future Tigers | 2027 recruiting class |
| Tradition | Program history |
| Fan guide | Season calendar, how to watch, glossary |
| About (unlisted) | Changelog, update checklist, sources. No menu link; opens only at `#desk-b7q4`. Not secure: the repo and page source are public. |

## Where the data lives

All content is in plain arrays at the top of the script in `index.html`:

| Constant | Contents |
|---|---|
| `EDITION` | Weekly edition label, dates, results-through date, end of the coming week (drives the "This week" scouting and the stale notice) |
| `VERSION`, `UPDATED`, `RANK` | Version, update date, AP rank |
| `G` | Every game. Finished games have `s` (score), `lsu` and `opp` box rows, `top`, `rec`. Upcoming games have `t` (ISO time, Central; empty when the tip time is TBA), `day` (date only, used for This Week when `t` is empty), `tv`, `wp` (Torvik win %), `pj` (projected score) |
| `P` | Players: bio, per-game stats `st`, highlights, watch note |
| `TEAM`, `KP`, `TR` | Team per-game stats, NCAA NET (the `KP` name is kept), Torvik |
| `ODDS`, `PROJ`, `TITLE` | Tournament odds, bracket projections, title odds |
| `POLLS`, `NEWS` | Weekly AP and Coaches ranks; daily-dose headlines (newest first) |
| `RECRUITS`, `SCOUT` | 2027 signees; full scouting report per opponent in the coming week, matched by opponent name: record, conference, coach, team colors (c1, c2), team snapshot rows, lineupLabel ("Probable starters" when a lineup is reported, else "Players to know"), five players (number, name, pos, class, from, one-line stat, expandable stat pairs, note), bench note, keys to the game, sources. Sourced numbers only; leave a field blank rather than guess. Take jersey numbers, height, class and hometown from the opponent's official athletics roster page |
| `RAFTERS` | Retired jerseys shown on the Tradition page |
| `RUMORS` | Rumor Mill cards on the Storylines page (the page shows the top 6 by heat; keep at most 6 entries each week): title, claim, heat 1-5, reality check, source label and link. Real chatter only, labeled unverified; never crimes, personal conduct, health or family claims |
| `LOG`, `SRCS` | Changelog and source dates shown on the About page |

Box rows are FG, FGA, 3P, 3PA, FT, FTA, ORB, TRB, AST, STL, BLK, TOV, PF.

Record, projected finish, next game, countdown and the status strip are all derived from `G`. Do not hard-code them.

## Monday edition

Follow [MONDAY.md](MONDAY.md). It updates this app and the Arizona app in one run, uses only sources a plain web fetch can read (no browser), and lists each source's freshness check. Every edition rewrites the cover, Storylines and Rumor Mill, not just the data.

Fan sources: TigerDroppings LSU Basketball board and Rant. Reddit is blocked for Claude's web tools, so use r/LSUbasketball only when Benton pastes posts or screenshots into the Monday session; never work around the block.

Tools: `tools/torvik_odds.py` (win chances from Torvik's ratings file), `tools/team_avg.js` (team averages from the box rows).

## Sources

Sports-Reference, ESPN, LSU Athletics, NCAA NET, Bart Torvik (ratings file), TeamRankings, ESPN Bracketology (Lunardi), VegasInsider, Fanatics via Yahoo, NCAA.org, AP, CBS Sports, On3, Tiger Rag, The Reveille, And The Valley Shook, TigerDroppings.

## Accessibility and mobile

- Skip link. Each page title takes focus on navigation, and a live region announces the page.
- Bottom tab bar under 700px (Home, Games, Roster, Stats, More), with safe-area padding.
- Status strip with record, last five and next game on every page.
- All targets 44px or larger. Visible gold focus ring.
- Tables have captions, row and column headers, sticky first column, and `aria-sort` on sortable headers.
- Dialogs return focus to the control that opened them. Esc closes them.
- Win and loss are shown as text, not by color alone.
- Spinning ball stops under reduced motion. Light and dark themes.

## Daily result patch

A scheduled task runs every morning at 6:47 a.m. Central, except Mondays. If a game has finished and has no score yet, it adds the result, the record, scoring averages, confirmed shooting, one news line and any standout highlight, then pushes to main. Polls, ratings, odds, scouting and rumors wait for the Monday edition. Both scheduled tasks (daily result patch and Monday edition) push to GitHub, which deploys to Vercel, and then republish the Claude artifact (slug fea96e7f-7452-45a0-91d6-48a795b5189e). Benton approved automatic republishing on Dec. 2, 2026. If a run has no artifact tools, its report says the Claude link still needs a republish.

## Changelog

### 3.0.1 (Dec. 12, 2026)
- Legend records computed from `G` (`{REC}`, `{ALL}` tokens); ULM copy shows both reports; NEWS in date order; link-preview meta tags; `tools/check.js` (run `node tools/check.js` before every push).

### 3.0 (Dec. 8, 2026)
- KenPom dropped. The stats page's first ratings table is now the NCAA NET (rank, quadrant records, Wins Above Bubble); `KP` holds it. Every KenPom line in the copy now cites NET or Torvik.
- Player season stats from Sports-Reference through Dec. 5 (10 games).
- New `MONDAY.md`: the browser-free Monday workflow with sources, the cache rule and freshness checks. New `tools/team_avg.js`.

### 2.9 (Dec. 8, 2026)
- Torvik ratings from `https://barttorvik.com/2027_team_results.csv` (WebFetch reads it; no browser needed): `TR` T-Rank and efficiencies, quality games, Wins Above Bubble. `tools/torvik_odds.py` recomputes `wp` and `pj` for every remaining game from those ratings; labels say "Torvik ratings".
- Insight cards rewritten; 2-point % from box scores.
- Monday checklist: refresh `tools/torvik_odds.py` ratings from the CSV and paste its output into `G`. KenPom still needs a browser or an approved fetch.

### 2.8 (Dec. 8, 2026)
- Copy pass for Houston week: cover headline and cards, Storylines (Houston preview, settlement follow-up, timeline), `RUMORS` from this week's TigerDroppings threads, Hofstra highlights in `P[].hl`, How We Play cards, `SAGA` Now chapter.
- Hofstra `opp` turnovers corrected to 15.
- Every Monday edition rewrites the cover, Storylines and Rumor Mill, not just the data constants.

### 2.7 (Dec. 7, 2026)
- Monday edition: AP No. 14, Coaches No. 16; POLLS row; NEWS.
- Wake Forest and Hofstra box rows filled from CBS Sports box scores; their `note` fields removed. `TEAM` is now computed from all `G` box rows.
- `SCOUT`: Houston kept, High Point added, Wake Forest and Hofstra removed. `EDITION.weekEnd` is Dec. 21. High Point's tip time is TBA, so it carries a new `day` field and the This Week filter now accepts `t` or `day`.
- `RUMORS` refreshed (forfeit thread; settled-vote items marked moot).
- Run without a browser: KenPom, Torvik, `wp`/`pj`, `ODDS`, `PROJ`, `TITLE` and `P[].st` were not refreshed. Refresh them first next Monday.

### 2.6.5 (Dec. 5, 2026)
- Theme button: inline SVG icons (`.ti`, drawn in currentColor) replace the emoji; the phone button centers the icon and label with an 8px gap.

### 2.6.4 (Dec. 5, 2026)
- Cover ticket stub: venue text (`tkV`) is scaled to fit the stub, fixing NEUTRAL overflowing on neutral-site games.

### 2.6.3 (Dec. 5, 2026)
- Result patch: Hofstra W 86-63.
- Soft refresh: Houston `SCOUT` entry; `EDITION.weekEnd` moved to Dec. 14 so the Houston preview shows in This Week. SEC settlement: Storylines and cover card updated, Wade's three suspended games marked with `n` in `G`, expected ULM forfeit noted (record stays derived from `G` until the forfeit is applied; then set that game's result accordingly).

### 2.6.2 (Dec. 3, 2026)
- Copy pass: fan-voice headings (How Good Are We?, How We Play, We Win on Defense), colon headlines, shorter card titles, tighter paragraphs, Rumor Mill ends "Chatter, not news."

### 2.6.1 (Dec. 2, 2026)
- Reed Vial card; support grid three by three.

### 2.6 (Dec. 2, 2026)
- Support staff and leadership cards. `STAFF` entries now carry `grp` (coach, support, lead) and `em` (role emoji). Coaches show initials; others show the emoji. `SUPPORT` removed.

### 2.5 (Dec. 2, 2026)
- Coach cards. `STAFF` is now a list of objects: id, name, role, ini (badge text), line, facts, big (key numbers), rec (head coaching record rows), path (career steps), bg, lsu, dyk, q, url. `legend:1` makes a tile link to the Legend of tPear instead of opening a card. `SUPPORT` lists support staff.

### 2.4.3 (Dec. 2, 2026)
- Midweek result patch: Wake Forest W 84-80. A finished game may omit `lsu`/`opp` box arrays and carry a `note` instead; the game sheet then shows the note. Fill in the box arrays at the Monday edition.

### 2.4.2 (Dec. 1, 2026)
- Smaller theme button on desktop.

### 2.4.1 (Dec. 1, 2026)
- Theme switch (Auto, Dark, Light), saved in localStorage as `lsu-theme`.

### 2.4 (Dec. 1, 2026)
- Legend of tPear: centered timeline, emoji badges, chapter jump buttons, non-LSU chapters muted. In `SAGA`, set `away:1` for any chapter not at LSU.

### 2.3.1 (Dec. 1, 2026)
- Legend of tPear: plainer copy, every season record, always "tPear" (never "the Pear").

### 2.3 (Dec. 1, 2026)
- New Legend of tPear page.

### 2.2 (Dec. 1, 2026)
- Losses on Road to Nashville are black with a white L; scouting players now carry official roster numbers and bios.

### 2.1 (Dec. 1, 2026)
- Road to Nashville season grid on the cover (built from `G`); four factors on every box score (computed from box rows); phone hero tightened.

### 2.0 (Dec. 1, 2026)
- This Week scouting reports with opponent lineups and tap-to-expand player stats.

### 1.9 (Nov. 30, 2026)
- Player name in each player sheet links to the official LSU roster (photos and bios).

### 1.8 (Nov. 30, 2026)
- Phones and tablets: status ribbon shrinks to one line after scrolling; bottom tab bar goes icons-only while scrolling down and returns on scroll up.

### 1.7 (Nov. 30, 2026)
- Rumor Mill capped at 6; sneaker trails moved into the hero and footer; schedule win bars fixed and list centered; Stats sections collapse; combined Make the Tournament graphic; How We Play tightened; jersey icon in Up in the Rafters; About page unlisted.

### 1.6 (Nov. 30, 2026)
- Added favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png and site.webmanifest for bookmarks and home screens.

### 1.5 (Nov. 30, 2026)
- Layout pass at 360 to 1920 wide; centered view; Title Case titles (applied by script, so write data in sentence case); jersey and sneaker graphics and emoji section icons; Up in the Rafters and The Deaf Dome on Tradition.
- Tablets (900 px and below) use the bottom tab bar.

### 1.4 (Nov. 30, 2026)
- Added the Rumor Mill to Storylines.
- Monday editions now prepared by a scheduled task (Mondays 2:39 p.m. Central), which pushes to this repo.

### 1.3 (Nov. 30, 2026)
- Weekly cadence: edition stamp, weekly dose, scouting for every game in the coming week, "Played, score next edition" state, stale-edition notice, Monday checklist.

### 1.2 (Nov. 30, 2026)
- Fan critique pass. Added daily dose headlines, poll climb chart, Future Tigers page, next-opponent scouting, fan picks with homer meter (saved on the device only), tickets link on home games.
- Updated AP No. 17 and Coaches No. 18. Added LSU hiring Jeffrey Kessler to the SEC vote storyline.
- Added the "Last 5" label to the header results row.

### 1.1 (Nov. 29, 2026)
- Added Schedule game center: next-game countdown, upcoming and results views, filters, Torvik win odds, projected scores, Google Calendar links.
- Added box scores for all 8 games, with top performers and recaps.
- Added Stats page and March odds page.
- Added season stats to roster cards and player sheets.
- Mobile and accessibility pass (see above).
- Fixed: the 2027 NCAA field is 76 teams, not 68.
- Fixed: defensive rebounding now shows the season rate (about 70%).
- Confirmed: Ole Miss is Sat., Feb. 6, 3 p.m., ESPN2.

### 1.0 (Nov. 29, 2026)
- First edition: cover, roster, schedule, scouting report, storylines, tradition, fan guide.
