# LSU Hoops Gameday Program

A living gameday program for LSU basketball in 2026-27, built to send to someone getting into the team. It has two sides, men and women, with one design. One new edition of each every Monday.

- **Current version:** 5.4.1
- **Women's data as of:** Dec. 28, 2026 (15-0; AP No. 6 from Dec. 21, Coaches No. 6 from Dec. 22). NET and stats through Dec. 27. Torvik, win chances and DraftKings odds Dec. 28. Projected seed Dec. 24. Other title odds carry their own dates.
- **Men's data as of:** Dec. 29, 2026 (14-0 on the court, 13-0 official; AP No. 4 from Dec. 21, Coaches No. 6 from Dec. 28). Box scores and player averages through Dec. 28 (Washington State). Torvik ratings and four factors Dec. 29. NET through Dec. 26 (newest published). Win chances and Rumor Mill Dec. 29. DraftKings odds Dec. 28. Other title odds and the Grantley CBB projection are from Dec. 21.

## At A Glance

| Item | Detail |
|---|---|
| App | Men: https://lsu-hoops-program.vercel.app. Women: https://lsu-hoops-program.vercel.app/women |
| Status | Seasonal (2026-27) |
| Users and access | Public. Benton edits. Separate from the Arizona program; the two never link to each other. |
| Hosting | GitHub `main`, deployed by Vercel on every push |
| Code | `index.html` (one design for both sides). Weekly: `data.js` (men), `data-women.js` (women). Fixed writing: `page-men.js`, `page-women.js`. `tools/build.js` makes `/women` from `index.html` |
| Automation | None. Benton types "Monday" in a chat and Claude follows [MONDAY.md](MONDAY.md) |
| Changelog | The Changelog section below |
| Related docs | [MONDAY.md](MONDAY.md), [App Documentation Standard](https://claude.ai/artifact/UFpn4v3AfbNLw3tGeZheRZ) |

## Making Changes

- A new edition edits `data.js` and `data-women.js` only. Design or feature changes edit `index.html` and reach both sides. Writing that belongs to one team goes in its `page-` file, never in `index.html`; `check.js` enforces that.
- `women.html` is generated. Never edit or commit it.
- Never type a record that can be computed: write `{REC}` (this season) or `{ALL}` (the coach's LSU total) in text. The women's side also has `{CAREER}` (Mulkey's career).
- Men: `{REC}` counts games as played. The Nov. 18 ULM win counts as a win here, always, whatever the SEC or NCAA says (Benton, Dec. 28). `vac:1` on that game in `G` draws it gray with a line through it on Road to Nashville. LSU vacated it on Dec. 15, so the official record is one win lower. Say so wherever it matters.
- The Stats headline is `COPY.statsTitle`, weekly writing on both sides. `check.js` fails if it claims a top-10 offense or the best defense and the Torvik ranks in `TR` say otherwise.
- The Defensive Glass bars are computed: the season from `TR`, the last game from its box row in `G`. Never type them.
- `EDITION.statsThru` and `EDITION.netThru` feed every "through" date on the Stats page and player sheets. Update them with the data.
- Before every push: `node tools/check.js` (data checks, both sides), then the Playwright check at 390 and 1280 wide.

### App Checks

How to work on any app is in the App Roster's [Working Rules](https://claude.ai/artifact/MoJ2Mh1nVe2FQgY1GtHzTu#sheet-sht_8mncjj2z5r.0). Unique to this app:

- **Run:** `npm install` once, then `node tools/check.js` and `python3 tools/features.py .`. Vercel runs `check.js` before every deploy; a failure stops the deploy and the old version stays live.
- **Test as:** a first-time visitor on a phone, then at 1280 wide. There are no logins.
- **Broke before:** a Monday refresh changed the numbers but left the old writing (Dec 7). Records typed by hand went stale. Player sheets stayed on "through Nov. 26" for weeks (fixed in 4.2).
- **Checked since Dec 20:** a finished game with no score, copy repeated from the last edition (`tools/editions.json`; save it with `--save` once per edition), and that all 7 pages open without an error, on both sides. The women's side has a second-source check: box rows must add up to ESPN's season totals (`TOTALS`), and player points to the team total.
- **Not checked:** layout on Vercel (`features.py` covers some of it by hand), player averages, and whether a rank, quote or rating is right or current. A game finished after the edition date only warns.

## Pages

| Page | What it holds |
|---|---|
| Home | Headline, three cards, projected finish, March odds, NET, Road to Nashville season grid |
| Games | Next game with countdown, this week's scouting reports, schedule, results, box scores with four factors, picks |
| Roster | Player cards and sheets, coach cards (Wade opens the Legend). Cards for support staff on both sides, plus leadership on the men's side |
| Stats | How We Play, poll climb, team and player numbers, NET and Torvik, March odds |
| Storylines | This week's stories, the weekly dose, the Rumor Mill, how this roster happened |
| Legend of tPear (men) | Will Wade's career, every season record, TigerDroppings lore |
| Her Court (women) | Kim Mulkey's story. A garment rack of five original jackets; each opens a chapter |
| Lore | Tradition, retired jerseys, the Deaf Dome, Future Tigers, fan guide |

The Men and Women squares in the yellow banner switch sides and keep you on the same page. The site opens on Men. Picks are kept apart.

Old links (`#tourney`, `#style`, `#future`, `#guide`) open the page that now holds them.

## Where the data lives (`data.js` and `data-women.js`, same shape)

| Constant | Contents |
|---|---|
| `EDITION`, `VERSION`, `UPDATED`, `RANK`, `POLLS` | Edition dates, version, polls |
| `COPY` | This week's writing: cover title, deck and cards; storylines; timeline; stats headline and lede |
| `G` | Every game. Played: `s`, `lsu`/`opp` box rows (FG, FGA, 3P, 3PA, FT, FTA, ORB, TRB, AST, STL, BLK, TOV, PF), `top`, `rec`. Upcoming: `t` or `day`, `tv`, `wp`, `pj` |
| `P`, `STAFF`, `SUPPORT` | Players; cards for coaches (`coach`), support staff (`support`) and leadership (`lead`); names of staff without a card |
| `TEAM`, `KP`, `TR`, `INSIGHTS`, `ADVNOTE` | Team averages (from `tools/team_avg.js`), NET, Torvik, insight cards |
| `MAKE`, `ODDS`, `PROJ`, `TITLE` | March odds, each with a date. Women: `MAKE` is empty because no public model gives a percentage, so `SEED` (projected seed) shows in its place |
| `TOTALS` (women) | ESPN season totals, the second source for the box rows |
| `NEWS`, `RUMORS`, `SCOUT` | Weekly dose (6 max), Rumor Mill (6 max), scouting for this week's games |
| `SAGA`, `LORE`, `ROADLORE`, `ERAS`, `RAFTERS`, `RECRUITS`, `TERMS` | Legend, lore and guide content |

## Tools

- `tools/build.js`: writes `public/` with both sides. Vercel runs it, then `check.js`.
- `tools/features.py <repo folder>`: opens every page in Chrome and checks the features Benton asked for (32 men, 33 women). Run `tools/build.js` first.
- `tools/check.js`: data checks that must always pass (box scores add up, averages match, odds agree, this week is scouted, records are computed, NEWS in order, content rules).
- `tools/team_avg.js --write` (add `women` for the women): team averages from the box rows into `data.js`.
- `tools/torvik_odds.py` and `tools/torvik_odds_women.py`: win chances from Torvik's ratings.

## Changelog

### 5.4.1 (Dec. 29, 2026)
- Removed the intro line under The Rumor Mill and the date line under The Weekly Dose, both sides. Do not add them back: the cards and dates already say it.

### 5.4 (Dec. 29, 2026)
- Women's roster: cards for all eight support staff, from their LSU bios. Eight cards sit four across on a wide screen.
- Men: win chances and projected scores rerun with Torvik's Dec. 29 ratings. Rumor Mill rewritten from Dec. 28 and 29 threads. Wade will name the acting coach Saturday.
- Women: two new Rumor Mill cards from the Alcorn State thread.
- Checked, nothing newer published: men's NET (Dec. 26), women's NET (Dec. 27), men's polls, women's Coaches poll (Dec. 22; the next is due Dec. 29).

### 5.3 (Dec. 29, 2026)
- Cover ticket: the opponent, date and venue always shrink to fit, so long names no longer cross the tear line. Tested with every opponent left, both sides.
- Men's roster: cards are back for the nine support staff and two LSU leaders (removed in 4.0).
- Stats, both sides: every section opens closed. Expand All and Collapse All moved above the summary numbers.
- Stats headline moved to the weekly data, with a check that it is still true.
- Defensive Glass: season and last game, both computed. The Louisiana Tech number is gone.
- Footer now gives only the edition and version. "Tap any game" removed from the Road line. More space under the yellow box on Storylines.
- Men: Washington State result (W 86-63) with full box score, player averages, Torvik ratings, one news item and the lines that previewed the game. Not refreshed: NET, polls, win chances, Rumor Mill, scouting.

### 5.2.1 (Dec. 28, 2026)
- Polls: men stay No. 6 in the Dec. 28 Coaches poll. The AP released no men's or women's poll on Dec. 28, so the Dec. 21 AP ranks stand and `POLLS` gets no new row. The poll chart note says so on both sides; take that line out with the next AP poll. The women's Coaches poll is still Dec. 22 (next one Tuesday).

### 5.2 (Dec. 28, 2026)
- Road to Nashville: the vacated UL Monroe win is gray with a line through it, still marked W and still counted. The color key explains it. `check.js` fails if that win is ever removed.

### 5.1.1 (Dec. 28, 2026)
- Women: Alcorn State result (W 125-37) with full box score, new cover, lead story, news and insights, player averages and notes, NET, Torvik ratings and four factors, win chances, DraftKings title odds. UConn box row corrected to 9 LSU assists after ESPN changed it.
- Men: NET, ratings check, DraftKings odds and news before the Washington State game. Cover and stories stay as published Dec. 26.
- Not refreshed: polls (the Dec. 28 polls were not out), Rumor Mills (no new basketball threads found).

### 5.1 (Dec. 26, 2026)
- Edition: week of Dec. 28, two days early, both sides. New covers, storylines, Rumor Mills, news, insights, player notes and the Legend's Now chapter.
- Men: Louisiana result (W 83-66) with full box score; Johnny Jones as acting coach; Skyy Clark's case after the NCAA memo and the Kentucky Supreme Court order; Washington State and South Carolina scouting. Legend notes that Jones coached the Dec. 22 win.
- Women: Coaches poll, Creme's projected seed, Auburn and Vanderbilt scouting.
- NET, Torvik ratings, four factors and win chances refreshed. The men's Wins Above Bubble now comes from Torvik, and the NCAA table shows home, road and neutral records instead.
- Not refreshed: polls (next AP poll Dec. 28), women's title odds.

### 5.0 (Dec. 21, 2026)
- New: the women's side, with its own link (`/women`) and the same pages as the men: record, polls, schedule, 14 box scores, scouting, roster, staff, stats, March odds, storylines, Rumor Mill and Lore.
- New: Men and Women squares in the yellow banner. Men is the default.
- New: Her Court, Kim Mulkey's page. Five original jackets on a rack, five chapters.
- Men's writing moved out of `index.html` into `page-men.js`. The text is unchanged. On phones the banner no longer shows the TV channel (it made room for the squares), and Legend records no longer break onto two lines. Season grid tiles are easier to read, and schedule filters with no games are hidden. The phone banner no longer flickers when scrolling stops near the top.
- `check.js`, `features.py` and Vercel's build now cover both sides.

### 4.2.1 (Dec. 21, 2026)
- Data refresh, no new copy: AP No. 4, Coaches No. 6, NET No. 4 and quadrant records from the NCAA (Quad 4 now 4-0 without ULM), Wins Above Bubble, Torvik ratings, win chances and title odds, Lunardi No. 2 seed, Louisiana's record and stats after the Marshall win.
- Torvik four factors updated for the first time since Nov. 29, from `2027_fffinal.csv`. Season defensive rebounding is 68.4%, under Wade's 70% target.

### Docs and checks (Dec. 20, 2026)
- `tools/check.js` now catches missing scores, copy repeated from the last edition, and pages that crash. Vercel runs it before every deploy (`vercel.json`). The page did not change.

### Docs (Dec. 19, 2026)
- README: App Checks added under Making Changes. No page or data change.

### 4.2 (Dec. 19, 2026)
- Edition: week of Dec. 21, two days early. High Point result (W 113-74) with full box score; Skyy Clark's reinstatement; ULM win vacated; Louisiana scouting; new cover, storylines, Rumor Mill, news, insights and Legend Now chapter.
- Data: player averages (ESPN, 12 games), NET No. 4, Torvik ratings and win chances, title odds, projections (Grantley CBB and CFB Root replace the Nov. 29 models).
- `index.html`: stale How We Play and March lines rewritten. "Through" dates now come from `EDITION`. Player sheets had been stuck on "through Nov. 26".

### 4.1.2 (Dec. 16, 2026)
- Midweek news update: Skyy Clark ruled ineligible Dec. 15. Cover, lead storyline, timeline, news, Rumor Mill, insights, roster notes, High Point keys, glossary and the Legend's Now chapter. One line in `index.html` (How We Play). Ratings, win chances and player averages not refreshed.

### 4.1.1 (Dec. 14, 2026)
- Poll update: AP No. 5 (best since 2006-07), Coaches No. 8. NET No. 9 through Dec. 13 (3-0 in Quad 1).

### 4.1 (Dec. 14, 2026)
- Edition: week of Dec. 14. Houston result (W 76-63) with full box score; Torvik ratings and win chances; High Point scouting from season stats; new cover, storylines, Rumor Mill, news, insights. Season grid strips rankings from opponent names. New `tools/features.py`. Not refreshed: AP poll (not out yet), NET, player averages (no source had the Houston game).

### 4.0 (Dec. 12, 2026)
- Split into `index.html` (page) and `data.js` (all weekly content). A Monday edition no longer touches the page.
- 12 pages became 7. The cover is about 300 words and fits in under 3 phone screens; its numbers are projected finish, March odds with their date, and NET, so it no longer repeats the status strip.
- Removed: the unlisted About page, the in-page changelog, the sources table, support and leadership cards (now one line), the page-wide Title Case observer, the Claude artifact as a second host, both scheduled tasks.
- Every hand-typed record and the cover's typed "92%" are now computed.
- MONDAY.md rewritten for LSU only (about 390 words). KenPom is not used.

### 3.0.1 (Dec. 12, 2026)
- Legend records computed from `G`; ULM copy shows both reports (AP: vacated win; CBS: forfeit); NEWS in date order; link preview tags; `tools/check.js`.

### 1.0 to 3.0 (Nov. 29 to Dec. 8, 2026)
- Built the program: cover, schedule and box scores, roster and coach cards, stats, March odds, How We Play, Legend of tPear, Storylines and Rumor Mill, Future Tigers, Tradition, fan guide, theme switch, picks, Road to Nashville, four factors, scouting reports. KenPom replaced by NET and Torvik in 3.0. Full history is in the git log.
