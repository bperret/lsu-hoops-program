// Lie-detector checks. Run: node tools/check.js (add --save once per new edition). Exit 1 on any failure.
// Vercel runs this before every deploy. A failure stops the deploy and the old version stays live.
// Each check is something that must be 100% true if the data is right.
// It checks both teams. One team only: node tools/check.js men   or   node tools/check.js women
const team=['men','women'].find(t=>process.argv.includes(t));
if(!team){
  const {spawnSync}=require('child_process');let bad=0;
  for(const t of ['men','women']){console.log('== '+t);bad+=spawnSync(process.execPath,[__filename,t,...process.argv.slice(2)],{stdio:'inherit'}).status?1:0;}
  process.exit(bad?1:0);
}
const out=require('./build.js')();
const {grab,js}=require('./load.js')(team),{repeats,unscored}=require('./repeat.js'),smoke=require('./smoke.js');
const G=grab('G'),TEAM=grab('TEAM'),P=grab('P'),SCOUT=grab('SCOUT'),EDITION=grab('EDITION'),NEWS=grab('NEWS'),RUMORS=grab('RUMORS');
const fails=[],warns=[];const fail=m=>fails.push(m),warn=m=>warns.push(m);
const done=G.filter(g=>g.s),todo=G.filter(g=>!g.s);
const W=done.filter(g=>g.s[0]>g.s[1]).length,L=done.length-W,REC=`${W}-${L}`;
// 1. Box rows add up to the final score, and no impossible rows.
for(const g of done){
  if(!g.lsu){ if(!g.note) fail(`${g.o}: score but no box rows and no note`); continue; }
  const pts=r=>2*r[0]+r[2]+r[4];
  if(pts(g.lsu)!==g.s[0]||pts(g.opp)!==g.s[1]) fail(`${g.o}: box ${pts(g.lsu)}-${pts(g.opp)} vs score ${g.s}`);
  for(const r of [g.lsu,g.opp]) if(r[0]>r[1]||r[2]>r[3]||r[4]>r[5]||r[2]>r[0]||r[6]>r[7]) fail(`${g.o}: impossible box row ${r}`);
}
// 2. TEAM points match the games.
const ppg=done.reduce((a,g)=>a+g.s[0],0)/done.length, opg=done.reduce((a,g)=>a+g.s[1],0)/done.length;
if(Math.abs(ppg-TEAM.lsu.pts)>0.05) fail(`TEAM.lsu.pts ${TEAM.lsu.pts} vs games ${ppg.toFixed(1)}`);
if(Math.abs(opg-TEAM.opp.pts)>0.05) fail(`TEAM.opp.pts ${TEAM.opp.pts} vs games ${opg.toFixed(1)}`);
// 2b. Every other season average matches the box rows, for LSU and for opponents.
if(done.some(g=>!g.lsu)) warn('a played game has no box score yet, so season averages were not checked');
else for(const k of ['lsu','opp']){const S=i=>done.reduce((a,g)=>a+g[k][i],0),n=done.length;
  const want={fg:100*S(0)/S(1),tp:100*S(2)/S(3),ft:100*S(4)/S(5),reb:S(7)/n,ast:S(8)/n,stl:S(9)/n,blk:S(10)/n,tov:S(11)/n};
  for(const s in want) if(Math.abs(want[s]-TEAM[k][s])>0.051) fail(`TEAM.${k}.${s} ${TEAM[k][s]} vs box rows ${want[s].toFixed(1)}; run team_avg.js or fix the row`);}
// 3. Win chance agrees with the projected score.
for(const g of todo) if(g.wp!=null&&g.pj&&g.pj[0]!==g.pj[1]&&(g.wp>50)!==(g.pj[0]>g.pj[1])) fail(`${g.o}: wp ${g.wp} but pj ${g.pj}`);
// 4. Every game this week has a scouting report.
for(const g of todo.filter(g=>{const t=g.t||g.day;return t&&new Date(t)<new Date(EDITION.weekEnd)})){
  const o=g.o.replace(/^(at|vs\.?) /,'').replace(/^No\. \d+ /,''); if(!SCOUT.find(s=>s.o===o)) fail(`no SCOUT for this week's game ${g.o}`);
}
// 5. This season's record is derived, never typed.
if(team==='men'){
  const ERAS=grab('ERAS'),SAGA=grab('SAGA');
  const ret=ERAS.home.find(e=>e[0]==='The return'),all=ERAS.home.find(e=>e[0]==='All at LSU');
  const row=SAGA.flatMap(b=>b.r||[]).find(r=>r[0]==='2026-27');
  if(!ret||ret[1]!=='{REC}'||!all||all[1]!=='{ALL}'||!row||row[2]!=='{REC}') fail('Legend record typed by hand; use {REC} and {ALL}');
}else{
  const row=grab('COURT').chapters.flatMap(b=>b.r||[]).find(r=>r[0]==='2026-27');
  if(!row||row[2]!=='{REC}') fail('Her Court record typed by hand; use {REC}');
}
// 5a. The vacated ULM win stays on the page as a win (Benton, Dec. 28).
if(team==='men'){const u=G.find(g=>g.o==='UL Monroe');if(!u||!u.vac||!(u.s&&u.s[0]>u.s[1])) fail('the UL Monroe win must stay in G as a win with vac:1');}
// 5b. Season totals from ESPN match the box rows added up (a second source for every game). TOTALS: FG,FGA,3P,FT,FTA,ORB,TRB,AST,STL,BLK,TOV
const TOT=grab('TOTALS');
if(TOT){const ix=[0,1,2,4,5,6,7,8,9,10,11],nm=['FG','FGA','3P','FT','FTA','ORB','TRB','AST','STL','BLK','TOV'];
  ix.forEach((c,k)=>{const sum=done.reduce((a,g)=>a+g.lsu[c],0);if(sum!==TOT[k]) fail(`season ${nm[k]}: box rows add to ${sum}, ESPN says ${TOT[k]}`)});}
