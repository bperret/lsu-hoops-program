/* LSU Women's Hoops: everything that changes each week. Same shape as data.js (men). The page is index.html; fixed writing is in page-women.js.
   Monday: follow MONDAY.md. Records are derived from G; write {REC} (this season), {ALL} (Mulkey at LSU) or {CAREER} in text. */
const VERSION="5.0";
const UPDATED="Dec. 21, 2026";
const EDITION={label:"Week of Dec. 21",date:"2026-12-21",next:"2026-12-28",nextLabel:"Mon. Dec. 28",thru:"Dec. 20",statsThru:"Dec. 20",netThru:"Dec. 20",weekEnd:"2026-12-28T00:00:00-06:00"};
/* Coaches poll: Dec. 15. The next one comes out Dec. 22. */
const RANK={ap:"No. 6",coach:"No. 6",asof:"AP poll, Dec. 21; Coaches poll, Dec. 15"};
/* week, AP, Coaches (null = not found) */
const POLLS=[["Pre","9","8"],["Nov. 9","9",null],["Nov. 16","9","7"],["Nov. 23","9","7"],["Nov. 30","7","6"],["Dec. 7","7","6"],["Dec. 14","7","6"],["Dec. 21","6",null]];
const NEWS=[
["Dec. 21","LSU is up one spot to No. 6 in the AP poll with 652 points. South Carolina is No. 1, Texas No. 3 and Kentucky No. 5. LSU plays all three in February."],
["Dec. 21","LSU is No. 3 in the NET. It is 3-0 in Quad 1 games, all away from home: NC State, North Carolina and UConn."],
["Dec. 20","LSU 83, No. 11 UConn 73 in Nashville. The Tigers never trail. Mikaylah Williams plays all 40 minutes and scores 27. It is LSU's second win ever over UConn."],
["Dec. 15","LSU 79, Stonehill 30. ZaKiyah Johnson has 14 points and 11 rebounds."],
["Dec. 15","LSU stays No. 6 in the Coaches poll. Kentucky passes the Tigers for No. 5 after winning at Louisville."],
["Dec. 13","MiLaysia Fulwiley scores a career-high 36 on 13 of 17 shooting in a 94-49 win over Houston at the Toyota Center."]
];
/* Rumor Mill: same rules as the men's side. All six come from one thread, so check the date before reusing any. */
const TDU="https://www.tigerdroppings.com/lsu-womens-basketball/no-7-lsu-defeats-no-11-uconn-83-73-to-remain-undefeated/126180064/",TDS="TigerDroppings, UConn game thread, Dec. 20";
const RUMORS=[
{h:5,t:"Now do Dawn",c:"The loudest wish on the board: \"I wish she would actually win a game against Dawn at LSU.\"",src:TDS,u:TDU,r:"Fair. Mulkey has not beaten South Carolina as LSU's coach, and LSU has lost 19 straight in the series. The last win was Jan. 12, 2012. The next chance is Feb. 21 in Columbia."},
{h:5,t:"\"Thumping UConn always feels right\"",c:"The most upvoted reply of the night. Nobody argued.",src:TDS,u:TDU,r:"It does not happen often. This is LSU's second win over UConn. The first was in the 2007 Elite Eight."},
{h:4,t:"The schedule is too soft",c:"One poster wrote of \"much concern regarding the teams strength of schedule.\" Beating UConn calmed some of it.",src:TDS,u:TDU,r:"Both sides have a point. Nine of the 14 wins are Quad 4 games. LSU is also 3-0 in Quad 1, and the NET has it third."},
{h:4,t:"The real test is February",c:"A fan did the math: Vanderbilt is the only ranked SEC team in January. The other five come in February.",src:TDS,u:TDU,r:"True by today's poll: Ole Miss (21), at Kentucky (5), Texas (3), at South Carolina (1) and Oklahoma (22), all in 28 days."},
{h:3,t:"Kim and Geno are even",c:"A fan points out that Mulkey is now 5-5 against Geno Auriemma, and calls it impressive.",src:TDS,u:TDU,r:"The count is right. It covers her years at Baylor and LSU."},
{h:3,t:"Size is still the question",c:"On why South Carolina keeps winning: \"Dawn's teams have had a size advantage against LSU.\"",src:TDS,u:TDU,r:"LSU added height. Anna Minaeva is 6-5, and the Tigers average 49.1 rebounds a game. South Carolina will be the first real measure."}
];
/* Weekly scouting. Only sourced numbers. */
const SCOUT=[
{o:"Alcorn State",rec:"3-7",conf:"SWAC",coach:"Nate Kilbert",c1:"#46166B",c2:"#F2B632",
 team:[["Points per game","52.2"],["Rebounds per game","27.6"],["Turnovers per game","19.7"],["Torvik rank","No. 359"],["Torvik-based projection","LSU 103-44"],["LSU win chance","99%"]],
 lineupLabel:"Players to know",
 players:[
  {n:"24",name:"Jae'la Smith",pos:"G",cl:"Jr.",from:"5-9 · Vicksburg, Miss.",line:"10.8 pts",st:[["Rebounds","3.5"],["FG%","39.8"],["3P%","18.8"],["FT%","73.0"]],note:"The leading scorer. She does it inside the arc and at the line, not from three."},
  {n:"30",name:"Jada Morgan",pos:"G",cl:"Sr.",from:"5-8 · Macon",line:"9.2 pts",st:[["3P%","29.2"],["FT%","72.1"]],note:"The second scoring option."},
  {n:"2",name:"Dekyra Mitchell",pos:"G",cl:"Jr.",from:"5-6 · Durant, Miss.",line:"6.8 pts",st:[["Assists","1.8"],["Steals","1.8"]],note:"Active hands on defense."},
  {n:"23",name:"Lauren Nelson",pos:"F",cl:"Sr.",from:"6-0 · El Dorado, Ark.",line:"6.1 pts",st:[["Rebounds","4.1"]],note:"Leads the team on the boards among the regulars listed here."},
  {n:"14",name:"Arene Iyekekpolor",pos:"F",cl:"Sr.",from:"6-0 · Edmonton",line:"5.3 pts",st:[["Rebounds","3.4"]],note:"The other half of the front line."}
 ],
 bench:"No. 5 Jazlyn Johnson (G, 6-1): 42.1% from three. No. 1 Fatime Seck: 47.1% from three.",
 keys:["The last game before the SEC opener at Auburn on New Year's Eve.","Turnovers. Alcorn State gives the ball away 19.7 times a game. LSU forces 24.9.","A shared opponent: Ole Miss beat Alcorn State 80-38. LSU hosts Ole Miss on Feb. 1."],
 src:"ESPN stats, roster and schedule (10 games); Torvik ratings (Dec. 21)"}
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
{d:"Sun. Dec. 20",o:"vs No. 11 UConn",l:"N",tv:"ABC",n:"Bridgestone Arena, Nashville",big:1,s:[83,73],lsu:[30,66,4,14,19,26,17,44,8,12,3,15,17],opp:[25,62,4,22,19,20,11,35,9,12,0,16,25],top:["Mikaylah Williams: 27 points, 4 rebounds, 4 assists in all 40 minutes","MiLaysia Fulwiley: 24 points, 6 rebounds, 4 steals","Grace Knox: 11 points, 8 rebounds","ZaKiyah Johnson: 11 points, 8 rebounds"],rec:"LSU led 29-22 after a quarter and 47-39 at the half, and never trailed. UConn got within two in the fourth. LSU answered with a 12-4 run, then closed on a 7-1 run after UConn cut it to four with 1:11 left. Sarah Strong had 17 points and 9 rebounds and fouled out. Mulkey: \"The great ones do great things, and Mikaylah is one of the great ones.\""},
{d:"Sun. Dec. 27",t:"2026-12-27T14:00:00-06:00",o:"Alcorn State",l:"H",tv:"SECN+",wp:99,pj:[103,44]},
{d:"Thu. Dec. 31",t:"2026-12-31T18:00:00-06:00",o:"at Auburn",l:"A",tv:"SECN+",sec:1,n:"SEC opener",wp:95,pj:[81,61]},
{d:"Sun. Jan. 3",t:"2027-01-03T12:00:00-06:00",o:"Vanderbilt",l:"H",tv:"ABC",sec:1,big:1,wp:91,pj:[86,70]},
{d:"Thu. Jan. 7",t:"2027-01-07T20:00:00-06:00",o:"Texas A&M",l:"H",tv:"SEC Network",sec:1,wp:99,pj:[87,55]},
{d:"Sun. Jan. 10",t:"2027-01-10T13:00:00-06:00",o:"at Florida",l:"A",tv:"SEC Network",sec:1,wp:96,pj:[86,65]},
{d:"Thu. Jan. 14",t:"2027-01-14T19:00:00-06:00",o:"Mississippi State",l:"H",tv:"SECN+",sec:1,wp:98,pj:[93,70]},
{d:"Sun. Jan. 17",t:"2027-01-17T13:00:00-06:00",o:"at Arkansas",l:"A",tv:"SEC Network",sec:1,wp:99,pj:[103,72]},
{d:"Thu. Jan. 21",t:"2027-01-21T18:00:00-06:00",o:"at Alabama",l:"A",tv:"SECN+",sec:1,wp:95,pj:[90,70]},
{d:"Thu. Jan. 28",t:"2027-01-28T19:00:00-06:00",o:"Auburn",l:"H",tv:"SECN+",sec:1,wp:98,pj:[84,58]},
{d:"Mon. Feb. 1",t:"2027-02-01T19:00:00-06:00",o:"Ole Miss",l:"H",tv:"ESPN2",sec:1,wp:97,pj:[85,63]},
{d:"Thu. Feb. 4",t:"2027-02-04T19:00:00-06:00",o:"at Kentucky",l:"A",tv:"ESPN2",sec:1,big:1,wp:63,pj:[74,70]},
{d:"Sun. Feb. 7",t:"2027-02-07T13:00:00-06:00",o:"at Missouri",l:"A",tv:"SEC Network",sec:1,wp:99,pj:[96,69]},
{d:"Thu. Feb. 11",t:"2027-02-11T18:00:00-06:00",o:"Texas",l:"H",tv:"ESPN",sec:1,big:1,wp:67,pj:[79,74]},
{d:"Sun. Feb. 14",t:"2027-02-14T14:00:00-06:00",o:"Georgia",l:"H",tv:"SECN+",sec:1,wp:98,pj:[82,57]},
{d:"Sun. Feb. 21",t:"2027-02-21T14:00:00-06:00",o:"at South Carolina",l:"A",tv:"ABC",sec:1,big:1,wp:32,pj:[77,83]},
{d:"Thu. Feb. 25",t:"2027-02-25T17:00:00-06:00",o:"at Tennessee",l:"A",tv:"ESPN",sec:1,big:1,wp:86,pj:[96,83]},
{d:"Sun. Feb. 28",t:"2027-02-28T13:00:00-06:00",o:"Oklahoma",l:"H",tv:"ESPN2",sec:1,n:"Regular-season finale",big:1,wp:94,pj:[93,75]},
{d:"Mar. 3-7",t:"",o:"SEC Tournament",l:"N",tv:"",n:"Bon Secours Wellness Arena, Greenville, S.C.",big:1}
];
/* This week's writing. */
const COPY={
cover:{title:"UConn never led",deck:"{REC} and No. 6 in the country. LSU beat No. 11 UConn 83-73 on Sunday in Nashville behind 27 points from Mikaylah Williams. Alcorn State visits this Sunday, and SEC play starts on New Year's Eve.",
 cards:[
 {e:"🏀",t:"Who to watch",p:"Mikaylah Williams. She played all 40 minutes against UConn. She leads the team with 21.2 points a game and makes 48% of her threes.",href:"#roster",link:"Full roster"},
 {e:"📈",t:"How good are we?",p:"Third in the NET and third in Torvik's ratings, with the No. 1 defense in the country. LSU wins by 51 points on average.",href:"#stats",link:"The numbers"},
 {e:"👑",t:"Meet the coach",p:"Six national titles, one shortstop's glove and a closet full of sequins. Pick a jacket and Kim Mulkey's story opens.",href:"#court",link:"Her Court"}]},
story:`<h3 style="margin-top:20px">Second win ever over UConn</h3>
<p>LSU led 29-22 after one quarter and 47-39 at the half. UConn got within 60-58 with 7:27 left. LSU scored 12 of the next 16 points. With 1:11 to go it was a four-point game again, and LSU closed 7-1.</p>
<p>Williams had 27 and never sat down. Fulwiley had 24 points, 6 rebounds and 4 steals. Sarah Strong, UConn's star, had 17 points and 9 rebounds before she fouled out. "We had a lot of poise," Williams said.</p>
<div class="callout"><b>The last time</b>LSU's only other win over UConn came in the 2007 Elite Eight. The acting head coach that night was Bob Starkey. He is Mulkey's associate head coach now.</div>
<h3>From sixth woman to top billing</h3>
<p>She was SEC Sixth Woman of the Year in 2025 at South Carolina and again in 2026 at LSU. This year she plays starter's minutes. She is averaging 18.1 points, 3.9 steals and 2.1 blocks. Against Houston she scored 36, a career high.</p>
<h3>The soft part is over</h3>
<p>Nine of the 14 wins grade as Quad 4 games, the easiest kind. LSU won its seven opening home games by an average of 69 points. The harder ones went well too: NC State by 22, North Carolina by 18 on the road, UConn by 10.</p>
<h3>Circle February</h3>
<p>By today's poll, five of LSU's six ranked SEC games come in February: Ole Miss, at Kentucky, Texas, at South Carolina and Oklahoma. South Carolina is the one game left where our numbers make LSU the underdog, at 32%. LSU has lost 19 straight to the Gamecocks.</p>
<h3>Sharing the ball</h3>
<p>Seven Tigers average more than 7 points. Mulkey's line after the UConn win: "We will share the wealth."</p>`,
timeline:[
["March 27","A Sweet 16 loss to Duke ends a 29-6 season. Fulwiley scores 28. LSU had led the nation at 95 points a game."],
["April 2026","The staff changes. Fitzroy Anthony comes from Miami on April 6, and Murriel Page follows on April 25."],
["April 2026","The portal opens. Laila Reynolds (Florida) signs April 11 and Chloe Larry (Tennessee Tech) on April 28. Jada Williams arrives from Iowa State and Noa Morro from pro ball in Spain."],
["June 2026","Williams and Fulwiley play for the USA women's 3x3 team."],
["Aug. 14","Anna Minaeva, a 6-5 center from Russia, joins. LSU now has five returners and six newcomers."],
["Nov. 2","The opener: LSU 129, Southeastern Louisiana 35."],
["Nov. 28","NC State falls 82-60 in Fort Myers. LSU is 9-0."],
["Dec. 2","The first ranked win: 84-66 at No. 24 North Carolina."],
["Dec. 13","Fulwiley scores 36 at the Toyota Center."],
["Dec. 20","LSU beats No. 11 UConn 83-73 in Nashville."]],
rumorLede:"What TigerDroppings was saying after the UConn win. <b>None of this is verified.</b> Ranked by heat, with a reality check under each. Chatter, not news.",
statsLede:"LSU scores 98.8 points a game and allows 47.5. Torvik ranks the defense first in the country and the offense fourth."
};
const INSIGHTS=[
["Nobody can score on them","Opponents make 31.4% of their two-point shots, the lowest rate in the country. They turn it over on 31.5% of possessions. LSU averages 16 steals and 5.9 blocks."],
["Few threes, but good ones","LSU ranks 351st in how often it shoots threes and 2nd in how well it shoots them, at 41.2%. Five regulars are at 41% or better: Jada Williams, Knox, Lampley, Mikaylah Williams and Johnson."],
["The one soft spot","Free throws. LSU makes 73.3%, 101st in the country. Against UConn it went 19 of 26. That matters more in a close SEC game than in a 60-point win."]];
const ADVNOTE="NET and quadrant records are the NCAA's own, through Dec. 20. Torvik's numbers are from Dec. 21. Opponents rebound 23.5% of their misses, so LSU grabs about 76%.";

