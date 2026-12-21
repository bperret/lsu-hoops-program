/* LSU Hoops Gameday Program: everything that changes lives in this file. The page (index.html) never needs editing for a new edition.
   Monday: follow MONDAY.md. Records are derived from G; write {REC} where a record must appear in text. */
const VERSION="4.2.1";
const UPDATED="Dec. 21, 2026";
/* Weekly cadence: one edition every Monday after the AP poll. */
const EDITION={label:"Week of Dec. 21",date:"2026-12-21",next:"2026-12-28",nextLabel:"Mon. Dec. 28",thru:"Dec. 18",statsThru:"Dec. 18",netThru:"Dec. 20",weekEnd:"2026-12-28T00:00:00-06:00"};
const RANK={ap:"No. 4",coach:"No. 6",asof:"AP poll, Dec. 21"};
const POLLS=[["Pre","NR","NR"],["Nov. 9","NR","NR"],["Nov. 16","25","25"],["Nov. 23","20","23"],["Nov. 30","17","18"],["Dec. 7","14","16"],["Dec. 14","5","8"],["Dec. 21","4","6"]];
const NEWS=[["Dec. 21", "LSU is No. 4 in the AP poll with 1,273 points and two first-place votes. Tiger Rag says it is the highest LSU has been since No. 2 in 1989-90. The Coaches poll moves LSU up two spots to No. 6."], ["Dec. 19", "LSU is a projected No. 1 seed in Grantley CBB's model after the High Point win. Its odds of a top seed rose from 12% to 21%. The NET has LSU No. 4."], ["Dec. 18", "No. 5 LSU beats unbeaten High Point 113-74, its highest-scoring game in 11 years. Dioubate has 23 points and 10 rebounds. Six Tigers score in double figures."], ["Dec. 18", "Skyy Clark is eligible again. Baton Rouge judge Eboni Johnson-Rose blocks the NCAA from sidelining him, about two hours before tip. A Jan. 5 hearing comes next."], ["Dec. 15", "LSU vacates its Nov. 18 win over ULM, the one game RJ Luis played. The official record drops from 11-0 to 10-0. It does not count as a loss."], ["Dec. 15", "A Kentucky appeals court ends the injunction that let Clark and 37 other athletes play a fifth season. Donovan Dent's California order is not affected."]];
/* Rumor Mill: real fan-board and social chatter, labeled unverified. Heat 1-5. Never crimes, sexual, drugs, health or family claims about real people; never invent. */
const RUMORS=[{"h": 5, "t": "Every game might be his last", "c": "One poster says Clark is \"playing like every game might be his last.\" Nobody on the board is arguing.", "src": "TigerDroppings, High Point game thread, Dec. 19", "u": "https://www.tigerdroppings.com/lsu-basketball/no-5-lsu-cruises-past-previously-unbeaten-high-point-113-74/126159524/", "r": "The order holds until a Jan. 5 hearing, the same day LSU plays at Alabama. His attorney expects the NCAA to fight it before then."}, {"h": 5, "t": "You can't live on court orders", "c": "A less festive take from the Clark thread: temporary orders will not stretch across a whole season, and almost all of the SEC schedule is still ahead.", "src": "TigerDroppings, Clark order thread, Dec. 18", "u": "https://www.tigerdroppings.com/lsu-basketball/report-lsu-guard-skyy-clark-granted-tro-expected-to-play-friday/126155169/", "r": "Fair point. This order is temporary. The next step is a longer injunction. The Kentucky Supreme Court is also reviewing the first case, and a win there would settle it."}, {"h": 4, "t": "Will the SEC have a problem with this?", "c": "Fans are nervous about picking another fight with the league office two weeks after the settlement.", "src": "TigerDroppings, Clark order thread, Dec. 18", "u": "https://www.tigerdroppings.com/lsu-basketball/report-lsu-guard-skyy-clark-granted-tro-expected-to-play-friday/126155169/", "r": "The SEC fight was over RJ Luis, who had signed pro contracts. Clark's case is about a fifth college season, and his dispute is with the NCAA."}, {"h": 4, "t": "Sweet 16 to Final Four", "c": "The floor keeps moving up. Last week it was Sweet 16 at minimum. Now one fan sees a Final Four as the realistic ceiling.", "src": "TigerDroppings, High Point game thread, Dec. 18", "u": "https://www.tigerdroppings.com/lsu-basketball/no-5-lsu-cruises-past-previously-unbeaten-high-point-113-74/126159524/", "r": "The models disagree. Grantley CBB projects a No. 1 seed. CFB Root has LSU as a No. 3 seed today and gives it a 2.2% shot at the Final Four."}, {"h": 3, "t": "\"Glad we got some pros\"", "c": "Kelvin Sampson's line has become a badge. The same fan marvels that the roster was empty six months ago.", "src": "TigerDroppings, High Point game thread, Dec. 19", "u": "https://www.tigerdroppings.com/lsu-basketball/no-5-lsu-cruises-past-previously-unbeaten-high-point-113-74/126159524/", "r": "The three European pros, Dessert, Ruzic and Niang, had 31 of the 113 points. Transfers Dioubate and Clark had 45."}, {"h": 2, "t": "Much respect to High Point", "c": "The most popular comment after a 39-point win was a compliment: High Point is a good squad.", "src": "TigerDroppings, High Point game thread, Dec. 18", "u": "https://www.tigerdroppings.com/lsu-basketball/no-5-lsu-cruises-past-previously-unbeaten-high-point-113-74/126159524/", "r": "True. The Panthers are 13-1 and sit 66th in Torvik's ratings. The NET grades it as a Quad 2 win."}];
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
{era:"Now",ic:"🔥",sh:"Now",t:"Year One, Again",w:"Updated each Monday",cls:"gold",p:["Picked 14th in the SEC. Beat Gonzaga on a step-back three with 1.5 seconds left. Settled with the SEC to stay in the league, at the cost of a three-game suspension for tPear that starts Dec. 22. Then beat No. 1 Houston by 13 in Houston, LSU's first win over a No. 1 since 2006, and rose to No. 5 in the AP poll. LSU then gave up the ULM win on paper, lost Skyy Clark to a Kentucky court, got him back from a Baton Rouge judge, and beat unbeaten High Point by 39 to reach No. 4. Record on the court: {REC}. Next: three games without tPear on the bench."]}
];
const LORE=[["tPear","TigerDroppings' nickname for Wade. Fans wish him a Pearfect birthday and say he gives a tPear smile."],["#EXTENDtPear","The board's rallying cry during the first stint."],["Strong-ass offer","The wiretap phrase. Under NIL rules, now a legal recruiting pitch."],["Free Will Wade","The PMAC chant of March 2019, aimed at AD Joe Alleva."],["Free Javonte","The other PMAC chant that night, for freshman Javonte Smart, held out of the game."],["Deaf Dome","The PMAC, where students turned the 2019 Vanderbilt game into a \"Free Will Wade\" rally."]];
const ROADLORE=[["Willy the Kid","McNeese's outlaw welcome video"],["Aura","McNeese's boom-box student manager"],["Daycare","his NC State press conference line"]];
const ERAS={home:[["First stint","105-51"],["The return","{REC}"],["All at LSU","{ALL}"]],road:[["Chattanooga","40-25"],["VCU","51-20"],["McNeese","50-9"],["NC State","20-14"]]};
const RECRUITS=[["Reese Alston","PG","6-2","Houston (Second Baptist)","Five-star point guard. First to sign on Nov. 11."],["King Gibson","G","6-5","Greensboro, N.C. (Spire Academy)","Five-star. Rivals ranks him the No. 1 combo guard in the class."],["Xavier Young","C","6-10","Lewisville, Texas (Faith Family Academy)","Five-star big man. Reclassified from 2028 to join a year early. Averaged 10.4 points and 7.8 rebounds on the UAA circuit."]];
/* Weekly scouting for each opponent in the coming week. Refresh every Monday. players: tap a row to expand. Only sourced numbers. */
const SCOUT=[
{o:"Louisiana",rec:"4-8 (1-1 Sun Belt)",conf:"Sun Belt",coach:"Quannas White",c1:"#CE181E",c2:"#FFFFFF",
 team:[["Points per game","64.0"],["Allowed per game","62.8"],["Steals per game","9.8"],["Torvik T-Rank","No. 259"],["Torvik-based projection","LSU 82-58"],["LSU win chance","99%"]],
 lineupLabel:"Players to know",
 players:[
  {n:"14",name:"Jamyron Keller",pos:"G",cl:"Jr.",from:"6-3 · St. Matthews, S.C.",line:"15.9 pts",st:[["Assists","2.5"],["Steals","1.5"],["FG%","42.3"],["3P%","40.8"],["FT%","70.6"]],note:"The offense runs through him. He has led or shared the team lead in scoring in most of their games, with a high of 26."},
  {n:"1",name:"Trent Middleton Jr.",pos:"G",cl:"Sr.",from:"6-3 · Philadelphia",line:"10.8 pts",st:[["Rebounds","2.8"],["Assists","1.5"],["3P%","38.2"],["FT%","78.9"]],note:"Has played 8 games. The second scoring option."},
  {n:"9",name:"Deion Ware",pos:"G",cl:"So.",from:"6-4 · New Orleans",line:"9.9 pts",st:[["Steals","1.4"],["FG%","47.7"],["3P%","44.4"]],note:"Their best shooter. Had 21 points and 7 rebounds in the win at Tulane on Dec. 6."},
  {n:"6",name:"De'Vion Lavergne",pos:"G",cl:"Jr.",from:"6-3 · Melville, La.",line:"6.9 pts",st:[["Minutes","28.8"],["Assists","2.2"],["Rebounds","2.8"],["3P%","26.0"]],note:"Has played all 12 games. Hit 3 of 4 threes against ULM."},
  {n:"2",name:"Todd Jones Jr.",pos:"F",cl:"Jr.",from:"6-9 · Boothville, La.",line:"6.8 pts",st:[["Rebounds","6.0"],["Blocks","1.1"],["FG%","61.8"]],note:"The rim protector. Blocked 4 shots against ULM."}
 ],
 bench:"No. 11 Dani Pounds (F, 6-8): 5.1 rebounds a game. No. 56 Mikhail Dulkay (F, 6-10): 10 rebounds against ULM. No. 4 Isaiah Wilks (G, 5-9): 8.6 points and 3.0 assists, with 15 points and 5 steals against Marshall.",
 keys:["First game without tPear. As of Monday, LSU had not said who will coach.","Expect a slow game. Louisiana allows 62.8 points a game but scores only 64.0.","Speed them up. The Cajuns turn it over 15.0 times a game. LSU just turned 19 High Point turnovers into 36 points."],
 src:"ESPN stats, roster and schedule (12 games, through Dec. 19); AP recap of the Marshall game; Torvik ratings (Dec. 21)"}
];

