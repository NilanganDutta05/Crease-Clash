import { iconicQuestions } from './iconic-moments.js';
import { historyQuestions } from './history-questions.js';
import { createRound as createQuestionRound } from './quiz-engine.js';
import { checkAnswer } from './answer-match.js';
import { isSoundOn, setSoundOn, playCue } from './sound.js';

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
    a: ['- original 2009 format: a single mandatory 7', 'original', 'tactical timeout', 'revised', 'two', 'strategic timeouts', 'one'],
    fact: '- Original 2009 format: A single mandatory 7.',
    why: 'In 2009, the IPL introduced a 7.5-minute timeout at the conclusion of the 10th over of every innings to allow for tactical coach-captain discussions and television commercial inventory. It was widely panned by captains and commentators for breaking the rhythm of the game. Ahead of the 2010 edition, the IPL Governing Council split the time into two 2.5-minute windows per innings, giving fielding captains control over one window (overs 6 through 9) and batting teams control over the second (overs 13 through 16).',
    factCheck: 'Failure to take a Strategic Timeout within the designated mandatory over windows results in the on-field umpires automatically calling the timeout at the conclusion of the 9th and 16th overs respectively. ---',
    parts: [
      {
        label: 'Original 2009 format',
        answers: ['a single mandatory 7']
      },
      {
        label: 'Revised 2010 format',
        answers: ['two 2']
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
        answers: ['sunil narine (24 wickets at economy 5', 'sunil narine']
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
        answers: ['jofra archer (rajasthan royals — 20 wickets at economy 6', 'jofra archer', 'rajasthan royals']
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
    a: ['2022 (effective october 1, 2022)', 'october'],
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
    factCheck: 'Gayle hit 59 sixes in the 2012 season alone (in 15 matches), a single-season record that stood until Vaibhav Sooryavanshi passed it for Rajasthan Royals in 2026. ---'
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
    a: ['0 wickets for 73 runs in 4 overs (0/73, economy rate 18'],
    fact: '0 wickets for 73 runs in 4 overs (0/73, economy rate 18.',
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
    q: 'On September 24, 2020, at the Dubai International Cricket Stadium, Kings XI Punjab captain KL Rahul delivered an exhibition of classical, high-octane hitting against his former franchise, Royal Challengers Bangalore. Benefiting from two dropped catches by Virat Kohli in the deep, Rahul tore into Dale Steyn and Shivam Dube in the death overs, blasting 14 fours and 7 sixes. He finished unbeaten on 132 off 69 balls, breaking Rishabh Pant\'s 128* (set in 2018 for Delhi Daredevils) to claim which record, which he himself later broke in 2026?',
    a: ['highest individual score by an indian at the time', 'highest score by an indian in ipl in 2020'],
    fact: 'The highest individual score by an Indian in IPL history at the time (and the highest by an IPL captain).',
    why: 'Rahul\'s 132* surpassed Rishabh Pant\'s 128* vs SRH (2018) and Murali Vijay\'s 127 vs RR (2010), and it stood as the highest by an Indian until Rahul himself made 152 not out for Delhi Capitals against Punjab Kings in 2026. In 2020 it was the fourth-highest overall in IPL history, behind Gayle\'s 175*, McCullum\'s 158*, and de Kock\'s 140*.',
    factCheck: 'Rahul took 26 runs off Dale Steyn\'s 19th over, propelling Kings XI Punjab to 206/3 before bowling RCB out for 109 to secure a 97-run victory. His 152* in 2026 came in a losing cause: Punjab Kings chased 265 in 18.5 overs at the Arun Jaitley Stadium. ---'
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
    a: ['s', 'sreesanth', 'ankeet chavan', 'ajit chandila'],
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
    a: ['in 2009, it was a single mandatory 7'],
    fact: 'In 2009, it was a single mandatory 7.',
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
    a: ['visakhapatnam (dr', 'visakhapatnam', 'rajasekhara reddy', 'cricket stadium'],
    fact: 'Visakhapatnam (Dr.',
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
    a: ['6, 6, 6 + no-ball, 6, 2, 6, 4 (37 runs)'],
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
    a: ['125 runs for 0 wickets in 6 overs (125/0)'],
    fact: '125 runs for 0 wickets in 6 overs (125/0).',
    why: 'Travis Head scored 84 off 26 balls and Abhishek Sharma smashed 40 off 10 balls inside the first six overs. SRH hit 13 fours and 11 sixes in the powerplay, demolishing the previous T20 powerplay record of 106 runs held by Nottinghamshire.',
    factCheck: 'SRH finished their 20 overs on 266/7 and won comfortably by 67 runs, as Delhi Capitals were bowled out for 199. ---'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 14, 2016, at the M. Chinnaswamy Stadium, Royal Challengers Bangalore fans witnessed what many consider the greatest batting partnership in Twenty20 history. Coming together in the fourth over after Chris Gayle fell for 6, Virat Kohli and AB de Villiers batted together until the final over against Gujarat Lions, amassing an astonishing 229 runs for the second wicket in just 96 deliveries. Both batsmen scored centuries in the same innings (de Villiers 129* off 52 balls, Kohli 109 off 55 balls). What record does this 229-run stand hold in IPL history?',
    a: ['it is the highest partnership for any wicket in ipl history'],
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
    a: ['sunrisers hyderabad bowled mumbai indians out for just 87 in 18', 'mumbai indians', 'sunrisers hyderabad'],
    fact: 'Sunrisers Hyderabad bowled Mumbai Indians out for just 87 in 18.',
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
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 18th edition of the IPL had been staging matches at thirteen venues since 22 March when the league announced on 9 May that all remaining fixtures were being halted. A revised itinerary was published three days later, and the tournament eventually got going again on 17 May, but only at a fraction of its original grounds. How long was the pause between the suspension and the first rescheduled match?',
    a: ['eight days', '8 days', '9 may to 17 may'],
    fact: 'Eight days, from 9 May to 17 May 2025.',
    why: 'The suspension was announced on 9 May 2025, the revised schedule was revealed on 12 May, and league play resumed on 17 May. The restarted leg was compressed into six venues — Ahmedabad, Bengaluru, Delhi, Jaipur, Lucknow and Mullanpur — instead of the thirteen used earlier in the season. The full tournament still ran its planned 74 matches, starting 22 March and ending 3 June.',
    factCheck: 'The original window announced in November 2024 was 14 March to 25 May; a January 2025 revision moved the start to 21 March before the opening match actually took place on 22 March. The interruption therefore pushed the final nine days past the original 25 May date rather than merely delaying the last few league games.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the original fixtures were unveiled in February 2025, the first two playoff matches were assigned to a Hyderabad ground and the last two to Kolkata. After the league was suspended and restarted, the entire playoff package was relocated: Qualifier 1 and the Eliminator went to Mohali, while Qualifier 2 and the final were moved to Ahmedabad. Reconstruct both versions of the schedule.',
    a: ['- original q1/eliminator venue: rajiv gandhi international cricket stadium - original q2/final venue: eden gardens - revised q1/eliminator venue: maharaja yadavindra singh international cricket stadium - revised final date: 3 june 2025', 'eden gardens', 'rajiv gandhi', 'original', 'rajiv gandhi international cricket stadium', 'revised', 'maharaja yadavindra singh international cricket stadium', 'june'],
    fact: '- Original Q1/Eliminator venue: Rajiv Gandhi International Cricket Stadium - Original Q2/Final venue: Eden Gardens - Revised Q1/Eliminator venue: Maharaja Yadavindra Singh International Cricket Stadium - Revised final date: 3 June 2025.',
    why: 'The 16 February 2025 fixture list put Qualifier 1 and the Eliminator at Rajiv Gandhi International Cricket Stadium, Hyderabad, on 20 and 21 May, with Qualifier 2 and the final at Eden Gardens on 23 and 25 May. After the suspension, the 20 May revision placed Qualifier 1 and the Eliminator at Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur, on 29 and 30 May, and Qualifier 2 and the final at Narendra Modi Stadium on 1 and 3 June.',
    factCheck: 'Mullanpur\'s stadium is often called the New PCA Stadium, while the Hyderabad venue is commonly called Uppal. The rescheduled dates also meant the playoffs were played entirely in the final week of May and first three days of June. ---',
    parts: [
      {
        label: 'Original Q1/Eliminator venue',
        answers: ['rajiv gandhi international cricket stadium', 'rajiv gandhi']
      },
      {
        label: 'Original Q2/Final venue',
        answers: ['eden gardens']
      },
      {
        label: 'Revised Q1/Eliminator venue',
        answers: ['maharaja yadavindra singh international cricket stadium']
      },
      {
        label: 'Revised final date',
        answers: ['3 june 2025']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Once the 2025 league resumed in May, franchises were permitted to sign short-term substitutes because the new dates clashed with the international calendar, including West Indies tours of Ireland and England and the World Test Championship final. The BCCI attached a specific condition to those signings that affected the following year\'s squad-building. What was the restriction?',
    a: ['temporary replacement players could not be retained', 'not eligible for retention in 2026', 'temporary signings barred from 2026 retention'],
    fact: 'Those temporary replacement players were not eligible to be retained for the 2026 auction.',
    why: 'The rescheduled fixtures created availability gaps, so franchises were allowed to draft in temporary replacements for unavailable players. The league explicitly ruled that such players would not be available for retention ahead of the 2026 season, forcing teams either to release them or buy them again at the next auction.',
    factCheck: 'This was separate from the 2025 mega auction rules, under which players who withdrew without a valid injury or legitimate reason could face a two-year IPL ban. Temporary replacements were a scheduling workaround, not a new retention category.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the end of the 2025 league stage, two franchises from the same group were locked on 19 points, each with nine wins, four losses and one abandoned match. Only one of them could take the top spot and the right to face the fourth-placed qualifier in the playoff structure. What separated them?',
    a: ['punjab kings', 'pbks', 'net run rate'],
    fact: 'Net run rate — Punjab Kings (0.',
    why: 'Punjab Kings and Royal Challengers Bengaluru both ended with 14 matches played, nine wins, four losses, one no result and 19 points. Punjab\'s net run rate of 0.372 edged Bengaluru\'s 0.301, so PBKS took first place and RCB second; both advanced to Qualifier 1. Punjab had won seven of their last nine league matches to climb to the top.',
    factCheck: 'The two teams met twice in the league, splitting the results: RCB won at Bengaluru on 18 April, and Punjab won the return in Chandigarh two days later. Punjab\'s top finish was their first as table-toppers in the IPL, but they still lost Qualifier 1 to the same opponent.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Two of the league\'s most decorated franchises ended the 2025 group stage with identical records of four wins and ten losses from 14 matches, earning eight points each. One of them had a former captain take the armband back mid-season; the other had a long-serving wicketkeeper-batter leading the side. Which of the two finished last?',
    a: ['chennai super kings', 'csk'],
    fact: 'Chennai Super Kings, who finished tenth on net run rate.',
    why: 'Rajasthan Royals and Chennai Super Kings both finished on eight points, with identical 4-10 records. Rajasthan\'s net run rate was −0.549 while Chennai\'s was −0.647, so CSK took tenth place and Royals ninth. It was Chennai\'s first-ever finish at the bottom of the IPL table.',
    factCheck: 'Chennai\'s slide came in a season where Ruturaj Gaikwad stepped away after five games and MS Dhoni resumed the captaincy, while Rajasthan were led for parts of the tournament by Riyan Parag in place of Sanju Samson. Only six points separated the two from the playoff places.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'One franchise won eight of its fourteen league games, finished fourth and just missed the top two, yet boasted the best net run rate of all ten teams. It beat Gujarat Titans in the Eliminator before losing to Punjab Kings in Qualifier 2. Which team was it?',
    a: ['mumbai indians', 'mi'],
    fact: 'Mumbai Indians.',
    why: 'Mumbai Indians ended the league stage with 16 points from eight wins and six losses, and their net run rate of 1.142 was the highest in the 2025 table, ahead of Punjab\'s 0.372. They finished fourth, behind Punjab (19), RCB (19) and Gujarat Titans (18), then beat Gujarat in the Eliminator before falling to Punjab in Qualifier 2.',
    factCheck: 'That net run rate was the best in the league despite Mumbai losing their opening match to Chennai Super Kings, with Suryakumar Yadav captaining in place of the banned Hardik Pandya. Their 228/5 against Gujarat in the Eliminator was the highest score of the 2025 playoffs.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The side that had beaten Sunrisers Hyderabad in the previous year\'s final entered 2025 as defending champion with a new overseas head coach and a new Indian captain. They managed only five wins in fourteen games, had two matches washed out, and were eliminated before the playoffs. Where did they finish?',
    a: ['eighth', '8th', '8'],
    fact: 'Eighth, with 12 points.',
    why: 'Kolkata Knight Riders, the 2024 champions, were coached by Chandrakant Pandit and captained by Ajinkya Rahane in 2025. They won five matches, lost seven and had two no-results, earning 12 points and finishing eighth on a net run rate of −0.305. Defending champions have rarely been eliminated this early, and KKR failed to reach the playoffs for the first time since 2022.',
    factCheck: 'One of their no-results was the 17 May match against RCB after the resumption, and the other was a rain-affected tie against Punjab on 26 April. Their campaign included a heavy defeat to Sunrisers Hyderabad, the side they had beaten in the previous final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A franchise that had spent heavily at the Jeddah mega auction won seven matches, lost six and had one no-result, finishing with 15 points and a net run rate of −0.011. They ended fifth, with only the fourth-placed team ahead of them. How many points did they miss the playoffs by?',
    a: ['one point', '1 point', 'by a single point'],
    fact: 'One point — Mumbai Indians qualified with 16, Delhi Capitals finished with 15.',
    why: 'Delhi Capitals\' 7-6-1 record gave them 15 points, one behind Mumbai Indians\' 16. Their net run rate of −0.011 was marginally better than sixth-placed Sunrisers Hyderabad\'s −0.241, but points took precedence. Delhi had bought Rishabh Pant\'s replacement Axar Patel as captain and had earlier beaten Mumbai during the league stage.',
    factCheck: 'Delhi\'s 15 points would have been enough for a playoff spot in several previous seasons, but the 2025 table was unusually tight: fifth, sixth and seventh places were separated by just three points. The Capitals\' one no-result came in a match where they were restricted to a low total at Visakhapatnam.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Mumbai Indians batter was named the player of the tournament in 2025 even though his team finished only fourth and lost in Qualifier 2. He had also led the side in the opening game because of a ban to the regular captain. Who received the MVP trophy?',
    a: ['suryakumar yadav', 'sky'],
    fact: 'Suryakumar Yadav.',
    why: 'Suryakumar Yadav won the 2025 Most Valuable Player award, taking ₹10 lakh and a trophy, while Mumbai Indians placed fourth with 16 points. He captained the side in the opener against Chennai Super Kings in Hardik Pandya\'s absence. It was his second IPL Player of the Series award.',
    factCheck: 'The MVP award went to a player from a non-finalist for the third time in recent seasons, underlining that individual awards are decided on league-stage and tournament-wide performance rather than silverware. Sai Sudharsan, the leading run-scorer, won four other awards but not MVP.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 leading run-scorer, who made 759 runs, also collected the Emerging Player award, the prize for the most fours and the Fantasy Player of the Season award. He had been retained for ₹8.5 crore before the mega auction and opened with Shubman Gill. Who was he?',
    a: ['sai sudharsan'],
    fact: 'Sai Sudharsan.',
    why: 'Sai Sudharsan of Gujarat Titans won the 2025 Orange Cap with 759 runs, plus the Emerging Player of the Season, most fours and Fantasy Player of the Season awards. He was one of five players retained by Gujarat before the Jeddah auction, at ₹8.5 crore, and shared the opening partnership with captain Shubman Gill.',
    factCheck: 'Sudharsan had also scored 96 in the rain-affected 2023 final, but 2025 was his first full breakthrough season as a run-machine. His four individual awards in one season matched the kind of haul previously associated with multi-award seasons by players like Glenn Maxwell.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While a Gujarat Titans opener took the Orange Cap with 759 runs, a teammate claimed the Purple Cap with 25 wickets, giving the franchise both of the headline individual awards in 2025. Who was the bowler?',
    a: ['prasidh krishna'],
    fact: 'Prasidh Krishna.',
    why: 'Prasidh Krishna took 25 wickets for Gujarat Titans in the 2025 season to win the Purple Cap and ₹10 lakh. He had been bought at the Jeddah mega auction for ₹10.75 crore after playing for Punjab Kings in 2024. His teammate Sai Sudharsan won the Orange Cap in the same season.',
    factCheck: 'Krishna\'s 25 wickets came in 14 matches, and he was notably economical in the middle overs despite Gujarat\'s lack of playoff success. The Purple Cap winner\'s tally was well below the record of 28 wickets set in 2023.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Two specialised 2025 awards went to players from different ends of the same tournament table. The most sixes came from a West Indian wicketkeeper-batter at a franchise based in Lucknow, while the most dot balls were bowled by a pacer who had previously played for RCB and now turned out for the side that finished third in the league. Identify both award winners and their 2025 franchises.',
    a: ['- most sixes: nicholas pooran - his franchise: lucknow super giants - most dot balls: mohammed siraj - his 2025 franchise: gujarat titans', 'nicholas pooran', 'mohammed siraj', 'gujarat titans', 'lucknow super giants', 'most', 'his'],
    fact: '- Most sixes: Nicholas Pooran - His franchise: Lucknow Super Giants - Most dot balls: Mohammed Siraj - His 2025 franchise: Gujarat Titans.',
    why: 'Nicholas Pooran won the most-sixes award for Lucknow Super Giants, having been retained for ₹21 crore before the auction. Mohammed Siraj won the most-dot-balls award after moving from Royal Challengers Bengaluru to Gujarat Titans for the 2025 season. Each award carried ₹10 lakh and a trophy.',
    factCheck: 'Pooran\'s sixes came in a Lucknow side that finished seventh with 12 points, while Siraj\'s dot balls helped Gujarat take 18 points and a playoff berth. Siraj had been part of RCB\'s 2024 squad but was not retained for 2025. ---',
    parts: [
      {
        label: 'Most sixes',
        answers: ['nicholas pooran']
      },
      {
        label: 'His franchise',
        answers: ['lucknow super giants']
      },
      {
        label: 'Most dot balls',
        answers: ['mohammed siraj']
      },
      {
        label: 'His 2025 franchise',
        answers: ['gujarat titans']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 awards night also recognised a spectacular fielder, a venue and a team\'s behaviour. The catch of the season went to a Sri Lankan all-rounder with the franchise that finished sixth, the best pitch award and its ₹50 lakh prize went to a ground in the national capital, and the fair-play award went to a five-time champion side that finished bottom. Name all three winners.',
    a: ['- catch of the season: kamindu mendis - his franchise: sunrisers hyderabad - best pitch: arun jaitley cricket stadium - fair play team: chennai super kings', 'chennai super kings', 'sunrisers hyderabad', 'arun jaitley', 'kamindu mendis', 'his', 'best', 'arun jaitley cricket stadium'],
    fact: '- Catch of the season: Kamindu Mendis - His franchise: Sunrisers Hyderabad - Best pitch: Arun Jaitley Cricket Stadium - Fair play team: Chennai Super Kings.',
    why: 'Kamindu Mendis of Sunrisers Hyderabad won the 2025 catch-of-the-season award. Arun Jaitley Cricket Stadium in Delhi won the best-pitch prize of ₹50 lakh, the largest single award of the night. Chennai Super Kings took the team fair-play award despite finishing tenth on the table.',
    factCheck: 'The highest strike-rate award, worth ₹10 lakh, a trophy and a car, went to Rajasthan\'s Vaibhav Sooryavanshi, while the Fantasy Player of the Season award went to Sai Sudharsan. Fair-play awards are decided on umpire assessments of conduct throughout the tournament, not on results. ---',
    parts: [
      {
        label: 'Catch of the season',
        answers: ['kamindu mendis']
      },
      {
        label: 'His franchise',
        answers: ['sunrisers hyderabad']
      },
      {
        label: 'Best pitch',
        answers: ['arun jaitley cricket stadium', 'arun jaitley']
      },
      {
        label: 'Fair play team',
        answers: ['chennai super kings']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only one franchise in 2025 could boast both the Orange Cap and Purple Cap winners in its squad, yet that same team was knocked out in the Eliminator by Mumbai Indians. Which franchise had the leading run-scorer and leading wicket-taker but did not reach the final?',
    a: ['gujarat titans', 'gt'],
    fact: 'Gujarat Titans.',
    why: 'Gujarat Titans\' Sai Sudharsan won the Orange Cap with 759 runs and Prasidh Krishna claimed the Purple Cap with 25 wickets. Gujarat finished third with 18 points but lost the Eliminator to Mumbai Indians, who put up 228/5 at Mullanpur. The best-pitch award that season went to Delhi\'s Arun Jaitley Stadium, not to Gujarat\'s home ground.',
    factCheck: 'Gujarat\'s season is a rare example of a side dominating the individual awards without converting them into a final berth. Their captain Shubman Gill made 84 in the Eliminator chase, but it was not enough against Mumbai\'s 228.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While the players chase the Orange and Purple Caps, the groundstaff have their own prize at the IPL awards ceremony. In 2025 it went to the home venue of a franchise that finished fifth and missed the playoffs. The award carried a prize of ₹150 lakh, considerably more than the ₹10 lakh that went to the individual category winners. Identify the venue.',
    a: ['arun jaitley stadium', 'delhi'],
    fact: 'Arun Jaitley Cricket Stadium, Delhi.',
    why: 'The 2025 end-of-season awards table lists the Arun Jaitley Cricket Stadium in Delhi as the recipient of the best pitch award, with a prize of ₹150 lakh against ₹10 lakh for most of the player awards. It is the home ground of the Delhi Capitals, who ended the league stage fifth on 15 points and missed the playoffs.',
    factCheck: 'The best-pitch prize is not a player award: it goes to the venue, and it is worth more than the individual honours. In 2026 the same award went to Eden Gardens in Kolkata.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 award for the highest batting strike rate was richer than most: it came with ₹10 lakh, a trophy and a car. It was won by a teenager whose 101 off 38 balls against Gujarat was the fastest IPL century by an Indian that year. Who won it?',
    a: ['vaibhav sooryavanshi', 'vaibhav suryavanshi'],
    fact: 'Vaibhav Sooryavanshi.',
    why: 'Vaibhav Sooryavanshi of Rajasthan Royals won the highest-strike-rate award in 2025, collecting ₹10 lakh, a trophy and a car. His standout innings was the 101 off 38 against Gujarat Titans, and his aggressive strokeplay made him one of the season\'s most talked-about players.',
    factCheck: 'The same award in 2026 also went to Sooryavanshi, making him a back-to-back winner of the Super Striker prize. In 2025 he did not win the Emerging Player award — that went to Sai Sudharsan.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Until 2024 the IPL operated under its own disciplinary framework, with its own list of offences and penalties. From the 2025 season onward the league instead applied a globally used set of regulations, the same one that governs Twenty20 internationals. Which code did the IPL adopt?',
    a: ['icc code of conduct', 'icc code of conduct for t20is', 'icc code'],
    fact: 'The ICC Code of Conduct for Twenty20 Internationals.',
    why: 'The IPL announced that from 2025 it would follow the ICC\'s Code of Conduct as used for T20I matches, replacing the league\'s own Code of Conduct. The change standardised offences, penalty bands and hearing procedures with international cricket. It applied to all ten franchises throughout the 2025 season.',
    factCheck: 'This was a governance change rather than an on-field playing rule, so it did not affect regulations such as the Impact Player or the number of playoff teams. The IPL had used its own code since the league began in 2008.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A much-televised domestic Twenty20 competition began in late March with the defending champions hosting the side that had finished sixth the previous year, and concluded on the last day of May with the same two franchises contesting the title decider. The edition carried a familiar three-letter corporate prefix in its branding, used ten sides and thirty-eight league matches plus four playoff games, and spread those fixtures across thirteen Indian grounds. Name the edition number, the exact opening and closing dates, the tournament\'s branded title, and the total number of matches and venues.',
    a: ['19th edition', '28 march to 31 may 2026', 'tata ipl 2026', '74 matches', '13 venues'],
    fact: 'It was the 19th IPL edition, branded TATA IPL 2026, played from 28 March to 31 May 2026, with 74 matches at 13 venues.',
    why: 'The 2026 Indian Premier League was the nineteenth season since 2008, administered by the BCCI. It opened on 28 March at the M. Chinnaswamy Stadium in Bengaluru with Royal Challengers Bengaluru against Sunrisers Hyderabad and closed with the final at the Narendra Modi Stadium in Ahmedabad on 31 May. Ten franchises competed, as in the previous season, and the schedule comprised 70 league matches and four playoff matches, making 74 in all at 13 stadiums.',
    factCheck: 'The 74-match count was the fifth consecutive season with that many games; the number had also been 74 in each season from 2022 through 2025, despite an announcement that 2026 would be expanded.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For this edition the ten franchises were split into two five-team pools, and the published table stated explicitly that the allocation was based on how many championships each side had won rather than on the previous season\'s finishing positions. Within the structure, every club faced its four pool rivals only once but met each of the five teams in the other pool twice. The top four on the combined table, not the pool winners as such, advanced to the playoffs. What was the seeding criterion for the pools, and how many times did each team play a pool opponent and a cross-pool opponent?',
    a: ['by number of titles won', 'once against own group', 'twice against other group', '14 league matches each'],
    fact: 'Teams were seeded into groups by the number of IPL titles they had won; each side played once against its own group and twice against the other group.',
    why: 'The 2026 format placed Chennai Super Kings, Kolkata Knight Riders, Rajasthan Royals, Royal Challengers Bengaluru and Punjab Kings in Group A, and Mumbai Indians, Sunrisers Hyderabad, Gujarat Titans, Delhi Capitals and Lucknow Super Giants in Group B. With four single games and ten double games, each franchise played fourteen league matches. Qualification for the playoffs was determined by the aggregate points table, so three teams on 18 points filled the first three slots.',
    factCheck: 'The seeding was by historical title count, not by 2025 standings: defending champions RCB were in Group A while 2025 runners-up Punjab Kings were also in that group, but 2025 third-placed Mumbai Indians were placed in Group B.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2026 presentation ceremony a fifteen-year-old from Rajasthan collected the trophy for the season\'s leading run-scorer, the most valuable player award, the emerging player award, the prize for the most sixes and the award for the highest batting strike rate — a sweep without precedent in a single IPL season. Give the player\'s name, his run aggregate, his MVP points total, and the three other awards he won.',
    a: ['- orange cap runs: 776 - mvp points: 436', 'orange cap', 'emerging', 'vaibhav sooryavanshi', 'most', 'highest'],
    fact: '- Orange Cap runs: 776 - MVP points: 436.',
    why: 'Vaibhav Sooryavanshi scored 776 runs for Rajasthan Royals, the most in the 2026 season, and topped the MVP points table with 436.5 ahead of Kagiso Rabada\'s 427.0. He was also named emerging player of the season, won the most-sixes prize and took the highest-strike-rate award, which carried a trophy and a car in addition to the ₹10 lakh cash prize.',
    factCheck: 'His five honours went beyond the more familiar Orange Cap, MVP and Emerging Player triple; most sixes and highest strike rate made it a five-award night for the same player. ---',
    parts: [
      {
        label: 'Orange Cap runs',
        answers: ['776']
      },
      {
        label: 'MVP points',
        answers: ['436']
      },
      {
        label: 'Emerging player',
        answers: ['vaibhav sooryavanshi']
      },
      {
        label: 'Most sixes',
        answers: ['vaibhav sooryavanshi']
      },
      {
        label: 'Highest strike rate',
        answers: ['vaibhav sooryavanshi']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 Orange Cap winner scored 776 runs, but the next four names in the season\'s run chart included two batsmen from the runner-up franchise and the eventual player of the match in the final. One of those two Gujarat batsmen outscored his team-mate by exactly ten runs over the league and playoffs combined, while the final\'s player of the match finished fourth with 675. Name the second-, third-, fourth- and fifth-placed run-scorers with their totals.',
    a: ['shubman gill 732', 'sai sudharsan 722', 'virat kohli 675', 'heinrich klaasen 624'],
    fact: 'Shubman Gill (732), Sai Sudharsan (722), Virat Kohli (675) and Heinrich Klaasen (624) followed Sooryavanshi in the 2026 run chart.',
    why: 'The official most-runs table listed Vaibhav Sooryavanshi first on 776, ahead of Gujarat\'s Shubman Gill on 732 and Sai Sudharsan on 722, then RCB\'s Virat Kohli on 675 and Sunrisers Hyderabad\'s Heinrich Klaasen on 624. Gill\'s 732 included his 104 in Qualifier 2, while Sudharsan\'s 722 included his 87 in the relocated Chennai match.',
    factCheck: 'The four chasers came from only four franchises — two from Gujarat, one from RCB and one from Sunrisers — and none of them overtook the 776 runs scored by Rajasthan\'s teenage opener.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 Purple Cap went to a South African pace bowler whose twenty-nine wickets were four more than those of the Rajasthan Royals\' English strike bowler and one more than those of the RCB seamer who finished second on the list. He also featured in the final, where his four overs cost 44 runs, and his 427 MVP points placed him second behind the Orange Cap winner. Name the Purple Cap winner, his franchise, his wicket tally and the two bowlers immediately behind him.',
    a: ['kagiso rabada', 'gujarat titans', '29 wickets', 'bhuvneshwar kumar 28', 'jofra archer 25'],
    fact: 'Kagiso Rabada of Gujarat Titans took 29 wickets to win the Purple Cap, ahead of RCB\'s Bhuvneshwar Kumar (28) and Rajasthan\'s Jofra Archer (25).',
    why: 'Rabada\'s 29 wickets led the 2026 season, one clear of Bhuvneshwar Kumar\'s 28 for the champions and four ahead of Jofra Archer\'s 25 for Rajasthan. Rashid Khan and Chennai\'s Anshul Kamboj tied on 21 further down. Rabada also accumulated 427.0 MVP points, second only to Vaibhav Sooryavanshi\'s 436.5.',
    factCheck: 'In the final Rabada bowled three overs without a maiden and conceded 44 runs while taking one wicket — an expensive spell that contrasts starkly with his season-leading wicket tally.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Beyond the headline caps and MVP honours, the 2026 awards night distributed several specialised prizes. One Gujarat batsman won the most-fours award, another Gujarat bowler won the prize for the most dot balls, a Kolkata fielder took catch of the season, Kolkata\'s home ground was named best pitch and a franchise that finished fifth in the table collected the fair play award. Supply the five winners and the associated franchise or venue.',
    a: ['- most fours: sai sudharsan (gujarat titans) - most dot balls: mohammed siraj (gujarat titans) - catch of the season: manish pandey (kolkata knight riders) - best pitch: eden gardens, kolkata - fair play team: punjab kings', 'manish pandey', 'mohammed siraj', 'kolkata knight riders', 'punjab kings', 'gujarat titans', 'eden gardens', 'most', 'sai sudharsan', 'best'],
    fact: '- Most fours: Sai Sudharsan (Gujarat Titans) - Most dot balls: Mohammed Siraj (Gujarat Titans) - Catch of the season: Manish Pandey (Kolkata Knight Riders) - Best pitch: Eden Gardens, Kolkata - Fair play team: Punjab Kings.',
    why: 'The end-of-season awards table lists Sai Sudharsan for most fours and Mohammed Siraj for most dot balls, both from Gujarat Titans, Manish Pandey of Kolkata Knight Riders for catch of the season, Eden Gardens as the best pitch with a ₹50 lakh prize, and Punjab Kings as the fair play winners. Most of the individual prizes carried ₹10 lakh.',
    factCheck: 'Punjab Kings won the fair play award despite finishing only fifth with 15 points from fourteen games and one no-result; Eden Gardens also hosted Kolkata\'s twenty-nine-run win over Gujarat in May. ---',
    parts: [
      {
        label: 'Most fours',
        answers: ['sai sudharsan (gujarat titans)', 'gujarat titans']
      },
      {
        label: 'Most dot balls',
        answers: ['mohammed siraj (gujarat titans)', 'mohammed siraj', 'gujarat titans']
      },
      {
        label: 'Catch of the season',
        answers: ['manish pandey (kolkata knight riders)', 'manish pandey', 'kolkata knight riders']
      },
      {
        label: 'Best pitch',
        answers: ['eden gardens, kolkata', 'eden gardens']
      },
      {
        label: 'Fair play team',
        answers: ['punjab kings']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 league table produced an unusual top three: three sides finished with nine wins, five losses and eighteen points, and were separated only by net run rate. The eventual champions had the best rate, the runners-up the second best, and the third-placed side — despite matching the top two on points and wins — had to enter the Eliminator. Two places below them sat a team on sixteen points, and two places further down a side on thirteen with a no-result. Identify the three eighteen-point teams with their net run rates and the two lower-placed sides mentioned.',
    a: ['royal challengers bengaluru 0.783', 'gujarat titans 0.695', 'sunrisers hyderabad 0.524', 'rajasthan royals 16 points', 'kolkata knight riders 13 points'],
    fact: 'RCB (NRR 0.',
    why: 'The classification rules were points first, then wins, then net run rate. RCB, Gujarat and Sunrisers each won nine of fourteen, so NRR ordered them 1–2–3 at 0.783, 0.695 and 0.524. Rajasthan Royals were fourth on 16 points, Punjab Kings fifth on 15, and Kolkata Knight Riders seventh on 13 with one abandoned match.',
    factCheck: 'Mumbai Indians and Lucknow Super Giants both finished on eight points, but Mumbai took ninth place on a net run rate of −0.584 against Lucknow\'s −0.740, so the bottom two were separated by the same tiebreaker as the top three.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 playoff schedule, confirmed in early May, sent the four qualifying teams to three different cities in six days. The top two met in the hills, the third and fourth played in Punjab, and the same Punjab venue hosted the second-chance match two days later before the tournament moved to Ahmedabad for the decider. Give the dates and venues of Qualifier 1, the Eliminator, Qualifier 2 and the final.',
    a: ['qualifier 1 dharamshala 26 may', 'eliminator mullanpur 27 may', 'qualifier 2 mullanpur 29 may', 'final ahmedabad 31 may'],
    fact: 'Qualifier 1 was at Dharamshala on 26 May, the Eliminator at Mullanpur on 27 May, Qualifier 2 at Mullanpur on 29 May and the final at Ahmedabad on 31 May 2026.',
    why: 'The playoff fixtures were confirmed on 6 May 2026. Qualifier 1 went to the HPCA Cricket Stadium in Dharamshala on 26 May. The Eliminator and Qualifier 2 were both played at the Maharaja Yadavindra Singh International Cricket Stadium in Mullanpur on 27 and 29 May respectively, and the final was staged at the Narendra Modi Stadium in Ahmedabad on 31 May.',
    factCheck: 'The back-to-back Mullanpur games produced contrasting results: Rajasthan beat Hyderabad in the Eliminator before Gujarat beat Rajasthan in Qualifier 2, so the same ground sent two different teams through on consecutive evenings.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 calendar was announced in stages because assembly elections in three states had not yet been dated, so only the first twenty matches were published in March and the full league programme followed later that month. The opening date had already shifted twice: originally mid-March in an early draft, then late March to allow a three-week gap after the men\'s T20 World Cup final, and finally two days later still. It also clashed for a second year with a neighbouring country\'s domestic league. Trace the original, intermediate and final start dates and the reason for the two-part release.',
    a: ['15 march', '26 march', '28 march 2026', 'two parts due to state elections'],
    fact: 'The opener moved from 15 March to 26 March and finally to 28 March 2026; fixtures were released in two parts because state assembly elections in Assam, Tamil Nadu and West Bengal had undated schedules.',
    why: 'Tentative dates circulated in November 2024 gave a 15 March start. In December 2025 the start was moved to 26 March to allow three weeks after the 2026 Men\'s T20 World Cup final on 8 March, and in February 2026 it was pushed two more days to 28 March. In March, the BCCI announced fixtures in two parts because dates for assembly elections in Assam, Tamil Nadu and West Bengal were not finalised until 15 March; the first twenty matches appeared on 11 March and the full league schedule on 26 March.',
    factCheck: 'The 28 March–3 May window of the 2026 Pakistan Super League overlapped with the IPL for the second year running, because that league had also been moved from its customary February–March slot.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 season saw five different deputies take the captaincy, including two at the same franchise in different matches. One led RCB when its regular captain was unavailable against Punjab, another led Rajasthan against Gujarat, a third led Mumbai in matches against Lucknow and Bengaluru, a fourth led Mumbai against Punjab when both senior choices were missing, and a fifth led Hyderabad for the first seven games while the Australian captain was unavailable. Identify all five stand-in captains with their teams.',
    a: ['- rcb stand-in: jitesh sharma - rr stand-in: yashasvi jaiswal - mi stand-in vs lsg and rcb: suryakumar yadav - mi stand-in vs pbks: jasprit bumrah - srh stand-in for first seven matches: ishan kishan', 'jasprit bumrah', 'yashasvi jaiswal', 'mi', 'rcb', 'srh', 'rr', 'pbks', 'lsg', 'jitesh sharma'],
    fact: '- RCB stand-in: Jitesh Sharma - RR stand-in: Yashasvi Jaiswal - MI stand-in vs LSG and RCB: Suryakumar Yadav - MI stand-in vs PBKS: Jasprit Bumrah - SRH stand-in for first seven matches: Ishan Kishan.',
    why: 'Jitesh Sharma captained Royal Challengers Bengaluru against Punjab Kings when Rajat Patidar was unavailable. Yashasvi Jaiswal led Rajasthan Royals against Gujarat Titans in Riyan Parag\'s absence. At Mumbai, Suryakumar Yadav stood in for Hardik Pandya against Lucknow and Bengaluru, and Jasprit Bumrah took the armband against Punjab when both Hardik and Suryakumar were unavailable. Ishan Kishan captained Sunrisers Hyderabad for the first seven matches while Pat Cummins was away.',
    factCheck: 'Mumbai were the only franchise to use two different stand-ins in the season, and Kishan\'s seven-match stint was the longest of the five; he later made 74 in the Jaipur match where Vaibhav Sooryavanshi scored 103. ---',
    parts: [
      {
        label: 'RCB stand-in',
        answers: ['jitesh sharma']
      },
      {
        label: 'RR stand-in',
        answers: ['yashasvi jaiswal']
      },
      {
        label: 'MI stand-in vs LSG and RCB',
        answers: ['suryakumar yadav']
      },
      {
        label: 'MI stand-in vs PBKS',
        answers: ['jasprit bumrah']
      },
      {
        label: 'SRH stand-in for first seven matches',
        answers: ['ishan kishan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'One season after announcing himself with the youngest century in tournament history, the same teenager produced a campaign that no player had ever assembled: he topped the run charts with 776 runs, led the sixes tally by a distance, won the Emerging Player prize, claimed the Most Valuable Player award on 436.5 points, and took the highest-strike-rate honour with a rate above 237. His franchise finished fourth in the table but he finished first in almost every batting column. Supply the four missing details.',
    a: ['- player: vaibhav sooryavanshi - franchise: rajasthan royals - runs: 776 - sixes: 72', 'rajasthan royals', 'vaibhav sooryavanshi', 'sixes'],
    fact: '- Player: Vaibhav Sooryavanshi - Franchise: Rajasthan Royals - Runs: 776 - Sixes: 72.',
    why: 'Sooryavanshi\'s 2026 campaign is the only season in IPL history in which one player won Orange Cap, MVP, Emerging Player, Super Sixes and Super Striker awards simultaneously. His 72 sixes broke Chris Gayle\'s long-standing season record of 59, a mark he passed during a 97 off 29 balls against Sunrisers Hyderabad on 27 May 2026.',
    factCheck: 'His strike rate of 237.30 was the highest in the season by a considerable margin. Despite his individual dominance, Rajasthan Royals finished fourth on 16 points and did not reach the final. ---',
    parts: [
      {
        label: 'Player',
        answers: ['vaibhav sooryavanshi']
      },
      {
        label: 'Franchise',
        answers: ['rajasthan royals']
      },
      {
        label: 'Runs',
        answers: ['776']
      },
      {
        label: 'Sixes',
        answers: ['72']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Johannesburg-born right-arm fast bowler first led the tournament wicket charts in the pandemic season in the UAE, claiming 30 wickets in 17 matches. Six years later, playing for a different franchise, he topped them again with 29 wickets and collected a second Purple Cap. Between those two peaks he became the fastest bowler, in terms of matches, to reach both 50 and 100 IPL wickets. Who is he?',
    a: ['kagiso rabada', 'rabada'],
    fact: 'Kagiso Rabada (Delhi Capitals in 2020, Gujarat Titans in 2026).',
    why: 'Rabada\'s 30 wickets for Delhi Capitals in 2020 made him the leading wicket-taker of that season, and his 29 for Gujarat Titans in 2026 earned him a second Purple Cap. He reached his 100th IPL wicket in his 64th match in April 2023, the quickest in tournament history.',
    factCheck: 'Between his two Purple Cap seasons Rabada had a frustrating 2025 with Gujarat: a ban limited him to four matches and just two wickets. He had initially joined Delhi Daredevils in 2017 and was bought by Punjab Kings for ₹9.25 crore at the 2022 mega-auction.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2025, the headlines belonged to a Bengaluru fast bowler for his dot-ball record, but the actual Purple Cap went to a different member of the same Gujarat Titans attack. This bowler, previously with Kolkata Knight Riders and Rajasthan Royals, finished with 25 wickets — one more than the required benchmark — and was the tournament\'s most economical strike weapon in the middle overs. Identify him.',
    a: ['prasidh krishna', 'prasidh'],
    fact: 'Prasidh Krishna (Gujarat Titans).',
    why: 'Krishna claimed 25 wickets in the 2025 season to win the Purple Cap, edging the field in a tournament where no bowler reached 30. His spells were central to Gujarat\'s third-place finish on 18 points, although the side lost in the Eliminator.',
    factCheck: 'It was a case of two awards from one attack: teammate Mohammed Siraj led the dot-ball charts in both 2025 and 2026, but never won the Purple Cap in either season. Krishna had been bought by Gujarat for ₹10 crore at the 2025 auction.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A left-handed wicketkeeper-batter from Couva played for Mumbai Indians without getting a game, went unsold the following year, and then became a regular for Kings XI Punjab and Lucknow Super Giants. He also captained the West Indies limited-overs side before retiring from international cricket in June 2025 at the age of 29. In his final full IPL season he cleared the ropes 40 times, more than any other player. Who is he?',
    a: ['nicholas pooran', 'pooran'],
    fact: 'Nicholas Pooran (Lucknow Super Giants).',
    why: 'Pooran\'s 40 sixes in 2025 won the Maximum Sixes award, his 525 runs leading Lucknow\'s batting charts. His IPL journey ran through Mumbai Indians (2017, no appearances), Kings XI Punjab (2019–2021), Sunrisers Hyderabad (2022) and Lucknow Super Giants (2023 onwards).',
    factCheck: 'Pooran was auctioned to Mumbai for ₹30 lakh in 2017 but was unsold in 2018 after setting a ₹50 lakh base price. He had earlier scored 137 off 55 balls in the 2023 Major League Cricket final for MI New York.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The IPL\'s catch of the season award is decided from nominations across the entire tournament, not from the final. In 2026 it was won by a player whose side finished seventh, and who was player of the match in a four-wicket win at Eden Gardens against Mumbai Indians. He scored 45 in that game. Name the player and his franchise.',
    a: ['manish pandey', 'kkr'],
    fact: '- Player: Manish Pandey - Franchise: Kolkata Knight Riders.',
    why: 'The 2026 awards table names Manish Pandey of Kolkata Knight Riders as the catch-of-the-season winner. Pandey\'s 45 against Mumbai Indians at Eden Gardens earned him the player-of-the-match award in a four-wicket chase, one of Kolkata\'s six wins in a campaign that left them seventh on 13 points.',
    factCheck: 'Kolkata finished below Delhi Capitals on net run rate despite both sides winning six matches. The catch award went to a player from a team that did not make the playoffs; in 2025 it had gone to Kamindu Mendis of Sunrisers Hyderabad.',
    parts: [
      {
        label: 'Player',
        answers: ['manish pandey']
      },
      {
        label: 'Franchise',
        answers: ['kolkata knight riders']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Long before he became the only captain to win five IPL titles, this batsman won a season award as the best young player in the 2009 edition while playing for Deccan Chargers, the team that went on to lift the trophy in South Africa that year. He was bought by Mumbai Indians for $2 million in 2011 and took over as captain midway through the 2013 season. Identify the player and the award.',
    a: ['rohit sharma', 'rohit'],
    fact: 'Rohit Sharma; the 2009 Emerging Player award (then called Under-23 Success of the Tournament).',
    why: 'Rohit\'s 2009 Emerging Player prize came in the same season as Deccan Chargers\' only IPL title. He was purchased by Mumbai Indians for $2 million at the 2011 auction and replaced Ricky Ponting as captain during the 2013 campaign, going on to win five championships as skipper.',
    factCheck: 'Rohit\'s six IPL medals — one with Deccan and five with Mumbai — are addressed in Q208. He never captained Deccan Chargers, a trap covered in Q213.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A wicketkeeper-batter from Kerala won the Emerging Player award in 2013 and went on to lead the same franchise for several seasons, becoming one of the longest-serving captains in the league. He was signed as a teenager and played his early IPL cricket at the Sawai Mansingh Stadium. Name the player and the franchise.',
    a: ['sanju samson', 'samson', 'rajasthan royals'],
    fact: 'Sanju Samson (Rajasthan Royals).',
    why: 'Samson won the 2013 Emerging Player award and later captained Rajasthan Royals through the 2021–2025 seasons, becoming the franchise\'s most recognisable leader. A wicketkeeper-batter from Thiruvananthapuram, he was bought by Rajasthan as a youngster and spent the bulk of his career at Jaipur.',
    factCheck: 'In 2025, Samson was unavailable for part of the season and Riyan Parag captained Rajasthan for the first three games and in later matches when needed. Samson\'s home ground, the Sawai Mansingh Stadium, also hosted several of the Royals\' matches in the suspended-and-resumed 2025 schedule.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2018, a young Delhi wicketkeeper-batter scored 684 runs in a single season, including an unbeaten 128 against Sunrisers Hyderabad, and finished as both the Emerging Player of the Year and the Maximum Sixes winner with 37 sixes. He later captained Delhi Capitals and in 2025 became the most expensive player in the history of the auction. Identify him.',
    a: ['rishabh pant', 'pant'],
    fact: 'Rishabh Pant.',
    why: 'Pant\'s 2018 breakthrough — 684 runs, one century, 37 sixes — earned him both Emerging Player and the Super Sixes award in the same season. His unbeaten 128 off 63 balls at the Arun Jaitley Stadium was then the highest IPL score by an Indian. He was bought for ₹27 crore by Lucknow Super Giants in 2024, a record covered in Q330 and Q336.',
    factCheck: 'Pant also captained India in a T20I series against South Africa in 2022 at 24 years and 248 days, the second-youngest Indian captain in that format. He holds the record for most sixes by an Indian in Test cricket.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A left-handed Australian wicketkeeper-batter captained Deccan Chargers to the 2009 title in South Africa and also won that season\'s Player of the Tournament award, scoring 471 runs in the campaign. He had previously been a mainstay of the Australian Test side and is one of only a few players to win an IPL individual honour while leading a title-winning team. Who is he?',
    a: ['adam gilchrist', 'gilchrist'],
    fact: 'Adam Gilchrist (Deccan Chargers).',
    why: 'Gilchrist won the inaugural-decade \"Man of the Tournament\" award in 2009 with 471 runs, the second such award in IPL history after Shane Watson\'s 2008 win (Q16). As captain he guided Deccan Chargers from wooden spoonists in 2008 to champions in 2009.',
    factCheck: 'The award was renamed Most Valuable Player in 2013 with a cumulative points system. Gilchrist\'s 2009 tally included a memorable unbeaten 109 in the semi-final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'An Australian left-handed all-rounder topped the IPL six-hitting charts in 2014 with 36 maximums and repeated the feat in 2017 with 26, both times for the same Punjab franchise. In 2014 he also became the first player to score four hundreds in a single IPL season and won the tournament MVP award. Identify him.',
    a: ['glenn maxwell', 'maxwell'],
    fact: 'Glenn Maxwell (Kings XI Punjab).',
    why: 'Maxwell\'s 2014 campaign produced 552 runs at a strike rate of 187.75, four centuries (an IPL record at the time) and the MVP prize, alongside the Maximum Sixes award. He won the sixes award again in 2017 with 26, for a Punjab side that finished last.',
    factCheck: 'Maxwell\'s four centuries in 2014 came in a season where Kings XI reached their first final, losing to Kolkata Knight Riders. His 2014 MVP points total of 286 is the lowest winning total since the points system was introduced in 2013.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Jamaican seam-bowling all-rounder won the Player of the Tournament / MVP award twice — in 2015 with 312 points and again in 2019 with 369 points — both times playing for the same Kolkata franchise. In 2019 he struck 52 sixes at a strike rate of 204.8 and also won the Super Striker award. Name him.',
    a: ['andre russell', 'russell'],
    fact: 'Andre Russell (Kolkata Knight Riders).',
    why: 'Russell\'s 2015 MVP came in a title-winning campaign; his 2019 award was built on 510 runs at a strike rate exceeding 200 and 52 sixes, the most in that season. He is one of only three players to win the tournament\'s top individual award twice, alongside Shane Watson and Sunil Narine.',
    factCheck: 'Russell\'s 2019 strike rate of 204.8 is the highest by any MVP winner. Narine\'s three MVP titles and Watson\'s 2008 and 2013 wins are covered elsewhere in the bank (Q38, Q39, Q161).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A West Indian fast bowler claimed 20 wickets at an economy rate under 8 in 2020 and was named the tournament\'s Most Valuable Player with 307 points, even though his Rajasthan side finished last in the table. He had taken a five-wicket haul on his ODI debut the previous year and is known for his express pace and yorkers. Who is he?',
    a: ['jofra archer', 'archer'],
    fact: 'Jofra Archer (Rajasthan Royals).',
    why: 'Archer\'s 2020 MVP award is one of the most unusual in the league\'s history because Rajasthan Royals won only three of fourteen matches that season. Despite the team\'s struggles he took 20 wickets and was the standout bowler of the UAE leg, adding 17 wickets in the following season before a back injury ended his involvement.',
    factCheck: 'Archer made his ODI debut for England against Ireland in 2019 and took a five-for on his World Cup debut. His MVP total of 307 points was the second-lowest winning total of the points era, behind only Harshal Patel\'s 264.5 in 2021.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A right-handed opener from Punjab scored 890 runs in the 2023 season, the highest aggregate in the tournament that year, and became the youngest player to win the Orange Cap at the time. He also collected the MVP trophy with 343 points and the most-fours award with 85 boundaries. His franchise reached the final but lost by five wickets. Name the player.',
    a: ['shubman gill', 'gill'],
    fact: 'Shubman Gill (Gujarat Titans).',
    why: 'Gill\'s 890 runs in 2023 made him the leading run-scorer and MVP, and his 85 fours was the most in the season. Gujarat Titans finished top of the table but lost the final to Chennai Super Kings at Ahmedabad by five wickets, chasing 197.',
    factCheck: 'Gill had won the Emerging Player award in 2019 with Kolkata Knight Riders, making him one of the few players to win both Emerging and Orange Cap/MVP. He was passed as the youngest Orange Cap winner by Sai Sudharsan in 2025.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Four players have won both the Orange Cap and the tournament MVP award in the same season while wearing a jersey other than Royal Challengers Bengaluru\'s: one for Mumbai in 2010, one for Rajasthan in 2022, one for Gujarat in 2023 and one for Rajasthan again in 2026. Give the four names with their years.',
    a: ['- 2010: sachin tendulkar (mumbai indians) - 2022: jos buttler (rajasthan royals) - 2023: shubman gill (gujarat titans) - 2026: vaibhav sooryavanshi (rajasthan royals)', 'sachin tendulkar', 'shubman gill', 'jos buttler', 'mumbai indians', 'rajasthan royals', 'gujarat titans', 'vaibhav sooryavanshi'],
    fact: '- 2010: Sachin Tendulkar (Mumbai Indians) - 2022: Jos Buttler (Rajasthan Royals) - 2023: Shubman Gill (Gujarat Titans) - 2026: Vaibhav Sooryavanshi (Rajasthan Royals).',
    why: 'The Orange Cap and MVP are decided by different methods — runs versus a cumulative points system — so winning both is uncommon. Tendulkar (618 runs), Buttler (863), Gill (890) and Sooryavanshi (776) are the four non-RCB players to achieve it. Virat Kohli did so for RCB in 2016.',
    factCheck: 'The points system introduced in 2013 awards 3.5 points per six and per wicket, 2.5 per four, catch or stumping, and one per dot ball. Narine\'s 450 points in 2024 remain the record, a number studied in Q161. ---',
    parts: [
      {
        label: '2010',
        answers: ['sachin tendulkar (mumbai indians)', 'sachin tendulkar', 'mumbai indians']
      },
      {
        label: '2022',
        answers: ['jos buttler (rajasthan royals)', 'jos buttler', 'rajasthan royals']
      },
      {
        label: '2023',
        answers: ['shubman gill (gujarat titans)', 'shubman gill', 'gujarat titans']
      },
      {
        label: '2026',
        answers: ['vaibhav sooryavanshi (rajasthan royals)', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A leg-spinner from South Africa finished the 2019 season with 26 wickets and the Purple Cap, playing for the defending champions. He had earlier been a regular in the Delhi Daredevils and Rising Pune Supergiant setups before moving to Chennai. Who is he and how many wickets did he take?',
    a: ['imran tahir', 'tahir'],
    fact: 'Imran Tahir — 26 wickets (Chennai Super Kings, 2019).',
    why: 'Tahir\'s 26 wickets in 2019 made him the leading wicket-taker of the season and the oldest player to win the Purple Cap at that point. He played for Delhi Daredevils from 2015 to 2016 and for Rising Pune Supergiant in 2017 before joining Chennai in 2018.',
    factCheck: 'Tahir\'s 2019 tally included four four-wicket hauls in a season in which Chennai reached the final but lost by seven wickets to Mumbai Indians. His boundary celebration and \"Go, Daddy, Go\" catchphrase became one of the tournament\'s most recognisable images that year.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 Mumbai Indians season used three different captains. The regular leader missed two matches; a former KKR batter stood in for two matches; and when both were unavailable, the team\'s premier fast bowler took the armband for a match against Punjab Kings. Identify the three captains and state the number of matches the second stand-in led.',
    a: ['- regular captain: hardik pandya - first stand-in: suryakumar yadav - second stand-in: jasprit bumrah - matches led by bumrah: 1', 'jasprit bumrah', 'hardik pandya', 'regular', 'first', 'suryakumar yadav', 'second', 'matches', 'bumrah'],
    fact: '- Regular captain: Hardik Pandya - First stand-in: Suryakumar Yadav - Second stand-in: Jasprit Bumrah - Matches led by Bumrah: 1.',
    why: 'Suryakumar Yadav captained Mumbai against Lucknow Super Giants and Royal Challengers Bengaluru when Hardik Pandya was unavailable. With both Hardik and Suryakumar out, Jasprit Bumrah led the side in the match against Punjab Kings — his first IPL captaincy assignment.',
    factCheck: 'This continued a pattern: Suryakumar had also captained Mumbai in the 2025 opener because Hardik was serving a slow-over-rate ban. The 2026 leadership carousel is documented among the verified captain changes in the guide. ---',
    parts: [
      {
        label: 'Regular captain',
        answers: ['hardik pandya']
      },
      {
        label: 'First stand-in',
        answers: ['suryakumar yadav']
      },
      {
        label: 'Second stand-in',
        answers: ['jasprit bumrah']
      },
      {
        label: 'Matches led by Bumrah',
        answers: ['1']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Three different players won the 2025 season awards for most fours, most sixes and most dot balls. One was a Gujarat opener who also won the Orange Cap, one was a Trinidadian wicketkeeper for Lucknow, and one was a Hyderabad-born pacer who joined Gujarat that year. Name all three with their categories.',
    a: ['- most fours: sai sudharsan (88) - most sixes: nicholas pooran (40) - most dot balls: mohammed siraj', 'nicholas pooran', 'mohammed siraj', 'most', 'sai sudharsan'],
    fact: '- Most fours: Sai Sudharsan (88) - Most sixes: Nicholas Pooran (40) - Most dot balls: Mohammed Siraj.',
    why: 'Sudharsan\'s 88 fours accompanied his 759-run Orange Cap campaign, Pooran\'s 40 sixes led the tournament and earned the Super Sixes award, and Siraj\'s dot-ball count was the best in the competition for the second of two consecutive seasons. None of the three played for the eventual champions.',
    factCheck: 'The most-fours award was introduced only in 2022. Sudharsan repeated the feat in 2026 with 75 fours, making him the only Multiple winner of that specific prize in the award\'s short history to date. ---',
    parts: [
      {
        label: 'Most fours',
        answers: ['sai sudharsan (88)']
      },
      {
        label: 'Most sixes',
        answers: ['nicholas pooran (40)', 'nicholas pooran']
      },
      {
        label: 'Most dot balls',
        answers: ['mohammed siraj']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A right-arm fast bowler from Amroha took 28 wickets in 2023 — the most in the tournament — while playing for the defending champions, and won the Purple Cap. He is also the leading wicket-taker in the IPL for his state and has taken a hat-trick in the league. Identify him and give his franchise that season.',
    a: ['mohammed shami', 'shami', 'gujarat titans'],
    fact: 'Mohammed Shami (Gujarat Titans, 28 wickets).',
    why: 'Shami\'s 28 wickets in 2023 made him the leading wicket-taker of the season as Gujarat Titans finished top of the table before losing the final. His tally included several early breakthroughs with the new ball, and he was the recognised spearhead of a title-winning attack in 2022.',
    factCheck: 'Shami\'s 28-wicket haul is the second-highest in a season since 2020, behind Rabada\'s 30. He had earlier played for Kolkata Knight Riders and Delhi Capitals before joining Gujarat in 2022.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Haryana leg-spinner took 27 wickets in 2022 to win the Purple Cap, the first time a bowler from his franchise had claimed the award in a decade. He had earlier been a consistent performer for Royal Challengers Bangalore, where he formed a famous spin partnership with another wrist-spinner. Who is he?',
    a: ['yuzvendra chahal', 'chahal'],
    fact: 'Yuzvendra Chahal (Rajasthan Royals).',
    why: 'Chahal\'s 27 wickets in 2022 made him the leading wicket-taker of the season and Rajasthan Royals\' first Purple Cap winner in a decade. At RCB from 2013 to 2021 he was the franchise\'s frontline leg-spinner through the middle overs.',
    factCheck: 'Chahal was traded from Royal Challengers Bangalore to Rajasthan Royals ahead of the 2022 season in a deal involving three players, a move in the same family as the trades catalogued in Q146 and Q147. His 2022 tally included a four-wicket haul against Lucknow.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'An Australian right-arm pace bowler known for his off-cutters and slower balls took 24 wickets in 2018 to win the Purple Cap for Kings XI Punjab. He had earlier played for Gujarat Lions and was originally signed as a replacement for a injured overseas quick. Identify him.',
    a: ['andrew tye', 'tye'],
    fact: 'Andrew Tye (Kings XI Punjab).',
    why: 'Tye\'s 24 wickets in 2018 made him the season\'s leading wicket-taker, with 18 of them coming in the first six matches. His knuckleball and off-cutter variations made him particularly effective at the death, and he played a key role in Punjab\'s early surge to the top of the table.',
    factCheck: 'The 2018 Purple Cap was Tye\'s only season award. Kings XI Punjab finished fourth that year, losing Qualifier 2 to Chennai Super Kings, the season examined in Q86.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Uttar Pradesh left-arm fast bowler took 23 wickets in the 2009 season in South Africa and claimed the Purple Cap, helping Deccan Chargers win their only championship. He was signed by Deccan for a modest price after impressing in domestic cricket and also represented Delhi Daredevils later in his career. Who is he?',
    a: ['r. p. singh', 'rp singh', 'r p singh'],
    fact: 'R.',
    why: 'R. P. Singh\'s 23 wickets in 2009 were the most in the tournament and earned him the Purple Cap, a key contribution to Deccan Chargers\' title win in Johannesburg. The left-armer used the new ball and the Durban and Centurion surfaces to move the ball away from right-handers throughout the UAE-and-South-Africa season.',
    factCheck: 'Some older quiz compilations credit Irfan Pathan, then with Deccan, with the 2009 Purple Cap; the official awards record names R. P. Singh as that season\'s 23-wicket leader. That discrepancy is the trap this question is built around.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The IPL\'s team fair play award is decided across the whole season and carries ₹10 lakh. In 2026 it went to a franchise that had finished fifth in the league table with 15 points, one point behind the fourth-placed side, and had been runners-up the previous year. Their head coach was a former Australian captain. Identify the franchise.',
    a: ['punjab kings', 'pbks'],
    fact: 'Punjab Kings.',
    why: 'The 2026 end-of-season awards list Punjab Kings as the fair play award winners. Punjab ended the league stage fifth with seven wins from fourteen, one point behind Rajasthan Royals in fourth. Ricky Ponting, a former Australia captain, was their head coach, and Shreyas Iyer led the side.',
    factCheck: 'Punjab had been runners-up in 2025, their first final since 2014, but in 2026 they missed the playoffs. Fair play is a team award; the individual awards in the same ceremony were worth ₹10 lakh each.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'One bowler won the IPL\'s most-dot-balls award in consecutive seasons, and in both years he played for the same franchise. His side finished third in the first of those seasons and fourth in the second, and in each year a different teammate of his won the Purple Cap. Name the bowler and the franchise.',
    a: ['mohammed siraj', 'siraj'],
    fact: '- Bowler: Mohammed Siraj - Franchise: Gujarat Titans.',
    why: 'The 2025 and 2026 awards tables both list Mohammed Siraj of Gujarat Titans as the winner of the most-dot-balls award. Gujarat finished third in 2025 and fourth in 2026, and Siraj was a key part of a bowling unit that also supplied the 2025 Purple Cap winner Prasidh Krishna and the 2026 Purple Cap winner Kagiso Rabada.',
    factCheck: 'Siraj\'s repeat is unusual because the award has often changed hands. The Purple Cap, by contrast, went to a different Gujarat bowler in each of the two seasons: Prasidh Krishna in 2025 and Rabada in 2026.',
    parts: [
      {
        label: 'Bowler',
        answers: ['mohammed siraj']
      },
      {
        label: 'Franchise',
        answers: ['gujarat titans']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 edition was interrupted after about two-thirds of the league matches, with the remaining fixtures postponed and later compressed into a second window beginning on 17 May. Only six venues were used after the restart, and all four playoff matches were reassigned. The championship match ultimately took place early in the following month, just a week before the World Test Championship final. State the original date and the revised date of the final, and how the rescheduled playoffs were split between two venues.',
    a: ['25 may', '3 june', 'mullanpur', 'ahmedabad'],
    fact: 'The final was moved from 25 May 2025 to 3 June 2025, with the rescheduled playoffs split between Mullanpur and the Narendra Modi Stadium in Ahmedabad.',
    why: 'The league was suspended on 9 May and resumed on 17 May at six grounds. Qualifier 1 and the Eliminator were moved to the Maharaja Yadavindra Singh Stadium at Mullanpur (29–30 May), while Qualifier 2 and the final went to Ahmedabad (1 and 3 June).',
    factCheck: 'Eden Gardens had been lined up for both Qualifier 2 and the final before the rescheduling; the 3 June date put the IPL final just seven days before the 2025 World Test Championship final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 awards ceremony handed out the usual Orange Cap, Purple Cap and Most Valuable Player honours, but also included a less-discussed \"Fantasy player of the season\" prize. The same Gujarat Titans batsman collected that award along with the Orange Cap, Emerging Player prize and the prize for most fours. Who was the double-award player, and who won the tournament MVP?',
    a: ['sai sudharsan', 'suryakumar yadav'],
    fact: 'Sai Sudharsan won the 2025 Fantasy player of the season award, while Suryakumar Yadav was named tournament MVP.',
    why: 'Sudharsan\'s 759 runs for Gujarat Titans won him the Orange Cap, Emerging Player award, most-fours prize and the fantasy-player trophy. Suryakumar Yadav of Mumbai Indians, who finished fourth in the league table, was named tournament MVP.',
    factCheck: 'It was the second consecutive season in which the MVP award went to a player from a team that did not reach the final, following Andre Russell\'s 2019-style outlier wins from earlier eras.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'An opener for the side that finished third in the 2025 league topped the run charts with 759 runs, comfortably ahead of the tournament\'s other leading batsmen. Unusually, he also collected the Emerging Player award and the most-fours prize in the same season. His prolific campaign included an eighty in the Eliminator and a fighting knock in a losing cause against the side that finished second. Identify the batsman and his franchise.',
    a: ['sai sudharsan', 'gujarat titans'],
    fact: 'Sai Sudharsan of Gujarat Titans.',
    why: 'Sudharsan\'s 759 runs were the most in IPL 2025, and he added the Emerging Player and most-fours honours to his Orange Cap. His 80 against Mumbai Indians in the Eliminator came in a 20-run defeat.',
    factCheck: 'His tally was 131 runs fewer than Shubman Gill\'s 890 in 2023, but it made him the first Gujarat Titans batsman to win the Orange Cap while the franchise failed to reach the final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 Orange Cap went to a batsman from the side that finished fourth in the league, a player who also won the MVP, Emerging Player and most-sixes awards in the same season. He amassed more than 750 runs, comfortably ahead of the next-best batsman, and collected a car for the highest strike-rate prize. Name the player and the franchise.',
    a: ['vaibhav sooryavanshi', 'rajasthan royals'],
    fact: 'Vaibhav Sooryavanshi of Rajasthan Royals.',
    why: 'Sooryavanshi led all batsmen with 776 runs and swept the Orange Cap, Most Valuable Player, Emerging Player, most sixes and highest strike-rate honours in 2026.',
    factCheck: 'His 776 runs came in his second IPL season, and he had been the youngest player bought at auction in 2025 at thirteen years of age.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 Purple Cap went to a South African pace bowler representing the franchise that finished runner-up. He took 29 wickets, edging a former two-time Purple Cap winner on 28 and a fellow overseas seamer on 25. Identify the three bowlers and their franchises.',
    a: ['- 29 wickets: kagiso rabada (gujarat titans) - 28 wickets: bhuvneshwar kumar (royal challengers bengaluru) - 25 wickets: jofra archer (rajasthan royals)', 'bhuvneshwar kumar', 'kagiso rabada', 'jofra archer', 'royal challengers bengaluru', 'rajasthan royals', 'gujarat titans'],
    fact: '- 29 wickets: Kagiso Rabada (Gujarat Titans) - 28 wickets: Bhuvneshwar Kumar (Royal Challengers Bengaluru) - 25 wickets: Jofra Archer (Rajasthan Royals).',
    why: 'Rabada\'s 29 wickets for Gujarat Titans won him the Purple Cap, narrowly ahead of Bhuvneshwar Kumar\'s 28 for the champions and Jofra Archer\'s 25 for Rajasthan Royals.',
    factCheck: 'Rabada had also won the 2020 Purple Cap with Delhi Capitals, making the 2026 award his second; Bhuvneshwar\'s 28 came in his first season with RCB after leaving Sunrisers Hyderabad. ---',
    parts: [
      {
        label: '29 wickets',
        answers: ['kagiso rabada (gujarat titans)', 'kagiso rabada', 'gujarat titans']
      },
      {
        label: '28 wickets',
        answers: ['bhuvneshwar kumar (royal challengers bengaluru)', 'bhuvneshwar kumar', 'royal challengers bengaluru']
      },
      {
        label: '25 wickets',
        answers: ['jofra archer (rajasthan royals)', 'jofra archer', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'From the 2025 season onwards, the IPL stopped policing player and team behaviour under its own in-house code and instead adopted the global governing body\'s regulations used for Twenty20 Internationals. This brought offences, penalties and demerit-point structures in line with the international game. Name the code and the governing body whose rules were adopted.',
    a: ['icc code of conduct', 'icc', 'international cricket council'],
    fact: 'The ICC Cricket Code of Conduct, adopted from the International Cricket Council.',
    why: 'The IPL Governing Council confirmed that from 2025 the tournament would follow the ICC\'s Code of Conduct for T20Is, ending the use of a separate IPL-specific code for on-field discipline.',
    factCheck: 'The change came a year after the league had already aligned other playing conditions, such as allowing reviews of wide and no-ball calls, with modern T20 practice.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The Impact Player rule, introduced in 2023, was still in force in the 2025 and 2026 finals — and in both matches the champions used a substitute who later bowled or batted. In 2025, RCB brought on a young leg-spinner for a batsman; in 2026, they sent on an all-rounder who opened the batting alongside Virat Kohli. Identify both Impact Players and the players they replaced.',
    a: ['- 2025 final: suyash sharma replaced mayank agarwal - 2026 final: venkatesh iyer replaced jacob duffy', 'suyash sharma', 'mayank agarwal', 'venkatesh iyer', 'jacob duffy'],
    fact: '- 2025 final: Suyash Sharma replaced Mayank Agarwal - 2026 final: Venkatesh Iyer replaced Jacob Duffy.',
    why: 'In the 2025 final Suyash Sharma bowled two overs for RCB after coming in for Mayank Agarwal. In 2026, Venkatesh Iyer was the Impact Player who opened with Kohli and made 32 off 16 balls.',
    factCheck: 'Punjab Kings also used the rule in 2025 by bringing in Prabhsimran Singh, and Gujarat Titans used Prasidh Krishna as their Impact Player in the 2026 final. ---',
    parts: [
      {
        label: '2025 final',
        answers: ['suyash sharma replaced mayank agarwal', 'suyash sharma']
      },
      {
        label: '2026 final',
        answers: ['venkatesh iyer replaced jacob duffy']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Plans had been floated to expand the IPL to 84 matches in 2026 and eventually to a full double round-robin of 94 games. Instead, the 2026 edition kept 74 matches and introduced a group structure in which teams were placed according to a simple honour-based criterion. Describe the 2026 group seeding basis and how many games each side played in the league stage.',
    a: ['seeded by number of titles', '14 league matches', 'two groups of five'],
    fact: 'Teams were seeded into two groups of five based on the number of IPL titles they had won, and each side played 14 league matches.',
    why: 'Each team played once against the other four teams in its own group and twice against five of the ten members of the opposite group, producing 70 league games plus four playoffs. The 84-match expansion was postponed, with 94 expected only from 2028.',
    factCheck: 'The 2025 season had used a similar two-group format but without title-based seeding; 2026 made championship pedigree the explicit sorting key.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 season used thirteen venues, but the map of secondary home grounds changed from 2025. One western inland city was added for the defending champions, one northeastern city continued to host Rajasthan Royals, and a Punjab venue graduated to a full home base. Another coastal city, previously used by Delhi, was dropped. Identify the three secondary venues and the franchises they served.',
    a: ['- raipur: royal challengers bengaluru - guwahati: rajasthan royals - mullanpur: punjab kings', 'royal challengers bengaluru', 'rajasthan royals', 'punjab kings', 'raipur', 'guwahati', 'mullanpur'],
    fact: '- Raipur: Royal Challengers Bengaluru - Guwahati: Rajasthan Royals - Mullanpur: Punjab Kings.',
    why: 'Raipur\'s Shaheed Veer Narayan Singh Stadium hosted two RCB matches, Guwahati\'s ACA Stadium hosted three Rajasthan Royals games, and Mullanpur became Punjab Kings\' home venue. Visakhapatnam was removed from the list after serving Delhi Capitals in 2025.',
    factCheck: 'HPCA Stadium in Dharamshala also hosted three Punjab Kings matches and the 2026 Qualifier 1, underlining how playoff and secondary-venue duties increasingly overlap. ---',
    parts: [
      {
        label: 'Raipur',
        answers: ['royal challengers bengaluru']
      },
      {
        label: 'Guwahati',
        answers: ['rajasthan royals']
      },
      {
        label: 'Mullanpur',
        answers: ['punjab kings']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The IPL hands out a Best Pitch award and a Catch of the Season prize each year. In 2025 the best pitch was at a Delhi ground and the catch went to a Sri Lankan all-rounder playing for Sunrisers Hyderabad. In 2026 the best pitch was at Kolkata\'s famous venue and the catch was taken by a batsman fielding for Kolkata Knight Riders. Identify all four recipients.',
    a: ['- 2025 best pitch: arun jaitley stadium, delhi - 2025 catch of the season: kamindu mendis - 2026 best pitch: eden gardens, kolkata - 2026 catch of the season: manish pandey', 'manish pandey', 'eden gardens', 'arun jaitley', 'best pitch', 'arun jaitley stadium', 'delhi', 'kamindu mendis', 'kolkata'],
    fact: '- 2025 Best Pitch: Arun Jaitley Stadium, Delhi - 2025 Catch of the Season: Kamindu Mendis - 2026 Best Pitch: Eden Gardens, Kolkata - 2026 Catch of the Season: Manish Pandey.',
    why: 'Delhi\'s Arun Jaitley Stadium won the 2025 pitch award and Kamindu Mendis took the 2025 catch prize. Eden Gardens and Manish Pandey took the equivalent honours in 2026.',
    factCheck: 'Manish Pandey\'s award came in the same season in which he was a fringe player for KKR, while Kamindu Mendis was one of Sunrisers Hyderabad\'s few bright spots in a disappointing campaign. ---',
    parts: [
      {
        label: '2025 Best Pitch',
        answers: ['arun jaitley stadium, delhi', 'arun jaitley']
      },
      {
        label: '2025 Catch of the Season',
        answers: ['kamindu mendis']
      },
      {
        label: '2026 Best Pitch',
        answers: ['eden gardens, kolkata', 'eden gardens']
      },
      {
        label: '2026 Catch of the Season',
        answers: ['manish pandey']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2025 league table contained a genuine trap for anyone reading only the win column: two teams finished level on eight points with four wins each, yet one place separated them at the bottom. The team placed ninth had the better net run rate, while the wooden spoon went to the side with the worse one. Name the two franchises.',
    a: ['rajasthan royals', 'chennai super kings'],
    fact: 'Ninth: Rajasthan Royals; tenth (last): Chennai Super Kings.',
    why: 'Rajasthan Royals and Chennai Super Kings both finished with four wins from fourteen matches in 2025. Rajasthan\'s net run rate of −0.549 placed them ninth, while CSK\'s −0.647 put them last.',
    factCheck: 'It was CSK\'s first-ever finish at the bottom of the IPL table, and the season included a mid-year captaincy change from Ruturaj Gaikwad to MS Dhoni after five games.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2026 table is a net-run-rate puzzle: three franchises ended the league stage on exactly 18 points from nine wins, yet only one of them lifted the trophy and another was eliminated at the Eliminator. The leaders had the best net run rate of the three, while the third-placed side had the lowest. Name the three teams in finishing order.',
    a: ['royal challengers bengaluru', 'gujarat titans', 'sunrisers hyderabad'],
    fact: 'The three 18-point teams finished in the order Royal Challengers Bengaluru, Gujarat Titans and Sunrisers Hyderabad.',
    why: 'All three sides won nine of fourteen matches in 2026. RCB topped the table with a net run rate of 0.783, Gujarat followed on 0.695, and Sunrisers Hyderabad came third on 0.524 before losing the Eliminator.',
    factCheck: 'Rajasthan Royals, with 16 points, finished fourth and beat Sunrisers in that Eliminator, proving that a lower league position did not guarantee a weaker playoff path.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A 2020 innings of 132 not out in Dubai was long cited as the highest individual score by an Indian in IPL history. In 2026, the same batsman bettered it by twenty runs, reaching his century in 47 balls and finishing unbeaten after 67. He still ended up on the losing side. Identify the batsman, his new score and his franchise at the time.',
    a: ['kl rahul', '152 not out', 'delhi capitals'],
    fact: 'KL Rahul — 152 not out for Delhi Capitals.',
    why: 'Rahul\'s 152* off 67 balls against Punjab Kings in April 2026 surpassed his own 132* for Kings XI Punjab in 2020 as the highest score by an Indian in IPL history. Delhi still lost the match.',
    factCheck: 'Delhi made 264/2, but Punjab chased 265 with seven balls remaining, so Rahul was Player of the Match in a losing cause.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For years, Manish Pandey\'s 114* in 2009 was cited as the youngest IPL century, struck at nineteen. Two 2025 milestones by the same teenager superseded records associated with young players: he became the youngest IPL debutant in April and the youngest centurion in April itself. Name the player and his age at debut.',
    a: ['vaibhav sooryavanshi', '14 years old'],
    fact: 'Vaibhav Sooryavanshi, who debuted at fourteen years old.',
    why: 'Sooryavanshi made his IPL debut for Rajasthan Royals against Lucknow Super Giants at Jaipur on 19 April 2025, aged fourteen, and nine days later became the youngest IPL centurion with 101 against Gujarat Titans.',
    factCheck: 'Pandey\'s 19-year-old mark from Centurion in 2009 had stood for sixteen years; the auction that had bought Sooryavanshi for ₹1.1 crore at thirteen was itself a record.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A much-fancied southern franchise had built a reputation as the IPL\'s most disciplined side, winning the Fair Play Award repeatedly under its long-serving captain. In 2025, it added another such award despite finishing last, while the 2026 honour went to a side that had just lost the final. Identify the two winners.',
    a: ['chennai super kings', 'punjab kings'],
    fact: 'Chennai Super Kings won the 2025 Fair Play Award and Punjab Kings won it in 2026.',
    why: 'CSK\'s discipline earned them the 2025 Fair Play prize even though they finished tenth. Punjab Kings won the equivalent award in 2026, the year they reached the final as runners-up.',
    factCheck: 'Sunrisers Hyderabad had won the 2024 Fair Play Award, meaning three different franchises took the prize in the three seasons from 2024 to 2026.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The most-dot-balls prize was won in both 2025 and 2026 by the same fast bowler, though the franchises listed in the two awards tables were subtly different. He was with the side that finished fourth in 2026 in both years and also ranked second on that season\'s Purple Cap list through his Bengaluru teammate. Identify the bowler and the franchise.',
    a: ['mohammed siraj', 'gujarat titans'],
    fact: 'Mohammed Siraj; Gujarat Titans.',
    why: 'Siraj won the most-dot-balls award in 2025 and again in 2026, both times credited to Gujarat Titans in the official awards list. His control at the death and in the powerplay underpinned both seasons.',
    factCheck: 'Despite the Gujarat tagging in the awards tables, Siraj was listed with Royal Challengers Bengaluru in the 2026 wickets chart with 28 wickets — the same tally that placed second behind Kagiso Rabada.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Caribbean power-hitter won the 2025 most-sixes award while playing for Lucknow Super Giants. The following year, a Rajasthan Royals teenager not only won the same prize but also broke Chris Gayle\'s fourteen-old record of 59 sixes in a single IPL season. Name both six-hitters.',
    a: ['nicholas pooran', 'vaibhav sooryavanshi'],
    fact: 'Nicholas Pooran won the 2025 most-sixes award and Vaibhav Sooryavanshi won it in 2026 while breaking Chris Gayle\'s record.',
    why: 'Pooran\'s huge hitting for Lucknow Super Giants earned him the 2025 most-sixes prize. In 2026, Sooryavanshi\'s boundary onslaught took him past Gayle\'s 59 sixes in a season during the playoffs.',
    factCheck: 'Gayle\'s 59 came in 2012; the record he lost in 2026 had survived for fourteen years.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The IPL\'s most-sixes award in 2025 went to a player from a franchise that finished seventh, well outside the playoff places. His side\'s campaign included a 33-run win at the Narendra Modi Stadium in which another overseas batsman was player of the match. Identify the six-hitter and his franchise.',
    a: ['nicholas pooran', 'pooran'],
    fact: '- Player: Nicholas Pooran - Franchise: Lucknow Super Giants.',
    why: 'The 2025 awards table lists Nicholas Pooran of Lucknow Super Giants as the most-sixes winner. Lucknow finished seventh on 12 points. One of their wins was a 33-run defeat of Gujarat Titans at the Narendra Modi Stadium, where Mitchell Marsh was player of the match.',
    factCheck: 'Pooran\'s sixes came in a side that missed the playoffs, proving the category awards are independent of team success. In 2026 the same award was won by Vaibhav Sooryavanshi, who also took the Orange Cap and the MVP.',
    parts: [
      {
        label: 'Player',
        answers: ['nicholas pooran']
      },
      {
        label: 'Franchise',
        answers: ['lucknow super giants']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Gujarat Titans batsman led the IPL\'s fours chart in back-to-back seasons, and in the second of them he fell just short of the Orange Cap despite another 700-run campaign. In the first of the two years he did win the Orange Cap and the Emerging Player award, taking 759 runs. Name the batsman and the two seasons.',
    a: ['sai sudharsan', '2025 and 2026'],
    fact: '- Batsman: Sai Sudharsan - Seasons: 2025 and 2026.',
    why: 'The 2025 and 2026 awards tables both name Sai Sudharsan of Gujarat Titans as the most-fours winner. In 2025 his 759 runs brought him both the Orange Cap and the Emerging Player award, while in 2026 Vaibhav Sooryavanshi\'s 776 runs edged him for the Orange Cap even though Sudharsan again hit the most boundaries.',
    factCheck: 'Sudharsan also won the fantasy player award in 2025. He is one of the few players to lead the fours chart in successive seasons, a run of form that continued through a franchise change of captain at Gujarat.',
    parts: [
      {
        label: 'Batsman',
        answers: ['sai sudharsan']
      },
      {
        label: 'Seasons',
        answers: ['2025 and 2026']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Unlike 2025, which split its rescheduled playoffs between two grounds, the 2026 playoffs used three different venues over six days. Qualifier 1 went to a hill station, the Eliminator and Qualifier 2 to a Punjab ground, and the final to Ahmedabad. Identify all three venues.',
    a: ['- qualifier 1: hpca cricket stadium, dharamshala - eliminator and qualifier 2: maharaja yadavindra singh stadium, mullanpur - final: narendra modi stadium, ahmedabad', 'narendra modi stadium', 'dharamshala', 'hpca', 'cricket stadium', 'maharaja yadavindra singh stadium', 'mullanpur', 'ahmedabad'],
    fact: '- Qualifier 1: HPCA Cricket Stadium, Dharamshala - Eliminator and Qualifier 2: Maharaja Yadavindra Singh Stadium, Mullanpur - Final: Narendra Modi Stadium, Ahmedabad.',
    why: 'The 2026 playoffs ran from 26 to 31 May: Qualifier 1 at Dharamshala, the Eliminator on 27 May and Qualifier 2 on 29 May at Mullanpur, and the final on 31 May at Ahmedabad.',
    factCheck: 'Dharamshala had never hosted an IPL playoff before 2026, while Mullanpur had staged both the 2025 Qualifier 1 and Eliminator. ---',
    parts: [
      {
        label: 'Qualifier 1',
        answers: ['hpca cricket stadium, dharamshala', 'dharamshala', 'hpca']
      },
      {
        label: 'Eliminator and Qualifier 2',
        answers: ['maharaja yadavindra singh stadium, mullanpur']
      },
      {
        label: 'Final',
        answers: ['narendra modi stadium, ahmedabad', 'narendra modi stadium']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Both the 2025 and 2026 finals paid the same headline prize money to the winner and the runner-up — a variation on the old ₹15 crore and ₹10 crore figures from earlier eras. State the champion\'s prize and the runner-up\'s prize in each of the two seasons.',
    a: ['20 crore', '12.5 crore'],
    fact: 'Champions: ₹20 crore; runners-up: ₹12.',
    why: 'Royal Challengers Bengaluru received ₹20 crore as champions in each season, while Punjab Kings in 2025 and Gujarat Titans in 2026 each took ₹12.5 crore as runners-up.',
    factCheck: 'Individual end-of-season awards such as the Orange Cap, Purple Cap and MVP were worth ₹10 lakh each, while the Best Pitch prize carried ₹50 lakh.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A note attached to the 2026 Qualifier 1 stated that a veteran batsman had become the first player to achieve a particular feat: more than 600 runs in four consecutive IPL seasons. The same match produced the highest playoff team total in tournament history. Identify the batsman and the feat.',
    a: ['virat kohli', '600 runs in four consecutive seasons'],
    fact: 'Virat Kohli — first player to score more than 600 runs in four consecutive IPL seasons.',
    why: 'The milestone was recorded during RCB\'s 254/5 against Gujarat Titans in the 2026 Qualifier 1 at Dharamshala, a match in which Rajat Patidar made 93* and RCB won by 92 runs.',
    factCheck: 'Kohli\'s 675 runs in 2026 came after seasons of consistent 600-plus returns, underlining longevity records that outlived the older narrative about his three losing finals.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The same captain led his franchise to both its maiden championship in 2025 and its second title in 2026, becoming the first man to captain back-to-back IPL winners since Rohit Sharma. His side won nine league games in each of those seasons and both finals were played at the same stadium. Identify the captain and his franchise.',
    a: ['rajat patidar', 'royal challengers bengaluru'],
    fact: 'Rajat Patidar, captain of Royal Challengers Bengaluru.',
    why: 'Patidar took over as RCB captain in 2025 and led them to their first title, beating Punjab Kings by six runs, then repeated the feat in 2026 with a five-wicket win over Gujarat Titans — both at the Narendra Modi Stadium.',
    factCheck: 'Patidar also scored 93* in the 2026 Qualifier 1, the match in which RCB set the highest playoff total, and dedicated the 2026 title to the victims of the previous year\'s victory-celebration tragedy.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the early seasons of the tournament, parity among the franchises prevented any side from dominating back-to-back editions: the inaugural winners came from Jaipur, the 2009 champions were based in Hyderabad, and the 2010 title went to a side from Chennai. The 2011 season, which expanded the league to ten teams and introduced a playoff system featuring Qualifiers and an Eliminator, ended with that same southern side successfully defending its crown. Identify the franchise that completed the first successful title defence, its captain, the Player of the Match in the final, and the team it beat in the decider.',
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
    a: ['- kochi tuskers kerala (based in kochi, kerala)', 'kochi tuskers kerala', 'pune warriors india', 'kochi', 'kerala', 'pune', 'maharashtra'],
    fact: '- Kochi Tuskers Kerala (based in Kochi, Kerala).',
    why: 'On March 21, 2010, Sahara Adventure Sports acquired the Pune franchise for $370 million (₹1,702 crore), naming them Pune Warriors India. Rendezvous Sports World led a consortium that won the Kochi franchise for $333.33 million (₹1,533 crore), naming them Kochi Tuskers Kerala (initially Indi Commandos). Both debuted in 2011. Kochi Tuskers Kerala played only the 2011 season (finishing eighth with 6 wins from 14 matches) before the BCCI terminated their contract in September 2011 over a failure to provide an annual bank guarantee. Pune Warriors India played three seasons (2011, 2012, and 2013) before terminating operations in 2013 due to financial disagreements with the BCCI regarding franchise fee reductions.',
    factCheck: 'Kochi Tuskers Kerala successfully challenged their termination in arbitration and court litigation; in 2015, a court-appointed arbitrator ordered the BCCI to pay Kochi Tuskers an indemnity of over ₹850 crore (plus 18% annual interest) for wrongful termination. ---'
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
    q: 'After capturing championships in 2012 and 2014, a Kolkata-based franchise spent a full decade chasing a third title, reaching the final only once in 2021 where it lost to the defending champions in Dubai. Ahead of the 2024 season, the franchise\'s principal convinced its two-time championship-winning captain to return from a rival, with the man who had guided the side to both earlier titles installed as mentor. Identify the franchise, its 2024 captain and its mentor.',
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
    factCheck: 'The 2021 rebranding preceded a long postseason drought: Punjab Kings did not qualify between 2014 and 2024. They topped the table in 2025 and reached their second final, losing to Royal Challengers Bengaluru by six runs. ---',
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
    a: ['michael hussey (nicknamed \'mr', 'michael hussey'],
    fact: 'Michael Hussey (nicknamed \'Mr.',
    why: 'Hussey\'s 116* propelled CSK to 240/5 (the second-highest team total of the 2008 season), defeating Kings XI Punjab by 33 runs despite James Hopes\'s 71.',
    factCheck: 'Brendon McCullum and Michael Hussey remain the only two cricketers in tournament history to score a century in their very first IPL match. ---'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2025 champions finished second in the league table on 19 points and beat the table-toppers in Qualifier 1 to reach the final. It was their fourth appearance in a championship decider, and their first ended in victory. How many of their previous three finals had they lost?',
    a: ['three', '3', 'all three'],
    fact: 'Three — they were runners-up in 2009, 2011 and 2016 before winning in 2025.',
    why: 'Royal Challengers Bengaluru lost the 2009 final to Deccan Chargers, the 2011 final to Chennai Super Kings and the 2016 final to Sunrisers Hyderabad. In 2025 they finished second on the table with nine wins, one no-result and a net run rate of 0.301, then beat Punjab Kings in Qualifier 1 before beating the same opponents again in the final.',
    factCheck: 'They are one of only a handful of franchises to lose at least three IPL finals, and their 18-year wait between appearing in a final and winning one is the longest in the league\'s history. Their captain in 2025 was Rajat Patidar, not Virat Kohli, who had led the side in all three earlier final defeats.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A five-time champion franchise began 2025 under a captain who had led them to a fifth-place finish the previous year. After just five matches he withdrew from the season, and the man who had captained the side until 2023 took charge for the rest of the campaign. Who was the replacement captain?',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Ruturaj Gaikwad was named Chennai Super Kings captain for 2025 but withdrew after the first five games. MS Dhoni, who had stepped down as captain after the 2023 season, resumed the role for the remainder of the tournament. Chennai still finished last on net run rate with eight points.',
    factCheck: 'Dhoni had been retained for ₹4 crore ahead of the mega auction, the lowest of the five CSK players retained, while Gaikwad was retained for ₹18 crore. Dhoni\'s return as captain did not prevent CSK from recording their worst-ever league finish.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2025 Rajasthan Royals squad was built around a ₹18 crore retained wicketkeeper-batter, but an equally expensive young all-rounder led the side in the first three matches and again whenever the designated captain was unavailable. Who was the stand-in?',
    a: ['riyan parag'],
    fact: 'Riyan Parag.',
    why: 'Sanju Samson was the Royals\' official captain for 2025 and had been retained for ₹18 crore, but Riyan Parag, also retained at ₹14 crore, captained the team in the opening three games and in later matches when Samson was unavailable. Parag had taken over the role during parts of 2024 as well.',
    factCheck: 'Rajasthan finished ninth with eight points, one place above Chennai Super Kings on net run rate. Their season is also remembered for the IPL debut and maiden century of teenage opener Vaibhav Sooryavanshi, who was not one of the six retained players.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2025 season saw several captains miss a game and deputies take over. In one case a wicketkeeper-batter led Royal Challengers Bengaluru against Sunrisers Hyderabad, while in another a former South African captain led Delhi Capitals against Mumbai Indians. Identify both stand-ins and the men they replaced.',
    a: ['- rcb stand-in captain: jitesh sharma - rcb captain he replaced: rajat patidar - dc stand-in captain: faf du plessis - dc captain he replaced: axar patel', 'faf du plessis', 'rcb', 'dc', 'jitesh sharma', 'rajat patidar', 'faf', 'plessis', 'axar patel'],
    fact: '- RCB stand-in captain: Jitesh Sharma - RCB captain he replaced: Rajat Patidar - DC stand-in captain: Faf du Plessis - DC captain he replaced: Axar Patel.',
    why: 'Jitesh Sharma captained Royal Challengers Bengaluru in the match against Sunrisers Hyderabad when Rajat Patidar was unavailable, and Faf du Plessis led Delhi Capitals against Mumbai Indians when Axar Patel could not play. Both were one-off stand-in appointments within otherwise settled captaincy structures.',
    factCheck: 'Jitesh was signed at the mega auction and also kept wicket for RCB, scoring 24 off 10 balls in the final. Du Plessis had himself been a full-time captain for RCB from 2022 to 2024, making his one-match stint at Delhi a notable cross-franchise footnote. ---',
    parts: [
      {
        label: 'RCB stand-in captain',
        answers: ['jitesh sharma']
      },
      {
        label: 'RCB captain he replaced',
        answers: ['rajat patidar']
      },
      {
        label: 'DC stand-in captain',
        answers: ['faf du plessis']
      },
      {
        label: 'DC captain he replaced',
        answers: ['axar patel']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Mumbai Indians\' regular skipper was banned for a slow over-rate offence from their final league match of the previous season, so someone else led the team in the 2025 opener against Chennai Super Kings. That stand-in went on to be named the tournament\'s Most Valuable Player. Who captained the opener?',
    a: ['suryakumar yadav', 'sky'],
    fact: 'Suryakumar Yadav.',
    why: 'Hardik Pandya was banned for one match following a slow over-rate in Mumbai Indians\' last 2024 league game, so Suryakumar Yadav captained MI against Chennai Super Kings in the 2025 season opener. Mumbai lost that match, but Suryakumar finished the tournament as MVP, beating the Orange Cap winner among the award recipients.',
    factCheck: 'The ban applied only to the opening fixture, after which Hardik resumed the captaincy for the rest of the season. Suryakumar\'s MVP award was the second of his IPL career, having previously been named Player of the Series in 2023.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Every 2025 captain had a head coach alongside him, and several of those coaches were former IPL captains or stars themselves. Identify the head coaches of the eventual champions, the runners-up, the team that finished ninth, the team that finished eighth and the team that finished fourth.',
    a: ['- champions\' coach: andy flower - runners-up\' coach: ricky ponting - ninth-placed team\'s coach: rahul dravid - eighth-placed team\'s coach: chandrakant pandit - fourth-placed team\'s coach: mahela jayawardene', 'rahul dravid', 'andy flower', 'runners', 'ricky ponting', 'ninth', 'eighth', 'chandrakant pandit', 'fourth', 'mahela jayawardene'],
    fact: '- Champions\' coach: Andy Flower - Runners-up\' coach: Ricky Ponting - Ninth-placed team\'s coach: Rahul Dravid - Eighth-placed team\'s coach: Chandrakant Pandit - Fourth-placed team\'s coach: Mahela Jayawardene.',
    why: 'Royal Challengers Bengaluru were coached by Andy Flower, Punjab Kings by Ricky Ponting, Rajasthan Royals by Rahul Dravid, Kolkata Knight Riders by Chandrakant Pandit and Mumbai Indians by Mahela Jayawardene. The other five head coaches in 2025 were Stephen Fleming (CSK), Hemang Badani (DC), Ashish Nehra (GT), Justin Langer (LSG) and Daniel Vettori (SRH).',
    factCheck: 'Dravid moved from the India head coaching role to Rajasthan Royals, while Badani took over Delhi Capitals from Ricky Ponting, who went to Punjab. Ashish Nehra continued with Gujarat Titans despite the franchise finishing third and losing in the Eliminator. ---',
    parts: [
      {
        label: 'Champions\' coach',
        answers: ['andy flower']
      },
      {
        label: 'Runners-up\' coach',
        answers: ['ricky ponting']
      },
      {
        label: 'Ninth-placed team\'s coach',
        answers: ['rahul dravid']
      },
      {
        label: 'Eighth-placed team\'s coach',
        answers: ['chandrakant pandit']
      },
      {
        label: 'Fourth-placed team\'s coach',
        answers: ['mahela jayawardene']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The IPL Governing Council had publicly indicated that the tournament would grow from 74 matches to a larger figure in both 2026 and 2027, with a further increase from 2028 once the old format in which every side met each other twice returned. When the 2026 fixtures were finally released in March, however, the league stage still contained the same number of games as the previous four editions. State the originally announced match count for 2026 and 2027, the figure actually retained for 2026, and the season from which the fully expanded schedule was expected.',
    a: ['84 matches', '74 matches retained', '94 matches from 2028', 'full double round robin'],
    fact: '84 matches had been announced for 2026 and 2027, but 74 were retained in 2026; 94 matches with a full double round-robin were expected from 2028.',
    why: 'The expansion plan was reported well before the 2025 auction, with 2026 and 2027 earmarked for 84 matches. The complete double round-robin, in which every side plays each other twice, had been used until 2021 before the tournament adopted a group-based structure. In the event, the 2026 schedule released on 26 March kept 70 league games and four playoff games, the same as in 2022–2025.',
    factCheck: 'Under the 2026 group system each team played fourteen league matches; a full double round-robin across ten teams would require eighteen apiece, which is how the 90 league games plus four playoffs produce the projected 94-match figure for 2028.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A franchise that had waited seventeen years for its first trophy arrived at the 2026 final as the defending champion and left with a second ring after beating the side that had won the very first IPL title at the same stadium. The victory made it only the third club in league history to win consecutive finals, following two much older dynasties, and gave this franchise its fifth appearance in a final overall after three earlier runner-up finishes. Identify the champion, the beaten finalist, the winning margin, and the count of its total titles after the match.',
    a: ['royal challengers bengaluru', 'gujarat titans', 'won by 5 wickets', 'second title'],
    fact: 'Royal Challengers Bengaluru beat Gujarat Titans by 5 wickets for their second consecutive and second overall IPL title.',
    why: 'RCB had won their maiden trophy in 2025 by beating Punjab Kings by six runs at the Narendra Modi Stadium. On 31 May 2026 they returned to the same venue and chased down Gujarat Titans\' 155/8, reaching 161/5 in 18 overs to win by five wickets. It was RCB\'s fifth final, having previously lost in 2009, 2011 and 2016, and made them the third franchise to win back-to-back IPL finals after Chennai Super Kings and Mumbai Indians.',
    factCheck: 'Both finalists had won their maiden IPL titles at the Narendra Modi Stadium — RCB in 2025 and Gujarat in 2022 — and both were seeking their second championship in the 2026 decider.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'When the men\'s title was settled in Ahmedabad on 31 May 2026, an achievement was recorded that no other franchise had managed since the launch of the women\'s counterpart league in 2023: the same organisation had won both its men\'s and women\'s championships within a single calendar year. The women\'s title had been secured earlier in the season by the same red-and-black brand. Which franchise achieved the double, in which year, and what was the historical distinction?',
    a: ['royal challengers bengaluru', '2026', 'ipl and wpl same year', 'first franchise'],
    fact: 'Royal Challengers Bengaluru became the first franchise to win both the IPL and the Women\'s Premier League in the same year, 2026.',
    why: 'RCB\'s women\'s side won the 2026 Women\'s Premier League earlier in the year, and the men\'s side completed the double by beating Gujarat Titans in the IPL final on 31 May 2026. The IPL final report explicitly records that they were the first franchise to win both competitions in the same calendar year.',
    factCheck: 'The WPL began only in 2023, so the window for such a double was always narrow; RCB\'s men had to wait until their second IPL trophy, in 2026, to complete it after winning their first in 2025.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2026 league stage used thirteen grounds, with two franchises adding fresh secondary home venues and a third continuing to host a few games in the north-east. One one-time Delhi home ground from the 2008–2016 era returned for two Bengaluru matches, while Visakhapatnam was dropped from Delhi\'s roster. Name the new or returning secondary cities for RCB, Punjab Kings and Rajasthan Royals, and the city dropped for Delhi.',
    a: ['raipur for rcb', 'mullanpur for punjab kings', 'guwahati for rajasthan royals', 'visakhapatnam dropped'],
    fact: 'Raipur hosted two RCB matches, Mullanpur hosted Punjab Kings matches and Guwahati hosted Rajasthan Royals matches; Visakhapatnam was dropped for Delhi Capitals.',
    why: 'The Shaheed Veer Narayan Singh Stadium at Raipur, which had been a secondary home of the Delhi Daredevils until 2016, was added for two Royal Challengers Bengaluru matches in 2026. Punjab Kings used the Maharaja Yadavindra Singh Stadium at Mullanpur and also played at Dharamshala, while Rajasthan Royals used the ACA Stadium at Guwahati. Visakhapatnam\'s ACA–VDCA Stadium, previously a Delhi Capitals secondary venue, was dropped from the 2026 list.',
    factCheck: 'Mullanpur went on to stage both the Eliminator and Qualifier 2, while Raipur\'s two RCB matches formed part of a season in which the champions won the title away from their primary Chinnaswamy base.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A left-handed wicketkeeper-batter from Ahmedabad was bought by Chennai Super Kings in the inaugural auction, opened with Matthew Hayden, and did not keep wicket because the captain was the specialist gloveman. He later captained a short-lived Kerala-based franchise, played for a Hyderabad side that was terminated and reborn, and had two separate spells with Bengaluru and one with Mumbai. He retired in 2020 and later became a batting coach at Gujarat Titans. Identify him.',
    a: ['parthiv patel', 'parthiv'],
    fact: 'Parthiv Patel.',
    why: 'Parthiv\'s franchise path reads: Chennai Super Kings (2008–2010), Kochi Tuskers Kerala (2011, captain for part of the season), Deccan Chargers (2012), Sunrisers Hyderabad (2013), Royal Challengers Bangalore (2014, 2018–2020) and Mumbai Indians (2015–2017). He also made his Test debut at 17, becoming the youngest wicketkeeper in Test history.',
    factCheck: 'He was named Kochi Tuskers captain midway through 2011 after Mahela Jayawardene stepped aside. The franchise was terminated within months. Parthiv lost a finger in a childhood accident, yet went on to keep wickets at the highest level.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2017, a English Test all-rounder scored 316 runs and took 20 wickets for a Pune-based side that finished sixth and was about to be terminated from the league. He beat very accomplished contemporaries to win that season\'s Most Valuable Player award with 279 points. Identify the player and the franchise.',
    a: ['ben stokes', 'stokes', 'rising pune supergiant'],
    fact: 'Ben Stokes (Rising Pune Supergiant).',
    why: 'Stokes\' 2017 MVP award with 279 points was the only individual season prize of his IPL career. He scored 316 runs and took 20 wickets in 14 matches, often batting at No. 4 and bowling at the death, in the final season of Rising Pune Supergiant before the franchise was disbanded.',
    factCheck: 'Rising Pune Supergiant replaced the suspended Chennai Super Kings in 2016 and 2017 — a mechanism covered in Q19 and Q48. Stokes later became a World Cup final Player of the Match in 2019.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A franchise that had lost three championship deciders in 2009, 2011 and 2016 finally broke its duck in the eighteenth edition, though not at the venue originally reserved for the title match: a mid-season suspension forced the May 25 Kolkata finale to be moved to June 3. The champions-elect posted 190/9 after batting first, survived a late assault from an uncapped middle-order hitter who made 61 not out, and won by six runs. The Player of the Match took two wickets for 17 runs in four overs, the second time he had earned that award in an IPL final. Identify the champion, the defeated finalist, the rescheduled venue and the Player of the Match.',
    a: ['royal challengers bengaluru', 'punjab kings', 'narendra modi stadium', 'krunal pandya'],
    fact: 'Royal Challengers Bengaluru; Punjab Kings; Narendra Modi Stadium, Ahmedabad; Krunal Pandya.',
    why: 'The 2025 final was shifted from Eden Gardens to the Narendra Modi Stadium after the league was suspended on 9 May and resumed on 17 May. Punjab Kings won the toss and fielded; RCB\'s 190/9 was built around Virat Kohli\'s 43, while Shashank Singh\'s unbeaten 61 off 30 kept Punjab to 184/7. Krunal Pandya\'s 4-over spell of 2/17 earned him Player of the Match, and Rajat Patidar\'s side claimed their maiden trophy in their eighteenth season.',
    factCheck: 'Krunal Pandya became the first player to win Player of the Match in two IPL finals — his earlier award came for Mumbai Indians in the 2017 decider. The 2025 final was staged just a week before the World Test Championship final at the same ground.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The defending champions returned to the same stadium twelve months after their first crown, elected to field again, and chased 156 with two overs to spare in the nineteenth edition. Their captain won the toss, an all-rounder who had joined them from a rival franchise opened the innings, and the man who had top-scored in the previous year\'s final made an unbeaten 75 to win Player of the Match. The victory made them only the third team to retain the IPL trophy and the first to win both the men\'s IPL and the Women\'s Premier League in one calendar year. Name the champion, the runner-up, the Player of the Match and the venue.',
    a: ['royal challengers bengaluru', 'gujarat titans', 'virat kohli', 'narendra modi stadium'],
    fact: 'Royal Challengers Bengaluru; Gujarat Titans; Virat Kohli; Narendra Modi Stadium, Ahmedabad.',
    why: 'In the 2026 final on 31 May, Gujarat Titans made 155/8, with Washington Sundar\'s 50 the only half-century. RCB reached 161/5 in 18 overs; Kohli\'s 75 not out off 42 balls and a 62-run opening stand with Venkatesh Iyer sealed a five-wicket win. It was RCB\'s second title and Kohli\'s second final Player of the Match award.',
    factCheck: 'Both finalists had won their maiden IPL title at this same venue — RCB in 2025 and Gujarat in 2022. The officials were all Indian, a first for an IPL final.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Across the two seasons that delivered a franchise its first two championships, one player wore the armband throughout, a former Zimbabwe captain turned English coach was in charge of the dressing room, and a wicketkeeper-batter led the side for one match in each campaign when the skipper was unavailable. The 2025 stand-in came against the 2016 champions, while the 2026 stand-in came against the team that had finished as runners-up the previous year. Identify the captain, the head coach and the stand-in.',
    a: ['- captain: rajat patidar - head coach: andy flower - stand-in captain: jitesh sharma', 'rajat patidar', 'head', 'andy flower', 'stand', 'jitesh sharma'],
    fact: '- Captain: Rajat Patidar - Head coach: Andy Flower - Stand-in captain: Jitesh Sharma.',
    why: 'Patidar was appointed RCB captain for 2025 and led the side to both titles. Andy Flower took over as head coach in 2024 and remained in charge through 2026. Jitesh Sharma captained against Sunrisers Hyderabad in 2025 and against Punjab Kings in 2026 whenever Patidar was unavailable.',
    factCheck: 'Dinesh Karthik, an RCB wicketkeeper-batter until 2024, joined the support staff as batting coach in 2025 — so the club had two former keepers in its set-up during the title years. ---',
    parts: [
      {
        label: 'Captain',
        answers: ['rajat patidar']
      },
      {
        label: 'Head coach',
        answers: ['andy flower']
      },
      {
        label: 'Stand-in captain',
        answers: ['jitesh sharma']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Founded in 2008 as one of the league\'s eight original city franchises, this side was bought by a flamboyant Indian businessman for US$111.6 million, marginally less than the bid for the Mumbai franchise. Sixteen years later, the club altered the English rendering of its home city\'s name, unveiled a fresh crest and dropped the old spelling from its official identity. The change came just before the side ended its long trophy drought. What were the old and new names, and in which season did the renaming take effect?',
    a: ['royal challengers bangalore', 'royal challengers bengaluru', '2024'],
    fact: 'Royal Challengers Bangalore became Royal Challengers Bengaluru, with the change and new logo taking effect in 2024.',
    why: 'Vijay Mallya bought the Bangalore franchise in January 2008 for $111.6 million. The official name was changed from Bangalore to Bengaluru ahead of the 2024 season, accompanied by a redesigned crest that retained the lion and crown.',
    factCheck: 'Rahul Dravid was the franchise\'s designated icon player in 2008, paid 15 per cent more than its highest auction purchase.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After nearly two decades under a spirits conglomerate, the two-time champions were sold in 2026 for a sum that set a new benchmark for any IPL franchise. The buyers were a three-way consortium combining an Indian textiles-to-telecom giant, a media house and an American private-equity major. The previous owner had taken control when a British drinks multinational gained a controlling stake in the Indian company in 2013 and assumed full management after the founder\'s resignation in 2016. Name the three consortium members and the outgoing corporate owner.',
    a: ['- consortium member 1: aditya birla group - consortium member 2: the times group - consortium member 3: blackstone - previous owner: united spirits (controlled by diageo)', 'consortium', 'aditya birla group', 'the times group', 'blackstone', 'previous', 'united spirits', 'diageo'],
    fact: '- Consortium member 1: Aditya Birla Group - Consortium member 2: The Times Group - Consortium member 3: Blackstone - Previous owner: United Spirits (controlled by Diageo).',
    why: 'RCB was acquired in 2026 for a record $1.78 billion by Aditya Birla Group, The Times Group and Blackstone. That closed the Diageo era, which began with its 2013 controlling stake in United Spirits and full control after Vijay Mallya stepped down as chairman in February 2016.',
    factCheck: 'Separately, in 2023 the franchise had paid ₹901 crore for its Women\'s Premier League team, expanding the brand before the record men\'s-team sale. ---',
    parts: [
      {
        label: 'Consortium member 1',
        answers: ['aditya birla group']
      },
      {
        label: 'Consortium member 2',
        answers: ['the times group']
      },
      {
        label: 'Consortium member 3',
        answers: ['blackstone']
      },
      {
        label: 'Previous owner',
        answers: ['united spirits (controlled by diageo)']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'An all-rounder played in two IPL finals separated by eight years and was named Player of the Match in both. The first came in a five-time champion\'s victory over a temporary Pune side; the second came while defending a total for a franchise making its fourth final appearance. In the later decider he returned figures of two for seventeen. Identify the player, his two franchises and the two final years.',
    a: ['krunal pandya', 'mumbai indians', 'royal challengers bengaluru', '2017 and 2025'],
    fact: 'Krunal Pandya — Mumbai Indians (2017) and Royal Challengers Bengaluru (2025).',
    why: 'Krunal was Player of the Match in the 2017 final for Mumbai against Rising Pune Supergiant, and again in the 2025 final for Bengaluru against Punjab, where his 2/17 restricted the chase to 184/7.',
    factCheck: 'No other player has won Player of the Match in two different IPL finals. His brother Hardik was simultaneously Mumbai\'s captain in 2025, meaning the two Pandya brothers were on opposite sides of the award record.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A five-time champion from Chennai slipped to the bottom of the table in the eighteenth edition with four wins and eight points, finishing last on net run rate behind another struggling side. Its captain withdrew after only five matches, handing the armband back to the legendary wicketkeeper who had led the club to all five titles, while the New Zealand coach remained in charge throughout. Name the franchise, its coach, the captain who stepped away and his replacement.',
    a: ['chennai super kings', 'stephen fleming', 'ruturaj gaikwad', 'ms dhoni'],
    fact: 'Chennai Super Kings; Stephen Fleming; Ruturaj Gaikwad; MS Dhoni.',
    why: 'Gaikwad withdrew from the 2025 season after five games, and Dhoni, retained for ₹4 crore, took over for the remainder. Fleming continued as head coach. CSK finished tenth with a net run rate of −0.647, below Rajasthan Royals\' −0.549, despite both sides ending on eight points.',
    factCheck: 'The finish was a sharp fall from 2023, when the same side lifted the trophy, and 2024, when they placed fifth. It was their first league-stage bottom finish in over a decade.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After finishing bottom in 2025, a southern franchise rebuilt around a new wicketkeeping signing, an Afghan left-arm spinner and a South African power-hitter, while restoring its younger captain and retaining its legendary finisher at ₹4 crore. The same coach who had won five titles with the club stayed on. Name the franchise, its 2026 captain and coach, and the wicketkeeper acquired by trade.',
    a: ['chennai super kings', 'ruturaj gaikwad', 'stephen fleming', 'sanju samson'],
    fact: 'Chennai Super Kings; captain Ruturaj Gaikwad; coach Stephen Fleming; traded wicketkeeper Sanju Samson.',
    why: 'CSK\'s 2026 retention list included Samson (₹18 crore), Shivam Dube (₹12 crore), Noor Ahmad (₹10 crore), Dewald Brevis (₹2.2 crore) and MS Dhoni (₹4 crore), giving Fleming a substantially rebuilt squad after the 2025 wooden spoon.',
    factCheck: 'The retention list ran to sixteen named players, showing that the 2026 event was a mini-auction rather than a full reset of the squad.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the run-up to the 2026 auction, three veteran IPL campaigners announced their retirements within a span of about three months: an Indian off-spinner who had just played for Chennai, a Caribbean all-rounder who had won two titles with Kolkata, and a Haryana fast bowler whose last franchise was Delhi. Name the three cricketers.',
    a: ['ravichandran ashwin', 'andre russell', 'mohit sharma'],
    fact: 'Ravichandran Ashwin, Andre Russell and Mohit Sharma.',
    why: 'Ashwin retired on 27 August 2025, Russell on 30 November 2025 and Mohit Sharma on 3 December 2025. All three had been associated with franchises that were among the biggest names in the league, and their exits reshaped squad planning before the Abu Dhabi auction.',
    factCheck: 'Russell\'s retirement ended a nine-season association with Kolkata Knight Riders; Ashwin\'s came after a final stint with Chennai Super Kings, the franchise where he had won the 2023 title.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A northern franchise that had reached only one previous final, back in 2014, topped the 2025 league table on nineteen points and a superior net run rate, only to lose its Qualifier and then beat the same opponent that had eliminated it in a previous campaign to reach the decider. It fell short by six runs against a side ending an eighteen-year drought. Name the finalist, the two playoff opponents it faced and the margin of the final defeat.',
    a: ['punjab kings', 'royal challengers bengaluru', 'mumbai indians', '6 runs'],
    fact: 'Punjab Kings; they lost Qualifier 1 to Royal Challengers Bengaluru, beat Mumbai Indians in Qualifier 2, and lost the final by six runs to Royal Challengers Bengaluru.',
    why: 'Punjab finished first on 19 points (NRR 0.372), ahead of RCB on 0.301. After losing Qualifier 1 at Mullanpur, they defeated Mumbai by four wickets in Qualifier 2 and faced RCB again in the final at Ahmedabad, where Shashank Singh\'s 61 not out was not enough.',
    factCheck: 'It was Punjab\'s second final overall and their first since the 2014 loss to Kolkata Knight Riders — an eleven-season gap under two different franchise names.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'One Indian batsman holds a unique leadership record: he has guided three different franchises to IPL finals in three different calendar years. His first final ended in defeat in Dubai, the second brought a trophy at Chennai, and the third was a six-run loss at Ahmedabad. Identify the captain and each of the three franchises with its year.',
    a: ['- captain: shreyas iyer - 2020 finalist: delhi capitals - 2024 finalist: kolkata knight riders - 2025 finalist: punjab kings', 'shreyas iyer', 'kolkata knight riders', 'delhi capitals', 'punjab kings'],
    fact: '- Captain: Shreyas Iyer - 2020 finalist: Delhi Capitals - 2024 finalist: Kolkata Knight Riders - 2025 finalist: Punjab Kings.',
    why: 'Iyer led Delhi to the 2020 final in Dubai, Kolkata to the 2024 title at Chepauk, and Punjab to the 2025 final at the Narendra Modi Stadium. No other captain has reached IPL finals with three different teams.',
    factCheck: 'With Kolkata in 2024 he became the first skipper to lead two different sides to a final; the 2025 campaign with Punjab extended that record to three. ---',
    parts: [
      {
        label: 'Captain',
        answers: ['shreyas iyer']
      },
      {
        label: '2020 finalist',
        answers: ['delhi capitals']
      },
      {
        label: '2024 finalist',
        answers: ['kolkata knight riders']
      },
      {
        label: '2025 finalist',
        answers: ['punjab kings']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A stadium in New Chandigarh, opened as a secondary home for a Punjab franchise in 2024, was elevated in 2025 when it hosted both Qualifier 1 and the Eliminator. It retained that postseason role in 2026, staging the Eliminator and Qualifier 2 while the higher qualifier moved to the hills. Identify the venue and the franchise whose playoffs it hosted in both seasons.',
    a: ['mullanpur', 'maharaja yadavindra singh stadium', 'punjab kings'],
    fact: 'Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur; Punjab Kings.',
    why: 'Mullanpur hosted the 2025 Qualifier 1 (Punjab v RCB) and Eliminator (Gujarat v Mumbai) on 29–30 May, then the 2026 Eliminator and Qualifier 2 on 27–29 May. The venue is about 15 km from Mohali\'s traditional PCA ground.',
    factCheck: 'In 2026, Qualifier 1 was staged at the HPCA Stadium in Dharamshala, leaving Mullanpur with the two knockout matches that decide the second finalist.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A Gujarat-based franchise finished the 2026 league stage on eighteen points and the second-best net run rate, beat the fourth-placed side from Jaipur in Qualifier 2, and then lost the final by five wickets in Ahmedabad. Its South African pace spearhead claimed 29 wickets to win the Purple Cap, while its captain and former Indian fast bowler coach remained in place from the previous season. Name the franchise, the champion that beat it, the final margin and the Purple Cap winner.',
    a: ['gujarat titans', 'royal challengers bengaluru', '5 wickets', 'kagiso rabada'],
    fact: 'Gujarat Titans; Royal Challengers Bengaluru; five wickets; Kagiso Rabada.',
    why: 'Gujarat finished second on 18 points (NRR 0.695) behind RCB on 0.783, beat Rajasthan Royals in Qualifier 2, and made 155/8 in the final before RCB chased it down. Rabada\'s 29 wickets led the tournament.',
    factCheck: 'Shubman Gill captained the side and Ashish Nehra coached it in both 2025 and 2026 — the same leadership pairing that won the franchise\'s debut title in 2022.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A team that finished third on eighteen points in 2025 was knocked out on the same ground that later hosted the final, losing to a side batting second that put up 228/5. The defeated team had won six of its last seven league games to secure a playoff berth, and its captain had taken over the armband in 2024 after a high-profile all-rounder was traded away. Identify the two franchises and the venue.',
    a: ['gujarat titans', 'mumbai indians', 'narendra modi stadium', '228/5'],
    fact: 'Gujarat Titans were eliminated by Mumbai Indians at Narendra Modi Stadium, Ahmedabad.',
    why: 'In the 2025 Eliminator on 1 June, Mumbai chased Gujarat\'s 208/6 with 228/5, thanks to a late assault, and advanced to Qualifier 2. Mumbai then lost to Punjab Kings, while Gujarat\'s season ended in Ahmedabad.',
    factCheck: 'Gujarat had beaten Mumbai earlier in the league stage, making the Eliminator reversal a notable mid-season swing. Shubman Gill was in his second season as captain.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A five-year-old franchise reached its third IPL final in 2026, having won the first of them in its debut season and lost the second off the final ball of a rain-affected reserve-day decider. The 2026 loss was by five wickets to a side chasing a modest total. Name the franchise, the year of its title, the year of its first runner-up finish and the opponent in its most recent final.',
    a: ['- franchise: gujarat titans - title year: 2022 - first runners-up year: 2023 - 2026 final opponent: royal challengers bengaluru', 'royal challengers bengaluru', 'gujarat titans', 'title', 'first'],
    fact: '- Franchise: Gujarat Titans - Title year: 2022 - First runners-up year: 2023 - 2026 final opponent: Royal Challengers Bengaluru.',
    why: 'Gujarat beat Rajasthan Royals in the 2022 final, lost to Chennai Super Kings in the 2023 reserve-day thriller, and lost to RCB in 2026. All three finals were played at the Narendra Modi Stadium.',
    factCheck: 'Gujarat is one of only two franchises to win the title in its debut season, the other being Rajasthan Royals in 2008. ---',
    parts: [
      {
        label: 'Franchise',
        answers: ['gujarat titans']
      },
      {
        label: 'Title year',
        answers: ['2022']
      },
      {
        label: 'First runners-up year',
        answers: ['2023']
      },
      {
        label: '2026 final opponent',
        answers: ['royal challengers bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A five-time champion franchise replaced its long-serving captain in 2024 with an all-rounder returning from a two-season loan spell as a different team\'s leader. That all-rounder missed the first match of 2025 through suspension, and in 2026 two different deputies led the side in his absence — one a specialist top-order batter, the other the spearhead of the pace attack. Identify the displaced captain, the 2024 replacement and the various stand-ins.',
    a: ['- displaced captain: rohit sharma - 2024 replacement: hardik pandya - 2025 stand-in: suryakumar yadav - 2026 stand-ins: suryakumar yadav, jasprit bumrah', 'rohit sharma', 'jasprit bumrah', 'hardik pandya', 'displaced', 'suryakumar yadav'],
    fact: '- Displaced captain: Rohit Sharma - 2024 replacement: Hardik Pandya - 2025 stand-in: Suryakumar Yadav - 2026 stand-ins: Suryakumar Yadav, Jasprit Bumrah.',
    why: 'Hardik Pandya was traded back from Gujarat to Mumbai in November 2023 and named captain for 2024. He missed the 2025 opener against Chennai because of a one-match slow-over-rate ban from 2024, so Suryakumar led that game. In 2026, Suryakumar captained against Lucknow and Bengaluru, and Bumrah against Punjab when both senior leaders were unavailable.',
    factCheck: 'Mahela Jayawardene remained head coach throughout the transition, giving Mumbai continuity in the dugout despite the changing armband. ---',
    parts: [
      {
        label: 'Displaced captain',
        answers: ['rohit sharma']
      },
      {
        label: '2024 replacement',
        answers: ['hardik pandya']
      },
      {
        label: '2025 stand-in',
        answers: ['suryakumar yadav']
      },
      {
        label: '2026 stand-ins',
        answers: ['suryakumar yadav, jasprit bumrah', 'jasprit bumrah']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2025 season-opener for a five-time champion side was led not by its appointed captain but by its Mumbai-born batting star, because the skipper was serving a one-match suspension carried over from the previous season\'s final league game. The ban was for a slow over-rate, and the opposition that day was the team that would finish bottom of the table. Name the stand-in, the suspended captain, the franchise and the opponent.',
    a: ['suryakumar yadav', 'hardik pandya', 'mumbai indians', 'chennai super kings'],
    fact: 'Suryakumar Yadav; Hardik Pandya; Mumbai Indians; Chennai Super Kings.',
    why: 'Hardik Pandya was banned for one match after Mumbai\'s slow over-rate in their last 2024 league fixture, so Suryakumar captained the 2025 opener against Chennai. Hardik returned for the remainder of the campaign.',
    factCheck: 'This was Suryakumar\'s first IPL captaincy assignment in a competitive match for Mumbai, though he would stand in again twice in 2026.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'At the inaugural franchise auction in January 2008, an Indian conglomerate paid a record amount for the rights to a Mumbai team, edging out the bid for a Bengaluru franchise by a slender margin. A third bidder secured the Jaipur franchise for a much smaller sum — the cheapest entry in the league — and promptly assembled the side that won the first tournament. Identify the Mumbai owners, the price they paid and how much more it was than the Bengaluru bid.',
    a: ['reliance industries', '111.9 million', '0.3 million', 'mumbai indians'],
    fact: 'Reliance Industries; US$111.',
    why: 'Reliance\'s bid was the highest of the eight founding franchises. Mumbai went on to win five IPL titles, the most by any club, while the $67 million Jaipur franchise — Emerging Media\'s Rajasthan Royals — won the inaugural season under Shane Warne.',
    factCheck: 'The $0.3 million gap between the top two bids works out to less than three-hundredths of the total outlay for the two franchises, yet it purchased the league\'s most successful owners.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A Kolkata franchise won the 2024 title under a coach who had joined from Mumbai, with a former captain serving as mentor. The coach was retained for the 2025 campaign, but a former Indian all-rounder took over the dugout for 2026 while the same batsman continued as captain in both years. Name the franchise, the 2024–25 coach, the 2026 coach and the captain.',
    a: ['kolkata knight riders', 'chandrakant pandit', 'abhishek nayar', 'ajinkya rahane'],
    fact: 'Kolkata Knight Riders; Chandrakant Pandit (2024–25); Abhishek Nayar (2026); Ajinkya Rahane.',
    why: 'Chandrakant Pandit guided KKR to the 2024 trophy and stayed for 2025. Abhishek Nayar replaced him ahead of 2026, with Ajinkya Rahane continuing as captain after taking over from Shreyas Iyer.',
    factCheck: 'Gautam Gambhir was the 2024 mentor, not the head coach — a distinction often blurred when discussing that title win.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The least expensive of the eight franchises sold in 2008 — bought by an emerging-media company for US$67 million — won the inaugural tournament that same year. Eighteen seasons later, in May 2026, it was sold to a consortium led by an Indian steel magnate and a vaccine businessman for a record sum, with the original owner retaining a minority stake. Identify the franchise, the two lead buyers and the 2026 valuation.',
    a: ['rajasthan royals', 'lakshmi mittal', 'adar poonawalla', '1.65 billion'],
    fact: 'Rajasthan Royals; Lakshmi Mittal and Adar Poonawalla; US$1.',
    why: 'Emerging Media bought the Jaipur franchise for $67 million in 2008, the lowest of the eight bids, and Shane Warne led it to the first IPL title. In May 2026 a consortium gave Lakshmi Mittal 75 per cent and Adar Poonawalla 18 per cent, with Manoj Badale retaining 7 per cent.',
    factCheck: 'The $1.65 billion valuation was roughly 25 times the franchise\'s original 2008 purchase price — one of the largest appreciations in global sport.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In March 2026, reports emerged that an American consortium featuring a billionaire investor, a retail heir and a prominent American sports family had agreed to buy a founding IPL franchise for US$1.63 billion. The transaction collapsed, and two months later a different consortium completed the purchase at a slightly higher price. Name the three members of the failed consortium and the franchise they hoped to buy.',
    a: ['kal somani', 'rob walton', 'hamp family', 'rajasthan royals'],
    fact: 'Kal Somani, Rob Walton and the Hamp family; Rajasthan Royals.',
    why: 'The $1.63 billion bid led by Kal Somani, with Rob Walton and the Hamp family, was reported in March 2026 but did not complete. In May 2026, the Lakshmi Mittal–Adar Poonawalla group bought Rajasthan Royals for $1.65 billion.',
    factCheck: 'Rob Walton is a member of the Walmart-owning family and had previously been involved in American sports ownership, making the proposed deal one of the most high-profile cross-continental approaches to an IPL franchise.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2026 league stage introduced a grouping principle that had not been used in the immediately preceding season: teams were allocated to two groups according to how many championships they had won. This placed the two five-time winners in opposite groups and reversed the 2025 pattern of playing group rivals twice and cross-group opponents once. What was the seeding criterion, and which two clubs were the five-time champions?',
    a: ['number of titles won', 'chennai super kings', 'mumbai indians'],
    fact: 'Seeding was by number of IPL titles won; the two five-time champions were Chennai Super Kings and Mumbai Indians.',
    why: 'Chennai, with five titles, was placed in Group A and Mumbai, also with five, in Group B. In 2026 each side played its group opponents once and teams in the other group twice — the opposite of the 2025 scheduling formula.',
    factCheck: 'The seeding meant the two most decorated franchises could meet twice in the league stage, as happened when Mumbai faced Chennai twice in 2026.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The venue with the largest seating capacity in world cricket staged its fourth IPL decider in 2026. Three of its earlier finals came in consecutive even-numbered years at the start of the previous decade and in the middle of it, while the fourth was moved there after a suspension disrupted the original plan. Name the stadium and the three years of its previous finals.',
    a: ['narendra modi stadium', '2022', '2023', '2025'],
    fact: 'Narendra Modi Stadium, Ahmedabad; previous finals in 2022, 2023 and 2025.',
    why: 'The stadium hosted the 2022 and 2023 finals, then the rescheduled 2025 decider after the original Eden Gardens date was abandoned, and finally the 2026 decider — its fourth in five seasons.',
    factCheck: 'The 2025 final had been slated for Kolkata\'s Eden Gardens on 25 May before the league was suspended on 9 May and moved to Ahmedabad.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2026 season reshuffled the map of secondary home venues: a central Indian city became the occasional home of the defending champions, an already established Punjab venue gained additional matches, and an Assam stadium continued to host a Rajasthan franchise. Meanwhile, a coastal Andhra city lost its status as Delhi\'s second home. Name the three secondary venues and the city that was dropped.',
    a: ['- rcb\'s new venue: raipur - punjab\'s secondary venue: mullanpur - rajasthan\'s secondary venue: guwahati - dropped venue: visakhapatnam', 'rcb', 'raipur', 'punjab', 'mullanpur', 'rajasthan', 'guwahati', 'dropped', 'visakhapatnam'],
    fact: '- RCB\'s new venue: Raipur - Punjab\'s secondary venue: Mullanpur - Rajasthan\'s secondary venue: Guwahati - Dropped venue: Visakhapatnam.',
    why: 'Raipur\'s Shaheed Veer Narayan Singh Stadium hosted two Bengaluru home games in 2026, Mullanpur and Guwahati continued as Punjab and Rajasthan outposts, and Visakhapatnam was removed from Delhi\'s itinerary.',
    factCheck: 'Raipur had earlier served as a secondary home for Delhi Daredevils until 2016, so the 2026 move returned the venue to the IPL after a long gap. ---',
    parts: [
      {
        label: 'RCB\'s new venue',
        answers: ['raipur']
      },
      {
        label: 'Punjab\'s secondary venue',
        answers: ['mullanpur']
      },
      {
        label: 'Rajasthan\'s secondary venue',
        answers: ['guwahati']
      },
      {
        label: 'Dropped venue',
        answers: ['visakhapatnam']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2023 a Bengaluru franchise paid a record amount to buy a team in the fledgling women\'s competition, at the time the highest bid for any franchise in that league. Three years later, the same organisation achieved a unique double: its men\'s and women\'s sides both won their respective titles in the same calendar year. Name the organisation, the 2023 price, the year and the women\'s competition.',
    a: ['royal challengers bengaluru', '901 crore', '2023', 'women\'s premier league'],
    fact: 'Royal Challengers Bengaluru; ₹901 crore; 2023; Women\'s Premier League.',
    why: 'RCB acquired its WPL franchise in the 2023 auction for ₹901 crore (about US$110 million). In 2026, after the men won the IPL, the women\'s side also lifted the WPL trophy, making RCB the first organisation to win both in one year.',
    factCheck: 'The men\'s team had won its first IPL title only in 2025, meaning the double came in the very season the men successfully defended that title.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A wicketkeeper who had captained Delhi for six seasons became the most expensive player in IPL history when a Lucknow franchise bought him at the 2025 mega auction. He was immediately appointed captain, a role he retained for the following season even as the franchise struggled in the middle of the table. Name the player and the franchise, and state the price.',
    a: ['rishabh pant', 'lucknow super giants', '27 crore'],
    fact: 'Rishabh Pant; Lucknow Super Giants; ₹27 crore.',
    why: 'Pant was bought for ₹27 crore at Jeddah in November 2024, breaking Shreyas Iyer\'s ₹26.75 crore record from the same auction. He led Lucknow in both 2025 and 2026.',
    factCheck: 'Lucknow had finished seventh in 2024 and remained in the lower half in 2025, making Pant\'s record salary a focal point of debate about value in the mega-auction era.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A defending champion from 2016 appointed an Australian Test captain as its leader, but he was unavailable for the opening seven matches of the 2026 season, forcing a young wicketkeeper to stand in. The franchise\'s New Zealand head coach stayed in charge across both 2025 and 2026, and the team finished third on the table in the latter year. Name the captain, the stand-in and the coach.',
    a: ['pat cummins', 'ishan kishan', 'daniel vettori', 'sunrisers hyderabad'],
    fact: 'Pat Cummins; Ishan Kishan; Daniel Vettori.',
    why: 'Cummins led Sunrisers Hyderabad in 2025 and was named captain for 2026, but Kishan filled in for the first seven matches. Vettori was head coach in both campaigns; SRH ended 2026 third with 18 points before losing the Eliminator.',
    factCheck: 'Kishan had been bought by Mumbai for ₹15.25 crore in 2022, making his temporary captaincy of a rival franchise a notable subplot of the 2026 season.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2008 champions changed head coach between 2025 and 2026, replacing a former India captain and long-time mentor with a Sri Lankan who had previously guided the same franchise to a final in 2022. They also changed captain, moving from a Kerala wicketkeeper to an Assam-born all-rounder, with the Mumbai-born opener standing in for one match. Name the two coaches and the two captains in order.',
    a: ['rahul dravid', 'kumar sangakkara', 'sanju samson', 'riyan parag'],
    fact: 'Rahul Dravid then Kumar Sangakkara; Sanju Samson then Riyan Parag (with Yashasvi Jaiswal standing in).',
    why: 'Dravid was Rajasthan\'s head coach in 2025, with Samson as captain. For 2026, Sangakkara returned as coach and Parag took the captaincy, leading the side to a third-place finish; Jaiswal captained once against Gujarat when Parag was unavailable.',
    factCheck: 'Sangakkara had already been head coach when Rajasthan reached the 2022 final, so the 2026 appointment was a comeback rather than a first stint.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the 2026 playoffs, the eventual champions posted the highest team total of the postseason in a qualifier staged in the foothills, then bowled out the eventual runners-up for 162. The same two sides met again in the final five days later, but that contest ended with a five-wicket chase in Ahmedabad. Name the two franchises, the venue and the qualifier score.',
    a: ['royal challengers bengaluru', 'gujarat titans', 'dharamshala', '254/5'],
    fact: 'Royal Challengers Bengaluru 254/5 beat Gujarat Titans 162 at the HPCA Stadium, Dharamshala, in Qualifier 1.',
    why: 'On 26 May 2026, RCB\'s 254/5 proved far too much for Gujarat in Dharamshala. Gujarat recovered to beat Rajasthan in Qualifier 2 and reach the final, where RCB won again.',
    factCheck: 'Dharamshala hosted Qualifier 1 while Mullanpur staged the Eliminator and Qualifier 2, splitting the 2026 playoffs across two Himalayan-region venues.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In consecutive seasons, the Fair Play Award went to two franchises that had missed the title by very different routes: one finished bottom of the table in 2025 with only four wins, while the other placed fifth in 2026 and did not make the playoffs despite having a former finalist captain. Name the two franchises and the years.',
    a: ['chennai super kings', 'punjab kings', '2025', '2026'],
    fact: 'Chennai Super Kings in 2025; Punjab Kings in 2026.',
    why: 'CSK won the 2025 Fair Play Award despite finishing tenth with eight points. Punjab Kings earned the 2026 award after a fifth-place finish with fifteen points, one spot outside the playoffs.',
    factCheck: 'The contrast is striking: the 2025 recipient had the worst league record in the tournament, while the 2026 recipient had been a finalist the previous year and was captained by Shreyas Iyer.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2026 a single franchise achieved a feat no other had managed: lifting both the men\'s Indian Premier League trophy and the women\'s equivalent title in the same calendar year. The men\'s side sealed the double by beating the runners-up by five wickets in the final at Ahmedabad. Which franchise achieved this, and which competition did its women\'s side win?',
    a: ['royal challengers bengaluru', 'wpl', 'women\'s premier league'],
    fact: 'Royal Challengers Bengaluru; the Women\'s Premier League.',
    why: 'RCB\'s women\'s team won the 2026 WPL earlier in the year, and the men\'s team completed the double with their five-wicket final win over Gujarat Titans on 31 May.',
    factCheck: 'RCB had lost three IPL finals before finally winning in 2025; the 2026 title made them back-to-back champions and the first IPL franchise with a same-year men\'s and women\'s double.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Back-to-back IPL champions are rare: only three franchises had achieved it by 2026. The first did it in 2010 and 2011, the second in 2019 and 2020, and the third in 2025 and 2026. Name all three and their title years.',
    a: ['- chennai super kings: 2010 and 2011 - mumbai indians: 2019 and 2020 - royal challengers bengaluru: 2025 and 2026', 'chennai super kings', 'mumbai indians', 'royal challengers bengaluru'],
    fact: '- Chennai Super Kings: 2010 and 2011 - Mumbai Indians: 2019 and 2020 - Royal Challengers Bengaluru: 2025 and 2026.',
    why: 'CSK were the first team to defend a title, Mumbai won consecutive titles in 2019 and 2020, and RCB joined the list with their 2025 and 2026 triumphs.',
    factCheck: 'Chennai and Mumbai also each own multiple other title pairs separated by gaps, but only these three sequences were back-to-back through 2026. ---',
    parts: [
      {
        label: 'Chennai Super Kings',
        answers: ['2010 and 2011']
      },
      {
        label: 'Mumbai Indians',
        answers: ['2019 and 2020']
      },
      {
        label: 'Royal Challengers Bengaluru',
        answers: ['2025 and 2026']
      }
    ]
  }
];;;

bank.push(...iconicQuestions);
bank.push(...historyQuestions);

window.questionBankReady = Promise.resolve(bank);

const $ = id => document.getElementById(id);
let round = [], index = 0, score = 0, streak = 0, locked = false, advanceTimer = null;
let userRoundHistory = []; // Stores answers and metadata for the post-round Study Mode

const poolStatus = $('questionPoolStatus');
if (poolStatus) {
  poolStatus.textContent = `${bank.length} IPL QUESTIONS · 2008–2026 · PROSE CASE-STUDIES`;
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
  playCue('start');
  if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; }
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

  playCue(ok ? 'correct' : 'wrong');
  $('score').textContent = String(score).padStart(2, '0');
  $('streak').textContent = `${streak} STREAK`;
  $('answer').disabled = true;
  document.querySelectorAll('#extraAnswers input').forEach(input => { input.disabled = true; });
  $('submitBtn').disabled = true;
  $('progress').style.width = `${((index + 1) / 15) * 100}%`;

  advanceTimer = setTimeout(() => {
    advanceTimer = null;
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
  playCue('finish');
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
function backToIntro() {
  if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; }
  locked = false;
  show('intro');
}
$('quizBack')?.addEventListener('click', backToIntro);
$('resultsBack')?.addEventListener('click', backToIntro);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && (
    !$('quiz').classList.contains('hidden') || !$('results').classList.contains('hidden')
  )) backToIntro();
});
$('submitBtn')?.addEventListener('click', submit);
$('answer')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') submit();
});
$('extraAnswers')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') submit();
});

const soundLabel = $('themeBtn')?.querySelector('span');
if (soundLabel) soundLabel.textContent = isSoundOn() ? 'ON' : 'OFF';
$('themeBtn')?.addEventListener('click', () => {
  const on = setSoundOn(!isSoundOn());
  if (soundLabel) soundLabel.textContent = on ? 'ON' : 'OFF';
});
