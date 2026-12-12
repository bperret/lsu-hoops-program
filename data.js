/* LSU Hoops Gameday Program: everything that changes lives in this file. The page (index.html) never needs editing for a new edition.
   Monday: follow MONDAY.md. Records are derived from G; write {REC} where a record must appear in text. */
const VERSION="4.0";
const UPDATED="Dec. 7, 2026";
/* Weekly cadence: one edition every Monday after the AP poll. */
const EDITION={label:"Week of Dec. 7",date:"2026-12-07",next:"2026-12-14",nextLabel:"Mon. Dec. 14",thru:"Dec. 5",weekEnd:"2026-12-21T00:00:00-06:00"};
const RANK={ap:"No. 14",coach:"No. 16",asof:"AP poll, Dec. 7"};
const POLLS=[["Pre","NR","NR"],["Nov. 9","NR","NR"],["Nov. 16","25","25"],["Nov. 23","20","23"],["Nov. 30","17","18"],["Dec. 7","14","16"]];
const NEWS=[["Dec. 7", "LSU climbs three spots to No. 14 in the AP poll and two to No. 16 in the Coaches poll. Houston stays No. 1 with 57 of 60 first-place votes."], ["Dec. 7", "Next up: No. 1 Houston, Sunday at 2:30 p.m. at Toyota Center on ESPN. Houston plays Alabama at Madison Square Garden on Tuesday first."], ["Dec. 6", "High Point, LSU's Dec. 18 visitor, routs Division III William Peace 127-61 to go 11-0. It is the longest active winning streak in Division I."], ["Dec. 5", "The AP confirms Wade's suspension: Dec. 22 vs Louisiana, Jan. 2 vs South Carolina and Jan. 5 at Alabama. He coaches Houston, High Point and Washington State."], ["Dec. 5", "LSU beats Hofstra 86-63 to go 10-0. Six Tigers in double figures; Saliou Niang scores a season-high 18 and Brice Dessert has 13 rebounds."], ["Dec. 5", "Wade confirms a three-game suspension from the LSU-SEC settlement: Louisiana, South Carolina and Alabama. He will coach against No. 1 Houston. Reports differ on the ULM game: the AP says LSU will vacate the win, which does not count as a loss; CBS reported a forfeit, which would."]];
/* Rumor Mill: real fan-board and social chatter, labeled unverified. Heat 1-5. Never crimes, sexual, drugs, health or family claims about real people; never invent. */
const RUMORS=[
{h:5,t:"LSU caved",c:"The loudest reaction to the settlement: LSU's leadership folded when it should have fought. One poster called it a \"very poor decision by the LSU leadership to cower.\" Others pinned it on President Rousse and the Board of Supervisors.",src:"TigerDroppings, settlement report thread, Dec. 3",u:"https://www.tigerdroppings.com/lsu-basketball/report-will-wade-expected-to-be-suspended-as-part-of-lsu-sec-agreement/125986389/",r:"The terms are confidential. What is public: LSU stays in the SEC, Wade sits three games, and the ULM forfeit is pending."},
{h:5,t:"The payout cut is the real penalty",c:"Posters fixed on CBS's line that LSU's SEC payouts will be \"substantially less\" and compared it with the $250,000 Ole Miss paid for storming the field.",src:"TigerDroppings, CBS details thread, Dec. 4",u:"https://www.tigerdroppings.com/lsu-basketball/cbs-sports-reporter-shares-new-details-on-will-wades-suspension-lsu-sec-agreement/125996170/",r:"CBS's Matt Norlander reported a financial hit that is not legally a \"fine.\" No figure has been made public."},
{h:4,t:"\"Bama forfeited zero\"",c:"Fans pointed at Alabama, which they say kept every win last season with a disputed player on the floor, and asked why LSU is different.",src:"TigerDroppings, settlement report thread, Dec. 3",u:"https://www.tigerdroppings.com/lsu-basketball/report-will-wade-expected-to-be-suspended-as-part-of-lsu-sec-agreement/125986389/",r:"The SEC has not explained publicly why LSU's case drew penalties. The confidentiality agreement means it may never."},
{h:4,t:"Who leaked it?",c:"Some posters do not trust the reports at all. One wrote that \"Ross is just blowing smoke\"; others asked why anonymous sources would leak confidential terms.",src:"TigerDroppings, settlement threads, Dec. 3-4",u:"https://www.tigerdroppings.com/lsu-basketball/cbs-sports-reporter-shares-new-details-on-will-wades-suspension-lsu-sec-agreement/125996170/",r:"The suspension part is confirmed. Wade spoke about it on Dec. 5, and the AP reported the dates."},
{h:3,t:"It's a vacated win, not a loss",c:"On the poll thread, posters argued over what a ULM forfeit would mean. One called it a vacated win; another said the real damage shows up in the NET, not the AP poll.",src:"TigerDroppings, AP poll thread, Dec. 7",u:"https://www.tigerdroppings.com/lsu-basketball/lsu-moves-up-in-latest-ap-mens-basketball-top-25-poll/126038293/",r:"Norlander reported a forfeit would turn the win into a loss and could cost LSU a seed line. Nothing has been applied yet."},
{h:2,t:"\"It's over. Let it be.\"",c:"A smaller camp wants to move on and talk basketball. Another poster's sarcastic reply: \"And suspend our coach.\"",src:"TigerDroppings, settlement report thread, Dec. 3",u:"https://www.tigerdroppings.com/lsu-basketball/report-will-wade-expected-to-be-suspended-as-part-of-lsu-sec-agreement/125986389/",r:"The basketball part is easy to like: 10-0, No. 14, and No. 1 Houston on Sunday with tPear on the bench."}
];
const RAFTERS=[["50","Bob Pettit","1951-54","Retired 1954. 27.4 points and 14.8 rebounds a game. Hall of Famer."],["23","Pete Maravich","1967-70","Retired 1970. NCAA record 3,667 points, 44.2 a game."],["33","Shaquille O'Neal","1989-92","Retired 2000. Two-time SEC Player of the Year."],["40","Rudy Macklin","1981 Final Four","Retired 2010. 2,080 points and a school-record 1,276 rebounds."],["35","Mahmoud Abdul-Rauf","1988-90","Retired 2020. Played as Chris Jackson. All-American."]];
const SAGA=[
{era:"2013 to 2017",ic:"🏀",away:1,sh:"Pre-LSU",t:"Before LSU",w:"Chattanooga and VCU",p:["Nashville native, Clemson Class of 2005, former Clemson student manager. Assistant at Harvard and VCU under Shaka Smart.","Two years as head coach at Chattanooga, then two at his old VCU job. LSU hired him in March 2017. He was 34."],r:[["2013-14","Chattanooga","18-15","CIT first round"],["2014-15","Chattanooga","22-10",""],["2015-16","VCU","25-11","NCAA Tournament"],["2016-17","VCU","26-9","NCAA Round of 64"]]},
{era:"Act I",ic:"📈",sh:"Build",t:"The Build",w:"2017 to 2019",p:["Year one was a .500 team and an NIT trip. Year two was LSU's first outright SEC regular-season title in a decade.","TigerDroppings started the #EXTENDtPear campaign and never stopped."],r:[["2017-18","LSU","18-15","NIT"]],q:["Comfort is the enemy of progress.","Will Wade, December 2021"]},
{era:"Act II",ic:"📞",sh:"Wiretap",t:"The Wiretap",w:"March 2019",cls:"dark",p:["Yahoo Sports reported a 2017 FBI wiretap. On it, tPear told middleman Christian Dawkins he had made a recruit a \"strong-ass offer.\" LSU suspended him on March 8 when he declined to meet with school officials.","The next night the PMAC chanted \"Free Will Wade\" and booed AD Joe Alleva. LSU clinched the SEC title anyway and reached the Sweet 16 under interim coach Tony Benford. LSU reinstated tPear on April 14 after he met with LSU and the NCAA and denied wrongdoing."],r:[["2018-19","LSU","25-5*","SEC champions. *Team went 28-7; Benford coached the last 5 games"]],q:["I went to him with a strong-ass offer.","Will Wade, 2017 wiretap (expletives removed)"],x:"He was reinstated the same Sunday Tiger Woods won the Masters and Game of Thrones started its final season. Fans called it the best news dump ever."},
{era:"Act III",ic:"🚪",sh:"Firing",t:"The Firing",w:"2019 to 2022",cls:"dark",p:["He kept winning while the NCAA case built. LSU fired him on March 12, 2022, after the NCAA served its notice of allegations, days before the NCAA Tournament.","In 2023 an independent NCAA panel found Level I violations and gave him a two-year show-cause order and a 10-game suspension. Final LSU record: 105‑51."],r:[["2019-20","LSU","21-10","Tournament canceled (COVID)"],["2020-21","LSU","19-10","NCAA second round"],["2021-22","LSU","22-11","Fired before the NCAA Tournament"]]},
{era:"Act IV",ic:"🤠",away:1,sh:"McNeese",t:"Lake Charles",w:"2023 to 2025",p:["McNeese hired him one year to the day after LSU fired him. Its welcome video cast him as an outlaw and ended: \"Willy the Kid is free.\"","He served the 10-game suspension, then won back-to-back Southland titles. In March 2025, No. 12 McNeese beat No. 5 Clemson, his alma mater, for the school's first NCAA Tournament win. He had already confirmed he was talking to NC State."],r:[["2023-24","McNeese","22-2*","NCAA Round of 64. *Team went 30-4; suspended first 10 games"],["2024-25","McNeese","28-7","NCAA Round of 32"]],x:"Student manager Amir \"Aura\" Khan led the team out with a boom box and became the first student manager with NIL deals, including Buffalo Wild Wings and Insomnia Cookies."},
{era:"June 6, 2025",ic:"💰",sh:"Pay Legal",t:"Paying Players Becomes Legal",w:"House v. NCAA",cls:"gold",p:["A federal judge approved the House settlement. Schools can now pay athletes directly, up to $20.5 million per school in year one.","What got tPear fired was now an approved budget item."]},
{era:"Act V",ic:"🐺",away:1,sh:"NC State",t:"One Year in Raleigh",w:"2025 to 2026",p:["Six-year deal at NC State. He kept one scholarship player from a 12-19 team, rebuilt the roster, and made the NCAA Tournament. In December he told reporters, \"We're not running a daycare.\""],r:[["2025-26","NC State","20-14","NCAA First Four"]],x:"When he left, NC State's AD said he could \"commiserate with [fans] in terms of feeling lied to.\" The resignation came by email from his agent."},
{era:"October 2025",ic:"🏛️",sh:"Woodward",t:"Woodward Out",w:"LSU's front office changes",cls:"dark",p:["Four days after LSU fired football coach Brian Kelly, AD Scott Woodward, the man who fired tPear, was out after public criticism from the governor. Verge Ausberry became interim AD.","Matt McMahon's teams went 60-70 in four seasons."],x:"TigerDroppings has long claimed tPear got Alleva fired. Now the AD who fired tPear is gone too."},
{era:"Act VI",ic:"🐯",sh:"Return",t:"The Return",w:"March 26, 2026",cls:"gold",p:["LSU fired McMahon and rehired tPear on a reported seven-year deal. \"This is our chance to come home,\" he said.","No NCAA penalties left, and as CBS Sports put it, NIL money to make strong-ass offers legally."],r:[["2026-27","LSU","{REC}","In progress"]],q:["Just accept tPear is back and enjoy the ride.","TigerDroppings poster, March 2026"]},
{era:"Now",ic:"🔥",sh:"Now",t:"Year One, Again",w:"Updated each Monday",cls:"gold",p:["Picked 14th in the SEC. Record: {REC}. Beat Gonzaga on a step-back three with 1.5 seconds left. Settled with the SEC to stay in the league, at the cost of a three-game suspension for tPear that starts Dec. 22. Ranked No. 14. Next: No. 1 Houston, in Houston, with tPear on the bench."]}
];
const LORE=[["tPear","TigerDroppings' nickname for Wade. Fans wish him a Pearfect birthday and say he gives a tPear smile."],["#EXTENDtPear","The board's rallying cry during the first stint."],["Strong-ass offer","The wiretap phrase. Under NIL rules, now a legal recruiting pitch."],["Free Will Wade","The PMAC chant of March 2019, aimed at AD Joe Alleva."],["Free Javonte","The other PMAC chant that night, for freshman Javonte Smart, held out of the game."],["Deaf Dome","The PMAC, where students turned the 2019 Vanderbilt game into a \"Free Will Wade\" rally."]];
const ROADLORE=[["Willy the Kid","McNeese's outlaw welcome video"],["Aura","McNeese's boom-box student manager"],["Daycare","his NC State press conference line"]];
const ERAS={home:[["First stint","105-51"],["The return","{REC}"],["All at LSU","{ALL}"]],road:[["Chattanooga","40-25"],["VCU","51-20"],["McNeese","50-9"],["NC State","20-14"]]};
const RECRUITS=[["Reese Alston","PG","6-2","Houston (Second Baptist)","Five-star point guard. First to sign on Nov. 11."],["King Gibson","G","6-5","Greensboro, N.C. (Spire Academy)","Five-star. Rivals ranks him the No. 1 combo guard in the class."],["Xavier Young","C","6-10","Lewisville, Texas (Faith Family Academy)","Five-star big man. Reclassified from 2028 to join a year early. Averaged 10.4 points and 7.8 rebounds on the UAA circuit."]];
/* Weekly scouting for each opponent in the coming week. Refresh every Monday. players: tap a row to expand. Only sourced numbers. */
const SCOUT=[
{o:"Houston",rec:"10-0 · AP No. 1",conf:"Big 12",coach:"Kelvin Sampson",c1:"#C8102E",c2:"#FFFFFF",
 team:[["Points per game","87.1"],["Allowed per game","60.6 (8th)"],["Torvik / NET","No. 1 / No. 2"],["Torvik-based projection","Houston 79-69"],["LSU win chance","19%"]],
 lineupLabel:"Players to know",
 players:[
  {n:"9",name:"Dedan Thomas Jr.",pos:"G",cl:"Sr.",from:"6-1 · Las Vegas · UNLV, LSU",line:"15.4 pts, 5.9 ast",st:[["Rebounds","2.0"],["Turnovers","1.6"],["FG%","46.9"],["3P%","46.2"],["FT%","82.7"]],note:"Played for LSU last season (15.3 points, 6.5 assists in 16 games before foot surgery). Scored 30 with no turnovers in the win over then-No. 1 Florida."},
  {n:"25",name:"Mercy Miller",pos:"G",cl:"Jr.",from:"6-4 · Los Angeles",line:"15.9 pts",st:[["Rebounds","4.6"],["Assists","3.3"],["Steals","1.9"],["FG%","54.8"],["3P%","45.9"],["FT%","87.2"]],note:"Has scored 20 or more in five straight. Career-high 36 against Texas State on Dec. 5, 28 of them in the second half."},
  {n:"23",name:"Delrecco Gillespie",pos:"F",cl:"Sr.",from:"6-8 · Benton Harbor, Mich. · Kent State",line:"10.8 pts, 6.6 reb",st:[["FG%","63.9"],["3P%","50.0"],["FT%","75.0"]],note:"Led the nation with 22 double-doubles at Kent State last season."},
  {n:"11",name:"Joseph Tugler",pos:"F",cl:"Sr.",from:"6-8 · Monroe, La.",line:"6.8 reb, 1.7 blk",st:[["Points","7.7"],["Assists","2.1"],["Steals","1.6"],["FG%","42.9"]],note:"2025 Big 12 Defensive Player of the Year. A Louisiana native. 16 points and 10 rebounds against Texas State."},
  {n:"24",name:"Chase McCarty",pos:"F",cl:"R-So.",from:"6-5 · Madison, Ala.",line:"8.9 pts",st:[["Rebounds","4.6"],["FG%","39.2"],["3P%","32.3"]],note:"Started the first seven games, then missed time injured. His status for LSU is not known."}
 ],
 bench:"No. 7 Chendall Weaver (G, 6-3, Texas and UT Arlington): 9.3 points, 50% from three. No. 2 Corey Hadnot II (G, 6-2, led the Horizon League at 20.4 points last season at Purdue Fort Wayne): 8.0 points, started when McCarty was out. No. 13 Arafan Diané (C, 7-0, Fr.) adds size. Season stats are through Dec. 2 (9 games). Houston plays Alabama at Madison Square Garden on Dec. 8 first.",
 keys:["Take care of the ball. Houston forces 15.7 turnovers and steals it 10 times a game, and commits only 10.3.","Finish defensive possessions. Houston grabs 14 offensive rebounds a game and outrebounds opponents by 12.5. Sampson: \"Our defensive rebounding is way more important than turnovers.\"","Press and shoot. Houston had 9 first-half turnovers against Texas State and led only 26-25 at the half, and it gives up 26 threes a game. Florida made 15 and still lost; Bashir needs volume."],
 src:"Sports-Reference and ESPN team stats (through Dec. 2); AP via KSAT (Dec. 6); AP poll (Nov. 30); CBS Sports (Nov. 30); UHCougars.com roster and bios; Southern Sports Today and WBBW (Dec. 4-6); projection from Torvik ratings (Dec. 7)"},
{o:"High Point",rec:"11-0",conf:"Big South",coach:"Flynn Clayman",c1:"#330072",c2:"#FFFFFF",
 team:[["Last season","31-5, Big South champions"],["2026 NCAA Tournament","Beat Wisconsin in the first round"],["Win streak","11, longest active in Division I"],["Torvik-based projection","LSU 81-73"]],
 lineupLabel:"Players to know",
 players:[
  {n:"",name:"Cam'Ron Fletcher",pos:"F",cl:"",from:"",line:"17 vs William Peace",st:[["vs William Peace","17 pts"]],note:"Led five Panthers in double figures in the 127-61 win on Dec. 6. His fifth double-figure game of the season."},
  {n:"32",name:"Isaac Garrett",pos:"F",cl:"",from:"",line:"12 & 6 vs Wagner",st:[["vs Wagner","12 pts, 6 reb, 6 of 7 FG"]],note:"Led High Point in the 79-46 win over Wagner on Dec. 4. His sixth double-figure game of the season."},
  {n:"4",name:"CJ Brown",pos:"G",cl:"",from:"",line:"13 vs George Mason",st:[["vs George Mason","13 pts"],["vs Wagner","10 pts, 5 ast"]],note:"Shared the team lead in the win over George Mason, then led the Panthers in assists against Wagner."},
  {n:"",name:"Jason Rivera-Torres",pos:"G",cl:"",from:"",line:"13 vs George Mason",st:[["vs George Mason","13 pts"]],note:"Shared the team lead with Brown in the 73-49 win over George Mason on Dec. 2."},
  {n:"",name:"Curtis Williams",pos:"G",cl:"",from:"",line:"3 of 5 from three",st:[["vs Wagner","11 pts, 3 of 5 from three"]],note:"Shooter off the Wagner box score."}
 ],
 bench:"High Point has not posted season averages in sources this program could reach this week, so the lines above are single games. Positions, classes and hometowns wait for the official roster. Clayman was 31-5 in his first season and signed a contract through 2030-31.",
 keys:["This is not a cupcake. High Point beat Wisconsin in last season's NCAA Tournament and has won 26 of its last 27 games.","Watch for a letdown. LSU plays No. 1 Houston five days earlier.","High Point spreads its scoring. Five players hit double figures on Dec. 6, and three different players led the team in its last three games."],
 src:"High Point Athletics recaps (Dec. 2, 4, 6) and coach bio; AP via ABC News (Dec. 4, 6); ESPN box score (Dec. 4); ESPN (Feb. 26); ClutchPoints; projection from Torvik ratings (Dec. 7)"}
];

