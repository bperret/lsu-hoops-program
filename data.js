/* LSU Hoops Gameday Program: everything that changes lives in this file. The page (index.html) never needs editing for a new edition.
   Monday: follow MONDAY.md. Records are derived from G; write {REC} where a record must appear in text. */
const VERSION="5.2.1";
const UPDATED="Dec. 28, 2026";
/* Weekly cadence: one edition every Monday after the AP poll. */
const EDITION={label:"Week of Dec. 28",date:"2026-12-28",next:"2027-01-04",nextLabel:"Mon. Jan. 4",thru:"Dec. 22",statsThru:"Dec. 22",netThru:"Dec. 26",weekEnd:"2027-01-04T00:00:00-06:00"};
const RANK={ap:"No. 4",coach:"No. 6",asof:"AP poll, Dec. 21; Coaches poll, Dec. 28"};
const POLLS=[["Pre","NR","NR"],["Nov. 9","NR","NR"],["Nov. 16","25","25"],["Nov. 23","20","23"],["Nov. 30","17","18"],["Dec. 7","14","16"],["Dec. 14","5","8"],["Dec. 21","4","6"]];
const NEWS=[["Dec. 28", "Still No. 5 in the NET, through games of Dec. 26. LSU is 3-0 in Quad 1 and 3-0 in Quad 2."], ["Dec. 27", "The president could sign the Protect College Sports Act this week, reports say, maybe at a bowl game on New Year's Day. That would settle the fifth seasons of Clark and Dent."], ["Dec. 26", "Dent's 10 assists against Louisiana gave him seven games this season with 10 or more. Busting Brackets says that ties Randy Livingston's LSU record from 1994-95."], ["Dec. 23", "Kentucky's Supreme Court puts Skyy Clark's fifth season back in force while his appeal goes on. It covers more than 30 athletes."], ["Dec. 22", "LSU 83, Louisiana 66. Johnny Jones runs the bench while tPear serves the first game of his suspension. Dioubate has 15 points, 12 rebounds and 5 blocks."], ["Dec. 22", "The NCAA tells schools that players suing for a fifth season will be cleared once the Protect College Sports Act is signed. That covers Clark and Donovan Dent."]];
/* Rumor Mill: real fan-board and social chatter, labeled unverified. Heat 1-5. Never crimes, sexual, drugs, health or family claims about real people; never invent. */
const RUMORS=[{"h": 5, "t": "Around here we say 13-0", "c": "The top reply under the Louisiana story corrected the writer: \"We say 13-0 around these parts, Staff Reporter.\"", "src": "TigerDroppings, Louisiana game thread, Dec. 22", "u": "https://www.tigerdroppings.com/lsu-basketball/no-4-lsu-pulls-away-from-ul-lafayette-to-remain-unbeaten/126200556/", "r": "So do we, because that is what happened on the court. The official count is one lower, since LSU vacated the ULM win."}, {"h": 5, "t": "Why is Houston ranked higher?", "c": "The question got 41 upvotes under the AP poll story. Another fan pointed out that LSU won by double digits \"in their own city.\"", "src": "TigerDroppings, AP poll thread, Dec. 21", "u": "https://www.tigerdroppings.com/lsu-basketball/lsu-climbs-the-rankings-receives-first-place-votes-in-ap-poll/126187741/", "r": "LSU did win 76-63 in Houston on Dec. 13, and it is Houston's only loss. The gap in the poll is 31 points. The NET likes Houston more too: 2nd, with LSU 5th."}, {"h": 4, "t": "Give each assistant a game", "c": "Who sits in tPear's chair for the first two SEC games? \"I'm thinking each of them will get a game,\" one fan guessed. Others want Rick Stansbury.", "src": "TigerDroppings, Tiger Rant, Dec. 23", "u": "https://www.tigerdroppings.com/rant/lsu-sports/will-johnny-hc-the-next-2-games/126204960/", "r": "LSU has not said. Jones told reporters he would check with Wade after Christmas."}, {"h": 4, "t": "Welcome back, Johnny", "c": "Fans were glad to see Johnny Jones in charge again. One called him \"a class act.\"", "src": "TigerDroppings, Jones press conference thread, Dec. 22 and 23", "u": "https://www.tigerdroppings.com/lsu-basketball/video-johnny-jones-postgame-press-conference-after-the-ul-lafayette-win/126201742/", "r": "A better night than his last one in the job. LSU fired him in March 2017 and hired Wade to replace him. Wade hired him back in April."}, {"h": 3, "t": "Sit out Washington State instead", "c": "One fan wanted tPear to skip a 6-9 team, not an SEC game. The board voted him down hard. The most popular answer: \"The better question is why did we agree.\"", "src": "TigerDroppings, Tiger Rant, Dec. 23", "u": "https://www.tigerdroppings.com/rant/lsu-sports/lsu-v-washington-state-mbb-game/126207032/", "r": "The three games were part of the deal with the SEC: Louisiana, South Carolina and Alabama. Washington State was never one of them."}, {"h": 2, "t": "Sweet 16 lock with that bracket", "c": "A fan liked the path in ESPN's latest bracket. The next reply: \"Way too early.\"", "src": "TigerDroppings, bracketology thread, Dec. 22", "u": "https://www.tigerdroppings.com/lsu-basketball/lsu-earns-high-seed-in-espns-latest-bracketology/126195089/", "r": "Joe Lunardi has LSU as a No. 2 seed that opens against Kent State. All 18 SEC games are still to play."}];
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
{era:"Act VI",ic:"🐯",sh:"Return",t:"The Return",w:"March 26, 2026",cls:"gold",p:["LSU fired McMahon and rehired tPear on a reported seven-year deal. \"This is our chance to come home,\" he said.","No NCAA penalties left, and as CBS Sports put it, NIL money to make strong-ass offers legally."],r:[["2026-27","LSU","{REC}","In progress. Johnny Jones coached the Dec. 22 win"]],q:["Just accept tPear is back and enjoy the ride.","TigerDroppings poster, March 2026"]},
{era:"Now",ic:"🔥",sh:"Now",t:"Year One, Again",w:"Updated each Monday",cls:"gold",p:["Picked 14th in the SEC. Beat Gonzaga on a step-back three with 1.5 seconds left. Settled with the SEC at the cost of a vacated win and a three-game suspension. Beat No. 1 Houston by 13 in Houston and unbeaten High Point by 39, and rose to No. 4.","On Dec. 22 tPear sat out the first of the three games. His stand-in was Johnny Jones, the man he replaced in 2017. LSU trailed by eight, then won by 17. Record on the court: {REC}. He is back on the bench Dec. 28 for Washington State, then misses South Carolina and Alabama."]}
];
const LORE=[["tPear","TigerDroppings' nickname for Wade. Fans wish him a Pearfect birthday and say he gives a tPear smile."],["#EXTENDtPear","The board's rallying cry during the first stint."],["Strong-ass offer","The wiretap phrase. Under NIL rules, now a legal recruiting pitch."],["Free Will Wade","The PMAC chant of March 2019, aimed at AD Joe Alleva."],["Free Javonte","The other PMAC chant that night, for freshman Javonte Smart, held out of the game."],["Deaf Dome","The PMAC, where students turned the 2019 Vanderbilt game into a \"Free Will Wade\" rally."]];
const ROADLORE=[["Willy the Kid","McNeese's outlaw welcome video"],["Aura","McNeese's boom-box student manager"],["Daycare","his NC State press conference line"]];
const ERAS={home:[["First stint","105-51"],["The return","{REC}"],["All at LSU","{ALL}"]],road:[["Chattanooga","40-25"],["VCU","51-20"],["McNeese","50-9"],["NC State","20-14"]]};
const RECRUITS=[["Reese Alston","PG","6-2","Houston (Second Baptist)","Five-star point guard. First to sign on Nov. 11."],["King Gibson","G","6-5","Greensboro, N.C. (Spire Academy)","Five-star. Rivals ranks him the No. 1 combo guard in the class."],["Xavier Young","C","6-10","Lewisville, Texas (Faith Family Academy)","Five-star big man. Reclassified from 2028 to join a year early. Averaged 10.4 points and 7.8 rebounds on the UAA circuit."]];
/* Weekly scouting for each opponent in the coming week. Refresh every Monday. players: tap a row to expand. Only sourced numbers. */
const SCOUT=[
 {
  "o": "Washington State",
  "rec": "6-9",
  "conf": "Pac-12",
  "coach": "David Riley",
  "c1": "#981E32",
  "c2": "#FFFFFF",
  "team": [
   [
    "Points per game",
    "74.3"
   ],
   [
    "Turnovers per game",
    "15.5"
   ],
   [
    "Three-point %",
    "31.4"
   ],
   [
    "Torvik T-Rank",
    "No. 153"
   ],
   [
    "Torvik-based projection",
    "LSU 86-67"
   ],
   [
    "LSU win chance",
    "96%"
   ]
  ],
  "lineupLabel": "Players to know",
  "players": [
   {
    "n": "3",
    "name": "Jaylen Harrell",
    "pos": "G",
    "cl": "R-Fr.",
    "from": "6-5 · Boston",
    "line": "11.7 pts",
    "st": [
     [
      "Rebounds",
      "3.1"
     ],
     [
      "Steals",
      "1.5"
     ],
     [
      "FG%",
      "48.1"
     ],
     [
      "3P%",
      "32.4"
     ],
     [
      "FT%",
      "93.5"
     ]
    ],
    "note": "The leading scorer. Transferred from Providence. Almost never misses at the line."
   },
   {
    "n": "7",
    "name": "Lazerek Houston",
    "pos": "G",
    "cl": "So.",
    "from": "5-10 · Lincoln, Neb.",
    "line": "10.3 pts",
    "st": [
     [
      "Assists",
      "4.0"
     ],
     [
      "FG%",
      "40.0"
     ],
     [
      "3P%",
      "34.7"
     ],
     [
      "FT%",
      "83.7"
     ]
    ],
    "note": "The point guard and the shortest Cougar. LSU's press will come at him first."
   },
   {
    "n": "33",
    "name": "Jamari Phillips",
    "pos": "G",
    "cl": "Jr.",
    "from": "6-4 · Oakland, Calif.",
    "line": "10.0 pts",
    "st": [
     [
      "Rebounds",
      "3.0"
     ],
     [
      "Steals",
      "1.2"
     ],
     [
      "3P%",
      "31.8"
     ]
    ],
    "note": "Led them with 16 points in the win over Eastern Washington on Dec. 22."
   },
   {
    "n": "0",
    "name": "Ronnie Harrison Jr.",
    "pos": "F",
    "cl": "Sr.",
    "from": "6-8 · Forney, Texas",
    "line": "10.0 pts",
    "st": [
     [
      "Rebounds",
      "6.7"
     ],
     [
      "Assists",
      "1.8"
     ],
     [
      "FG%",
      "40.0"
     ],
     [
      "FT%",
      "82.1"
     ]
    ],
    "note": "The top rebounder. Had 11 against Eastern Washington."
   },
   {
    "n": "10",
    "name": "Sebastian Akins",
    "pos": "G",
    "cl": "Jr.",
    "from": "6-3 · Concord, N.C.",
    "line": "8.7 pts",
    "st": [
     [
      "Assists",
      "2.9"
     ],
     [
      "Steals",
      "1.3"
     ],
     [
      "FT%",
      "90.5"
     ]
    ],
    "note": "A second ball handler who came from Wake Forest."
   }
  ],
  "bench": "No. 24 Dominik Robinson (F, 6-10): 5.5 points on 56.5% shooting. No. 2 Tyler Kropp (F, 6-10): 6.2 points and 3.7 rebounds.",
  "keys": [
   "tPear is back on the bench. This is his only game in a stretch of four.",
   "The last game before the SEC. LSU has won every home game this season.",
   "Ball security. The Cougars turn it over 15.5 times a game, and LSU only forced 4 against Louisiana."
  ],
  "src": "ESPN stats (15 games); WSU Athletics roster; Spokesman-Review recap, Dec. 22; Torvik ratings (Dec. 28)"
 },
 {
  "o": "South Carolina",
  "rec": "11-2",
  "conf": "SEC",
  "coach": "Lamont Paris",
  "c1": "#73000A",
  "c2": "#FFFFFF",
  "team": [
   [
    "Points per game",
    "75.8"
   ],
   [
    "Rebounds per game",
    "34.6"
   ],
   [
    "Free throw %",
    "76.4"
   ],
   [
    "Torvik T-Rank",
    "No. 77"
   ],
   [
    "Torvik-based projection",
    "LSU 81-71"
   ],
   [
    "LSU win chance",
    "83%"
   ]
  ],
  "lineupLabel": "Players to know",
  "players": [
   {
    "n": "1",
    "name": "Marcus Johnson",
    "pos": "G",
    "cl": "Fr.",
    "from": "6-2 · Cleveland",
    "line": "14.6 pts",
    "st": [
     [
      "Assists",
      "2.5"
     ],
     [
      "Steals",
      "1.3"
     ],
     [
      "FG%",
      "49.2"
     ],
     [
      "3P%",
      "38.5"
     ]
    ],
    "note": "A freshman who already leads the team in scoring. Three 20-point games."
   },
   {
    "n": "21",
    "name": "Juan Fernández",
    "pos": "F",
    "cl": "5th yr.",
    "from": "6-11 · Santa Fe, Argentina",
    "line": "12.8 pts",
    "st": [
     [
      "Rebounds",
      "6.8"
     ],
     [
      "Blocks",
      "1.5"
     ],
     [
      "Assists",
      "2.0"
     ],
     [
      "FG%",
      "49.1"
     ]
    ],
    "note": "Top rebounder and shot blocker, and he can pass."
   },
   {
    "n": "32",
    "name": "Aleksas Bieliauskas",
    "pos": "F",
    "cl": "So.",
    "from": "6-11 · Kaunas, Lithuania",
    "line": "11.8 pts",
    "st": [
     [
      "Rebounds",
      "6.5"
     ],
     [
      "FG%",
      "52.2"
     ],
     [
      "3P%",
      "47.1"
     ]
    ],
    "note": "A 6-11 forward who makes 47% of his threes. He pulls big men away from the rim."
   },
   {
    "n": "8",
    "name": "Kory Mincy",
    "pos": "G",
    "cl": "Sr.",
    "from": "6-1 · Atlanta",
    "line": "10.2 pts",
    "st": [
     [
      "Assists",
      "3.4"
     ],
     [
      "3P%",
      "33.3"
     ],
     [
      "FT%",
      "85.1"
     ]
    ],
    "note": "Runs the offense. Had nine assists on Dec. 22."
   },
   {
    "n": "7",
    "name": "Jakub Necas",
    "pos": "F",
    "cl": "Sr.",
    "from": "6-10 · Blansko, Czech Republic",
    "line": "9.5 pts",
    "st": [
     [
      "Rebounds",
      "4.2"
     ],
     [
      "FG%",
      "46.4"
     ],
     [
      "FT%",
      "88.1"
     ]
    ],
    "note": "The third big man, so the front line never gets small."
   }
  ],
  "bench": "No. 23 Camden Heide (F, 6-7): 39.0% from three, with 20 points against N.C. Central. No. 25 Davion Hannah (G, 6-6): 4.8 points.",
  "keys": [
   "The SEC opener, without tPear. LSU has not named the acting coach.",
   "Guard the big men at the arc. LSU's last opponent made 12 threes.",
   "They play S.C. State on Dec. 29 first, so these numbers will move a little."
  ],
  "src": "ESPN stats (13 games); South Carolina Athletics roster and recap, Dec. 22; Torvik ratings (Dec. 28)"
 }
];


