# Monday Edition

Benton types "Monday" in a chat with this repo attached. That is the whole trigger. There are no scheduled tasks.

A Monday edition is a new week's program, not a data patch. There are two: men (`data.js`) and women (`data-women.js`). Do both, with the same steps. Do not edit `index.html` for an edition.

## Rules

- Never invent a number, quote or fan take. If a source fails its freshness check, keep last week's value and its date.
- Every rumor has a real link and a reality check. Never claims of crimes, sexual misconduct, drug use, health or family about a real person.
- Always "tPear," never "the Pear." Plain copy, no fantasy voice.
- Reddit is blocked for web tools. Use r/LSUbasketball only if Benton pastes posts.
- The vacated ULM win is a win here, always. Never remove it from `G` or lower `{REC}`.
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

Women's sources:

| Need | Source |
|---|---|
| Polls | ESPN rankings JSON with `womens-college-basketball`; AP on Monday, Coaches on Tuesday |
| Box scores, player stats, season totals | ESPN summary JSON with `womens-college-basketball`, team 99. Fetch one game at a time. Copy the season totals into `TOTALS` |
| Ratings, four factors | Torvik `barttorvik.com/ncaaw/2027_team_results.csv` and `ncaaw/2027_fffinal.csv` |
| NET | ncaa.com women's NET page in the cloud browser |
| Bracketology, title odds | Her Hoop Stats, ESPN (Creme), ESPN futures page |
| News, fan talk | lsusports.net, Tiger Rag, Yahoo, TigerDroppings women's board |

Use whatever source is easiest to read. KenPom is not used.

## Steps

0. **Dates.** Set every field in `EDITION`, including `statsThru` and `netThru`. Then read `style` and `march` in `page-men.js` and `page-women.js` for stale lines; they are the one exception to "data files only."
1. **Results.** For each game since last edition: `s`, `lsu`, `opp` box rows, `top`, `rec`. Delete `wp`, `pj`, `note`. Then `node tools/team_avg.js --write` (and `node tools/team_avg.js women --write`).
2. **Data.** `EDITION`, `RANK`, a `POLLS` row, `KP` (NET), `TR` (Torvik), `P[].st`, `MAKE`/`PROJ`/`ODDS`/`TITLE` with dates.
3. **Win chances.** Refresh ratings in `tools/torvik_odds.py` and `tools/torvik_odds_women.py`, run them, paste `wp` and `pj` into `G`.
4. **Writing.** `COPY.cover` (title, deck, three cards), `COPY.story`, `COPY.timeline` (add a line only for a notable win or any loss), `RUMORS` (6 max, no intro line or disclaimer), `NEWS` (6 max, newest first), `SCOUT` for every game before `EDITION.weekEnd`, `P[].hl` for standout games, `COPY.statsTitle` and `COPY.statsLede` (the headline must still be true; `check.js` tests it), `INSIGHTS`, the Legend `SAGA` "Now" chapter (men). Her Court needs no weekly change.
5. **Check.** `npm install` once, then `node tools/check.js --save` and `python3 tools/features.py .` must both pass. The `--save` stores this edition's copy fingerprint, so next week's check can spot repeated writing. Vercel runs `check.js` too and will not deploy a failure. Run `node tools/build.js` before `features.py`. Then look at both phone covers once: no errors, no sideways scroll.
6. **Ship.** Bump `VERSION` in both data files, add one README changelog line, commit "Edition: week of DATE", push. Vercel deploys.