/* Games. Completed: s=[LSU,Opp]; box rows are FG,FGA,3P,3PA,FT,FTA,ORB,TRB,AST,STL,BLK,TOV,PF (Sports-Reference). Upcoming: wp = Torvik win chance, pj = Torvik projected score. */
const G=[
{d:"Nov. 3",t:"2026-11-03T19:00:00-06:00",o:"LSU New Orleans",l:"H",tv:"SECN+",s:[100,57],lsu:[39,76,7,28,15,20,14,49,24,11,6,11,24],opp:[15,61,4,29,23,38,12,35,4,7,4,15,18],top:["Donovan Dent: 19 points, 10 assists, 0 turnovers","Saliou Niang: 14 points, 14 rebounds, 6 steals","Six Tigers in double figures"],rec:"Wade's return. The press held UNO to 18.5% shooting in the first half, and LSU scored 60 points in the paint."},
{d:"Nov. 6",t:"2026-11-06T19:00:00-06:00",o:"Texas Southern",l:"H",tv:"SECN+",s:[92,51],lsu:[36,63,5,22,15,25,12,46,23,10,8,14,18],opp:[14,59,7,24,16,23,7,25,7,12,2,13,18],top:["Abdi Bashir Jr. carried the outside shooting; the rest of the team went 1 of 13 from three","LSU shot 57.6% in the second half"],rec:"Wade called the offense \"pedestrian\" after 14 turnovers and a 14% first half from three."},
{d:"Nov. 9",t:"2026-11-09T19:00:00-06:00",o:"Louisiana Tech",l:"H",tv:"SECN+",s:[90,50],lsu:[31,55,8,24,20,29,7,30,21,16,5,12,15],opp:[18,57,2,16,12,19,14,29,4,6,1,22,21],top:["16 steals; Louisiana Tech turned it over 22 times"],rec:"The third straight 40-point win. Wade still flagged defensive rebounding: 62% against a 70% target."},
{d:"Nov. 14",t:"2026-11-14T15:00:00-06:00",o:"at No. 14 Gonzaga",l:"A",tv:"",s:[81,80],big:1,lsu:[28,65,12,26,13,18,15,40,15,3,8,12,16],opp:[33,74,5,17,9,14,16,39,14,8,4,7,19],top:["Donovan Dent: 23 points, 10 assists, game-winning step-back three with 1.5 seconds left","Abdi Bashir Jr.: 15 points, 5 threes","Skyy Clark: 14 points","Michael Ruzic: 12 points, 12 rebounds (7 offensive)"],rec:"LSU trailed by 13 with eight minutes left, then closed on a 10-1 run in Spokane. First win over a ranked team in 15 tries."},
{d:"Nov. 18",t:"2026-11-18T19:00:00-06:00",o:"UL Monroe",l:"H",tv:"SECN+",s:[79,67],lsu:[25,60,7,27,22,27,12,39,16,7,6,15,16],opp:[24,60,7,24,12,18,9,32,9,10,3,13,17],top:["Skyy Clark: 17 points","Mo Dioubate: 16 points, 8 rebounds","Abdi Bashir Jr.: 14 points","RJ Luis Jr.: 11 points, 9 rebounds in his only game","Donovan Dent: 8 points, 10 assists"],rec:"Trailed by three at halftime. LSU won second-chance points 19 to 7 despite 7 of 27 shooting from three."},
{d:"Nov. 21",t:"2026-11-21T12:00:00-06:00",o:"Queens",l:"H",tv:"",s:[106,75],lsu:[37,58,12,23,20,26,7,28,25,8,10,10,17],opp:[25,63,9,24,16,21,12,25,13,8,0,12,20],top:["Donovan Dent: 20 points","Six Tigers in double figures"],rec:"A noon tip before the football game at Tennessee. LSU's best shooting day: 63.8% from the field."},
{d:"Nov. 25",t:"2026-11-25T14:00:00-06:00",o:"vs Arizona State",l:"N",tv:"CBSSN",s:[94,92],ot:"2OT",big:1,lsu:[30,73,11,27,23,27,7,33,16,5,5,9,19],opp:[32,69,10,31,18,25,7,37,18,5,6,14,19],top:["Donovan Dent: 20 points, 12 assists","Michael Ruzic: 17 points, 11 rebounds off the bench","Bench: 35 points"],rec:"Acrisure Series, Palm Desert. LSU trailed by 12 in the second half and won in double overtime."},
{d:"Nov. 26",t:"2026-11-26T19:00:00-06:00",o:"vs SMU",l:"N",tv:"CBSSN",s:[95,86],ot:"OT",big:1,lsu:[28,56,8,20,31,40,5,28,15,11,7,14,20],opp:[29,62,10,23,18,22,6,28,22,3,2,17,25],top:["Mo Dioubate: career-high 28 points, 10 rebounds, 16 of 20 free throws","Donovan Dent: 20 points, 9 assists, 3 steals","Skyy Clark: 19 points, 5 straight to open overtime"],rec:"SMU led 34-20 late in the first half. LSU closed the half 16-4 and won in overtime the day after the Arizona State game."},
{d:"Dec. 1",t:"2026-12-01T20:00:00-06:00",o:"Wake Forest",l:"H",tv:"SEC Network",n:"SEC/ACC Challenge",s:[84,80],big:1,lsu:[28,53,8,20,20,28,4,26,17,9,7,7,18],opp:[28,56,9,18,15,20,8,34,13,4,3,12,20],top:["Donovan Dent: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point","Skyy Clark: 16 points, 4 threes","Divine Ugochukwu: 13 points, 3 of 4 from three, including the go-ahead three with 30 seconds left","Mo Dioubate: 12 points, 8 rebounds"],rec:"SEC/ACC Challenge at the PMAC. LSU led 72-56 with 6:13 left, then Wake Forest went on a 20-4 run and took an 80-79 lead with 41 seconds left. Ugochukwu answered with a three. Wade: \"We relaxed a little bit when we got up 15 points in the first half and relaxed again when we got up 16 in the second half.\""},
{d:"Sat. Dec. 5",t:"2026-12-05T13:00:00-06:00",o:"Hofstra",l:"H",tv:"SECN+",s:[86,63],lsu:[29,51,5,14,23,29,10,29,11,5,1,10,12],opp:[26,57,5,20,6,11,12,29,10,6,2,15,19],top:["Saliou Niang: season-high 18 points on 7 of 9 shooting, 5 rebounds","Brice Dessert: 11 points, 13 rebounds (6 offensive), his first double-double of the season","Donovan Dent: 13 points, 3 assists, a fadeaway at the halftime buzzer","Mo Dioubate: 13 points, 4 rebounds","Abdi Bashir Jr.: 12 points, 4 threes"],rec:"A 20-3 run to close the first half, capped by Dent's buzzer-beater, made it 44-23 at the break. Six Tigers scored in double figures, LSU won the paint 44-24, made 23 of 29 free throws and committed only 10 turnovers. Wade: \"I thought Saliou was outstanding.\""},
{d:"Sun. Dec. 13",t:"2026-12-13T14:30:00-06:00",o:"vs Houston",l:"N",tv:"ESPN",n:"Toyota Center, Houston",big:1,wp:19,pj:[69,79]},
{d:"Fri. Dec. 18",t:"",day:"2026-12-18T12:00:00-06:00",o:"High Point",l:"H",tv:"SECN+",n:"Time TBA",wp:74,pj:[81,73]},
{d:"Tue. Dec. 22",t:"2026-12-22T17:00:00-06:00",o:"Louisiana",l:"H",tv:"SEC Network",n:"Wade suspended (1 of 3)",wp:98,pj:[82,59]},
{d:"Mon. Dec. 28",t:"2026-12-28T19:00:00-06:00",o:"Washington State",l:"H",tv:"SECN+",wp:94,pj:[84,67]},
{d:"Sat. Jan. 2",t:"2027-01-02T14:30:00-06:00",o:"South Carolina",l:"H",tv:"SEC Network",sec:1,n:"SEC opener · Wade suspended (2 of 3)",big:1,wp:78,pj:[77,69]},
{d:"Tue. Jan. 5",t:"2027-01-05T18:00:00-06:00",o:"at Alabama",l:"A",tv:"SEC Network",sec:1,n:"Wade suspended (3 of 3)",wp:45,pj:[85,86]},
{d:"Sat. Jan. 9",t:"2027-01-09T19:30:00-06:00",o:"Tennessee",l:"H",tv:"SEC Network",sec:1,big:1,wp:56,pj:[75,73]},
{d:"Wed. Jan. 13",t:"2027-01-13T18:00:00-06:00",o:"at Kentucky",l:"A",tv:"SEC Network",sec:1,n:"Rupp Arena",big:1,wp:53,pj:[77,77],even:1},
{d:"Sat. Jan. 16",t:"2027-01-16T17:00:00-06:00",o:"at Texas A&M",l:"A",tv:"SEC Network",sec:1,wp:37,pj:[84,87]},
{d:"Tue. Jan. 19",t:"2027-01-19T20:00:00-06:00",o:"Texas",l:"H",tv:"SEC Network",sec:1,wp:51,pj:[80,80],even:1},
{d:"Sat. Jan. 23",t:"2027-01-23T14:30:00-06:00",o:"Auburn",l:"H",tv:"SEC Network",sec:1,big:1,wp:61,pj:[77,74]},
{d:"Tue. Jan. 26",t:"2027-01-26T20:00:00-06:00",o:"at Arkansas",l:"A",tv:"SEC Network",sec:1,wp:44,pj:[76,77]},
{d:"Sat. Jan. 30",t:"2027-01-30T14:30:00-06:00",o:"at Georgia",l:"A",tv:"SEC Network",sec:1,wp:53,pj:[80,79]},
{d:"Tue. Feb. 2",t:"2027-02-02T20:00:00-06:00",o:"Vanderbilt",l:"H",tv:"ESPNU",sec:1,wp:43,pj:[75,77]},
{d:"Sat. Feb. 6",t:"2027-02-06T15:00:00-06:00",o:"Ole Miss",l:"H",tv:"ESPN2",sec:1,wp:55,pj:[76,74]},
{d:"Sat. Feb. 13",t:"2027-02-13T12:00:00-06:00",o:"at Oklahoma",l:"A",tv:"SEC Network",sec:1,wp:66,pj:[76,72]},
{d:"Wed. Feb. 17",t:"2027-02-17T19:00:00-06:00",o:"Florida",l:"H",tv:"SEC Network",sec:1,big:1,wp:45,pj:[75,76]},
{d:"Sat. Feb. 20",t:"2027-02-20T17:00:00-06:00",o:"at Mississippi State",l:"A",tv:"SEC Network",sec:1,wp:54,pj:[77,75]},
{d:"Wed. Feb. 24",t:"2027-02-24T18:00:00-06:00",o:"at Auburn",l:"A",tv:"SEC Network",sec:1,wp:38,pj:[74,77]},
{d:"Sat. Feb. 27",t:"2027-02-27T19:30:00-06:00",o:"Texas A&M",l:"H",tv:"SEC Network",sec:1,wp:60,pj:[87,84]},
{d:"Tue. Mar. 2",t:"2027-03-02T20:00:00-06:00",o:"Arkansas",l:"H",tv:"ESPNU",sec:1,wp:67,pj:[79,74]},
{d:"Sat. Mar. 6",t:"2027-03-06T13:00:00-06:00",o:"at Missouri",l:"A",tv:"SEC Network",sec:1,n:"Regular-season finale",wp:47,pj:[77,78]},
{d:"Mar. 10-14",t:"",o:"SEC Tournament",l:"N",tv:"SEC Network, ESPN",n:"Bridgestone Arena, Nashville",big:1}
];