/* Games. Completed: s=[LSU,Opp]; box rows are FG,FGA,3P,3PA,FT,FTA,ORB,TRB,AST,STL,BLK,TOV,PF (Sports-Reference). Upcoming: wp = Torvik win chance, pj = Torvik projected score. */
const G=[
{d:"Nov. 3",t:"2026-11-03T19:00:00-06:00",o:"LSU New Orleans",l:"H",tv:"SECN+",s:[100,57],lsu:[39,76,7,28,15,20,14,49,24,11,6,11,24],opp:[15,61,4,29,23,38,12,35,4,7,4,15,18],top:["Donovan Dent: 19 points, 10 assists, 0 turnovers","Saliou Niang: 14 points, 14 rebounds, 6 steals","Six Tigers in double figures"],rec:"Wade's return. The press held UNO to 18.5% shooting in the first half, and LSU scored 60 points in the paint."},
{d:"Nov. 6",t:"2026-11-06T19:00:00-06:00",o:"Texas Southern",l:"H",tv:"SECN+",s:[92,51],lsu:[36,63,5,22,15,25,12,46,23,10,8,14,18],opp:[14,59,7,24,16,23,7,25,7,12,2,13,18],top:["Abdi Bashir Jr. carried the outside shooting; the rest of the team went 1 of 13 from three","LSU shot 57.6% in the second half"],rec:"Wade called the offense \"pedestrian\" after 14 turnovers and a 14% first half from three."},
{d:"Nov. 9",t:"2026-11-09T19:00:00-06:00",o:"Louisiana Tech",l:"H",tv:"SECN+",s:[90,50],lsu:[31,55,8,24,20,29,7,30,21,16,5,12,15],opp:[18,57,2,16,12,19,14,29,4,6,1,22,21],top:["16 steals; Louisiana Tech turned it over 22 times"],rec:"The third straight 40-point win. Wade still flagged defensive rebounding: 62% against a 70% target."},
{d:"Nov. 14",t:"2026-11-14T15:00:00-06:00",o:"at No. 14 Gonzaga",l:"A",tv:"",s:[81,80],big:1,lsu:[28,65,12,26,13,18,15,40,15,3,8,12,16],opp:[33,74,5,17,9,14,16,39,14,8,4,7,19],top:["Donovan Dent: 23 points, 10 assists, game-winning step-back three with 1.5 seconds left","Abdi Bashir Jr.: 15 points, 5 threes","Skyy Clark: 14 points","Michael Ruzic: 12 points, 12 rebounds (7 offensive)"],rec:"LSU trailed by 13 with eight minutes left, then closed on a 10-1 run in Spokane. First win over a ranked team in 15 tries."},
{d:"Nov. 18",t:"2026-11-18T19:00:00-06:00",o:"UL Monroe",l:"H",vac:1,tv:"SECN+",s:[79,67],lsu:[25,60,7,27,22,27,12,39,16,7,6,15,16],opp:[24,60,7,24,12,18,9,32,9,10,3,13,17],top:["Skyy Clark: 17 points","Mo Dioubate: 16 points, 8 rebounds","Abdi Bashir Jr.: 14 points","RJ Luis Jr.: 11 points, 9 rebounds in his only game","Donovan Dent: 8 points, 10 assists"],rec:"Trailed by three at halftime. LSU won second-chance points 19 to 7 despite 7 of 27 shooting from three. LSU vacated this win in December under its SEC settlement, because RJ Luis played. Officially it is neither a win nor a loss. It stays on this page because it was played."},
{d:"Nov. 21",t:"2026-11-21T12:00:00-06:00",o:"Queens",l:"H",tv:"",s:[106,75],lsu:[37,58,12,23,20,26,7,28,25,8,10,10,17],opp:[25,63,9,24,16,21,12,25,13,8,0,12,20],top:["Donovan Dent: 20 points","Six Tigers in double figures"],rec:"A noon tip before the football game at Tennessee. LSU shot 63.8% from the field."},
{d:"Nov. 25",t:"2026-11-25T14:00:00-06:00",o:"vs Arizona State",l:"N",tv:"CBSSN",s:[94,92],ot:"2OT",big:1,lsu:[30,73,11,27,23,27,7,33,16,5,5,9,19],opp:[32,69,10,31,18,25,7,37,18,5,6,14,19],top:["Donovan Dent: 20 points, 12 assists","Michael Ruzic: 17 points, 11 rebounds off the bench","Bench: 35 points"],rec:"Acrisure Series, Palm Desert. LSU trailed by 12 in the second half and won in double overtime."},
{d:"Nov. 26",t:"2026-11-26T19:00:00-06:00",o:"vs SMU",l:"N",tv:"CBSSN",s:[95,86],ot:"OT",big:1,lsu:[28,56,8,20,31,40,5,28,15,11,7,14,20],opp:[29,62,10,23,18,22,6,28,22,3,2,17,25],top:["Mo Dioubate: career-high 28 points, 10 rebounds, 16 of 20 free throws","Donovan Dent: 20 points, 9 assists, 3 steals","Skyy Clark: 19 points, 5 straight to open overtime"],rec:"SMU led 34-20 late in the first half. LSU closed the half 16-4 and won in overtime the day after the Arizona State game."},
{d:"Dec. 1",t:"2026-12-01T20:00:00-06:00",o:"Wake Forest",l:"H",tv:"SEC Network",n:"SEC/ACC Challenge",s:[84,80],big:1,lsu:[28,53,8,20,20,28,4,26,17,9,7,7,18],opp:[28,56,9,18,15,20,8,34,13,4,3,12,20],top:["Donovan Dent: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point","Skyy Clark: 16 points, 4 threes","Divine Ugochukwu: 13 points, 3 of 4 from three, including the go-ahead three with 30 seconds left","Mo Dioubate: 12 points, 8 rebounds"],rec:"SEC/ACC Challenge at the PMAC. LSU led 72-56 with 6:13 left, then Wake Forest went on a 20-4 run and took an 80-79 lead with 41 seconds left. Ugochukwu answered with a three. Wade: \"We relaxed a little bit when we got up 15 points in the first half and relaxed again when we got up 16 in the second half.\""},
{d:"Sat. Dec. 5",t:"2026-12-05T13:00:00-06:00",o:"Hofstra",l:"H",tv:"SECN+",s:[86,63],lsu:[29,51,5,14,23,29,10,29,11,5,1,10,12],opp:[26,57,5,20,6,11,12,29,10,6,2,15,19],top:["Saliou Niang: season-high 18 points on 7 of 9 shooting, 5 rebounds","Brice Dessert: 11 points, 13 rebounds (6 offensive), his first double-double of the season","Donovan Dent: 13 points, 3 assists, a fadeaway at the halftime buzzer","Mo Dioubate: 13 points, 4 rebounds","Abdi Bashir Jr.: 12 points, 4 threes"],rec:"A 20-3 run to close the first half, capped by Dent's buzzer-beater, made it 44-23 at the break. Six Tigers scored in double figures, LSU won the paint 44-24, made 23 of 29 free throws and committed only 10 turnovers. Wade: \"I thought Saliou was outstanding.\""},
{d:"Sun. Dec. 13",t:"2026-12-13T14:30:00-06:00",o:"vs No. 1 Houston",l:"N",tv:"ESPN",n:"Toyota Center, Houston",big:1,s:[76,63],lsu:[27,46,3,8,19,29,7,26,13,9,3,10,16],opp:[26,55,1,12,10,13,12,31,8,5,5,12,18],top:["Brice Dessert: 18 points on 7 of 10 shooting","Michael Ruzic: 16 points on 6 of 8, 4 rebounds, 3 assists","Mo Dioubate: 16 points, 8 of 11 at the line, 5 rebounds","Donovan Dent: 13 points, 6 assists"],rec:"Houston led 35-34 at the half. LSU took over after it: 42-28 in the second half on 14 of 20 shooting, with a 20-4 run that turned 54-51 into 74-55. LSU won the paint 42-30 and Houston made 1 of 12 threes. It is LSU's first win over a No. 1 team since 2006. Wade: \"Luckily, we had the week off, so we're able to work on playing with the two bigs together.\""},
{d:"Fri. Dec. 18",t:"2026-12-18T19:00:00-06:00",o:"High Point",l:"H",tv:"SECN+",n:"Battle of unbeatens",big:1,s:[113,74],lsu:[42,67,10,16,19,22,12,43,20,14,9,14,14],opp:[26,69,8,26,14,19,16,29,13,8,5,19,18],top:["Mo Dioubate: 23 points on 9 of 10 shooting, 10 rebounds (5 offensive)","Skyy Clark: season-high 22 points, 4 threes, 5 steals, 4 assists","Abdi Bashir Jr.: 18 points off the bench, 6 of 9 from three","Saliou Niang: 13 points on 5 of 6, 6 rebounds, 4 steals","Brice Dessert: 12 points, 8 rebounds","Donovan Dent: 11 points, 8 assists"],rec:"High Point came in 13-0. Clark, cleared by a Baton Rouge judge about two hours before tip, had 11 points in the first six minutes. LSU led 54-39 at the half and by as many as 39. The Tigers shot 62.7%, won the paint 60-34 and turned 19 turnovers into 36 points. It is the most points in Wade's six seasons at LSU."},
{d:"Tue. Dec. 22",t:"2026-12-22T17:00:00-06:00",o:"Louisiana",l:"H",tv:"SEC Network",n:"Wade suspended (1 of 3)",s:[83,66],lsu:[30,43,6,11,17,30,8,38,16,2,8,10,15],opp:[24,61,12,28,6,11,10,22,12,6,2,4,22],top:["Mo Dioubate: 15 points, 12 rebounds, career-high-tying 5 blocks","Michael Ruzic: 14 points on 5 of 8, 7 rebounds","Brice Dessert: 13 points on 5 of 5 shooting","Donovan Dent: 13 points, 10 assists","Abdi Bashir Jr.: 10 points on 3 of 4"],rec:"Johnny Jones coached in Wade's place. Louisiana led by eight in the first half and it was 38-38 at the break. LSU won the second half 45-28 and led by as many as 21. The Tigers shot 69.8%, their best of the season, and won the paint 40-18. They also missed 13 free throws and forced only 4 turnovers. Jones: \"I thought our guys did a great job of closing out the half.\""},
{d:"Mon. Dec. 28",t:"2026-12-28T19:00:00-06:00",o:"Washington State",l:"H",tv:"SECN+",wp:96,pj:[86,67]},
{d:"Sat. Jan. 2",t:"2027-01-02T14:30:00-06:00",o:"South Carolina",l:"H",tv:"SEC Network",sec:1,n:"SEC opener · Wade suspended (2 of 3)",big:1,wp:83,pj:[81,71]},
{d:"Tue. Jan. 5",t:"2027-01-05T18:00:00-06:00",o:"at Alabama",l:"A",tv:"SEC Network",sec:1,n:"Wade suspended (3 of 3)",wp:50,pj:[89,89]},
{d:"Sat. Jan. 9",t:"2027-01-09T19:30:00-06:00",o:"Tennessee",l:"H",tv:"SEC Network",sec:1,big:1,wp:65,pj:[78,74]},
{d:"Wed. Jan. 13",t:"2027-01-13T18:00:00-06:00",o:"at Kentucky",l:"A",tv:"SEC Network",sec:1,n:"Rupp Arena",big:1,wp:52,pj:[80,79]},
{d:"Sat. Jan. 16",t:"2027-01-16T17:00:00-06:00",o:"at Texas A&M",l:"A",tv:"SEC Network",sec:1,wp:50,pj:[88,88]},
{d:"Tue. Jan. 19",t:"2027-01-19T20:00:00-06:00",o:"Texas",l:"H",tv:"SEC Network",sec:1,wp:55,pj:[82,81]},
{d:"Sat. Jan. 23",t:"2027-01-23T14:30:00-06:00",o:"Auburn",l:"H",tv:"SEC Network",sec:1,big:1,wp:68,pj:[81,76]},
{d:"Tue. Jan. 26",t:"2027-01-26T20:00:00-06:00",o:"at Arkansas",l:"A",tv:"SEC Network",sec:1,wp:48,pj:[79,79]},
{d:"Sat. Jan. 30",t:"2027-01-30T14:30:00-06:00",o:"at Georgia",l:"A",tv:"SEC Network",sec:1,wp:58,pj:[82,79]},
{d:"Tue. Feb. 2",t:"2027-02-02T20:00:00-06:00",o:"Vanderbilt",l:"H",tv:"ESPNU",sec:1,wp:49,pj:[80,80]},
{d:"Sat. Feb. 6",t:"2027-02-06T15:00:00-06:00",o:"Ole Miss",l:"H",tv:"ESPN2",sec:1,wp:57,pj:[78,76]},
{d:"Sat. Feb. 13",t:"2027-02-13T12:00:00-06:00",o:"at Oklahoma",l:"A",tv:"SEC Network",sec:1,wp:67,pj:[78,73]},
{d:"Wed. Feb. 17",t:"2027-02-17T19:00:00-06:00",o:"Florida",l:"H",tv:"SEC Network",sec:1,big:1,wp:53,pj:[80,80]},
{d:"Sat. Feb. 20",t:"2027-02-20T17:00:00-06:00",o:"at Mississippi State",l:"A",tv:"SEC Network",sec:1,wp:59,pj:[81,78]},
{d:"Wed. Feb. 24",t:"2027-02-24T18:00:00-06:00",o:"at Auburn",l:"A",tv:"SEC Network",sec:1,wp:45,pj:[78,79]},
{d:"Sat. Feb. 27",t:"2027-02-27T19:30:00-06:00",o:"Texas A&M",l:"H",tv:"SEC Network",sec:1,wp:72,pj:[91,85]},
{d:"Tue. Mar. 2",t:"2027-03-02T20:00:00-06:00",o:"Arkansas",l:"H",tv:"ESPNU",sec:1,wp:71,pj:[82,76]},
{d:"Sat. Mar. 6",t:"2027-03-06T13:00:00-06:00",o:"at Missouri",l:"A",tv:"SEC Network",sec:1,n:"Regular-season finale",wp:58,pj:[80,78]},
{d:"Mar. 10-14",t:"",o:"SEC Tournament",l:"N",tv:"SEC Network, ESPN",n:"Bridgestone Arena, Nashville",big:1}
];