/* Games. Completed: s=[LSU,Opp]; box rows are FG,FGA,3P,3PA,FT,FTA,ORB,TRB,AST,STL,BLK,TOV,PF (Sports-Reference). Upcoming: wp = Torvik win chance, pj = Torvik projected score. */
const G=[
{d:"Nov. 3",t:"2026-11-03T19:00:00-06:00",o:"LSU New Orleans",l:"H",tv:"SECN+",s:[100,57],lsu:[39,76,7,28,15,20,14,49,24,11,6,11,24],opp:[15,61,4,29,23,38,12,35,4,7,4,15,18],top:["Donovan Dent: 19 points, 10 assists, 0 turnovers","Saliou Niang: 14 points, 14 rebounds, 6 steals","Six Tigers in double figures"],rec:"Wade's return. The press held UNO to 18.5% shooting in the first half, and LSU scored 60 points in the paint."},
{d:"Nov. 6",t:"2026-11-06T19:00:00-06:00",o:"Texas Southern",l:"H",tv:"SECN+",s:[92,51],lsu:[36,63,5,22,15,25,12,46,23,10,8,14,18],opp:[14,59,7,24,16,23,7,25,7,12,2,13,18],top:["Abdi Bashir Jr. carried the outside shooting; the rest of the team went 1 of 13 from three","LSU shot 57.6% in the second half"],rec:"Wade called the offense \"pedestrian\" after 14 turnovers and a 14% first half from three."},
{d:"Nov. 9",t:"2026-11-09T19:00:00-06:00",o:"Louisiana Tech",l:"H",tv:"SECN+",s:[90,50],lsu:[31,55,8,24,20,29,7,30,21,16,5,12,15],opp:[18,57,2,16,12,19,14,29,4,6,1,22,21],top:["16 steals; Louisiana Tech turned it over 22 times"],rec:"The third straight 40-point win. Wade still flagged defensive rebounding: 62% against a 70% target."},
{d:"Nov. 14",t:"2026-11-14T15:00:00-06:00",o:"at No. 14 Gonzaga",l:"A",tv:"",s:[81,80],big:1,lsu:[28,65,12,26,13,18,15,40,15,3,8,12,16],opp:[33,74,5,17,9,14,16,39,14,8,4,7,19],top:["Donovan Dent: 23 points, 10 assists, game-winning step-back three with 1.5 seconds left","Abdi Bashir Jr.: 15 points, 5 threes","Skyy Clark: 14 points","Michael Ruzic: 12 points, 12 rebounds (7 offensive)"],rec:"LSU trailed by 13 with eight minutes left, then closed on a 10-1 run in Spokane. First win over a ranked team in 15 tries."},
{d:"Nov. 18",t:"2026-11-18T19:00:00-06:00",o:"UL Monroe",l:"H",tv:"SECN+",s:[79,67],lsu:[25,60,7,27,22,27,12,39,16,7,6,15,16],opp:[24,60,7,24,12,18,9,32,9,10,3,13,17],top:["Skyy Clark: 17 points","Mo Dioubate: 16 points, 8 rebounds","Abdi Bashir Jr.: 14 points","RJ Luis Jr.: 11 points, 9 rebounds in his only game","Donovan Dent: 8 points, 10 assists"],rec:"Trailed by three at halftime. LSU won second-chance points 19 to 7 despite 7 of 27 shooting from three. LSU vacated this win in December under its SEC settlement, because RJ Luis played. Officially it is neither a win nor a loss. It stays on this page because it was played."},
{d:"Nov. 21",t:"2026-11-21T12:00:00-06:00",o:"Queens",l:"H",tv:"",s:[106,75],lsu:[37,58,12,23,20,26,7,28,25,8,10,10,17],opp:[25,63,9,24,16,21,12,25,13,8,0,12,20],top:["Donovan Dent: 20 points","Six Tigers in double figures"],rec:"A noon tip before the football game at Tennessee. LSU's best shooting day: 63.8% from the field."},
{d:"Nov. 25",t:"2026-11-25T14:00:00-06:00",o:"vs Arizona State",l:"N",tv:"CBSSN",s:[94,92],ot:"2OT",big:1,lsu:[30,73,11,27,23,27,7,33,16,5,5,9,19],opp:[32,69,10,31,18,25,7,37,18,5,6,14,19],top:["Donovan Dent: 20 points, 12 assists","Michael Ruzic: 17 points, 11 rebounds off the bench","Bench: 35 points"],rec:"Acrisure Series, Palm Desert. LSU trailed by 12 in the second half and won in double overtime."},
{d:"Nov. 26",t:"2026-11-26T19:00:00-06:00",o:"vs SMU",l:"N",tv:"CBSSN",s:[95,86],ot:"OT",big:1,lsu:[28,56,8,20,31,40,5,28,15,11,7,14,20],opp:[29,62,10,23,18,22,6,28,22,3,2,17,25],top:["Mo Dioubate: career-high 28 points, 10 rebounds, 16 of 20 free throws","Donovan Dent: 20 points, 9 assists, 3 steals","Skyy Clark: 19 points, 5 straight to open overtime"],rec:"SMU led 34-20 late in the first half. LSU closed the half 16-4 and won in overtime the day after the Arizona State game."},
{d:"Dec. 1",t:"2026-12-01T20:00:00-06:00",o:"Wake Forest",l:"H",tv:"SEC Network",n:"SEC/ACC Challenge",s:[84,80],big:1,lsu:[28,53,8,20,20,28,4,26,17,9,7,7,18],opp:[28,56,9,18,15,20,8,34,13,4,3,12,20],top:["Donovan Dent: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point","Skyy Clark: 16 points, 4 threes","Divine Ugochukwu: 13 points, 3 of 4 from three, including the go-ahead three with 30 seconds left","Mo Dioubate: 12 points, 8 rebounds"],rec:"SEC/ACC Challenge at the PMAC. LSU led 72-56 with 6:13 left, then Wake Forest went on a 20-4 run and took an 80-79 lead with 41 seconds left. Ugochukwu answered with a three. Wade: \"We relaxed a little bit when we got up 15 points in the first half and relaxed again when we got up 16 in the second half.\""},
{d:"Sat. Dec. 5",t:"2026-12-05T13:00:00-06:00",o:"Hofstra",l:"H",tv:"SECN+",s:[86,63],lsu:[29,51,5,14,23,29,10,29,11,5,1,10,12],opp:[26,57,5,20,6,11,12,29,10,6,2,15,19],top:["Saliou Niang: season-high 18 points on 7 of 9 shooting, 5 rebounds","Brice Dessert: 11 points, 13 rebounds (6 offensive), his first double-double of the season","Donovan Dent: 13 points, 3 assists, a fadeaway at the halftime buzzer","Mo Dioubate: 13 points, 4 rebounds","Abdi Bashir Jr.: 12 points, 4 threes"],rec:"A 20-3 run to close the first half, capped by Dent's buzzer-beater, made it 44-23 at the break. Six Tigers scored in double figures, LSU won the paint 44-24, made 23 of 29 free throws and committed only 10 turnovers. Wade: \"I thought Saliou was outstanding.\""},
{d:"Sun. Dec. 13",t:"2026-12-13T14:30:00-06:00",o:"vs No. 1 Houston",l:"N",tv:"ESPN",n:"Toyota Center, Houston",big:1,s:[76,63],lsu:[27,46,3,8,19,29,7,26,13,9,3,10,16],opp:[26,55,1,12,10,13,12,31,8,5,5,12,18],top:["Brice Dessert: 18 points on 7 of 10 shooting","Michael Ruzic: 16 points on 6 of 8, 4 rebounds, 3 assists","Mo Dioubate: 16 points, 8 of 11 at the line, 5 rebounds","Donovan Dent: 13 points, 6 assists"],rec:"Houston led 35-34 at the half. LSU took over after it: 42-28 in the second half on 14 of 20 shooting, with a 20-4 run that turned 54-51 into 74-55. LSU won the paint 42-30 and Houston made 1 of 12 threes. It is LSU's first win over a No. 1 team since 2006. Wade: \"Luckily, we had the week off, so we're able to work on playing with the two bigs together.\""},
{d:"Fri. Dec. 18",t:"2026-12-18T19:00:00-06:00",o:"High Point",l:"H",tv:"SECN+",n:"Battle of unbeatens",big:1,s:[113,74],lsu:[42,67,10,16,19,22,12,43,20,14,9,14,14],opp:[26,69,8,26,14,19,16,29,13,8,5,19,18],top:["Mo Dioubate: 23 points on 9 of 10 shooting, 10 rebounds (5 offensive)","Skyy Clark: season-high 22 points, 4 threes, 5 steals, 4 assists","Abdi Bashir Jr.: 18 points off the bench, 6 of 9 from three","Saliou Niang: 13 points on 5 of 6, 6 rebounds, 4 steals","Brice Dessert: 12 points, 8 rebounds","Donovan Dent: 11 points, 8 assists"],rec:"High Point came in 13-0. Clark, cleared by a Baton Rouge judge about two hours before tip, had 11 points in the first six minutes. LSU led 54-39 at the half and by as many as 39. The Tigers shot 62.7%, won the paint 60-34 and turned 19 turnovers into 36 points. It is the most points in Wade's six seasons at LSU."},
{d:"Tue. Dec. 22",t:"2026-12-22T17:00:00-06:00",o:"Louisiana",l:"H",tv:"SEC Network",n:"Wade suspended (1 of 3)",wp:99,pj:[82,58]},
{d:"Mon. Dec. 28",t:"2026-12-28T19:00:00-06:00",o:"Washington State",l:"H",tv:"SECN+",wp:97,pj:[87,67]},
{d:"Sat. Jan. 2",t:"2027-01-02T14:30:00-06:00",o:"South Carolina",l:"H",tv:"SEC Network",sec:1,n:"SEC opener · Wade suspended (2 of 3)",big:1,wp:85,pj:[81,69]},
{d:"Tue. Jan. 5",t:"2027-01-05T18:00:00-06:00",o:"at Alabama",l:"A",tv:"SEC Network",sec:1,n:"Wade suspended (3 of 3)",wp:51,pj:[89,89]},
{d:"Sat. Jan. 9",t:"2027-01-09T19:30:00-06:00",o:"Tennessee",l:"H",tv:"SEC Network",sec:1,big:1,wp:68,pj:[78,73]},
{d:"Wed. Jan. 13",t:"2027-01-13T18:00:00-06:00",o:"at Kentucky",l:"A",tv:"SEC Network",sec:1,n:"Rupp Arena",big:1,wp:54,pj:[80,79]},
{d:"Sat. Jan. 16",t:"2027-01-16T17:00:00-06:00",o:"at Texas A&M",l:"A",tv:"SEC Network",sec:1,wp:52,pj:[88,87]},
{d:"Tue. Jan. 19",t:"2027-01-19T20:00:00-06:00",o:"Texas",l:"H",tv:"SEC Network",sec:1,wp:60,pj:[82,80]},
{d:"Sat. Jan. 23",t:"2027-01-23T14:30:00-06:00",o:"Auburn",l:"H",tv:"SEC Network",sec:1,big:1,wp:70,pj:[81,75]},
{d:"Tue. Jan. 26",t:"2027-01-26T20:00:00-06:00",o:"at Arkansas",l:"A",tv:"SEC Network",sec:1,wp:52,pj:[79,79]},
{d:"Sat. Jan. 30",t:"2027-01-30T14:30:00-06:00",o:"at Georgia",l:"A",tv:"SEC Network",sec:1,wp:61,pj:[81,78]},
{d:"Tue. Feb. 2",t:"2027-02-02T20:00:00-06:00",o:"Vanderbilt",l:"H",tv:"ESPNU",sec:1,wp:52,pj:[79,79]},
{d:"Sat. Feb. 6",t:"2027-02-06T15:00:00-06:00",o:"Ole Miss",l:"H",tv:"ESPN2",sec:1,wp:60,pj:[79,76]},
{d:"Sat. Feb. 13",t:"2027-02-13T12:00:00-06:00",o:"at Oklahoma",l:"A",tv:"SEC Network",sec:1,wp:68,pj:[78,73]},
{d:"Wed. Feb. 17",t:"2027-02-17T19:00:00-06:00",o:"Florida",l:"H",tv:"SEC Network",sec:1,big:1,wp:57,pj:[80,78]},
{d:"Sat. Feb. 20",t:"2027-02-20T17:00:00-06:00",o:"at Mississippi State",l:"A",tv:"SEC Network",sec:1,wp:62,pj:[81,77]},
{d:"Wed. Feb. 24",t:"2027-02-24T18:00:00-06:00",o:"at Auburn",l:"A",tv:"SEC Network",sec:1,wp:48,pj:[78,79]},
{d:"Sat. Feb. 27",t:"2027-02-27T19:30:00-06:00",o:"Texas A&M",l:"H",tv:"SEC Network",sec:1,wp:74,pj:[91,84]},
{d:"Tue. Mar. 2",t:"2027-03-02T20:00:00-06:00",o:"Arkansas",l:"H",tv:"ESPNU",sec:1,wp:74,pj:[83,76]},
{d:"Sat. Mar. 6",t:"2027-03-06T13:00:00-06:00",o:"at Missouri",l:"A",tv:"SEC Network",sec:1,n:"Regular-season finale",wp:61,pj:[81,78]},
{d:"Mar. 10-14",t:"",o:"SEC Tournament",l:"N",tv:"SEC Network, ESPN",n:"Bridgestone Arena, Nashville",big:1}
];