/* This week's writing. Rewrite every Monday: cover title, deck and cards; storylines; rumor lede; stats lede and insights. */
const COPY={
 "cover": {
  "title": "Ten down, No. 1 next",
  "deck": "Picked 14th in the SEC. Now {REC} and No. 14. Sunday the final exam comes early: No. 1 Houston, on its own floor, with tPear on the bench.",
  "cards": [
   {
    "e": "🏀",
    "t": "Who to watch",
    "p": "The bigs. Houston outrebounds teams by 12.5 a game. Brice Dessert had 13 boards against Hofstra, and Michael Ruzic leads LSU in rebounds and blocks.",
    "href": "#roster",
    "link": "Full roster"
   },
   {
    "e": "📈",
    "t": "How good are we?",
    "p": "The polls are sold. The computers are not, yet. A win at Houston ends that argument.",
    "href": "#stats",
    "link": "The numbers"
   },
   {
    "e": "⚖️",
    "t": "The fine print",
    "p": "LSU stays in the SEC. Wade sits Dec. 22, Jan. 2 and Jan. 5. The ULM win is still in limbo.",
    "href": "#story",
    "link": "Storylines"
   }
  ]
 },
 "story": "<h3 style=\"margin-top:20px\">Sunday: the measuring stick</h3>\n  <p>Houston is 10-0, No. 1 in the AP poll with 57 of 60 first-place votes, No. 1 in Torvik and No. 2 in the NET. It allows 60.6 points a game, forces 15.7 turnovers and grabs 14 offensive rebounds a game. Torvik's Dec. 7 ratings make LSU about a 19% shot, Houston by 10.</p>\n  <p>The matchup is LSU's identity against Houston's. LSU presses for 94 feet and lives on turnovers and second chances. Houston almost never gives the ball away (10.3 turnovers a game) and owns the glass. Two Louisiana connections on the other bench: Dedan Thomas Jr., who played for LSU last season, and Monroe native Joseph Tugler, the 2025 Big 12 Defensive Player of the Year.</p>\n  <div class=\"callout\"><b>Sunday, 2:30 p.m., ESPN</b>Toyota Center, Houston, in the Texas Children's Hoopfest. Wade coaches this one. Houston plays Alabama at Madison Square Garden Tuesday night first.</div>\n  <h3>The settlement, one week later</h3>\n  <p>The AP confirmed the suspension dates on Dec. 5: Louisiana (Dec. 22), South Carolina (Jan. 2) and Alabama (Jan. 5). Wade coaches Houston, High Point and Washington State. LSU has not named who runs the team while he is out. In 2019 it was assistant Tony Benford.</p>\n  <p>CBS Sports' Matt Norlander reported more: LSU takes a financial hit, but sources say it is not legally a \"fine,\" and LSU's share of future SEC payouts is expected to be notably smaller than the other 15 schools'. The ULM game is unresolved. If it becomes a forfeit loss, Norlander wrote, it could cost LSU a seed line in March. The AP reported a vacated win instead, which would not count as a loss.</p>\n  <div class=\"callout\"><b>Settled: Thursday, Dec. 3</b>LSU stays in the SEC. The terms are confidential. Wade: \"I can't say anything more than that due to the confidentiality agreement.\"</div>",
 "timeline": [
  [
   "March 26",
   "LSU fires Matt McMahon after a 15-17 season and rehires Wade."
  ],
  [
   "April to May",
   "Every player from last season leaves. Dioubate is the first transfer in. European pros Niang, Dessert and Ruzic sign."
  ],
  [
   "August",
   "UCLA guards Dent and Clark win court orders for a fifth year and commit."
  ],
  [
   "Oct. 1",
   "LSU has four eligible players. Clearances for Niang, Dessert and Clark arrive in October."
  ],
  [
   "Nov. 14",
   "Dent's last-second three beats No. 14 Gonzaga in Spokane."
  ],
  [
   "Nov. 16",
   "LSU enters the AP Top 25 for the first time since 2022."
  ],
  [
   "Nov. 26",
   "Second overtime win in two days. LSU is 8-0 and No. 20."
  ],
  [
   "Dec. 1",
   "Ugochukwu's late three beats Wake Forest 84-80. LSU is 9-0 for the first time in five years."
  ],
  [
   "Dec. 3",
   "LSU and the SEC settle. LSU stays in the league; Wade takes a three-game suspension."
  ],
  [
   "Dec. 5",
   "A 20-3 run to close the first half buries Hofstra, 86-63. Six Tigers in double figures. LSU is 10-0."
  ],
  [
   "Dec. 7",
   "Up three spots to No. 14 in the AP poll. No. 1 Houston is next."
  ]
 ],
 "rumorLede": "This week's six loudest takes from TigerDroppings, where the settlement threads ran past 85 replies. <b>None of this is verified.</b> Ranked by heat, with a reality check under each. Chatter, not news.",
 "statsLede": "Opponents shoot 37.6% against the press. The catch: an easy schedule so far. Three of the last five games went to the final possession or to overtime."
};
const INSIGHTS=[["A résumé, not a rating","Torvik's Wins Above Bubble counts how many more wins LSU has than a bubble team would against the same schedule. LSU ranks 7th in the country, Arizona 5th, Houston 1st. Torvik's efficiency rating (34th) is far less impressed; the NET has LSU 22nd."],["The defense slipped","Torvik's adjusted defense dropped from 25th to 41st over the Wake Forest and Hofstra games. Wake Forest shot 50% and made 9 of 18 threes. Opponents still shoot 39.5% against LSU across all 10 games."],["Soft schedule, close games","Torvik counts one quality game so far: Gonzaga. In the NET, LSU is 1-0 in Quad 1 and 6-0 in Quad 4. Four wins came in overtime or by four points or less; CBB Review (Dec. 7) calls LSU possibly the luckiest undefeated team in the country. Houston is the real test."]];
const ADVNOTE="NET through Dec. 6. Torvik T-Rank and efficiencies Dec. 7; four factors Nov. 29. Opponents rebound 29.8% of their misses, so LSU grabs about 70%.";

