import { iconicQuestions } from './iconic-moments.js';
import { historyQuestions } from './history-questions.js';
import { createRound as createQuestionRound } from './quiz-engine.js';
import { checkAnswer } from './answer-match.js';

// Curated IPL Tournament Trivia and Franchise Chronicles
const bank = [
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 4, 2008, at the Sawai Mansingh Stadium in Jaipur, a visiting Chennai Super Kings side was dismantled by a Pakistani left-arm paceman operating with a unique bowling technique, releasing deliveries off the \"wrong foot\" (planting the right foot on the release crease). His devastating swing tore through the visitors\' top and lower order, producing sensational figures of 6 for 14 in four overs—a single-innings bowling benchmark that stood unbeaten in the tournament for over a decade. Identify the bowler, his franchise, the Australian legend captaining the side, and the West Indian who eventually broke this record in 2019.',
    a: ['- bowler: sohail tanvir', 'shane warne', 'sohail tanvir', 'mumbai indians', 'sunrisers hyderabad', 'rajasthan royals', 'alzarri joseph'],
    fact: '- Bowler: Sohail Tanvir.',
    why: 'Sohail Tanvir dismissed Parthiv Patel and Stephen Fleming off the third and fourth balls of CSK\'s innings, later removing Vidyut Sivaramakrishnan, Albie Morkel, Muttiah Muralitharan, and Makhaya Ntini to finish with 6/14. Shane Warne\'s Rajasthan Royals chased down the modest target of 110 in 14.2 overs. Tanvir\'s 6/14 stood as the all-time best bowling performance in IPL history until April 6, 2019, when Alzarri Joseph took 6/12 for Mumbai Indians on his debut against Sunrisers Hyderabad.',
    factCheck: 'Tanvir went on to claim 22 wickets in the 2008 season, becoming the inaugural winner of the Purple Cap and remaining the only Pakistani cricketer to hold an official individual season performance cap in IPL history due to Pakistani players being excluded from subsequent editions following the 2008 Mumbai attacks. ---',
    parts: [
      {
        label: 'Bowler',
        answers: ['sohail tanvir']
      },
      {
        label: 'Franchise',
        answers: ['rajasthan royals']
      },
      {
        label: 'Captain',
        answers: ['shane warne']
      },
      {
        label: 'Record-breaker in 2019',
        answers: ['alzarri joseph (6/12 for mumbai indians vs sunrisers hyderabad)', 'mumbai indians', 'sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The first four matches of the 2008 season produced bowled, caught, leg-before-wicket, and run-out dismissals, but the wicketkeeping art of stumping did not register until Match 5 on April 20, 2008, at the Wankhede Stadium. An Indian top-order batsman representing Mumbai Indians charged down the wicket to a local Karnataka medium-pacer bowling for Royal Challengers Bangalore, missed the ball outside off-stump, and was neatly stumped by a seasoned South African gloveman. Identify the batsman stumped, the bowler credited with the wicket, and the wicketkeeper who effected the dismissal.',
    a: ['- batsman dismissed: robin uthappa (mumbai indians)', 'robin uthappa', 'mumbai indians', 'royal challengers bangalore', 'balachandra akhil', 'mark boucher'],
    fact: '- Batsman dismissed: Robin Uthappa (Mumbai Indians).',
    why: 'During Mumbai Indians\' chase of 166, Robin Uthappa advanced down the pitch on the fourth ball of the 13th over against medium-pacer Balachandra Akhil. He was beaten by the line and bounce outside off stump, allowing Mark Boucher to collect and whip off the bails with Uthappa well out of his ground, recording the first stumping dismissal in IPL history.',
    factCheck: 'Balachandra Akhil\'s stumping was his only wicket of the match, but he later played a match-winning cameo with the bat in other encounters, while Boucher kept wickets in all 14 games for Bangalore that season, finishing with 9 dismissals (8 catches, 1 stumping). ---',
    parts: [
      {
        label: 'Batsman dismissed',
        answers: ['robin uthappa (mumbai indians)', 'robin uthappa', 'mumbai indians']
      },
      {
        label: 'Bowler',
        answers: ['balachandra akhil (royal challengers bangalore)', 'royal challengers bangalore']
      },
      {
        label: 'Wicketkeeper',
        answers: ['mark boucher (royal challengers bangalore)', 'royal challengers bangalore']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In contemporary T20 cricket, chasing down targets exceeding 200 runs is relatively routine, but in April 2008, breaching 200 in the second innings was considered virtually unattainable. On April 24, 2008, at the Rajiv Gandhi International Stadium in Uppal, Hyderabad, the home side rode an explosive 117 not out from an Australian middle-order star to post 214/5. In reply, the visiting underdogs completed what remained the record successful run chase in the league for six years, winning with two balls to spare thanks to an overseas captain\'s 71 and an Indian all-rounder\'s blistering 28-ball 61. Identify both franchises, the batsman who scored the first-innings century in vain, and the Indian all-rounder who spearheaded the chase.',
    a: ['- franchises: deccan chargers (home side) and rajasthan royals (visiting side)', 'yusuf pathan', 'rajasthan royals', 'deccan chargers', 'centurion', 'franchises', 'andrew symonds'],
    fact: '- Franchises: Deccan Chargers (home side) and Rajasthan Royals (visiting side).',
    why: 'Andrew Symonds struck the third century in IPL history (117*) to propel Deccan Chargers to 214/5. In response, Graeme Smith laid the platform with 71 off 45 balls before Yusuf Pathan unleashed an onslaught, reaching his half-century in 21 deliveries. Rajasthan Royals scored 217/7 in 19.4 overs, becoming the first team in IPL history to successfully chase down a 200-plus target.',
    factCheck: 'Rajasthan Royals\' 217/7 stood as the highest successful chase in IPL history until May 25, 2014, when Kolkata Knight Riders chased down 200 against Kings XI Punjab in the 2014 final, and was later comprehensively eclipsed by Rajasthan Royals themselves chasing 224 against PBKS at Sharjah in 2020. ---',
    parts: [
      {
        label: 'Franchises',
        answers: ['deccan chargers (home side) and rajasthan royals (visiting side)', 'rajasthan royals', 'deccan chargers']
      },
      {
        label: 'Centurion in vain',
        answers: ['andrew symonds (117* off 53 balls)']
      },
      {
        label: 'Indian all-rounder',
        answers: ['yusuf pathan (61 off 28 balls, 4 fours, 6 sixes)', 'yusuf pathan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In a format that incentivises relentless boundary hitting from the opening ball, bowling six consecutive dot balls in an over is one of the game\'s toughest individual feats. The first maiden over in IPL history was registered during the tournament\'s opening weekend on April 19, 2008, at the Feroz Shah Kotla in Delhi. It was delivered by a retired Australian fast-bowling legend known for his immaculate line, length, and metronomic precision, who bowled to an Indian teenager who had recently opened the batting in India\'s victorious 2008 Under-19 World Cup campaign in Malaysia. Identify the bowler, his franchise, the young batsman who was kept scoreless, and the opposition franchise.',
    a: ['- bowler: glenn mcgrath', 'rajasthan royals', 'delhi daredevils', 'glenn', 'taruwar kohli', 'opposition'],
    fact: '- Bowler: Glenn McGrath.',
    why: 'In Match 3 of the 2008 season, Rajasthan Royals were put in to bat by Delhi Daredevils. In the third over of the innings, Glenn McGrath bowled a maiden over to Taruwar Kohli, who played six consecutive defensive and mistimed strokes without rotating the strike. McGrath finished the match with figures of 4-1-21-1, dismissing Shane Watson.',
    factCheck: 'Despite his age (38 at the time) and recent retirement from international cricket in 2007, Glenn McGrath finished the 2008 season as Delhi\'s most economical specialist pace bowler, taking 12 wickets in 14 matches at an economy rate of 6.61. ---',
    parts: [
      {
        label: 'Bowler',
        answers: ['glenn mcgrath']
      },
      {
        label: 'Franchise',
        answers: ['delhi daredevils']
      },
      {
        label: 'Batsman kept scoreless',
        answers: ['taruwar kohli']
      },
      {
        label: 'Opposition franchise',
        answers: ['rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2008 inaugural auction, this Australian top-order batsman was completely ignored by all eight franchises, remaining unsold in the initial rounds before being picked up as an unheralded budget addition on a base contract ($30,000) by a northern franchise on the recommendation of coach Tom Moody. Due to domestic state commitments in Australia, he missed his team\'s first four matches of the season. Upon his debut, he produced an astonishing run of form, recording five half-centuries and an unbeaten hundred against Rajasthan Royals to top the tournament run charts with 616 runs in just 11 matches, claiming the inaugural Orange Cap. Identify the cricketer and the franchise he represented.',
    a: ['shaun marsh (kings xi punjab)', 'kings xi punjab', 'shaun marsh', 'kings', 'punjab'],
    fact: 'Shaun Marsh (Kings XI Punjab).',
    why: 'Son of former Australian opener Geoff Marsh, Shaun Marsh arrived late in the 2008 season for Kings XI Punjab. In 11 innings, he scored 616 runs at an average of 68.44 and a strike rate of 139.68, including 115 not out against Rajasthan Royals. He beat out Gautam Gambhir (534 runs) and Sanath Jayasuriya (514 runs)—both of whom played 14 matches—to become the tournament\'s first Orange Cap winner.',
    factCheck: 'Marsh\'s performance in the 2008 IPL directly paved the way for his international debut for Australia in a bilateral ODI series against the West Indies in the Caribbean within days of the IPL final, making him one of the earliest examples of an overseas player earning international selection through IPL performances. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Due to security arrangements surrounding India\'s general elections, the Indian government expressed an inability to provide state police protection for matches across two distinct editions in the league\'s first seven years. Rather than cancelling the multi-billion-dollar enterprise, the BCCI moved the tournament overseas. In the first instance, the entire 59-match competition was relocated to an overseas nation within a preparation window of just three weeks. In the second instance, the tournament\'s first 20 matches were staged in a Middle Eastern federation before returning to India for the remaining games. Identify the nation that hosted the 2009 edition, the venue of the 2009 final, and the three stadiums utilized during the foreign leg of the 2014 season.',
    a: ['- 2009 host nation: south africa', 'dubai', 'abu dhabi', 'sharjah', 'wanderers', 'johannesburg', 'dubai international', 'sheikh zayed', 'sharjah cricket', 'host'],
    fact: '- 2009 Host nation: South Africa.',
    why: 'In April 2009, following the refusal of central security clearance due to the Indian general elections, Lalit Modi moved the entire 59-match season to South Africa across eight venues, with the final held at the Wanderers in Johannesburg (where Deccan Chargers defeated RCB by 6 runs). In 2014, with general elections again underway, the first phase (April 16 to April 30, spanning 20 matches) was staged across the UAE\'s three primary venues in Abu Dhabi, Dubai, and Sharjah, before the tournament returned to India on May 2, 2014, with Chennai playing Kolkata at Ranchi.',
    factCheck: 'The 2009 relocation was completed in roughly 21 days between the BCCI\'s official overseas announcement on March 24, 2009, and the tournament\'s opening match at Newlands on April 18, 2009. ---',
    parts: [
      {
        label: '2009 Host nation',
        answers: ['south africa']
      },
      {
        label: '2009 Final venue',
        answers: ['wanderers stadium, johannesburg', 'wanderers', 'johannesburg']
      },
      {
        label: '2014 Host nation and three stadiums',
        answers: ['united arab emirates (uae) — sheikh zayed stadium (abu dhabi), dubai international cricket stadium (dubai), and sharjah cricket stadium (sharjah)', 'dubai', 'abu dhabi', 'sharjah', 'dubai international', 'sheikh zayed', 'sharjah cricket']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In contemporary IPL broadcasts, the \"Strategic Timeout\" is an accepted structural feature of every innings, but its introduction in 2009 was met with severe backlash. When unveiled in South Africa in 2009 under the name \"Tactical Timeout,\" the rule mandated an extended mid-innings commercial pause that drew public criticism from players, coaches, and broadcasters for artificially disrupting batting momentum and prolonging match broadcast durations. In response to this universal discontent, the IPL Governing Council completely redesigned the rule for the 2010 season, introducing the current duration and allocation framework. Reconstruct the original 2009 timeout format (its duration and timing) and state the revised structure introduced in 2010 that remains in place today.',
    a: ['7.5 minutes at the end of the 10th over', 'two 2.5 minute timeouts', '7.5 minutes', '2.5 minutes'],
    fact: 'Original 2009 format: 7.5-minute timeout after 10 overs; Revised 2010 format: two 2.5-minute timeouts per innings.',
    why: 'In 2009, the IPL introduced a 7.5-minute timeout at the conclusion of the 10th over of every innings to allow for tactical coach-captain discussions and television commercial inventory. It was widely panned by captains and commentators for breaking the rhythm of the game. Ahead of the 2010 edition, the IPL Governing Council split the time into two 2.5-minute windows per innings, giving fielding captains control over one window (overs 6 through 9) and batting teams control over the second (overs 13 through 16).',
    factCheck: 'Failure to take a Strategic Timeout within the designated mandatory over windows results in the on-field umpires automatically calling the timeout at the conclusion of the 9th and 16th overs respectively. ---',
    parts: [
      {
        label: 'Original 2009 format',
        answers: ['7.5 minutes', '7.5 min', '7.5', 'single 7.5 minute timeout', '7.5 minutes after 10 overs']
      },
      {
        label: 'Revised 2010 format',
        answers: ['two 2.5 minute timeouts', '2.5 minutes', '2.5 min', '2.5', 'two 2.5 min timeouts', '2 timeouts of 2.5 minutes']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On June 1, 2008, at the D.Y. Patil Stadium in Navi Mumbai, the inaugural IPL championship culminated in a tense final between two contrasting philosophies: the star-studded, expensive Chennai Super Kings against the unheralded, budget-constructed Rajasthan Royals. Chasing 164, the Royals relied on an Indian all-rounder who delivered an all-round masterclass—claiming 3 for 22 with his off-spin (dismissing Vidyut, Albie Morkel, and Suresh Raina) before smashing 56 from 39 balls with three fours and four sixes to win Player of the Match. Identify this all-rounder who anchored the league\'s maiden championship triumph.',
    a: ['yusuf pathan (rajasthan royals)', 'yusuf pathan', 'rajasthan royals'],
    fact: 'Yusuf Pathan (Rajasthan Royals).',
    why: 'Yusuf Pathan was the standout match-winner of the 2008 final. His 3/22 kept CSK to 163/5, and his 56 kept Rajasthan ahead of the required rate before Shane Warne and Sohail Tanvir scored the winning single off the final ball of the match.',
    factCheck: 'Rajasthan Royals had begun the 2008 season with a crushing 9-wicket defeat to Delhi Daredevils in their opening fixture, before going on to win 11 of their next 13 games under Shane Warne\'s captain-coaching. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2009 edition, relocated entirely to South Africa due to Indian general elections, concluded on May 24, 2009, with a low-scoring final at the Wanderers Stadium in Johannesburg. Deccan Chargers, having finished last in 2008, batted first and posted a modest 143/6. Royal Challengers Bangalore\'s captain, an Indian leg-spin icon, delivered one of the greatest bowling spells in final history, taking 4 for 16 in four overs (dismissing Gilchrist, Gibbs, and Rohit) to win Player of the Match despite ending up on the losing side by 6 runs. Identify this legendary captain.',
    a: ['anil kumble (royal challengers bangalore)', 'anil kumble', 'royal challengers bangalore'],
    fact: 'Anil Kumble (Royal Challengers Bangalore).',
    why: 'Anil Kumble is one of only two players in IPL history to be named Player of the Match in an IPL final while playing for the losing team (alongside Karan Goel / Yusuf Pathan in other contexts, and later Sunil Narine in 2012 semi/finals context). He removed Adam Gilchrist for a duck in the first over and choked Deccan\'s scoring.',
    factCheck: 'RP Singh won the 2009 Purple Cap with 23 wickets for Deccan Chargers, while Matthew Hayden won the Orange Cap with 572 runs for Chennai Super Kings, batting with the controversial \"Mongoose\" bat. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2010 final at the D.Y. Patil Stadium in Navi Mumbai pitted Chennai Super Kings against Mumbai Indians, who were led by an iconic Indian master batsman enjoying an unforgettable individual campaign that earned him the Orange Cap (618 runs) and Player of the Tournament. Chasing 169, Mumbai Indians faltered tactically when they sent Kieron Pollard down to No. 8; MS Dhoni placed a straight mid-off right behind the bowler, where Pollard holed out to seal CSK’s maiden championship by 22 runs. Identify the Mumbai Indians captain who won the 2010 Orange Cap, and the CSK left-hander named Player of the Match in the final.',
    a: ['- mumbai indians captain (orange cap): sachin tendulkar', 'sachin tendulkar', 'suresh raina', 'mumbai indians', 'mumbai indians captain', 'orange cap'],
    fact: '- Mumbai Indians Captain (Orange Cap): Sachin Tendulkar.',
    why: 'Sachin Tendulkar scored 618 runs in 2010, becoming the first Indian player in tournament history to win the Orange Cap and the Player of the Tournament award. Suresh Raina anchored CSK\'s 168/5 with an unbeaten 57 and dismissed Harbhajan Singh in Mumbai\'s chase.',
    factCheck: 'CSK had won only 2 of their first 7 matches in 2010 and were on the brink of elimination before MS Dhoni\'s final-over heroics against Irfan Pathan at Dharamshala secured their semi-final berth. ---',
    parts: [
      {
        label: 'Mumbai Indians Captain (Orange Cap)',
        answers: ['sachin tendulkar']
      },
      {
        label: 'Player of the Match in final',
        answers: ['suresh raina (57* off 35 balls and 1/21)', 'suresh raina']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2011 tournament expanded to ten teams with the arrival of Pune Warriors India and Kochi Tuskers Kerala, while introducing the modern four-match playoff system. The season was dominated by an overseas powerhouse who went unsold in the January auction, joined Royal Challengers Bangalore as an injury replacement, and won the Orange Cap with 608 runs and two centuries. However, in the final at Chepauk, Chennai Super Kings blasted 205/5 behind Murali Vijay’s 95, before an Indian off-spinner dismissed the dangerous Jamaican for a three-ball duck in the first over of the chase to win by 58 runs. Identify the replacement Orange Cap winner and the bowler who dismissed him in the final.',
    a: ['- replacement orange cap winner: chris gayle (rcb)', 'chris gayle', 'ravichandran ashwin', 'csk', 'rcb', 'replacement orange cap'],
    fact: '- Replacement Orange Cap winner: Chris Gayle (RCB).',
    why: 'Gayle\'s arrival mid-season transformed RCB, but in the final, MS Dhoni opened the bowling with Ashwin; on the fourth ball of the innings, Gayle edged behind to Dhoni for a duck, extinguishing Bangalore\'s hopes.',
    factCheck: 'Lasith Malinga claimed the 2011 Purple Cap with 28 wickets for Mumbai Indians, at the time the highest wicket tally in a single IPL season. ---',
    parts: [
      {
        label: 'Replacement Orange Cap winner',
        answers: ['chris gayle (rcb)', 'chris gayle', 'rcb']
      },
      {
        label: 'Bowler who dismissed him',
        answers: ['ravichandran ashwin (csk)', 'ravichandran ashwin', 'csk']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Chennai Super Kings entered the 2012 final at their home ground, Chepauk, aiming for an unprecedented championship three-peat after posting a formidable 190/3. Kolkata Knight Riders\' chase appeared doomed when captain Gautam Gambhir fell in the first over. However, an unheralded Haryana wicketkeeper-batsman, surprisingly picked ahead of Brendon McCullum, launched an extraordinary assault, scoring 89 off 48 balls with 8 fours and 5 sixes to guide KKR to their maiden championship with two balls to spare. Identify this Player of the Match in the final and the Trinidadian mystery spinner named Player of the Tournament in his debut season.',
    a: ['- player of the match in final: manvinder bisla', 'sunil narine', 'manvinder bisla'],
    fact: '- Player of the Match in final: Manvinder Bisla.',
    why: 'Bisla teamed with Jacques Kallis (69 off 49) in a 136-run partnership to stun the Chennai crowd. Sunil Narine’s revolutionary debut season featured 24 wickets, conceding just 5.47 runs per over to win the tournament MVP award.',
    factCheck: 'Manoj Tiwary struck the championship-winning boundary off Dwayne Bravo in the final over, leaving KKR fans celebrating their first title on the streets of Kolkata. ---',
    parts: [
      {
        label: 'Player of the Match in final',
        answers: ['manvinder bisla']
      },
      {
        label: 'Player of the Tournament / MVP',
        answers: ['sunil narine (24 wickets at economy 5.47)', 'sunil narine']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2015 season began disastrously for Mumbai Indians, who lost five of their opening six matches and sat rock-bottom of the points table. Staging one of the greatest mid-season revivals in sports history, they won nine of their next ten games, stormed into the final at Eden Gardens, and crushed Chennai Super Kings by 41 runs after posting 202/5. Identify the Mumbai Indians captain who was named Player of the Match in the final for his 26-ball 50, and the explosive KKR all-rounder who was named tournament MVP for his 326 runs and 11 wickets.',
    a: ['- player of the match in final: rohit sharma (50 off 26 balls)', 'rohit sharma', 'andre russell', 'kolkata knight riders'],
    fact: '- Player of the Match in final: Rohit Sharma (50 off 26 balls).',
    why: 'Rohit Sharma and Lendl Simmons (68) put on a 119-run second-wicket partnership to power MI past 200, while Mitchell McClenaghan, Lasith Malinga, and Harbhajan Singh dismantled CSK’s chase.',
    factCheck: 'Dwayne Bravo won his second Purple Cap in 2015 with 26 wickets, making him the only overseas bowler in IPL history to win the Purple Cap twice. ---',
    parts: [
      {
        label: 'Player of the Match in final',
        answers: ['rohit sharma (50 off 26 balls)', 'rohit sharma']
      },
      {
        label: 'Tournament MVP',
        answers: ['andre russell (kolkata knight riders)', 'andre russell', 'kolkata knight riders']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2016 edition witnessed the greatest individual batting season in Twenty20 history. The captain of Royal Challengers Bangalore hit an unprecedented four centuries, scoring 973 runs at an average of 81.08 to claim both the Orange Cap and the Most Valuable Player awards. However, his fairytale ended in heartbreak in the final at Bengaluru, as Sunrisers Hyderabad posted 208/7 and defended it by 8 runs to claim their maiden championship. Identify the RCB captain, the Sunrisers Hyderabad captain, and the Australian all-rounder who won Player of the Match in the final.',
    a: ['- rcb captain (orange cap & mvp): virat kohli', 'virat kohli', 'david warner', 'rcb', 'srh', 'orange cap', 'ben cutting'],
    fact: '- RCB Captain (Orange Cap & MVP): Virat Kohli.',
    why: 'Kohli\'s 973 runs broke all existing T20 benchmarks, but Ben Cutting\'s late assault (including 24 runs off Shane Watson\'s 20th over) and wickets of Chris Gayle and KL Rahul sealed the title for SRH.',
    factCheck: 'Bhuvneshwar Kumar won the 2016 Purple Cap with 23 wickets, while Mustafizur Rahman was named Emerging Player with 17 wickets, making SRH the first team to sweep both primary bowling awards and the championship in the same season. ---',
    parts: [
      {
        label: 'RCB Captain (Orange Cap & MVP)',
        answers: ['virat kohli']
      },
      {
        label: 'SRH Captain',
        answers: ['david warner (848 runs)', 'david warner']
      },
      {
        label: 'Player of the Match in final',
        answers: ['ben cutting (39* off 15 balls and 2/35)']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Returning from a two-year suspension, Chennai Super Kings embraced their older roster, designated \"Dad\'s Army,\" and advanced to the final at the Wankhede Stadium against Sunrisers Hyderabad. Sunrisers posted 178/6, led by an exceptional season from their stand-in captain who won the Orange Cap with 735 runs. However, CSK’s Australian opener overcame 10 consecutive dot balls at the start of his innings to blast an unbeaten 117 from 57 balls (featuring 11 fours and 8 sixes), sealing an 8-wicket win and their third title. Identify the century-maker in the final and the Sunrisers captain who won the Orange Cap.',
    a: ['- final centurion: shane watson (csk)', 'shane watson', 'kane williamson', 'csk', 'srh', 'centurion', 'orange cap'],
    fact: '- Final centurion: Shane Watson (CSK).',
    why: 'Shane Watson became the first batter in IPL history to score a century in a final while successfully chasing. Kane Williamson captained SRH in place of the banned David Warner, scoring 735 runs with 8 half-centuries.',
    factCheck: 'Andrew Tye won the 2018 Purple Cap with 24 wickets for Kings XI Punjab, featuring three separate four-wicket hauls during the season. ---',
    parts: [
      {
        label: 'Final centurion',
        answers: ['shane watson (csk)', 'shane watson', 'csk']
      },
      {
        label: 'Orange Cap winner',
        answers: ['kane williamson (srh)', 'kane williamson', 'srh']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Delayed by six months due to the global pandemic, the 2020 season was played across empty stadiums in Dubai, Abu Dhabi, and Sharjah from September to November. Mumbai Indians produced the most clinical, dominant campaign in league history, topping the table with 18 points and sweeping past first-time finalists Delhi Capitals by 5 wickets in the Dubai final. Identify the Kings XI Punjab captain who won the Orange Cap with 670 runs, the Delhi Capitals paceman who won the Purple Cap with 30 wickets, and the Rajasthan Royals quick named tournament MVP.',
    a: ['- orange cap: kl rahul (670 runs for kxip)', 'kl rahul', 'kagiso rabada', 'jofra archer', 'rajasthan royals', 'delhi capitals', 'kxip', 'orange cap', 'rahul', 'purple cap'],
    fact: '- Orange Cap: KL Rahul (670 runs for KXIP).',
    why: 'KL Rahul scored 670 runs including 132* against RCB, Rabada took 30 wickets to power Delhi to their maiden final, and Jofra Archer won the MVP award despite Rajasthan Royals finishing last on the points table.',
    factCheck: 'Trent Boult was named Player of the Match in the 2020 final, taking 3 for 30 in four overs, dismissing Marcus Stoinis with the very first ball of the match. ---',
    parts: [
      {
        label: 'Orange Cap',
        answers: ['kl rahul (670 runs for kxip)', 'kl rahul', 'kxip']
      },
      {
        label: 'Purple Cap',
        answers: ['kagiso rabada (30 wickets for delhi capitals)', 'kagiso rabada', 'delhi capitals']
      },
      {
        label: 'Tournament MVP',
        answers: ['jofra archer (rajasthan royals — 20 wickets at economy 6.55)', 'jofra archer', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2021 season began in India in April but was abruptly suspended midway through May after COVID-19 bio-bubble breaches infected multiple team camps. Resuming in the UAE in September, Chennai Super Kings rebounded from a disappointing 2020 campaign to defeat Kolkata Knight Riders by 27 runs in the Dubai final, lifting their fourth championship. An Indian medium-pacer for Royal Challengers Bangalore equaled Dwayne Bravo\'s all-time single-season record with 32 wickets, while CSK\'s 24-year-old opener became the youngest Orange Cap winner in tournament history (635 runs). Identify both award winners.',
    a: ['- purple cap & mvp: harshal patel (rcb — 32 wickets)', 'ruturaj gaikwad', 'csk', 'rcb', 'purple cap', 'harshal patel', 'orange cap'],
    fact: '- Purple Cap & MVP: Harshal Patel (RCB — 32 wickets).',
    why: 'Harshal Patel took a 5-wicket haul and a hat-trick against Mumbai Indians during his 32-wicket campaign. Ruturaj Gaikwad paired with Faf du Plessis (633 runs) to give CSK dominant opening partnerships, scoring 32 in the final.',
    factCheck: 'Faf du Plessis was named Player of the Match in the 2021 final for his 86 off 59 balls, falling just two runs short of his opening partner Gaikwad on the Orange Cap leaderboard. ---',
    parts: [
      {
        label: 'Purple Cap & MVP',
        answers: ['harshal patel (rcb — 32 wickets)', 'rcb']
      },
      {
        label: 'Orange Cap',
        answers: ['ruturaj gaikwad (csk — 635 runs)', 'ruturaj gaikwad', 'csk']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2023 final at Ahmedabad was postponed by torrential rain on Sunday night and pushed to the reserve day on Monday. Gujarat Titans batted first and posted 214/4, driven by Tamil Nadu batter Sai Sudharsan’s 96 off 47 balls. Rain intervened after just three balls of Chennai Super Kings’ chase, reducing the target to 171 in 15 overs. With 10 runs required off the final two deliveries from Mohit Sharma, Ravindra Jadeja hit a straight six and a fine-leg four to seal a five-wicket DLS victory at 3:00 AM. Identify the Gujarat Titans opener who won the Orange Cap and MVP with 890 runs, and the GT pacer who won the Purple Cap with 28 wickets.',
    a: ['- orange cap & mvp: shubman gill (890 runs, 3 centuries)', 'mohammed shami', 'shubman gill', 'orange cap', 'purple cap'],
    fact: '- Orange Cap & MVP: Shubman Gill (890 runs, 3 centuries).',
    why: 'Shubman Gill scored 890 runs (the second-highest single-season tally in IPL history), while Mohammed Shami led a Gujarat Titans pace attack that swept the top three Purple Cap positions (Shami 28, Rashid Khan 27, Mohit Sharma 27).',
    factCheck: 'Devon Conway was named Player of the Match in the 2023 final for his brisk 47 off 25 balls that ignited CSK\'s shortened 15-over run chase. ---',
    parts: [
      {
        label: 'Orange Cap & MVP',
        answers: ['shubman gill (890 runs, 3 centuries)', 'shubman gill']
      },
      {
        label: 'Purple Cap',
        answers: ['mohammed shami (28 wickets)', 'mohammed shami']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2024 season rewritten the parameters of T20 scoring, with teams breaching the 250-run mark on eight separate occasions and Punjab Kings chasing down 262 against Kolkata Knight Riders. Despite the batting revolution, Kolkata Knight Riders dominated the postseason under mentor Gautam Gambhir and captain Shreyas Iyer, bowling Sunrisers Hyderabad out for 113 in the final at Chepauk and chasing it down in 10.3 overs. Identify the Australian left-arm quick who was named Player of the Match in both Qualifier 1 and the Final, and the KKR opening all-rounder who was crowned tournament MVP for a record third time.',
    a: ['- player of the match in final: mitchell starc (2/14 in 3 overs)', 'sunil narine', 'mitchell starc'],
    fact: '- Player of the Match in final: Mitchell Starc (2/14 in 3 overs).',
    why: 'Starc justified his record ₹24.75 crore auction fee with playoff performances, removing Abhishek Sharma with an unplayable outswinger in the final. Sunil Narine was named MVP for the third time in his career (2012, 2018, 2024).',
    factCheck: 'Virat Kohli won his second career Orange Cap in 2024 with 741 runs for Royal Challengers Bengaluru, while Harshal Patel won his second career Purple Cap with 24 wickets for Punjab Kings. ---',
    parts: [
      {
        label: 'Player of the Match in final',
        answers: ['mitchell starc (2/14 in 3 overs)', 'mitchell starc']
      },
      {
        label: 'Tournament MVP',
        answers: ['sunil narine (488 runs and 17 wickets)', 'sunil narine']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While the championship trophy is decided on the scoreboard, the IPL also awards the \"Fair Play Award\" at the conclusion of every season, decided by points awarded by the on-field match umpires evaluating sportsmanship, respect for the opposition, and adherence to the laws and spirit of the game. Under the calm, composed leadership of MS Dhoni, which franchise holds the all-time record for winning the Fair Play Award the most times in IPL history, lifting it six times (2008, 2010, 2011, 2013, 2014, 2015)?',
    a: ['chennai super kings'],
    fact: 'Chennai Super Kings.',
    why: 'Chennai Super Kings won the Fair Play Award in six of the tournament\'s first eight editions under MS Dhoni, establishing an unmatched reputation for on-field discipline and umpire respect.',
    factCheck: 'In the 2024 season, Sunrisers Hyderabad won the Fair Play Award under the captaincy of Australian paceman Pat Cummins. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Winning the Orange Cap as the tournament\'s leading run-scorer requires extraordinary consistency, but it rarely guarantees a championship victory. Across seventeen seasons between 2008 and 2024, in only four instances has the Orange Cap winner\'s team actually won the IPL title in that same season (Shaun Marsh lost in 2008; Matthew Hayden lost in 2009; Sachin Tendulkar lost in 2010; Chris Gayle lost in 2011 and 2012; Michael Hussey won with CSK in 2013; Robin Uthappa won with KKR in 2014; Ruturaj Gaikwad won with CSK in 2021). Who was the only other batsman to win both the Orange Cap and the IPL championship trophy in the very same season, doing so in 2021 with Chennai Super Kings?',
    a: ['ruturaj gaikwad (635 runs in 2021 for chennai super kings)', 'ruturaj gaikwad', 'chennai super kings'],
    fact: 'Ruturaj Gaikwad (635 runs in 2021 for Chennai Super Kings).',
    why: 'Gaikwad (2021), Robin Uthappa (2014 for KKR), and Michael Hussey (2013 for CSK) are among the few players in tournament history whose teams lifted the championship trophy in the same year they won the Orange Cap. (In 2013, CSK actually lost the final to MI, meaning Hussey did not win the title!). Therefore, Robin Uthappa (2014) and Ruturaj Gaikwad (2021) stand as the only two Orange Cap winners in IPL history whose teams won the championship final that season.',
    factCheck: 'In 2016, Virat Kohli scored 973 runs and lost the final; in 2018, Kane Williamson scored 735 runs and lost the final; in 2022, Jos Buttler scored 863 runs and lost the final; in 2023, Shubman Gill scored 890 runs and lost the final. ## PART 6: FAMOUS MATCHES, FINALS, SUPER OVERS, AND TURNING POINTS (Q101–Q120) ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the final league game of the 2014 season at the Wankhede Stadium, Rajasthan Royals posted a formidable 189/4, featuring half-centuries from Sanju Samson and Karun Nair. For Mumbai Indians to edge out Rajasthan for the fourth playoff spot on Net Run Rate, mathematical calculations dictated that they had to chase down the target of 190 in exactly 14.3 overs. Corey Anderson played a miraculous innings of 95* off 44 balls, bringing Mumbai to 189 at the end of the 14.3 overs with scores tied. As Rajasthan began celebrating their qualification, statisticians urgently alerted officials and team dugouts that if Mumbai hit a boundary (4 or 6) on the next delivery, their run rate over 14.4 overs would still surpass Rajasthan\'s. Who was the incoming Mumbai batsman who smashed James Faulkner\'s full toss over backward square leg for six, celebrated by pulling his jersey over his head, and provoked Rajasthan mentor Rahul Dravid into slamming his cap into the dugout floor?',
    a: ['aditya tare'],
    fact: 'Aditya Tare.',
    why: 'Tare was facing his first delivery of the match after Ambati Rayudu was run out trying a desperate second run off the 14.3rd ball. Faulkner bowled a waist-high full toss on leg stump, which Tare whipped over the fine leg/backward square leg ropes for six, taking Mumbai to 195/5 in 14.4 overs and qualifying them in historic fashion.',
    factCheck: 'Had Mumbai hit a single or two, they would have tied on points and missed out on NRR; only a boundary that elevated their aggregate runs to 193 or above in 14.4 overs could overturn the net run rate deficit. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 26, 2024, at Eden Gardens, Kolkata Knight Riders amassed a colossal 261/6, powered by half-centuries from openers Phil Salt (75 off 33) and Sunil Narine (71 off 32). In reply, Punjab Kings executed the highest successful run chase in the entire history of Twenty20 cricket worldwide, overhauling the 262-run target with eight balls to spare (262/2 in 18.4 overs). Which English opening batsman spearheaded the chase with an unbeaten 108 off 48 balls, strongly supported by Shashank Singh\'s blistering 68* off 28 balls?',
    a: ['jonny bairstow'],
    fact: 'Jonny Bairstow.',
    why: 'Bairstow had been dropped in previous matches due to poor form but was recalled and struck 8 fours and 9 sixes. Prabhsimran Singh gave a flying start with 54 off 20, and Shashank Singh smashed 8 sixes in his 28-ball 68* to make 262 look routine.',
    factCheck: 'During this match, Punjab Kings smashed 24 sixes, breaking the record for the most sixes hit by any team in a single IPL innings. Combined with KKR\'s 18 sixes, the match aggregate of 42 sixes was an all-time men\'s T20 record. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In a high-scoring clash at Sharjah in September 2020, Kings XI Punjab posted 223/2, led by Mayank Agarwal\'s 106. In the chase, Rajasthan Royals made a tactical gamble by promoting a Haryana all-rounder to No. 4 ahead of specialist batsmen. The move initially looked disastrous as the batsman struggled for timing, crawling to 8 runs off his first 19 deliveries and putting immense pressure on Sanju Samson. With 51 needed off the last three overs, he produced one of the most stunning mid-innings turnarounds in IPL history, blasting five sixes in the 18th over off a Caribbean fast bowler to turn the match on its head. Identify the batsman and the bowler he dismantled.',
    a: ['rahul tewatia (batsman) and sheldon cottrell (bowler)', 'rahul tewatia', 'sheldon cottrell'],
    fact: 'Rahul Tewatia (batsman) and Sheldon Cottrell (bowler).',
    why: 'Tewatia hit Cottrell for sixes off the 1st, 2nd, 3rd, 4th, and 6th deliveries of the 18th over (30 runs off the over), racing from 17 off 23 balls to 47 off 29 balls before falling for 53 off 31. Rajasthan chased down 224, then the highest successful run chase in IPL history.',
    factCheck: 'Jofra Archer finished the job in the 19th over by smashing two consecutive sixes off Mohammed Shami, securing victory with three balls to spare. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 23, 2017, at Eden Gardens, Kolkata Knight Riders were bowled out for a modest 131 in 19.3 overs, with Royal Challengers Bangalore leg-spinner Yuzvendra Chahal taking 3/16. What followed was the most catastrophic batting collapse in IPL history. Boasting a top order that featured Chris Gayle, Virat Kohli, AB de Villiers, and Kedar Jadhav, RCB were obliterated in just 9.4 overs (58 balls), crashing to 49 all-out—the lowest total in IPL history. Which three KKR fast bowlers shared nine wickets between them (taking three wickets each)?',
    a: ['nathan coulter-nile (3/21), chris woakes (3/6), and colin de grandhomme (3/4)', 'nathan coulter-nile', 'chris woakes', 'nathan coulter', 'nile', 'colin', 'grandhomme', 'umesh yadav'],
    fact: 'Nathan Coulter-Nile (3/21), Chris Woakes (3/6), and Colin de Grandhomme (3/4).',
    why: 'Coulter-Nile ripped open the top order (dismissing Kohli for 0, de Villiers for 8, and Jadhav for 9). Woakes took 3/6, and Colin de Grandhomme polished off the tail with 3/4. No RCB batsman reached double figures, with Kedar Jadhav\'s 9 being the highest individual score.',
    factCheck: 'Coincidentally, exactly four years earlier on the exact same date—April 23, 2013—RCB had scored the highest total in IPL history at the time: 263/5 against Pune Warriors India, courtesy of Chris Gayle\'s 175*. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 23, 2013, at the M. Chinnaswamy Stadium, Royal Challengers Bangalore batsman Chris Gayle unleashed the most destructive individual innings in professional cricket history against Pune Warriors India. Gayle brought up his century in just 30 deliveries (the fastest hundred in T20 history) and finished on an unbeaten 175 off 66 balls, containing 13 fours and 17 sixes. RCB\'s total of 263/5 stood as the highest team score in IPL history for eleven years. Amidst this carnage where every Pune bowler went at an economy rate between 13.0 and 21.0, which young Indian fast bowler bowled an extraordinary spell of 4 overs, 0 maidens, 0 wickets, and conceded only 23 runs (economy rate 5.75)?',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'While Aaron Finch, Ashok Dinda, Mitchell Marsh, and Ali Murtaza were hammered across Bengaluru, Bhuvneshwar Kumar bowled with exceptional discipline and swing, conceding just 23 runs in his four overs without a single six hit off him.',
    factCheck: 'Gayle also took the ball in the final over of Pune\'s reply, taking 2 wickets for 5 runs in his solitary over, securing a 130-run victory. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 9, 2023, at the Narendra Modi Stadium in Ahmedabad, Gujarat Titans posted 204/4, and their stand-in captain Rashid Khan took a second-innings hat-trick to put Kolkata Knight Riders on the brink of defeat. With 29 runs required from the final six balls, Gujarat left-arm seamer Yash Dayal was tasked with bowling the 20th over. After Umesh Yadav took a single off the first delivery, KKR required 28 runs from the remaining 5 balls. Which Aligarh-born left-handed batsman struck five consecutive sixes into the Ahmedabad night sky to pull off an impossible victory?',
    a: ['rinku singh'],
    fact: 'Rinku Singh.',
    why: 'Rinku hit sixes off balls 2, 3, 4, 5, and 6: over wide extra cover, backward square leg, long-off, long-on, and straight back over the bowler\'s head, finishing on 48* off 21 balls.',
    factCheck: '29 runs was the highest target successfully chased in the 20th over of any match in IPL history, eclipsing Rising Pune Supergiant\'s 23 runs chased against Kings XI Punjab in 2016 (courtesy of MS Dhoni hitting Axar Patel). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On March 25, 2019, during a league match between Rajasthan Royals and Kings XI Punjab at the Sawai Mansingh Stadium in Jaipur, Rajasthan were comfortably placed at 108/1 in the 13th over chasing 185, with Jos Buttler in imperious form on 69 off 43 balls. As Punjab captain Ravichandran Ashwin ran in to bowl the pen-ultimate ball of the 13th over, he paused in his delivery stride, noticed Buttler leaving his crease backing up, and removed the bails without releasing the ball, appealing for a run out. Buttler was given out by the third umpire, sparking a global storm regarding the \'Spirit of Cricket\' vs the Laws of the Game. In which year did the Marylebone Cricket Club (MCC) officially update the Laws of Cricket to reclassify this dismissal from Law 41 (\'Unfair Play\') to Law 38 (\'Run Out\'), validating the bowler\'s action as a legitimate dismissal?',
    a: ['2022', '2022 (effective october 1, 2022)', 'october 2022'],
    fact: '2022 (effective October 1, 2022).',
    why: 'The MCC updated the Laws in March 2022, shifting the non-striker run-out from the \'Unfair Play\' section to the standard \'Run Out\' law, stating that the non-striker is responsible for staying within the crease until the ball is released.',
    factCheck: 'Following Buttler\'s dismissal, Rajasthan Royals suffered a massive collapse, losing 7 wickets for 56 runs, and fell 14 runs short of Punjab\'s total. ## PART 7: BATTING, BOWLING, FIELDING, WICKETKEEPING, AND CAPTAINCY RECORD CASE STUDIES (Q121–Q140) ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While Indian legends dominate the total aggregate run tallies due to sheer longevity, no overseas cricketer has stamped his authority on IPL batting records quite like this pugnacious left-handed opener. Across a stellar career representing Delhi Daredevils, Sunrisers Hyderabad, and Delhi Capitals, he amassed 62 half-centuries and 4 centuries—making him the only overseas batsman with over 65 fifty-plus scores in tournament history. Furthermore, he remains the only player in IPL history to win the prestigious Orange Cap three separate times (2015, 2017, and 2019). Identify this Australian powerhouse who also captained his franchise to the 2016 championship.',
    a: ['david warner'],
    fact: 'David Warner.',
    why: 'Warner scored 6,565 IPL runs across 184 matches at an average of 40.52 and a strike rate of 139.77. His three Orange Cap seasons: 562 runs (2015), 641 runs (2017), and 692 runs (2019). He also captained Sunrisers Hyderabad to their maiden title in 2016 (scoring 848 runs in that season, finishing second to Virat Kohli).',
    factCheck: 'Warner holds the record for the most consecutive seasons scoring 500+ runs in the IPL, doing so in six consecutive editions between 2014 and 2019. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For eleven years, Pakistani left-arm paceman Sohail Tanvir\'s 6/14 for Rajasthan Royals against Chennai Super Kings in the inaugural 2008 season stood as the undisputed holy grail of IPL bowling figures. On April 6, 2019, at the Rajiv Gandhi International Stadium in Hyderabad, Mumbai Indians handed an IPL debut to a young Antiguan fast bowler who had been flown in as an injury replacement for Adam Milne. Defending a modest total of 136, he produced a spell of searing pace and bounce, taking 6 wickets for just 12 runs in 3.4 overs to dismantle Sunrisers Hyderabad for 96. Name this West Indian fast bowler who holds the best bowling figures in IPL history.',
    a: ['alzarri joseph'],
    fact: 'Alzarri Joseph.',
    why: 'Joseph took 6/12 on his IPL debut, dismissing David Warner, Vijay Shankar, Deepak Hooda, Rashid Khan, Bhuvneshwar Kumar, and Siddarth Kaul, breaking Tanvir\'s long-standing record of 6/14.',
    factCheck: 'Remarkably, Joseph\'s fairytale debut was cut short later that same season when he suffered a severe dislocated right shoulder while fielding on the boundary against Rajasthan Royals, ruling him out of the rest of the 2019 tournament. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Wicketkeeping in Twenty20 cricket requires lightning-fast hand speed, anticipation, and supreme fitness. In the history of the IPL, one captain-wicketkeeper stands peerless at the top of the dismissals chart, having accumulated over 190 dismissals (including more than 145 catches and over 42 stumpings). His hand speed behind the stumps was measured at a world-record 0.12 seconds when he stumped Gujarat Titans opener Shubman Gill off Ravindra Jadeja in the 2023 final. Identify this legendary cricketer who has also effected the most stumpings in IPL history.',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Dhoni has effected 190+ dismissals across his IPL career for Chennai Super Kings and Rising Pune Supergiant. His 42+ stumpings are an all-time tournament record, well ahead of Dinesh Karthik (37 stumpings).',
    factCheck: 'Dhoni also holds the IPL record for the most catches taken by a wicketkeeper in a single match (4 catches against Delhi Daredevils in 2013). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For over a decade, Suresh Raina\'s agility inside the circle and on the boundary earned him the reputation as the finest fielder in IPL history, retiring with a benchmark record of 109 outfield catches for Chennai Super Kings and Gujarat Lions. During the 2024 season, which iconic former Indian captain and Royal Challengers Bengaluru batsman surpassed Raina\'s long-standing tally to become the all-time leader for the most catches taken by an outfield player in IPL history, crossing 114 catches?',
    a: ['virat kohli'],
    fact: 'Virat Kohli.',
    why: 'Kohli overtook Suresh Raina\'s tally of 109 catches during the 2024 season against Punjab Kings at Mullanpur, becoming the first outfield fielder in IPL history to surpass 110 catches.',
    factCheck: 'Kieron Pollard ranks third on the all-time outfield catching list with 103 catches, all taken while representing a single franchise—Mumbai Indians. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Captaincy in the IPL is notorious for its volatility, with franchises routinely sacking captains after a single mediocre campaign. However, between 2013 and 2020, one Indian batsman oversaw the most dominant dynasty in IPL history. Taking over leadership mid-season in 2013 from Australian great Ricky Ponting, he led his franchise to championship titles in 2013, 2015, 2017, 2019, and 2020—winning five IPL trophies in just eight seasons of captaincy. Identify this Mumbai Indians leader.',
    a: ['rohit sharma'],
    fact: 'Rohit Sharma.',
    why: 'Rohit Sharma led Mumbai Indians in 158 matches, winning 87 and losing 67 (win percentage 56.32%), capturing five titles. He never lost an IPL final as captain (winning in 2013, 2015, 2017, 2019, and 2020).',
    factCheck: 'Rohit Sharma also won an IPL title as a player for Deccan Chargers in 2009, giving him six IPL winner\'s medals in total—tied with Ambati Rayudu for the most in IPL history. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While low-scoring matches frequently occur in rain-shortened fixtures, defending a sub-120 total across a complete 20-over second innings requires extraordinary bowling discipline and tactical squeeze. On May 20, 2009, at Kingsmead in Durban during the South African edition, Chennai Super Kings were strangled by Kings XI Punjab\'s bowlers, limping to 116/9 in their 20 overs (Parthiv Patel top-scoring with 32). In response, CSK\'s spin trio of Muttiah Muralitharan (2/8 in 4 overs), Ravichandran Ashwin (2/13), and Suresh Raina (2/17), backed by Lakshmipathy Balaji, suffocated Punjab to 92/8 in 20 overs, winning by 24 runs. What historical milestone does this 116/9 total hold in the annals of the IPL?',
    a: ['Lowest total defended in a full 20 over match', 'Lowest first innings total successfully defended', 'Lowest total defended in IPL history'],
    fact: 'It is the lowest first-innings total successfully defended by any team across a full, uninterrupted 20-over match in IPL history.',
    why: 'CSK\'s 116/9 against Kings XI Punjab at Durban remains the lowest score defended in 20 overs. (Sunrisers Hyderabad defended 118 against Mumbai Indians at the Wankhede in 2018, but MI were bowled out for 87 in 18.5 overs; CSK restricted Punjab for the full 20 overs).',
    factCheck: 'Muttiah Muralitharan\'s figures of 4-0-8-2 included 16 dot balls, conceding just one boundary in his entire spell. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The Purple Cap recognizes the tournament\'s leading wicket-taker, but reaching 30 wickets in a single IPL campaign has been accomplished by only two bowlers in history. In 2013, West Indian death-bowling maestro Dwayne Bravo established a record by taking 32 wickets in 18 matches for Chennai Super Kings, utilizing dipping slower-ball yorkers. Eight years later, in the 2021 season, which Royal Challengers Bangalore medium-pacer equalled Bravo\'s all-time record by claiming 32 wickets in just 15 matches (at an average of 14.34), including a five-wicket haul and a hat-trick against Mumbai Indians?',
    a: ['harshal patel'],
    fact: 'Harshal Patel.',
    why: 'Harshal Patel took 32 wickets in 2021, matching Bravo\'s 2013 tally. He did so in three fewer matches (15 matches compared to Bravo\'s 18), taking 5/27 in the tournament opener against MI and a hat-trick (Hardik Pandya, Kieron Pollard, Rahul Chahar) in the reverse fixture in Dubai.',
    factCheck: 'Harshal Patel repeated his Purple Cap triumph in the 2024 season with Punjab Kings (taking 24 wickets), joining Bhuvneshwar Kumar and Dwayne Bravo as the only bowlers to win multiple Purple Caps. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Hitting sixes is the lifeblood of T20 entertainment, but one Jamaican titan turned clear boundary-clearing into an industrialized art form. Across 142 IPL matches representing Kolkata Knight Riders, Royal Challengers Bangalore, and Kings XI Punjab, he smashed an unprecedented 357 sixes—averaging an astonishing 2.51 sixes per match. No other cricketer in IPL history has crossed the 300-six barrier, with his closest competitors (Rohit Sharma and AB de Villiers) trailing by over seventy sixes. Name this legendary batsman.',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle\'s 357 sixes came in just 141 innings (4,965 runs, with over 43% of his total runs coming purely from sixes). Rohit Sharma sits second on the list with 280 sixes in 257 matches, while AB de Villiers hit 251 sixes in 184 matches.',
    factCheck: 'Gayle hit 59 sixes in the 2012 season alone (in 15 matches), which remains the all-time record for the most sixes hit by an individual batsman in a single IPL season. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While modern power-hitters measure their greatness in sixes, traditional strokeplay and placement have allowed one Delhi-born left-handed opener to accumulate more boundaries along the turf than anyone else in IPL history. Over a career spanning Delhi Daredevils, Mumbai Indians, Deccan Chargers, Sunrisers Hyderabad, Delhi Capitals, and Punjab Kings, he became the first batsman to breach the 700-four milestone, finishing with an unmatched 768 fours in 222 matches. Who is this veteran opener nicknamed \'Gabbar\'?',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan scored 6,769 IPL runs (second on the all-time run-scorers list behind Virat Kohli), hitting 768 fours and 152 sixes. Virat Kohli ranks second in all-time fours with 705 boundaries.',
    factCheck: 'Dhawan won the IPL championship with Sunrisers Hyderabad in 2016, scoring 501 runs as the perfect foil to David Warner\'s blistering 848. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Longevity at the highest level inevitably comes with its share of ignominious failures. In IPL history, three prominent Indian batsmen share the unwanted record for recording the most ducks (dismissals for zero) in tournament history, each having walked back to the dugout without scoring on 17 separate occasions. Two of them are seasoned wicketkeeper-finishers who have represented multiple franchises (including KKR and RCB), while the third is an iconic five-time title-winning captain and top-order batsman. Identify these three cricketers who share the record with 17 ducks each (later joined by Glenn Maxwell).',
    a: ['dinesh karthik, rohit sharma, and piyush chawla / glenn maxwell', 'rohit sharma', 'dinesh karthik', 'glenn maxwell', 'piyush chawla'],
    fact: 'Dinesh Karthik, Rohit Sharma, and Piyush Chawla / Glenn Maxwell.',
    why: 'Dinesh Karthik (257 matches) and Rohit Sharma (257 matches) share the record with 17 ducks each in the IPL. Glenn Maxwell also recorded his 17th duck during the 2024 season with RCB.',
    factCheck: 'Despite his 17 ducks, Rohit Sharma has scored over 6,600 runs and two centuries in the IPL, illustrating the high-risk nature of top-order powerplay hitting. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For six years, Sunrisers Hyderabad pacer Basil Thampi\'s bowling figures of 0/70 in four overs against Royal Challengers Bangalore at the M. Chinnaswamy Stadium in 2018 stood as the most expensive four-over spell in IPL history. On April 24, 2024, at the Arun Jaitley Stadium in Delhi, Gujarat Titans veteran seam bowler Mohit Sharma suffered a catastrophic day with the ball against Delhi Capitals. Facing an onslaught from Rishabh Pant and Tristan Stubbs, he leaked 31 runs in the 20th over alone, finishing with which bowling figures that established a new all-time worst record in IPL history?',
    a: ['0/73', '0-73', '0 for 73', '0 wickets for 73 runs', '0/73 in 4 overs'],
    fact: '0 wickets for 73 runs in 4 overs (0/73, economy rate 18.25).',
    why: 'Mohit conceded 12, 16, 14, and 31 runs across his four overs. Rishabh Pant smashed him for 3 sixes and 2 fours in the final over (scoring 31 runs) to push Delhi Capitals to 224/4.',
    factCheck: 'Just one season earlier in 2023, Mohit Sharma had been the joint second-highest wicket-taker in the IPL with 27 wickets at an economy rate of 8.17, highlighting the volatile nature of T20 death bowling. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 22, 2024, at the Sawai Mansingh Stadium in Jaipur, Rajasthan Royals played Mumbai Indians. In the eighth over of Mumbai\'s innings, a Haryana leg-spinner had Mohammad Nabi caught and bowled for 23. This dismissal was historic: it made him the first bowler in the seventeen-year history of the Indian Premier League to reach the magical milestone of 200 wickets. A former national junior chess champion who spent eight seasons as the bowling linchpin of Royal Challengers Bangalore before moving to Rajasthan, identify this cunning wrist-spinner.',
    a: ['yuzvendra chahal'],
    fact: 'Yuzvendra Chahal.',
    why: 'Chahal took his 200th wicket in his 153rd IPL match. He had previously broken Dwayne Bravo\'s record of 183 wickets in May 2023 to become the IPL\'s all-time leading wicket-taker.',
    factCheck: 'Chahal won the Purple Cap in 2022 with Rajasthan Royals, taking 27 wickets, which included a five-wicket haul and a hat-trick against Kolkata Knight Riders at Brabourne Stadium. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Scoring a century in Twenty20 cricket is rare; scoring hundreds in consecutive matches was long considered impossible in a tournament as fiercely contested as the IPL. In October 2020 during the UAE edition, which Delhi Capitals opening batsman made history by becoming the first player in IPL history to score centuries in back-to-back games, striking 101* off 58 balls against Chennai Super Kings in Sharjah, followed three days later by 106* off 61 balls against Kings XI Punjab in Dubai?',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan achieved the back-to-back ton feat on October 17 and October 20, 2020. Jos Buttler (2022 for Rajasthan Royals) and Shubman Gill (2023 for Gujarat Titans) and Virat Kohli (2023 for RCB) later joined him in scoring centuries in consecutive matches.',
    factCheck: 'Remarkably, despite Dhawan\'s unbeaten 106* against Kings XI Punjab, Delhi Capitals actually lost the match by five wickets, as no other Delhi batsman scored more than 14 runs. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On September 24, 2020, at the Dubai International Cricket Stadium, Kings XI Punjab captain KL Rahul delivered an exhibition of classical, high-octane hitting against his former franchise, Royal Challengers Bangalore. Benefiting from two dropped catches by Virat Kohli in the deep, Rahul tore into Dale Steyn and Shivam Dube in the death overs, blasting 14 fours and 7 sixes. He finished unbeaten on 132 off 69 balls, breaking Rishabh Pant\'s 128* (set in 2018 for Delhi Daredevils) to claim what prestigious tournament record?',
    a: ['Highest individual score by an Indian batsman in IPL history', 'Highest individual score by an Indian in IPL history', 'Highest score by an IPL captain'],
    fact: 'The highest individual score by an Indian batsman in IPL history (and the highest score by an IPL captain in tournament history).',
    why: 'Rahul\'s 132* surpassed Rishabh Pant\'s 128* vs SRH (2018) and Murali Vijay\'s 127 vs RR (2010). It remains the highest score by an Indian player and the fourth-highest overall in IPL history (behind Gayle\'s 175*, McCullum\'s 158*, and de Kock\'s 140*).',
    factCheck: 'Rahul took 26 runs off Dale Steyn\'s 19th over, propelling Kings XI Punjab to 206/3 before bowling RCB out for 109 to secure a 97-run victory. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While T20 cricket celebrates boundary-hitters, bowling dot balls is the ultimate metric of control. One Uttar Pradesh swing bowler, known for his ability to move the new ball both ways inside the powerplay and execute knuckle-balls at the death, holds the all-time IPL record for bowling the most dot balls in tournament history, having delivered over 1,600 dot balls across his career for Pune Warriors India and Sunrisers Hyderabad. He is also the only Indian bowler to win the Purple Cap in consecutive seasons (2016 and 2017). Name him.',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'Bhuvneshwar Kumar has bowled over 1,600 dot balls in 176 IPL matches (taking 181 wickets with an exceptional career economy rate under 7.60). He took 23 wickets in 2016 (title-winning year for SRH) and 26 wickets in 2017 to claim back-to-back Purple Caps.',
    factCheck: 'Bhuvneshwar holds the IPL record for bowling the most dot balls in powerplay overs (overs 1–6) in the competition\'s history. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the inaugural 2008 season, despite dozens of international superstars taking part, only six centuries were scored, none by an Indian player. That changed on May 21, 2009, at SuperSport Park in Centurion, South Africa. Opening the batting for Royal Challengers Bangalore against the Deccan Chargers in the final league game, a 19-year-old from Nainital, Uttarakhand, who had won the U-19 World Cup with Virat Kohli the previous year, batted through the innings to score an unbeaten 114 off 73 balls with 10 fours and 4 sixes. Who was this young prodigy, who remains the youngest player to score a century in IPL history?',
    a: ['manish pandey (aged 19 years and 253 days)', 'manish pandey'],
    fact: 'Manish Pandey (aged 19 years and 253 days).',
    why: 'Pandey\'s 114* made him the first Indian batsman to score an IPL hundred and the youngest centurion in tournament history. Rishabh Pant (20 years, 218 days in 2018) and Devdutt Padikkal (20 years, 289 days in 2021) are the next youngest Indian centurions.',
    factCheck: 'Pandey\'s century propelled RCB into the 2009 semi-finals, where they eventually finished as runners-up to Deccan Chargers. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2010 mini-auction in Mumbai operated under a strict individual player bidding ceiling of $750,000 imposed by the IPL Governing Council to prevent runaway spending. When 22-year-old Trinidadian sensation Kieron Pollard came up for bidding following his explosive displays in the 2009 Champions League Twenty20, four franchises—Mumbai Indians, Chennai Super Kings, Royal Challengers Bangalore, and Kolkata Knight Riders—all bid the maximum allowed sum of $750,000. Under tournament regulations, how was the deadlock broken, who won the player, and where did the excess financial outlay go?',
    a: ['the deadlock was broken via a \"silent tie-breaker bid\" submitted in sealed envelopes to the ipl governing council; mumbai indians won pollard with the highest undisclosed bid, and the excess money went directly to the bcci/ipl, not to the player', 'mumbai indians', 'governing council', 'pollard'],
    fact: 'The deadlock was broken via a \"silent tie-breaker bid\" submitted in sealed envelopes to the IPL Governing Council; Mumbai Indians won Pollard with the highest undisclosed bid, and the excess money went directly to the BCCI/IPL, not to the player.',
    why: 'Under the 2010 auction rules, when multiple franchises hit the $750,000 cap, each submitted a secret written bid representing the additional amount they were willing to pay. Pollard received the maximum salary of $750,000, while Mumbai Indians\' secret bid (rumoured to be over $2 million) was paid directly into the IPL\'s central revenue pool.',
    factCheck: 'New Zealand fast bowler Shane Bond hit the exact same $750,000 ceiling in the very same auction; Kolkata Knight Riders won him in a silent tie-breaker against Deccan Chargers. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On December 19, 2023, the IPL held its player auction outside India for the first time in history, convening at the Coca-Cola Arena in Dubai. Earlier in the afternoon, Sunrisers Hyderabad had stunned observers by acquiring Australian World Cup-winning captain Pat Cummins for INR 20.50 crore, making him the first player in IPL history to breach the 20-crore barrier. Just two hours later, an intense bidding war erupted between Gujarat Titans and Kolkata Knight Riders for Cummins\'s Australian teammate, a lethal left-arm fast bowler who had not played in the IPL since 2015. KKR ultimately secured him for an eye-watering INR 24.75 crore ($2.98 million). Name this bowler who stands as the most expensive player in IPL auction history.',
    a: ['mitchell starc'],
    fact: 'Mitchell Starc.',
    why: 'Starc was bought by Kolkata Knight Riders for INR 24.75 crore, shattering Cummins\'s short-lived record of 20.50 crore. Despite an inconsistent league stage, Starc proved his worth by winning Player of the Match awards in both Qualifier 1 and the 2024 Final to deliver KKR\'s third championship.',
    factCheck: 'Starc\'s price tag meant he earned approximately INR 7.3 lakh ($8,800) for every single legal delivery he bowled during the 2024 season. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the February 2021 mini-auction in Chennai, Rajasthan Royals, Punjab Kings, and Royal Challengers Bangalore engaged in a ferocious bidding war for an experienced South African bowling all-rounder known for his yorkers, slower balls, and lower-order power-hitting. When the gavel finally fell, Rajasthan Royals had secured his services for INR 16.25 crore, officially breaking Yuvraj Singh\'s six-year record to make him the most expensive overseas cricketer in IPL auction history at that time. Name this cricketer.',
    a: ['chris morris'],
    fact: 'Chris Morris.',
    why: 'Morris was purchased for INR 16.25 crore (surpassing Yuvraj\'s 16 crore in 2015 and Pat Cummins\'s 15.5 crore in 2020). He justified the price tag in his very first season for Rajasthan, taking 15 wickets in 11 matches, before retiring from professional cricket in early 2022.',
    factCheck: 'Morris had been released by Royal Challengers Bangalore ahead of the 2021 auction after having played for them in 2020 on a 10-crore contract. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While international superstars regularly command massive fees, the 2016 player auction witnessed an uncapped Indian domestic all-rounder ignite the most shocking bidding war in auction folklore. Having impressed as a lower-order slogger and left-arm orthodox spinner for Chennai Super Kings, he entered the 2016 auction with a base price of just INR 30 lakh. A fierce tussle between Rising Pune Supergiant and Delhi Daredevils saw his price skyrocket until Delhi secured him for an astonishing INR 8.5 crore—making him the most expensive Indian player in the entire 2016 auction, surpassing even Yuvraj Singh (INR 7 crore). Name this Delhi-born cricketer.',
    a: ['pawan negi'],
    fact: 'Pawan Negi.',
    why: 'Negi was bought for INR 8.5 crore (approx. $1.25 million). He had an underwhelming season for Delhi Daredevils, scoring just 57 runs and taking one wicket in eight matches, and was released the following year, moving to RCB for INR 1 crore.',
    factCheck: 'Remarkably, shortly after the auction, Negi was selected for India\'s 2016 ICC World Twenty20 squad, making his international T20I debut against the United Arab Emirates in the 2016 Asia Cup. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While five franchises enthusiastically embraced the Icon Player designation in 2008, two of the original eight franchises deliberately opted NOT to nominate an Icon Player, choosing instead to enter the auction with complete financial flexibility and zero mandatory 15% salary premiums. One of these franchises drafted an Australian bowling legend for just $450,000 and won the championship, while the other spent heavily on international superstars (Adam Gilchrist, Herschelle Gibbs, Andrew Symonds). Identify the two original franchises that rejected having an Icon Player in 2008.',
    a: ['rajasthan royals and deccan chargers', 'rajasthan royals', 'deccan chargers'],
    fact: 'Rajasthan Royals and Deccan Chargers.',
    why: 'Rajasthan Royals declined an Icon Player (having no obvious local international marquee) and appointed Shane Warne as captain-coach ($450,000). Deccan Chargers could have nominated VVS Laxman as an Icon, but Laxman voluntarily stepped aside to allow the franchise full auction purse flexibility, allowing Deccan to acquire Andrew Symonds ($1.35 million) and Adam Gilchrist ($700,000).',
    factCheck: 'Laxman was bought by Deccan Chargers in the normal auction pool for $375,000 and served as their captain in the inaugural season. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Ahead of the 2010 IPL season, young Saurashtra all-rounder Ravindra Jadeja, who had been a vital component of Rajasthan Royals\' 2008 title-winning squad, was handed a complete one-year ban from participating in the IPL by the IPL Governing Council following an inquiry led by Lalit Modi. What specific regulatory violation did Jadeja commit that led to this severe disciplinary ban?',
    a: ['he attempted to negotiate a more lucrative financial contract with another franchise (mumbai indians) outside the formal player auction and renewal guidelines while still under contract with rajasthan royals', 'mumbai indians', 'rajasthan royals'],
    fact: 'He attempted to negotiate a more lucrative financial contract with another franchise (Mumbai Indians) outside the formal player auction and renewal guidelines while still under contract with Rajasthan Royals.',
    why: 'Under IPL player regulations, domestic players who were under existing franchise contracts could not negotiate directly with rival franchises or sign unauthorized third-party agreements. Jadeja failed to sign the renewal terms offered by Rajasthan Royals and held unauthorized contract discussions with Mumbai Indians, resulting in a full season ban for the 2010 edition.',
    factCheck: 'Jadeja returned to the IPL in 2011, entering the mega-auction where he was purchased by the newly formed Kochi Tuskers Kerala for $950,000. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2011 mega-auction in Bengaluru, one of the most destructive white-ball batsmen in world cricket was completely ignored. Having spent three indifferent seasons with Kolkata Knight Riders and suffering from abdominal muscle issues, he went through the entire auction with an asking base price of $400,000 without a single franchise raising a paddle. Weeks into the tournament, Royal Challengers Bangalore suffered a blow when Australian left-arm fast bowler Dirk Nannes was ruled out with a side strain. Who did RCB sign as Nannes\'s replacement, transforming the history of the franchise?',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'RCB captain Daniel Vettori and team management signed Gayle as an injury replacement for bowler Dirk Nannes. Gayle landed in India, scored 102* off 55 balls against his former team KKR in his very first game, and went on to win the Orange Cap with 608 runs in just 12 matches.',
    factCheck: 'Gayle would win consecutive Orange Caps in 2011 (608 runs) and 2012 (733 runs), establishing RCB as the most entertaining batting powerhouse of that era. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2008 and 2010, Kolkata Knight Riders were the IPL\'s biggest underachievers, failing to qualify for the semi-finals in three consecutive campaigns despite massive commercial backing. In the 2011 mega-auction, KKR management made the radical decision not to retain iconic hometown hero Sourav Ganguly, deciding to start with a completely clean slate. In the auction room, they engaged in an all-out bidding war, ultimately paying a world-record $2.4 million (approx. INR 11.04 crore) for a fierce Delhi opening batsman and appointing him captain. Name this leader who transformed KKR into two-time champions (2012, 2014).',
    a: ['gautam gambhir'],
    fact: 'Gautam Gambhir.',
    why: 'Gambhir\'s $2.4 million fee was the highest bid in the 2011 auction and made him the most expensive cricketer in IPL history up to that point. He led KKR for seven seasons (2011–2017), qualifying for the playoffs five times and winning two IPL trophies.',
    factCheck: 'Gambhir returned to Kolkata Knight Riders in 2024 as Team Mentor, guiding the franchise to their third IPL championship title. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2018 mega-auction featured the \'Right to Match\' (RTM) card, which allowed franchises to buy back their former players by matching the highest bid made by any other franchise on the auction floor. When 19-year-old Afghan mystery leg-spinner Rashid Khan came up for bidding, Kings XI Punjab made an aggressive push, bidding all the way to INR 9 crore. Just as Punjab believed they had secured the world\'s most coveted T20 spinner, which franchise exercised their RTM card to instantly retain him?',
    a: ['sunrisers hyderabad'],
    fact: 'Sunrisers Hyderabad.',
    why: 'Sunrisers Hyderabad exercised their RTM card at INR 9 crore to retain Rashid Khan. He proved worth every rupee, taking 21 wickets in 2018 and leading SRH to the final.',
    factCheck: 'Sunrisers Hyderabad used all three of their available RTM cards in the 2018 auction: retaining Shikhar Dhawan (INR 5.2 crore), Deepak Hooda (INR 3.6 crore), and Rashid Khan (INR 9 crore). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The Most Valuable Player (MVP) award—originally known as Player of the Tournament—is the highest individual honor awarded at the conclusion of an IPL season. For over a decade, Australian all-rounder Shane Watson was the only cricketer to win the award twice (2008 and 2013). In 2024, a Caribbean maestro made tournament history by claiming the MVP award for an unprecedented third time, having reinvented himself as a lethal top-order opening batsman (scoring 488 runs at a strike rate of 180.74) while taking 17 wickets with an economy rate of 6.69 to power Kolkata Knight Riders to the championship. Identify this three-time MVP winner who previously claimed the award in 2012 and 2018.',
    a: ['sunil narine'],
    fact: 'Sunil Narine.',
    why: 'Narine\'s three MVP campaigns: 1. 2012: 24 wickets, economy 5.47 (won IPL title). 2. 2018: 357 runs (strike rate 189.89) and 17 wickets. 3. 2024: 488 runs (including his maiden T20 century against RR) and 17 wickets (won IPL title). He is the only cricketer in IPL history to win three Player of the Tournament/MVP awards.',
    factCheck: 'Narine\'s maiden T20 century came on April 16, 2024, at Eden Gardens, scoring 109 off 56 balls against Rajasthan Royals. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the seventeen editions of the IPL from 2008 to 2024, the Purple Cap has been heavily dominated by fast bowlers, with pacers claiming fourteen of the seventeen awards. In tournament history, only three spin bowlers have ever succeeded in topping the season wicket charts to claim the Purple Cap. The first was a left-arm orthodox spinner from Odisha in 2010; the second was a 40-year-old South African leg-spinner in 2019; and the third was a crafty Indian wrist-spinner in 2022. Identify these three spinners who broke the pacers\' monopoly.',
    a: ['pragyan ojha (2010, deccan chargers — 21 wickets), imran tahir (2019, chennai super kings — 26 wickets), and yuzvendra chahal (2022, rajasthan royals — 27 wickets)', 'yuzvendra chahal', 'chennai super kings', 'rajasthan royals', 'deccan chargers', 'pragyan ojha', 'imran tahir'],
    fact: 'Pragyan Ojha (2010, Deccan Chargers — 21 wickets), Imran Tahir (2019, Chennai Super Kings — 26 wickets), and Yuzvendra Chahal (2022, Rajasthan Royals — 27 wickets).',
    why: '- Ojha took 21 wickets in 16 matches at an economy of 7.29 in 2010. - Tahir took 26 wickets in 17 matches at an economy of 6.69 in 2019. - Chahal took 27 wickets in 17 matches at an economy of 7.75 in 2022. No other spinners have won the Purple Cap.',
    factCheck: 'Sunil Narine and Rashid Khan, despite their legendary T20 status, have never won a Purple Cap in their IPL careers, primarily because opposition teams frequently play them out defensively without taking risks. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When Sunrisers Hyderabad captain David Warner was banned from the 2018 IPL following the Newlands ball-tampering scandal, SRH turned to New Zealand captain Kane Williamson—widely regarded as a classical Test batsman with a modest T20 reputation. Williamson underwent a stunning technical transformation, opening and batting at No. 3 with sublime aggression. He scored 735 runs in 17 matches at an average of 52.50 with 8 half-centuries (and 28 sixes), leading SRH to the final. What award did Williamson win for this batting exhibition?',
    a: ['the orange cap (leading run-scorer of the 2018 season)', 'the orange cap'],
    fact: 'The Orange Cap (leading run-scorer of the 2018 season).',
    why: 'Williamson\'s 735 runs was the third-highest run tally in a single IPL season at the time (behind Kohli\'s 973 and Warner\'s 848 in 2016). He comfortably beat Rishabh Pant (684 runs) to take the Orange Cap.',
    factCheck: 'Williamson\'s 8 half-centuries in 2018 tied the record for the most fifty-plus scores in a single IPL season with Virat Kohli (2016) and David Warner (2016). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Fast bowling in Twenty20 cricket is fraught with volatility and injury, making sustained wicket-taking consistency over multiple years extraordinarily difficult. Across seventeen seasons of the IPL, only one bowler in history has ever won the Purple Cap in two consecutive seasons. Representing Sunrisers Hyderabad, he took 23 wickets in 2016 to lead his team to the title, and followed it up with 26 wickets in 2017. Name this Meerut-born swing merchant.',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'Bhuvneshwar won the Purple Cap in 2016 (23 wickets in 17 matches, economy 7.42) and 2017 (26 wickets in 14 matches, economy 7.05). He is the only bowler to win consecutive Purple Caps in tournament history.',
    factCheck: 'Dwayne Bravo and Harshal Patel are the only other bowlers to win two Purple Caps, but neither achieved it in back-to-back editions (Bravo won in 2013 and 2015; Harshal won in 2021 and 2024). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Celebrations in cricket rarely match the uninhibited exuberance of this Pakistan-born South African leg-spinner, whose trademark post-wicket celebrations involved running towards the boundary ropes with his arms outstretched. In the 2019 season, representing Chennai Super Kings, he delivered a masterclass in wrist-spin bowling, taking 26 wickets in 17 matches at an economy of 6.69. At the age of 40 years and 46 days, he became the oldest cricketer in IPL history to win the Purple Cap. Name him.',
    a: ['imran tahir'],
    fact: 'Imran Tahir.',
    why: 'Tahir beat his countryman Kagiso Rabada (25 wickets for Delhi Capitals) to win the 2019 Purple Cap. He remains the oldest player to win any major individual statistical award (Orange or Purple Cap) in IPL history.',
    factCheck: 'Tahir took 82 wickets in 59 IPL matches across his career for Delhi Daredevils, Rising Pune Supergiant, and Chennai Super Kings. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The inaugural 2008 season featured legendary international fast bowlers like Glenn McGrath, Shaun Pollock, Brett Lee, and Shoaib Akhtar. However, the inaugural Purple Cap was won by a Pakistani left-arm paceman from Rawalpindi whose unusual wrong-foot delivery stride and swinging yorkers yielded 22 wickets in just 11 matches for Rajasthan Royals, including historic match-winning figures of 6/14 against Chennai Super Kings. Name him.',
    a: ['sohail tanvir'],
    fact: 'Sohail Tanvir.',
    why: 'Tanvir won the 2008 Purple Cap with 22 wickets at an incredible bowling average of 12.09 and an economy rate of 6.46. Due to political tensions following the 2008 Mumbai terror attacks, Pakistani players were barred from subsequent IPL editions, meaning Tanvir never played in the IPL again.',
    factCheck: 'Tanvir also hit the winning run off the final ball of the 2008 final off Lakshmipathy Balaji to win the trophy for Rajasthan Royals. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In modern T20 analytics, batting strike rate is prized above all else. During the 2019 season, Kolkata Knight Riders all-rounder Andre Russell produced what is statistically the most devastating power-hitting campaign in IPL history. He scored 510 runs in 14 matches at an astronomical strike rate of 204.81, smashing 52 sixes (second only to Chris Gayle\'s 59 in 2012) and taking 11 wickets with the ball. He was named the Most Valuable Player of the 2019 season. Which award did Russell also win for his extraordinary batting velocity?',
    a: ['the super striker of the season award', 'the super striker'],
    fact: 'The Super Striker of the Season award.',
    why: 'Russell\'s season included legendary heists, such as scoring 48* off 13 balls against RCB at Chinnaswamy (chasing 53 off 16 balls) and 49* off 19 against SRH. He won both the MVP and Super Striker awards.',
    factCheck: 'Russell is one of only three overseas players to hit more than 50 sixes in a single IPL season (Chris Gayle did it twice in 2012 and 2013; Russell did it in 2019). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The IPL MVP award is typically won by destructive all-rounders or record-breaking batsmen (Watson, Gayle, Narine, Russell, Kohli). In 2021, Royal Challengers Bangalore seamer Harshal Patel made history by becoming the first Indian specialist bowler to win the IPL Most Valuable Player award. Alongside his 32 wickets (which tied Dwayne Bravo\'s all-time single-season record), what other major award did Harshal Patel take home from the 2021 presentation ceremony?',
    a: ['the purple cap (leading wicket-taker)', 'the purple cap'],
    fact: 'The Purple Cap (leading wicket-taker).',
    why: 'Harshal swept both the Purple Cap and the MVP award in 2021. He accumulated 264.5 MVP points on the official index, edging out Faf du Plessis, Glenn Maxwell, and Ruturaj Gaikwad.',
    factCheck: 'Harshal repeated his Purple Cap victory in 2024 with Punjab Kings (24 wickets), becoming only the third bowler in IPL history to win multiple Purple Caps. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the first two editions of the IPL, the Orange Cap was won by Australian openers (Shaun Marsh in 2008, Matthew Hayden in 2009). That overseas streak was emphatically broken in the 2010 season by a 37-year-old Indian icon who captained Mumbai Indians to their maiden final. Playing with supreme classical technique, he scored 618 runs in 15 matches at an average of 47.53 with five half-centuries, sweeping both the Orange Cap and the Player of the Tournament award. Name this cricket legend.',
    a: ['sachin tendulkar'],
    fact: 'Sachin Tendulkar.',
    why: 'Tendulkar became the first Indian batsman to win the Orange Cap and the first Indian to be named Player of the Tournament. His 618 runs stood as the benchmark for an Indian batsman in the IPL until Virat Kohli scored 634 in 2013 and 973 in 2016.',
    factCheck: 'Tendulkar achieved this while batting with a fiberglass protective guard on his right hand during the final against Chennai Super Kings after splitting the webbing of his fingers in the semi-final. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The \'Maximum Sixes Award\' is presented annually to the batsman who deposits the most deliveries over the boundary rope during the season. Who is the only player in IPL history to win the Maximum Sixes award in three consecutive seasons, achieving the feat in 2011 (44 sixes), 2012 (59 sixes), and 2013 (51 sixes) while playing for Royal Challengers Bangalore?',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle dominated the six-hitting charts like no other player in history, winning the award in 2011, 2012, 2013, and winning it a fourth time in 2015 (38 sixes). No other cricketer has won the award more than twice.',
    factCheck: 'In 2012, Gayle\'s 59 sixes came in just 14 innings—averaging more than 4.2 sixes per match. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2024 IPL, modern powerplay batting reached unprecedented levels of velocity. An uncapped 22-year-old Australian, drafted by Delhi Capitals as an injury replacement for South African pacer Lungi Ngidi, took the tournament by storm. Opening the batting, he scored 330 runs in just 9 innings at an earth-shattering tournament-high strike rate of 234.04 (minimum 100 balls faced), smashing three of the fastest half-centuries of the season (off 15, 15, and 19 balls). Name this explosive Victorian prodigy.',
    a: ['jake fraser-mcgurk', 'jake fraser'],
    fact: 'Jake Fraser-McGurk.',
    why: 'Fraser-McGurk scored half-centuries in 15 balls against Sunrisers Hyderabad and 15 balls against Mumbai Indians (the two fastest fifties of the 2024 season). His strike rate of 234.04 was the highest in IPL history for any batsman scoring more than 300 runs in a season.',
    factCheck: 'Fraser-McGurk hit 32 fours and 28 sixes in 141 balls faced—meaning an incredible 42.5% of the legal deliveries he faced went to or over the boundary. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While the championship trophy is decided strictly by runs and wickets, the IPL\'s \'Fair Play Award\' is determined by points awarded after every match by the two on-field umpires and the third umpire, judging sportsmanship, respect for the opposition and umpires, and adherence to the laws and spirit of cricket. Under the composed leadership of MS Dhoni, which franchise holds the all-time record by winning the Fair Play Award six times (including an unprecedented four-year streak from 2013 to 2015)?',
    a: ['chennai super kings'],
    fact: 'Chennai Super Kings.',
    why: 'CSK won the Fair Play Award in 2008, 2010, 2011, 2013, 2014, and 2015. Their reputation for never disputing umpire decisions or engaging in aggressive send-offs under Dhoni made them perennial leaders in the umpires\' evaluations.',
    factCheck: 'Sunrisers Hyderabad won the Fair Play Award in 2024 under the captaincy of Australian paceman Pat Cummins. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Before Imran Tahir (2019) and Yuzvendra Chahal (2022) won the Purple Cap, left-arm orthodox spinner Pragyan Ojha made tournament history in the 2010 season. Spearheading the bowling attack of defending champions Deccan Chargers under Adam Gilchrist, Ojha utilized classical drift and flight to pick up 21 wickets in 16 matches at an economy rate of 7.29. What historic milestone did Ojha achieve in IPL presentation history with this 2010 triumph?',
    a: ['he became the first spin bowler in ipl history to win the purple cap', 'purple cap'],
    fact: 'He became the first spin bowler in IPL history to win the Purple Cap.',
    why: 'In 2008, Sohail Tanvir (pacer) won the Purple Cap; in 2009, RP Singh (pacer) won it. Ojha\'s 2010 victory was the first time in tournament history that a spinner topped the wicket charts.',
    factCheck: 'Ojha later transferred to Mumbai Indians in 2012, where he won the 2013 IPL championship alongside Rohit Sharma. ## PART 10: FORGOTTEN INCIDENTS, REGULATORY CONTROVERSIES, AND OBSCURE GROUND REALITIES (Q181–Q200) ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the early morning hours of May 16, 2013, following an IPL match between Mumbai Indians and Rajasthan Royals at the Wankhede Stadium, the Special Cell of the Delhi Police, led by Commissioner Neeraj Kumar, raided the Hotel Trident in Mumbai. In a synchronized operation, police arrested three active Rajasthan Royals cricketers on criminal charges of spot-fixing and colluding with organized bookmakers to concede a pre-determined number of runs in designated overs. Name the three Rajasthan Royals players arrested in this raid that shook Indian cricket.',
    a: ['s. sreesanth, ankeet chavan, and ajit chandila', 'sreesanth', 'ankeet chavan', 'ajit chandila'],
    fact: 'S.',
    why: 'The police alleged that the players accepted bribes to spot-fix specific overs against Pune Warriors India, Kings XI Punjab, and Mumbai Indians. The BCCI life-banned all three players in September 2013 (Sreesanth\'s ban was later reduced by the Supreme Court of India in 2019, allowing him to return to domestic cricket in 2020).',
    factCheck: 'Former Rajasthan Royals domestic cricketer Amit Singh was also arrested as a key bookmaker intermediary who orchestrated the contacts between bookies and players. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The fallout from the 2013 spot-fixing scandal led the Supreme Court of India to establish a three-member judicial committee headed by former Chief Justice of India R.M. Lodha. On July 14, 2015, the Lodha Committee delivered a historic verdict that sent shockwaves through world cricket: two founding franchises were handed a mandatory two-year suspension from the Indian Premier League (for the 2016 and 2017 seasons) due to the illegal betting activities of key franchise officials Gurunath Meiyappan and Raj Kundra, who were banned for life. Name the two franchises suspended by this verdict.',
    a: ['chennai super kings and rajasthan royals', 'chennai super kings', 'rajasthan royals'],
    fact: 'Chennai Super Kings and Rajasthan Royals.',
    why: 'Meiyappan (CSK team principal and son-in-law of BCCI President N. Srinivasan) and Raj Kundra (co-owner of Rajasthan Royals) were found guilty of betting on IPL matches involving their own teams. Under IPL franchise regulations, franchise misconduct resulted in the mandatory two-year suspension of both teams.',
    factCheck: 'To replace the suspended teams for the 2016 and 2017 editions, two temporary expansion franchises were introduced: Gujarat Lions (based in Rajkot) and Rising Pune Supergiant. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 11, 2019, at the Sawai Mansingh Stadium in Jaipur, Chennai Super Kings needed 8 runs from the final three balls against Rajasthan Royals. Rajasthan seamer Ben Stokes bowled a high full-toss to Mitchell Santner. Straight umpire Ulhas Gandhe initially raised his arm to signal a waist-high no-ball, but square-leg umpire Bruce Oxenford declined to confirm it, resulting in Gandhe revoking the call. In an unprecedented breach of protocol, which Chennai Super Kings captain stormed out of the dugout, strode onto the field of play, and engaged in a furious, finger-pointing confrontation with both umpires?',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Dhoni walked nearly 40 yards onto the playing surface to contest the revoked no-ball decision, halting the match for several minutes. Stokes and Steve Smith tried to defuse the situation. Dhoni escaped a match ban, being fined 50% of his match fee for a Level 2 breach of the IPL Code of Conduct.',
    factCheck: 'Despite the chaos, Mitchell Santner hit the final delivery from Ben Stokes for a straight six down the ground to secure an astonishing victory for Chennai Super Kings. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 22, 2022, at the Wankhede Stadium, Delhi Capitals needed 36 runs off the final over against Rajasthan Royals, chasing 223. West Indian power-hitter Rovman Powell smashed three consecutive sixes off Obed McCoy\'s first three deliveries. The third delivery was a waist-high full-toss, but on-field umpires Nitin Menon and Nikhil Patwardhan ruled it a legal delivery and refused to refer it to the third umpire. In protest, Delhi captain Rishabh Pant angrily gestured from the dugout for his batsmen to forfeit and walk off the pitch. Which Delhi Capitals assistant coach then ran onto the playing field to confront the umpires, resulting in a 100% fine and a one-match suspension?',
    a: ['pravin amre'],
    fact: 'Pravin Amre.',
    why: 'Pant ordered Powell and Kuldeep Yadav to walk off, and when that failed, he sent assistant coach Pravin Amre onto the turf to argue with the umpires. The BCCI fined Pant 100% of his match fee, bowling all-rounder Shardul Thakur 50%, and handed Amre a one-match ban alongside a 100% fine.',
    factCheck: 'Following the disruption, McCoy regained his composure, bowling a dot ball, having Powell caught off the fifth delivery, and closing out a 15-run win for Rajasthan Royals. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 16, 2012, after Kolkata Knight Riders defeated Mumbai Indians at the Wankhede Stadium, a heated altercation erupted near the players\' pavilion between KKR principal owner and Bollywood superstar Shah Rukh Khan, stadium security personnel, and officials of the Mumbai Cricket Association (MCA). MCA officials alleged that Khan was intoxicated, used abusive language, and manhandled security staff who were trying to prevent his children and their friends from entering the ground after the match. What punitive action did the Mumbai Cricket Association slap on Shah Rukh Khan following this incident?',
    a: ['a five-year ban from entering the wankhede stadium', 'wankhede', 'wankhede stadium'],
    fact: 'A five-year ban from entering the Wankhede Stadium.',
    why: 'The MCA managing committee passed a resolution barring Shah Rukh Khan from entering the Wankhede Stadium premises for five years. Khan insisted he reacted only because security personnel were physically manhandling his young daughter Suhana and other children. The ban meant Khan could not attend KKR\'s matches in Mumbai, though the MCA quietly lifted the ban in 2015, two years early.',
    factCheck: 'Despite the stadium ban, Shah Rukh Khan celebrated KKR\'s maiden championship triumph just eleven days later at Chepauk in Chennai after KKR defeated CSK in the 2012 final. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 6, 2014, at the Wankhede Stadium, a bitter clash erupted between Mumbai Indians all-rounder Kieron Pollard and Royal Challengers Bangalore fast bowler Mitchell Starc. In the 17th over, Starc bowled a bouncer past Pollard\'s helmet and aimed verbal barbs at him. On the next delivery, as Starc ran in to bowl, Pollard backed away from his batting stance, signalling he was not ready. Starc deliberately fired the ball directly at Pollard\'s legs anyway. In sheer fury, what dangerous retaliatory action did Pollard take that resulted in a heavy fine from the match referee?',
    a: ['pollard hurled his cricket bat in the direction of mitchell starc', 'mitchell starc', 'pollard'],
    fact: 'Pollard hurled his cricket bat in the direction of Mitchell Starc.',
    why: 'Pollard cocked his bat and flung it aggressively across the pitch towards Starc. The bat slipped from Pollard\'s hand and crashed onto the turf approximately 30 feet away towards the covers. Both players were summoned by match referee Andy Pycroft: Pollard was fined 75% of his match fee, while Starc was fined 50%.',
    factCheck: 'Earlier in the very same over, Mitchell Starc had collided with Rohit Sharma at the non-striker\'s end, setting an intensely hostile atmosphere before the bat-throwing incident. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 19, 2015, at the M. Chinnaswamy Stadium, Mumbai Indians were playing Royal Challengers Bangalore. While fielding inside the circle at short cover and mid-on, Kieron Pollard engaged in non-stop, animated verbal banter with his close friend and West Indian compatriot Chris Gayle, who was batting for RCB. New Zealand umpire Chris Gaffaney approached Pollard and sternly warned him to cease chattering and maintain on-field silence. How did Pollard comically respond, leaving commentators, teammates, and spectators in stitches?',
    a: ['he walked over to the mumbai indians dugout, grabbed a roll of white medical strapping tape, and taped his mouth completely shut, returning to his fielding position with the tape firmly across his lips', 'mumbai indians'],
    fact: 'He walked over to the Mumbai Indians dugout, grabbed a roll of white medical strapping tape, and taped his mouth completely shut, returning to his fielding position with the tape firmly across his lips.',
    why: 'Pollard wore the white tape across his mouth for multiple overs to signify that the umpire had silenced him. He only removed it when he came on to bowl later in the innings.',
    factCheck: 'Gayle was ultimately dismissed for 10 off 24 balls, and Mumbai Indians won the match comfortably by 18 runs behind Lendl Simmons\'s 59 and Harbhajan Singh\'s 3/27. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2009 edition in South Africa, the IPL Governing Council introduced the commercial concept of a \'Strategic Timeout\' to generate additional broadcast advertising revenue. However, the initial format was heavily criticized by players, coaches, and international broadcasters for completely destroying match momentum. What was the exact structure and duration of this timeout in 2009, and how was it reformed in 2010 into the format used today?',
    a: ['7.5 minutes in 2009, reformed to two 2.5 minute timeouts in 2010', '7.5 minutes', 'two 2.5 minute timeouts', '2.5 minutes', '7.5'],
    fact: 'In 2009, it was a single mandatory 7.5-minute timeout; in 2010, it became two 2.5-minute timeouts per innings.',
    why: 'Captains complained that sitting idle for seven and a half minutes cooled down bowlers, broke batsmen\'s rhythm, and prolonged matches past four hours. The 2010 modification reduced the total stoppage time to 5 minutes per innings split across two tactical windows.',
    factCheck: 'During the 7.5-minute timeouts in South Africa in 2009, television networks used the extended window to conduct live on-pitch interviews with coaches and celebrity franchise owners. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In international Twenty20 cricket under ICC standard playing conditions, bowlers are strictly restricted to bowling a maximum of one bouncer (a short-pitched ball passing above shoulder height of the batsman standing upright) per over; any subsequent short ball above shoulder height is penalized with a no-ball and a free hit. In the 2024 IPL, the BCCI broke ranks with global T20 conditions by introducing a new playing condition to give fast bowlers a weapon against rampant power-hitting. What was this rule change?',
    a: ['bowlers were permitted to bowl two bouncers (short-pitched deliveries above shoulder height) per over', 'bowlers'],
    fact: 'Bowlers were permitted to bowl two bouncers (short-pitched deliveries above shoulder height) per over.',
    why: 'The IPL became the first major T20 league to allow two bouncers per over, aiming to restore balance between bat and ball and provide fast bowlers with tactical leverage against batsmen pre-meditating scoops and boundary ramps.',
    factCheck: 'Fast bowlers like Pat Cummins, Harshit Rana, and Jasprit Bumrah utilized the second bouncer to great effect during the 2024 playoffs, using the threat of the second short ball to push batsmen onto the back foot. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Chennai Super Kings made their emotional return to the M.A. Chidambaram Stadium (Chepauk) in April 2018 after their two-year suspension, defeating Kolkata Knight Riders in a tense thriller. However, massive political protests erupted outside the stadium regarding the inter-state Cauvery River water dispute, with activist groups demanding an IPL boycott and hurling shoes onto the outfield near Faf du Plessis and Ravindra Jadeja. Citing security concerns, the IPL moved CSK\'s remaining six home matches to Pune\'s MCA Stadium. In response, what extraordinary gesture did Chennai Super Kings management make to ensure their local fan base could still attend their home games?',
    a: ['they chartered an entire 14-coach special train called the \'whistle podu express\' to take over 1,000 fans from chennai to pune round-trip with free match tickets, food, and accommodation', 'they', 'whistle podu express', 'chennai', 'pune'],
    fact: 'They chartered an entire 14-coach special train called the \'Whistle Podu Express\' to take over 1,000 fans from Chennai to Pune round-trip with free match tickets, food, and accommodation.',
    why: 'CSK paid for the entire train journey from Chennai Central to Pune and back, providing complimentary match passes, yellow fan merchandise, hotel accommodation, and meals for over 1,000 diehard fans for their clash against Rajasthan Royals in Pune.',
    factCheck: 'CSK made Pune a virtual home away from home, winning five of their six matches at the MCA Stadium and going on to lift the 2018 championship trophy. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On the evening of April 25, 2010, the grand closing ceremony of the third IPL season was held at the DY Patil Stadium in Navi Mumbai, where Chennai Super Kings were crowned champions. IPL architect, Chairman, and Commissioner Lalit Modi presented the trophy to MS Dhoni. Just minutes after leaving the podium, Modi was served a suspension notice via email from BCCI President Shashank Manohar, containing 22 formal charges of financial impropriety, bid manipulation, and unauthorized secret stakes in the newly bid Kochi and Pune franchises. Who replaced Lalit Modi as the interim Chairman of the IPL?',
    a: ['chirayu amin'],
    fact: 'Chirayu Amin.',
    why: 'Amin (head of the Baroda Cricket Association) was appointed interim Chairman of the IPL, while Rajiv Shukla later took over as regular Chairman. Lalit Modi left India for London shortly afterwards and was permanently expelled from the BCCI in September 2013.',
    factCheck: 'The conflict had erupted weeks earlier on Twitter (now X) when Lalit Modi publicly leaked the ownership pattern and sweat equity details of the Kochi franchise, revealing Union Minister Shashi Tharoor\'s late wife Sunanda Pushkar\'s stake, leading to Tharoor\'s resignation as Minister of State for External Affairs. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2016, amidst one of the worst droughts in Maharashtra\'s history, non-governmental organizations filed a Public Interest Litigation (PIL) in the Bombay High Court arguing that over 60 lakh litres of potable water were being wasted on watering cricket grounds while farmers in Marathwada and Vidarbha suffered severe water shortages. On April 13, 2016, the High Court ordered the BCCI to shift all 13 IPL matches scheduled in Maharashtra after April 30 out of the state. Which Andhra Pradesh coastal city was chosen as the temporary adopted home ground for both Mumbai Indians and Rising Pune Supergiants?',
    a: ['visakhapatnam', 'vizag', 'dr ys rajasekhara reddy stadium'],
    fact: 'Visakhapatnam (Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium).',
    why: 'Rising Pune Supergiants shifted their remaining home games to Visakhapatnam, where MS Dhoni famously chased 23 runs in the 20th over against Axar Patel. Mumbai Indians played three home games in Visakhapatnam, while the final was shifted from Mumbai to Bengaluru.',
    factCheck: 'The BCCI and Maharashtra cricket associations argued in vain that treated sewage water, not potable drinking water, was being used to maintain the outfields, but the High Court prioritized public sentiment and state resources. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In standard international cricket, the Decision Review System (DRS) is strictly restricted to player dismissals (LBW, catches, and stumpings). In the 2023 season, the IPL became the first major global cricket tournament to allow teams to use their two allotted player reviews to challenge on-field umpires on what controversial marginal calls?',
    a: ['wides and waist-high full-toss no-balls', 'wides'],
    fact: 'Wides and waist-high full-toss no-balls.',
    why: 'Under the revised 2023 playing conditions, captains or batsmen could signal a \'T\' to review wide calls (both off-side and leg-side) and above-waist height no-balls. Ball-tracking and stump-to-waist cameras were used by the third umpire to make objective determinations.',
    factCheck: 'The Women\'s Premier League (WPL), held in March 2023, was technically the first tournament under BCCI jurisdiction to trial the wide/no-ball review system, before its full implementation in the men\'s IPL a month later. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On September 19, 2011, after just one season of competition, the BCCI summarily terminated the franchise agreement of Kochi Tuskers Kerala, alleging that the ownership consortium (Rendezvous Sports World) had failed to submit a mandatory 10% annual bank guarantee of INR 156 crore. Kochi Tuskers challenged the termination in court, taking the BCCI to independent arbitration. In 2015, retired Supreme Court judge Justice R.C. Lahoti delivered an arbitration award that dealt the BCCI an embarrassing legal defeat. What did the arbitrator rule?',
    a: ['the arbitrator ruled that the bcci\'s termination of kochi tuskers kerala was illegal and wrongful, and ordered the bcci to pay the franchise over inr 850 crore ($130 million) in damages plus 18% annual interest', 'kochi tuskers kerala'],
    fact: 'The arbitrator ruled that the BCCI\'s termination of Kochi Tuskers Kerala was illegal and wrongful, and ordered the BCCI to pay the franchise over INR 850 crore ($130 million) in damages plus 18% annual interest.',
    why: 'The arbitrator found that the BCCI had not given Kochi Tuskers the statutory 30-day cure notice required under the contract before terminating the agreement. Despite multiple appeals, the Bombay High Court upheld the arbitral award against the BCCI.',
    factCheck: 'Because the BCCI refused to reinstate the team into an expanded tournament, the legal battle over the final financial settlement dragging on for years into the 2020s. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In September 2012, 2009 champions Deccan Chargers were terminated by the BCCI after their parent company, Deccan Chronicle Holdings Ltd (DCHL), became embroiled in severe corporate insolvency, failed to pay player salaries, and missed a court deadline to submit a INR 100 crore bank guarantee. In October 2012, the BCCI floated a fresh tender for a new Hyderabad-based franchise. Which Chennai-based media conglomerate, owned by Kalanithi Maran, won the franchise rights for INR 85.05 crore per year, creating Sunrisers Hyderabad?',
    a: ['sun tv network', 'sun', 'network'],
    fact: 'Sun TV Network.',
    why: 'Sun TV Network won the Hyderabad bidding war, paying INR 85.05 crore annually on a five-year contract. They retained twenty former Deccan Chargers players—including Dale Steyn, Shikhar Dhawan, and Cameron White—and adopted the eagle emblem under the name Sunrisers Hyderabad for their 2013 debut.',
    factCheck: 'Similar to the Kochi case, DCHL initiated arbitration against the BCCI, and in 2020, an arbitrator awarded Deccan Chargers INR 4,814 crore in damages, though this award was subsequently set aside by the Bombay High Court in 2021. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Prior to 2024, television umpire reviews for stumpings, run-outs, and catches relied on a traditional broadcast director selecting camera angles and feeding them sequentially to the TV umpire, often leading to slow, fragmented reviews. In the 2024 season, the IPL introduced a cutting-edge technological upgrade known as the \'Smart Replay System\'. How does this system function, and how did it eliminate the traditional broadcast delay?',
    a: ['the tv umpire sits in the same room directly alongside two dedicated hawk-eye operators, receiving instantaneous multi-angle split-screen video feeds directly from eight high-speed cameras, completely bypassing the broadcast director', 'hawk', 'eye'],
    fact: 'The TV umpire sits in the same room directly alongside two dedicated Hawk-Eye operators, receiving instantaneous multi-angle split-screen video feeds directly from eight high-speed cameras, completely bypassing the broadcast director.',
    why: 'By eliminating the broadcast director intermediary, the TV umpire can directly instruct the Hawk-Eye technicians to display synchronized split-screen views (e.g. side-on crease view combined with front-on bail-dislodgement) in real-time. This slashed review times by nearly 50% and provided crystal-clear precision on stumpings and catches.',
    factCheck: 'The Smart Replay System also introduced dedicated boundary-rider cameras positioned at 90-degree angles to capture catches on the boundary rope with micro-precision. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In March 2009, the Indian Ministry of Home Affairs informed the BCCI that it could not provide paramilitary and police security for the second season of the IPL because the tournament\'s dates directly clashed with the multi-phase 2009 Indian General Elections. Refusing to cancel or postpone the tournament, IPL Commissioner Lalit Modi accomplished the logistical miracle of relocating the entire 59-match competition to South Africa with just three weeks of preparation. Across how many South African cities was the 2009 edition hosted?',
    a: ['eight cities (johannesburg, durban, centurion/pretoria, cape town, port elizabeth, east london, bloemfontein, and kimberley)', 'cape town', 'centurion', 'johannesburg', 'eight', 'durban', 'pretoria', 'port elizabeth', 'east london', 'bloemfontein'],
    fact: 'Eight cities (Johannesburg, Durban, Centurion/Pretoria, Cape Town, Port Elizabeth, East London, Bloemfontein, and Kimberley).',
    why: 'South Africa was chosen over England due to favorable weather conditions and television broadcast time-zones closely aligning with prime-time Indian audiences. The tournament began on April 18 at Newlands in Cape Town and concluded on May 24 at the Wanderers in Johannesburg.',
    factCheck: 'In 2014, when the Indian General Elections again clashed with the tournament, the BCCI adopted a hybrid model: hosting the first 20 matches in the United Arab Emirates before returning to India for the final 40 matches. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2021 IPL commenced in April under strict bio-secure bubble protocols across closed-door venues in India despite a catastrophic second wave of COVID-19 sweeping across the nation. On May 3 and 4, 2021, the integrity of the bio-bubble collapsed when multiple players and support personnel tested positive for the virus across two separate city hubs (Ahmedabad and Delhi). What drastic decision was unanimously taken by the IPL Governing Council and the BCCI on May 4, 2021?',
    a: ['The tournament was indefinitely suspended', 'Suspended indefinitely', 'Postponed indefinitely'],
    fact: 'The tournament was indefinitely suspended with immediate effect.',
    why: 'Varun Chakaravarthy and Sandeep Warrier (KKR) in Ahmedabad, Amit Mishra (DC) in Delhi, Wriddhiman Saha (SRH) in Delhi, and CSK bowling coach Lakshmipathy Balaji tested positive. Facing foreign travel bans and health risks, the tournament was halted after 29 matches. It was safely completed five months later (September–October 2021) in the United Arab Emirates.',
    factCheck: 'Chennai Super Kings defeated Kolkata Knight Riders in the rescheduled final in Dubai on October 15, 2021, to lift their fourth championship trophy. ## PART 11: THE TRAP ROOM: FACT-CHECK TRAPS, COMMON MISCONCEPTIONS, AND COMBINED CLUES (Q201–Q220) ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A standard quiz trap assumes that winning three consecutive IPL championship rings is an honor exclusive to players who stayed with a single dynasty like Mumbai Indians (2019, 2020) or Chennai Super Kings (2010, 2011). However, one Indian leg-spinner accomplished an extraordinary hat-trick of titles between 2016 and 2018 by winning the championship in three consecutive seasons while playing for three completely different franchises. Identify this lucky charm and the three teams he won titles with.',
    a: ['karn sharma (sunrisers hyderabad in 2016, mumbai indians in 2017, and chennai super kings in 2018)', 'karn sharma', 'chennai super kings', 'mumbai indians', 'sunrisers hyderabad'],
    fact: 'Karn Sharma (Sunrisers Hyderabad in 2016, Mumbai Indians in 2017, and Chennai Super Kings in 2018).',
    why: 'Karn Sharma won the title with SRH in 2016 (playing 5 matches), moved to Mumbai Indians in 2017 where he took 4/16 in Qualifier 2 and played the final, and was bought by CSK in 2018, playing six games and lifting his third consecutive trophy.',
    factCheck: 'Karn Sharma also played for Royal Challengers Bengaluru from 2022 to 2024, continuing his long career as a specialist domestic wrist-spinner. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 18, 2008, the cricket world changed forever when the inaugural IPL match between Royal Challengers Bangalore and Kolkata Knight Riders commenced at the M. Chinnaswamy Stadium. While every fan remembers Brendon McCullum\'s subsequent 158*, quizmasters frequently trap contestants on the exact mechanics of the very first legal delivery. Who bowled the first ball in IPL history, who faced it, and how was the first run of the tournament officially recorded on the scorecard?',
    a: ['praveen kumar bowled the first ball to sourav ganguly, and the first run of the ipl was scored as an extra (a leg-bye off the first ball)', 'sourav ganguly', 'praveen kumar'],
    fact: 'Praveen Kumar bowled the first ball to Sourav Ganguly, and the first run of the IPL was scored as an extra (a leg-bye off the first ball).',
    why: 'Praveen Kumar opened the bowling for RCB. His first delivery swung into Sourav Ganguly, deflected off his pads towards the off-side, and KKR scrambled a single, recorded as a leg-bye. The first run off the bat was scored off the fourth ball of the over when Ganguly glanced a double off his pads.',
    factCheck: 'The first boundary in IPL history was struck by Sourav Ganguly off Zaheer Khan in the second over of the match. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In standard cricket history, batsmen leave the field \'Retired Hurt\' due to physical injury or illness. However, Law 25.4.3 of the Laws of Cricket permits a batsman to retire their innings at any time with the umpire\'s permission, recorded as \'Retired Out\' without being dismissed by a bowler. On April 10, 2022, at the Wankhede Stadium, Rajasthan Royals made tactical history during their clash against Lucknow Super Giants when an Indian all-rounder voluntarily walked off the pitch at the end of the 19th over on 28 off 23 balls to allow Riyan Parag to face the final over. Who became the first player in IPL history to be recorded as \'Retired Out\'?',
    a: ['ravichandran ashwin'],
    fact: 'Ravichandran Ashwin.',
    why: 'Ashwin communicated with the dugout and walked off after 18.2 overs, sacrificing his wicket to allow power-hitter Riyan Parag (who scored 8 off 4 balls) to finish the innings. Rajasthan posted 165/6 and won the match by three runs.',
    factCheck: 'In 2023, Atharva Taide of Punjab Kings became the second player in IPL history to be retired out, walking off during a chase against Delhi Capitals in Dharamshala. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'AB de Villiers is arguably the most beloved overseas cricketer in IPL history, having scored 5,162 runs at a phenomenal strike rate of 151.68 with three centuries and 40 half-centuries. Given his dominance, many casual observers assume he won at least one Orange Cap during his peak years with Royal Challengers Bangalore (such as 2015 or 2016). Did AB de Villiers ever win the Orange Cap in his career, and what was his highest run tally in a single season?',
    a: ['no, ab de villiers never won an orange cap in his ipl career', 'virat kohli', 'ab de villiers', 'david warner', 'villiers', 'orange cap', 'his'],
    fact: 'No, AB de Villiers never won an Orange Cap in his IPL career.',
    why: 'Despite his genius, de Villiers never topped the tournament run charts because he regularly batted at No. 4 and No. 5 behind Chris Gayle and Virat Kohli, and shared run-scoring opportunities during heavy seasons.',
    factCheck: 'De Villiers did, however, win the Player of the Match award 25 times in his IPL career, which is the all-time tournament record for an overseas player. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Bowling a maiden over (six consecutive dot balls) in Twenty20 cricket is a rare feat; bowling two maidens in a four-over spell is almost unheard of. On October 21, 2020, at the Sheikh Zayed Stadium in Abu Dhabi, Royal Challengers Bangalore fast bowler Mohammed Siraj bowled an opening burst against Kolkata Knight Riders that set a record that had never been seen before in 13 years of the IPL. What unprecedented feat did Siraj achieve in his first two overs?',
    a: ['Two consecutive wicket maiden overs', 'He bowled two consecutive wicket maiden overs', 'Two wicket maiden overs in his first two overs', 'Back to back wicket maiden overs'],
    fact: 'He bowled two consecutive wicket-maiden overs, taking 3 wickets for 0 runs in his first 12 deliveries (and finished with figures of 4-2-8-3).',
    why: 'Siraj was handed the new ball by Virat Kohli. In his first over (Over 2), he dismissed Rahul Tripathi and Nitish Rana without conceding a run (1-1-0-W-W-0 = maiden). In his second over (Over 4), he dismissed Tom Banton and bowled six dot balls (0-0-W-0-0-0 = maiden). He became the first bowler in IPL history to bowl two maiden overs in a single IPL match.',
    factCheck: 'KKR were restricted to 84/8 in 20 overs, which RCB chased down in 13.3 overs with eight wickets in hand. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Winning an IPL championship ring is the ultimate pinnacle of domestic cricket. While Rohit Sharma is universally celebrated for winning six IPL titles (one with Deccan Chargers in 2009, and five as Mumbai Indians captain in 2013, 2015, 2017, 2019, 2020), which other Indian cricketer shares the all-time record for possessing six IPL winner\'s medals, having won three with Mumbai Indians and three with Chennai Super Kings?',
    a: ['ambati rayudu'],
    fact: 'Ambati Rayudu.',
    why: 'Rayudu won six titles across his career: - Mumbai Indians: 2013, 2015, 2017 - Chennai Super Kings: 2018, 2021, 2023 He retired from the IPL immediately after hitting a crucial 19 off 8 balls in the 2023 final against Gujarat Titans.',
    factCheck: 'Hardik Pandya (4 with MI, 1 with GT) and Jasprit Bumrah (5 with MI) and Kieron Pollard (5 with MI) sit just behind Rohit and Rayudu on the all-time championship leaderboard. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While Pakistani left-armer Sohail Tanvir won the 2008 Purple Cap at the end of the season with 22 wickets, the physical Purple Cap was not introduced on the opening day of the tournament—it was officially launched on April 25, 2008. When the award was officially activated on April 25, which legendary Australian fast bowler playing for Delhi Daredevils was the tournament\'s leading wicket-taker and became the very first cricketer in history to physically don the Purple Cap on the field?',
    a: ['glenn mcgrath', 'glenn'],
    fact: 'Glenn McGrath.',
    why: 'McGrath had taken four wickets in his opening matches for Delhi Daredevils (including 1/21 against RR and 2/25 against KXIP), placing him atop the wicket leaderboard when the cap was introduced on April 25, 2008.',
    factCheck: 'McGrath played 14 matches in the 2008 season for Delhi Daredevils, taking 12 wickets with an astonishing economy rate of 6.61 in powerplay and death overs. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Similar to the Purple Cap, the Orange Cap was officially unveiled on April 25, 2008, a week after the tournament began. While Shaun Marsh famously won the cap at the conclusion of the season, who was the first player in IPL history to physically wear the Orange Cap during a match, courtesy of his world-record 158* on the opening night in Bengaluru?',
    a: ['brendon mccullum', 'brendon'],
    fact: 'Brendon McCullum.',
    why: 'McCullum\'s 158* against RCB kept him at the top of the tournament run aggregate when the Orange Cap was formally introduced on April 25, 2008, making him the first cricketer to don the cap during KKR\'s match against Kings XI Punjab in Mohali.',
    factCheck: 'Australian opener Matthew Hayden (CSK) subsequently took over the Orange Cap from McCullum days later, before Shaun Marsh claimed it permanently in the latter half of the tournament. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A common quiz trap asserts that because Rohit Sharma played for Deccan Chargers from 2008 to 2010 and won the 2009 Emerging Player award, he must have captained the side at some point. Did Rohit Sharma ever captain Deccan Chargers during his three seasons with the franchise, and who were the three men who captained Deccan Chargers during its five-year history (2008–2012)?',
    a: ['no, rohit sharma never captained deccan chargers', 'rohit sharma', 'vvs laxman', 'adam gilchrist', 'deccan chargers', 'laxman', 'kumar sangakkara', 'cameron white'],
    fact: 'No, Rohit Sharma never captained Deccan Chargers.',
    why: 'Rohit was purely a middle-order batsman and part-time bowler for Deccan Chargers. His first-ever match as an IPL captain came on April 24, 2013, when he took over Mumbai Indians from Ricky Ponting.',
    factCheck: 'Rohit Sharma won his first match as captain on his 26th birthday against Kolkata Knight Riders at the Wankhede Stadium in 2013. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In IPL bowling folklore, taking five wickets while conceding single-digit runs is the benchmark of perfection. Only twice in seventeen seasons of the IPL has a bowler claimed a five-wicket haul while conceding exactly five runs (figures of 5/5). The first was an Indian spin legend playing for RCB against Rajasthan Royals in Cape Town in 2009 (3.1 overs, 5/5); the second was an unheralded Uttarakhand fast bowler playing for Mumbai Indians against Lucknow Super Giants in the 2023 Eliminator in Chennai (3.3 overs, 5/5). Identify both bowlers.',
    a: ['anil kumble (2009 for rcb) and akash madhwal (2023 for mi)', 'anil kumble', 'akash madhwal', 'mi', 'rcb'],
    fact: 'Anil Kumble (2009 for RCB) and Akash Madhwal (2023 for MI).',
    why: '- Kumble bowled RR out for 58 in Cape Town on April 18, 2009, with figures of 3.1-1-5-5. - Madhwal decimated LSG for 101 in the 2023 Eliminator at Chepauk on May 24, 2023, with figures of 3.3-0-5-5, the best bowling figures ever recorded in an IPL playoff/knockout match.',
    factCheck: 'Akash Madhwal had entered professional cricket as a tennis-ball bowler in Uttarakhand and was an engineer by qualification before being scouted by Mumbai Indians. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While taking multiple catches in an outfield position requires alertness, taking five catches in a single Twenty20 innings is a statistical rarity. On October 8, 2021, at Abu Dhabi, Sunrisers Hyderabad all-rounder Mohammad Nabi set an all-time tournament record by taking five outfield catches against Mumbai Indians (catching Rohit Sharma, Suryakumar Yadav, James Neesham, Krunal Pandya, and Nathan Coulter-Nile). What milestone does this represent in IPL history?',
    a: ['Most catches by an outfielder in a single IPL match', 'Record for most catches by an outfield player in a match', 'Most outfield catches in a single IPL match'],
    fact: 'It is the record for the most catches taken by an outfield player (non-wicketkeeper) in a single IPL match.',
    why: 'No non-wicketkeeper in IPL history has ever taken more than four catches in an innings except Nabi\'s five against Mumbai Indians.',
    factCheck: 'Among wicketkeepers, Kumar Sangakkara (Deccan Chargers vs RCB, 2011) and MS Dhoni (CSK vs DD, 2013) hold the record with five dismissals in a match. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the inaugural 2008 season, Shane Watson\'s sensational all-round campaign (472 runs and 17 wickets) won him the inaugural Player of the Tournament award and carried Rajasthan Royals to the championship. Yet, his fairytale season began with an embarrassing failure in Rajasthan\'s very first match on April 19, 2008, against Delhi Daredevils at the Feroz Shah Kotla. What did Watson achieve on his very first ball faced in the IPL, and who dismissed him?',
    a: ['he was dismissed for a golden duck (first ball), bowled by australian fast bowler glenn mcgrath', 'australian', 'glenn'],
    fact: 'He was dismissed for a golden duck (first ball), bowled by Australian fast bowler Glenn McGrath.',
    why: 'Shane Watson walked out at No. 4 and was cleaned up first ball by Glenn McGrath as Rajasthan crashed to 129 all out and lost by 9 wickets, before rebounding to win the tournament.',
    factCheck: 'Watson also failed with the ball in that match, bowling two overs for 20 runs without taking a wicket. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In T20 cricket, scoring a massive century almost always guarantees victory. However, on May 10, 2018, at the Feroz Shah Kotla, 20-year-old Delhi Daredevils wicketkeeper Rishabh Pant played one of the most astonishing solo counter-attacks in IPL history against Sunrisers Hyderabad, smashing 128 not out off 63 balls with 15 fours and 7 sixes. Delhi posted 187/5, yet lost comfortably by 9 wickets as Shikhar Dhawan (92*) and Kane Williamson (83*) chased down the target in 18.5 overs. What distinction did Pant\'s 128* hold at the time?',
    a: ['Highest score in a losing cause in IPL history', 'Highest individual score in a losing cause', 'Highest score by an Indian at the time'],
    fact: 'It was the highest individual score in a losing cause in IPL history (and the highest score by an Indian batsman at the time).',
    why: 'Pant scored 68.4% of Delhi\'s runs on his own. No other Delhi batsman scored more than 24 runs, and SRH overhauled the target with seven balls to spare.',
    factCheck: 'KL Rahul later matched this heartbreak in 2022 when his 103* for LSG was overshadowed, but Pant\'s 128* remains the highest score by a batsman whose team lost by nine or more wickets. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the inaugural 2008 season, the IPL was designed around regional Indian icons representing their home territories: Sachin Tendulkar (Mumbai Indians), Sourav Ganguly (Kolkata Knight Riders), Rahul Dravid (Royal Challengers Bangalore), Yuvraj Singh (Kings XI Punjab), Virender Sehwag (Delhi Daredevils), VVS Laxman (Deccan Chargers), and MS Dhoni (Chennai Super Kings). Out of all eight original franchises, which team was the ONLY one to appoint an overseas cricketer as their permanent captain at the very start of the inaugural 2008 tournament?',
    a: ['rajasthan royals (captained by australian leg-spinner shane warne)', 'shane warne', 'rajasthan royals', 'australian'],
    fact: 'Rajasthan Royals (captained by Australian leg-spinner Shane Warne).',
    why: 'Seven of the eight founding teams began the 2008 tournament led by Indian captains. Rajasthan Royals was the sole franchise to entrust their leadership entirely to an overseas cricketer, appointing Shane Warne as captain-coach. Warne led them to victory in the inaugural championship.',
    factCheck: 'While Shaun Pollock briefly captained Mumbai Indians in 2008, he did so only as an interim replacement after Harbhajan Singh was banned for \'Slapgate\' and Sachin Tendulkar was injured. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2011, with the addition of Pune Warriors India and Kochi Tuskers Kerala, the IPL expanded to ten franchises. A traditional full round-robin format would have required 94 matches, deemed impossibly long by broadcasters and the ICC calendar. The IPL Governing Council devised a clever mathematical group system to limit the season to 74 matches. How were the ten teams organized, and how many matches did each team play in the league stage?',
    a: ['Two groups of five and 14 league matches each', 'Two virtual groups of five teams', 'Two groups of five teams', '14 league matches each'],
    fact: 'The ten teams were divided into two virtual groups of five; each team played 14 league matches (playing the other four teams in their own group twice home and away, four teams in the other group once, and the remaining team in the other group twice).',
    why: 'This format allowed each team to play exactly 14 matches (7 home, 7 away), maintaining competitive fairness while restricting the league stage to 70 matches plus 4 playoff matches (74 total matches).',
    factCheck: 'This identical mathematical format was revived eleven years later in 2022 when Gujarat Titans and Lucknow Super Giants entered the competition. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Leading an IPL franchise is typically entrusted to seasoned international captains. Ahead of the 2017 season, Delhi Daredevils captain Zaheer Khan suffered a hamstring injury midway through the tournament, forcing the management to name an interim captain. On May 4, 2017, against Gujarat Lions at the Feroz Shah Kotla, an Indian middle-order batsman walked out for the toss, becoming the youngest and the first uncapped Indian cricketer in IPL history to captain a franchise. Name this batsman who had famously scored a Test triple-century for India months earlier.',
    a: ['karun nair'],
    fact: 'Karun Nair.',
    why: 'Although Nair had played Test cricket for India, he was technically classified as an uncapped T20I cricketer in white-ball cricket at the time. He captained Delhi Daredevils in three matches in 2017, winning two.',
    factCheck: 'Delhi chased down 209 in that match against Gujarat Lions, powered by Rishabh Pant\'s 97 off 43 balls and Sanju Samson\'s 61 off 31. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Overseas cricketers in the IPL are heavily subject to form dips, national board call-ups, and auction re-shuffles. However, one Trinidadian powerhouse achieved unprecedented longevity by representing a single franchise across thirteen consecutive seasons (2010 to 2022). He played 189 IPL matches—all for Mumbai Indians—scoring 3,412 runs with 223 sixes and taking 69 wickets, while winning five championship rings. Name this overseas titan who holds the record for the most IPL appearances by an overseas player for a single franchise.',
    a: ['kieron pollard'],
    fact: 'Kieron Pollard.',
    why: 'Pollard\'s 189 matches for Mumbai Indians is an all-time record for an overseas cricketer with a single team. Overall, only Virat Kohli (252 matches for RCB) and MS Dhoni (234 matches for CSK) have played more games for a single franchise.',
    factCheck: 'Following his retirement as an IPL player in 2022, Pollard immediately transitioned into Mumbai Indians\' batting coach, continuing his unbroken association with the franchise. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the inaugural 2008 season, Deccan Chargers were the league\'s biggest disappointment: despite assembling a squad featuring Adam Gilchrist, Shahid Afridi, Herschelle Gibbs, Andrew Symonds, and Rohit Sharma, they finished in dead last place (8th), winning only two of their 14 matches. In 2009, with the tournament shifted to South Africa, new head coach Darren Lehmann and newly appointed full-time captain Adam Gilchrist engineered an astonishing turnaround. Deccan qualified for the semi-finals, defeated Delhi Daredevils behind Gilchrist\'s 85 off 35 balls, and defended 143 in the final against RCB. What historic milestone did Deccan Chargers set with this 2009 triumph?',
    a: ['they became the first and only franchise in ipl history to win the championship title the very next season after finishing in last place (wooden spoon winners) the previous year', 'they'],
    fact: 'They became the first and only franchise in IPL history to win the championship title the very next season after finishing in last place (wooden spoon winners) the previous year.',
    why: 'Deccan went from 8th place (2008) to Champions (2009). No other team in IPL history has climbed from bottom of the table to championship winners in consecutive editions.',
    factCheck: 'Deccan Chargers adopted a completely new jersey and team logo in 2009, switching from beige and black to white and blue, symbolizing a fresh beginning. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 18, 2010, Chennai Super Kings arrived at the picturesque HPCA Stadium in Dharamshala facing a do-or-die scenario: a loss to Kings XI Punjab would eliminate them from the tournament, while a victory would send them into the semi-finals. Chasing Punjab\'s 192/3, CSK required 16 runs from the final over bowled by left-arm seamer Irfan Pathan. MS Dhoni finished the contest in breathtaking fashion, hitting 4, 2, 6, 6 off the first four deliveries (finishing on 54* off 29 balls). What uncharacteristic physical reaction did the normally ice-cool \'Captain Cool\' display immediately upon hitting the winning six over long-on?',
    a: ['He punched his own jaw and helmet with his right fist', 'He punched his jaw and helmet', 'Punched his jaw and helmet'],
    fact: 'He punched his own jaw and helmet with his right fist in an explosion of raw emotion and aggression.',
    why: 'Dhoni was overcome with relief and passion, delivering an iconic fist-pump to his own helmet. This win propelled CSK into the 2010 semi-finals, where they defeated Deccan Chargers and then Mumbai Indians to win their maiden IPL title.',
    factCheck: 'Dhoni later explained in the post-match presentation that franchise owners invest enormous sums of money and faith into the team, and failing to reach the top four would have been unacceptable. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Conceding 36 runs in a six-ball over (six consecutive sixes) is the traditional benchmark of bowling carnage. However, in IPL history, the record for the most expensive over ever bowled stands at 37 runs, achieved on two separate occasions due to extra deliveries. The first occurred in 2011 when Chris Gayle dismantled Kochi Tuskers Kerala pacer Prasanth Parameswaran; the second occurred in 2021 when Ravindra Jadeja decimated Royal Challengers Bangalore Purple Cap holder Harshal Patel. What was the exact sequence of scoring shots in Ravindra Jadeja\'s 37-run assault at the Wankhede Stadium in 2021?',
    a: ['6, 6, 6 + no-ball, 6, 2, 6, 4', '6 6 6 nb 6 2 6 4', '6 6 6 no ball 6 2 6 4', '6, 6, 6, nb, 6, 2, 6, 4', '37 runs'],
    fact: '6, 6, 6 + No-Ball, 6, 2, 6, 4 (37 runs).',
    why: 'In the 20th over of CSK\'s innings, Jadeja smashed five sixes (including one off a waist-high no-ball), scrambled a two, and struck a boundary off the final ball, single-handedly turning CSK\'s total from 154/4 to 191/4. CSK won by 69 runs as Jadeja also took 3/13 and effected a direct-hit run out.',
    factCheck: 'Prior to bowling that 20th over, Harshal Patel had figures of 3-0-14-3; his final figures ended at 4-0-51-3. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Hitting six boundaries in an over requires picking gaps with pinpoint precision across all six legal deliveries. In IPL history, only two batsmen have ever struck six fours in a single six-ball over. The first was an elegant Maharashtra opener playing for Rajasthan Royals against RCB\'s Sreenath Aravind in 2012; the second was a young Delhi Capitals dasher who achieved the feat against Kolkata Knight Riders\' Shivam Mavi in Ahmedabad in 2021. What unique distinction makes Prithvi Shaw\'s six-boundary feat in 2021 even more extraordinary than Rahane\'s?',
    a: ['prithvi shaw hit six consecutive fours in the very first over of the innings', 'prithvi shaw'],
    fact: 'Prithvi Shaw hit six consecutive fours in the very first over of the innings.',
    why: 'Facing Shivam Mavi in the opening over of Delhi\'s chase of 155, Shaw struck 4, 4, 4, 4, 4, 4 (plus a wide on the first attempted ball, meaning 25 runs came from the over). It is the only time in IPL history that six boundaries were struck in the first over of a match.',
    factCheck: 'Ajinkya Rahane\'s six boundaries in 2012 came in the 14th over of Rajasthan Royals\' innings against left-arm pacer Sreenath Aravind at the M. Chinnaswamy Stadium. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 20, 2024, at the Arun Jaitley Stadium in Delhi, Sunrisers Hyderabad opening pair Travis Head and Abhishek Sharma unleashed the most ferocious powerplay batting assault in the history of world cricket against Delhi Capitals. Capitalizing on short boundaries and true bounce, they raced to the team hundred in just 30 legal deliveries (5.0 overs)—the fastest team hundred in IPL history. How many runs did SRH accumulate at the end of the mandatory 6-over powerplay, setting an all-time men\'s T20 record?',
    a: ['125', '125/0', '125 runs'],
    fact: '125 runs for 0 wickets in 6 overs (125/0).',
    why: 'Travis Head scored 84 off 26 balls and Abhishek Sharma smashed 40 off 10 balls inside the first six overs. SRH hit 13 fours and 11 sixes in the powerplay, demolishing the previous T20 powerplay record of 106 runs held by Nottinghamshire.',
    factCheck: 'SRH finished their 20 overs on 266/7 and won comfortably by 67 runs, as Delhi Capitals were bowled out for 199. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 14, 2016, at the M. Chinnaswamy Stadium, Royal Challengers Bangalore fans witnessed what many consider the greatest batting partnership in Twenty20 history. Coming together in the fourth over after Chris Gayle fell for 6, Virat Kohli and AB de Villiers batted together until the final over against Gujarat Lions, amassing an astonishing 229 runs for the second wicket in just 96 deliveries. Both batsmen scored centuries in the same innings (de Villiers 129* off 52 balls, Kohli 109 off 55 balls). What record does this 229-run stand hold in IPL history?',
    a: ['highest partnership in ipl history', 'highest partnership', 'highest partnership for any wicket', 'highest stand'],
    fact: 'It is the highest partnership for any wicket in IPL history.',
    why: 'Kohli and de Villiers broke their own previous IPL partnership record of 215* (set against Mumbai Indians at the Wankhede Stadium in 2015). RCB posted 248/3 and bowled out Gujarat Lions for 104, winning by 144 runs—the second-largest margin of victory in IPL history.',
    factCheck: 'This match was also the designated annual \'Green Game\' for RCB, where the team wore special green jerseys to promote environmental sustainability. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On September 28, 2020, at the Dubai International Cricket Stadium, Royal Challengers Bangalore posted 201/3. In response, Mumbai Indians were crushed at 78/4 in the 12th over. Young Jharkhand wicketkeeper Ishan Kishan played the innings of his life, combining with Kieron Pollard (60* off 24) to drag MI back from the dead. Needing 19 off the final over from Isuru Udana, Kishan smashed two consecutive sixes to reach 99 off 57 balls. With 5 runs needed off 2 balls, Kishan tried to clear deep midwicket for his century and the win, but was caught on the rope for 99. Pollard hit a boundary off the final ball to tie the match at 201. Which team won the subsequent Super Over?',
    a: ['royal challengers bangalore'],
    fact: 'Royal Challengers Bangalore.',
    why: 'In the Super Over, Navdeep Saini bowled brilliantly for RCB, restricting Pollard and Hardik Pandya to just 7 runs. Virat Kohli and AB de Villiers chased down the 8-run target off Jasprit Bumrah\'s bowling on the final ball.',
    factCheck: 'Kishan became only the third batsman in IPL history to be dismissed for exactly 99, following Virat Kohli (2013 vs DD) and Prithvi Shaw (2019 vs KKR). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Behind every IPL dynasty lies masterclass tactical mentorship. In IPL history, two overseas cricket legends share the record for guiding a franchise to the most IPL titles as head coach. One is a former New Zealand captain who has served as head coach of Chennai Super Kings since 2009, winning five IPL titles (2010, 2011, 2018, 2021, 2023); the other is a Sri Lankan batting icon who coached Mumbai Indians to three titles in four years (2017, 2019, 2020). Identify these two legendary head coaches.',
    a: ['stephen fleming (csk) and mahela jayawardene (mi)', 'csk', 'mi', 'stephen fleming', 'mahela jayawardene'],
    fact: 'Stephen Fleming (CSK) and Mahela Jayawardene (MI).',
    why: 'Fleming has coached CSK for 15 seasons, winning five titles alongside MS Dhoni. Jayawardene oversaw Mumbai Indians\' dominant odd-even year triumphs in 2017, 2019, and 2020 alongside Rohit Sharma.',
    factCheck: 'Trevor Bayliss is the only other head coach to win multiple IPL championships, having guided Kolkata Knight Riders to titles in 2012 and 2014 under Gautam Gambhir. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Scoring two centuries in the same innings of a T20 match had occurred only once in IPL history (Kohli and de Villiers in 2016) before being replicated in breathtaking style on March 31, 2019, at the Rajiv Gandhi International Stadium in Hyderabad. Opening the batting for Sunrisers Hyderabad against Royal Challengers Bangalore, an English wicketkeeper-batsman and an Australian opener shared an opening stand of 185 runs in 16.2 overs, with both reaching centuries in the same innings. Name both batsmen.',
    a: ['jonny bairstow (114 off 56 balls) and david warner (100* off 55 balls)', 'david warner', 'jonny bairstow'],
    fact: 'Jonny Bairstow (114 off 56 balls) and David Warner (100* off 55 balls).',
    why: 'Bairstow struck 12 fours and 7 sixes in his maiden IPL century, while Warner struck 5 fours and 5 sixes. SRH posted 231/2 and bowled RCB out for 113, winning by 118 runs with Mohammad Nabi taking 4/11.',
    factCheck: 'This was Bairstow\'s debut IPL season, forming the most lethal opening partnership of the 2019 tournament alongside Warner. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Captaincy in the IPL is notoriously difficult, with legendary international captains taking years to find the right formula. In tournament history, only three men have ever won the IPL championship in their very first season as captain of any IPL team. The first was Shane Warne with Rajasthan Royals in 2008; the second was Rohit Sharma with Mumbai Indians in 2013; and who was the third, who achieved it in 2022 by captaining an expansion franchise to the title in their debut season?',
    a: ['hardik pandya (gujarat titans in 2022)', 'hardik pandya', 'gujarat titans'],
    fact: 'Hardik Pandya (Gujarat Titans in 2022).',
    why: 'Hardik had never captained a senior professional team before 2022. Drafted as captain of the newly formed Gujarat Titans, he led them to top spot on the points table, scored 487 runs, took 8 wickets, and was named Player of the Match in the 2022 final against Rajasthan Royals.',
    factCheck: 'Hardik took 3/17 with the ball in the 2022 final (dismissing Sanju Samson, Jos Buttler, and Shimron Hetmyer) and scored 34 off 30 balls. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 24, 2018, at the Wankhede Stadium, Sunrisers Hyderabad were missing their premier seamer Bhuvneshwar Kumar and suffered a catastrophic batting collapse, bowled out for a pitiful 118 in 18.4 overs against Mumbai Indians (Mitchell McClenaghan, Hardik Pandya, and Mayank Markande taking two wickets each). Facing a star-studded Mumbai lineup featuring Rohit Sharma, Suryakumar Yadav, Evin Lewis, Kieron Pollard, and the Pandya brothers, SRH pulled off one of the greatest bowling defenses in IPL history. How did the match conclude?',
    a: ['srh won by 31 runs', 'mumbai indians bowled out for 87', '87 all out', '87', '31 runs'],
    fact: 'Sunrisers Hyderabad bowled Mumbai Indians out for just 87 in 18.5 overs, winning by 31 runs.',
    why: 'SRH\'s bowling attack executed a masterclass squeeze: Siddarth Kaul took 3/23, Rashid Khan bowled four overs taking 2/11 (with 16 dot balls), Basil Thampi took 2/4 in 1.5 overs, and Sandeep Sharma took 1/9 in 3 overs. Only Suryakumar Yadav (34) and Krunal Pandya (24) reached double figures for Mumbai.',
    factCheck: '118 remains the joint-lowest first-innings score ever successfully defended by any team in an IPL match where the opposition was bowled out completely. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Scoring multiple hundreds in Twenty20 cricket was once considered an unattainable luxury. For years, Chris Gayle held the all-time IPL record with 6 centuries (five for RCB, one for KXIP). During the 2023 and 2024 seasons, which modern Indian batting titan broke Gayle\'s record by scoring his seventh and eighth IPL centuries (scoring 100 vs SRH, 101* vs GT in 2023, and 113* vs RR in 2024), establishing the all-time tournament record of eight centuries?',
    a: ['virat kohli'],
    fact: 'Virat Kohli.',
    why: 'Kohli scored his 7th century against Gujarat Titans on May 21, 2023, surpassing Gayle\'s tally of 6 centuries. He scored his 8th century on April 6, 2024, against Rajasthan Royals in Jaipur.',
    factCheck: 'Jos Buttler ranks second on the century leaderboard alongside Gayle with 7 IPL centuries (all scored for Rajasthan Royals). ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In Twenty20 cricket, opening batsmen typically spend the first delivery sighting the bounce and swing. In the entire seventeen-year history of the Indian Premier League, how many times has an opening batsman struck a six off the very first ball of a team\'s innings, and who achieved it in May 2023 at Eden Gardens off Kolkata Knight Riders captain Nitish Rana?',
    a: ['yashasvi jaiswal (rajasthan royals vs kkr, may 11, 2023)', 'yashasvi jaiswal', 'kkr', 'rajasthan royals', 'may'],
    fact: 'Yashasvi Jaiswal (Rajasthan Royals vs KKR, May 11, 2023).',
    why: 'Rana chose to bowl the first over of the chase with his part-time off-spin. Jaiswal stepped across his stumps and dispatched the very first legal delivery over long-on for six, followed by another six off the second ball, setting up his record 13-ball half-century.',
    factCheck: 'Earlier in IPL history, players like Naman Ojha (2012 for DC) and Virat Kohli (2019 for RCB) had hit boundaries off the first ball of a match, but Jaiswal\'s first-ball six was the most aggressive statement of intent in IPL powerplay history. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While batsmen like Virat Kohli and MS Dhoni have played in all seventeen seasons of the IPL from 2008 to 2024, fast bowling and spin bowling take an immense physical toll on the body, leading to frequent injury lay-offs and retirements. Only ONE specialist bowler in the entire history of the Indian Premier League has bowled at least one over in every single IPL season without exception from 2008 to 2024. He represented Delhi Daredevils, Deccan Chargers, Sunrisers Hyderabad, and Lucknow Super Giants. Name this ageless leg-spinner.',
    a: ['amit mishra'],
    fact: 'Amit Mishra.',
    why: 'Mishra bowled in 2008, 2009, 2010 (DD), 2011, 2012 (DC), 2013, 2014, 2015, 2016, 2017 (SRH/DD), 2018, 2019, 2020, 2021 (DC), and 2023, 2024 (LSG). In 2022 he went unsold, but in 2023 and 2024 he was drafted by LSG as an Impact Player specialist, maintaining his unbroken 17-season bowling record.',
    factCheck: 'Piyush Chawla also played in 16 seasons, but missed the 2022 edition entirely as an unsold player and commentator before returning in 2023 with Mumbai Indians. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the early seasons of the tournament, parity among the franchises prevented any team from dominating back-to-back editions: Rajasthan Royals won in 2008, Deccan Chargers in 2009, and Chennai Super Kings in 2010. The 2011 season, which saw the tournament expand to ten teams and introduce a playoff system featuring Qualifiers and an Eliminator to replace traditional semi-finals, culminated with the first team in IPL history to successfully retain the championship trophy. Identify the franchise, the captain who led them, the opening batsman who was awarded Player of the Match in the final, and the team they defeated in the title clash.',
    a: ['- franchise: chennai super kings', 'ms dhoni', 'murali vijay', 'chennai super kings', 'royal challengers bangalore', 'dhoni', 'defeated'],
    fact: '- Franchise: Chennai Super Kings.',
    why: 'CSK, having won their maiden title against Mumbai Indians in 2010 at Navi Mumbai, qualified for the 2011 final hosted at their home ground, the M.A. Chidambaram Stadium in Chennai, on May 28, 2011. Opening batsman Murali Vijay scored 95 off 52 balls, combining with Michael Hussey (63) in a record 159-run opening partnership to post 205/5. RCB were restricted to 147/8, making CSK the first franchise to successfully defend an IPL title.',
    factCheck: 'CSK\'s feat of back-to-back titles (2010 and 2011) stood as an unmatched individual record for nine years until Mumbai Indians achieved consecutive championships in 2019 and 2020 under Rohit Sharma. ---',
    parts: [
      {
        label: 'Franchise',
        answers: ['chennai super kings']
      },
      {
        label: 'Captain',
        answers: ['ms dhoni']
      },
      {
        label: 'Player of the Match in final',
        answers: ['murali vijay']
      },
      {
        label: 'Defeated opponent',
        answers: ['royal challengers bangalore']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In March 2010, the BCCI conducted an expansion auction in Chennai to introduce two new teams for the 2011 season, expanding the league from eight to ten franchises and generating bids exceeding $300 million for each side. One franchise represented a coastal southern state and was purchased by a consortium called Rendezvous Sports World, while the other represented a western Indian city and was bought by the Sahara Adventure Sports group. Both franchises endured brief, turbulent lifespans: the southern team was terminated by the BCCI after just a single season due to internal shareholder disputes and bank guarantee defaults, while the western team withdrew and was officially terminated after three seasons. Identify both expansion franchises, their debut season, and their respective primary home cities.',
    a: ['kochi tuskers kerala and pune warriors india (2011)', 'kochi tuskers kerala', 'pune warriors india', '2011'],
    fact: 'Kochi Tuskers Kerala (Kochi) and Pune Warriors India (Pune) — both debuted in 2011.',
    why: 'On March 21, 2010, Sahara Adventure Sports acquired the Pune franchise for $370 million (₹1,702 crore), naming them Pune Warriors India. Rendezvous Sports World led a consortium that won the Kochi franchise for $333.33 million (₹1,533 crore), naming them Kochi Tuskers Kerala (initially Indi Commandos). Both debuted in 2011. Kochi Tuskers Kerala played only the 2011 season (finishing eighth with 6 wins from 14 matches) before the BCCI terminated their contract in September 2011 over a failure to provide an annual bank guarantee. Pune Warriors India played three seasons (2011, 2012, and 2013) before terminating operations in 2013 due to financial disagreements with the BCCI regarding franchise fee reductions.',
    factCheck: 'Kochi Tuskers Kerala successfully challenged their termination in arbitration and court litigation; in 2015, a court-appointed arbitrator ordered the BCCI to pay Kochi Tuskers an indemnity of over ₹850 crore (plus 18% annual interest) for wrongful termination. ---',
    parts: [
      {
        label: 'Southern franchise (Kochi)',
        answers: ['kochi tuskers kerala', 'ktk', 'kochi']
      },
      {
        label: 'Western franchise (Pune)',
        answers: ['pune warriors india', 'pwi', 'pune warriors']
      },
      {
        label: 'Debut season',
        answers: ['2011']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Few overseas cricketers have experienced the IPL\'s changing franchise landscape quite as extensively as this Australian white-ball captain. His nomadic career spanned nine different franchises between 2010 and 2022, taking him through established powerhouses, short-lived replacement teams, and franchises that later underwent comprehensive rebrandings. His journey began with Rajasthan Royals in 2010, followed by Delhi Daredevils (2011–2012), Pune Warriors India (2013, where he captained), Sunrisers Hyderabad (2014), Mumbai Indians (2015), Gujarat Lions (2016–2017), Kings XI Punjab (2018), Royal Challengers Bangalore (2020), and finally Kolkata Knight Riders (2022). Identify this destructive opening batsman whose career represents the ultimate study of the league\'s shifting rosters.',
    a: ['aaron finch'],
    fact: 'Aaron Finch.',
    why: 'Aaron Finch holds the all-time IPL record for representing the most distinct franchises in tournament history (9). He joined KKR in 2022 as an injury replacement for Alex Hales, having previously turned out for Rajasthan, Delhi, Pune Warriors, Sunrisers, Mumbai, Gujarat Lions, Punjab, and Bangalore across twelve years.',
    factCheck: 'Despite playing for nine different franchises and appearing in 92 matches, Aaron Finch never won an IPL championship title or an individual season award, making him the most capped franchise-nomad without a winner\'s ring in tournament history. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the history of the Indian Premier League, only two players have won six championship titles. One is Rohit Sharma (who won in 2009 with Deccan Chargers and five times with Mumbai Indians). The other is an Indian middle-order batter and former wicketkeeper whose career began in the rebel Indian Cricket League before he accepted the BCCI amnesty in 2009. He subsequently won three titles with Mumbai Indians (2013, 2015, and 2017) and three titles with Chennai Super Kings (2018, 2021, and 2023), dramatically announcing his retirement immediately after hitting an 8-ball 19 in the rain-affected 2023 final. Identify this decorated batsman.',
    a: ['ambati rayudu'],
    fact: 'Ambati Rayudu.',
    why: 'Rayudu joined Mumbai Indians in 2010, forging a reputation as a clutch middle-order anchor and finisher during their 2013, 2015, and 2017 title runs. Picked up by Chennai Super Kings in 2018, he reinvented himself as an opener, scoring 602 runs in CSK\'s championship comeback, before adding further titles in 2021 and 2023. His 6 titles across MI and CSK make him the only cricketer to achieve a triple championship with both sides of the \"El Clásico\" rivalry.',
    factCheck: 'Rayudu was also the player substituted off by MS Dhoni to bring in Tushar Deshpande as the first-ever \"Impact Player\" in IPL history during the 2023 season opener against Gujarat Titans. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'This veteran Tamil Nadu wicketkeeper-batsman is one of the few players who appeared in both the inaugural 2008 season and the 2024 season. His IPL journey began with Delhi Daredevils (2008–2010), moved to Kings XI Punjab (2011), took him to Mumbai Indians where he won the 2013 title, commanded massive auction bids from Delhi (₹12.5 crore in 2014) and RCB (₹10.5 crore in 2015), saw him play for Gujarat Lions (2016–2017), captain Kolkata Knight Riders (2018–2020), and concluded with a blistering renaissance as a death-overs finisher for Royal Challengers Bengaluru (2022–2024). He retired with 257 appearances, the joint-second most in tournament history. Identify him.',
    a: ['dinesh karthik'],
    fact: 'Dinesh Karthik.',
    why: 'Dinesh Karthik accumulated 4,842 runs and 174 dismissals across six franchises. After captaining KKR to the playoffs in 2018, he enjoyed a career-best season for RCB in 2022 (330 runs at a strike rate of 183.33), earning a recall to the Indian national team for the 2022 T20 World Cup, before retiring at the end of the 2024 season.',
    factCheck: 'Immediately following his retirement from competitive cricket after RCB\'s Eliminator defeat in May 2024, Royal Challengers Bengaluru appointed Dinesh Karthik as their mentor and batting coach for the 2025 season. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'An aggressive Indian left-handed opener began his IPL career with his home franchise Delhi Daredevils (2008–2010). In the 2011 mega-auction, Kolkata Knight Riders broke the bank, purchasing him for an auction-record $2.4 million and naming him captain. Under his fiery leadership, KKR won their first two championships in 2012 and 2014. In 2018, he returned to Delhi to finish his playing career, voluntarily stepping down from the captaincy and relinquishing his entire salary after a poor run of team results. After serving as mentor for Lucknow Super Giants in 2022 and 2023, he returned to KKR as mentor in 2024 and guided them to their third IPL title. Identify him.',
    a: ['gautam gambhir'],
    fact: 'Gautam Gambhir.',
    why: 'Gambhir transformed KKR\'s organizational culture from 2011 to 2017, scoring 3,035 runs for the franchise and forging an iconic opening partnership with Robin Uthappa. His 2024 return as mentor alongside head coach Chandrakant Pandit saw KKR dominate the season, winning 11 of their 14 completed games to lift the trophy in Chennai.',
    factCheck: 'Following KKR\'s 2024 title victory, Gambhir was formally appointed by the BCCI as the Head Coach of the Indian Men\'s Senior National Cricket Team in July 2024. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Having etched his name in IPL folklore by scoring the tournament\'s first-ever Indian century for Royal Challengers Bangalore in 2009 at Centurion, this Karnataka top-order batsman embarked on an extensive journey across seven franchises. He represented Mumbai Indians (2008), RCB (2009–2010), Pune Warriors India (2011–2013), Kolkata Knight Riders (2014–2017), Sunrisers Hyderabad (2018–2021, where he was purchased for ₹11 crore), Lucknow Super Giants (2022), Delhi Capitals (2023), and returned to KKR in 2024. His crowning moment came in the 2014 final, where his 94 off 50 balls won KKR their second title. Identify this batsman.',
    a: ['manish pandey'],
    fact: 'Manish Pandey.',
    why: 'Pandey’s IPL career connects key historical milestones: he was the first Indian to score a hundred (2009) and the first uncapped Indian player to be named Player of the Match in an IPL final (2014). His career spanned 171 matches across seven different sides.',
    factCheck: 'In the 2014 final against Kings XI Punjab, Pandey came to the crease at 19/1 in pursuit of 200 and struck 7 fours and 6 sixes, taking KKR to the brink of victory before Piyush Chawla hit the winning boundary in the final over. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'An Indian leg-spinner who played for Kings XI Punjab from 2008 to 2013 was bought by Kolkata Knight Riders in 2014, where he famously hit the championship-winning boundary off Mitchell Johnson in the 2014 final. He remained with KKR until 2019, spent a high-priced season with Chennai Super Kings in 2020 (bought for ₹6.75 crore), went unsold at the 2022 mega-auction, and was subsequently signed by Mumbai Indians for his base price (₹50 lakh) in 2023. At age 34, he enjoyed a remarkable second wind, finishing as Mumbai\'s leading wicket-taker in 2023 with 22 wickets. Identify this Uttar Pradesh bowler.',
    a: ['piyush chawla'],
    fact: 'Piyush Chawla.',
    why: 'Chawla is one of the top five all-time wicket-takers in IPL history with 192 wickets in 192 matches. His revival with Mumbai Indians in 2023 was one of the season\'s greatest underdog stories, outbowling much younger spinners with his deceptive googly.',
    factCheck: 'In the final over of the 2014 final, with KKR needing 5 runs from 4 balls, Chawla pulled a 140 kph delivery from Mitchell Johnson over backward point for four, triggering wild celebrations at the M. Chinnaswamy Stadium. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'This veteran Indian left-handed opening batsman represents the textbook case of a prolific multi-franchise run-machine. Debuting with Delhi Daredevils in 2008, he was traded to Mumbai Indians for 2009–2010, played for Deccan Chargers in 2011–2012, and was an integral pillar of Sunrisers Hyderabad from 2013 to 2018, winning the 2016 championship alongside David Warner. He returned to Delhi Capitals (2019–2021), where in October 2020 he became the first batter in IPL history to score consecutive centuries in back-to-back games (101* vs CSK and 106* vs KXIP). He finished his IPL career captaining Punjab Kings (2022–2024). Identify this batsman who holds the all-time tournament record for the most fours hit.',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan scored 6,769 runs in 222 matches, trailing only Virat Kohli on the all-time scoring list at the time of his retirement in August 2024. He smashed 768 fours in his IPL career, an all-time tournament record that stands unmatched.',
    factCheck: 'Dhawan’s trade from Sunrisers Hyderabad to Delhi Capitals ahead of the 2019 season was a rare three-player swap: Delhi traded Vijay Shankar, Abhishek Sharma, and Shahbaz Nadeem to SRH to acquire Dhawan. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In October 2021, the BCCI conducted an auction at the Taj Dubai to award two new expansion franchises for the 2022 season, expanding the league from eight to ten teams. The bidding process produced astronomical figures that shattered all global sports franchise valuations. One team was acquired by an Indian industrial conglomerate that had previously owned the temporary Rising Pune Supergiant, submitting an all-time record bid of ₹7,090 crore (approximately $940 million). The second team was won by an American private equity firm for ₹5,625 crore (approximately $750 million). Identify both expansion franchises and the Indian conglomerate that acquired the Lucknow-based side.',
    a: ['- expansion franchises: lucknow super giants and gujarat titans', 'gujarat titans', 'lucknow super giants', 'rpsg', 'expansion', 'conglomerate', 'sanjiv goenka group', 'group', 'private', 'capital partners'],
    fact: '- Expansion franchises: Lucknow Super Giants and Gujarat Titans.',
    why: 'Sanjiv Goenka\'s RPSG Group outbid international consortiums to secure the Lucknow franchise for ₹7,090 crore, making it the most expensive sports franchise acquisition in Indian history. CVC Capital Partners secured Ahmedabad for ₹5,625 crore. Both franchises debuted in IPL 2022.',
    factCheck: 'The combined bids of ₹12,715 crore (~$1.7 billion) for the two franchises exceeded the BCCI\'s original internal revenue projections by more than 75%. ---',
    parts: [
      {
        label: 'Expansion franchises',
        answers: ['lucknow super giants and gujarat titans', 'gujarat titans', 'lucknow super giants']
      },
      {
        label: 'Conglomerate',
        answers: ['rp-sanjiv goenka group (rpsg group)', 'rpsg']
      },
      {
        label: 'Private equity firm',
        answers: ['cvc capital partners (acquired gujarat titans)', 'gujarat titans']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Between 2013 and 2019, Mumbai Indians constructed an extraordinary championship record that gave rise to a popular superstition among cricket analysts: they won four titles strictly in odd-numbered calendar years (2013 against CSK, 2015 against CSK, 2017 against Rising Pune Supergiant, and 2019 against CSK). However, in the 2020 edition, staged entirely in the United Arab Emirates behind closed doors due to the COVID-19 pandemic, Mumbai decisively shattered the odd-year narrative by dominating the tournament and defeating a first-time finalist in Dubai to win back-to-back titles. Identify the defeated finalist in the 2020 final and Mumbai Indians\' captain.',
    a: ['- defeated finalist: delhi capitals', 'rohit sharma', 'delhi capitals', 'defeated'],
    fact: '- Defeated finalist: Delhi Capitals.',
    why: 'Mumbai Indians defeated Delhi Capitals by 5 wickets in the final at the Dubai International Stadium on November 10, 2020, chasing down 157 with Rohit Sharma scoring 68 off 51 balls. This made Mumbai only the second team in IPL history (after CSK in 2010–2011) to successfully defend their championship title.',
    factCheck: 'Mumbai Indians played Delhi Capitals four times in the 2020 season (two league games, Qualifier 1, and the Final) and defeated them convincingly in all four encounters. ---',
    parts: [
      {
        label: 'Defeated finalist',
        answers: ['delhi capitals']
      },
      {
        label: 'Captain',
        answers: ['rohit sharma']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After capturing championships in 2012 and 2014, Kolkata Knight Riders spent a full decade chasing their third title, reaching the final only once in 2021 where they lost to Chennai Super Kings in Dubai. Ahead of the 2024 season, franchise principal Shah Rukh Khan convinced their two-time championship-winning captain to return in the role of team mentor. Paired with head coach Chandrakant Pandit, the franchise completely revamped its approach, topped the league standings with 20 points, and steamrolled Sunrisers Hyderabad in the final at Chepauk by 8 wickets. Identify the franchise, their 2024 captain, and the mentor who engineered the triumph.',
    a: ['- franchise: kolkata knight riders', 'gautam gambhir', 'shreyas iyer', 'kolkata knight riders', 'mentor'],
    fact: '- Franchise: Kolkata Knight Riders.',
    why: 'Gautam Gambhir\'s tactical return as mentor transformed KKR: he promoted Sunil Narine to open, backed young fast bowlers Harshit Rana and Vaibhav Arora, and gave captain Shreyas Iyer tactical clarity. KKR bowled SRH out for 113 in the final—the lowest first-innings total in an IPL final—and chased it down in 10.3 overs.',
    factCheck: 'Shreyas Iyer became the first captain in IPL history to lead two different franchises to an IPL final: Delhi Capitals in 2020 and Kolkata Knight Riders in 2024. ---',
    parts: [
      {
        label: 'Franchise',
        answers: ['kolkata knight riders']
      },
      {
        label: '2024 Captain',
        answers: ['shreyas iyer']
      },
      {
        label: 'Mentor',
        answers: ['gautam gambhir']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In April 2018, Chennai Super Kings made an emotional return to their spiritual home at the M.A. Chidambaram Stadium after serving a two-year suspension, defeating Kolkata Knight Riders in a thrilling home opener. However, intense political demonstrations and public unrest outside the stadium related to the Cauvery water-sharing dispute—during which shoes were hurled onto the playing field near Ravindra Jadeja and Faf du Plessis—forced the IPL to relocate Chennai\'s remaining six home matches 1,200 km away to a stadium in Maharashtra. Identify the city that served as CSK’s adopted home fortress for the remainder of their 2018 title-winning campaign.',
    a: ['pune (maharashtra cricket association stadium)', 'pune', 'maharashtra cricket association stadium'],
    fact: 'Pune (Maharashtra Cricket Association Stadium).',
    why: 'The Chennai City Police stated they could not guarantee secure law and order inside Chepauk due to escalating Cauvery protests. CSK relocated their home base to Pune\'s MCA Stadium (the former home ground of Rising Pune Supergiant, where MS Dhoni had played in 2016 and 2017). CSK chartered a special fan train named the \"Whistle Podu Express\" to transport over 1,000 Chennai fans to Pune for their home matches.',
    factCheck: 'Despite losing their home fortress in Chepauk, CSK won 5 of their 6 home matches in Pune, going on to defeat Sunrisers Hyderabad in the 2018 final at the Wankhede Stadium. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'For the first eleven editions of the IPL, the Delhi-based franchise was one of the most frustrating underachievers in the league, qualifying for the playoffs only three times (2008, 2009, 2012) and finishing last on the points table in four separate seasons. In December 2018, following a corporate restructuring in which the JSW Group acquired a 50% ownership stake alongside the original GMR Group, the franchise retired its original moniker, unveiled a fresh red-and-blue crest featuring three tigers, and hired Ricky Ponting as head coach. Identify the original moniker of the franchise and the rebranded name adopted ahead of the 2019 season.',
    a: ['- original moniker: delhi daredevils', 'delhi capitals', 'delhi daredevils', 'original', 'rebranded'],
    fact: '- Original moniker: Delhi Daredevils.',
    why: 'Under the new identity of Delhi Capitals and the captaincy of Shreyas Iyer, the team reached the playoffs in 2019 (their first in seven years), reached their maiden championship final in 2020 in Dubai, and topped the league table in 2021 with 20 points.',
    factCheck: 'Delhi Daredevils and Kings XI Punjab were the only two founding franchises from the original eight in 2008 that had never won an IPL title nor reached a final in the tournament\'s first twelve editions. ---',
    parts: [
      {
        label: 'Original moniker',
        answers: ['delhi daredevils']
      },
      {
        label: 'Rebranded name',
        answers: ['delhi capitals']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The city of Pune in Maharashtra has hosted two distinct IPL franchises in tournament history, both of which operated under separate ownerships and had entirely independent lifespans. The first franchise entered as an expansion team in 2011, was owned by Sahara Adventure Sports, played in black and turquoise jerseys, and folded after three turbulent seasons in 2013 following financial disputes with the BCCI. The second franchise was introduced in 2016 as a temporary two-year replacement team, was owned by the RP-Sanjiv Goenka Group, and reached the championship final in 2017 under Steve Smith. Identify both distinct franchises.',
    a: ['- first franchise (2011–2013): pune warriors india', 'pune warriors india', 'rising pune supergiant', 'rising pune supergiants', 'first', 'second'],
    fact: '- First franchise (2011–2013): Pune Warriors India.',
    why: 'Cricket historians and quizmasters carefully distinguish between Pune Warriors India (Sahara Group, 2011–2013) and Rising Pune Supergiant (RPSG Group, 2016–2017). PWI never qualified for the playoffs, while RPSG finished runners-up by 1 run to Mumbai Indians in the 2017 final.',
    factCheck: 'Ahead of the 2017 season, Rising Pune Supergiants dropped the plural \"s\" from their name on the advice of an astrologer, becoming Rising Pune Supergiant, and replaced MS Dhoni with Steve Smith as captain. ---',
    parts: [
      {
        label: 'First franchise (2011–2013)',
        answers: ['pune warriors india']
      },
      {
        label: 'Second franchise (2016–2017)',
        answers: ['rising pune supergiant (initially rising pune supergiants)', 'rising pune supergiant', 'rising pune supergiants']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In May 2009, this franchise pulled off the greatest turnaround in early IPL history, winning the championship at Johannesburg under Adam Gilchrist after finishing dead last in the inaugural 2008 edition. However, within three years, severe financial insolvency, mounting debts, and legal disputes over auction bank guarantees forced the BCCI to terminate the franchise agreement in October 2012. The BCCI subsequently auctioned the Hyderabad market to Sun TV Network, creating an entirely new entity for 2013. Identify the terminated 2009 championship franchise and the replacement franchise created in 2013.',
    a: ['- terminated franchise: deccan chargers (owned by deccan chronicle holdings)', 'sunrisers hyderabad', 'deccan chargers', 'terminated', 'deccan chronicle holdings', 'sun', 'network'],
    fact: '- Terminated franchise: Deccan Chargers (owned by Deccan Chronicle Holdings).',
    why: 'Deccan Chargers won the 2009 title and qualified for the 2010 semi-finals before financial collapse struck the parent media company. When they failed to furnish a ₹100 crore bank guarantee, the BCCI terminated the team. Sun TV Network bought the Hyderabad rights for ₹85.05 crore per year, naming the team Sunrisers Hyderabad.',
    factCheck: 'Although Sunrisers Hyderabad retained 20 players from the 2012 Deccan Chargers roster (including Dale Steyn, Kumar Sangakkara, and Shikhar Dhawan), the IPL considers DC and SRH two legally and statistically distinct franchises. ---',
    parts: [
      {
        label: 'Terminated franchise',
        answers: ['deccan chargers (owned by deccan chronicle holdings)', 'deccan chargers']
      },
      {
        label: 'Replacement franchise',
        answers: ['sunrisers hyderabad (owned by sun tv network)', 'sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In March 2010, an unincorporated consortium called Rendezvous Sports World stunned the cricket world by winning the expansion auction for a new franchise based in Kerala with an astronomical bid of ₹1,533 crore ($333 million). The team\'s formation ignited a massive political controversy when IPL Chairman Lalit Modi publicly leaked the franchise\'s ownership structure on Twitter, exposing \"sweat equity\" held by Sunanda Pushkar, which led to the resignation of Union Minister Shashi Tharoor. The franchise played only the 2011 season, captained by Mahela Jayawardene, before being terminated by the BCCI in September 2011 for failing to furnish a bank guarantee. Identify this team.',
    a: ['kochi tuskers kerala (initially named indi commandos kerala)', 'kochi tuskers kerala', 'indi commandos kerala'],
    fact: 'Kochi Tuskers Kerala (initially named Indi Commandos Kerala).',
    why: 'Kochi Tuskers Kerala had one of the most turbulent lifespans in league history. Despite boasting international stars like Brendon McCullum, Brad Hodge, Muttiah Muralitharan, and Ravindra Jadeja, internal shareholder conflicts and legal disputes led to their termination after just 14 matches (finishing 8th with 6 wins).',
    factCheck: 'Kochi Tuskers challenged the termination in court; in 2015, a court-appointed arbitrator ruled the BCCI’s termination wrongful and awarded Kochi Tuskers an indemnity of over ₹850 crore with 18% annual interest. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'For fourteen years, Shane Warne’s 2008 Rajasthan Royals stood as the only franchise in IPL history to win the championship in their inaugural season. In 2022, an expansion team based in Gujarat matched this historic achievement. Assembled under a newly appointed rookie captain and former Indian fast bowler as head coach, the franchise finished top of the table with 20 points, swept through the playoffs, and defeated Rajasthan Royals in the final at Ahmedabad before an official attendance of 101,566 spectators. Identify this franchise, their championship captain, and their head coach.',
    a: ['- franchise: gujarat titans', 'hardik pandya', 'ashish nehra', 'gujarat titans', 'head coach'],
    fact: '- Franchise: Gujarat Titans.',
    why: 'Hardik Pandya delivered a Player of the Match performance in the final, taking 3/17 in four overs (dismissing Sanju Samson, Jos Buttler, and Shimron Hetmyer) and scoring 34 off 30 balls. Ashish Nehra became the first Indian head coach in IPL history to win the championship.',
    factCheck: 'Gujarat Titans nearly defended their crown in 2023, finishing as runners-up to Chennai Super Kings off the final ball of a rain-affected reserve-day final. ---',
    parts: [
      {
        label: 'Franchise',
        answers: ['gujarat titans']
      },
      {
        label: 'Captain',
        answers: ['hardik pandya']
      },
      {
        label: 'Head Coach',
        answers: ['ashish nehra']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Despite boasting some of the most destructive batting line-ups in modern cricket history—featuring the trio of Virat Kohli, Chris Gayle, and AB de Villiers—Royal Challengers Bangalore / Bengaluru have reached three championship finals and suffered heartbreaking defeats in all three. In 2009 at Johannesburg, they lost by 6 runs; in 2011 at Chennai, they lost by 58 runs; and in 2016 at Bengaluru, they fell 8 runs short while chasing 208. Identify the winning captains who defeated RCB in each of those three championship finals.',
    a: ['- 2009 final: adam gilchrist (deccan chargers)', 'ms dhoni', 'david warner', 'adam gilchrist', 'chennai super kings', 'sunrisers hyderabad', 'deccan chargers', 'dhoni'],
    fact: '- 2009 Final: Adam Gilchrist (Deccan Chargers).',
    why: 'In 2009, Gilchrist’s Deccan Chargers defended 143/6 at the Wanderers. In 2011, Dhoni’s CSK posted 205/5 at Chepauk and restricted RCB to 147/8. In 2016, Warner’s SRH scored 208/7 at the Chinnaswamy, with RCB finishing on 200/7 despite Gayle and Kohli putting on a 114-run opening stand.',
    factCheck: 'RCB’s three final defeats (2009, 2011, 2016) make them the franchise with the most finals appearances without ever winning an IPL championship title. ---',
    parts: [
      {
        label: '2009 Final',
        answers: ['adam gilchrist (deccan chargers)', 'adam gilchrist', 'deccan chargers']
      },
      {
        label: '2011 Final',
        answers: ['ms dhoni (chennai super kings)', 'ms dhoni', 'chennai super kings']
      },
      {
        label: '2016 Final',
        answers: ['david warner (sunrisers hyderabad)', 'david warner', 'sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'While the I.S. Bindra PCA Stadium in Mohali was the spiritual and traditional home ground of Kings XI Punjab / Punjab Kings for sixteen seasons, the franchise has played home fixtures across more secondary Indian venues than any other team in the tournament (including Dharamshala, Cuttack, Brabourne Stadium, Indore, and Ahmedabad). In the 2024 season, the franchise formally inaugurated a brand-new home venue in New Chandigarh with an international capacity of over 33,000 spectators. Identify this modern stadium.',
    a: ['maharaja yadavindra singh international cricket stadium, mullanpur (mohali/new chandigarh)', 'mohali', 'maharaja yadavindra singh international cricket stadium', 'mullanpur', 'new chandigarh'],
    fact: 'Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur (Mohali/New Chandigarh).',
    why: 'Punjab Kings played five of their seven home matches in 2024 at Mullanpur, hosting their opening fixture against Delhi Capitals on March 23, 2024, before playing their final two home games at the picturesque HPCA Stadium in Dharamshala.',
    factCheck: 'The stadium is named after Maharaja Yadavindra Singh of Patiala, who played a Test match for India in 1934 and was the father of former Punjab Chief Minister Amarinder Singh. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Founded in 2008 by a high-profile consortium including Bollywood actress Preity Zinta, industrialists Ness Wadia, Mohit Burman, and Karan Paul, this northern franchise enjoyed its most successful season in 2014 when Australian captain George Bailey and blaster Glenn Maxwell carried them to their only final appearance. In February 2021, seeking a psychological reboot after years of missing the playoffs, the franchise dropped the Roman numeral from its name and rebranded with a new lion-faced crest. Identify their original name and their current name.',
    a: ['- original name: kings xi punjab (kxip)', 'kings xi punjab', 'kxip', 'punjab kings', 'pbks', 'original', 'kings', 'punjab', 'current'],
    fact: '- Original name: Kings XI Punjab (KXIP).',
    why: 'The team dropped \"XI\" to form \"Punjab Kings\" ahead of the 2021 auction, expressing a desire to represent the broader fanbase of the Punjab region rather than simply the playing eleven on the field.',
    factCheck: 'Despite the 2021 rebranding, Punjab Kings have not qualified for the IPL playoffs since their 2014 final appearance, representing a ten-season postseason drought through 2024. ---',
    parts: [
      {
        label: 'Original name',
        answers: ['kings xi punjab (kxip)', 'kings xi punjab', 'kxip']
      },
      {
        label: 'Current name',
        answers: ['punjab kings (pbks)', 'punjab kings', 'pbks']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the two-year judicial suspension of Chennai Super Kings and Rajasthan Royals (2016–2017), two interim franchises joined the competition. While Rising Pune Supergiant represented western Maharashtra, an interim franchise based in Gujarat was purchased by mobile handset manufacturer Intex Technologies. Headquartered in Rajkot at the Saurashtra Cricket Association Stadium and captained by Suresh Raina, they surprised the league in their debut 2016 season by finishing top of the regular season table with 9 wins from 14 matches. Identify this team.',
    a: ['gujarat lions'],
    fact: 'Gujarat Lions.',
    why: 'Gujarat Lions featured former CSK stalwarts Suresh Raina, Dwayne Bravo, Brendon McCullum, Ravindra Jadeja, and Dwayne Smith. Coached by Brad Hodge, they reached Qualifier 2 in 2016 before falling to eventual champions Sunrisers Hyderabad.',
    factCheck: 'Gujarat Lions and Rising Pune Supergiant ceased operations immediately after the 2017 season when Chennai Super Kings and Rajasthan Royals completed their two-year suspensions and returned for the 2018 tournament. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the early seasons of the IPL, Chennai Super Kings were owned directly by The India Cements Limited, a corporate arrangement that created immense institutional controversy because the Managing Director of India Cements, N. Srinivasan, was simultaneously serving as the President of the BCCI. Following a landmark Supreme Court ruling on conflicts of interest, India Cements spun off the franchise into a distinct standalone company in February 2015, transferring shares directly to its corporate stockholders. Identify the official name of the corporate entity that owns CSK today.',
    a: ['chennai super kings cricket limited (cskcl)', 'chennai super kings', 'chennai super kings cricket limited'],
    fact: 'Chennai Super Kings Cricket Limited (CSKCL).',
    why: 'To separate the governance of the BCCI from franchise ownership and insulate the cricket team from India Cements\' primary manufacturing liabilities, India Cements formed CSKCL as a dedicated non-cement sports management corporation.',
    factCheck: 'CSKCL shares trade actively in the Indian unlisted gray market, making Chennai Super Kings India\'s first sports franchise to achieve an unofficial unlisted market capitalization exceeding $1 billion. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the first half of the 2024 IPL season, Delhi Capitals were unable to use their primary home ground, the Arun Jaitley Stadium in New Delhi, for their opening home fixtures. The Delhi & District Cricket Association (DDCA) informed the IPL that the pitches and square needed restorative maintenance after hosting eleven matches of the Women\'s Premier League (WPL), including the WPL final, just days earlier. Consequently, Delhi adopted a coastal city in Andhra Pradesh as their second home venue for matches against CSK and KKR. Identify the city and the stadium that served as Delhi\'s temporary venue.',
    a: ['visakhapatnam (vizag) — dr', 'visakhapatnam', 'vizag', 'rajasekhara reddy', 'cricket stadium'],
    fact: 'Visakhapatnam (Vizag) — Dr.',
    why: 'Delhi played two home fixtures in Vizag in late March and early April 2024: defeating Chennai Super Kings by 20 runs (where MS Dhoni smashed 37* off 16 balls) and losing heavily to Kolkata Knight Riders after KKR piled up 272/7.',
    factCheck: 'Vizag had previously served as a secondary home venue for Deccan Chargers in 2012 and Sunrisers Hyderabad in 2015. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In an effort to expand the geographical footprint of the Indian Premier League into underserved regions, Rajasthan Royals established an official partnership with the Assam Cricket Association. In 2023 and 2024, they designated a stadium in Assam as their secondary home ground, staging high-profile home fixtures against Punjab Kings, Delhi Capitals, and Kolkata Knight Riders, making it the first stadium in the Northeastern region to host IPL cricket. Identify the city and the stadium.',
    a: ['guwahati — barsapara cricket stadium (assam cricket association stadium)', 'guwahati', 'barsapara cricket stadium', 'assam cricket association stadium'],
    fact: 'Guwahati — Barsapara Cricket Stadium (Assam Cricket Association Stadium).',
    why: 'Rajasthan Royals hosted two home games in Guwahati in April 2023 and two more in May 2024. The initiative was championed by RR team management and local hero Riyan Parag, who was born and raised in Guwahati.',
    factCheck: 'The final league fixture of the 2024 season between Rajasthan Royals and Kolkata Knight Riders in Guwahati was abandoned due to torrential rain without a ball bowled, locking KKR into first place and RR into third. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Under the IPL playoff format introduced in 2011, finishing in the top two provides a major advantage (a double chance via Qualifier 1), while teams finishing third and fourth must win three consecutive sudden-death knockout games to claim the championship. In tournament history, only one franchise has ever won the IPL championship after finishing outside the top two and taking the brutal three-match route through the Eliminator, Qualifier 2, and the Final. Identify the franchise, the season, and their Australian captain.',
    a: ['sunrisers hyderabad — 2016 — david warner', 'david warner', 'sunrisers hyderabad'],
    fact: 'Sunrisers Hyderabad — 2016 — David Warner.',
    why: 'SRH finished third in the 2016 points table. They defeated Kolkata Knight Riders by 22 runs in the Eliminator at Delhi, defeated Gujarat Lions by 4 wickets in Qualifier 2 at Delhi (Warner 93*), and defeated Royal Challengers Bangalore by 8 runs in the Final at Bengaluru to lift their maiden title.',
    factCheck: 'Sunrisers Hyderabad were coached by former Australian international Tom Moody, with V.V.S. Laxman serving as mentor and Muttiah Muralitharan as bowling coach. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In October 2010, the BCCI stunned Indian sports administration by unilaterally terminating the franchise agreements of both Rajasthan Royals and Kings XI Punjab, alleging that both teams had executed unauthorized changes in their shareholding patterns without prior board approval. Both franchises challenged the BCCI\'s termination in the Bombay High Court. In December 2010, the High Court and court-appointed arbitrations stayed the terminations, ruling that the BCCI had acted arbitrarily and allowing both teams to participate in the January 2011 mega-auction. Identify the high court that stayed these terminations.',
    a: ['the bombay high court'],
    fact: 'The Bombay High Court.',
    why: 'Justice S.J. Vazifdar of the Bombay High Court and arbitrator Justice B.N. Srikrishna ruled that the BCCI could not arbitrarily terminate the franchises without giving adequate notice or demonstrating substantive prejudice, forcing the BCCI to reinstate both founding members.',
    factCheck: 'While Rajasthan Royals and Kings XI Punjab survived the 2010 legal fight, Kochi Tuskers Kerala were terminated by the BCCI the following year (September 2011) for failing to submit a bank guarantee. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Despite missing two complete seasons due to suspension (2016 and 2017), Chennai Super Kings hold the all-time IPL record for the most appearances in championship finals. Under the leadership of MS Dhoni, the franchise developed an unprecedented ability to qualify for the final week of the competition. In how many IPL championship finals have Chennai Super Kings appeared between 2008 and 2024?',
    a: ['ten (10) finals', 'ten'],
    fact: 'Ten (10) finals.',
    why: 'Chennai Super Kings reached the final in 2008, 2010, 2011, 2012, 2013, 2015, 2018, 2019, 2021, and 2023. They won five titles (2010, 2011, 2018, 2021, 2023) and finished as runners-up five times (2008 to RR; 2012 to KKR; 2013, 2015, and 2019 to MI).',
    factCheck: 'In the 15 seasons CSK participated in from 2008 to 2024, they qualified for the playoffs in 12 seasons and reached the final in 10, achieving a 66.7% final qualification rate per season played. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the two-year existence of Rising Pune Supergiant (2016–2017), the franchise broke the IPL auction bank in February 2017 by purchasing an English seam-bowling all-rounder for an overseas record of ₹14.5 crore. He lived up to his billing by scoring 316 runs (including an unbeaten 103 against Gujarat Lions) and claiming 12 wickets at an economy rate of 7.18, carrying Pune into the playoffs and being crowned the tournament’s Most Valuable Player despite leaving early for national duty before the final. Identify this all-rounder.',
    a: ['ben stokes'],
    fact: 'Ben Stokes.',
    why: 'Ben Stokes was the centerpiece of Steve Smith’s 2017 Rising Pune Supergiant lineup. His century against Gujarat Lions in Pune, coming after RPSG was reduced to 10/3, is considered one of the greatest run-chase hundreds in IPL history.',
    factCheck: 'Without Stokes in the 2017 final due to England’s bilateral series against South Africa, Rising Pune Supergiant struggled to accelerate in the death overs and lost the championship to Mumbai Indians by just 1 run. --- # PART 4: TWO-PLAYER, THREE-PLAYER, AND DEEP RELATIONSHIP IDENTIFICATION CASES ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the 2012 season, an aggressive South African fast bowler won the Purple Cap with 25 wickets for Delhi Daredevils, frequently troubling an Indian left-handed opener who captained Kolkata Knight Riders. Ahead of the 2014 mega-auction, the KKR captain instructed his management to aggressively bid for the Proteas speedster, signing him for ₹2.8 crore. The paceman spearheaded KKR\'s bowling attack, taking 12 wickets and bowling tight death overs, while his captain led the team to the 2014 championship. Identify the bowler and the captain.',
    a: ['morne morkel (bowler) and gautam gambhir (captain)', 'gautam gambhir', 'morne morkel'],
    fact: 'Morne Morkel (bowler) and Gautam Gambhir (captain).',
    why: 'Morne Morkel was Delhi\'s strike bowler in 2012 when Delhi topped the table, but KKR defeated them in Qualifier 1. Recognizing Morkel\'s hostility and bounce, Gambhir brought Morkel into the KKR setup in 2014, where he played through 2016.',
    factCheck: 'Morne Morkel\'s older brother, Albie Morkel, played for Chennai Super Kings, creating a recurring brother-versus-brother rivalry in IPL matches between 2008 and 2014. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2013 season witnessed a seismic transition for Mumbai Indians. After winning only three of their first six matches, their high-profile Australian captain stepped down due to poor batting form, handing the reins to a 26-year-old Indian batsman. Under the new skipper, Mumbai transformed into an unstoppable juggernaut, culminating in a 23-run victory over Chennai Super Kings in the final at Eden Gardens to lift their first-ever IPL trophy. Identify the Australian captain who relinquished his role, the Indian batsman who took over, and the West Indian all-rounder who top-scored with 60 not out in the final.',
    a: ['- relinquished captain: ricky ponting', 'rohit sharma', 'kieron pollard', 'relinquished', 'ricky ponting', 'incoming'],
    fact: '- Relinquished captain: Ricky Ponting.',
    why: 'Ponting voluntarily benched himself to allow Mitchell Johnson and Lasith Malinga to play together. Rohit Sharma won 8 of his 10 matches as captain in 2013, while Pollard’s counter-attacking 60 rescued MI from 52/4 to post a match-winning 148/9 in the final.',
    factCheck: 'Dwayne Bravo won the 2013 Purple Cap with an all-time tournament record of 32 wickets, while Michael Hussey won the Orange Cap with 733 runs. ---',
    parts: [
      {
        label: 'Relinquished captain',
        answers: ['ricky ponting']
      },
      {
        label: 'Incoming championship captain',
        answers: ['rohit sharma']
      },
      {
        label: 'Final top-scorer',
        answers: ['kieron pollard (60* off 32 balls)', 'kieron pollard']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2017 final at the Rajiv Gandhi International Stadium in Hyderabad produced the lowest-scoring thriller in IPL championship history. Batting first against Rising Pune Supergiant, Mumbai Indians collapsed to 79/7 before an Indian all-rounder scored a vital 47 to push the total to 129/8. In reply, Pune captain Steve Smith appeared to be anchoring the chase, needing 11 runs in the final over with 7 wickets in hand. An Australian veteran seamer held his nerve, dismissing Manoj Tiwary and Steve Smith off consecutive balls to win by 1 run. Identify the Player of the Match in the final and the bowler who delivered the final over.',
    a: ['- player of the match: krunal pandya (47 off 38 balls)', 'mitchell johnson', 'krunal pandya'],
    fact: '- Player of the Match: Krunal Pandya (47 off 38 balls).',
    why: 'Krunal Pandya’s lone resistance gave MI a defendable target, and Mitchell Johnson conceded only 9 runs in the 20th over, ending with Dan Christian run out attempting a third run on the final ball.',
    factCheck: 'Ben Stokes was named the 2017 Most Valuable Player for Rising Pune Supergiant (scoring 316 runs and taking 12 wickets), despite missing the playoffs due to international duty with England. ---',
    parts: [
      {
        label: 'Player of the Match',
        answers: ['krunal pandya (47 off 38 balls)']
      },
      {
        label: 'Final-over bowler',
        answers: ['mitchell johnson (3/26 in 4 overs)', 'mitchell johnson']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2022 season expanded the league to ten teams with the introduction of Gujarat Titans and Lucknow Super Giants, accompanied by a major mega-auction overhaul. In their debut season, Gujarat Titans topped the league table under newly appointed captain Hardik Pandya and defeated Rajasthan Royals in the final at the Narendra Modi Stadium in Ahmedabad. Identify the Rajasthan Royals opener who swept the Orange Cap (863 runs with 4 centuries) and the MVP award, and the Indian leg-spinner who won the Purple Cap with 27 wickets.',
    a: ['- orange cap & mvp: jos buttler (rajasthan royals)', 'yuzvendra chahal', 'jos buttler', 'rajasthan royals', 'orange cap', 'purple cap'],
    fact: '- Orange Cap & MVP: Jos Buttler (Rajasthan Royals).',
    why: 'Jos Buttler equaled Virat Kohli’s record of four centuries in a single season, while Yuzvendra Chahal took a hat-trick against KKR on his way to 27 wickets. Despite their awards sweep, Rajasthan were defeated in the final by Gujarat Titans.',
    factCheck: 'Hardik Pandya was named Player of the Match in the 2022 final, taking 3 for 17 in four overs (dismissing Buttler, Samson, and Hetmyer) and scoring 34 off 30 balls. ---',
    parts: [
      {
        label: 'Orange Cap & MVP',
        answers: ['jos buttler (rajasthan royals)', 'jos buttler', 'rajasthan royals']
      },
      {
        label: 'Purple Cap',
        answers: ['yuzvendra chahal (rajasthan royals — 27 wickets)', 'yuzvendra chahal', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2017 IPL final in Hyderabad witnessed one of the lowest-scoring thrillers in championship history. Mumbai Indians were restricted to a modest 129/8, rescued only by Krunal Pandya\'s 47 off 38 balls. In response, their Maharashtra derby rivals, Rising Pune Supergiant, led by Steve Smith, were coasting comfortably at 98/2. However, tight overs from Jasprit Bumrah and Lasith Malinga left Pune needing 11 runs off the 20th over. Which Australian veteran fast bowler was handed the ball by Rohit Sharma, conceded a boundary off the first ball, and then took two consecutive wickets (Manoj Tiwary and Steve Smith) before Dan Christian was run out on the final ball attempting a third run to tie the match, securing a 1-run victory for Mumbai Indians?',
    a: ['mitchell johnson'],
    fact: 'Mitchell Johnson.',
    why: 'Johnson had replaced Mitchell McClenaghan earlier in the playoffs. In the final over: Tiwary hit a four (7 off 5), Tiwary was caught at deep square leg (7 off 4), Smith was caught at deep cover by Ambati Rayudu (7 off 3), Washington Sundar scrambled a bye (6 off 2), Dan Christian hit two runs (4 off 1), and off the final ball Christian was run out at the striker\'s end by Parthiv Patel while attempting a desperate third run.',
    factCheck: 'Krunal Pandya was named Player of the Match for his fighting 47, while Mumbai Indians became the first franchise in IPL history to win three IPL titles (2013, 2015, 2017). ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Taking a hat-trick in Twenty20 cricket requires extraordinary skill and fortune; taking multiple hat-tricks across an IPL career is a statistical anomaly achieved by only two bowlers. While Yuvraj Singh took two hat-tricks in a single season (2009 for Kings XI Punjab), which Indian leg-spinner stands alone in cricket history as the only bowler to claim three IPL hat-tricks, achieving them for three completely different franchises: Delhi Daredevils in 2008 (vs Deccan Chargers), Deccan Chargers in 2011 (vs Kings XI Punjab), and Sunrisers Hyderabad in 2013 (vs Pune Warriors India)?',
    a: ['amit mishra'],
    fact: 'Amit Mishra.',
    why: 'Mishra\'s three hat-tricks: 1. 2008 for Delhi Daredevils against Deccan Chargers (dismissed Ravi Teja, RP Singh, and Pragyan Ojha). 2. 2011 for Deccan Chargers against Kings XI Punjab (dismissed Ryan McLaren, Mandeep Singh, and Ryan Harris). 3. 2013 for Sunrisers Hyderabad against Pune Warriors India (dismissed Bhuvneshwar Kumar, Rahul Sharma, and Ashok Dinda).',
    factCheck: 'Mishra took 174 wickets in 162 IPL matches, remaining among the top five wicket-takers in tournament history well into his forties. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Virat Kohli is the all-time leading run-scorer in IPL history (over 8,000 runs), holds the record for most centuries (8), and has played for Royal Challengers Bangalore across all seventeen editions from 2008 to 2024. However, cricket folklore highlights his heartbreak of never lifting the trophy. In how many IPL finals has Virat Kohli appeared as a player, and who were the opponents that defeated RCB in those finals?',
    a: ['three finals (2009 against deccan chargers; 2011 against chennai super kings; 2016 against sunrisers hyderabad)', 'chennai super kings', 'sunrisers hyderabad', 'deccan chargers', 'three'],
    fact: 'Three finals (2009 against Deccan Chargers; 2011 against Chennai Super Kings; 2016 against Sunrisers Hyderabad).',
    why: '- 2009: RCB lost to Deccan Chargers by 6 runs in Johannesburg. - 2011: RCB lost to Chennai Super Kings by 58 runs at Chepauk. - 2016: RCB (captained by Kohli) lost to Sunrisers Hyderabad by 8 runs at Bengaluru. Kohli has lost all three IPL finals he has played in.',
    factCheck: 'Kohli scored 7 in the 2009 final, 35 in the 2011 final, and 54 in the 2016 final. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2014 season began disastrously for Gautam Gambhir\'s Kolkata Knight Riders, who lost five of their first seven matches in the UAE and Indian legs and found themselves lingering near the bottom of the table. A tactical masterstroke to promote Robin Uthappa to open the batting alongside Gambhir triggered the most sensational in-season winning streak in IPL history. How many consecutive matches did Kolkata Knight Riders win to close out the 2014 season, culminating in their final victory over Kings XI Punjab in Bengaluru?',
    a: ['nine consecutive matches', 'nine'],
    fact: 'Nine consecutive matches.',
    why: 'KKR won their final seven league matches in a row, defeated Kings XI Punjab in Qualifier 1, and defeated Kings XI Punjab again in the final at Chinnaswamy—completing a historic 9-match winning streak to lift their second title.',
    factCheck: 'KKR extended this streak to 14 consecutive T20 wins in late 2014 during the Champions League Twenty20, setting an all-time world record for any professional cricket franchise. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the 2015 season, Mumbai Indians experienced a catastrophic start under head coach Ricky Ponting and captain Rohit Sharma, losing their first four matches in a row against KKR, KXIP, RR, and CSK, and lingering in last place with just one win from their first six games. Staging one of the greatest tactical recoveries in sports history, Mumbai won seven of their remaining eight league games, crushed CSK in Qualifier 1, and routed CSK by 41 runs in the final at Eden Gardens. What was the crucial opening combination change that sparked MI\'s turnaround in 2015?',
    a: ['drafting west indian opener lendl simmons into the xi to open alongside parthiv patel, while promoting rohit sharma to no', 'rohit sharma', 'parthiv patel', 'drafting west indian', 'lendl simmons'],
    fact: 'Drafting West Indian opener Lendl Simmons into the XI to open alongside Parthiv Patel, while promoting Rohit Sharma to No.',
    why: 'Simmons scored 540 runs in 13 matches (average 45.00), providing explosive, solid starts that allowed Rohit Sharma (482 runs), Kieron Pollard, and Ambati Rayudu to flourish in the middle order.',
    factCheck: 'Rohit Sharma scored a blistering 50 off 26 balls in the 2015 final against CSK, winning the Player of the Match award. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Scoring an IPL century requires exceptional talent; doing so while representing two completely different franchises across an IPL career is a hallmark of supreme adaptability. While Virat Kohli (8 centuries) has scored all of his hundreds for Royal Challengers Bangalore, seven cricketers have scored centuries for two different franchises in IPL history. Among them are AB de Villiers (Delhi Daredevils and RCB), David Warner (Delhi Daredevils and SRH), Shane Watson (RR and CSK), Sanju Samson (Delhi Daredevils and RR), KL Rahul (KXIP and LSG), and Shikhar Dhawan (Delhi Capitals and PBKS). Who is the legendary Caribbean batsman who scored five IPL centuries for Royal Challengers Bangalore and one century for Kings XI Punjab?',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle scored five centuries for RCB between 2011 and 2015, and struck his sixth IPL century (104* off 63 balls) for Kings XI Punjab against Sunrisers Hyderabad in Mohali in 2018.',
    factCheck: 'KL Rahul has scored two centuries for Punjab Kings and two centuries for Lucknow Super Giants, making him the only player with multiple centuries for two different franchises. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Scoring a century on an IPL debut is a moment of pure sporting theatre. On April 18, 2008, Brendon McCullum smashed 158* on his IPL debut for Kolkata Knight Riders. Incredibly, on the very next afternoon—April 19, 2008—at the PCA Stadium in Mohali, an Australian middle-order maestro playing for Chennai Super Kings against Kings XI Punjab became the second batsman in IPL history to score an unbeaten century on his IPL debut, blasting 116 not out off 54 balls with 8 fours and 9 sixes. Name him.',
    a: ['michael hussey', 'hussey', 'mr cricket'],
    fact: 'Michael Hussey (nicknamed \'Mr. Cricket\').',
    why: 'Hussey\'s 116* propelled CSK to 240/5 (the second-highest team total of the 2008 season), defeating Kings XI Punjab by 33 runs despite James Hopes\'s 71.',
    factCheck: 'Brendon McCullum and Michael Hussey remain the only two cricketers in tournament history to score a century in their very first IPL match. ---'
  }
];;;

bank.push(...iconicQuestions);
bank.push(...historyQuestions);

window.questionBankReady = Promise.resolve(bank);

const $ = id => document.getElementById(id);
let round = [], index = 0, score = 0, streak = 0, locked = false;
let userRoundHistory = []; // Stores answers and metadata for the post-round Study Mode

const poolStatus = $('questionPoolStatus');
if (poolStatus) {
  poolStatus.textContent = `${bank.length} CURATED IPL QUESTIONS · PROSE CASE-STUDIES`;
}

// Normalizer: cleans accents, lowercases, strips special characters, collapses spaces
const norm = s => (s || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9 ]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const SEEN_KEY = 'deep-play-cric-seen-ipl-v1';
function readSeen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

function rememberQuestions(items) {
  const seen = readSeen();
  items.forEach(q => seen.add(q.q));
  writeSeen(seen);
}

function writeSeen(seen) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
  } catch {}
}

function makeRound() {
  const { round: nextRound, nextSeenQuestionIds } = createQuestionRound(bank, readSeen());
  writeSeen(nextSeenQuestionIds);
  return nextRound;
}

window.makeFootballRound = makeRound;
window.rememberFootballQuestions = rememberQuestions;

async function begin() {
  const button = $('startBtn');
  if (button) button.disabled = true;
  await window.questionBankReady;
  round = makeRound();
  userRoundHistory = [];
  index = score = streak = 0;
  show('quiz');
  draw();
  if (button) button.disabled = false;
}

function show(which) {
  ['intro', 'quiz', 'results'].forEach(id => $(id)?.classList.toggle('hidden', id !== which));
}

const MULTI_ANSWER_Q_RE = /\b(identify both|name both|identify the two|name the two|identify these two|identify these three|name these three|name all three|identify the three|both cricketers|both batsmen|both bowlers|both players|both teams|both franchises|which three)\b/i;

function isMultiAnswerSingleBox(item) {
  return Boolean(item && (!Array.isArray(item.parts) || !item.parts.length) && MULTI_ANSWER_Q_RE.test(item.q || ''));
}

function getAnswerPlaceholder(item, partIndex = 0) {
  const parts = Array.isArray(item?.parts) ? item.parts : [];
  if (parts.length) {
    const part = parts[partIndex];
    if (part?.placeholder) return part.placeholder;
    const label = (part?.label || `ANSWER ${partIndex + 1}`).toUpperCase();
    if (/\b(and|franchises|stadiums|seasons|years)\b/i.test(label)) {
      return `${label} (MULTIPLE ACCEPTED)…`;
    }
    return label;
  }
  if (item?.placeholder) return item.placeholder;
  if (isMultiAnswerSingleBox(item)) return 'MULTIPLE ANSWERS VALID (SEPARATE WITH , OR AND)…';
  return 'TYPE IT HERE…';
}

window.isMultiAnswerSingleBox = isMultiAnswerSingleBox;
window.getAnswerPlaceholder = getAnswerPlaceholder;

function buildAnswerInputs(item) {
  const extra = $('extraAnswers');
  if (!extra) return;
  extra.replaceChildren();

  const parts = Array.isArray(item.parts) ? item.parts : [];
  $('answer').placeholder = getAnswerPlaceholder(item, 0);
  const prompt = document.querySelector('#quiz .answer-prompt');
  if (prompt) prompt.textContent = (parts.length || isMultiAnswerSingleBox(item)) ? 'YOUR ANSWERS' : 'YOUR ANSWER';

  for (let i = 1; i < parts.length; i += 1) {
    const input = document.createElement('input');
    input.type = 'text';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 120;
    input.className = 'extra-answer';
    input.placeholder = getAnswerPlaceholder(item, i);
    input.setAttribute('aria-label', parts[i].label || `ANSWER ${i + 1}`);
    extra.appendChild(input);
  }
}

function answerValues() {
  const values = [$('answer').value];
  const extra = $('extraAnswers');
  if (extra) {
    values.push(...[...extra.querySelectorAll('input')].map(input => input.value));
  }
  return values;
}

function draw() {
  locked = false;
  let item = round[index];
  $('category').textContent = item.cat;
  const counter = $('counter');
  const counterTotal = document.createElement('i');
  counterTotal.textContent = '/ 15';
  counter.replaceChildren(`${String(index + 1).padStart(2, '0')} `, counterTotal);
  $('streak').textContent = `${streak} STREAK`;
  $('score').textContent = String(score).padStart(2, '0');
  $('progress').style.width = `${(index / 15) * 100}%`;
  $('questionIndex').textContent = String(index + 1).padStart(2, '0');
  $('question').textContent = item.q;
  buildAnswerInputs(item);
  $('answer').value = '';
  document.querySelectorAll('#extraAnswers input').forEach(input => {
    input.value = '';
    input.disabled = false;
  });
  $('answer').disabled = false;
  $('submitBtn').disabled = false;
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  setTimeout(() => $('answer').focus(), 80);
}

function submit() {
  if (locked) return;
  const values = answerValues();
  if (!values.some(value => norm(value))) {
    $('feedback').textContent = 'Enter an answer first.';
    $('feedback').className = 'feedback wrong';
    $('answer').focus();
    return;
  }
  if (values.some(value => !norm(value))) {
    $('feedback').textContent = 'Enter an answer for every part.';
    $('feedback').className = 'feedback wrong';
    return;
  }
  locked = true;
  let item = round[index];
  const { correct, results } = checkAnswer(values, item);
  let ok = correct;
  const partSummary = item.parts && item.parts.length
    ? ' ' + item.parts.map((part, i) => `${part.label.toUpperCase()} ${results[i] ? '✓' : '✗'}`).join(' · ')
    : '';

  userRoundHistory.push({
    item,
    userAnswer: values.join(' / '),
    isCorrect: ok
  });

  if (ok) {
    score++;
    streak++;
    $('feedback').textContent = `ON THE MONEY. ${item.fact}${partSummary}`;
    $('feedback').className = 'feedback correct';
  } else {
    streak = 0;
    $('feedback').textContent = `NOT QUITE. ${item.fact}${partSummary}`;
    $('feedback').className = 'feedback wrong';
  }

  $('score').textContent = String(score).padStart(2, '0');
  $('streak').textContent = `${streak} STREAK`;
  $('answer').disabled = true;
  document.querySelectorAll('#extraAnswers input').forEach(input => { input.disabled = true; });
  $('submitBtn').disabled = true;
  $('progress').style.width = `${((index + 1) / 15) * 100}%`;

  setTimeout(() => {
    index++;
    if (index === 15) finish();
    else draw();
  }, ok ? 2000 : 3800);
}

function renderStudyMode(container = $('studyReviewSection'), history = userRoundHistory) {
  if (!container) return;

  // Built with textContent only: the typed answer is user-controlled and must
  // never be interpreted as markup.
  container.replaceChildren();

  const heading = document.createElement('div');
  heading.className = 'study-heading';
  const headingTitle = document.createElement('h3');
  headingTitle.textContent = 'DETAILED STUDY MODE & ROUND ANALYSIS';
  const headingCopy = document.createElement('p');
  headingCopy.textContent = 'Review how the clues connect across all 15 questions, with full historical context and verified records.';
  heading.append(headingTitle, headingCopy);
  container.appendChild(heading);

  const labelledValue = (label, value, emphasised) => {
    const line = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = label;
    const valueNode = document.createElement(emphasised ? 'em' : 'span');
    valueNode.textContent = value;
    line.append(strong, document.createTextNode(' '), valueNode);
    return line;
  };

  const narrativeBlock = (label, text) => {
    const block = document.createElement('div');
    block.className = 'study-narrative-block';
    const strong = document.createElement('strong');
    strong.textContent = label;
    const copy = document.createElement('p');
    copy.textContent = text;
    block.append(strong, copy);
    return block;
  };

  history.forEach((record, idx) => {
    const card = document.createElement('div');
    card.className = `study-card ${record.isCorrect ? 'study-correct' : 'study-wrong'}`;

    const top = document.createElement('div');
    top.className = 'study-card-top';

    const label = document.createElement('span');
    label.className = 'study-card-num';
    label.textContent = `Q${String(idx + 1).padStart(2, '0')} · ${record.item.cat}`;

    const status = document.createElement('span');
    status.className = `study-status ${record.isCorrect ? 'badge-correct' : 'badge-wrong'}`;
    status.textContent = record.isCorrect ? '✓ CORRECT' : '✗ MISSED';

    top.append(label, status);

    const questionText = document.createElement('p');
    questionText.className = 'study-question-text';
    questionText.textContent = record.item.q;

    const answersRow = document.createElement('div');
    answersRow.className = 'study-answers-row';
    answersRow.append(
      labelledValue('YOUR ANSWER:', record.userAnswer || '(No answer)', false),
      labelledValue('ACCEPTED ANSWER:', (record.item.a[0] || '').toUpperCase(), true)
    );

    const narrative = document.createElement('div');
    narrative.className = 'study-narrative';
    narrative.append(narrativeBlock('WHY THIS HAPPENED (CLUE BREAKDOWN):', record.item.why || record.item.fact));
    if (record.item.factCheck) {
      narrative.append(narrativeBlock('HISTORICAL FACT CHECK & CONTEXT:', record.item.factCheck));
    }

    card.append(top, questionText, answersRow, narrative);
    container.appendChild(card);
  });
}

function finish() {
  show('results');
  $('finalScore').textContent = String(score).padStart(2, '0');
  $('resultFill').style.width = `${(score / 15) * 100}%`;

  let title, copy;
  if (score === 15) {
    title = 'YOU ARE THE IPL ARCHIVE.';
    copy = 'Flawless historical mastery. Somewhere, an IPL auctioneer just brought down the gavel in your honor.';
  } else if (score >= 12) {
    title = 'IPL HISTORIAN & MASTER STRATEGIST.';
    copy = 'Sensational recall. You remember player journeys, obscure matches, and tactical nuances that most fans miss.';
  } else if (score >= 8) {
    title = 'SOLID CRICKETING BRAIN.';
    copy = 'Great tournament knowledge. A few deep franchise shifts and auction technicalities caught you out.';
  } else if (score >= 4) {
    title = 'A STUDENT OF THE LEAGUE.';
    copy = 'You know the famous finals and superstars. Use the detailed study mode below to master the deeper history.';
  } else {
    title = 'TIME FOR PRE-SEASON TRAINING.';
    copy = 'The IPL archive runs deep across seventeen seasons. Study the breakdown below and return stronger.';
  }

  $('resultTitle').textContent = title;
  $('resultCopy').textContent = copy;
  $('shareHint').textContent = `${score} / 15 CORRECT · ${Math.round((score / 15) * 100)}% ACCURACY`;

  renderStudyMode();
}

window.renderStudyMode = renderStudyMode;

$('startBtn')?.addEventListener('click', begin);
$('replayBtn')?.addEventListener('click', begin);
$('submitBtn')?.addEventListener('click', submit);
$('answer')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') submit();
});
$('extraAnswers')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') submit();
});

$('themeBtn')?.addEventListener('click', () => {
  let el = $('themeBtn').querySelector('span');
  el.textContent = el.textContent === 'OFF' ? 'ON' : 'OFF';
  if (el.textContent === 'ON') {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (C) {
        const c = new C(), o = c.createOscillator(), g = c.createGain();
        o.frequency.value = 240;
        g.gain.value = .025;
        o.connect(g);
        g.connect(c.destination);
        o.start();
        o.stop(c.currentTime + .08);
      }
    } catch {}
  }
});
