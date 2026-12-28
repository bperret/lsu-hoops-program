/* Men's side: writing and settings that do not change every week. Weekly data lives in data.js. The page design is in index.html, shared with the women's side.
   HTML blocks fill the matching data-slot in index.html. Read "style" and "march" each Monday for stale lines. */
const PAGE={
side:"men",
brand:"Tiger Hoops",
kicker:"Official gameday program · 2026-27 season",
road:"Road to Nashville",
rosterLede:"Zero players back from last season. Tap a player for background, season stats, best games and highlight videos.",
staffLede:"Tap a coach for the full card. Tap Wade for his story.",
statsTitle:"A top-10 offense: the numbers agree",
pollNote:"Unranked in the preseason. The AP took Dec. 28 off, so the Dec. 21 ranking stands. Source: AP and USA Today Coaches polls.",
teams:"365",
boxSources:"Sports-Reference, CBS Sports and ESPN",
statsNote:" RJ Luis played one game and has left the team.",
sources:"LSU Athletics, Sports-Reference, ESPN, NCAA, Bart Torvik, TeamRankings, AP, CBS, On3, Tiger Rag, And The Valley Shook and TigerDroppings",
staffSources:"LSU Athletics and LSU.edu releases and bios, ESPN, AP, Sports Illustrated, Saturday Down South, Tiger Rag, WBRZ, The Reveille",
boxFrom:"Sports-Reference",
gamelog:"https://www.sports-reference.com/cbb/schools/louisiana-state/men/2027-gamelogs.html",
rosterUrl:"https://lsusports.net/sports/mb/roster",
calName:"LSU basketball", ytWord:"basketball", picksKey:"lsuPicks", secGames:18,
/* {ALL}: Wade at LSU. First stint 105-51, plus this season. */
tokens:{ALL:[105,51]},
filled:[ERAS,...SAGA,COPY],
coach:{id:"legend",cls:"legend",name:"Legend of tPear",tile:"Read the Legend of tPear"},
extraRows:[{name:"RJ Luis Jr. (left team)",n:"12",g:1,min:15.0,pts:11.0,reb:9.0,ast:1.0,stl:0,blk:1.0,tov:1.0,fg:.333,tp:.25,ft:.8}],
AB:{"LSU New Orleans":"UNO","Texas Southern":"TSU","Louisiana Tech":"La. Tech","No. 14 Gonzaga":"Gonzaga","UL Monroe":"ULM","Arizona State":"ASU","Wake Forest":"Wake","High Point":"High Pt.","Louisiana":"UL","Washington State":"WSU","South Carolina":"S. Car.","Alabama":"Bama","Tennessee":"Tenn.","Kentucky":"UK","Texas A&M":"A&M","Arkansas":"Ark.","Vanderbilt":"Vandy","Oklahoma":"OU","Mississippi State":"Miss. St.","Missouri":"Mizzou","SEC Tournament":"SEC"},
drawCoach({$,esc}){
$("lgRec").innerHTML=`<div class="home">${ERAS.home.map(e=>`<div><b>${esc(e[1])}</b><span>${esc(e[0])}</span></div>`).join("")}</div><div class="road"><span>Away from LSU:</span>${ERAS.road.map(e=>`<span>${esc(e[0])} <b>${esc(e[1])}</b></span>`).join("")}</div>`;
$("lgNav").innerHTML=SAGA.map((b,i)=>`<button type="button" data-k="${i}"${b.away?' class="away"':""}><span class="e" aria-hidden="true">${b.ic}</span><span class="l">${esc(b.sh)}</span><span class="sr">: ${esc(b.t)}</span></button>`).join("");
$("lgNav").onclick=e=>{const k=e.target.closest("button")?.dataset.k;if(k!=null){const el=$("bk"+k);el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});el.focus({preventScroll:true})}};
$("saga").innerHTML=SAGA.map((b,i)=>`<article class="bk${b.cls?" "+b.cls:""}${b.away?" away":""}" id="bk${i}" tabindex="-1"><div class="ic" aria-hidden="true">${b.ic}</div><span class="tag ${b.away?"road":"home"}">${b.away?"Away from LSU":"🐯 LSU"}</span><div class="era">${esc(b.era)}</div><h3>${esc(b.t)}</h3><div class="when">${esc(b.w)}</div>${b.p.map(x=>`<p>${esc(x)}</p>`).join("")}${b.r?`<table class="szn"><caption class="sr">Season records</caption><tbody>${b.r.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td class="rc">${esc(r[2])}</td><td class="nt">${esc(r[3])}</td></tr>`).join("")}</tbody></table>`:""}${b.q?`<blockquote>💬 "${esc(b.q[0])}"<small>${esc(b.q[1])}</small></blockquote>`:""}${b.x?`<div class="wacky"><b>👀 Side note: </b>${esc(b.x)}</div>`:""}</article>`).join("");
$("lore").innerHTML=LORE.map(l=>`<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd></div>`).join("");
$("roadLore").innerHTML="Away from LSU: "+ROADLORE.map(l=>`<b>${esc(l[0])}</b>, ${esc(l[1])}`).join(" · ");
},
style:`<div class="band"><div class="wrap">
 <h2 id="h-style" tabindex="-1"><i class="emo" aria-hidden="true">👟</i>How we play</h2>
 <p class="lede">Press for 94 feet. Turn steals into layups. Crash the offensive glass. Trust Dent at the end.</p>
 <div class="hwp">
  <div class="press"><svg viewBox="0 0 400 230" role="img" aria-label="Diagram of a full-court press trapping the ball near the sideline">
    <rect x="10" y="10" width="380" height="210" fill="#461d7c" stroke="#fdd023" stroke-width="3"/>
    <line x1="200" y1="10" x2="200" y2="220" stroke="#fdd023" stroke-width="2"/><circle cx="200" cy="115" r="28" fill="none" stroke="#fdd023" stroke-width="2"/>
    <path d="M10 45 h60 a70 70 0 0 1 0 140 h-60" fill="none" stroke="#fdd023" stroke-width="2"/>
    <path d="M390 45 h-60 a70 70 0 0 0 0 140 h60" fill="none" stroke="#fdd023" stroke-width="2"/>
    <g font-family="Barlow Condensed" font-weight="700" font-size="15" text-anchor="middle">
     <circle cx="62" cy="40" r="13" fill="#fff"/><text x="62" y="45" fill="#461d7c">O</text>
     <circle cx="96" cy="40" r="13" fill="#fdd023"/><text x="96" y="45" fill="#1b1025">7</text>
     <circle cx="70" cy="70" r="13" fill="#fdd023"/><text x="70" y="75" fill="#1b1025">3</text>
     <circle cx="150" cy="120" r="13" fill="#fdd023"/><text x="150" y="125" fill="#1b1025">10</text>
     <circle cx="185" cy="60" r="13" fill="#fdd023"/><text x="185" y="65" fill="#1b1025">55</text>
     <circle cx="260" cy="150" r="13" fill="#fdd023"/><text x="260" y="155" fill="#1b1025">13</text>
    </g>
   </svg><p class="cap">Niang (7) and Dent (3) trap the ball in the corner while the others jump the passing lanes.</p></div>
  <div class="hwpt">
   <div class="card"><h3><i class="emo" aria-hidden="true">🛡️</i>The press</h3><p>LSU picks you up full court and traps. Saliou Niang plays the point of the press, the first defender the inbounder sees. Wade says Niang "makes the press work." Dent averages 2.2 steals a game.</p><p style="margin:0">Against Arizona State: 20 points off turnovers to ASU's 6. Against High Point: 19 turnovers turned into 36 points. Opponents shoot 39.9%. The cost: fouls, and open threes when the press breaks. Louisiana made 12.</p></div>
   <div class="card"><h3><i class="emo" aria-hidden="true">🏀</i>Paint first</h3><p>Dent drives, draws help and kicks to Abdi Bashir or Skyy Clark for three. LSU makes 61.6% of its twos.</p><p style="margin:0">Swing factor: the three. Bashir shoots 45%. When the threes miss, the offense stalls: 7 of 27 against ULM. When they fall, it looks like High Point: 10 of 16 and 113 points.</p></div>
  </div>
 </div>
 <div class="hwp4">
  <div class="card"><h3><i class="emo" aria-hidden="true">📏</i>Defensive glass</h3><p>Wade's target: 70% of opponents' misses.</p><div class="meter"><span><b>vs La. Tech</b><b>62%</b></span><div class="bar"><i style="width:62%"></i><em style="left:70%"></em></div></div><div class="meter"><span><b>Season (Torvik)</b><b>69.0%</b></span><div class="bar"><i style="width:69%"></i><em style="left:70%"></em></div></div><p class="src" style="margin:0">Gold line: Wade's 70% target.</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">💪</i>Offensive glass</h3><p style="margin:0">LSU won second-chance points 19 to 7 against ULM. At Gonzaga, Ruzic and Dioubate had 13 offensive rebounds between them.</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">🐢</i>Slow starts</h3><p style="margin:0">Down 13 at Gonzaga, 12 to Arizona State, 14 to SMU, and 8 at home to Louisiana. LSU won all four. Wade on the early escapes: "the way we're winning right now is not real sustainable."</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">🧊</i>Toughness</h3><p style="margin:0">Wade's word for the identity is mental dominance: "We got to be stone cold." Two overtime wins in two days backed it up.</p></div>
 </div>
</div></div>`,
march:`<div class="band"><div class="wrap">
 <h2 id="h-tourney" tabindex="-1"><i class="emo" aria-hidden="true">🏆</i>On track for March: a 1 to 4 seed</h2>
 <p class="lede">The latest brackets have LSU between a No. 1 and a No. 4 seed. ESPN says No. 2. The SEC slate decides whether it stays there.</p>
 <div class="odds" id="oddsCards"></div>
 <div class="cols" style="margin-top:28px">
  <div>
   <h3>Projections</h3>
   <div class="scroll" style="margin-top:10px"><table class="mt"><caption class="sr">Tournament projections</caption><thead><tr><th scope="col">Source</th><th scope="col">Projection</th><th scope="col">As of</th></tr></thead><tbody id="proj"></tbody></table></div>
   <h3 style="margin-top:22px">Odds to win it all</h3>
   <div class="scroll" style="margin-top:10px"><table class="mt"><caption class="sr">National title odds</caption><thead><tr><th scope="col">Book</th><th scope="col">Odds</th><th scope="col">Implied</th></tr></thead><tbody id="title"></tbody></table></div>
   <p class="src">BetMGM opened LSU at +15000. It said LSU became its biggest liability. Implied chance: 100 divided by (odds + 100), including the book's margin. Information only, not betting advice.</p>
  </div>
  <div>
   <h3>The 2027 field</h3>
   <div class="timeline" style="margin-top:12px">
    <div><b>76 teams, up from 68</b>The NCAA expanded the field starting in 2027. Every conference champion gets in, plus at-large teams chosen by the committee.</div>
    <div><b>Opening Round: 12 games</b>The 12 lowest-seeded conference champions and the 12 lowest-seeded at-large teams play first. A top seed skips this round.</div>
    <div><b>March 16</b>The men's tournament begins on the Tuesday after Selection Sunday. The Round of 64 is still Thursday and Friday.</div>
    <div><b>NET rankings</b><span id="netLine"></span></div>
   </div>
   <div class="callout"><b>How fast it moved</b>ESPN's Joe Lunardi had LSU as a No. 11 seed on Nov. 10, a No. 7 on Nov. 24, a No. 6 on Dec. 8, a No. 3 on Dec. 15 and a No. 2 on Dec. 20.</div>
  </div>
 </div>
</div></div>`,
coachHtml:`
 <div class="lg-hero band"><div class="wrap">
  <svg class="pear" viewBox="0 0 120 150" aria-hidden="true"><path d="M44 28l8-14 8 9 8-9 8 14-16 5z" fill="#fdd023"/><path d="M60 34c-8 0-12 10-12 22 0 8-20 20-20 48 0 22 15 40 32 40s32-18 32-40c0-28-20-40-20-48 0-12-4-22-12-22z" fill="#c9b52a"/><path d="M60 34c-8 0-12 10-12 22 0 8-20 20-20 48 0 22 15 40 32 40 0 0-14-14-14-42 0-26 14-46 14-68z" fill="#e2cf3a"/><path d="M60 34c2-8 6-12 12-14" stroke="#5a3a1a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M72 22c8-6 18-4 22 2-8 4-16 4-22-2z" fill="#3e8e3e"/><g fill="#461d7c"><path d="M34 92q8 2 12 8q-6 0-12-2z"/><path d="M86 92q-8 2-12 8q6 0 12-2z"/><path d="M40 118q6 0 10 6q-6 0-10-2z"/><path d="M80 118q-6 0-10 6q6 0 10-2z"/></g></svg>
  <div class="kicker">Will Wade, 2013 to Now</div>
  <h2 id="h-legend" tabindex="-1">The Legend of tPear</h2>
  <p class="lg-sub">Wiretapped. Suspended. Fired. Sanctioned. Then paying players became legal, the AD who fired him lost his job, and LSU hired tPear back.</p>
  <div class="lg-rec" id="lgRec"></div>
  <nav class="lg-icons" id="lgNav" aria-label="Jump to a chapter"></nav>
 </div></div>
 <div class="band"><div class="wrap">
  <div class="saga" id="saga"></div>
  <div class="lg-lore">
   <h3>🍐 tPear Lore 🐯</h3>
   <dl id="lore"></dl>
   <p class="lg-road" id="roadLore"></p>
  </div>
  <p class="src" style="text-align:center">Every date, record and quote here comes from news reports: Yahoo Sports, ESPN, CBS Sports, Sports Illustrated, AP, CNN, NPR, Bleacher Report, Saturday Down South, LSU Athletics and TigerDroppings. The narration is ours.</p>
 </div></div>
`,
history:`<div class="band"><div class="wrap">
 <h2 id="h-history" tabindex="-1"><i class="emo" aria-hidden="true">🏛️</i>Lore</h2>
 <p class="lede">Football gets the headlines. The PMAC has its own legends.</p>
 <div class="grid3" style="margin-top:18px">
  <div class="card"><h3>Pistol Pete</h3><p>Pete Maravich scored 3,667 points in three varsity seasons, 44.2 a game. Both are still NCAA records, set before the three-point line existed. The arena carries his name.</p></div>
  <div class="card"><h3>Shaq</h3><p>Shaquille O'Neal played at LSU from 1989 to 1992 for Dale Brown, then went first overall in the NBA Draft.</p></div>
  <div class="card"><h3>Four Final Fours</h3><p>1953 with Bob Pettit, 1981 and 1986 under Dale Brown, and 2006 with Glen "Big Baby" Davis and Tyrus Thomas.</p></div>
  <div class="card"><h3>Dale Brown</h3><p>Coached from 1972 to 1997 and built the program. The 1986 team reached the Final Four as a No. 11 seed.</p></div>
  <div class="card"><h3>Wade, round one</h3><p>2017 to 2022. Won the 2019 SEC regular-season title and reached the Sweet 16. Fired in March 2022 over NCAA recruiting violations.</p></div>
  <div class="card"><h3>Wade, between stints</h3><p>Took McNeese to the NCAA Tournament, then coached one season at NC State before LSU brought him back.</p></div>
 </div>
</div></div><div class="band" style="background:var(--purd);color:#fff"><div class="wrap">
 <h2 style="color:var(--gold)"><svg class="ico" style="width:1.1em;height:1.2em;margin-right:.3em;vertical-align:-.2em" viewBox="0 0 64 72" aria-hidden="true"><use href="#i-jersey"/></svg>Up in the rafters</h2>
 <p class="lede" style="color:#ece4f7">Five men's basketball numbers hang in the PMAC. No Tiger will ever wear them again.</p>
 <div class="rafters" id="rafters"></div>
 <p class="src" style="color:#d9ccef;text-align:center">Source: LSU Athletics Hall of Fame and LSU men's basketball record book.</p>
</div></div>
<div class="band"><div class="wrap">
 <h2><i class="emo" aria-hidden="true">📣</i>The Deaf Dome</h2>
 <p class="lede">The PMAC opened in 1972 across the street from Tiger Stadium. Its nickname comes from the noise.</p>
 <div class="facts2">
  <div><b>Jan. 3, 1972</b><span>Opened as the LSU Assembly Center. Renamed for Pete Maravich in 1988.</span></div>
  <div><b>13,215</b><span>Basketball capacity</span></div>
  <div><b>Cow Palace</b><span>LSU's home before the PMAC: the Agricultural Coliseum, for four decades</span></div>
  <div><b>69</b><span>Maravich's school record for points in a game, vs Alabama in February 1970</span></div>
 </div>
 <div class="cols" style="margin-top:24px">
  <div><h3>How it got the name</h3><p>Credit usually goes to Dick Vitale. Some accounts give it to Dale Brown. It took hold in the early 1980s. A rowdy student group, the Front Row Lunatics, led the noise, and students camped out for seats.</p><p>Old-timers on TigerDroppings still list the pieces of a classic PMAC night: the pep band playing Tiger Rag, the "Deaf Dome meter," Mike the Tiger dropping from the rafters, students on the sideline, and Dale Brown going nuts.</p></div>
  <div><h3>The night the dome shook</h3><p>Dec. 8, 1990: No. 2 Arizona came to Baton Rouge. Sophomore Shaquille O'Neal put up 29 points, 14 rebounds and 6 blocks in front of a packed PMAC. Dick Vitale called the game.</p><p>This season is the best chance in years to bring that noise back.</p></div>
 </div>
</div></div>
<div class="band"><div class="wrap">
 <h2 id="h-future" tabindex="-1"><i class="emo" aria-hidden="true">⭐</i>Already signed: the No. 1 class in the country</h2>
 <p class="lede">Wade signed three five-star prospects on Nov. 11. 247Sports, On3 and ESPN all rank LSU's 2027 class first nationally. They arrive for the 2027-28 season.</p>
 <div class="roster" id="recruits" style="margin-top:18px"></div>
 <p class="src">Sources: LSU Athletics, Tiger Rag, Tiger Bait, Saturday Down South, 247Sports. Checked Nov. 30.</p>
</div></div><div class="band"><div class="wrap">
 <h2 id="h-guide" tabindex="-1"><i class="emo" aria-hidden="true">🎟️</i>Fan guide</h2>
 <div class="cols" style="margin-top:16px">
  <div>
   <h3>The season</h3>
   <div class="timeline" style="margin-top:12px">
    <div><b>November and December</b>Non-conference games. Good wins here, like Gonzaga, count on Selection Sunday.</div>
    <div><b>Jan. 2 to March 6</b>18 SEC games. The SEC is usually the deepest league in the country. Most nights are hard.</div>
    <div><b>March 10 to 14</b>SEC Tournament in Nashville.</div>
    <div><b>Selection Sunday, then March 16</b>76 teams make the NCAA Tournament this year. Play begins March 16.</div>
   </div>
  </div>
  <div>
   <h3>How to watch</h3>
   <p>Most games: SEC Network. SECN+ games: ESPN+. Big games: ESPN, ESPN2 or ESPNU. Radio: LSU Sports Radio Network. Every game on the Schedule page has an add-to-calendar link.</p>
   <h3 style="margin-top:20px">Follow along</h3>
   <p><a href="https://lsusports.net/sports/mb">LSUsports.net</a>, <a href="https://www.andthevalleyshook.com/lsu-mens-basketball">And The Valley Shook</a>, <a href="https://www.tigerdroppings.com/lsu-basketball/">TigerDroppings</a>, <a href="https://www.tigerrag.com/">Tiger Rag</a>, <a href="https://barttorvik.com/team.php?team=LSU&amp;year=2027">Bart Torvik</a>.</p>
  </div>
 </div>
 <h3 style="margin-top:28px">Words you will hear</h3>
 <div class="terms" style="margin-top:12px" id="terms"></div>
</div></div>`,
};