/* Players: per-game stats from ESPN through Dec. 20 (g,min,pts,reb,ast,stl,blk,tov,fg,3p,ft) */
const P=[
{n:"12",name:"Mikaylah Williams",pos:"G",ht:"6-0",cl:"Senior",from:"Bossier City, La.",prev:"",role:"Star",rot:1,st:[14,31.1,21.2,5.1,4.8,2.8,.4,2.0,.575,.485,.811],
bg:["Won the Morgan Wooten National Player of the Year award and a state title at Parkway High in 2023.","SEC Freshman of the Year in 2024. First Team All-SEC in 2025 and 2026.","Three-time MVP of the FIBA 3x3 Under-18 World Cup, 2021 to 2023.","Has more than 1,500 points at LSU."],
hl:["Leads the team in scoring at 21.2 a game.","Vs No. 11 UConn: 27 points in all 40 minutes.","At No. 24 North Carolina: 30 points and 10 rebounds.","Vs NC State: 27 points on 11 of 14 shooting, 5 steals.","Vs Belmont: 20 points, 10 assists."],watch:"Her pull-up. She is making 57.5% of her shots and 48.5% of her threes."},
{n:"23",name:"MiLaysia Fulwiley",pos:"G",ht:"5-9",cl:"Senior",from:"Columbia, S.C.",prev:"South Carolina",role:"Showstopper",rot:1,st:[12,26.3,18.1,4.0,3.4,3.9,2.1,1.7,.533,.386,.868],
bg:["Goes by Lay. Played two seasons at South Carolina and won the 2024 national title there.","SEC Sixth Woman of the Year in 2025 with the Gamecocks and in 2026 with LSU.","Led LSU with 511 points last season. Her 99 steals were the third most in an LSU season.","Once scored 47 points with 12 threes in a high school game."],
hl:["Vs Houston: career-high 36 points on 13 of 17 shooting, 7 steals, 3 blocks.","Vs No. 11 UConn: 24 points, 6 rebounds, 4 steals.","Vs NC State: 15 points, 8 rebounds, 5 steals and 5 blocks.","Leads the team in steals (3.9) and blocks (2.1). She is 5-9."],watch:"Her hands on defense. Mulkey says she harasses the ball as well as any player she has coached."},
{n:"11",name:"ZaKiyah Johnson",pos:"G",ht:"6-0",cl:"Sophomore",from:"Shelbyville, Ky.",prev:"",role:"Slasher",rot:1,st:[14,23.6,14.8,6.9,1.1,1.4,.1,1.5,.587,.412,.762],
bg:["SEC All-Freshman Team in 2026 and a McDonald's All-American.","The only player in Sacred Heart Academy history with 2,000 points, 1,000 rebounds and 500 assists."],
hl:["Opening night: 33 points on 14 of 19 shooting and 13 rebounds.","Vs Troy: 25 points, 11 rebounds.","At Northwestern State: 20 points on 9 of 9 shooting.","Vs No. 11 UConn: 11 points, 8 rebounds."],watch:"Efficiency. She makes 58.7% of her shots and 41.2% of her threes."},
{n:"2",name:"Grace Knox",pos:"F",ht:"6-3",cl:"Sophomore",from:"Las Vegas",prev:"",role:"Glass cleaner",rot:1,st:[14,24.4,11.9,7.8,1.1,1.4,.9,1.2,.563,.500,.718],
bg:["Won a high school national title at Etiwanda in California.","A McDonald's All-American. Part of LSU's No. 1 signing class in 2025.","Averaged about 9 points as a freshman."],
hl:["Leads the team in rebounds at 7.8 a game.","Vs Houston: 12 points, 13 rebounds.","Vs Villanova: 15 points, 12 rebounds.","Double-doubles against FDU, NC State and Stonehill too."],watch:"Second chances. LSU likes to play four guards, so the glass falls to her."},
{n:"8",name:"Jada Williams",pos:"G",ht:"5-6",cl:"Senior",from:"Kansas City, Mo.",prev:"Arizona, Iowa State",role:"Quarterback",rot:1,st:[14,30.6,7.8,4.0,5.8,2.1,.1,2.1,.469,.512,.706],
bg:["Averaged 15.3 points and 7.7 assists at Iowa State last season, third in the nation in assists.","First Team All-Big 12. Career highs of 44 points and 14 assists.","A 2023 McDonald's All-American who started her career at Arizona."],
hl:["Leads the team in assists at 5.8 a game.","Vs McNeese: 9 points, 12 rebounds, 6 assists.","Vs Troy: 17 points, 5 steals.","Eight assists each against Southeastern, North Carolina and Northwestern State."],watch:"How little she shoots now. She went from scorer to passer. Mulkey calls her \"your quarterback out there.\""},
{n:"5",name:"Anna Minaeva",pos:"F",ht:"6-5",cl:"Freshman",from:"Russia",prev:"MBA Moscow",role:"Rim protector",rot:1,st:[14,14.9,8.9,5.4,.5,.6,1.6,1.6,.605,.000,.556],
bg:["The tallest Tiger. Averaged 11.2 points and 9.6 rebounds for MBA Moscow.","Joined the team on Aug. 14, the last piece of the roster."],
hl:["Debut: 14 points, 10 rebounds.","Vs Texas Southern: 21 points.","At Northwestern State: 17 points.","Vs FDU: 15 points on 7 of 8 shooting."],watch:"Her free throws. She is at 56%, and SEC teams will foul her."},
{n:"00",name:"Laila Reynolds",pos:"G",ht:"6-0",cl:"Senior",from:"Prince George's County, Md.",prev:"Florida",role:"Stopper",rot:1,st:[14,21.1,5.9,3.7,1.8,2.4,.5,1.6,.465,.000,.567],
bg:["Started 97 of 98 games in three seasons at Florida.","Averaged 12.1 points last season. SEC All-Freshman Team in 2024.","Played in the 2023 McDonald's All-American Game."],
hl:["Averages 2.4 steals in 21 minutes.","Vs Villanova: 10 points, 7 rebounds, 6 steals.","Vs Troy and FDU: 11 points each."],watch:"Her defense off the bench. She has not made a three this season."},
{n:"1",name:"Lola Lampley",pos:"G",ht:"6-2",cl:"Freshman",from:"Indianapolis",prev:"",role:"Bench spark",rot:1,st:[13,14.2,7.2,3.3,.5,1.2,.1,1.2,.433,.500,.767],
bg:["A five-star, top-30 recruit from Lawrence Central High.","Ranked the No. 1 player in Indiana in her class."],
hl:["Vs Troy: 15 points, 8 rebounds.","Opening night: 14 points.","Vs Belmont: 13 points."],watch:"A 6-2 guard who shoots 50% from three. The sample is small so far."},
{n:"3",name:"Noa Morro",pos:"F",ht:"6-3",cl:"Senior",from:"Spain",prev:"KutxaBank Araski (Spain)",role:"Stretch forward",rot:0,st:[12,12.8,4.7,3.8,.6,.3,.5,.8,.375,.194,.824],
bg:["Played pro ball for KutxaBank Araski and averaged 8.0 points and 7.4 rebounds.","Came up through Valencia Basket."],
hl:["Vs McNeese: 12 points."],watch:"The three. She made 36.5% in Spain. She is at 19% here."},
{n:"21",name:"Chloe Larry",pos:"G",ht:"5-6",cl:"Junior",from:"Bossier City, La.",prev:"Tennessee Tech",role:"Backup point",rot:0,st:[7,8.0,2.1,2.0,2.7,.7,0,1.0,.462,.000,.750],
bg:["Averaged 13.6 points last season and made the All-OVC Second Team.","Played at Parkway High with Mikaylah Williams. They won a state title together in 2023.","Her nickname is the Silent Assassin."],
hl:["Vs Texas Southern: 8 assists."],watch:"Her shot. She made 35% of her threes in two years at Tennessee Tech and has not hit one here yet."},
{n:"15",name:"Meghan Yarnevich",pos:"F",ht:"6-0",cl:"Sophomore",from:"Maryland (Bullis School)",prev:"",role:"Depth",rot:0,st:[10,5.4,1.4,1.1,.1,.2,0,.6,.500,null,.600],
bg:["A four-star, top-100 recruit who first signed with Georgia.","Part of LSU's No. 1 signing class in 2025."],
hl:["Has played in 10 of 14 games."],watch:""}
];
const STAFF=[
{id:"mulkey",grp:"coach",em:"👑",name:"Kim Mulkey",role:"Head Coach",ini:"👑",line:"Sixth season at LSU. Champion as a player, an assistant and a head coach.",legend:1},
{id:"starkey",grp:"coach",em:"📋",name:"Bob Starkey",role:"Associate Head Coach",ini:"BS",line:"On the bench for all six of LSU's Final Fours.",
 facts:[["Hometown","Charleston, W.Va."],["LSU women's seasons","18th"],["Returned","April 2022"],["Also coached","LSU men, 1990-96"]],
 big:[["6","Final Fours with the LSU women"],["2023","National title"],["4-1","Record as acting head coach"],["30+","Years in the SEC"]],
 rec:[["LSU (acting)","2007","4-1","Took over before the NCAA Tournament and reached the Final Four. Beat No. 1 seed UConn in the Elite Eight."]],
 path:[["1984-87","West Virginia State, men's assistant"],["1988-89","Marshall, assistant"],["1990-96","LSU men, assistant under Dale Brown"],["1998-2011","LSU women, assistant, acting head coach, then associate head coach"],["2011-12","UCF, assistant"],["2012-21","Texas A&M, assistant"],["2021-22","Auburn, associate head coach"],["April 2022","LSU, associate head coach"]],
 bg:["Worked for three Hall of Fame coaches in the women's game: Sue Gunter, Van Chancellor and Gary Blair.","His Texas A&M teams won the 2013 SEC Tournament and the 2021 SEC regular-season title.","Known for his defensive work and scouting reports. In the 2023 title run, he coached the post players."],
 lsu:["Has coached both LSU teams.","He and Mulkey's group won the program's first title in his first season back."],
 dyk:"Until Sunday, LSU had one win over UConn: the 2007 Elite Eight. Starkey was the acting head coach that night too.",url:"https://lsusports.net/sports/wbball/roster/coach/bob-starkey/"},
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
 lsu:["Came to Baton Rouge with Mulkey in 2021.","Helped land ESPN's top-rated signing class."],url:"https://lsusports.net/sports/wbball/roster/coach/kaylin-rice/"}
];
const TEAM={lsu:{pts:98.8,fg:53.3,tp:41.2,ft:73.3,reb:49.1,ast:20.4,stl:16.0,blk:5.9,tov:14.1},opp:{pts:47.5,fg:27.9,tp:24.1,ft:69.5,reb:29.2,ast:8.8,stl:6.9,blk:2.4,tov:24.9}};
/* ESPN season totals, a second source to check the box rows against: FG,FGA,3P,FT,FTA,ORB,TRB,AST,STL,BLK,TOV */
const TOTALS=[523,981,96,241,329,228,687,286,224,83,198];
const KP=[["NET rank","No. 3",""],["Quad 1","3-0",""],["Quad 2","0-0",""],["Quad 3","2-0",""],["Quad 4","9-0",""],["Home / road / neutral","8-0 / 2-0 / 4-0",""]];
const TR=[["T-Rank","No. 3",""],["Adjusted offense","118.7","4"],["Adjusted defense","72.3","1"],["Effective FG%","58.2","3"],["Opponent eFG%","33.7","2"],["Turnover rate","17.9","19"],["Turnovers forced","31.5","11"],["Offensive rebound %","46.0","3"],["Opp. offensive rebound %","23.5","11"],["Free throw rate","33.5","69"],["2-point %","57.1","11"],["Opponent 2-point %","31.4","1"],["3-point %","41.2","2"],["Opponent 3-point %","24.1","10"],["Wins Above Bubble","+3.7","7"]];
/* No public model gives a percentage for the women's field, so the page shows a projected seed. */
const MAKE=[];
const SEED={h:"Projected seed",f:"No. 2",d:"Dec. 11",s:"Her Hoop Stats bracket, Dec. 11, before the UConn win. Philadelphia 2 region."};
const ODDS=[{h:"Projected record",v:null,f:"29-2",s:"Torvik, Dec. 21 (29.1 wins on average, 14-2 in the SEC)."},{h:"Win the title",v:7.7,f:"+1200",s:"DraftKings, on ESPN's futures page, seen Dec. 21. About a 7.7% implied chance."}];
const PROJ=[["Her Hoop Stats","No. 2 seed","Dec. 11"],["Torvik","29-2, 14-2 SEC","Dec. 21"],["NCAA NET","No. 3 (Quad 1: 3-0)","Dec. 20"],["SEC media poll","3rd in the SEC","Preseason"]];
const TITLE=[["DraftKings","+1200","Dec. 21"],["Sportsbook Review","+2000","Dec. 16"],["BetMGM","+1900","Dec. 2"]];
const SUPPORT=[["Joe Schwartz","Assistant Coach & Assistant Director of Operations"],["Jennifer Roberts","Director of Player Personnel & Influence"],["Emily Ward","Director of Operations"],["Chante' Powers","Assistant Director of Operations & Recruiting"],["Renee' Braud","Administrative Coordinator"],["Thomas Lené","Assistant Strength & Conditioning Coach"],["Amanda Barbee","Associate Athletic Trainer"],["Kirby Koch","Assistant Communications Director"]];
const RAFTERS=[["33","Seimone Augustus","2002-06","Raised Jan. 24, 2010. National Player of the Year in 2005 and 2006. 2,702 points."],["34","Sylvia Fowles","2004-08","Raised Nov. 12, 2017. WNBA MVP that same year. LSU announced her statue in September 2026."]];
const RECRUITS=[["Caroline Bradley","C","6-6","Oak Grove, La.","ESPN ranks her the No. 3 player in the class of 2027 and the top post. She signed on Nov. 11 and stays home in Louisiana."]];
const TERMS=[["Lay","What teammates and Mulkey call MiLaysia Fulwiley."],["The Show","This season's name for LSU women's basketball. You will see it on the signs."],["Paint points","Points scored close to the basket. LSU scored 72 of them on opening night."],["Points off turnovers","What LSU does after a steal. It had 58 at Northwestern State."],["Net rating","Points scored minus points allowed per 100 possessions, adjusted for opponent."],["Effective FG%","Field goal percentage with threes counted as 1.5 makes."],["NET","The NCAA's official ranking, used by the selection committee to sort teams and quadrants."],["Quad 1 win","A win over a strong opponent, graded by location. The committee counts these."],["Hosting","The top 16 seeds play the first two rounds at home. A No. 2 seed would mean March in Baton Rouge."],["Double-double","Ten or more in two stats in one game, usually points and rebounds."],["Transfer portal","How college players change schools. Jada Williams, Reynolds and Larry came through it this year, and Fulwiley the year before."],["PMAC","The Pete Maravich Assembly Center, home of both LSU teams."]];