// 5c. Player points: averages times games come within rounding of the team total.
if(TOT){const pp=P.filter(p=>p.st).reduce((a,p)=>a+p.st[0]*p.st[2],0),tp=done.reduce((a,g)=>a+g.s[0],0);if(Math.abs(pp-tp)>8) fail(`player points ${pp.toFixed(0)} vs team ${tp}`);}
// 5d. No em or en dashes in the women's writing, and no men's names left in the shared page.
if(team==='women'&&/\u2014/.test(js.split('/* header strip')[0])) fail('em dash in the writing');
if(/tPear|Will Wade|Nashville|Mulkey/.test(require('./load.js')(team).s)) fail('team-specific text in index.html; it belongs in page-men.js or page-women.js');
// 6. NEWS newest first.
const md=s=>{const m={Nov:10,Dec:11,Jan:0,Feb:1,Mar:2}[s.slice(0,3)];return (m<6?100:0)+m*31+parseInt(s.replace(/\D+/g,' ').trim())};
for(let i=1;i<NEWS.length;i++) if(md(NEWS[i][0])>md(NEWS[i-1][0])) fail(`NEWS out of order at ${i}: ${NEWS[i-1][0]} then ${NEWS[i][0]}`);
// 7. Content rules.
if(/the Pear/i.test(js)) fail('"the Pear" appears; write "tPear"');
if(RUMORS.length>6) fail(`RUMORS has ${RUMORS.length}; max 6`);
for(const r of RUMORS) if(!/^https:\/\//.test(r.u)) fail(`rumor without link: ${r.t}`);
// 7b. The Stats headline must still be true. "top-10 offense" or "best defense" is checked against Torvik's ranks in TR.
{const C=grab('COPY'),TR=grab('TR'),rk=k=>+(TR.find(r=>r[0]==='Adjusted '+k)||[])[2],tt=C.statsTitle||'';
  if(!tt.trim()) fail('COPY.statsTitle is missing');
  for(const x of tt.matchAll(/top[- ](\d+) (offense|defense)/gi)) if(!(rk(x[2].toLowerCase())<=+x[1])) fail(`Stats headline says "${x[0]}" but Torvik ranks the ${x[2]} No. ${rk(x[2].toLowerCase())}`);
  for(const x of tt.matchAll(/(?:best|No\. 1|top) (offense|defense)/gi)) if(rk(x[1].toLowerCase())!==1) fail(`Stats headline says "${x[0]}" but Torvik ranks the ${x[1]} No. ${rk(x[1].toLowerCase())}`);}
// 8. Finished games have scores.
const u=unscored(G,EDITION); u.fails.forEach(fail); u.warns.forEach(warn);
// 9. The writing is new, not only the numbers.
const C=grab('COPY'),first=h=>(h.match(/<h3[^>]*>[\s\S]*?<\/p>/)||[''])[0];
repeats(EDITION,{headline:C.cover.title,deck:C.cover.deck,'card 1':C.cover.cards[0].p,'card 2':C.cover.cards[1].p,'card 3':C.cover.cards[2].p,'lead story':first(C.story)},RUMORS.map(r=>r.t),process.argv.includes('--save'),team).forEach(fail);
// 10. Every page opens without an error.
smoke(out,['cover','schedule','roster','stats','story',grab('PAGE').coach.id,'history'],team==='women'?'women.html':'index.html').then(b=>{ b.forEach(fail);
console.log(`record ${REC}, ${done.length} played, ${todo.length} left`);
warns.forEach(w=>console.log('WARN',w)); fails.forEach(f=>console.log('FAIL',f));
console.log(fails.length?`${fails.length} failed`:'all checks pass'); process.exit(fails.length?1:0);
});