/* This week's writing. Rewrite every Monday: cover title, deck and cards; storylines; rumor lede; stats lede and insights. */
const COPY={
 "cover": {
  "title": "The best night yet",
  "deck": "{REC} on the court and No. 4 in the country. Skyy Clark won in court Friday afternoon, then helped LSU beat unbeaten High Point by 39. Tuesday brings Louisiana and the first game without tPear.",
  "cards": [
   {
    "e": "🏀",
    "t": "Who to watch",
    "p": "Mo Dioubate. He made 9 of 10 shots against High Point for 23 points and 10 rebounds. He is now second on the team at 14.5 a game.",
    "href": "#roster",
    "link": "Full roster"
   },
   {
    "e": "📈",
    "t": "How good are we?",
    "p": "The NET ranks LSU 4th. Torvik ranks the résumé 2nd and the team 24th. One model projects a No. 1 seed.",
    "href": "#stats",
    "link": "The numbers"
   },
   {
    "e": "⚖️",
    "t": "The fine print",
    "p": "Clark can play until a Jan. 5 hearing. The official record is one win lighter than ours, because LSU vacated the ULM game. Wade sits Dec. 22, Jan. 2 and Jan. 5.",
    "href": "#story",
    "link": "Storylines"
   }
  ]
 },
 "story": "<h3 style=\"margin-top:20px\">Clark's wild week</h3>\n  <p>On Tuesday, Dec. 15, a Kentucky appeals court ended the order that let Skyy Clark play a fifth season. On Friday his lawyers filed in Baton Rouge. Judge Eboni Johnson-Rose ruled he would suffer \"irreparable harm\" and barred the NCAA from punishing him for playing. The news came about two hours before tip.</p>\n  <p>Then he had 11 points in the first six minutes. He finished with a season-high 22, four threes and five steals.</p>\n  <div class=\"callout\"><b>What happens next</b>A hearing on Jan. 5, the day LSU plays at Alabama. Until then he can play Louisiana, Washington State and South Carolina. His attorney expects the NCAA to challenge the order sooner. The Kentucky Supreme Court is also reviewing the first case.</div>\n  <h3>113 points</h3>\n  <p>High Point arrived 13-0 with the longest active winning streak in the country. It led 6-5, and then LSU ran off a 14-3 burst. It was 54-39 at the half and never close again.</p>\n  <p>LSU shot 62.7%, made 10 of 16 threes and won the paint 60-34. High Point's 19 turnovers became 36 LSU points. All five starters scored in double figures, and Abdi Bashir Jr. added 18 off the bench on six threes. It is the most points in Wade's six seasons at LSU.</p>\n  <h3>Why some records say one win fewer</h3>\n  <p>LSU vacated its Nov. 18 win over ULM as part of the SEC settlement. RJ Luis, who had signed pro contracts, played 15 minutes in that game. The NCAA accepted it. The game is now neither a win nor a loss. This program counts games as they were played, so our record reads one win higher than LSU's.</p>\n  <h3>A No. 1 seed?</h3>\n  <p>After Friday, the Grantley CBB model moved LSU to its No. 1 seed line, and it now gives LSU 22% odds of finishing there. ESPN's Joe Lunardi moved LSU to a No. 2 seed on Dec. 20, up from a No. 3 on Dec. 15. The caution: 14 of the 20 games left grade as Quad 1 by today's NET.</p>\n  <h3>Three games without tPear</h3>\n  <p>The suspension starts Tuesday against Louisiana and covers South Carolina (Jan. 2) and Alabama (Jan. 5). He coaches Washington State in between. Asked who takes over, Wade said Friday he had not told the team or the staff and would on Sunday. As of Monday, LSU had not named anyone publicly. He has three former head coaches on staff: Rick Stansbury, Johnny Jones and Damon Stoudamire.</p>",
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
  ],
  [
   "Dec. 13",
   "Beats No. 1 Houston 76-63 at the Toyota Center. First win over a No. 1 since 2006. LSU is 11-0."
  ],
  [
   "Dec. 14",
   "Up nine spots to No. 5 in the AP poll, the best ranking in 20 years."
  ],
  [
   "Dec. 15",
   "LSU loses a win and a guard. The ULM game is vacated, and a Kentucky court ends Clark's eligibility."
  ],
  [
   "Dec. 18",
   "A Baton Rouge judge clears Clark before tip. LSU beats unbeaten High Point 113-74."
  ]
 ],
 "rumorLede": "This week's six loudest takes from TigerDroppings, mostly about Clark and how far this team can go. <b>None of this is verified.</b> Ranked by heat, with a reality check under each. Chatter, not news.",
 "statsLede": "LSU scores 91.3 a game and holds opponents to 39.9% shooting. Torvik now ranks the offense 10th and the defense 35th."
};
const INSIGHTS=[["A top-five résumé", "Wins Above Bubble counts how many more wins LSU has than a bubble team would against the same schedule. LSU is at 3.65: 4th in the NCAA's official ranking and 2nd in Torvik's. Its Torvik power rating is 24th."], ["The offense caught up", "Torvik ranks LSU's offense 10th, up from 20th on Dec. 14. Against High Point the Tigers made 42 of 67 shots. Their shooting grade of 70.1% (eFG) is their second best of the season."], ["Bashir is the swing", "He shoots 44% from three on 7.6 attempts a game, and he has made 40 in 12 games. He went 6 of 9 against High Point. The rest of the team shoots 34%."]];
const ADVNOTE="NET, quadrant records and Wins Above Bubble are the NCAA's own, through Dec. 20. They leave out the vacated ULM game. Torvik's numbers are from Dec. 21 and count it. Opponents rebound 31.6% of their misses, so LSU grabs about 68%.";

