# LSU Hoops Gameday Program

A living gameday program for the 2026-27 LSU men's basketball season, built to send to someone getting into the team. One new edition every Monday.

- **Current version:** 4.2.1
- **Data as of:** Dec. 21, 2026 (12-0 on the court, 11-0 official; AP No. 4, Coaches No. 6). NET and Wins Above Bubble through Dec. 20. Torvik ratings, four factors and win chances Dec. 21. LSU box scores and player averages through Dec. 18, the last game. DraftKings title odds are still Dec. 14.

## At A Glance

| Item | Detail |
|---|---|
| App | https://lsu-hoops-program.vercel.app (the only live copy) |
| Status | Seasonal (2026-27) |
| Users and access | Public. Benton edits. Separate from the Arizona program; the two never link to each other. |
| Hosting | GitHub `main`, deployed by Vercel on every push |
| Code | `index.html` (the page, rarely changes) and `data.js` (everything weekly) |
| Automation | None. Benton types "Monday" in a chat and Claude follows [MONDAY.md](MONDAY.md) |
| Changelog | The Changelog section below |
| Related docs | [MONDAY.md](MONDAY.md), [App Documentation Standard](https://claude.ai/artifact/UFpn4v3AfbNLw3tGeZheRZ) |

## Making Changes

- A new edition edits `data.js` only. Design or feature changes edit `index.html`.
- Never type a record that can be computed: write `{REC}` (this season) or `{ALL}` (Wade's LSU total) in text.
- `{REC}` counts games as played. LSU vacated the Nov. 18 ULM win on Dec. 15, so the official record is one win lower. Say so wherever it matters.
- `EDITION.statsThru` and `EDITION.netThru` feed every "through" date on the Stats page and player sheets. Update them with the data.
- Before every push: `node tools/check.js` (data checks), then the Playwright check at 390 and 1280 wide.

### App Checks

How to work on any app is in the App Roster's [Working Rules](https://claude.ai/artifact/MoJ2Mh1nVe2FQgY1GtHzTu#sheet-sht_8mncjj2z5r.0). Unique to this app:

- **Run:** `npm install` once, then `node tools/check.js` and `python3 tools/features.py .`. Vercel runs `check.js` before every deploy; a failure stops the deploy and the old version stays live.
- **Test as:** a first-time visitor on a phone, then at 1280 wide. There are no logins.
- **Broke before:** a Monday refresh changed the numbers but left the old writing (Dec 7). Records typed by hand went stale. Player sheets stayed on "through Nov. 26" for weeks (fixed in 4.2).
- **Checked since Dec 20:** a finished game with no score, copy repeated from the last edition (`tools/editions.json`; save it with `--save` once per edition), and that all 7 pages open without an error.
- **Not checked:** layout on Vercel (`features.py` covers some of it by hand), player averages, and whether a rank, quote or rating is right or current. A game finished after the edition date only warns.

## Pages

| Page | What it holds |
|---|---|
| Home | Headline, three cards, projected finish, March odds, NET, Road to Nashville season grid |
| Games | Next game with countdown, this week's scouting reports, schedule, results, box scores with four factors, picks |
| Roster | Player cards and sheets, coach cards (Wade opens the Legend), support staff in one line |
| Stats | How We Play, poll climb, team and player numbers, NET and Torvik, March odds |
| Storylines | This week's stories, the weekly dose, the Rumor Mill, how this roster happened |
| Legend of tPear | Will Wade's career, every season record, TigerDroppings lore |
| Lore | Tradition, retired jerseys, the Deaf Dome, Future Tigers, fan guide |

Old links (`#tourney`, `#style`, `#future`, `#guide`) open the page that now holds them.

## Where the data lives (`data.js`)

| Constant | Contents |
|---|---|
| `EDITION`, `VERSION`, `UPDATED`, `RANK`, `POLLS` | Edition dates, version, polls |
| `COPY` | This week's writing: cover title, deck and cards; storylines; timeline; rumor lede; stats lede |
| `G` | Every game. Played: `s`, `lsu`/`opp` box rows (FG, FGA, 3P, 3PA, FT, FTA, ORB, TRB, AST, STL, BLK, TOV, PF), `top`, `rec`. Upcoming: `t` or `day`, `tv`, `wp`, `pj` |
| `P`, `STAFF`, `SUPPORT` | Players, coaches, support staff names |
| `TEAM`, `KP`, `TR`, `INSIGHTS`, `ADVNOTE` | Team averages (from `tools/team_avg.js`), NET, Torvik, insight cards |
| `MAKE`, `ODDS`, `PROJ`, `TITLE` | March odds, each with a date |
| `NEWS`, `RUMORS`, `SCOUT` | Weekly dose (6 max), Rumor Mill (6 max), scouting for this week's games |
| `SAGA`, `LORE`, `ROADLORE`, `ERAS`, `RAFTERS`, `RECRUITS`, `TERMS` | Legend, lore and guide content |

## Tools

- `tools/features.py <repo folder>`: opens every page in Chrome and checks the features Benton asked for (22 checks).
- `tools/check.js`: data checks that must always pass (box scores add up, averages match, odds agree, this week is scouted, records are computed, NEWS in order, content rules).
- `tools/team_avg.js --write`: team averages from the box rows into `data.js`.
- `tools/torvik_odds.py`: win chances from Torvik's ratings.

## Changelog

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