/* This week's writing. Rewrite every Monday: cover title, deck and cards; storylines; rumor lede; stats lede and insights. */
const COPY={
 "cover": {"title": "Still perfect. Now the SEC.", "deck": "{REC} on the court and No. 4 in the country. LSU pulled away from Louisiana without tPear, and Skyy Clark won another round in court. Washington State visits Monday, Dec. 28. The SEC starts Saturday, Jan. 2.", "cards": [{"e": "🏀", "t": "Who to watch", "p": "Donovan Dent. He averages 8.5 assists and had 10 more against Louisiana. He has seven games with 10 or more, and Busting Brackets says that ties the LSU season record.", "href": "#roster", "link": "Full roster"}, {"e": "📈", "t": "How good are we?", "p": "Fifth in the NET, with six wins over Quad 1 and Quad 2 teams. Torvik has the offense 7th. The defense slipped to 53rd.", "href": "#stats", "link": "The numbers"}, {"e": "⚖️", "t": "The fine print", "p": "tPear coaches Monday, then sits for South Carolina and Alabama. LSU has not named his stand-in. The official record is one win lighter than ours, because LSU vacated the ULM game.", "href": "#story", "link": "Storylines"}]},
 "story": "<h3 style=\"margin-top:20px\">A familiar face in the big chair</h3>\n  <p>Minutes before tip on Dec. 22, LSU said who would coach in tPear's place: Johnny Jones. He held the job from 2012 to 2017. LSU fired him and hired Wade. Nine years later, Wade picked him to fill in.</p>\n  <p>It started badly. LSU went more than six minutes without a basket and trailed 23-15. Louisiana made seven threes in the first half. A late run tied it 38-38. Then LSU won the second half 45-28. The play of the night came with the lead at six: Mo Dioubate missed a free throw, grabbed his own rebound and dunked it.</p>\n  <div class=\"callout\"><b>Jones on who is in charge</b>\"We know who drives the ship. Will's not only a great coach. He's like a CEO.\"</div>\n  <h3>Clark's case is almost over</h3>\n  <p>Two things went Skyy Clark's way before Christmas. On Dec. 22 the NCAA told schools that players suing for a fifth season will be cleared once the Protect College Sports Act becomes law. The Senate has passed it, and reports say the president could sign it this week, maybe at a bowl game on New Year's Day. On Dec. 23 Kentucky's Supreme Court put his original court order back in force while the appeal goes on.</p>\n  <p>Donovan Dent is in the same class and gets the same protection. The Baton Rouge hearing on Jan. 5 was still on the calendar in the last reports we found. If the bill is signed first, it may not matter.</p>\n  <h3>Who coaches the SEC opener?</h3>\n  <p>tPear is back Monday for Washington State. Then he misses South Carolina on Jan. 2 and Alabama on Jan. 5. LSU has not named anyone for those two. Jones said he would check with Wade after Christmas. The other two former head coaches on staff are Rick Stansbury and Damon Stoudamire.</p>\n  <h3>The defense has a question to answer</h3>\n  <p>LSU shot 69.8% against Louisiana, its best night of the season. It needed to. The Cajuns made 12 of 28 threes and turned the ball over only four times. In five days LSU fell from 35th to 53rd in Torvik's defensive ratings, while the offense rose from 10th to 7th.</p>\n  <h3>Eighteen games that decide everything</h3>\n  <p>South Carolina is 11-2 and has three scorers who stand 6-10 or taller. Then come Alabama, Tennessee and Kentucky in nine days. Vanderbilt and Texas are unbeaten too. Our numbers favor LSU in 13 of the 18 SEC games. Two are coin flips, at Alabama and at Texas A&M. Only three are safer than 70%.</p>",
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
  ],
  [
   "Dec. 22",
   "Johnny Jones coaches LSU again. The Tigers beat Louisiana 83-66 in the first game of Wade's suspension."
  ]
 ],
 "rumorLede": "Christmas week on TigerDroppings: the count, the coaches and Houston. <b>None of this is verified.</b> Ranked by heat, with a reality check under each. Chatter, not news.",
 "statsLede": "LSU scores 90.7 a game and makes 53.5% of its shots. Torvik ranks the offense 7th in the country and the defense 53rd."
};
const INSIGHTS=[["All offense for now","Torvik ranks the offense 7th and the defense 53rd. On Dec. 21 it was 10th and 35th. Louisiana made 43% of its threes and gave the ball away only four times."],["The rim belongs to LSU","LSU makes 61.6% of its twos, 8th in the country, and holds opponents to 45.2%. It blocked eight shots against Louisiana, five of them by Dioubate."],["Points left at the line","LSU went 17 of 30 on free throws against Louisiana and is at 73.4% for the season. Dent, the player with the ball late, is at 69%."]];
const ADVNOTE="NET and quadrant records are the NCAA's own, through Dec. 26. They leave out the vacated ULM game. Torvik's numbers are from Dec. 28 and count it. Wins Above Bubble counts how many more wins LSU has than a bubble team would against the same schedule. Opponents rebound 31.0% of their misses, so LSU grabs 69%.";

