/* LSU Women's Hoops: everything that changes each week. Same shape as data.js (men). The page is index.html; fixed writing is in page-women.js.
   Monday: follow MONDAY.md. Records are derived from G; write {REC} (this season), {ALL} (Mulkey at LSU) or {CAREER} in text. */
const VERSION="5.4";
const UPDATED="Dec. 29, 2026";
const EDITION={label:"Week of Dec. 28",date:"2026-12-28",next:"2027-01-04",nextLabel:"Mon. Jan. 4",thru:"Dec. 27",statsThru:"Dec. 27",netThru:"Dec. 27",weekEnd:"2027-01-04T00:00:00-06:00"};
const RANK={ap:"No. 6",coach:"No. 6",asof:"AP poll, Dec. 21; Coaches poll, Dec. 22"};
/* week, AP, Coaches (null = not found) */
const POLLS=[["Pre","9","8"],["Nov. 9","9",null],["Nov. 16","9","7"],["Nov. 23","9","7"],["Nov. 30","7","6"],["Dec. 7","7","6"],["Dec. 14","7","6"],["Dec. 21","6","6"]];
const NEWS=[
["Dec. 28", "LSU is still No. 3 in the NET through Sunday's games, behind Michigan and South Carolina. The Quad 1 record is 3-0."],
["Dec. 27", "LSU 125, Alcorn State 37. The 43 forced turnovers are a school record, and the 29 steals tie one."],
["Dec. 27", "Jada Williams passes 500 career assists. She is one of four active Division I players with that many."],
["Dec. 24", "ESPN's Charlie Creme tells Tiger Rag Radio that LSU can compete for a No. 1 seed. He has the Tigers fifth overall."],
["Dec. 22", "The U.S. Basketball Writers Association names Mikaylah Williams a National Player of the Week. She averaged 20 points against Stonehill and UConn."],
["Dec. 20", "LSU 83, No. 11 UConn 73 in Nashville. Williams scores 27 and Fulwiley 24. It is LSU's second win ever over UConn."]
];
/* Rumor Mill: same rules as the men's side. All come from one thread, so find a new one next week. */
const TDU="https://www.tigerdroppings.com/lsu-womens-basketball/no-7-lsu-defeats-no-11-uconn-83-73-to-remain-undefeated/126180064/",TDS="TigerDroppings, UConn game thread, Dec. 20";
const RUMORS=[
{h:5,t:"Now do Dawn",c:"Still the loudest wish on the board: \"I wish she would actually win a game against Dawn at LSU.\"",src:TDS,u:TDU,r:"LSU has lost 19 straight to South Carolina. The next try is Feb. 21 in Columbia, and our numbers give LSU a 32% chance."},
{h:4,t:"The real test is February",c:"The fan who counted ranked opponents found only one in January: Vanderbilt.",src:TDS,u:TDU,r:"Still true in the Dec. 21 poll. Vanderbilt comes to the PMAC on Jan. 3. The other five ranked SEC games all fall in February."},
{h:4,t:"Why was UConn ranked 11th?",c:"One fan could not follow the voters: \"Why was UConn ranked 11th at 9-4? Crazy.\" The reply was three words: strength of schedule.",src:TDS,u:TDU,r:"The NET agrees with the reply. UConn is 6th at 10-5 because it has played ten Quad 1 games. LSU has played three."},
{h:4,t:"Credit to the role players",c:"A poster singled out Grace Knox and ZaKiyah Johnson, who \"play their roles for this team so well.\" The catch: Johnson has to stay out of foul trouble.",src:TDS,u:TDU,r:"Fair. Knox leads the team with 7.4 rebounds. Johnson is third in scoring at 14.6, and both had 11 points and 8 rebounds against UConn."},
{h:3,t:"Bring home the SEC",c:"With the easy games done, one fan set the target: \"I'd love an sec title.\"",src:"TigerDroppings, Alcorn State thread, Dec. 28",u:"https://www.tigerdroppings.com/rant/lsu-sports/lsu-women-favored-by-805-vs-alcorn-st/126227587/page-5/",r:"LSU has not won one under Mulkey. Torvik projects 14-2 in the league. South Carolina, Texas and Kentucky are all unbeaten too."},
{h:2,t:"Recruiting or scheduling?",c:"Fans argued about what has held LSU back. One pick: \"recruiting has hurt us more than scheduling.\"",src:"TigerDroppings, Alcorn State thread, Dec. 28",u:"https://www.tigerdroppings.com/rant/lsu-sports/lsu-women-favored-by-805-vs-alcorn-st/126227587/page-5/",r:"The schedule is a fair question. LSU has played three Quad 1 games. South Carolina has played nine and won them all."}
];
/* Weekly scouting. Only sourced numbers. */
const SCOUT=[
{o:"Auburn",rec:"10-4",conf:"SEC",coach:"Larry Vickers",c1:"#0C2340",c2:"#E87722",
 team:[["Points per game","66.9"],["Turnovers per game","17.7"],["Steals per game","9.4"],["Torvik rank","No. 64"],["Torvik-based projection","LSU 84-62"],["LSU win chance","96%"]],
 lineupLabel:"Players to know",
 players:[
  {n:"2",name:"Ja'Mia Harris",pos:"G",cl:"Grad.",from:"5-11 · Dallas",line:"9.4 pts",st:[["Assists","2.6"],["Steals","2.0"],["3P%","26.4"],["FT%","80.0"]],note:"The leading scorer on a team that shares it. Nine Tigers average between 3.5 and 9.4 points."},
  {n:"9",name:"Jessica Peterson",pos:"F",cl:"Grad.",from:"6-2 · Rancho Cucamonga, Calif.",line:"9.3 pts",st:[["Rebounds","8.4"],["FG%","47.7"],["FT%","65.1"]],note:"The top rebounder by a wide margin. Knox's matchup."},
  {n:"4",name:"Kaitlyn Duhon",pos:"G",cl:"Grad.",from:"5-10 · Houston",line:"8.9 pts",st:[["Rebounds","2.9"],["Steals","1.8"],["FG%","48.2"]],note:"Has played 12 of 14 games. Scores inside the arc."},
  {n:"7",name:"Danielle Osho",pos:"F",cl:"So.",from:"6-1 · Dacula, Ga.",line:"8.6 pts",st:[["Rebounds","4.7"],["3P%","39.3"],["FT%","81.0"]],note:"Transferred from Miami. The forward who can shoot."},
  {n:"3",name:"Phoenix Stotijn",pos:"G",cl:"Jr.",from:"5-9 · Amsterdam",line:"6.9 pts",st:[["Assists","2.3"],["FG%","39.5"],["3P%","27.3"]],note:"Came from Indiana."}
 ],
 bench:"No. 10 Sania Richardson (G, 5-5): 3.1 assists, the most on the team, and 40.0% from three. No. 35 Quanirah Montague (F, 6-5): 4.8 rebounds and 1.8 steals.",
 keys:["The SEC opener, on the road, on New Year's Eve. Tip is at 6:00 on SECN+.","Auburn is wobbling. It lost its last two, to South Florida by 10 and to Tulsa by 24. It plays South Alabama on Dec. 28, so these numbers will move a little.","It can still bite. Auburn beat Stanford 69-62 on Dec. 2 and forced 26 turnovers."],
 src:"ESPN stats (14 games); Auburn Athletics roster and recap; Tulsa Athletics recap, Dec. 21; Torvik ratings (Dec. 28)"},
{o:"Vanderbilt",rec:"12-2",conf:"SEC",coach:"Shea Ralph",c1:"#1C1C1C",c2:"#CFAE70",
 team:[["Points per game","89.0"],["Steals per game","14.5"],["AP rank","No. 13"],["Torvik rank","No. 17"],["Torvik-based projection","LSU 87-71"],["LSU win chance","91%"]],
 lineupLabel:"Players to know",
 players:[
  {n:"1",name:"Mikayla Blakes",pos:"G",cl:"Jr.",from:"5-8 · Somerset, N.J.",line:"21.4 pts",st:[["Rebounds","6.4"],["Assists","4.8"],["Steals","3.3"],["3P%","27.5"],["FT%","92.9"]],note:"One of the best scorers in the country. Had 35 against Tennessee State on Dec. 21."},
  {n:"33",name:"Mia Woolfolk",pos:"F",cl:"Jr.",from:"6-3 · Midlothian, Va.",line:"18.9 pts",st:[["Rebounds","5.4"],["FG%","67.7"],["FT%","79.7"]],note:"Makes two of every three shots, all of them inside the arc."},
  {n:"3",name:"Aubrey Galvan",pos:"G",cl:"So.",from:"5-6 · Deerfield, Ill.",line:"12.3 pts",st:[["Assists","6.4"],["Steals","2.1"],["3P%","39.4"]],note:"The passer, and their best three-point shooter among the regulars."},
  {n:"0",name:"Olivia Jones",pos:"G",cl:"Fr.",from:"5-11 · Brookville, N.Y.",line:"9.8 pts",st:[["Steals","1.7"],["3P%","34.8"]],note:"Scored a career-high 24 against Belmont on Dec. 18."},
  {n:"14",name:"Aiyana Mitchell",pos:"F",cl:"Sr.",from:"6-4 · Colorado Springs",line:"7.4 pts",st:[["Rebounds","6.6"],["Blocks","1.4"],["FG%","61.3"]],note:"The top rebounder and the size in the middle."}
 ],
 bench:"No. 5 Jhai Johnson (F, 6-4): 5.9 rebounds and 1.4 blocks. No. 15 Vernell Atamah (G, 6-0) came from Northwestern State.",
 keys:["A noon game on ABC, and the only ranked SEC opponent before February.","Two teams that live on steals: LSU takes 16.9 a game and Vanderbilt 14.5.","Vanderbilt's two losses came against Iowa and Notre Dame. It has no Quad 1 win yet."],
 src:"ESPN stats (14 games) and roster; Vanderbilt Hustler and Vanderbilt Athletics recaps; NCAA NET (Dec. 27); Torvik ratings (Dec. 28)"}
];
/* Games. Box rows from ESPN: FG,FGA,3P,3PA,FT,FTA,ORB,TRB,AST,STL,BLK,TOV,PF. Upcoming: wp and pj from tools/torvik_odds_women.py. */
const G=[
{d:"Mon. Nov. 2",o:"Southeastern Louisiana",l:"H",tv:"SEC Network",s:[129,35],lsu:[48,86,10,20,23,31,31,54,31,24,5,11,22],opp:[10,36,4,19,11,20,6,19,5,5,4,38,22],top:["ZaKiyah Johnson: 33 points on 14 of 19 shooting, 13 rebounds","MiLaysia Fulwiley: 20 points","Mikaylah Williams: 19 points, 5 of 7 from three, 6 assists","Anna Minaeva: 14 points, 10 rebounds in her first game","Jada Williams: 8 assists"],rec:"A 94-point win to open the season. LSU scored 72 in the paint and turned 38 turnovers into 48 points."},
{d:"Thu. Nov. 5",o:"Texas Southern",l:"H",tv:"SECN+",s:[131,22],lsu:[53,89,9,20,16,23,21,61,36,22,8,9,9],opp:[8,55,6,29,0,2,8,26,7,5,3,38,24],top:["Anna Minaeva: 21 points","Mikaylah Williams: 20 points","Jada Williams: 18 points, 7 assists","MiLaysia Fulwiley: 15 points, 6 assists, 5 steals, 4 blocks","Chloe Larry: 8 assists"],rec:"LSU made 53 shots. Texas Southern made 8. The biggest margin of the season: 109 points."},
{d:"Tue. Nov. 10",o:"McNeese",l:"H",tv:"SECN+",s:[100,43],lsu:[36,65,9,25,19,28,12,55,25,8,8,11,13],opp:[13,66,9,44,8,10,8,26,8,4,0,15,26],top:["Mikaylah Williams: 17 points, 8 assists","MiLaysia Fulwiley: 13 points, 7 rebounds, 4 blocks","Jada Williams: 9 points, 12 rebounds, 6 assists","Noa Morro: 12 points"],rec:"McNeese took 44 threes and only 22 twos. LSU outrebounded the Cowgirls 55-26."},
{d:"Fri. Nov. 13",o:"Denver",l:"H",tv:"SECN+",s:[101,37],lsu:[39,66,4,8,19,32,19,54,18,16,8,12,17],opp:[12,56,7,40,6,7,9,22,9,4,3,26,25],top:["MiLaysia Fulwiley: 23 points","Mikaylah Williams: 20 points, 7 rebounds, 6 steals","ZaKiyah Johnson: 13 points","Anna Minaeva: 10 rebounds"],rec:"The fourth straight game in triple digits. LSU shot 59% and Denver shot 21%."},
{d:"Mon. Nov. 16",o:"Troy",l:"H",tv:"SECN+",s:[116,70],lsu:[40,82,6,16,30,37,23,50,22,21,9,16,12],opp:[24,60,13,26,9,12,11,34,14,8,5,37,30],top:["ZaKiyah Johnson: 25 points, 11 rebounds","Mikaylah Williams: 21 points, 6 assists, 5 steals","Jada Williams: 17 points, 5 steals","Lola Lampley: 15 points, 8 rebounds"],rec:"Fulwiley and Larry did not play. Troy hit 13 of 26 threes, the best three-point night anyone has had against LSU, and turned the ball over 37 times."},
{d:"Thu. Nov. 19",o:"Fairleigh Dickinson",l:"H",tv:"SECN+",s:[91,33],lsu:[31,63,4,13,25,28,15,54,17,11,5,13,15],opp:[12,66,3,32,6,11,16,35,5,6,0,20,22],top:["Mikaylah Williams: 26 points, 9 rebounds","Anna Minaeva: 15 points on 7 of 8 shooting","Grace Knox: 12 points, 11 rebounds","Laila Reynolds: 11 points","ZaKiyah Johnson: 8 of 8 at the line"],rec:"Fulwiley did not play. LSU made 25 of 28 free throws and held FDU to 18% shooting."},
{d:"Mon. Nov. 23",o:"Belmont",l:"H",tv:"SECN+",s:[103,45],lsu:[42,77,9,16,10,17,15,50,27,16,5,14,10],opp:[15,60,12,34,3,5,7,29,8,7,3,26,21],top:["Mikaylah Williams: 20 points, 10 assists","MiLaysia Fulwiley: 14 points, 5 steals, 3 blocks","Grace Knox: 14 points","ZaKiyah Johnson: 14 points","Lola Lampley: 13 points"],rec:"The end of a seven-game homestand to open the year. LSU won those games by an average of 69 points."},
{d:"Fri. Nov. 27",o:"vs Villanova",l:"N",tv:"ION",n:"Fort Myers Tip-Off",s:[84,65],lsu:[33,61,3,11,15,21,10,46,12,9,7,18,18],opp:[24,74,10,38,7,7,12,32,13,8,0,14,22],top:["Mikaylah Williams: 18 points","Grace Knox: 15 points, 12 rebounds","MiLaysia Fulwiley: 14 points","Laila Reynolds: 10 points, 7 rebounds, 6 steals"],rec:"The first game away from Baton Rouge, and the first win by fewer than 45. LSU had more turnovers (18) than Villanova (14)."},
{d:"Sat. Nov. 28",o:"vs NC State",l:"N",tv:"ION",n:"Fort Myers Tip-Off",big:1,s:[82,60],lsu:[33,72,8,19,8,12,16,46,15,14,7,15,15],opp:[20,65,6,25,14,20,16,38,7,12,3,18,12],top:["Mikaylah Williams: 27 points on 11 of 14 shooting, 5 steals","ZaKiyah Johnson: 16 points","MiLaysia Fulwiley: 15 points, 8 rebounds, 5 steals, 5 blocks","Grace Knox: 10 points, 10 rebounds"],rec:"LSU never trailed and led by as many as 28. Now a Quad 1 win."},
{d:"Wed. Dec. 2",o:"at No. 24 North Carolina",l:"A",tv:"ESPN2",n:"SEC/ACC Challenge",big:1,s:[84,66],lsu:[31,61,8,22,14,17,9,47,14,7,3,17,18],opp:[25,70,9,30,7,11,10,32,9,4,4,12,17],top:["Mikaylah Williams: 30 points on 11 of 17 shooting, 10 rebounds","MiLaysia Fulwiley: 19 points","Grace Knox: 12 points, 8 rebounds","ZaKiyah Johnson: 11 rebounds"],rec:"The first true road game and the first ranked win. LSU never trailed in Chapel Hill."},
{d:"Sun. Dec. 6",o:"at Northwestern State",l:"A",tv:"ESPN+",s:[106,37],lsu:[42,66,7,14,15,20,10,37,29,29,5,18,11],opp:[12,49,5,23,8,11,11,27,8,9,1,41,15],top:["ZaKiyah Johnson: 20 points on 9 of 9 shooting","Mikaylah Williams: 19 points, 5 steals","Anna Minaeva: 17 points","Grace Knox: 16 points, 5 steals","Jada Williams: 8 assists"],rec:"LSU's best defensive night by the count: 29 steals, 41 forced turnovers and 58 points off them."},
{d:"Sun. Dec. 13",o:"vs Houston",l:"N",tv:"ESPN",n:"Toyota Center, Houston",s:[94,49],lsu:[35,68,6,14,18,21,15,44,16,20,6,17,19],opp:[16,50,3,16,14,20,6,26,12,8,7,26,23],top:["MiLaysia Fulwiley: career-high 36 points on 13 of 17 shooting, 7 steals, 6 rebounds, 3 blocks","Mikaylah Williams: 20 points","Grace Knox: 12 points, 13 rebounds","Jada Williams: 9 points, 7 assists, 5 steals"],rec:"LSU led 14-9 after a slow first quarter, then won the second 25-4. Fulwiley is the first Tiger with 35 or more since Aneesah Morrow in the 2025 SEC Tournament. The men beat No. 1 Houston in the same building later that day."},
{d:"Tue. Dec. 15",o:"Stonehill",l:"H",tv:"SECN+",s:[79,30],lsu:[30,59,9,21,10,16,15,45,16,15,4,12,12],opp:[12,49,4,17,2,8,10,28,9,5,1,21,13],top:["ZaKiyah Johnson: 14 points, 11 rebounds","MiLaysia Fulwiley: 14 points, 4 of 6 from three, 5 steals","Mikaylah Williams: 13 points, 6 assists","Grace Knox: 11 points, 10 rebounds","Jada Williams: 10 points"],rec:"A Tuesday morning game five days before UConn. Five Tigers scored in double figures."},
{d:"Sun. Dec. 20",o:"vs No. 11 UConn",l:"N",tv:"ABC",n:"Bridgestone Arena, Nashville",big:1,s:[83,73],lsu:[30,66,4,14,19,26,17,44,9,12,3,15,17],opp:[25,62,4,22,19,20,11,35,9,12,0,16,25],top:["Mikaylah Williams: 27 points, 4 rebounds, 4 assists in all 40 minutes","MiLaysia Fulwiley: 24 points, 6 rebounds, 4 steals","Grace Knox: 11 points, 8 rebounds","ZaKiyah Johnson: 11 points, 8 rebounds"],rec:"LSU led 29-22 after a quarter and 47-39 at the half, and never trailed. UConn got within two in the fourth. LSU answered with a 12-4 run, then closed on a 7-1 run after UConn cut it to four with 1:11 left. Sarah Strong had 17 points and 9 rebounds and fouled out. Mulkey: \"The great ones do great things, and Mikaylah is one of the great ones.\""},
{d:"Sun. Dec. 27",o:"Alcorn State",l:"H",tv:"SECN+",s:[125,37],lsu:[43,75,10,25,29,41,17,35,26,29,5,7,16],opp:[11,34,2,11,13,16,3,21,6,3,1,43,28],top:["MiLaysia Fulwiley: 15 points on 5 of 7 shooting, 6 steals in 16 minutes","Chloe Larry: 15 points on 5 of 6, 3 threes","Anna Minaeva: 14 points","Mikaylah Williams: 13 points, 5 steals, 4 assists","Laila Reynolds: 10 points on 5 of 5, 5 steals, 4 assists","Jada Williams: 9 points, 7 assists, and her 500th career assist"],rec:"LSU pressed all afternoon. Alcorn State lost the ball 43 times, a record for an LSU opponent, and got off only 34 shots. LSU scored 76 points off those turnovers. All 11 Tigers scored at least eight, and the bench won the fourth quarter 31-3. Mulkey: \"We scheduled this game, win or lose, to make it more like a conditioning practice.\""},
{d:"Thu. Dec. 31",t:"2026-12-31T18:00:00-06:00",o:"at Auburn",l:"A",tv:"SECN+",sec:1,n:"SEC opener",wp:96,pj:[84,62]},
{d:"Sun. Jan. 3",t:"2027-01-03T12:00:00-06:00",o:"Vanderbilt",l:"H",tv:"ABC",sec:1,big:1,wp:91,pj:[87,71]},
{d:"Thu. Jan. 7",t:"2027-01-07T20:00:00-06:00",o:"Texas A&M",l:"H",tv:"SEC Network",sec:1,wp:99,pj:[89,57]},
{d:"Sun. Jan. 10",t:"2027-01-10T13:00:00-06:00",o:"at Florida",l:"A",tv:"SEC Network",sec:1,wp:96,pj:[87,66]},
{d:"Thu. Jan. 14",t:"2027-01-14T19:00:00-06:00",o:"Mississippi State",l:"H",tv:"SECN+",sec:1,wp:98,pj:[95,71]},
{d:"Sun. Jan. 17",t:"2027-01-17T13:00:00-06:00",o:"at Arkansas",l:"A",tv:"SEC Network",sec:1,wp:99,pj:[104,73]},
{d:"Thu. Jan. 21",t:"2027-01-21T18:00:00-06:00",o:"at Alabama",l:"A",tv:"SECN+",sec:1,wp:95,pj:[91,71]},
{d:"Thu. Jan. 28",t:"2027-01-28T19:00:00-06:00",o:"Auburn",l:"H",tv:"SECN+",sec:1,wp:99,pj:[87,59]},
{d:"Mon. Feb. 1",t:"2027-02-01T19:00:00-06:00",o:"Ole Miss",l:"H",tv:"ESPN2",sec:1,wp:97,pj:[87,64]},
{d:"Thu. Feb. 4",t:"2027-02-04T19:00:00-06:00",o:"at Kentucky",l:"A",tv:"ESPN2",sec:1,big:1,wp:63,pj:[75,71]},
{d:"Sun. Feb. 7",t:"2027-02-07T13:00:00-06:00",o:"at Missouri",l:"A",tv:"SEC Network",sec:1,wp:99,pj:[98,70]},
{d:"Thu. Feb. 11",t:"2027-02-11T18:00:00-06:00",o:"Texas",l:"H",tv:"ESPN",sec:1,big:1,wp:67,pj:[80,75]},
{d:"Sun. Feb. 14",t:"2027-02-14T14:00:00-06:00",o:"Georgia",l:"H",tv:"SECN+",sec:1,wp:98,pj:[83,58]},
{d:"Sun. Feb. 21",t:"2027-02-21T14:00:00-06:00",o:"at South Carolina",l:"A",tv:"ABC",sec:1,big:1,wp:32,pj:[79,84]},
{d:"Thu. Feb. 25",t:"2027-02-25T17:00:00-06:00",o:"at Tennessee",l:"A",tv:"ESPN",sec:1,big:1,wp:86,pj:[98,85]},
{d:"Sun. Feb. 28",t:"2027-02-28T13:00:00-06:00",o:"Oklahoma",l:"H",tv:"ESPN2",sec:1,n:"Regular-season finale",big:1,wp:94,pj:[94,76]},
{d:"Mar. 3-7",t:"",o:"SEC Tournament",l:"N",tv:"",n:"Bon Secours Wellness Arena, Greenville, S.C.",big:1}
];
/* This week's writing. */
const COPY={
cover:{title:"Fifteen down. On to the SEC.",deck:"{REC} after a 125-37 win over Alcorn State on Sunday. Now the real season starts: at Auburn on New Year's Eve, and No. 13 Vanderbilt in Baton Rouge on Jan. 3.",
 cards:[
 {e:"🏀",t:"Who to watch",p:"MiLaysia Fulwiley. She leads the team in steals (4.1) and blocks (2.0), and she is 5-9. On Jan. 3 she shares the floor with Vanderbilt's Mikayla Blakes, who scores 21.4 a game.",href:"#roster",link:"Full roster"},
 {e:"📈",t:"How good are we?",p:"Third in the NET, and Torvik has the defense No. 1. LSU led the country in scoring at 98.8 a game, then went out and scored 125.",href:"#stats",link:"The numbers"},
 {e:"🗓️",t:"What comes next",p:"Sixteen SEC games, six of them against ranked teams. Our numbers favor LSU in all but one: at South Carolina on Feb. 21.",href:"#schedule",link:"Full schedule"}]},
story:`<h3 style="margin-top:20px">Forty-three turnovers</h3>
<p>Kim Mulkey told her team to press Alcorn State from start to finish on Sunday. She said she had scheduled the game to feel "more like a conditioning practice." The Lady Braves lost the ball 43 times, the most any team has against LSU. They had more turnovers than points, and more turnovers than shots.</p>
<p>LSU won 125-37. The 29 steals tie the school record, set three weeks ago at Northwestern State. The starters sat for the whole fourth quarter, and the bench won it 31-3.</p>
<div class="callout"><b>Unbeaten outside the league</b>LSU has now won 57 straight regular-season games against nonconference teams. The last loss was to Colorado on Nov. 6, 2023.</div>
<h3>Chloe Larry's day</h3>
<p>Larry had played in seven games and had not made a three. On Sunday she made three of four and scored 15, tied with MiLaysia Fulwiley for the team high. All 11 Tigers scored at least eight points.</p>
<h3>A No. 1 seed is in reach</h3>
<p>LSU has not been a No. 1 seed under Mulkey. It won the 2023 title as a No. 3. ESPN's Charlie Creme has the Tigers fifth overall and told Tiger Rag Radio they are "on equal ground" with Michigan, USC and Texas. He thinks LSU could lose at South Carolina and probably still get there.</p>
<h3>Player of the Week</h3>
<p>Mikaylah Williams earned the national honor from the basketball writers on Dec. 22, one of six players named. She has scored 20 or more in nine of 15 games, and she makes 56.0% of her shots.</p>
<h3>New Year's Eve at Auburn</h3>
<p>Auburn is 10-4 and just lost two straight in Cherokee, N.C., the second one by 24 to Tulsa. It also turns the ball over 17.7 times a game, which is a bad habit to bring to LSU. The two teams meet again in Baton Rouge on Jan. 28.</p>
<h3>Then Vanderbilt</h3>
<p>No. 13 Vanderbilt comes to the PMAC at noon on Jan. 3, on ABC. The Commodores score 89 a game behind Mikayla Blakes and Mia Woolfolk. They lost to the two best teams they have played, Iowa and Notre Dame.</p>
<h3>The one worry: depth</h3>
<p>Creme's concern is how many players Mulkey will trust. South Carolina and Texas can go deep. Against UConn, Williams played all 40 minutes. The bench scored 67 on Sunday, but the SEC will be a better test of it.</p>`,
timeline:[
["March 27","A Sweet 16 loss to Duke ends a 29-6 season. Fulwiley scores 28. LSU had led the nation at 95 points a game."],
["April 2026","The staff changes. Fitzroy Anthony comes from Miami on April 6, and Murriel Page follows on April 25."],
["April 2026","The portal opens. Laila Reynolds (Florida) signs April 11 and Chloe Larry (Tennessee Tech) on April 28. Jada Williams arrives from Iowa State and Noa Morro from pro ball in Spain."],
["June 2026","Williams and Fulwiley play for the USA women's 3x3 team."],
["Aug. 14","Anna Minaeva, a 6-5 forward from Russia, joins. LSU now has five returners and six newcomers."],
["Nov. 2","The opener: LSU 129, Southeastern Louisiana 35."],
["Nov. 28","NC State falls 82-60 in Fort Myers. LSU is 9-0."],
["Dec. 2","The first ranked win: 84-66 at No. 24 North Carolina."],
["Dec. 13","Fulwiley scores 36 at the Toyota Center."],
["Dec. 20","LSU beats No. 11 UConn 83-73 in Nashville."],
["Dec. 27","A school-record 43 forced turnovers in a 125-37 win over Alcorn State. LSU finishes nonconference play unbeaten."]],
rumorLede:"The women's board has been quiet since Christmas, so these are still the takes from the UConn thread. <b>None of this is verified.</b> Ranked by heat, with a reality check under each. Chatter, not news.",
statsTitle:"The best defense in the country",
statsLede:"LSU scores 100.5 points a game and allows 46.8. Torvik ranks the defense first in the country and the offense fifth."
};
const INSIGHTS=[
["Winning every extra chance","LSU outrebounds teams by 19.4 a game and takes 16.9 steals. Opponents turn it over on 32.9% of possessions. Only three teams in the country force more."],
["Good shots only","LSU makes 57.6% of its twos, sixth in the country, and 41.1% of its threes, second. Opponents make 31.8% of their twos, the lowest rate in the country."],
["Nothing in the middle","The NET sorts LSU's wins into three Quad 1, two Quad 3 and ten Quad 4 games. There is no Quad 2. The SEC will fill that gap."]];
const ADVNOTE="NET and quadrant records are the NCAA's own, through Dec. 27. Torvik's numbers are from Dec. 28. Opponents rebound 23.2% of their misses, so LSU grabs about 77%.";

