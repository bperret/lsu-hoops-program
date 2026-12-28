/* Women's side: writing, settings and the Her Court page. These do not change every week. Weekly data lives in data-women.js.
   The page design is in index.html, shared with the men's side. HTML blocks fill the matching data-slot there.
   Read "style" and "march" each Monday for stale lines. */
const COURT={
/* jk: which jacket drawing. All five jackets are original designs. */
chapters:[
{jk:"diamond",sh:"The Shortstop",t:"The Girl In The Boys' League",w:"Tickfaw, La. Age 12",
 p:["Before the sequins there was a glove. At 12, Mulkey became the first girl in the Hammond area to play Dixie Youth baseball with the boys. She pitched, caught and played shortstop, and she made the All-Star team.","Then officials told her side it would forfeit if she took the field. She stepped away so the boys could play."],
 q:["They wouldn't let me sit in the dugout.","Kim Mulkey to WBRZ, May 2023"],
 x:"Tickfaw later named a street for her. Keep that glove in mind for the last jacket on the rack."},
{jk:"star",sh:"The Point Guard",t:"Pigtails And Gold",w:"1976 to 1984",
 p:["She ran the point in pigtails at Hammond High and won four straight state titles. She scored 4,075 points and finished as valedictorian. People called her the Hammond Honey.","At Louisiana Tech she went to four Final Fours and won two national titles. In 1984 she won the first Frances Pomeroy Naismith Award, then Olympic gold with the first U.S. women's team to win it."],
 r:[["High school","Hammond","136-5","Four straight state titles"],["College","Louisiana Tech","130-6","AIAW champions 1981, NCAA champions 1982"],["1984","Team USA","6-0","Olympic gold"]],
 x:"High school and college together: 266 wins, 11 losses."},
{jk:"crown",sh:"The Crowns",t:"Six Titles, Three Jobs",w:"1982 to now",
 p:["She is the only person to win an NCAA title as a player, as an assistant and as a head coach. The first two came at Louisiana Tech. Three more came at Baylor, including a 40-0 season in 2012.","On April 25, 2021, LSU brought her home. At her first press conference she looked at LSU's old banners and said none of them read national champion. It took her two seasons. LSU beat Iowa 102-85 in the 2023 final, the most points ever scored in a women's title game."],
 r:[["1985-2000","Louisiana Tech, assistant","430-68","Champions 1988"],["2000-21","Baylor","632-104","Champions 2005, 2012, 2019"],["2021-22","LSU","26-6","NCAA second round"],["2022-23","LSU","34-2","National champions"],["2023-24","LSU","31-6","Elite Eight"],["2024-25","LSU","31-6","Elite Eight"],["2025-26","LSU","29-6","Sweet 16"],["2026-27","LSU","{REC}","In progress"]],
 q:["That's what I came here to do.","Kim Mulkey, introduced at LSU, April 2021"],
 x:"No Division I coach got to 600 or 750 wins faster. She went into the Naismith Hall of Fame in 2020."},
{jk:"plume",sh:"The Closet",t:"Dressed For The Show",w:"2021 to now",
 p:["Feathers. Tiger stripes, head to toe. A St. Patrick's Day sweater that said \"Kiss Me, I'm a Queen.\" Most of it comes from Queen of Sparkles, the line that LSU graduate Jaime Glas runs in Baton Rouge.","Mulkey says she does not pick the outfits. She wears them for the team, and to sell tickets to people who know nothing about basketball. After one win over Ole Miss she took off a pink sequined jacket and gave it to a fan."],
 q:["That's how I got talked into this sparkle stuff.","Kim Mulkey to TODAY, 2025"],
 x:"The first time she wore one of the sequined blazers, she ripped it. In January 2025 LSU held a Dress Like Kim Mulkey day. The winner went home with one of her jackets."},
{jk:"heart",sh:"The Family Business",t:"The Next Shortstop",w:"2014 to now",
 p:["Her son, Kramer Robertson, got to finish what she started. He played for LSU from 2014 to 2017 and became its shortstop. As a senior he hit .307 with 85 runs, earned All-America honors and led the Tigers to the College World Series finals.","The Cardinals drafted him in the fourth round, and he reached the majors on May 10, 2022. Since January 2025 he has worked for LSU as an athletics performance analyst. His sister, Makenzie, played for their mother at Baylor."],
 q:["Nothing great was ever done without enthusiasm.","A line Kramer Robertson says he learned from his mother"],
 x:"When Kramer was a boy in Waco, his mother caught for him while sitting on an upturned bucket. In May 2019 he caught her ceremonial first pitch at a game in Frisco."}
],
words:[["Queen of Sparkles","The Baton Rouge label behind most of the jackets."],["The Show","This season's name for LSU women's basketball."],["Showtime","What Flau'jae Johnson called her coach's wardrobe."],["Hammond Honey","Her high school nickname."],["Lay","MiLaysia Fulwiley. Mulkey uses it too."],["Homecoming","She grew up in Tickfaw, La., and got the LSU job at 58."]],
totals:[["6","NCAA titles","1 as a player, 1 as an assistant, 4 as head coach"],["{CAREER}","As a head coach","Baylor and LSU"],["{ALL}","At LSU","Since 2021"]]
};
const PAGE={
side:"women",
brand:"Tiger Hoops",
kicker:"Women's gameday program · 2026-27 season",
road:"Road to Greenville",
rosterLede:"Five Tigers back and six new ones. Tap a player for background, season stats, best games and highlight videos.",
staffLede:"Tap a coach for the full card. Tap Mulkey to visit her court.",
statsTitle:"The best defense in the country",
pollNote:"The preseason AP rank was No. 9. The AP took Dec. 28 off, so the Dec. 21 ranking stands. Source: AP poll.",
teams:"about 360",
boxSources:"ESPN",
statsNote:"",
sources:"LSU Athletics, ESPN, NCAA, Bart Torvik, Her Hoop Stats, AP, USA Today, Tiger Rag, The Advocate, WBRZ and TigerDroppings",
staffSources:"LSU Athletics bios and releases, Texas A&M and UCF Athletics, Baylor Athletics, Naismith Hall of Fame",
boxFrom:"ESPN",
gamelog:"https://www.espn.com/womens-college-basketball/team/schedule/_/id/99",
rosterUrl:"https://lsusports.net/sports/wbball/roster",
calName:"LSU women's basketball", ytWord:"women's basketball", picksKey:"lsuPicksW", secGames:16,
/* {ALL}: Mulkey at LSU, 151-26 before this season. {CAREER}: 783-130 before this season (Baylor 632-104). */
tokens:{ALL:[151,26],CAREER:[783,130]},
filled:[COPY,COURT],
coach:{id:"court",cls:"court",name:"Her Court",tile:"Visit Her Court"},
extraRows:[],
AB:{"Southeastern Louisiana":"SELA","Texas Southern":"TSU","Fairleigh Dickinson":"FDU","Northwestern State":"NW St.","North Carolina":"UNC","Alcorn State":"Alcorn","Vanderbilt":"Vandy","Texas A&M":"A&M","Mississippi State":"Miss. St.","Arkansas":"Ark.","Alabama":"Bama","Kentucky":"UK","Missouri":"Mizzou","South Carolina":"S. Car.","Tennessee":"Tenn.","Oklahoma":"OU","SEC Tournament":"SEC"},
/* Her Court: a garment rack. Each jacket opens a chapter. */
drawCoach({$,esc}){
 const J={ /* [base, mid, light, trim, lining] */
  diamond:["#c79a1e","#fdd023","#fff3b0","#461d7c","#2c1052"],star:["#14265e","#27459b","#8fb0ff","#e8edff","#a51c30"],
  crown:["#3a1470","#6b35b5","#c9a6ff","#fdd023","#22093f"],plume:["#b30f63","#ec2f8f","#ffb3da","#ffffff","#5a0b3f"],heart:["#0b5d4c","#159c7d","#a4f2dc","#fdd023","#06382e"]};
 const BODY="M74 46 L60 58 L56 212 Q100 224 144 212 L140 58 L126 46 L100 130 Z", SL="M74 46 Q48 50 40 72 L20 176 Q30 186 46 182 L62 108 L60 58 Z", SR="M126 46 Q152 50 160 72 L180 176 Q170 186 154 182 L138 108 L140 58 Z";
 const motif={
  diamond:t=>[[71,118],[129,118],[71,158],[129,158],[71,198],[129,198]].map(([x,y])=>`<path d="M${x} ${y-9}l9 9-9 9-9-9z" fill="none" stroke="${t}" stroke-width="2.5"/>`).join("")+`<path d="M30 122l22 5M27 138l22 5M170 122l-22 5M173 138l-22 5" stroke="${t}" stroke-width="4"/>`,
  star:t=>[[70,112],[130,112],[80,148],[130,152],[70,184],[122,192],[42,100],[158,100],[34,140],[166,140]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.62)" d="M0-11l3 7.5 8 .5-6.2 5 2.2 8L0 5.5-7 10l2.2-8L-11-3.500l8-.5z" fill="${t}"/>`).join(""),
  crown:t=>[[74,130],[126,130],[76,176],[126,176]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M-11 7v-14l6 6 5-9 5 9 6-6v14z" fill="${t}"/>`).join("")+`<path d="M23 160l24 6M177 160l-24 6" stroke="${t}" stroke-width="6"/>`,
  plume:t=>{const f=(x,y,r,k)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M0 0q-7-10 0-24q7 14 0 24z" fill="${t}"/>`;let o="";for(let i=0;i<9;i++){o+=f(18+i*3.6,184,200-i*9,1)+f(182-i*3.6,184,160+i*9,1);}for(let i=0;i<5;i++){o+=f(66-i*5,50+i*5,-52-i*9,.85)+f(134+i*5,50+i*5,52+i*9,.85);}return o;},
  heart:t=>`<path d="M84 84v130M116 84v130M70 56v156M130 56v156M48 62L32 180M152 62l16 118" stroke="#d9fff4" stroke-width="1.6" opacity=".75"/><path transform="translate(74 124)" d="M0 9C-14-1-9-11 0-5 9-11 14-1 0 9z" fill="${t}"/><path d="M140 118l-18 24" stroke="${t}" stroke-width="5" stroke-linecap="round"/><circle cx="122" cy="122" r="4.5" fill="#fff"/>`};
 const jacket=(k,i)=>{const [a,b,c,t,l]=J[k];return`<svg class="jk" viewBox="0 0 200 232" aria-hidden="true"><defs><pattern id="sq${i}" width="9" height="8" patternUnits="userSpaceOnUse"><rect width="9" height="8" fill="${a}"/><circle cx="4.5" cy="3" r="4" fill="${b}"/><circle cx="0" cy="7" r="4" fill="${b}"/><circle cx="9" cy="7" r="4" fill="${b}"/><circle cx="3.4" cy="1.8" r="1.2" fill="${c}"/><circle cx="8" cy="5.8" r="1.1" fill="${c}"/></pattern><linearGradient id="sh${i}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#000" stop-opacity=".14"/><stop offset=".72" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></linearGradient></defs>
  <path d="M100 0q9 0 9 8t-9 9v12" fill="none" stroke="#d9c7a0" stroke-width="3.5" stroke-linecap="round"/><path d="M100 28L64 50M100 28l36 22" stroke="#a9793f" stroke-width="7" stroke-linecap="round"/>
  <path d="M74 46L100 130 126 46Q100 60 74 46z" fill="${l}"/>
  <g stroke="${a}" stroke-width="1.5">${[SL,SR,BODY].map(d=>`<path d="${d}" fill="url(#sq${i})"/>`).join("")}</g>
  ${motif[k](t)}
  <path d="M74 46L59 66 71 74 66 83 100 146 100 130z" fill="${t}" stroke="${a}" stroke-width="1"/><path d="M126 46L141 66 129 74 134 83 100 146 100 130z" fill="${t}" stroke="${a}" stroke-width="1"/>
  <path d="M100 146v70" stroke="${a}" stroke-width="2"/><circle cx="106" cy="166" r="4" fill="${t}" stroke="${a}"/><circle cx="106" cy="190" r="4" fill="${t}" stroke="${a}"/>
  <path d="${BODY}" fill="url(#sh${i})"/><path d="${SL}" fill="url(#sh${i})" opacity=".7"/><path d="${SR}" fill="url(#sh${i})" opacity=".7"/>
  <g class="tw" fill="#fff">${[[50,86],[92,170],[134,140],[66,198],[164,118]].map(([x,y],n)=>`<path style="animation-delay:${(n*.55+i*.3).toFixed(2)}s" transform="translate(${x} ${y})" d="M0-8l1.8 6.200L8 0 1.8 1.8 0 8-1.8 1.8-8 0l6.2-1.800z"/>`).join("")}</g></svg>`;};
 const C=COURT.chapters;
 $("ctTot").innerHTML=COURT.totals.map(x=>`<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small></div>`).join("");
 $("rack").innerHTML=C.map((c,i)=>`<button type="button" role="tab" id="ct${i}" aria-controls="ctPanel" data-k="${i}">${jacket(c.jk,i)}<span class="tagc">${esc(c.sh)}</span></button>`).join("");
 const open=(i,go)=>{const c=C[i],pan=$("ctPanel");
  $("rack").querySelectorAll("button").forEach((b,n)=>{b.setAttribute("aria-selected",n===i);b.tabIndex=n===i?0:-1;});
  pan.setAttribute("aria-labelledby","ct"+i);pan.style.setProperty("--j",J[c.jk][1]);pan.style.setProperty("--jd",J[c.jk][0]);
  pan.innerHTML=`<div class="lapel" aria-hidden="true"></div><div class="who">${esc(c.sh)}</div><h3>${esc(c.t)}</h3><div class="when">${esc(c.w)}</div>${c.p.map(x=>`<p>${esc(x)}</p>`).join("")}${c.r?`<div class="scroll"><table class="ctr"><caption class="sr">Records</caption><tbody>${c.r.map(r=>`<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td class="rc">${esc(r[2])}</td><td class="nt">${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>`:""}${c.q?`<blockquote>"${esc(c.q[0])}"<small>${esc(c.q[1])}</small></blockquote>`:""}${c.x?`<div class="stitch"><b>Stitched inside:</b> ${esc(c.x)}</div>`:""}<button type="button" class="btn nxj" data-k="${(i+1)%C.length}">${i===C.length-1?"Back to the first jacket":"Next jacket: "+esc(C[i+1].sh)}</button>`;
  if(go){pan.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});pan.focus({preventScroll:true});}};
 $("rack").addEventListener("click",e=>{const b=e.target.closest("button");if(b)open(+b.dataset.k,true);});
 $("rack").addEventListener("keydown",e=>{const at=+e.target.closest("button").dataset.k,i={ArrowRight:(at+1)%C.length,ArrowLeft:(at+C.length-1)%C.length,Home:0,End:C.length-1}[e.key];if(i==null)return;e.preventDefault();open(i);$("ct"+i).focus();});
 $("ctPanel").addEventListener("click",e=>{const b=e.target.closest(".nxj");if(b)open(+b.dataset.k,true);});
 open(0);
 $("ctWords").innerHTML=COURT.words.map(l=>`<div><dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd></div>`).join("");
},
css:`
#recruits{grid-template-columns:minmax(0,440px);justify-content:center;text-align:center}
.rafters{grid-template-columns:repeat(2,minmax(0,220px))}
.court{background:var(--bg)}
.ct-hero{background:repeating-linear-gradient(90deg,rgb(0 0 0 / .22) 0 2px,rgb(255 255 255 / .05) 16px 26px,rgb(0 0 0 / .22) 52px 54px),linear-gradient(#7d1150,#4a0a33 70%,#2d0620);color:#fff;text-align:center;padding-bottom:0;position:relative;overflow:hidden}
.ct-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 50% 62%,rgb(255 236 190 / .38),transparent 70%);pointer-events:none}
.ct-hero .wrap{position:relative}
.court h2{font-family:Limelight,"Barlow Condensed",serif;font-weight:400;font-size:clamp(50px,10vw,104px);color:#fdd023;letter-spacing:.01em;line-height:1;text-shadow:0 2px 0 #4a0a33,0 0 28px rgb(253 208 35 / .4)}
.ct-hero .kicker{color:#ffc7e3}
.ct-hero .sub{font-size:19px;max-width:46ch;margin:12px auto 0;color:#ffe9f4}
.ct-tot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));max-width:720px;margin:22px auto 0;border-block:2px solid #fdd023}
.ct-tot div{padding:12px 6px}.ct-tot div+div{border-left:1px solid rgb(253 208 35 / .5)}
.ct-tot b{display:block;font:400 clamp(24px,4.600vw,42px)/1.1 Graduate,serif;color:#fdd023;white-space:nowrap}
.ct-tot span{display:block;font:700 15px Barlow}.ct-tot small{display:block;font-size:13px;color:#ffd3e8}
.ct-hint{margin:26px auto 0;font:800 22px "Barlow Condensed",sans-serif;color:#fff;max-width:none}
.rack{display:flex;flex-wrap:wrap;justify-content:center;max-width:1100px;margin:12px auto 0;padding:0 0 22px}
.rack button{flex:0 0 20%;background:none;border:0;border-top:9px solid #d6ad35;box-shadow:inset 0 3px 0 rgb(0 0 0 / .25);padding:0 4px 14px;cursor:pointer;color:#fff;font:inherit;display:flex;flex-direction:column;align-items:center;border-radius:0}
.jk{width:min(100%,190px);height:auto;display:block;filter:drop-shadow(0 12px 10px rgb(0 0 0 / .45));transform-origin:50% 2%;transition:transform .25s ease}
.rack button:hover .jk{transform:rotate(-3deg)}
.rack button[aria-selected=true] .jk{transform:scale(1.06);filter:drop-shadow(0 0 16px rgb(253 208 35 / .85))}
.tagc{margin-top:6px;font:800 18px/1.1 "Barlow Condensed",sans-serif;padding:5px 10px;border:1px solid rgb(255 255 255 / .55)}
.rack button[aria-selected=true] .tagc{background:#fdd023;color:#2d0620;border-color:#fdd023}
.tw path{opacity:0}
@media(prefers-reduced-motion:no-preference){.tw path{animation:tw 2.8s ease-in-out infinite}@keyframes tw{0%,70%,100%{opacity:0}82%{opacity:1}}}
.floor{height:26px;background:repeating-linear-gradient(90deg,#c98b46 0 58px,#b97b38 58px 60px,#d39a57 60px 128px,#b97b38 128px 130px);border-top:4px solid #fdd023}
.ct-panel{max-width:760px;margin:0 auto;background:var(--panel);border:1px solid var(--line);padding:0 clamp(18px,4vw,44px) 28px;text-align:center;scroll-margin-top:86px}
.ct-panel:focus{outline:none}
.lapel{height:14px;margin:0 calc(-1*clamp(18px,4vw,44px)) 22px;background:radial-gradient(circle at 5px 5px,rgb(255 255 255 / .75) 1.400px,transparent 1.900px) 0 0/14px 14px,radial-gradient(circle at 7px 7px,var(--j) 6px,var(--jd) 6.500px) 0 0/14px 14px}
.ct-panel .who{font:800 17px "Barlow Condensed",sans-serif;color:light-dark(#a80d5c,#ff9ccd)}
.ct-panel h3{font-family:Limelight,"Barlow Condensed",serif;font-weight:400;font-size:clamp(30px,5vw,44px);margin:4px 0}
.ct-panel .when{color:var(--soft);font-size:15px;margin-bottom:16px}
.ct-panel p{text-align:left;margin:0 auto 14px;font-size:17px}
.ctr{max-width:600px;margin:0 auto}
.court .scroll{margin:18px 0;background:var(--bg)}
.ctr th,.ctr td{text-align:left;white-space:normal;vertical-align:middle}
.ctr .rc{font:400 18px Graduate,serif;color:var(--hi);white-space:nowrap}
.ctr .nt{color:var(--soft);font-size:14px}
.ct-panel blockquote{margin:22px auto;padding:0;max-width:22ch;font:400 clamp(26px,4vw,34px)/1.2 Limelight,"Barlow Condensed",serif;color:light-dark(#a80d5c,#ff9ccd);max-width:26ch}
.ct-panel blockquote small{display:block;font:500 14px Barlow;color:var(--soft);margin-top:8px}
.stitch{border:2px dashed light-dark(#a80d5c,#ff9ccd);padding:12px 16px;margin:0 auto 22px;text-align:left}
.ct-words{max-width:900px;margin:44px auto 0;text-align:center}
.ct-words h3{font-family:Limelight,"Barlow Condensed",serif;font-weight:400;font-size:32px}
.ct-words dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 24px;margin:18px 0 0}
.ct-words dt{font:800 20px "Barlow Condensed",sans-serif;color:var(--hi)}.ct-words dd{margin:2px 0 0;color:var(--soft);font-size:15px}
@media(max-width:700px){.rack button{flex-basis:33.333%}.rack button:nth-child(n+4){margin-top:10px}.tagc{font-size:16px;padding:5px 7px}.ct-words dl{grid-template-columns:repeat(2,minmax(0,1fr))}.ctr th,.ctr td{padding:6px 5px}.ct-tot b{font-size:clamp(17px,5.4vw,21px)}.ct-tot span{font-size:14px}}
`,
coachHtml:`
 <div class="ct-hero band"><div class="wrap">
  <div class="kicker">Kim Mulkey, Tickfaw to the title</div>
  <h2 id="h-court" tabindex="-1">Her Court</h2>
  <p class="sub">Every queen has one. This one has a hardwood floor, six NCAA titles and a very bright closet.</p>
  <div class="ct-tot" id="ctTot"></div>
  <p class="ct-hint">Pick a jacket. Each one is a chapter.</p>
  <div class="rack" id="rack" role="tablist" aria-label="Chapters"></div>
 </div></div>
 <div class="floor" aria-hidden="true"></div>
 <div class="band"><div class="wrap">
  <div class="ct-panel" id="ctPanel" role="tabpanel" tabindex="-1"></div>
  <div class="ct-words"><h3>Words around the court</h3><dl id="ctWords"></dl></div>
  <p class="src" style="text-align:center;margin-top:28px">Dates, records and quotes come from LSU Athletics, Baylor and Louisiana Tech records, the Naismith Hall of Fame, WBRZ, The Advocate, TODAY, USA Today Network and Tiger Rag. The jackets are our own drawings, not copies of hers.</p>
 </div></div>`,
style:`<div class="band"><div class="wrap">
 <h2 id="h-style" tabindex="-1"><i class="emo" aria-hidden="true">👟</i>How we play</h2>
 <p class="lede">Four guards. Steal it, run it, share it. Then get every rebound.</p>
 <div class="hwp">
  <div class="press"><svg viewBox="0 0 400 230" role="img" aria-label="Diagram of a fast break: a steal at one end, a pass ahead, and a layup at the other end">
    <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5-10 5z" fill="#fff"/></marker></defs>
    <rect x="10" y="10" width="380" height="210" fill="#461d7c" stroke="#fdd023" stroke-width="3"/>
    <line x1="200" y1="10" x2="200" y2="220" stroke="#fdd023" stroke-width="2"/><circle cx="200" cy="115" r="28" fill="none" stroke="#fdd023" stroke-width="2"/>
    <path d="M10 45 h60 a70 70 0 0 1 0 140 h-60" fill="none" stroke="#fdd023" stroke-width="2"/>
    <path d="M390 45 h-60 a70 70 0 0 0 0 140 h60" fill="none" stroke="#fdd023" stroke-width="2"/>
    <g fill="none" stroke="#fff" stroke-width="3"><path d="M92 82L146 104" stroke-dasharray="6 5" marker-end="url(#ar)"/><path d="M178 112C230 118 260 114 318 114" marker-end="url(#ar)"/><path d="M150 44C220 34 290 46 340 88" marker-end="url(#ar)"/><path d="M140 190C220 200 290 186 340 142" marker-end="url(#ar)"/></g>
    <g font-family="Barlow Condensed" font-weight="700" font-size="15" text-anchor="middle">
     <circle cx="60" cy="58" r="13" fill="#fff"/><text x="60" y="63" fill="#461d7c">O</text>
     <circle cx="80" cy="78" r="13" fill="#fdd023"/><text x="80" y="83" fill="#1b1025">23</text>
     <circle cx="162" cy="110" r="13" fill="#fdd023"/><text x="162" y="115" fill="#1b1025">8</text>
     <circle cx="136" cy="46" r="13" fill="#fdd023"/><text x="136" y="51" fill="#1b1025">12</text>
     <circle cx="126" cy="188" r="13" fill="#fdd023"/><text x="126" y="193" fill="#1b1025">11</text>
     <circle cx="50" cy="140" r="13" fill="#fdd023"/><text x="50" y="145" fill="#1b1025">2</text>
    </g>
   </svg><p class="cap">How the break works: Fulwiley (23) gets the steal, Jada Williams (8) brings it up, Mikaylah Williams (12) and Johnson (11) run the sides. Knox (2) trails.</p></div>
  <div class="hwpt">
   <div class="card"><h3><i class="emo" aria-hidden="true">🛡️</i>Take the ball</h3><p>LSU averages almost 17 steals and forces 26 turnovers a game. Opponents lose the ball on 32.9% of their possessions.</p><p style="margin:0">Against Alcorn State it was 29 steals, 43 turnovers and 76 points off them. Even UConn gave the ball away 16 times.</p></div>
   <div class="card"><h3><i class="emo" aria-hidden="true">🏀</i>Live at the rim</h3><p>LSU makes 57.6% of its twos and rarely settles for a three. It scored 72 in the paint on opening night.</p><p style="margin:0">Leave a shooter open, though, and it hurts: LSU makes 41.1% of its threes, second in the country.</p></div>
  </div>
 </div>
 <div class="hwp4">
  <div class="card"><h3><i class="emo" aria-hidden="true">💪</i>Own the glass</h3><p>Share of missed shots LSU rebounds.</p><div class="meter"><span><b>Its own misses</b><b>46.1%</b></span><div class="bar"><i style="width:46.1%"></i></div></div><div class="meter"><span><b>Opponent misses</b><b>76.8%</b></span><div class="bar"><i style="width:76.8%"></i></div></div><p class="src" style="margin:0">Torvik, Dec. 28. The first number ranks 3rd nationally.</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">🎯</i>Two point guards</h3><p style="margin:0">Jada Williams (5.9) and Mikaylah Williams (4.7) lead the team in assists. That lets the star play off the ball.</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">🌊</i>Waves</h3><p style="margin:0">Nine Tigers play at least 12 minutes a game. Against UConn, Mikaylah Williams played all 40. Close games will test how short the bench gets.</p></div>
  <div class="card"><h3><i class="emo" aria-hidden="true">📐</i>The question</h3><p style="margin:0">Size. Four guards is fast, and it is small. Kentucky, Texas and South Carolina all come in February. Minaeva, at 6-5, is part of the answer.</p></div>
 </div>
</div></div>`,
march:`<div class="band"><div class="wrap">
 <h2 id="h-tourney" tabindex="-1"><i class="emo" aria-hidden="true">🏆</i>On track to host in March</h2>
 <p class="lede">ESPN's Charlie Creme has LSU as the top No. 2 seed. The top 16 seeds open at home, so the road would start at the PMAC.</p>
 <div class="odds" id="oddsCards"></div>
 <div class="cols" style="margin-top:28px">
  <div>
   <h3>Projections</h3>
   <div class="scroll" style="margin-top:10px"><table class="mt"><caption class="sr">Tournament projections</caption><thead><tr><th scope="col">Source</th><th scope="col">Projection</th><th scope="col">As of</th></tr></thead><tbody id="proj"></tbody></table></div>
   <h3 style="margin-top:22px">Odds to win it all</h3>
   <div class="scroll" style="margin-top:10px"><table class="mt"><caption class="sr">National title odds</caption><thead><tr><th scope="col">Book</th><th scope="col">Odds</th><th scope="col">Implied</th></tr></thead><tbody id="title"></tbody></table></div>
   <p class="src">South Carolina is the favorite at +136 (DraftKings). The dates differ: DraftKings Dec. 28, Sportsbook Review Dec. 16, BetMGM Dec. 2. Implied chance: 100 divided by (odds + 100), including the book's margin. Information only, not betting advice.</p>
  </div>
  <div>
   <h3>The road to the title</h3>
   <div class="timeline" style="margin-top:12px">
    <div><b>March 3 to 7: SEC Tournament</b>Bon Secours Wellness Arena in Greenville, S.C.</div>
    <div><b>March 17: the NCAA Tournament begins</b>76 teams this year, up from 68. The top 16 seeds host the first two rounds.</div>
    <div><b>April 4: the final</b>LSU has played in one NCAA title game, in 2023, and won it.</div>
    <div><b>NET rankings</b><span id="netLine"></span></div>
   </div>
   <div class="callout"><b>Why the seed matters</b>LSU was a No. 3 seed when it won the title in 2023 and has not been a No. 1 under Mulkey. Creme says this team can compete for one.</div>
  </div>
 </div>
</div></div>`,
history:`<div class="band"><div class="wrap">
 <h2 id="h-history" tabindex="-1"><i class="emo" aria-hidden="true">🏛️</i>Lore</h2>
 <p class="lede">The first LSU basketball team to win an NCAA title was this one.</p>
 <div class="grid3" style="margin-top:18px">
  <div class="card"><h3>April 2, 2023</h3><p>LSU 102, Iowa 85 in Dallas. No team has scored more in a women's title game. It was LSU's first NCAA basketball title, men or women.</p></div>
  <div class="card"><h3>Five straight Final Fours</h3><p>LSU went every year from 2004 to 2008. With 2023, LSU has six in all.</p></div>
  <div class="card"><h3>Seimone Augustus</h3><p>She grew up in Baton Rouge and stayed home. She was National Player of the Year twice and scored 2,702 points. She is on the bench today as an assistant coach.</p></div>
  <div class="card"><h3>Sylvia Fowles</h3><p>The center on four of those Final Four teams, then a WNBA MVP. In September 2026 LSU announced a statue of her.</p></div>
  <div class="card"><h3>Sue Gunter</h3><p>Coached LSU from 1982 to 2004 and won 442 games. She took 14 teams to the NCAA Tournament and is in the Naismith Hall of Fame.</p></div>
  <div class="card"><h3>The Ben-Gals</h3><p>That was the team's name when it began in 1975 under coach Jinks Coleman. By 1977 it had played for the AIAW national title.</p></div>
 </div>
</div></div><div class="band" style="background:var(--purd);color:#fff"><div class="wrap">
 <h2 style="color:var(--gold)"><svg class="ico" style="width:1.1em;height:1.2em;margin-right:.3em;vertical-align:-.2em" viewBox="0 0 64 72" aria-hidden="true"><use href="#i-jersey"/></svg>Up in the rafters</h2>
 <p class="lede" style="color:#ece4f7">Two women's basketball numbers hang in the PMAC. Both belong to Hall of Famers.</p>
 <div class="rafters" id="rafters"></div>
 <p class="src" style="color:#d9ccef;text-align:center">Source: LSU Athletics.</p>
</div></div>
<div class="band"><div class="wrap">
 <h2><i class="emo" aria-hidden="true">🏆</i>The 2023 title run</h2>
 <p class="lede">Year two under Mulkey. Six games in 17 days, and one close call, 66-63 over Utah.</p>
 <div class="facts2">
  <div><b>73-50</b><span>First round, Hawai'i</span></div>
  <div><b>66-42</b><span>Second round, Michigan</span></div>
  <div><b>66-63</b><span>Sweet 16, Utah</span></div>
  <div><b>54-42</b><span>Elite Eight, Miami</span></div>
  <div><b>79-72</b><span>Final Four, Virginia Tech</span></div>
  <div><b>102-85</b><span>National championship, Iowa</span></div>
 </div>
 <div class="cols" style="margin-top:24px">
  <div><h3>The Deaf Dome, too</h3><p>The women share the Pete Maravich Assembly Center with the men. It opened in 1972 and holds 13,215 for basketball. Its nickname, the Deaf Dome, comes from the noise.</p></div>
  <div><h3>The one before Nashville</h3><p>In the 2007 Elite Eight, LSU beat No. 1 seed UConn to reach its fourth straight Final Four. The Tigers did not beat the Huskies again until Dec. 20, 2026.</p></div>
 </div>
</div></div>
<div class="band"><div class="wrap">
 <h2 id="h-future" tabindex="-1"><i class="emo" aria-hidden="true">⭐</i>Already signed: the top post player in the class</h2>
 <p class="lede">LSU has one signee for 2027 so far. She arrives for the 2027-28 season.</p>
 <div class="roster" id="recruits" style="margin-top:18px"></div>
 <p class="src">Sources: LSU Athletics and ESPN. Checked Dec. 21.</p>
</div></div><div class="band"><div class="wrap">
 <h2 id="h-guide" tabindex="-1"><i class="emo" aria-hidden="true">🎟️</i>Fan guide</h2>
 <div class="cols" style="margin-top:16px">
  <div>
   <h3>The season</h3>
   <div class="timeline" style="margin-top:12px">
    <div><b>November and December</b>Non-conference games. The wins over NC State, North Carolina and UConn will still count in March.</div>
    <div><b>Dec. 31 to Feb. 28</b>16 SEC games. Six are against teams in the Dec. 21 AP poll.</div>
    <div><b>March 3 to 7</b>SEC Tournament in Greenville, S.C.</div>
    <div><b>March 17 to April 4</b>NCAA Tournament.</div>
   </div>
  </div>
  <div>
   <h3>How to watch</h3>
   <p>Most games are on SEC Network, or on SECN+ through ESPN+. Vanderbilt and South Carolina are on ABC. Every upcoming game with a set time has an add-to-calendar link.</p>
   <h3 style="margin-top:20px">Follow along</h3>
   <p><a href="https://lsusports.net/sports/wbball">LSUsports.net</a>, <a href="https://www.tigerdroppings.com/lsu-womens-basketball/">TigerDroppings</a>, <a href="https://www.tigerrag.com/">Tiger Rag</a>, <a href="https://herhoopstats.com/">Her Hoop Stats</a>, <a href="https://barttorvik.com/ncaaw/team.php?team=LSU&amp;year=2027">Bart Torvik</a>.</p>
  </div>
 </div>
 <h3 style="margin-top:28px">Words you will hear</h3>
 <div class="terms" style="margin-top:12px" id="terms"></div>
</div></div>`
};