/* Players: per-game stats from ESPN through Dec. 22, 13 games (g,min,pts,reb,ast,stl,blk,tov,fg,3p,ft) */
const P=[
{n:"3",name:"Donovan Dent",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Riverside, Calif.",prev:"New Mexico, UCLA",role:"Floor general",rot:1,st:[13,35.1,15.3,2.3,8.5,2.2,.9,2.3,.429,.286,.692],
bg:["Starred at Centennial High in Corona and was California Mr. Basketball in 2022.","Mountain West Player of the Year at New Mexico in 2025, averaging 20.4 points and 6.4 assists.","Averaged 13.3 points and 7.6 assists at UCLA in 2025-26, third in the nation in assists.","Planned to retire before a court order gave him a fifth season. Wade compares him to Tremont Waters."],
hl:["Leads the team in points (15.3), assists (8.5) and steals (2.2).","Vs Louisiana: 13 points, 10 assists. His seventh game with 10 or more this season.","Vs Wake Forest: 17 points, 8 assists, 4 steals, the clinching free throws, and his 2,000th career point.","Season opener: 19 points, 10 assists, zero turnovers.","At No. 14 Gonzaga: 23 points, 10 assists, a halftime buzzer-beater and the game-winning step-back three with 1.5 seconds left.","Vs Arizona State: 20 points, 12 assists. Vs SMU: 20 points, 9 assists, 3 steals."],watch:"His shooting. He is at 43% from the field and 29% from three, so his scoring comes from volume and free throws."},
{n:"10",name:"Mo Dioubate",pos:"F",ht:"6-8",cl:"Senior",from:"Queens, N.Y.",prev:"Alabama, Kentucky",role:"Enforcer",rot:1,st:[13,25.2,14.5,7.0,1.0,1.2,1.5,1.1,.646,.273,.667],
bg:["Two seasons at Alabama, with trips to the Final Four and the Elite Eight.","Averaged 8.8 points and 5.5 rebounds at Kentucky in 2025-26.","Wade's first transfer commitment after returning to LSU."],
hl:["Vs Louisiana: 15 points, 12 rebounds and 5 blocks, which ties his career high.","Vs High Point: 23 points on 9 of 10 shooting and 10 rebounds, 5 offensive.","Second on the team in scoring at 14.5 a game on 65% shooting.","At No. 1 Houston: 16 points, 8 of 11 at the line.","Career-high 28 points and 10 rebounds vs SMU, 16 of 20 at the line.","16 points and 8 rebounds vs ULM; 7 offensive rebounds at Gonzaga."],watch:"Late fouls. His foul on SMU's final possession sent that game to overtime."},
{n:"32",name:"Michael Ruzic",pos:"C",ht:"7-0",cl:"Freshman",from:"Zadar, Croatia",prev:"Joventut Badalona (Spain)",role:"Bench big",rot:1,st:[13,23.0,12.1,7.1,1.4,.2,1.6,1.2,.675,.400,.771],
bg:["Born in France to Croatian parents. Named after Michael Jordan and Michael Schumacher.","His father played pro basketball and his mother was a top Croatian volleyball player.","Played three seasons for Joventut in Spain's top league and made the 2026 All-ACB Young Players Team."],
hl:["At No. 1 Houston: 16 points on 6 of 8, including a three in the 7-0 run that put LSU up 10.","Leads the team in rebounds (7.1) and blocks (1.6) while shooting 67% from the field.","Vs Louisiana: 14 points, 7 rebounds, and two of two from three.","12 points and 12 rebounds, 7 offensive, at Gonzaga.","17 points and 11 rebounds off the bench vs Arizona State."],watch:"NBA scouts are watching. He has the highest ceiling on the roster."},
{n:"1",name:"Abdi Bashir Jr.",pos:"G",ht:"6-7",cl:"Senior",from:"Omaha, Neb.",prev:"Monmouth, Kansas State",role:"Sharpshooter",rot:1,st:[13,23.2,11.7,2.0,1.4,.2,.1,.8,.436,.447,.875],
bg:["Led the nation in made threes at Monmouth in 2024-25 and once hit 10 threes for 38 points against Rutgers.","Averaged 13.2 points and shot 44.4% from three at Kansas State in 2025-26.","Wade signed him for his \"elite shooting ability.\""],
hl:["Vs High Point: 18 points off the bench, 6 of 9 from three.","Team's best three-point shooter at 45%, with 42 makes in 13 games.","Vs Hofstra: 12 points on four threes, two of them in the 20-3 run that closed the first half.","Carried the shooting vs Texas Southern when the rest of the team went 1 of 13 from deep.","15 points and five threes at Gonzaga, four of them in the second half."],watch:"The swing factor. Big nights from him decide close games."},
{n:"55",name:"Skyy Clark",pos:"G",ht:"6-2",cl:"5th-year senior",from:"Los Angeles",prev:"Illinois, Louisville, UCLA",role:"Steady guard",rot:1,st:[13,32.2,11.6,2.7,2.2,1.4,.2,1.0,.422,.390,.879],
bg:["Won a national title at Montverde Academy as a high school senior.","Played at Illinois, then averaged a career-high 13.2 points at Louisville.","Two seasons at UCLA beside Dent. Shot 43% from three last season."],
hl:["Vs High Point: season-high 22 points, 4 threes and 5 steals, hours after a judge cleared him.","Lost his eligibility Dec. 15 in Kentucky. Got it back Dec. 18 in Baton Rouge, then again Dec. 23 from Kentucky's Supreme Court.","Shoots 88% at the line and 39% from three.","Vs Hofstra: 11 points, 6 of 7 at the line.","17 points to lead LSU past ULM.","19 points vs SMU after a scoreless first half, with 5 straight to open overtime."],watch:"The Protect College Sports Act. Once it is signed, the NCAA says players in his spot are cleared for the season."},
{n:"13",name:"Brice Dessert",pos:"C",ht:"7-0",cl:"5th-year senior",from:"Paris, France",prev:"Strasbourg, Anadolu Efes",role:"Rim protector",rot:1,st:[13,19.2,9.8,4.8,.6,.4,1.1,1.3,.712,null,.575],
bg:["Trained at INSEP, the French national academy, and won youth medals with France.","Played on French national teams with Victor Wembanyama.","Came from EuroLeague club Anadolu Efes with a 7-4 wingspan. One season of college eligibility, then due back at Efes."],
hl:["Vs Louisiana: 13 points, 5 of 5 from the field.","Vs High Point: 12 points, 8 rebounds, 2 blocks.","At No. 1 Houston: 18 points on 7 of 10 shooting. Sampson: \"you can tell Brice is just a pro.\"","Vs Hofstra: 11 points, 13 rebounds (6 offensive), his first double-double of the season.","Shooting 71% from the field.","He and Ruzic combined for 19 rebounds and 5 blocks against Gonzaga."],watch:"Free throws (58%) and defensive rebounding."},
{n:"7",name:"Saliou Niang",pos:"F",ht:"6-8",cl:"Junior",from:"Born in Dakar, Senegal; raised in Italy",prev:"Fortitudo Bologna, Trento, Virtus Bologna",role:"Point of the press",rot:1,st:[13,23.9,8.0,5.0,1.8,1.7,.9,2.0,.600,.200,.857],
bg:["Moved to Italy at age 2 and plays for the Italian national team. Averaged 10.2 points at EuroBasket 2025.","Won the 2025 Italian Cup with Trento.","The Cleveland Cavaliers drafted him 58th in 2025 and still hold his NBA rights. He chose LSU to keep developing."],
hl:["Vs Hofstra: season-high 18 points on 7 of 9 shooting.","Vs High Point: 13 points on 5 of 6, 6 rebounds, 4 steals.","Second on the team with 1.7 steals a game.","Season opener: 14 points, 14 rebounds, 6 steals and 5 assists.","Wade compares him to Tari Eason, the 2022 first-round pick from his first LSU run."],watch:"Deflections and steals at the front of the press."},
{n:"99",name:"Divine Ugochukwu",pos:"G",ht:"6-3",cl:"Junior",from:"",prev:"Miami, Michigan State",role:"Combo guard",rot:1,st:[13,20.2,5.6,1.6,.8,1.1,.1,1.3,.581,.389,.889],
bg:["Played at Miami, then Michigan State, where the Spartans went 11-1 in his starts.","Scored 23 against Penn State in 2025-26.","Wade likes that he can play both guard spots."],
hl:["About 20 minutes a game off the bench.","Hit the go-ahead three with 30 seconds left to beat Wake Forest. 13 points, 3 of 4 from three."],watch:"Minutes behind Dent and Clark. He makes 58% of his shots in 20 minutes a game."},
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
{id:"jones",grp:"coach",em:"📋",name:"Johnny Jones",role:"Assistant Coach",ini:"JJ",line:"LSU player, assistant, head coach, and now acting head coach.",
 facts:[["Hometown","DeRidder, La."],["Born","March 30, 1961"],["Alma mater","LSU (1985)"],["Joined LSU","April 2026"]],
 big:[["90","Wins as LSU head coach, 5th all-time"],["2","Final Fours: 1981 as a player, 1986 as a coach"],["3","Straight SWAC tournament titles"],["14th","Season on LSU's staff"]],
 rec:[["Memphis (interim)","1999-2000","15-16",""],["North Texas","2001-12","190-146","Two Sun Belt titles and NCAA trips (2007, 2010). School-record 24 wins in 2010."],["LSU","2012-17","90-72","One NCAA Tournament (2015). Coached No. 1 pick Ben Simmons."],["Texas Southern","2018-26","133 wins","SWAC tournament champions 2021, 2022, 2023. NCAA First Four wins in 2021 and 2022."]],
 path:[["1980-84","LSU, player under Dale Brown"],["1984-97","LSU, student assistant, assistant, then associate coach"],["1997-99","Memphis, associate coach"],["1999-2000","Memphis, interim head coach"],["2000-01","Alabama, assistant"],["2001-12","North Texas, head coach"],["2012-17","LSU, head coach"],["2017-18","Nevada, associate coach"],["2018-26","Texas Southern, head coach"],["April 2026","LSU, assistant coach"]],
 bg:["Played four seasons at LSU and had 271 career assists, one of 35 Tigers with 200 or more.","As an assistant he helped recruit Shaquille O'Neal to LSU.","His LSU teams produced four NBA draft picks: Ben Simmons, Johnny O'Bryant III, Jarell Martin and Jordan Mickey.","In 2023 his Texas Southern team became the first No. 8 seed to win the SWAC tournament.","Inducted into the North Texas Hall of Fame."],
 lsu:["Coached LSU to an 83-66 win over Louisiana on Dec. 22 while Wade was suspended.","Only the third person to both play for LSU and serve as its head coach.","LSU fired him in March 2017 after a 10-21 season, and hired Wade to replace him. Nine years later, Wade hired him back.","His 2015 NCAA Tournament team lost in the first round to NC State, Wade's last school."],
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
const TEAM={lsu:{pts:90.7,fg:53.5,tp:38.3,ft:73.4,reb:35.0,ast:17.8,stl:8.5,blk:6.4,tov:11.4},opp:{pts:69.5,fg:39.9,tp:30.5,ft:68.9,reb:30.4,ast:11.3,stl:6.8,blk:3.0,tov:13.5}};
const KP=[["NET rank","No. 5",""],["Quad 1","3-0",""],["Quad 2","3-0",""],["Quad 3","1-0",""],["Quad 4","5-0",""],["Home / road / neutral","8-0 / 1-0 / 3-0",""]];
const TR=[["T-Rank","No. 25",""],["Adjusted offense","123.5","7"],["Adjusted defense","100.3","53"],["Effective FG%","60.2","6"],["Opponent eFG%","45.4","27"],["Turnover rate","16.2","91"],["Turnovers forced","19.4","82"],["Offensive rebound %","34.2","113"],["Opp. offensive rebound %","31.0","159"],["Free throw rate","45.7","28"],["2-point %","61.6","8"],["Opponent 2-point %","45.2","28"],["3-point %","38.3","24"],["Opponent 3-point %","30.5","76"],["Wins Above Bubble","+3.7","2"]];
const MAKE=[["Grantley CBB",99,"Listed as above 99%, with a 22% chance of a No. 1 seed","Dec. 21"],["CFB Root",90.3,"200,000 simulated seasons; 17.7% chance of a top-4 seed","Dec. 26"]];
const ODDS=[{h:"Projected record",v:null,f:"25-7",s:"Our game odds from Torvik's ratings, Dec. 28 (24.6 wins, 11-7 in the SEC). Torvik's own forecast is 24.2 wins, 10-8 in the SEC. Grantley CBB said 26-6 on Dec. 21."},{h:"Win the title",v:4.3,f:"+2200",s:"DraftKings, Dec. 28, the same as a week ago. About a 4.3% implied chance."}];
const PROJ=[["ESPN, Joe Lunardi","No. 2 seed","Dec. 22"],["Bleacher Report","No. 2 seed, 6th overall","Dec. 22"],["CFB Root","No. 4 seed, 13th overall","Dec. 26"],["Grantley CBB","No. 1 seed (22% odds)","Dec. 21"],["Lunardi, in November","No. 7 seed","Nov. 24"],["NCAA NET","No. 5 (Quad 1: 3-0)","Dec. 26"]];
const TITLE=[["FanDuel","+1400","Dec. 21"],["Bet365","+1800","Dec. 21"],["BetMGM","+2000","Dec. 21"],["Caesars","+2000","Dec. 21"],["DraftKings","+2200","Dec. 28"]];
const SUPPORT=[["Greg Goldin", "Chief of Staff & Director of Performance"], ["Ronald Dupree", "General Manager"], ["Isaac Stansbury", "Director of Analytics & Scouting"], ["Brady Jones", "Director of Scouting & Video"], ["Nick Flory", "Director of Basketball Operations"], ["Reed Vial", "Exec. Assistant to the Head Coach & External Relations"], ["Marcus Brock", "Strength & Conditioning Coach"], ["Shawn Eddy", "Senior Associate Athletic Trainer"], ["Allison Wade", "Associate Director of Performance Nutrition"], ["Verge Ausberry", "Director of Athletics"], ["Wade Rousse", "President, LSU System"]];
const TERMS=[["Press","Guarding the other team the full length of the court to force turnovers. LSU's identity."],["Trap","Two defenders swarm the ball handler, usually near a sideline or corner."],["The paint","The painted lane under the basket. LSU scores most of its points there."],["Net rating","Points scored minus points allowed per 100 possessions, adjusted for opponent. Torvik publishes it."],["Effective FG%","Field goal percentage with threes counted as 1.5 makes."],["NET","The NCAA's official ranking, used by the selection committee to sort teams and quadrants."],["Quad 1 win","A win over a strong opponent, graded by location. The committee counts these."],["Bracketology","Projecting the NCAA Tournament field before Selection Sunday."],["Opening Round","The 12 games that start the 76-team tournament."],["Transfer portal","How college players change schools. Most of this roster came through it."],["Fifth-year senior","A player in a fifth college season. Dent and Clark both won theirs in court. The NCAA says a new federal law will clear them once it is signed."],["PMAC","The Pete Maravich Assembly Center, LSU's home arena since 1972."]];