/* Players: per-game stats from Sports-Reference through Nov. 26 (g,min,pts,reb,ast,stl,blk,tov,fg,3p,ft) */
const P=[
{n:"3",name:"Donovan Dent",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Riverside, Calif.",prev:"New Mexico, UCLA",role:"Floor general",rot:1,st:[10,34.8,16.2,2.4,8.7,2.8,.9,2.1,.41,.308,.714],
bg:["Starred at Centennial High in Corona and was California Mr. Basketball in 2022.","Mountain West Player of the Year at New Mexico in 2025, averaging 20.4 points and 6.4 assists.","Averaged 13.3 points and 7.6 assists at UCLA in 2025-26, third in the nation in assists.","Planned to retire before a court order gave him a fifth season. Wade compares him to Tremont Waters."],
hl:["Leads the team in points (16.2), assists (8.7) and steals (2.8).","Vs Wake Forest: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point.","Season opener: 19 points, 10 assists, zero turnovers.","At No. 14 Gonzaga: 23 points, 10 assists, a halftime buzzer-beater and the game-winning step-back three with 1.5 seconds left.","Vs Arizona State: 20 points, 12 assists. Vs SMU: 20 points, 9 assists, 3 steals."],watch:"His shooting. He is at 41% from the field and 31% from three, so his scoring comes from volume and free throws."},
{n:"10",name:"Mo Dioubate",pos:"F",ht:"6-8",cl:"Senior",from:"Queens, N.Y.",prev:"Alabama, Kentucky",role:"Enforcer",rot:1,st:[10,24.9,13.5,6.4,1.2,1.0,1.2,1.2,.639,.333,.667],
bg:["Two seasons at Alabama, with trips to the Final Four and the Elite Eight.","Averaged 8.8 points and 5.5 rebounds at Kentucky in 2025-26.","Wade's first transfer commitment after returning to LSU."],
hl:["Second on the team in scoring at 13.8 a game on 62% shooting.","Vs Hofstra: 13 points.","Career-high 28 points and 10 rebounds vs SMU, 16 of 20 at the line.","16 points and 8 rebounds vs ULM; 7 offensive rebounds at Gonzaga."],watch:"Late fouls. His foul on SMU's final possession sent that game to overtime."},
{n:"32",name:"Michael Ruzic",pos:"C",ht:"7-0",cl:"Freshman",from:"Zadar, Croatia",prev:"Joventut Badalona (Spain)",role:"Bench big",rot:1,st:[10,23.1,12.1,7.3,1.4,.3,1.7,1.2,.694,.313,.811],
bg:["Born in France to Croatian parents. Named after Michael Jordan and Michael Schumacher.","His father played pro basketball and his mother was a top Croatian volleyball player.","Played three seasons for Joventut in Spain's top league and made the 2026 All-ACB Young Players Team."],
hl:["Leads the team in rebounds (8.5) and blocks (2.0) while shooting 71% from the field.","12 points and 12 rebounds, 7 offensive, at Gonzaga.","17 points and 11 rebounds off the bench vs Arizona State."],watch:"NBA scouts are watching. He has the highest ceiling on the roster."},
{n:"1",name:"Abdi Bashir Jr.",pos:"G",ht:"6-7",cl:"Senior",from:"Omaha, Neb.",prev:"Monmouth, Kansas State",role:"Sharpshooter",rot:1,st:[10,24.9,11.9,2.2,1.4,.2,0.0,1.1,.398,.407,.857],
bg:["Led the nation in made threes at Monmouth in 2024-25 and once hit 10 threes for 38 points against Rutgers.","Averaged 13.2 points and shot 44.4% from three at Kansas State in 2025-26.","Wade signed him for his \"elite shooting ability.\""],
hl:["Team's best three-point shooter at 41.8%.","Vs Hofstra: 12 points on four threes, two of them in the 20-3 run that closed the first half.","Carried the shooting vs Texas Southern when the rest of the team went 1 of 13 from deep.","15 points and five threes at Gonzaga, four of them in the second half."],watch:"The swing factor. Big nights from him decide close games."},
{n:"55",name:"Skyy Clark",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Los Angeles",prev:"Illinois, Louisville, UCLA",role:"Steady guard",rot:1,st:[10,32.5,11.6,2.5,2.0,1.1,.1,1.1,.393,.365,.885],
bg:["Won a national title at Montverde Academy as a high school senior.","Played at Illinois, then averaged a career-high 13.2 points at Louisville.","Two seasons at UCLA beside Dent. Shot 43% from three last season."],
hl:["Best free-throw shooter in the rotation at 88%.","Vs Hofstra: 11 points, 6 of 7 at the line.","17 points to lead LSU past ULM.","19 points vs SMU after a scoreless first half, with 5 straight to open overtime."],watch:"A slow shooting start (34% from three). If he heats up, the offense opens."},
{n:"13",name:"Brice Dessert",pos:"C",ht:"7-0",cl:"5th-year senior",from:"Paris, France",prev:"Strasbourg, Anadolu Efes",role:"Rim protector",rot:1,st:[10,18.0,8.4,4.9,.4,.4,1.1,1.3,.692,null,.571],
bg:["Trained at INSEP, the French national academy, and won youth medals with France.","Played on French national teams with Victor Wembanyama.","Came from EuroLeague club Anadolu Efes with a 7-4 wingspan. One season of college eligibility, then due back at Efes."],
hl:["Vs Hofstra: 11 points, 13 rebounds (6 offensive), his first double-double of the season.","Shooting 70% from the field.","He and Ruzic combined for 19 rebounds and 5 blocks against Gonzaga."],watch:"Free throws (54%) and defensive rebounding."},
{n:"7",name:"Saliou Niang",pos:"F",ht:"6-8",cl:"Junior",from:"Born in Dakar, Senegal; raised in Italy",prev:"Fortitudo Bologna, Trento, Virtus Bologna",role:"Point of the press",rot:1,st:[10,24.9,8.5,5.3,2.2,1.8,1.1,1.9,.558,.2,.833],
bg:["Moved to Italy at age 2 and plays for the Italian national team. Averaged 10.2 points at EuroBasket 2025.","Won the 2025 Italian Cup with Trento.","The Cleveland Cavaliers drafted him 58th in 2025 and still hold his NBA rights. He chose LSU to keep developing."],
hl:["Vs Hofstra: season-high 18 points on 7 of 9 shooting.","Second on the team with 2.0 steals a game.","Season opener: 14 points, 14 rebounds, 6 steals and 5 assists.","Wade compares him to Tari Eason, the 2022 first-round pick from his first LSU run."],watch:"Deflections and steals at the front of the press."},
{n:"99",name:"Divine Ugochukwu",pos:"G",ht:"6-3",cl:"Junior",from:"",prev:"Miami, Michigan State",role:"Combo guard",rot:1,st:[10,20.2,6.2,1.9,.9,.9,.1,1.2,.588,.389,.882],
bg:["Played at Miami, then Michigan State, where the Spartans went 11-1 in his starts.","Scored 23 against Penn State in 2025-26.","Wade likes that he can play both guard spots."],
hl:["Nearly 20 minutes a game as the first guard off the bench.","Hit the go-ahead three with 30 seconds left to beat Wake Forest. 13 points, 3 of 4 from three."],watch:"Minutes behind Dent and Clark."},
{n:"18",name:"Gilad Levy",pos:"C",ht:"7-3",cl:"Junior",from:"Israel",prev:"",role:"Tallest Tiger",rot:0,st:[4,3.0,2.5,.5,0.0,0.0,0.0,.5,.667,.333,.5],bg:["One of Wade's international additions and the tallest player on the roster."],hl:[],watch:"Size off the bench."},
{n:"2",name:"Austin Nunez",pos:"G",ht:"6-2",cl:"5th-year senior",from:"San Antonio",prev:"Arizona State, Ole Miss, UTSA",role:"Depth guard",rot:0,st:null,bg:["A former four-star recruit.","Started 21 games at UTSA last season and averaged 9.8 points."],hl:[],watch:"Has not appeared in a game yet."},
{n:"5",name:"Jordan Bender",pos:"F",ht:"6-7",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[4,2.3,.5,.3,0.0,0.0,0.0,0.0,1.0,1.0,null],bg:[],hl:[],watch:""},
{n:"0",name:"Luke Stansbury",pos:"G",ht:"6-3",cl:"Senior",from:"",prev:"",role:"Depth",rot:0,st:[2,1.0,0,.5,0,0,0,0,0,0,0],bg:[],hl:[],watch:""},
{n:"4",name:"Bradley Fife",pos:"G",ht:"5-10",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[2,1.0,0,0,0,0,0,0,null,null,null],bg:[],hl:[],watch:""},
{n:"22",name:"Strake Pearson",pos:"C",ht:"7-0",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[1,1.0,0,1.0,0,0,0,0,null,null,null],bg:[],hl:[],watch:""}
];
const STAFF=[
{id:"wade",grp:"coach",em:"📋",name:"Will Wade",role:"Head Coach",ini:"🍐",line:"Second stint. LSU 2017-22, then McNeese and NC State.",legend:1},
{id:"stansbury",grp:"coach",em:"📋",name:"Rick Stansbury",role:"Associate Head Coach",ini:"RS",line:"Mississippi State's all-time wins leader. 441 career wins as a head coach.",
 facts:[["Hometown","Battletown, Ky."],["Born","Dec. 23, 1959"],["Alma mater","Campbellsville (1982)"],["Joined LSU","April 2026"]],
 big:[["441","Head coaching wins"],["2004","SEC Coach of the Year"],["5","SEC West titles"],["14","Seasons at Mississippi State"]],
 rec:[["Mississippi State","1998-2012","293-166","SEC record 122-102. School's all-time wins leader."],["Western Kentucky","2016-23","148-89","Four 20-win seasons, a Conference USA title, a 2018 NIT semifinal."],["Overall","","441-255","NCAA Tournament 4-6, NIT 10-7."]],
 path:[["1983-84","Cumberland (Ky.), assistant"],["1984-90","Austin Peay, assistant"],["1990-98","Mississippi State, assistant, then associate head coach under Richard Williams"],["1998-2012","Mississippi State, head coach"],["2014-16","Texas A&M, assistant, then associate head coach"],["2016-23","Western Kentucky, head coach"],["2023-25","Memphis, assistant"],["April 2026","LSU, associate head coach"]],
 bg:["Played at Campbellsville (Ky.) from 1977 to 1981 and is in its athletics Hall of Fame.","Spent eight years as Mississippi State's top recruiter before taking over as head coach.","At Memphis he ran the team as acting head coach while Penny Hardaway served a suspension in November 2023."],
 lsu:["Wade's first hire of the second stint.","His son Isaac is LSU's Director of Analytics and Scouting.","His son Luke is a senior guard on this roster, No. 0."],
 dyk:"Stansbury has the highest salary on Wade's staff, according to Sports Illustrated.",
 q:["His time at Mississippi State and Western Kentucky speaks for itself.","Will Wade"],url:"https://lsusports.net/staff/rick-stansbury"},
{id:"jones",grp:"coach",em:"📋",name:"Johnny Jones",role:"Assistant Coach",ini:"JJ",line:"LSU player, assistant and head coach. Now on staff for a fourth role.",
 facts:[["Hometown","DeRidder, La."],["Born","March 30, 1961"],["Alma mater","LSU (1985)"],["Joined LSU","April 2026"]],
 big:[["90","Wins as LSU head coach, 5th all-time"],["2","Final Fours: 1981 as a player, 1986 as a coach"],["3","Straight SWAC tournament titles"],["14th","Season on LSU's staff"]],
 rec:[["Memphis (interim)","1999-2000","15-16",""],["North Texas","2001-12","190-146","Two Sun Belt titles and NCAA trips (2007, 2010). School-record 24 wins in 2010."],["LSU","2012-17","90-72","One NCAA Tournament (2015). Coached No. 1 pick Ben Simmons."],["Texas Southern","2018-26","133 wins","SWAC tournament champions 2021, 2022, 2023. NCAA First Four wins in 2021 and 2022."]],
 path:[["1980-84","LSU, player under Dale Brown"],["1984-97","LSU, student assistant, assistant, then associate coach"],["1997-99","Memphis, associate coach"],["1999-2000","Memphis, interim head coach"],["2000-01","Alabama, assistant"],["2001-12","North Texas, head coach"],["2012-17","LSU, head coach"],["2017-18","Nevada, associate coach"],["2018-26","Texas Southern, head coach"],["April 2026","LSU, assistant coach"]],
 bg:["Played four seasons at LSU and had 271 career assists, one of 35 Tigers with 200 or more.","As an assistant he helped recruit Shaquille O'Neal to LSU.","His LSU teams produced four NBA draft picks: Ben Simmons, Johnny O'Bryant III, Jarell Martin and Jordan Mickey.","In 2023 his Texas Southern team became the first No. 8 seed to win the SWAC tournament.","Inducted into the North Texas Hall of Fame."],
 lsu:["Only the third person to both play for LSU and serve as its head coach.","LSU fired him in March 2017 after a 10-21 season, and hired Wade to replace him. Nine years later, Wade hired him back.","His 2015 NCAA Tournament team lost in the first round to NC State, Wade's last school."],
 dyk:"Counting playing, assisting and head coaching, Jones has been part of close to 500 LSU games.",
 q:["He knows how special LSU is as a school and how important the LSU brand is.","Will Wade"],url:"https://lsusports.net/staff/johnny-jones"},
{id:"stoudamire",grp:"coach",em:"📋",name:"Damon Stoudamire",role:"Assistant Coach",ini:"DS",line:"13 NBA seasons, 1996 Rookie of the Year, head coach at Pacific and Georgia Tech.",
 facts:[["Played","Arizona, then 13 NBA seasons"],["Head coach","Pacific, Georgia Tech"],["NBA staff","Grizzlies, Celtics"],["Joined LSU","April 2026"]],
 big:[["13","NBA seasons"],["1996","NBA Rookie of the Year"],["2020","Ben Jobe National Coach of the Year"],["2","Elite Eights as an Arizona assistant"]],
 rec:[["Pacific","2016-21","","Ben Jobe National Coach of the Year in 2020."],["Georgia Tech","2023-26","","NIT in 2025. Let go after three seasons."]],
 path:[["2008-09","Rice, director of player development"],["2009-11","Memphis Grizzlies, assistant"],["2011-13","Memphis, assistant"],["2013-15","Arizona, assistant"],["2015-16","Memphis, assistant"],["2016-21","Pacific, head coach"],["2021-23","Boston Celtics, assistant"],["2023-26","Georgia Tech, head coach"],["April 2026","LSU, assistant coach"]],
 bg:["An Arizona legend as a player. As an Arizona assistant under Sean Miller, the Wildcats had back-to-back 30-win seasons and two Elite Eights.","Coached for Lionel Hollins with the Memphis Grizzlies, a team he had played for.","The Ben Jobe award goes each year to the top minority coach in Division I."],
 lsu:["Coached against Wade in the ACC last season.","The third former Division I head coach on Wade's staff.","Named in October to the Silver Wave Media list of the most impactful high-major assistants."],
 dyk:"Stoudamire is one of three former Division I head coaches working as LSU assistants. Sports Illustrated called it one of the most experienced assistant staffs in college basketball.",
 q:["His NBA success and his years of college basketball coaching experience brings a perspective to our coaching staff that will be very useful.","Will Wade"],url:"https://lsusports.net/staff/damon-stoudamire"},
{id:"hamilton",grp:"coach",em:"📋",name:"Vernon Hamilton",role:"Assistant Coach",ini:"VH",line:"Wade's Clemson connection. Third stop with him since 2020.",
 facts:[["Hometown","Richmond, Va."],["Alma mater","Clemson (2007)"],["With Wade","LSU, McNeese, NC State"],["Joined LSU","May 2026"]],
 big:[["5","NCAA Tournaments on Wade's staff"],["3","NBA first-rounders he helped develop at LSU"],["1st","American to coach the KBL All-Star game"],["3","Schools on Wade's staff"]],
 path:[["Earlier","Dallas Mavericks, player development"],["2018-20","Jeonju KCC Egis (South Korea), assistant, then associate head coach"],["2020-21","LSU, assistant to the head coach"],["2021-22","LSU, director of player development"],["2022-23","Georgetown, director of player development"],["2023-25","McNeese, assistant"],["2025-26","NC State, assistant"],["May 2026","LSU, assistant coach"]],
 bg:["Played at Clemson while Wade was a student manager and graduate assistant there.","His South Korean team reached the KBL semifinals in 2019. He was also the youngest coach picked for the KBL All-Star game.","At LSU he worked with Cam Thomas, Tari Eason and Trendon Watford."],
 lsu:["During Wade's 10-game suspension at McNeese in 2023, Hamilton and Brandon Chambers ran the team.","Named in October to the Silver Wave Media list of the most impactful high-major assistants, with Stoudamire."],
 dyk:"Wade on Hamilton: \"I've known Vernon since we were both in college at Clemson.\"",
 q:["His work here in player development previously and his work with top players at McNeese and NC State on our staff was a big part of our ability to get to the NCAA Tournament.","Will Wade"],url:"https://lsusports.net/staff/vernon-hamilton"},
{id:"hsu",grp:"coach",em:"📋",name:"Marc Hsu",role:"Assistant Coach",ini:"MH",line:"About 18 years as a Division I assistant. Worked for Stansbury at Western Kentucky.",
 facts:[["Hometown","Queens, N.Y."],["Alma mater","Cabrini (2003)"],["Last job","VP, Versus Basketball agency"],["Joined LSU","2026"]],
 big:[["18","Years as a Division I assistant"],["47","Wins in two WKU seasons with Stansbury"],["5","Years as a player agent"],["2018","NIT semifinal with WKU"]],
 path:[["2007-08","Oregon State, director of operations"],["2008-10","Binghamton, assistant"],["2017-19","Western Kentucky, assistant under Stansbury"],["2019-21","DePaul, assistant"],["2021-26","Versus Basketball, vice president"],["2026","LSU, assistant coach"]],
 bg:["Binghamton won a conference title and made the NCAA Tournament while he was there.","His two Western Kentucky teams won 47 games and reached the 2018 NIT semifinals.","Spent five years on the other side of the table as a vice president at a player representation agency."],
 lsu:["Reunited with Stansbury, his old boss at Western Kentucky.","Same hometown as LSU forward Mo Dioubate: Queens, N.Y."],
 url:"https://lsusports.net/staff/marc-hsu"}
];
const TEAM={lsu:{pts:90.7,fg:51.0,tp:35.9,ft:75.1,reb:34.8,ast:18.3,stl:8.5,blk:6.3,tov:11.4},opp:{pts:70.1,fg:39.5,tp:30.1,ft:68.7,reb:31.3,ast:11.4,stl:6.9,blk:2.7,tov:14.0}};
const KP=[["NET rank","No. 22",""],["Quad 1","1-0",""],["Quad 2","3-0",""],["Quad 3","0-0",""],["Quad 4","6-0",""],["Wins Above Bubble","+2.34","7"]];
const TR=[["T-Rank","No. 34",""],["Adjusted offense","119.0","29"],["Adjusted defense","98.7","41"],["Effective FG%","57.1","30"],["Opponent eFG%","43.0","12"],["Turnover rate","16.8","134"],["Turnovers forced","19.5","90"],["Offensive rebound %","34.3","116"],["Opp. offensive rebound %","29.8","117"],["Free throw rate","41.9","88"],["2-point %","59.5","29"],["Opponent 2-point %","42.9","14"],["3-point %","35.5","95"],["Opponent 3-point %","28.7","51"]];
const MAKE=[["Bart Torvik",92.4,"Includes a 5.7% chance of the SEC's automatic bid","Nov. 29"],["TeamRankings",91,"3% chance of a No. 1 seed","Nov. 29"]];
const ODDS=[{h:"Projected record",v:null,f:"22-10",s:"Torvik (Dec. 7) and TeamRankings agree. Torvik projects 9-9 in the SEC."},{h:"Win the title",v:2.4,f:"+4000",s:"Fanatics Sportsbook, Nov. 10. About a 2.4% implied chance."}];
const PROJ=[["ESPN, Joe Lunardi","No. 7 seed","Nov. 24"],["Bart Torvik","Seed 6.3 on average","Nov. 29"],["TeamRankings","No. 6 seed, 22nd overall","Nov. 29"],["Lunardi, first in-season","No. 11 seed","Nov. 10"],["NCAA NET","No. 22 (Quad 1: 1-0)","Dec. 6"]];
const TITLE=[["BetMGM","+3000","Late Oct."],["Bet365","+3500","Late Oct."],["Caesars","+3500","Late Oct."],["Fanatics","+4000","Nov. 10"],["DraftKings","+4500","Late Oct."],["FanDuel","+5000","Late Oct."]];
const SUPPORT=[["Greg Goldin", "Chief of Staff & Director of Performance"], ["Ronald Dupree", "General Manager"], ["Isaac Stansbury", "Director of Analytics & Scouting"], ["Brady Jones", "Director of Scouting & Video"], ["Nick Flory", "Director of Basketball Operations"], ["Reed Vial", "Exec. Assistant to the Head Coach & External Relations"], ["Marcus Brock", "Strength & Conditioning Coach"], ["Shawn Eddy", "Senior Associate Athletic Trainer"], ["Allison Wade", "Associate Director of Performance Nutrition"], ["Verge Ausberry", "Director of Athletics"], ["Wade Rousse", "President, LSU System"]];
const TERMS=[["Press","Guarding the other team the full length of the court to force turnovers. LSU's identity."],["Trap","Two defenders swarm the ball handler, usually near a sideline or corner."],["The paint","The painted lane under the basket. LSU scores most of its points there."],["Net rating","Points scored minus points allowed per 100 possessions, adjusted for opponent. Torvik publishes it."],["Effective FG%","Field goal percentage with threes counted as 1.5 makes."],["NET","The NCAA's official ranking, used by the selection committee to sort teams and quadrants."],["Quad 1 win","A win over a strong opponent, graded by location. The committee counts these."],["Bracketology","Projecting the NCAA Tournament field before Selection Sunday."],["Opening Round","The 12 games that start the 76-team tournament."],["Transfer portal","How college players change schools. Most of this roster came through it."],["Fifth-year senior","A player in a fifth college season. Dent and Clark won theirs in court."],["PMAC","The Pete Maravich Assembly Center, LSU's home arena since 1972."]];