/* Players: per-game stats from ESPN through Dec. 18, 12 games (g,min,pts,reb,ast,stl,blk,tov,fg,3p,ft) */
const P=[
{n:"3",name:"Donovan Dent",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Riverside, Calif.",prev:"New Mexico, UCLA",role:"Floor general",rot:1,st:[12,34.8,15.5,2.4,8.4,2.4,.9,2.3,.416,.296,.710],
bg:["Starred at Centennial High in Corona and was California Mr. Basketball in 2022.","Mountain West Player of the Year at New Mexico in 2025, averaging 20.4 points and 6.4 assists.","Averaged 13.3 points and 7.6 assists at UCLA in 2025-26, third in the nation in assists.","Planned to retire before a court order gave him a fifth season. Wade compares him to Tremont Waters."],
hl:["Leads the team in points (15.5), assists (8.4) and steals (2.4).","Vs High Point: 11 points, 8 assists.","Vs Wake Forest: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point.","Season opener: 19 points, 10 assists, zero turnovers.","At No. 14 Gonzaga: 23 points, 10 assists, a halftime buzzer-beater and the game-winning step-back three with 1.5 seconds left.","Vs Arizona State: 20 points, 12 assists. Vs SMU: 20 points, 9 assists, 3 steals."],watch:"His shooting. He is at 42% from the field and 30% from three, so his scoring comes from volume and free throws."},
{n:"10",name:"Mo Dioubate",pos:"F",ht:"6-8",cl:"Senior",from:"Queens, N.Y.",prev:"Alabama, Kentucky",role:"Enforcer",rot:1,st:[12,25.0,14.5,6.6,1.1,1.2,1.2,1.1,.656,.300,.688],
bg:["Two seasons at Alabama, with trips to the Final Four and the Elite Eight.","Averaged 8.8 points and 5.5 rebounds at Kentucky in 2025-26.","Wade's first transfer commitment after returning to LSU."],
hl:["Vs High Point: 23 points on 9 of 10 shooting and 10 rebounds, 5 offensive.","Second on the team in scoring at 14.5 a game on 66% shooting.","At No. 1 Houston: 16 points, 8 of 11 at the line.","Career-high 28 points and 10 rebounds vs SMU, 16 of 20 at the line.","16 points and 8 rebounds vs ULM; 7 offensive rebounds at Gonzaga."],watch:"Late fouls. His foul on SMU's final possession sent that game to overtime."},
{n:"32",name:"Michael Ruzic",pos:"C",ht:"7-0",cl:"Freshman",from:"Zadar, Croatia",prev:"Joventut Badalona (Spain)",role:"Bench big",rot:1,st:[12,23.2,11.9,7.1,1.5,.3,1.7,1.3,.680,.333,.795],
bg:["Born in France to Croatian parents. Named after Michael Jordan and Michael Schumacher.","His father played pro basketball and his mother was a top Croatian volleyball player.","Played three seasons for Joventut in Spain's top league and made the 2026 All-ACB Young Players Team."],
hl:["At No. 1 Houston: 16 points on 6 of 8, including a three in the 7-0 run that put LSU up 10.","Leads the team in rebounds (7.1) and blocks (1.7) while shooting 68% from the field.","12 points and 12 rebounds, 7 offensive, at Gonzaga.","17 points and 11 rebounds off the bench vs Arizona State."],watch:"NBA scouts are watching. He has the highest ceiling on the roster."},
{n:"1",name:"Abdi Bashir Jr.",pos:"G",ht:"6-7",cl:"Senior",from:"Omaha, Neb.",prev:"Monmouth, Kansas State",role:"Sharpshooter",rot:1,st:[12,23.7,11.8,2.1,1.4,.3,.1,.9,.425,.440,.857],
bg:["Led the nation in made threes at Monmouth in 2024-25 and once hit 10 threes for 38 points against Rutgers.","Averaged 13.2 points and shot 44.4% from three at Kansas State in 2025-26.","Wade signed him for his \"elite shooting ability.\""],
hl:["Vs High Point: 18 points off the bench, 6 of 9 from three.","Team's best three-point shooter at 44%, with 40 makes in 12 games.","Vs Hofstra: 12 points on four threes, two of them in the 20-3 run that closed the first half.","Carried the shooting vs Texas Southern when the rest of the team went 1 of 13 from deep.","15 points and five threes at Gonzaga, four of them in the second half."],watch:"The swing factor. Big nights from him decide close games."},
{n:"55",name:"Skyy Clark",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Los Angeles",prev:"Illinois, Louisville, UCLA",role:"Steady guard",rot:1,st:[12,32.5,11.9,2.6,2.1,1.5,.2,1.0,.419,.384,.900],
bg:["Won a national title at Montverde Academy as a high school senior.","Played at Illinois, then averaged a career-high 13.2 points at Louisville.","Two seasons at UCLA beside Dent. Shot 43% from three last season."],
hl:["Vs High Point: season-high 22 points, 4 threes and 5 steals, hours after a judge cleared him.","Lost his eligibility Dec. 15 in a Kentucky appeals court. Got it back Dec. 18 in Baton Rouge.","Has started all 12 games. Shoots 90% at the line.","Vs Hofstra: 11 points, 6 of 7 at the line.","17 points to lead LSU past ULM.","19 points vs SMU after a scoreless first half, with 5 straight to open overtime."],watch:"Jan. 5. A hearing that day decides whether he keeps playing."},
{n:"13",name:"Brice Dessert",pos:"C",ht:"7-0",cl:"5th-year senior",from:"Paris, France",prev:"Strasbourg, Anadolu Efes",role:"Rim protector",rot:1,st:[12,18.9,9.5,4.9,.5,.4,1.1,1.4,.691,null,.588],
bg:["Trained at INSEP, the French national academy, and won youth medals with France.","Played on French national teams with Victor Wembanyama.","Came from EuroLeague club Anadolu Efes with a 7-4 wingspan. One season of college eligibility, then due back at Efes."],
hl:["Vs High Point: 12 points, 8 rebounds, 2 blocks.","At No. 1 Houston: 18 points on 7 of 10 shooting. Sampson: \"you can tell Brice is just a pro.\"","Vs Hofstra: 11 points, 13 rebounds (6 offensive), his first double-double of the season.","Shooting 69% from the field.","He and Ruzic combined for 19 rebounds and 5 blocks against Gonzaga."],watch:"Free throws (59%) and defensive rebounding."},
{n:"7",name:"Saliou Niang",pos:"F",ht:"6-8",cl:"Junior",from:"Born in Dakar, Senegal; raised in Italy",prev:"Fortitudo Bologna, Trento, Virtus Bologna",role:"Point of the press",rot:1,st:[12,23.8,8.2,4.9,2.0,1.8,1.0,2.0,.586,.200,.848],
bg:["Moved to Italy at age 2 and plays for the Italian national team. Averaged 10.2 points at EuroBasket 2025.","Won the 2025 Italian Cup with Trento.","The Cleveland Cavaliers drafted him 58th in 2025 and still hold his NBA rights. He chose LSU to keep developing."],
hl:["Vs Hofstra: season-high 18 points on 7 of 9 shooting.","Vs High Point: 13 points on 5 of 6, 6 rebounds, 4 steals.","Second on the team with 1.8 steals a game.","Season opener: 14 points, 14 rebounds, 6 steals and 5 assists.","Wade compares him to Tari Eason, the 2022 first-round pick from his first LSU run."],watch:"Deflections and steals at the front of the press."},
{n:"99",name:"Divine Ugochukwu",pos:"G",ht:"6-3",cl:"Junior",from:"",prev:"Miami, Michigan State",role:"Combo guard",rot:1,st:[12,20.5,5.8,1.7,.8,1.2,.1,1.3,.561,.389,.889],
bg:["Played at Miami, then Michigan State, where the Spartans went 11-1 in his starts.","Scored 23 against Penn State in 2025-26.","Wade likes that he can play both guard spots."],
hl:["About 20 minutes a game off the bench.","Hit the go-ahead three with 30 seconds left to beat Wake Forest. 13 points, 3 of 4 from three."],watch:"Minutes behind Dent and Clark. He is next in line if Clark's hearing goes badly."},
{n:"18",name:"Gilad Levy",pos:"C",ht:"7-3",cl:"Junior",from:"Israel",prev:"",role:"Tallest Tiger",rot:0,st:[5,2.6,2.4,.8,0.0,0.0,0.0,.4,.714,.333,.5],bg:["One of Wade's international additions and the tallest player on the roster."],hl:[],watch:"Size off the bench."},
{n:"2",name:"Austin Nunez",pos:"G",ht:"6-2",cl:"5th-year senior",from:"San Antonio",prev:"Arizona State, Ole Miss, UTSA",role:"Depth guard",rot:0,st:[1,1.0,2.0,0.0,0.0,0.0,0.0,0.0,1.0,null,null],bg:["A former four-star recruit.","Started 21 games at UTSA last season and averaged 9.8 points."],hl:["Scored his first LSU points in the final minutes against High Point."],watch:"Minutes. High Point was his first appearance of the season."},
{n:"5",name:"Jordan Bender",pos:"F",ht:"6-7",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[4,2.3,.5,.3,0.0,0.0,0.0,0.0,1.0,1.0,null],bg:[],hl:[],watch:""},
{n:"0",name:"Luke Stansbury",pos:"G",ht:"6-3",cl:"Senior",from:"",prev:"",role:"Depth",rot:0,st:[3,1.3,0,.3,0,0,0,0,null,null,null],bg:[],hl:[],watch:""},
{n:"4",name:"Bradley Fife",pos:"G",ht:"5-10",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[3,.7,0,0,.3,0,0,0,null,null,null],bg:[],hl:[],watch:""},
{n:"22",name:"Strake Pearson",pos:"C",ht:"7-0",cl:"Freshman",from:"",prev:"",role:"Depth",rot:0,st:[2,1.0,0,.5,0,0,0,0,null,null,null],bg:[],hl:[],watch:""}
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
const TEAM={lsu:{pts:91.3,fg:52.6,tp:37.6,ft:75.0,reb:34.8,ast:18.0,stl:9.0,blk:6.3,tov:11.5},opp:{pts:69.8,fg:39.9,tp:29.2,ft:69.5,reb:31.1,ast:11.3,stl:6.8,blk:3.1,tov:14.3}};
const KP=[["NET rank","No. 4",""],["Quad 1","3-0",""],["Quad 2","3-0",""],["Quad 3","1-0",""],["Quad 4","4-0",""],["Wins Above Bubble","+3.65","4"]];
const TR=[["T-Rank","No. 24",""],["Adjusted offense","122.9","10"],["Adjusted defense","98.7","35"],["Effective FG%","59.2","9"],["Opponent eFG%","45.1","20"],["Turnover rate","16.2","91"],["Turnovers forced","20.2","62"],["Offensive rebound %","33.9","122"],["Opp. offensive rebound %","31.6","182"],["Free throw rate","44.3","36"],["2-point %","60.7","11"],["Opponent 2-point %","45.8","35"],["3-point %","37.6","39"],["Opponent 3-point %","29.2","33"]];
const MAKE=[["Grantley CBB",99,"Listed as above 99%, with a 22% chance of a No. 1 seed","Dec. 21"],["CFB Root",90.9,"200,000 simulated seasons; 19.8% chance of a top-4 seed","Dec. 21"]];
const ODDS=[{h:"Projected record",v:null,f:"25-7",s:"Torvik, Dec. 21 (24.7 wins on average, 11-7 in the SEC). Grantley CBB says 26-6."},{h:"Win the title",v:4.8,f:"+2000",s:"BetMGM and Caesars, Dec. 21. About a 4.8% implied chance."}];
const PROJ=[["Grantley CBB","No. 1 seed, 22% odds of holding it","Dec. 21"],["ESPN, Joe Lunardi","No. 2 seed","Dec. 20"],["Lunardi, four weeks earlier","No. 7 seed","Nov. 24"],["CFB Root","No. 3 seed, 10th overall","Dec. 21"],["NCAA NET","No. 4 (Quad 1: 3-0)","Dec. 20"]];
const TITLE=[["FanDuel","+1400","Dec. 21"],["Bet365","+1800","Dec. 21"],["BetMGM","+2000","Dec. 21"],["Caesars","+2000","Dec. 21"],["DraftKings","+2800","Dec. 14"]];
const SUPPORT=[["Greg Goldin", "Chief of Staff & Director of Performance"], ["Ronald Dupree", "General Manager"], ["Isaac Stansbury", "Director of Analytics & Scouting"], ["Brady Jones", "Director of Scouting & Video"], ["Nick Flory", "Director of Basketball Operations"], ["Reed Vial", "Exec. Assistant to the Head Coach & External Relations"], ["Marcus Brock", "Strength & Conditioning Coach"], ["Shawn Eddy", "Senior Associate Athletic Trainer"], ["Allison Wade", "Associate Director of Performance Nutrition"], ["Verge Ausberry", "Director of Athletics"], ["Wade Rousse", "President, LSU System"]];
const TERMS=[["Press","Guarding the other team the full length of the court to force turnovers. LSU's identity."],["Trap","Two defenders swarm the ball handler, usually near a sideline or corner."],["The paint","The painted lane under the basket. LSU scores most of its points there."],["Net rating","Points scored minus points allowed per 100 possessions, adjusted for opponent. Torvik publishes it."],["Effective FG%","Field goal percentage with threes counted as 1.5 makes."],["NET","The NCAA's official ranking, used by the selection committee to sort teams and quadrants."],["Quad 1 win","A win over a strong opponent, graded by location. The committee counts these."],["Bracketology","Projecting the NCAA Tournament field before Selection Sunday."],["Opening Round","The 12 games that start the 76-team tournament."],["Transfer portal","How college players change schools. Most of this roster came through it."],["Fifth-year senior","A player in a fifth college season. Dent won his in court; Clark plays on a Louisiana court order that runs to a Jan. 5 hearing."],["PMAC","The Pete Maravich Assembly Center, LSU's home arena since 1972."]];
