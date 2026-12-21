# Monday Edition

Benton types "Monday" in a chat with this repo attached. That is the whole trigger. There are no scheduled tasks.

A Monday edition is a new week's program, not a data patch. Everything that changes lives in `data.js`. Do not edit `index.html` for an edition.

## Rules

- Never invent a number, quote or fan take. If a source fails its freshness check, keep last week's value and its date.
- Every rumor has a real link and a reality check. Never claims of crimes, sexual misconduct, drug use, health or family about a real person.
- Always "tPear," never "the Pear." Plain copy, no fantasy voice.
- Reddit is blocked for web tools. Use r/LSUbasketball only if Benton pastes posts.
- Records are computed from `G`. In text, write `{REC}`, never the record itself.

## Sources (add `?v=YYYYMMDD` to beat stale cached copies)

| Need | Source |
|---|---|
| Polls | ESPN rankings JSON: `site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/rankings` |
| Box scores | ESPN summary JSON `.../summary?event=ID` (IDs from `.../teams/99/schedule`); backup Sports-Reference game log |
| Player stats | ESPN `espn.com/mens-college-basketball/team/stats/_/id/99` in the cloud browser; backup Sports-Reference `/cbb/schools/louisiana-state/men/2027.html` |
| Ratings | Torvik CSV `barttorvik.com/2027_team_results.csv` (adjoe col 5, adjde col 7, adjt last) |
| Four factors | Torvik `barttorvik.com/2027_fffinal.csv` (value, then rank, for each stat) |
| NET, WAB | ncaa.com NET and WAB ranking pages in the cloud browser (WebFetch returns them empty); backup Grantley CBB team sheet, `grantleycbb.github.io/cbb-rankings` |
| Bracketology | Web search: Lunardi, TeamRankings |
| News, scouting | lsusports.net, AP, opponent athletics site, Sports-Reference |
| Fan talk | TigerDroppings LSU basketball board |

Use whatever source is easiest to read. KenPom is not used.

## Steps

0. **Dates.** Set every field in `EDITION`, including `statsThru` and `netThru`. Then read the How We Play and March sections of `index.html` for stale lines; they are the one exception to "data.js only."
1. **Results.** For each game since last edition: `s`, `lsu`, `opp` box rows, `top`, `rec`. Delete `wp`, `pj`, `note`. Then `node tools/team_avg.js --write`.
2. **Data.** `EDITION`, `RANK`, a `POLLS` row, `KP` (NET), `TR` (Torvik), `P[].st`, `MAKE`/`PROJ`/`ODDS`/`TITLE` with dates.
3. **Win chances.** Refresh ratings in `tools/torvik_odds.py`, run it, paste `wp` and `pj` into `G`.
4. **Writing.** `COPY.cover` (title, deck, three cards), `COPY.story`, `COPY.timeline` (add a line only for a notable win or any loss), `COPY.rumorLede`, `RUMORS` (6 max), `NEWS` (6 max, newest first), `SCOUT` for every game before `EDITION.weekEnd`, `P[].hl` for standout games, `COPY.statsLede`, `INSIGHTS`, the Legend `SAGA` "Now" chapter.
5. **Check.** `npm install` once, then `node tools/check.js --save` and `python3 tools/features.py .` must both pass. The `--save` stores this edition's copy fingerprint, so next week's check can spot repeated writing. Vercel runs `check.js` too and will not deploy a failure. Then look at the phone cover once: no errors, no sideways scroll.
6. **Ship.** Bump `VERSION`, add one README changelog line, commit "Edition: week of DATE", push. Vercel deploys.