/* Players: per-game stats from ESPN through Dec. 27 (g,min,pts,reb,ast,stl,blk,tov,fg,3p,ft) */
const P=[
{n:"12",name:"Mikaylah Williams",pos:"G",ht:"6-0",cl:"Senior",from:"Bossier City, La.",prev:"",role:"Star",rot:1,st:[15,30.5,20.7,4.9,4.7,2.9,.3,1.9,.560,.458,.818],
bg:["Won the Morgan Wooten National Player of the Year award and a state title at Parkway High in 2023.","SEC Freshman of the Year in 2024. First Team All-SEC in 2025 and 2026.","Three-time MVP of the FIBA 3x3 Under-18 World Cup, 2021 to 2023.","Has more than 1,500 points at LSU."],
hl:["USBWA National Player of the Week on Dec. 22.","Leads the team in scoring at 20.7 a game.","Vs No. 11 UConn: 27 points in all 40 minutes. Nine games of 20 or more.","At No. 24 North Carolina: 30 points and 10 rebounds.","Vs NC State: 27 points on 11 of 14 shooting, 5 steals.","Vs Belmont: 20 points, 10 assists."],watch:"Her pull-up. She is making 56.0% of her shots and 45.8% of her threes."},
{n:"23",name:"MiLaysia Fulwiley",pos:"G",ht:"5-9",cl:"Senior",from:"Columbia, S.C.",prev:"South Carolina",role:"Showstopper",rot:1,st:[13,25.5,17.8,3.8,3.2,4.1,2.0,1.6,.541,.373,.884],
bg:["Goes by Lay. Played two seasons at South Carolina and won the 2024 national title there.","SEC Sixth Woman of the Year in 2025 with the Gamecocks and in 2026 with LSU.","Led LSU with 511 points last season. Her 99 steals were the third most in an LSU season.","Once scored 47 points with 12 threes in a high school game."],
hl:["Vs Houston: career-high 36 points on 13 of 17 shooting, 7 steals, 3 blocks.","Vs No. 11 UConn: 24 points, 6 rebounds, 4 steals.","Vs NC State: 15 points, 8 rebounds, 5 steals and 5 blocks.","Vs Alcorn State: 15 points and 6 steals in 16 minutes.","Leads the team in steals (4.1) and blocks (2.0). She is 5-9."],watch:"Her hands on defense. Mulkey says she harasses the ball as well as any player she has coached."},
{n:"11",name:"ZaKiyah Johnson",pos:"G",ht:"6-0",cl:"Sophomore",from:"Shelbyville, Ky.",prev:"",role:"Slasher",rot:1,st:[15,22.9,14.6,6.7,1.1,1.5,.1,1.4,.591,.421,.761],
bg:["SEC All-Freshman Team in 2026 and a McDonald's All-American.","The only player in Sacred Heart Academy history with 2,000 points, 1,000 rebounds and 500 assists."],
hl:["Opening night: 33 points on 14 of 19 shooting and 13 rebounds.","Vs Troy: 25 points, 11 rebounds.","At Northwestern State: 20 points on 9 of 9 shooting.","Vs No. 11 UConn: 11 points, 8 rebounds."],watch:"Efficiency. She makes 59.1% of her shots and 42.1% of her threes."},
{n:"2",name:"Grace Knox",pos:"F",ht:"6-3",cl:"Sophomore",from:"Las Vegas",prev:"",role:"Glass cleaner",rot:1,st:[15,23.8,11.7,7.4,1.1,1.4,.8,1.1,.556,.545,.732],
bg:["Won a high school national title at Etiwanda in California.","A McDonald's All-American. Part of LSU's No. 1 signing class in 2025.","Averaged about 9 points as a freshman."],
hl:["Leads the team in rebounds at 7.4 a game.","Vs Houston: 12 points, 13 rebounds.","Vs Villanova: 15 points, 12 rebounds.","Double-doubles against FDU, NC State and Stonehill too."],watch:"Second chances. LSU likes to play four guards, so the glass falls to her."},
{n:"8",name:"Jada Williams",pos:"G",ht:"5-6",cl:"Senior",from:"Kansas City, Mo.",prev:"Arizona, Iowa State",role:"Quarterback",rot:1,st:[15,30.1,7.9,3.8,5.9,2.1,.1,2.0,.471,.511,.722],
bg:["Averaged 15.3 points and 7.7 assists at Iowa State last season, third in the nation in assists.","First Team All-Big 12. Career highs of 44 points and 14 assists.","A 2023 McDonald's All-American who started her career at Arizona."],
hl:["Leads the team in assists at 5.9 a game.","Passed 500 career assists against Alcorn State on Dec. 27.","Vs McNeese: 9 points, 12 rebounds, 6 assists.","Vs Troy: 17 points, 5 steals.","Eight assists each against Southeastern, North Carolina and Northwestern State."],watch:"How little she shoots now. She went from scorer to passer. Mulkey calls her \"your quarterback out there.\""},
{n:"5",name:"Anna Minaeva",pos:"F",ht:"6-5",cl:"Freshman",from:"Russia",prev:"MBA Moscow",role:"Rim protector",rot:1,st:[15,15.0,9.2,5.3,.7,.7,1.6,1.6,.598,.000,.583],
bg:["The tallest Tiger. Averaged 11.2 points and 9.6 rebounds for MBA Moscow.","Joined the team on Aug. 14, the last piece of the roster."],
hl:["Debut: 14 points, 10 rebounds.","Vs Texas Southern: 21 points.","At Northwestern State: 17 points.","Vs FDU: 15 points on 7 of 8 shooting.","Vs Alcorn State: 14 points."],watch:"Her free throws. She is at 58%, and SEC teams will foul her."},
{n:"00",name:"Laila Reynolds",pos:"G",ht:"6-0",cl:"Senior",from:"Prince George's County, Md.",prev:"Florida",role:"Stopper",rot:1,st:[15,20.7,6.2,3.6,1.9,2.6,.5,1.5,.500,.000,.531],
bg:["Started 97 of 98 games in three seasons at Florida.","Averaged 12.1 points last season. SEC All-Freshman Team in 2024.","Played in the 2023 McDonald's All-American Game."],
hl:["Averages 2.6 steals in 21 minutes.","Vs Alcorn State: 10 points on 5 of 5 shooting, 5 steals, 4 assists.","Vs Villanova: 10 points, 7 rebounds, 6 steals.","Vs Troy and FDU: 11 points each."],watch:"Her defense off the bench. She has not made a three this season."},
{n:"1",name:"Lola Lampley",pos:"G",ht:"6-2",cl:"Freshman",from:"Indianapolis",prev:"",role:"Bench spark",rot:1,st:[14,14.9,7.4,3.2,.6,1.3,.2,1.2,.431,.500,.765],
bg:["A five-star, top-30 recruit from Lawrence Central High.","Ranked the No. 1 player in Indiana in her class."],
hl:["Vs Troy: 15 points, 8 rebounds.","Opening night: 14 points.","Vs Belmont: 13 points."],watch:"A 6-2 guard who shoots 50% from three. The sample is small so far."},
{n:"3",name:"Noa Morro",pos:"F",ht:"6-3",cl:"Senior",from:"Spain",prev:"KutxaBank Araski (Spain)",role:"Stretch forward",rot:0,st:[13,13.4,5.1,4.1,.8,.3,.5,.9,.386,.216,.824],
bg:["Played pro ball for KutxaBank Araski and averaged 8.0 points and 7.4 rebounds.","Came up through Valencia Basket."],
hl:["Vs McNeese: 12 points.","Vs Alcorn State: 10 points, 7 rebounds."],watch:"The three. She made 36.5% in Spain. She is at 22% here."},
{n:"21",name:"Chloe Larry",pos:"G",ht:"5-6",cl:"Junior",from:"Bossier City, La.",prev:"Tennessee Tech",role:"Backup point",rot:0,st:[8,9.1,3.8,1.9,2.5,.9,0,.9,.579,.600,.833],
bg:["Averaged 13.6 points last season and made the All-OVC Second Team.","Played at Parkway High with Mikaylah Williams. They won a state title together in 2023.","Her nickname is the Silent Assassin."],
hl:["Vs Alcorn State: a season-high 15 points on 5 of 6 shooting, with 3 threes.","Vs Texas Southern: 8 assists."],watch:"Her shot. She made 35% of her threes in two years at Tennessee Tech. She hit her first three here on Dec. 27, then two more."},
{n:"15",name:"Meghan Yarnevich",pos:"F",ht:"6-0",cl:"Sophomore",from:"Maryland (Bullis School)",prev:"",role:"Depth",rot:0,st:[11,6.4,2.0,1.6,.1,.3,0,.5,.667,null,.462],
bg:["A four-star, top-100 recruit who first signed with Georgia.","Part of LSU's No. 1 signing class in 2025."],
hl:["Has played in 11 of 15 games.","Vs Alcorn State: 8 points on 4 of 4 shooting, 7 rebounds."],watch:""}
];
const STAFF=[
{id:"mulkey",grp:"coach",em:"👑",name:"Kim Mulkey",role:"Head Coach",ini:"👑",line:"Sixth season at LSU. Champion as a player, an assistant and a head coach.",legend:1},
{id:"starkey",grp:"coach",em:"📋",name:"Bob Starkey",role:"Associate Head Coach",ini:"BS",line:"On the bench for all six of LSU's Final Fours.",
 facts:[["Hometown","Charleston, W.Va."],["LSU women's seasons","18th"],["Returned","April 2022"],["Also coached","LSU men, 1990-96"]],
 big:[["6","Final Fours with the LSU women"],["2023","National title"],["4-1","Record as acting head coach"],["30+","Years in the SEC"]],
 rec:[["LSU (acting)","2007","4-1","Took over before the NCAA Tournament and reached the Final Four. Beat No. 1 seed UConn in the Elite Eight."]],
 path:[["1984-87","West Virginia State, men's assistant"],["1988-89","Marshall, assistant"],["1990-96","LSU men, assistant under Dale Brown"],["1998-2011","LSU women, assistant, acting head coach, then associate head coach"],["2011-12","UCF, assistant"],["2012-21","Texas A&M, assistant"],["2021-22","Auburn, associate head coach"],["April 2022","LSU, associate head coach"]],
 bg:["Has worked for four Hall of Fame coaches in the women's game: Sue Gunter, Van Chancellor, Gary Blair and Mulkey.","His Texas A&M teams won the 2013 SEC Tournament and the 2021 SEC regular-season title.","Known for his defensive work and scouting reports. In the 2023 title run, he coached the post players."],
 lsu:["Has coached both LSU teams.","He and Mulkey's group won the program's first title in his first season back."],
 dyk:"Until Dec. 20, 2026, LSU had one win over UConn: the 2007 Elite Eight. Starkey was the acting head coach that night too.",url:"https://lsusports.net/sports/wbball/roster/coach/bob-starkey/"},
{id:"augustus",grp:"coach",em:"📋",name:"Seimone Augustus",role:"Assistant Coach",ini:"SA",line:"LSU legend. No. 33 hangs in the rafters.",
 facts:[["Hometown","Baton Rouge, La."],["Played","LSU, 2002-06"],["WNBA","No. 1 pick, 2006"],["Joined staff","May 2024"]],
 big:[["2,702","LSU points, second all-time"],["3","Olympic gold medals"],["4","WNBA titles with Minnesota"],["3","Straight Final Fours as a player"]],
 path:[["2002-06","LSU, player"],["2006-20","Minnesota Lynx, then Los Angeles Sparks"],["One season","Los Angeles Sparks, assistant"],["May 2024","LSU, assistant coach"]],
 bg:["National Player of the Year in 2005 and 2006.","Scored in double figures in 97 straight LSU games, a school record.","WNBA Rookie of the Year in 2006, Finals MVP in 2011, eight-time All-Star.","Went into the Naismith Hall of Fame in 2024."],
 lsu:["Her statue stands at LSU. It was unveiled on Jan. 15, 2023.","Her Final Four teams of 2004 to 2006 had Bob Starkey on the bench."],
 dyk:"In 2002 she was the top high school recruit in the country, and she stayed in her hometown.",url:"https://lsusports.net/staff/seimone-augustus-coach"},
{id:"anthony",grp:"coach",em:"📋",name:"Fitzroy Anthony",role:"Assistant Coach",ini:"FA",line:"New this year. Eleven seasons at Miami.",
 facts:[["Born in","Antigua"],["Grew up in","Boca Raton, Fla."],["Alma mater","Palm Beach Atlantic (2008)"],["Joined LSU","April 6, 2026"]],
 big:[["11","Seasons at Miami"],["2022","Promoted to associate head coach"],["2","20-win seasons as a high school coach"]],
 path:[["2010-12","Coral Springs Charter School, head coach"],["2012-15","Florida Atlantic, assistant"],["2015-26","Miami, assistant, then associate head coach"],["April 2026","LSU, assistant coach"]],
 bg:["Moved from Antigua to Florida at 12.","Broward County's Coach of the Year in 2012.","Led Miami's program for a short time in the 2024 offseason, between head coaches."],
 dyk:"Miami is the team LSU beat in the 2023 Elite Eight, on the way to the title. Anthony was on the other bench.",url:"https://lsusports.net/sports/wbball/roster/season/2026-27/staff/fitzroy-anthony"},
{id:"page",grp:"coach",em:"📋",name:"Murriel Page",role:"Assistant Coach",ini:"MP",line:"New this year. Third pick in the 1998 WNBA Draft.",
 facts:[["Hometown","Louin, Miss."],["Alma mater","Florida (1998)"],["WNBA","11 seasons"],["Joined LSU","April 25, 2026"]],
 big:[["3rd","Pick in the 1998 WNBA Draft"],["8","Seasons with Washington"],["3","Seasons with Los Angeles"]],
 path:[["1998-2008","Washington Mystics, then Los Angeles Sparks"],["From 2010","Florida"],["2017-20","Central Michigan"],["To 2022","Georgia Tech"],["2022-24","Mississippi State"],["2024-26","Miami"],["April 2026","LSU, assistant coach"]],
 bg:["Her 2023 Mississippi State team won in the First Four and the first round of the NCAA Tournament.","Has also been an assistant with Canada's senior national team."],
 lsu:["Came from the same Miami staff as Fitzroy Anthony, 19 days after he did."],url:"https://lsusports.net/sports/wbball/roster/season/2026-27/staff/murriel-page"},
{id:"rice",grp:"coach",em:"📋",name:"Kaylin Rice",role:"Assistant Coach, Director of Recruiting",ini:"KR",line:"With Mulkey since Baylor.",
 facts:[["Alma mater","Baylor (2015)"],["LSU season","6th"],["Job","Runs recruiting"],["Joined LSU","2021"]],
 big:[["26","Her age when Baylor made her an assistant"],["2020","WBCA Thirty Under 30"]],
 path:[["Before 2017","Baylor, several roles, including graduate assistant"],["2017-19","Baylor, associate director of operations"],["2019-21","Baylor, assistant coach"],["2021-22","LSU, assistant coach"],["Since 2022","LSU, director of recruiting, and assistant coach again since 2023"]],
 bg:["Mulkey first noticed her as a 16-year-old player at Midway High School.","She was the youngest assistant in the Big 12 when Baylor promoted her."],
 lsu:["Came to Baton Rouge with Mulkey in 2021.","Helped land ESPN's top-rated signing class."],url:"https://lsusports.net/sports/wbball/roster/coach/kaylin-rice/"},
{id:"schwartz",grp:"support",em:"🎥",name:"Joe Schwartz",role:"Assistant Coach & Assistant Director of Operations",line:"Former Texas walk-on. Runs video and the practice squad.",
 facts:[["Hometown","Waco, Texas"],["Alma mater","Texas (2018)"],["LSU season","6th"],["Coaching since","September 2023"]],
 big:[["4","Letters as a Texas walk-on"],["2023","National title on staff"]],
 path:[["To 2018","Texas, walk-on under Rick Barnes and Shaka Smart"],["2019","New Orleans Saints and Pelicans, service associate"],["2021","LSU, assistant director of operations"],["Since 2023","LSU, assistant coach too"]],
 bg:["Handles video, recruiting graphics, camps, and stats and analytics.","Coached at his old high school in Waco, Vanguard College Prep.","Named to the Big 12 Commissioner's Honor Roll eight times."],
 lsu:["Organizes the Dream Team, the practice squad that gets LSU ready for games."],url:"https://lsusports.net/staff/joe-schwartz/"},
{id:"roberts",grp:"support",em:"⭐",name:"Jennifer Roberts",role:"Director of Player Personnel & Influence",line:"With Mulkey since 2000. Helps players with NIL.",
 facts:[["Hometown","Shreveport, La."],["Alma mater","Louisiana Tech (1997)"],["LSU season","6th"],["With Mulkey since","2000"]],
 big:[["8","Seasons as a Baylor assistant"],["2005","National title with Baylor"],["2023","National title with LSU"]],
 path:[["1990s","Louisiana Tech, Lady Techsters team manager for four years"],["2000","Baylor, assistant coach for eight seasons, then operations"],["2021","LSU, director of player personnel"],["Since 2022","LSU, director of player personnel and influence"]],
 bg:["Guides players on endorsement deals and building their own brands.","Also runs player appearances and community service, and works with academics.","Women's Hoop Scoop named her a top ten recruiting assistant in 2006."],
 lsu:["LSU called her job the first of its kind in women's college basketball when Mulkey created it in July 2022."],url:"https://lsusports.net/sports/wbball/roster/season/2026-27/staff/jennifer-roberts"},
{id:"ward",grp:"support",em:"🗂️",name:"Emily Ward",role:"Director of Operations",line:"Captain of the 2023 champions. Started as a walk-on.",
 facts:[["Hometown","Bossier City, La."],["Alma mater","LSU (2022)"],["Master's","LSU (2024)"],["In the job since","August 2025"]],
 big:[["4","Seasons as an LSU player"],["2023","National champion and captain"]],
 path:[["2019-23","LSU, player"],["2023-24","LSU radio, color analyst for several games"],["To 2025","Louisiana Economic Development, director of business development"],["August 2025","LSU, director of operations"]],
 bg:["Joined the team as a preferred walk-on and earned a scholarship before the 2022-23 opener.","Made the SEC Community Service Team in 2023."],
 lsu:["Has a title from this program as a player. Now she runs its operations."],url:"https://lsusports.net/staff/emily-ward-staff"},
{id:"powers",grp:"support",em:"🔎",name:"Chante' Powers",role:"Assistant Director of Operations & Recruiting",line:"Former WNBA operations director and high school head coach.",
 facts:[["Hometown","Waco, Texas"],["Alma mater","Texas-Arlington (2000)"],["Master's","Baylor (2002)"],["LSU season","6th"]],
 big:[["3","High schools as head coach"],["2002-05","Houston Comets, WNBA"]],
 path:[["2000-02","Baylor, graduate assistant"],["2002-05","Houston Comets, director of operations"],["Then","Travis, Brenham and Crowley high schools in Texas, head coach"],["Six years","Southeast Missouri State, assistant and recruiting coordinator"],["June 2021","Texas State, assistant and recruiting coordinator"],["Since 2021","LSU, operations and recruiting"]],
 bg:["Coached Teaira McCowan at Brenham High. McCowan was the No. 3 pick in the 2019 WNBA Draft.","Her recruiting helped Southeast Missouri State reach its first NCAA Tournament in 13 years."],
 lsu:["Her scouting work behind the scenes was part of the 2023 title run.","Oversees the team's student managers."],url:"https://lsusports.net/sports/wbball/roster/coach/chante-powers/"},
{id:"braud",grp:"support",em:"📅",name:"Renee' Braud",role:"Administrative Coordinator",line:"25th season with the program. Keeps the office running.",
 facts:[["Season with the team","25th"],["Before that","Two seasons with LSU football"],["Boosters","Fast Break Club liaison"],["Alumni","Runs Alumni Weekend"]],
 big:[["25","Seasons with LSU women's basketball"],["5","Final Fours before the 2023 title"]],
 path:[["Two seasons","LSU football"],["Since 2002","LSU women's basketball"]],
 bg:["Handles Mulkey's calendar, the budget, summer camps, recruiting visits and the postseason banquet."],
 lsu:["Was here for all five Final Fours from 2004 to 2008, and for the first title in 2023."],url:"https://lsusports.net/sports/wbball/roster/season/2026-27/staff/renee-braud"},
{id:"lene",grp:"support",em:"💪",name:"Thomas Lené",role:"Assistant Strength & Conditioning Coach",line:"Won titles with Mulkey at Baylor and LSU.",
 facts:[["Hometown","Waco, Texas"],["Alma mater","Baylor (2016)"],["Joined LSU","May 2022"],["LSU season","5th"]],
 big:[["2019","National title with Baylor"],["2023","National title with LSU"]],
 path:[["Four seasons","Baylor, assistant strength coach, then interim director of athletic performance"],["Two seasons","Drake, associate strength coach"],["One season","VCU women, director of sports performance"],["May 2022","LSU, strength and conditioning"]],
 bg:["Has a bachelor's in exercise physiology and a master's in sport pedagogy, both from Baylor."],
 lsu:["LSU won its first national title in his first season."],url:"https://lsusports.net/staff/thomas-lene"},
{id:"barbee",grp:"support",em:"🩺",name:"Amanda Barbee",role:"Associate Athletic Trainer",line:"LSU graduate. Back in Baton Rouge since 2019.",
 facts:[["Hometown","New Orleans, La."],["Alma mater","LSU (2010)"],["Master's","Houston (2011)"],["Returned","June 2019"]],
 big:[["7","Years at Houston"],["2007","National title season with LSU football, as a student"]],
 path:[["To 2010","LSU, student in athletic training"],["Seven years","Houston, assistant director of sports medicine"],["June 2019","LSU, women's basketball trainer"]],
 bg:["Worked with Houston's women's basketball team the whole time she was there, and with women's golf for the last three years."],
 lsu:["Was here before Mulkey arrived."],url:"https://lsusports.net/staff/amanda-barbee/"},
{id:"koch",grp:"support",em:"📣",name:"Kirby Koch",role:"Assistant Communications Director",line:"Went from volunteer intern to leading the team's communications.",
 facts:[["Hometown","Sugar Land, Texas"],["Alma mater","LSU (2023)"],["Master's","LSU (2025)"],["Season with the team","2nd"]],
 path:[["January 2020","LSU Athletics, volunteer intern"],["June 2021","LSU swimming and diving, communications"],["Through 2025","LSU baseball, daily social media"],["August 2025","LSU women's basketball, assistant communications director"]],
 bg:["Also helped with game notes and press conferences for LSU football."],
 lsu:["Spent six years in the communications office as a student before he was hired full time."],url:"https://lsusports.net/staff/kirby-koch/"}
];
const TEAM={lsu:{pts:100.5,fg:53.6,tp:41.1,ft:73.0,reb:48.1,ast:20.9,stl:16.9,blk:5.9,tov:13.7},opp:{pts:46.8,fg:28.1,tp:23.9,ft:70.6,reb:28.7,ast:8.6,stl:6.7,blk:2.3,tov:26.1}};
/* ESPN season totals, a second source to check the box rows against: FG,FGA,3P,FT,FTA,ORB,TRB,AST,STL,BLK,TOV */
const TOTALS=[566,1056,106,270,370,245,722,313,253,88,205];
const KP=[["NET rank","No. 3",""],["Quad 1","3-0",""],["Quad 2","0-0",""],["Quad 3","2-0",""],["Quad 4","10-0",""],["Home / road / neutral","9-0 / 2-0 / 4-0",""]];
const TR=[["T-Rank","No. 3",""],["Adjusted offense","118.8","5"],["Adjusted defense","72.5","1"],["Effective FG%","58.6","3"],["Opponent eFG%","33.7","2"],["Turnover rate","17.3","11"],["Turnovers forced","32.9","4"],["Offensive rebound %","46.1","3"],["Opp. offensive rebound %","23.2","7"],["Free throw rate","35.0","51"],["2-point %","57.6","6"],["Opponent 2-point %","31.8","1"],["3-point %","41.1","2"],["Opponent 3-point %","23.9","8"],["Wins Above Bubble","+3.7","7"]];
/* No public model gives a percentage for the women's field, so the page shows a projected seed. */
const MAKE=[];
const SEED={h:"Projected seed",f:"No. 2",d:"Dec. 24",s:"ESPN's Charlie Creme has LSU fifth overall, the top No. 2 seed. Her Hoop Stats also had LSU as a No. 2 on Dec. 11."};
const ODDS=[{h:"Projected record",v:null,f:"29-2",s:"Torvik, Dec. 28 (29.1 wins on average, 14-2 in the SEC)."},{h:"Win the title",v:11.1,f:"+800",s:"DraftKings, on ESPN's futures page, Dec. 28. It was +1200 a week ago. About an 11.1% implied chance."}];
const PROJ=[["ESPN, Charlie Creme","No. 2 seed, 5th overall","Dec. 24"],["Her Hoop Stats","No. 2 seed","Dec. 11"],["Torvik","29-2, 14-2 SEC","Dec. 28"],["NCAA NET","No. 3 (Quad 1: 3-0)","Dec. 27"],["SEC media poll","3rd in the SEC","Preseason"]];
const TITLE=[["DraftKings","+800","Dec. 28"],["Sportsbook Review","+2000","Dec. 16"],["BetMGM","+1900","Dec. 2"]];
const SUPPORT=[];
const RAFTERS=[["33","Seimone Augustus","2002-06","Raised Jan. 24, 2010. National Player of the Year in 2005 and 2006. 2,702 points."],["34","Sylvia Fowles","2004-08","Raised Nov. 12, 2017. WNBA MVP that same year. LSU announced her statue in September 2026."]];
const RECRUITS=[["Caroline Bradley","C","6-6","Oak Grove, La.","ESPN ranks her the No. 3 player in the class of 2027 and the top post. She signed on Nov. 11 and stays home in Louisiana."]];
const TERMS=[["Lay","What teammates and Mulkey call MiLaysia Fulwiley."],["The Show","This season's name for LSU women's basketball. You will see it on the signs."],["Paint points","Points scored close to the basket. LSU scored 72 of them on opening night."],["Points off turnovers","What LSU does after a steal. It had 58 at Northwestern State."],["Net rating","Points scored minus points allowed per 100 possessions, adjusted for opponent."],["Effective FG%","Field goal percentage with threes counted as 1.5 makes."],["NET","The NCAA's official ranking, used by the selection committee to sort teams and quadrants."],["Quad 1 win","A win over a strong opponent, graded by location. The committee counts these."],["Hosting","The top 16 seeds play the first two rounds at home. A No. 2 seed would mean March in Baton Rouge."],["Double-double","Ten or more in two stats in one game, usually points and rebounds."],["Transfer portal","How college players change schools. Jada Williams, Reynolds and Larry came through it this year, and Fulwiley the year before."],["PMAC","The Pete Maravich Assembly Center, home of both LSU teams."]];
