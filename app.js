import { iconicQuestions } from './iconic-moments.js';
import { historyQuestions } from './history-questions.js';
import { createRound as createQuestionRound, createStarredRound, pointsFor } from './quiz-engine.js';
import { starredQuestions } from './starred-questions.js';
import { checkAnswer } from './answer-match.js';
import { isSoundOn, setSoundOn, playCue, startTheme, stopTheme, stopAllThemes } from './sound.js';

// Curated IPL Tournament Trivia and Franchise Chronicles
const bank = [
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2008 at the Sawai Mansingh Stadium in Jaipur, a visiting Chennai Super Kings side was dismantled by a left-arm paceman operating with an unorthodox \"wrong-foot\" release (planting his right foot on the delivery crease). His devastating swing tore through the visitors\' top and lower order, producing figures of 6 for 14 in four overs—a single-innings bowling benchmark that stood unbeaten in the tournament for eleven years. Identify the bowler, his franchise, the Australian legend captaining his side, and the West Indian quick who eventually broke this record in 2019.',
    a: ['bowler: sohail tanvir', 'shane warne', 'sohail tanvir', 'mumbai indians', 'sunrisers hyderabad', 'rajasthan royals', 'alzarri joseph'],
    fact: 'Bowler: Sohail Tanvir.',
    why: 'Sohail Tanvir dismissed Parthiv Patel and Stephen Fleming off the third and fourth balls of CSK\'s innings, later removing Vidyut Sivaramakrishnan, Albie Morkel, Muttiah Muralitharan, and Makhaya Ntini to finish with 6/14. His mark stood until April 2019, when Alzarri Joseph took 6/12 on debut for Mumbai Indians.',
    factCheck: 'Tanvir claimed 22 wickets in 2008 to win the inaugural Purple Cap, remaining the only Pakistani cricketer to hold an official individual season cap in IPL history.',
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
    q: 'The first four matches of the 2008 season produced bowled, caught, leg-before-wicket, and run-out dismissals, but the wicketkeeping art of stumping did not register until Match 5 at the Wankhede Stadium. An Indian top-order batter representing Mumbai Indians charged down the wicket to a local Karnataka medium-pacer bowling for Royal Challengers Bangalore, missed a delivery outside off-stump, and was neatly stumped by a seasoned South African gloveman. Identify the batter stumped, the bowler credited with the wicket, and the wicketkeeper who effected the dismissal.',
    a: ['batter dismissed: robin uthappa (mumbai indians)', 'robin uthappa', 'mumbai indians', 'royal challengers bangalore', 'batter', 'balachandra akhil', 'mark boucher'],
    fact: 'Batter dismissed: Robin Uthappa (Mumbai Indians).',
    why: 'During Mumbai Indians\' chase of 166, Robin Uthappa advanced down the pitch in the 13th over against medium-pacer Balachandra Akhil. Beaten by the line and bounce outside off stump, he allowed Mark Boucher to collect and whip off the bails, recording the first stumping dismissal in IPL history.',
    factCheck: 'Mark Boucher kept wickets in all 14 games for Bangalore that season, finishing with 9 dismissals (8 catches, 1 stumping).',
    parts: [
      {
        label: 'Batter dismissed',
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
    q: 'In April 2008, breaching the 200-run mark in the second innings was considered virtually unattainable. At the Rajiv Gandhi International Stadium in Hyderabad, the home side rode an explosive 117 not out from an Australian middle-order star to post 214/5. In reply, the visiting underdogs completed what remained the record successful run chase in the league for six years, winning with two balls to spare thanks to an overseas captain\'s 71 and an Indian all-rounder\'s blistering 28-ball 61. Identify both franchises, the batter who scored the first-innings century in vain, and the Indian all-rounder who spearheaded the chase.',
    a: ['franchises: deccan chargers (home) and rajasthan royals (visiting)', 'yusuf pathan', 'rajasthan royals', 'deccan chargers', 'centurion', 'franchises', 'andrew symonds'],
    fact: 'Franchises: Deccan Chargers (home) and Rajasthan Royals (visiting).',
    why: 'Andrew Symonds struck the third century in IPL history (117*) to propel Deccan Chargers to 214/5. In response, Graeme Smith laid the platform with 71 off 45 balls before Yusuf Pathan reached his half-century in 21 deliveries, guiding Rajasthan Royals to 217/7 in 19.4 overs.',
    factCheck: 'Rajasthan Royals\' 217/7 stood as the highest successful chase in IPL history until May 2014, when KKR chased down 200 against KXIP in the final, and was eclipsed by RR themselves chasing 224 against PBKS at Sharjah in 2020.',
    parts: [
      {
        label: 'Franchises',
        answers: ['deccan chargers (home) and rajasthan royals (visiting)', 'rajasthan royals', 'deccan chargers']
      },
      {
        label: 'Centurion in vain',
        answers: ['andrew symonds (117* off 53 balls)', 'centurion']
      },
      {
        label: 'Indian all-rounder',
        answers: ['yusuf pathan (61 off 28 balls, 4 fours, 6 sixes)', 'yusuf pathan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Bowling six consecutive dot balls in an over is one of T20 cricket\'s toughest individual feats. The first maiden over in IPL history was registered during the tournament\'s opening weekend at the Feroz Shah Kotla in Delhi. It was delivered by a retired Australian fast-bowling legend renowned for his metronomic precision, who bowled six consecutive dot balls to an uncapped Goan opening batter representing Rajasthan Royals. Identify the bowler, his franchise, the batter kept scoreless, and the final match figures of the Australian legend.',
    a: ['bowler: glenn mcgrath', 'shane watson', 'delhi daredevils', 'glenn', 'batter', 'swapnil asnodkar'],
    fact: 'Bowler: Glenn McGrath.',
    why: 'In Match 3 of the 2008 season, Rajasthan Royals were put in to bat by Delhi Daredevils. In the third over of the innings, Glenn McGrath bowled a maiden over to opener Swapnil Asnodkar, who played six consecutive defensive and mistimed strokes without rotating the strike.',
    factCheck: 'Despite his age (38) and retirement from international cricket in 2007, Glenn McGrath finished the 2008 season as Delhi\'s most economical specialist pace bowler, taking 12 wickets in 14 matches at an economy rate of 6.61.',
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
        label: 'Batter kept scoreless',
        answers: ['swapnil asnodkar']
      },
      {
        label: 'Match figures',
        answers: ['shane watson']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2008 inaugural auction, this Australian top-order batter was completely ignored by all eight franchises before being picked up as a budget addition on a base contract ($30,000) by a northern franchise on the recommendation of coach Tom Moody. Due to state commitments in Australia, he missed his team\'s first four matches. Upon debut, he recorded five half-centuries and an unbeaten hundred against Rajasthan Royals to top the tournament run charts with 616 runs in just 11 matches, claiming the inaugural Orange Cap. Identify the cricketer and the franchise he represented.',
    a: ['shaun marsh (kings xi punjab)', 'kings xi punjab', 'shaun marsh', 'kings', 'punjab'],
    fact: 'Shaun Marsh (Kings XI Punjab).',
    why: 'Son of former Australian opener Geoff Marsh, Shaun Marsh arrived late in the 2008 season for Kings XI Punjab. In 11 innings, he scored 616 runs at an average of 68.44 and a strike rate of 139.68, beating out Gautam Gambhir (534 runs) and Sanath Jayasuriya (514 runs) despite playing three fewer games.',
    factCheck: 'Marsh\'s 2008 IPL campaign directly earned him his international debut for Australia in an ODI series against the West Indies within days of the IPL final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Due to security arrangements surrounding India\'s general elections, the central government expressed an inability to provide paramilitary protection for matches across two editions in the league\'s first seven years. In the first instance, the entire 59-match competition was relocated overseas within a preparation window of just three weeks. In the second instance, the tournament\'s first 20 matches were staged in a Middle Eastern federation before returning to India. Identify the nation that hosted the 2009 edition, the venue of the 2009 final, and the three stadiums utilized during the foreign leg of the 2014 season.',
    a: ['2009 host nation: south africa', 'dubai', 'abu dhabi', 'sharjah', 'wanderers', 'johannesburg', 'dubai international', 'sheikh zayed', 'sharjah cricket', 'host'],
    fact: '2009 Host nation: South Africa.',
    why: 'In March 2009, Lalit Modi moved the entire 59-match season to South Africa across eight venues, culminating in Deccan Chargers defeating RCB by 6 runs at the Wanderers. In 2014, the first phase (20 matches) was staged across Abu Dhabi, Dubai, and Sharjah before returning to India on May 2, 2014.',
    factCheck: 'The 2009 relocation was executed in roughly 21 days between the BCCI\'s official overseas announcement on March 24, 2009, and the opening match at Newlands on April 18.',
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
    q: 'When unveiled in South Africa in 2009 under the name \"Tactical Timeout,\" the rule mandated an extended mid-innings commercial pause that drew public criticism from captains and broadcasters for disrupting momentum and prolonging match durations. Ahead of the 2010 season, the IPL Governing Council completely redesigned the rule, establishing the duration and allocation framework that remains in place today. Reconstruct the original 2009 timeout format (its duration and timing) and state the revised structure introduced in 2010.',
    a: ['original 2009 format: a single mandatory 7', 'original', 'tactical timeout', 'revised', 'two', 'strategic timeouts', 'one'],
    fact: 'Original 2009 format: A single mandatory 7.',
    why: 'Captains complained that the 7.5-minute pause cooled down bowlers and broke batting rhythm. Splitting it into two 2.5-minute windows returned tactical agency to both the fielding and batting sides.',
    factCheck: 'Failure to call a Strategic Timeout within the designated mandatory over windows results in the on-field umpires automatically enforcing the timeout at the end of the 9th and 16th overs respectively.',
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
    q: 'Between 2010 and 2016, this explosive Sri Lankan left-handed batter and right-arm medium-fast bowler represented six different IPL franchises across seven seasons, never spending more than two consecutive seasons at any single side. His sequence took him from Chennai Super Kings (2010) to Kochi Tuskers Kerala (2011), Mumbai Indians (2012), Sunrisers Hyderabad in their debut 2013 campaign, Kings XI Punjab (2014–2015), and Rising Pune Supergiants (2016). Identify this Colombo-born all-rounder.',
    a: ['thisara perera'],
    fact: 'Thisara Perera.',
    why: 'Perera\'s rapid rotation across six franchises (CSK, KTK, MI, SRH, KXIP, RPS) exemplifies the high turnover of overseas utility all-rounders during the IPL\'s expansion decade.',
    factCheck: 'Perera\'s finest individual IPL campaign came with Sunrisers Hyderabad in 2013, taking 19 wickets and scoring 233 runs to help the newly founded franchise reach the playoffs in their debut season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While franchise mobility defines modern T20 cricket, one cricketer stands completely alone in tournament history: he is the only player to have represented the exact same franchise in every single edition from the inaugural 2008 season through the 2024 season without ever entering the auction pool, being traded, or wearing another team\'s jersey. Drafted from the Under-19 catchment pool in 2008 for $30,000, he captained the side for nine seasons (2013–2021) and became the tournament\'s all-time leading run-scorer. Identify this batter.',
    a: ['virat kohli (royal challengers bangalore / royal challengers bengaluru)', 'virat kohli', 'royal challengers bangalore', 'royal challengers bengaluru'],
    fact: 'Virat Kohli (Royal Challengers Bangalore / Royal Challengers Bengaluru).',
    why: 'RCB selected Virat Kohli in the post-U19 World Cup youth draft in March 2008. While other 2008 stalwarts like MS Dhoni represented multiple teams (due to CSK\'s 2016–17 suspension), Kohli remained exclusively with RCB across all editions, winning Orange Caps in 2016 (973 runs) and 2024 (741 runs).',
    factCheck: 'Delhi Daredevils held the first pick in the 2008 U-19 draft but selected left-arm seamer Pradeep Sangwan instead, allowing RCB to secure Kohli with the very next pick.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Scouted by Mumbai Indians in 2015 and acquired for his base price of ₹10 lakh, this Baroda all-rounder became a pillar of Mumbai\'s middle order, winning four championships (2015, 2017, 2019, 2020). Released ahead of the 2022 mega-auction, he was drafted by an expansion franchise, appointed captain, and led them to the title in their debut 2022 season followed by the 2023 final. In November 2023, he orchestrated an unprecedented all-cash ₹15 crore trade back to Mumbai Indians, replacing five-time winning captain Rohit Sharma. Identify this cricketer.',
    a: ['hardik pandya'],
    fact: 'Hardik Pandya.',
    why: 'Hardik Pandya\'s transfer from Gujarat Titans back to Mumbai Indians in late 2023 was the first instance in IPL history of a championship-winning franchise captain being traded to another team.',
    factCheck: 'Under Hardik\'s leadership in 2022, Gujarat Titans became only the second team in IPL history (after Rajasthan Royals in 2008) to win the championship in their inaugural season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'This Australian left-handed opener began his IPL career in 2009 with Delhi Daredevils before moving to Sunrisers Hyderabad in 2014. At SRH, he captained the franchise to their maiden championship in 2016 (scoring 848 runs) and became the only player in IPL history to win three Orange Caps (2015, 2017, and 2019). Following an acrimonious fallout with SRH management in 2021 where he was stripped of the captaincy and dropped from the squad, he returned to Delhi Capitals from 2022 to 2024. Identify this cricketer.',
    a: ['david warner'],
    fact: 'David Warner.',
    why: 'Warner amassed 6,565 runs at an average of 40.52 across his career, recording an all-time tournament record 62 half-centuries.',
    factCheck: 'Despite missing the entire 2018 season due to Cricket Australia\'s one-year ban, Warner returned in 2019 to win the Orange Cap in just 12 matches (692 runs) before leaving early for World Cup duty.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Emerging as MS Dhoni\'s premier powerplay spinner at Chennai Super Kings (2009–2015, winning titles in 2010 and 2011), this Tamil Nadu carrom-ball specialist represented Rising Pune Supergiant in 2016 before missing 2017 with injury. Bought for ₹7.6 crore by Kings XI Punjab and named captain for 2018–2019, his non-striker run-out of Jos Buttler sparked global MCC law revisions. He later represented Delhi Capitals (2020–2021) and Rajasthan Royals (2022–2024), where he became the first batter in IPL history to be tactically retired out. Identify this bowler.',
    a: ['ravichandran ashwin'],
    fact: 'Ravichandran Ashwin.',
    why: 'Ashwin claimed over 180 IPL wickets while pioneering tactical innovations from powerplay off-spin to batting at No. 3 and retiring himself out against Lucknow Super Giants in 2022.',
    factCheck: 'In the 2011 final against RCB, Dhoni tossed the new ball to Ashwin in the first over of the chase; on the fourth ball, Ashwin had Chris Gayle caught behind for a duck.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Bought by Deccan Chargers as an uncapped 20-year-old for $750,000 at the 2008 auction, this Mumbai batter won the 2009 Emerging Player award and claimed a hat-trick against Mumbai Indians at Centurion on his way to lifting the 2009 title. Purchased by Mumbai Indians for $2 million in 2011 and appointed captain midway through the 2013 season after Ricky Ponting stepped down, he led the franchise to five championships (2013, 2015, 2017, 2019, 2020). Identify this batting icon.',
    a: ['rohit sharma'],
    fact: 'Rohit Sharma.',
    why: 'Rohit Sharma won six IPL championship medals across his career (one with Deccan Chargers in 2009, and five as captain of Mumbai Indians), never losing an IPL final as skipper.',
    factCheck: 'Rohit\'s hat-trick for Deccan Chargers against Mumbai Indians on May 6, 2009, saw him dismiss Abhishek Nayar, Harbhajan Singh, and JP Duminy to finish with figures of 4 for 6 in two overs of off-spin.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2008 and 2010, this West Indian left-handed opener endured an unconvincing, injury-interrupted stint with Kolkata Knight Riders (463 runs in 16 matches) and went completely unsold at the 2011 mega-auction. Four games into the 2011 season, Royal Challengers Bangalore signed him as an injury replacement for Australian fast bowler Dirk Nannes. He hit a century on debut against his former team KKR, won back-to-back Orange Caps in 2011 and 2012, smashed 175* in 2013, and concluded his IPL career with Kings XI Punjab (2018–2021). Identify this Jamaican titan.',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle hit an all-time tournament record 357 sixes across his IPL career and registered six centuries, including the fastest hundred in world cricket (30 balls vs Pune Warriors India in 2013).',
    factCheck: 'Gayle won the Orange Cap in 2011 (608 runs) despite missing RCB\'s first five matches of the season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Having claimed the very first wicket in IPL history during the 2008 curtain-raiser for Royal Challengers Bangalore, this Indian left-arm pace spearhead became the centerpiece of the league\'s first major direct player trade ahead of the 2009 season, swapped to Mumbai Indians in exchange for batter Robin Uthappa. He later returned to RCB (2011–2013), moved back to Mumbai (2014), and concluded his playing career as captain and bowling mentor of Delhi Daredevils (2015–2017). Identify this reverse-swing maestro.',
    a: ['zaheer khan'],
    fact: 'Zaheer Khan.',
    why: 'Zaheer Khan took 102 wickets in 100 IPL matches. His 2009 player-for-player trade between RCB and Mumbai Indians for Robin Uthappa was the first landmark direct swap in IPL history.',
    factCheck: 'In 2017, at age 38, Zaheer captained Delhi Daredevils and claimed his 100th IPL wicket during a league match against Rising Pune Supergiant.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Signed by Kolkata Knight Riders at the 2012 auction for $700,000 after bamboozling batters in the Champions League T20 for Trinidad & Tobago, this mystery spinner never represented another IPL franchise across his career. He played pivotal roles in all three of KKR\'s championship victories (2012, 2014, 2024) and became the only cricketer in IPL history to win three Most Valuable Player / Player of the Tournament awards (2012, 2018, and 2024). Identify this franchise legend.',
    a: ['sunil narine'],
    fact: 'Sunil Narine.',
    why: 'Sunil Narine claimed 180 wickets and scored over 1,500 runs exclusively for KKR, winning his third MVP crown in 2024 after scoring 488 runs (at a strike rate of 180.74) and taking 17 wickets.',
    factCheck: 'In 2018, KKR promoted Narine to open the batting full-time; he scored 357 runs at a strike rate of 189.89 and took 17 wickets to win his second MVP title.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Signed for $125,000 by Rajasthan Royals in 2008, this Australian all-rounder won the inaugural Player of the Tournament award and repeated the feat in 2013 with a second MVP trophy. Following Rajasthan\'s suspension, he represented Royal Challengers Bangalore (2016–2017) before joining Chennai Super Kings in 2018—where he scored an unbeaten 117 in the 2018 final against SRH and batted with a heavily bleeding knee to score 80 in the 2019 final against Mumbai Indians. Identify this all-rounder.',
    a: ['shane watson'],
    fact: 'Shane Watson.',
    why: 'Watson scored 3,874 runs and took 92 wickets in 145 matches, remaining the only player in IPL history to score a century in a championship final while successfully chasing (117* off 57 balls in 2018).',
    factCheck: 'During the 2019 final, Watson suffered a deep cut on his left knee while diving for a run early in his innings; he continued batting without medical attention, requiring six stitches immediately after the match.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2013 and 2019, Mumbai Indians won four titles strictly in odd-numbered calendar years (2013, 2015, 2017, and 2019). However, in the 2020 edition, staged behind closed doors in the United Arab Emirates due to the COVID-19 pandemic, Mumbai decisively broke the odd-year pattern by dominating the league and defeating a first-time finalist in Dubai to achieve back-to-back championships. Identify the defeated finalist in the 2020 final and the Mumbai captain who top-scored in the chase.',
    a: ['defeated finalist: delhi capitals', 'rohit sharma', 'delhi capitals', 'defeated'],
    fact: 'Defeated finalist: Delhi Capitals.',
    why: 'Mumbai Indians defeated Delhi Capitals by 5 wickets in Dubai on November 10, 2020, becoming only the second franchise in IPL history (after CSK in 2010–2011) to successfully defend their championship.',
    factCheck: 'Mumbai Indians faced Delhi Capitals four times in the 2020 season (two league matches, Qualifier 1, and the Final) and defeated them in all four encounters.',
    parts: [
      {
        label: 'Defeated finalist',
        answers: ['delhi capitals']
      },
      {
        label: 'Captain',
        answers: ['rohit sharma (68 off 51 balls)', 'rohit sharma']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2018, Chennai Super Kings made an emotional return to their home ground after serving a two-year suspension, winning their opener against KKR. However, intense political demonstrations outside the stadium over the Cauvery water-sharing dispute—during which shoes were hurled onto the outfield near Ravindra Jadeja and Faf du Plessis—forced the league to relocate Chennai\'s remaining six home fixtures 1,200 km away to a city in Maharashtra. Identify the stadium and city that served as CSK\'s adopted home fortress for the remainder of their 2018 championship run.',
    a: ['maharashtra cricket association (mca) stadium, pune', 'maharashtra cricket association', 'stadium', 'pune'],
    fact: 'Maharashtra Cricket Association (MCA) Stadium, Pune.',
    why: 'With Chennai Police unable to guarantee security inside Chepauk, CSK relocated their home base to Pune\'s MCA Stadium—the former home ground of Rising Pune Supergiant, where MS Dhoni had played in 2016 and 2017.',
    factCheck: 'CSK won 5 of their 6 adopted home matches in Pune on their way to lifting the 2018 championship at the Wankhede Stadium.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2009, this Hyderabad-based franchise pulled off a historic turnaround, winning the championship in South Africa under Adam Gilchrist after finishing dead last in 2008. However, severe financial insolvency and defaults on auction bank guarantees forced the BCCI to terminate the franchise agreement in October 2012, subsequently auctioning the Hyderabad rights to Sun TV Network to create an entirely new entity for 2013. Identify the terminated 2009 championship franchise and its 2013 successor.',
    a: ['terminated franchise: deccan chargers (owned by deccan chronicle holdings)', 'sunrisers hyderabad', 'deccan chargers', 'terminated', 'deccan chronicle holdings', 'sun', 'network'],
    fact: 'Terminated franchise: Deccan Chargers (owned by Deccan Chronicle Holdings).',
    why: 'After Deccan Chronicle Holdings failed to furnish a ₹100 crore bank guarantee, the BCCI terminated Deccan Chargers and sold the Hyderabad rights to Sun TV Network for ₹85.05 crore per year.',
    factCheck: 'Although Sunrisers Hyderabad retained 20 players from the 2012 Deccan Chargers squad (including Dale Steyn, Kumar Sangakkara, and Shikhar Dhawan), the IPL treats DC and SRH as legally and statistically separate franchises.',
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
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For fourteen years, Shane Warne\'s 2008 Rajasthan Royals stood as the only franchise to win the championship in its inaugural season. In 2022, an expansion franchise based in Ahmedabad matched this feat. Led by a newly appointed rookie captain and a former Indian left-arm fast bowler as head coach, they topped the table with 20 points and defeated Rajasthan Royals in the final before 101,566 spectators. Identify this franchise, its championship captain, and its head coach.',
    a: ['franchise: gujarat titans', 'hardik pandya', 'ashish nehra', 'gujarat titans', 'head coach'],
    fact: 'Franchise: Gujarat Titans.',
    why: 'Hardik Pandya delivered a Player of the Match performance in the final (3/17 and 34 off 30 balls), while Ashish Nehra became the first Indian head coach in IPL history to win the championship.',
    factCheck: 'Gujarat Titans nearly defended their crown in 2023, finishing as runners-up to Chennai Super Kings off the final ball of a rain-affected reserve-day final.',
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
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Founded in 2008 by a consortium including Preity Zinta, Ness Wadia, Mohit Burman, and Karan Paul, this northern franchise reached its first championship final in 2014 under Australian captain George Bailey. In February 2021, seeking a psychological reset after six consecutive seasons outside the playoffs, the franchise dropped the Roman numeral from its name and unveiled a lion-faced crest. Identify their original name and their rebranded name.',
    a: ['original name: kings xi punjab (kxip)', 'kings xi punjab', 'kxip', 'punjab kings', 'pbks', 'original', 'kings', 'punjab', 'rebranded'],
    fact: 'Original name: Kings XI Punjab (KXIP).',
    why: 'The team dropped \"XI\" to form \"Punjab Kings\" ahead of the 2021 auction, stating a desire to represent the broader fanbase of the region rather than just the playing eleven.',
    factCheck: 'Following the 2021 rebrand, Punjab Kings endured a prolonged postseason drought before finally breaking back into the playoffs and reaching their second final in 2025.',
    parts: [
      {
        label: 'Original name',
        answers: ['kings xi punjab (kxip)', 'kings xi punjab', 'kxip']
      },
      {
        label: 'Rebranded name',
        answers: ['punjab kings (pbks)', 'punjab kings', 'pbks']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the two-year judicial suspension of Chennai Super Kings and Rajasthan Royals (2016–2017), two interim franchises joined the competition. While Rising Pune Supergiant operated from Maharashtra, an interim franchise based in Gujarat was purchased by mobile handset manufacturer Intex Technologies. Headquartered in Rajkot and captained by Suresh Raina, they topped the regular-season points table in their debut 2016 campaign. Identify this franchise and its primary home stadium.',
    a: ['gujarat lions — saurashtra cricket association stadium (now niranjan shah stadium), rajkot', 'gujarat lions', 'saurashtra cricket association stadium', 'niranjan shah stadium', 'rajkot'],
    fact: 'Gujarat Lions — Saurashtra Cricket Association Stadium (now Niranjan Shah Stadium), Rajkot.',
    why: 'Coached by Brad Hodge and featuring former CSK stalwarts Suresh Raina, Dwayne Bravo, Brendon McCullum, and Ravindra Jadeja, Gujarat Lions reached Qualifier 2 in 2016 before falling to Sunrisers Hyderabad.',
    factCheck: 'Gujarat Lions and Rising Pune Supergiant ceased operations immediately after the 2017 season when CSK and RR returned from suspension.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the early editions of the IPL, Chennai Super Kings were owned directly by The India Cements Limited, creating severe governance controversy because Managing Director N. Srinivasan simultaneously served as President of the BCCI. Following a Supreme Court ruling on conflicts of interest, India Cements spun off the franchise into a standalone corporate entity in February 2015, transferring shares directly to its stockholders. Identify the official name of this standalone corporate entity.',
    a: ['chennai super kings cricket limited (cskcl)', 'chennai super kings', 'chennai super kings cricket limited'],
    fact: 'Chennai Super Kings Cricket Limited (CSKCL).',
    why: 'To separate BCCI governance from franchise ownership and insulate the cricket team from India Cements\' core manufacturing liabilities, CSKCL was incorporated as a dedicated sports management company.',
    factCheck: 'CSKCL shares trade actively in the Indian unlisted market, making CSK India\'s first sports franchise to achieve an unofficial unlisted valuation exceeding $1 billion.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the opening weeks of the 2024 season, Delhi Capitals could not host matches at their primary home ground, the Arun Jaitley Stadium, because the square required restorative maintenance immediately after hosting eleven fixtures of the Women\'s Premier League (WPL), including the WPL final. Consequently, Delhi adopted a coastal city in Andhra Pradesh as their temporary home venue for fixtures against CSK and KKR. Identify the city and the stadium.',
    a: ['visakhapatnam (vizag) — dr', 'visakhapatnam', 'vizag', 'rajasekhara reddy', 'cricket stadium'],
    fact: 'Visakhapatnam (Vizag) — Dr.',
    why: 'Delhi played two home fixtures in Vizag in late March and early April 2024: defeating Chennai Super Kings by 20 runs and losing to Kolkata Knight Riders after KKR posted 272/7.',
    factCheck: 'Vizag had previously served as a secondary home venue for Deccan Chargers in 2012 and Sunrisers Hyderabad in 2015.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Under the IPL playoff format introduced in 2011, finishing in the top two grants a double chance via Qualifier 1, whereas teams finishing third or fourth must win three consecutive sudden-death knockout games to lift the trophy. Across the league\'s history, only one franchise has ever won the championship after finishing outside the top two and surviving the three-match gauntlet through the Eliminator, Qualifier 2, and the Final. Identify the franchise, the season, and its captain.',
    a: ['sunrisers hyderabad — 2016 — david warner', 'david warner', 'sunrisers hyderabad'],
    fact: 'Sunrisers Hyderabad — 2016 — David Warner.',
    why: 'Finishing third in 2016, SRH defeated KKR by 22 runs in the Eliminator, beat Gujarat Lions by 4 wickets in Qualifier 2 (Warner 93*), and defeated RCB by 8 runs in the Bengaluru final.',
    factCheck: 'SRH were coached by Tom Moody, with V.V.S. Laxman serving as mentor and Muttiah Muralitharan as bowling coach.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The inaugural 2008 season witnessed an underdog triumph orchestrated by two Australian cricketers whose roles at the same franchise were complementary yet distinct. One, a retired leg-spin wizard, served as the charismatic coach-captain who led an unheralded squad to the trophy; the other, an explosive seam-bowling all-rounder returning from chronic injuries, batted at No. 3 and bowled first-change, scoring 472 runs and taking 17 wickets to win the inaugural Player of the Tournament award. Identify both cricketers and their franchise.',
    a: ['shane warne and shane watson (rajasthan royals)', 'shane warne', 'shane watson', 'rajasthan royals'],
    fact: 'Shane Warne and Shane Watson (Rajasthan Royals).',
    why: 'Warne served as captain-coach, while Watson won Player of the Tournament. In the 2008 final against CSK, Watson scored 28 and took 3/29, while Warne marshaled the winning single off the final ball with Sohail Tanvir.',
    factCheck: 'Warne famously nicknamed a teenage Ravindra Jadeja his \"Rockstar\" during this 2008 campaign.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['shane warne']
      },
      {
        label: 'ANSWER 2',
        answers: ['shane watson']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2014 and 2017, Kolkata Knight Riders dominated the powerplay courtesy of an all-Indian opening partnership. One was a fierce Delhi southpaw who captained the franchise to titles in 2012 and 2014; the other was a Karnataka wicketkeeper-batter transferred from Pune Warriors India in 2014 who won the Orange Cap that season with 660 runs (scoring 40 or more in ten consecutive innings). Identify both batters.',
    a: ['gautam gambhir and robin uthappa', 'gautam gambhir', 'robin uthappa'],
    fact: 'Gautam Gambhir and Robin Uthappa.',
    why: 'Gambhir and Uthappa shared 1,849 partnership runs for KKR across 53 innings. Uthappa\'s streak of ten consecutive 40+ scores propelled KKR on a nine-match winning streak to lift the 2014 trophy.',
    factCheck: 'Uthappa\'s 2014 Orange Cap (660 runs) made him only the second Indian player in IPL history (after Sachin Tendulkar in 2010) to top the season run charts.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['gautam gambhir']
      },
      {
        label: 'ANSWER 2',
        answers: ['robin uthappa']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In March 2008, India\'s Under-19 team won the ICC U-19 World Cup in Kuala Lumpur. Three core members of that squad immediately entered the inaugural 2008 IPL season across three different franchises: one was the tournament-winning captain drafted by RCB; the second was a left-arm spin-bowling all-rounder signed by Rajasthan Royals; and the third was a nimble top-order batter signed by Mumbai Indians before moving to RCB in 2009, where he became the first Indian to score an IPL century. Identify all three players in order.',
    a: ['virat kohli, ravindra jadeja, and manish pandey', 'virat kohli', 'ravindra jadeja', 'manish pandey'],
    fact: 'Virat Kohli, Ravindra Jadeja, and Manish Pandey.',
    why: 'Kohli captained the 2008 U-19 World Cup team and joined RCB; Jadeja was vice-captain and won the 2008 IPL with RR; Pandey opened in the U-19 World Cup, debuted for MI in 2008, and scored his historic century for RCB in 2009.',
    factCheck: 'All three later appeared in IPL finals: Jadeja won titles with RR (2008) and CSK (2018, 2021, 2023); Pandey won with KKR (2014, 2024); Kohli captained RCB in the 2016 final.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['virat kohli']
      },
      {
        label: 'ANSWER 2',
        answers: ['ravindra jadeja']
      },
      {
        label: 'ANSWER 3',
        answers: ['and manish pandey', 'manish pandey']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2010 and 2019, Mumbai Indians\' golden era was anchored by a destructive lower-order West Indian all-rounder and a toe-crushing Sri Lankan slinger who formed the offensive and defensive pillars of their XI. Both played decisive roles in Mumbai\'s 2013 and 2015 championship victories at Eden Gardens against Chennai Super Kings—including the 2013 final, where the West Indian struck 60* off 32 balls after MI slumped to 52/4, and the Sri Lankan bowled Michael Hussey and Suresh Raina in the very first over of the chase. Identify both cricketers.',
    a: ['kieron pollard and lasith malinga', 'lasith malinga', 'kieron pollard'],
    fact: 'Kieron Pollard and Lasith Malinga.',
    why: 'Pollard (189 matches, 3,412 runs) and Malinga (122 matches, 170 wickets) won four IPL titles together on the field (2013, 2015, 2017, 2019).',
    factCheck: 'In the 2019 final against CSK, Pollard top-scored for MI with 41* off 25 balls, and Malinga trapped Shardul Thakur LBW off the final ball of the match to seal a 1-run win.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['kieron pollard']
      },
      {
        label: 'ANSWER 2',
        answers: ['lasith malinga']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2014 season saw Kings XI Punjab top the league table and reach their first championship final, spearheaded by an overseas-and-domestic batting trio: an Australian reverse-sweeping all-rounder named tournament MVP (552 runs at a strike rate of 187.75); a South African left-handed finisher who scored 446 runs at an average of 44.60; and a veteran Indian opener who blasted 122 off 58 balls against CSK in Qualifier 2 at the Wankhede Stadium. Identify all three batters.',
    a: ['glenn maxwell, david miller, and virender sehwag', 'glenn maxwell', 'david miller', 'virender sehwag'],
    fact: 'Glenn Maxwell, David Miller, and Virender Sehwag.',
    why: 'Maxwell dominated the UAE leg with scores of 95, 89, and 95; Miller anchored middle-order chases; and Sehwag\'s 122 in Qualifier 2 dismantled CSK\'s bowling attack.',
    factCheck: 'In 2014, Kings XI Punjab chased down totals exceeding 200 twice against Chennai Super Kings in the regular league stage before beating them a third time in Qualifier 2.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['glenn maxwell']
      },
      {
        label: 'ANSWER 2',
        answers: ['david miller']
      },
      {
        label: 'ANSWER 3',
        answers: ['and virender sehwag']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2017 at the M. Chinnaswamy Stadium, two of the Caribbean\'s greatest modern T20 icons faced off in contrasting roles. One, representing RCB, was the tournament\'s all-time leading six-hitter; the other, representing KKR, was a premier mystery spinner who had been unexpectedly promoted to open the batting. In that contest, the Trinidadian spinner equaled the then-record for the fastest half-century in IPL history (15 balls) to blow away the Jamaican opener\'s RCB side inside the powerplay. Identify both West Indian cricketers.',
    a: ['chris gayle (rcb) and sunil narine (kkr)', 'chris gayle', 'sunil narine', 'rcb', 'kkr'],
    fact: 'Chris Gayle (RCB) and Sunil Narine (KKR).',
    why: 'Sunil Narine and Chris Lynn added 105 runs in the six powerplay overs for KKR—an all-time IPL powerplay scoring record—with Narine reaching fifty in 15 balls (equaling Yusuf Pathan\'s 2014 record), while Chris Gayle fell for a duck.',
    factCheck: 'Narine\'s 15-ball fifty was later surpassed by KL Rahul (14 balls in 2018), Pat Cummins (14 balls in 2022), and Yashasvi Jaiswal (13 balls in 2023).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['chris gayle']
      },
      {
        label: 'ANSWER 2',
        answers: ['sunil narine']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2016, Sunrisers Hyderabad won the championship from third place on the table by defending totals through an elite seam-bowling triumvirate: an Indian swing artist who won the Purple Cap with 23 wickets; a veteran Indian left-arm pacer who served as on-field mentor before suffering a mid-season hamstring injury; and a 20-year-old Bangladeshi left-arm sensation whose deceptive off-cutters earned him 17 wickets and the Emerging Player award. Identify all three bowlers.',
    a: ['bhuvneshwar kumar, ashish nehra, and mustafizur rahman', 'bhuvneshwar kumar', 'ashish nehra', 'mustafizur rahman'],
    fact: 'Bhuvneshwar Kumar, Ashish Nehra, and Mustafizur Rahman.',
    why: 'Bhuvneshwar (Purple Cap) and Mustafizur (Emerging Player) formed the lethal death-bowling axis of David Warner\'s SRH attack alongside Ashish Nehra\'s new-ball control.',
    factCheck: 'Bhuvneshwar Kumar defended his Purple Cap in 2017 with 26 wickets, becoming the only Indian bowler in IPL history to win back-to-back Purple Caps.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['bhuvneshwar kumar']
      },
      {
        label: 'ANSWER 2',
        answers: ['ashish nehra']
      },
      {
        label: 'ANSWER 3',
        answers: ['and mustafizur rahman']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2016, a temporary franchise based in Maharashtra debuted with India\'s most decorated white-ball captain at the helm and an Australian batting prodigy as his premier top-order overseas batter. Following a seventh-place finish, ownership stripped the Indian legend of the captaincy ahead of the 2017 season and handed the reins to the Australian. The Indian veteran accepted the demotion, guiding the team from behind the stumps to the 2017 championship final, where they fell by one run to Mumbai Indians. Identify both cricketers and the franchise.',
    a: ['ms dhoni and steve smith (rising pune supergiant)', 'ms dhoni', 'steve smith', 'rising pune supergiant', 'dhoni'],
    fact: 'MS Dhoni and Steve Smith (Rising Pune Supergiant).',
    why: 'Sanjiv Goenka\'s Rising Pune Supergiant replaced MS Dhoni with Steve Smith as captain ahead of 2017, with Dhoni playing purely as a wicketkeeper-batter and scoring a vital cameo in Qualifier 1 against MI.',
    factCheck: 'The 2017 season was the only IPL campaign between 2008 and 2023 in which MS Dhoni played an entire edition without serving as captain of his franchise.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['ms dhoni']
      },
      {
        label: 'ANSWER 2',
        answers: ['steve smith']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Between 2014 and 2019, Kolkata Knight Riders perfected a defensive choke on turning pitches at Eden Gardens anchored by an unorthodox spin duo: a Caribbean mystery spinner with a disguised knuckleball who won the 2012 and 2014 titles, and an Indian leg-spinner acquired from Kings XI Punjab in 2014 who struck the winning boundary in the 2014 final. Together, they claimed over 180 wickets combined for KKR. Identify both spinners.',
    a: ['sunil narine and piyush chawla', 'sunil narine', 'piyush chawla'],
    fact: 'Sunil Narine and Piyush Chawla.',
    why: 'Gautam Gambhir deployed Narine and Chawla in tandem through the middle overs; in 2014, Narine took 21 wickets and Chawla took 14 to seal KKR\'s second title.',
    factCheck: 'When KKR released Piyush Chawla ahead of the 2020 auction, Chennai Super Kings purchased him for ₹6.75 crore, making him the most expensive Indian player in that mini-auction.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['sunil narine']
      },
      {
        label: 'ANSWER 2',
        answers: ['piyush chawla']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Returning from a two-year suspension at the 2018 mega-auction, Chennai Super Kings were dubbed \"Dad\'s Army\" for assembling a squad with nine players over age 33. The skepticism was silenced by two veteran top-order batters who combined for over 1,150 runs: an Australian all-rounder signed for ₹4 crore who scored 555 runs (including 117* in the final), and an Indian middle-order veteran signed for ₹2.2 crore who scored 602 runs with a century against Sunrisers in Pune. Identify both batters.',
    a: ['shane watson and ambati rayudu', 'shane watson', 'ambati rayudu'],
    fact: 'Shane Watson and Ambati Rayudu.',
    why: 'Rayudu reinvented himself as an opener (602 runs, 34 sixes), while Watson struck centuries against Rajasthan Royals in Pune and Sunrisers Hyderabad in the Mumbai final.',
    factCheck: 'In the 2018 final, Shane Watson faced 10 consecutive dot balls without scoring before accelerating to reach his century in 51 deliveries.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['shane watson']
      },
      {
        label: 'ANSWER 2',
        answers: ['ambati rayudu']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In IPL fielding records, three Indian icons occupy the historical pinnacles of catches and dismissals: a captain-wicketkeeper who holds the all-time tournament record for most wicketkeeping dismissals (190+, including 42+ stumpings); a Tamil Nadu veteran ranking second on the wicketkeeping dismissal chart (174 dismissals); and an acrobatic Uttar Pradesh fielder who became the first non-wicketkeeper in IPL history to cross 100 outfield catches (finishing with 109). Identify all three players.',
    a: ['ms dhoni, dinesh karthik, and suresh raina', 'ms dhoni', 'suresh raina', 'dinesh karthik', 'dhoni'],
    fact: 'MS Dhoni, Dinesh Karthik, and Suresh Raina.',
    why: 'MS Dhoni leads all keepers with 190+ dismissals, Dinesh Karthik ranks second with 174, and Suresh Raina retired with 109 outfield catches in 205 matches.',
    factCheck: 'Virat Kohli later joined Suresh Raina in the 100-outfield-catches club during the 2023 season and surpassed Raina\'s 109-catch record in 2024.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['ms dhoni']
      },
      {
        label: 'ANSWER 2',
        answers: ['dinesh karthik']
      },
      {
        label: 'ANSWER 3',
        answers: ['and suresh raina', 'suresh raina']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In March 2019 at the Sawai Mansingh Stadium in Jaipur, controversy erupted when the captain of Kings XI Punjab ran out a set English batter at the non-striker\'s end for 69 without warning, sparking global debate over MCC Law 41.16. Three years later, at the 2022 mega-auction, Rajasthan Royals purchased the Indian off-spinner for ₹5 crore, uniting him in the same dressing room with the very English batter he had dismissed, helping carry Rajasthan to the 2022 final. Identify both cricketers.',
    a: ['ravichandran ashwin and jos buttler', 'ravichandran ashwin', 'jos buttler'],
    fact: 'Ravichandran Ashwin and Jos Buttler.',
    why: 'Ashwin\'s non-striker run-out of Buttler in 2019 became one of the tournament\'s defining flashpoints before the two became teammates at RR from 2022 to 2024, where Buttler won the 2022 Orange Cap (863 runs).',
    factCheck: 'In 2022, the MCC formally relocated the non-striker run-out from Law 41 (Unfair Play) to Law 38 (Run Out).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['ravichandran ashwin']
      },
      {
        label: 'ANSWER 2',
        answers: ['jos buttler']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For over fifteen years, only two Indian batters had scored an IPL century before turning 21 years old. One achieved the feat in 2009 at Centurion aged 19 years and 253 days (114* for RCB vs Deccan Chargers); the second achieved it at Delhi\'s Feroz Shah Kotla in May 2018 aged 20 years and 218 days (blasting 128* off 63 balls for Delhi Daredevils vs Sunrisers Hyderabad). Identify both pioneers, whose age records stood until Bihar teenager Vaibhav Sooryavanshi shattered them in 2025.',
    a: ['manish pandey and rishabh pant', 'rishabh pant', 'manish pandey'],
    fact: 'Manish Pandey and Rishabh Pant.',
    why: 'Pandey (19y 253d) and Pant (20y 218d) held the youngest Indian centurion benchmarks until 14-year-old Vaibhav Sooryavanshi struck a 35-ball century for Rajasthan Royals in 2025.',
    factCheck: 'Despite Pant\'s 128* against SRH in 2018 (taking 26 runs off Bhuvneshwar Kumar\'s final over), Delhi lost by 9 wickets after Shikhar Dhawan (92*) and Kane Williamson (83*) shared an unbroken 176-run stand.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['manish pandey']
      },
      {
        label: 'ANSWER 2',
        answers: ['rishabh pant']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2023 season, Gujarat Titans reached their second consecutive final courtesy of an unprecedented bowling pairing: an Indian seam spearhead who won the Purple Cap with 28 wickets (including a record 17 powerplay wickets), and an Afghan leg-spin wizard who claimed 27 wickets (including a hat-trick against KKR at Ahmedabad). Together, they occupied the top two positions on the tournament wicket leaderboard. Identify both bowlers.',
    a: ['mohammed shami and rashid khan', 'mohammed shami', 'rashid khan'],
    fact: 'Mohammed Shami and Rashid Khan.',
    why: 'Shami (28 wickets) and Rashid Khan (27 wickets) dominated both ends of the innings, finishing first and second on the Purple Cap leaderboard.',
    factCheck: 'GT teammate Mohit Sharma also took 27 wickets in 2023, meaning the top three wicket-takers of IPL 2023 all belonged to Gujarat Titans (Shami 28, Rashid 27, Mohit 27).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['mohammed shami']
      },
      {
        label: 'ANSWER 2',
        answers: ['rashid khan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the 2024 season, Sunrisers Hyderabad shattered T20 scoring records by posting totals of 277/3 against Mumbai Indians and 287/3 against RCB. Their historic onslaught was anchored by three batters: an Australian left-handed opener acquired for ₹6.8 crore who struck a 39-ball hundred against RCB; a 23-year-old Punjab left-hander who scored 484 runs at a strike rate of 204.22; and a South African middle-order wicketkeeper-batter who smashed 38 sixes in the tournament. Identify all three batters.',
    a: ['travis head, abhishek sharma, and heinrich klaasen', 'travis head', 'abhishek sharma', 'heinrich klaasen'],
    fact: 'Travis Head, Abhishek Sharma, and Heinrich Klaasen.',
    why: 'Head and Abhishek formed the most destructive opening partnership in IPL history, while Klaasen provided unmatched middle-order power to carry SRH to the 2024 final.',
    factCheck: 'In Hyderabad in May 2024, Travis Head (89* off 30) and Abhishek Sharma (75* off 28) chased down Lucknow Super Giants\' 166 in just 58 deliveries (9.4 overs) without losing a wicket.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['travis head']
      },
      {
        label: 'ANSWER 2',
        answers: ['abhishek sharma']
      },
      {
        label: 'ANSWER 3',
        answers: ['and heinrich klaasen']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For Sunrisers Hyderabad, the franchise\'s greatest triumphs and deepest controversies revolved around two overseas captains. In 2016, an Australian left-handed opener led the side to their maiden title, with a New Zealand master batter serving as his No. 3. In 2018, while the Australian served a one-year international ban, the Kiwi took over as captain, won the Orange Cap (735 runs), and led SRH to the final. In 2020, the Australian returned as captain, only for management to strip him of the role midway through 2021 and reappoint the New Zealander. Identify both cricketers.',
    a: ['david warner and kane williamson', 'david warner', 'kane williamson'],
    fact: 'David Warner and Kane Williamson.',
    why: 'Warner (2016 title-winning captain) and Williamson (2018 Orange Cap-winning captain) alternated leadership across SRH\'s golden era until Warner\'s acrimonious exit in 2021.',
    factCheck: 'Williamson was retained by SRH ahead of the 2022 mega-auction for ₹14 crore as captain, while Warner was released and purchased by Delhi Capitals.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['david warner']
      },
      {
        label: 'ANSWER 2',
        answers: ['kane williamson']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On June 1, 2008, at the D.Y. Patil Stadium in Navi Mumbai, the inaugural championship concluded with an Indian all-rounder delivering an unforgettable all-round performance for Rajasthan Royals against Chennai Super Kings—claiming 3 for 22 with his off-spin before smashing 56 off 39 balls to win Player of the Match as Rajasthan chased 164 off the final ball. Identify this all-rounder.',
    a: ['yusuf pathan (rajasthan royals)', 'yusuf pathan', 'rajasthan royals'],
    fact: 'Yusuf Pathan (Rajasthan Royals).',
    why: 'Yusuf Pathan removed Vidyut Sivaramakrishnan, Albie Morkel, and Suresh Raina (3/22) and scored 56 before Shane Warne and Sohail Tanvir scrambled the winning single off Lakshmipathy Balaji on the final delivery.',
    factCheck: 'Rajasthan Royals had begun the 2008 season with a 9-wicket defeat to Delhi Daredevils before winning 11 of their next 13 matches under Shane Warne.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Relocated to South Africa due to Indian general elections, the 2009 tournament concluded at the Wanderers Stadium in Johannesburg where Deccan Chargers posted 143/6. Royal Challengers Bangalore\'s captain, an Indian leg-spin legend, delivered a spell of 4 for 16 in four overs (dismissing Gilchrist, Gibbs, and Rohit) to win Player of the Match despite RCB falling 6 runs short. Identify this captain and state the unique historical distinction attached to his Player of the Match award.',
    a: ['anil kumble — he remains the only cricketer in ipl history to win the player of the match award in an ipl final while playing for the losing team', 'anil kumble'],
    fact: 'Anil Kumble — he remains the only cricketer in IPL history to win the Player of the Match award in an IPL final while playing for the losing team.',
    why: 'Kumble dismissed Adam Gilchrist for a duck in the opening over and strangled Deccan\'s batting, earning Player of the Match despite RCB finishing on 137/9.',
    factCheck: 'RP Singh won the 2009 Purple Cap (23 wickets for Deccan Chargers), while Matthew Hayden won the Orange Cap (572 runs for CSK) using the controversial \"Mongoose\" bat.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2010 final at Navi Mumbai pitted Chennai Super Kings against Mumbai Indians, who were captained by an Indian batting icon enjoying a 618-run campaign that swept both the Orange Cap and Player of the Tournament awards. Chasing 169, Mumbai faltered when they held Kieron Pollard back at No. 8; MS Dhoni placed a straight mid-off behind the bowler, where Pollard holed out to seal CSK\'s maiden championship by 22 runs. Identify the Mumbai captain and the CSK left-hander named Player of the Match in the final.',
    a: ['mumbai indians captain (orange cap): sachin tendulkar', 'sachin tendulkar', 'suresh raina', 'mumbai indians', 'mumbai indians captain', 'orange cap'],
    fact: 'Mumbai Indians Captain (Orange Cap): Sachin Tendulkar.',
    why: 'Sachin Tendulkar became the first Indian player to win the Orange Cap and Player of the Tournament. Suresh Raina anchored CSK\'s 168/5 with an unbeaten 57 and dismissed Harbhajan Singh during Mumbai\'s chase.',
    factCheck: 'CSK had won only 2 of their first 7 games in 2010 before MS Dhoni\'s final-over heroics against Irfan Pathan at Dharamshala secured their semi-final berth.',
    parts: [
      {
        label: 'Mumbai Indians Captain (Orange Cap)',
        answers: ['sachin tendulkar', 'mumbai indians']
      },
      {
        label: 'Player of the Match in final',
        answers: ['suresh raina (57* off 35 balls and 1/21)', 'suresh raina']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 2011 season expanded to ten teams and introduced the modern four-match playoff format. An overseas powerhouse who went unsold at the January auction joined Royal Challengers Bangalore as an injury replacement and won the Orange Cap with 608 runs. However, in the final at Chepauk, CSK posted 205/5 behind Murali Vijay\'s 95 before an Indian off-spinner dismissed the Jamaican giant for a three-ball duck in the opening over to seal a 58-run victory. Identify the Orange Cap winner and the off-spinner who dismissed him.',
    a: ['replacement orange cap winner: chris gayle (rcb)', 'chris gayle', 'ravichandran ashwin', 'csk', 'rcb', 'replacement orange cap'],
    fact: 'Replacement Orange Cap winner: Chris Gayle (RCB).',
    why: 'MS Dhoni opened the bowling with Ashwin in the final; on the fourth ball of the innings, Gayle edged behind to Dhoni for a duck, extinguishing RCB\'s chase.',
    factCheck: 'Lasith Malinga won the 2011 Purple Cap with 28 wickets for Mumbai Indians, then a single-season IPL record.',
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
    q: 'Chennai Super Kings entered the 2012 final at Chepauk chasing an unprecedented title three-peat after posting 190/3. Kolkata Knight Riders\' chase appeared doomed when Gautam Gambhir fell in the first over, until an unheralded Haryana wicketkeeper-batter—selected ahead of Brendon McCullum—blasted 89 off 48 balls to guide KKR to their maiden championship. Identify this Player of the Match in the final and the Trinidadian mystery spinner named Player of the Tournament in his debut season.',
    a: ['player of the match in final: manvinder bisla', 'sunil narine', 'manvinder bisla'],
    fact: 'Player of the Match in final: Manvinder Bisla.',
    why: 'Bisla shared a 136-run partnership with Jacques Kallis (69 off 49) before Manoj Tiwary hit the winning boundary off Dwayne Bravo in the final over.',
    factCheck: 'Narine\'s debut campaign economy rate of 5.47 remains one of the lowest ever recorded by a Purple Cap contender in IPL history.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Having lost five of their first six matches in 2015 to sit at the bottom of the points table, Mumbai Indians won nine of their next ten games, reached the final at Eden Gardens, and defeated Chennai Super Kings by 41 runs after posting 202/5. Identify the Mumbai captain named Player of the Match in the final for his 26-ball 50, and the KKR all-rounder named tournament MVP for his 326 runs and 11 wickets.',
    a: ['player of the match in final: rohit sharma (50 off 26 balls)', 'rohit sharma', 'andre russell', 'kolkata knight riders'],
    fact: 'Player of the Match in final: Rohit Sharma (50 off 26 balls).',
    why: 'Rohit Sharma and Lendl Simmons (68) added 119 runs for the second wicket to power MI past 200 before Mitchell McClenaghan, Lasith Malinga, and Harbhajan Singh dismantled CSK\'s chase.',
    factCheck: 'Dwayne Bravo won his second Purple Cap in 2015 with 26 wickets, becoming the only overseas bowler to win the Purple Cap twice.',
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
    q: 'The 2016 edition witnessed the highest individual run tally in T20 tournament history as Royal Challengers Bangalore\'s captain struck four centuries to amass 973 runs at an average of 81.08, sweeping both the Orange Cap and MVP awards. However, Sunrisers Hyderabad posted 208/7 in the Bengaluru final and defended it by 8 runs to win their maiden title. Identify the RCB captain, the SRH captain, and the Australian all-rounder named Player of the Match in the final.',
    a: ['rcb captain (orange cap & mvp): virat kohli', 'virat kohli', 'david warner', 'rcb', 'srh', 'orange cap', 'ben cutting'],
    fact: 'RCB Captain (Orange Cap & MVP): Virat Kohli.',
    why: 'Ben Cutting smashed 24 runs off Shane Watson\'s 20th over and dismissed Chris Gayle and KL Rahul with the ball to deny Kohli\'s RCB side.',
    factCheck: 'Bhuvneshwar Kumar won the 2016 Purple Cap (23 wickets) and Mustafizur Rahman won Emerging Player (17 wickets), making SRH the first team to sweep both primary bowling honors alongside the title.',
    parts: [
      {
        label: 'RCB Captain (Orange Cap & MVP)',
        answers: ['virat kohli', 'rcb']
      },
      {
        label: 'SRH Captain',
        answers: ['david warner (848 runs)', 'david warner', 'srh']
      },
      {
        label: 'Player of the Match in final',
        answers: ['ben cutting (39* off 15 balls and 2/35)']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Returning from a two-year suspension, Chennai Super Kings faced Sunrisers Hyderabad in the 2018 final at the Wankhede Stadium. Sunrisers posted 178/6 behind a remarkable season from their stand-in skipper who won the Orange Cap with 735 runs. In reply, CSK\'s Australian opener overcame 10 consecutive dot balls at the start of his innings to blast 117* off 57 balls, sealing an 8-wicket victory. Identify the final centurion and the Orange Cap winner.',
    a: ['final centurion: shane watson (csk)', 'shane watson', 'kane williamson', 'csk', 'srh', 'centurion', 'orange cap'],
    fact: 'Final centurion: Shane Watson (CSK).',
    why: 'Watson became the first batter in IPL history to score a century in a final while chasing, while Williamson captained SRH in David Warner\'s absence to win the Orange Cap.',
    factCheck: 'Andrew Tye won the 2018 Purple Cap with 24 wickets for Kings XI Punjab, recording three four-wicket hauls during the campaign.',
    parts: [
      {
        label: 'Final centurion',
        answers: ['shane watson (csk)', 'shane watson', 'csk', 'centurion']
      },
      {
        label: 'Orange Cap winner',
        answers: ['kane williamson (srh)', 'kane williamson', 'srh']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Delayed by six months due to the COVID-19 pandemic, the 2020 edition was staged behind closed doors across Dubai, Abu Dhabi, and Sharjah, concluding with Mumbai Indians defeating Delhi Capitals by 5 wickets in Dubai. Identify the Kings XI Punjab captain who won the Orange Cap (670 runs), the Delhi Capitals paceman who won the Purple Cap (30 wickets), and the Rajasthan Royals quick named tournament MVP despite his team finishing last.',
    a: ['orange cap: kl rahul (670 runs for kxip)', 'kl rahul', 'kagiso rabada', 'jofra archer', 'rajasthan royals', 'delhi capitals', 'kxip', 'orange cap', 'rahul', 'purple cap'],
    fact: 'Orange Cap: KL Rahul (670 runs for KXIP).',
    why: 'KL Rahul hit 132* against RCB during his 670-run campaign, Rabada powered Delhi to their maiden final, and Jofra Archer topped the MVP index despite Rajasthan finishing eighth.',
    factCheck: 'Trent Boult was named Player of the Match in the 2020 final (3/30), dismissing Marcus Stoinis with the very first ball of the match.',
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
    q: 'Suspended midway through May 2021 after COVID-19 bio-bubble breaches and completed in the UAE in September–October, the 2021 edition concluded with Chennai Super Kings defeating Kolkata Knight Riders by 27 runs in Dubai. An RCB medium-pacer equaled Dwayne Bravo\'s single-season record of 32 wickets, while CSK\'s 24-year-old opener became the youngest Orange Cap winner in tournament history (635 runs). Identify both award winners.',
    a: ['purple cap & mvp: harshal patel (rcb — 32 wickets)', 'ruturaj gaikwad', 'csk', 'rcb', 'purple cap', 'harshal patel', 'orange cap'],
    fact: 'Purple Cap & MVP: Harshal Patel (RCB — 32 wickets).',
    why: 'Harshal Patel claimed 32 wickets in just 15 matches (including a 5-for and a hat-trick against MI), while Ruturaj Gaikwad edged teammate Faf du Plessis (633 runs) by two runs in the final to win both the Orange Cap and Emerging Player awards.',
    factCheck: 'Faf du Plessis was named Player of the Match in the 2021 final for his 86 off 59 balls.',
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
    q: 'Postponed by torrential rain on Sunday night to a Monday reserve day in Ahmedabad, the 2023 final saw Gujarat Titans post 214/4 (Sai Sudharsan 96) before rain reduced CSK\'s target to 171 in 15 overs. Needing 10 runs off the final two balls from Mohit Sharma, Ravindra Jadeja hit a straight six and a fine-leg four to seal CSK\'s fifth title at 3:00 AM. Identify the Gujarat opener who won the Orange Cap and MVP (890 runs), and the GT pacer who won the Purple Cap (28 wickets).',
    a: ['orange cap & mvp: shubman gill (890 runs, 3 centuries)', 'mohammed shami', 'shubman gill', 'orange cap', 'purple cap'],
    fact: 'Orange Cap & MVP: Shubman Gill (890 runs, 3 centuries).',
    why: 'Shubman Gill recorded the second-highest single-season run tally in IPL history (890 runs), while Mohammed Shami led a GT bowling attack that swept the top three Purple Cap positions.',
    factCheck: 'Devon Conway was named Player of the Match in the 2023 final for his brisk 47 off 25 balls at the top of CSK\'s shortened chase.',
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
    q: 'In a 2024 season where teams breached 250 eight times, Kolkata Knight Riders dominated the postseason under mentor Gautam Gambhir and captain Shreyas Iyer, bowling Sunrisers Hyderabad out for 113 in the Chennai final and chasing it down in 10.3 overs. Identify the Australian left-arm quick named Player of the Match in both Qualifier 1 and the Final, and the KKR all-rounder named tournament MVP for a record third time.',
    a: ['player of the match in final: mitchell starc (2/14 in 3 overs)', 'sunil narine', 'mitchell starc'],
    fact: 'Player of the Match in final: Mitchell Starc (2/14 in 3 overs).',
    why: 'Starc delivered an unplayable outswinger to remove Abhishek Sharma in the final, justifying his ₹24.75 crore auction fee, while Sunil Narine claimed his third career MVP crown (2012, 2018, 2024).',
    factCheck: 'Virat Kohli won his second career Orange Cap in 2024 (741 runs for RCB), while Harshal Patel won his second Purple Cap (24 wickets for Punjab Kings).',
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
    q: 'Determined by points awarded by on-field and third umpires after every match for sportsmanship and adherence to the spirit of the game, the IPL Fair Play Award has been dominated by one franchise under the leadership of MS Dhoni—lifting it six times across the tournament\'s first eight editions (2008, 2010, 2011, 2013, 2014, 2015). Identify this franchise and the team that won the Fair Play Award in 2024 under Pat Cummins.',
    a: ['six-time record holder: chennai super kings', 'chennai super kings', 'sunrisers hyderabad', 'fair play'],
    fact: 'Six-time record holder: Chennai Super Kings.',
    why: 'CSK\'s composure under MS Dhoni earned them six Fair Play trophies, while Pat Cummins\'s Sunrisers Hyderabad topped the Fair Play table in 2024.',
    factCheck: 'In 2024, Sunrisers Hyderabad achieved the rare double of reaching the championship final while simultaneously finishing first in the Fair Play standings.',
    parts: [
      {
        label: 'Six-time record holder',
        answers: ['chennai super kings']
      },
      {
        label: '2024 Fair Play winner',
        answers: ['sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Winning the Orange Cap as the season\'s leading run-scorer rarely coincides with lifting the championship trophy: Shaun Marsh (2008), Matthew Hayden (2009), Sachin Tendulkar (2010), Chris Gayle (2011, 2012), Michael Hussey (2013), Virat Kohli (2016), Kane Williamson (2018), Jos Buttler (2022), and Shubman Gill (2023) all saw their teams fail to win the title in those respective seasons. Across the entire 2008–2024 era, only two batters ever won both the Orange Cap and the IPL championship trophy in the very same season. Identify both cricketers and the seasons in which they achieved this rare double.',
    a: ['robin uthappa (2014 with kolkata knight riders — 660 runs) and ruturaj gaikwad (2021 with chennai super kings — 635 runs)', 'ruturaj gaikwad', 'robin uthappa', 'chennai super kings', 'kolkata knight riders'],
    fact: 'Robin Uthappa (2014 with Kolkata Knight Riders — 660 runs) and Ruturaj Gaikwad (2021 with Chennai Super Kings — 635 runs).',
    why: 'In 2013, Michael Hussey won the Orange Cap (733 runs) but CSK lost the final to Mumbai Indians. Thus, Uthappa (2014) and Gaikwad (2021) stand alone as the only two Orange Cap winners in the 2008–2024 period to lift the trophy in the same campaign.',
    factCheck: 'Both Uthappa (2014) and Gaikwad (2021) are Indian top-order batters whose franchises defeated Kings XI Punjab and Kolkata Knight Riders respectively in their championship finals. PART 6: FAMOUS MATCHES, FINALS, SUPER OVERS, AND TURNING POINTS (Q101–Q120)',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['robin uthappa']
      },
      {
        label: 'ANSWER 2',
        answers: ['ruturaj gaikwad']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the final league fixture of the 2014 season at the Wankhede Stadium, Rajasthan Royals posted 189/4, leaving Mumbai Indians needing to chase 190 in 14.3 overs to edge Rajasthan on Net Run Rate for the fourth playoff spot. Corey Anderson\'s 95* off 44 balls brought Mumbai to 189 at the end of 14.3 overs with scores tied. As Rajasthan began celebrating, match officials confirmed that a boundary on delivery 14.4 would still push Mumbai\'s NRR past Rajasthan\'s. Identify the incoming Mumbai batter who smashed James Faulkner\'s full toss over backward square leg for six—provoking Rajasthan mentor Rahul Dravid into slamming his cap onto the dugout floor.',
    a: ['aditya tare'],
    fact: 'Aditya Tare.',
    why: 'Facing his first delivery after Ambati Rayudu was run out attempting a second run off 14.3, Tare whipped Faulkner\'s waist-high full toss over backward square leg for six, taking Mumbai to 195/5 in 14.4 overs.',
    factCheck: 'Had Mumbai scored one or two runs off 14.4, they would have won the match but missed the playoffs on NRR; only a four or six elevating their aggregate to 193+ in 14.4 overs could overturn the deficit.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2024 at Eden Gardens, Kolkata Knight Riders amassed 261/6 behind half-centuries from Phil Salt (75) and Sunil Narine (71). In reply, Punjab Kings executed the highest successful run chase in men\'s T20 history, overhauling 262 with eight balls to spare (262/2 in 18.4 overs). Which English opening batter spearheaded the chase with an unbeaten 108 off 48 balls, supported by Shashank Singh\'s 68* off 28 balls?',
    a: ['jonny bairstow'],
    fact: 'Jonny Bairstow.',
    why: 'Recalled to the XI after a spell on the sidelines, Bairstow struck 8 fours and 9 sixes, partnering Prabhsimran Singh (54 off 20) and Shashank Singh (8 sixes) in an unprecedented boundary blitz.',
    factCheck: 'Punjab Kings smashed 24 sixes in their innings—an all-time IPL innings record—contributing to a world-record match aggregate of 42 sixes.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Chasing 224 against Kings XI Punjab at Sharjah in September 2020, Rajasthan Royals promoted a Haryana all-rounder to No. 4. Initially struggling horribly for timing, he crawled to 8 runs off his first 19 deliveries before erupting with 51 needed off the last three overs—blasting five sixes in the 18th over off a Caribbean left-arm paceman to flip the match. Identify the batter and the bowler he dismantled.',
    a: ['rahul tewatia (batter — 53 off 31 balls) and sheldon cottrell (bowler)', 'rahul tewatia', 'sheldon cottrell'],
    fact: 'Rahul Tewatia (batter — 53 off 31 balls) and Sheldon Cottrell (bowler).',
    why: 'Tewatia struck Cottrell for sixes off the 1st, 2nd, 3rd, 4th, and 6th deliveries of the 18th over (30 runs off the over), propelling Rajasthan to what was then the highest successful chase in IPL history (226/6).',
    factCheck: 'Jofra Archer sealed the win in the 19th over by hitting two consecutive sixes off Mohammed Shami.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['rahul tewatia']
      },
      {
        label: 'ANSWER 2',
        answers: ['sheldon cottrell']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2017 at Eden Gardens, Kolkata Knight Riders were bowled out for 131, yet Royal Challengers Bangalore—boasting Chris Gayle, Virat Kohli, AB de Villiers, and Kedar Jadhav—crashed to 49 all-out in 9.4 overs, the lowest team total in IPL history. Which three KKR fast bowlers shared nine wickets between them by taking three wickets apiece?',
    a: ['nathan coulter-nile (3/21), chris woakes (3/6), and colin de grandhomme (3/4)', 'nathan coulter-nile', 'chris woakes', 'nathan coulter', 'nile', 'colin', 'grandhomme', 'umesh yadav'],
    fact: 'Nathan Coulter-Nile (3/21), Chris Woakes (3/6), and Colin de Grandhomme (3/4).',
    why: 'Coulter-Nile removed Kohli (0), de Villiers (8), and Jadhav (9), while Woakes and de Grandhomme dismantled the middle and lower order as not a single RCB batter reached double figures.',
    factCheck: 'Coincidentally, exactly four years earlier to the day (April 23, 2013), RCB had recorded the then-highest total in IPL history: 263/5 against Pune Warriors India.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['nathan coulter-nile']
      },
      {
        label: 'ANSWER 2',
        answers: ['chris woakes']
      },
      {
        label: 'ANSWER 3',
        answers: ['and colin de grandhomme']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2013 at the M. Chinnaswamy Stadium, Chris Gayle smashed an unbeaten 175 off 66 balls (reaching his hundred in 30 deliveries) to propel RCB to 263/5 against Pune Warriors India. Amidst carnage where every other Pune bowler conceded between 13.0 and 21.0 runs per over, which young Indian swing bowler delivered an extraordinary spell of 4-0-23-0 (economy rate 5.75)?',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'While Aaron Finch, Ashok Dinda, Mitchell Marsh, and Ali Murtaza were hammered across Bengaluru, Bhuvneshwar Kumar conceded just 23 runs in four overs without conceding a single six.',
    factCheck: 'Gayle also bowled the final over of Pune\'s chase, taking 2/5 to seal a 130-run victory.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2023 at Ahmedabad, chasing Gujarat Titans\' 204/4, Kolkata Knight Riders required 29 runs off the final over bowled by left-arm seamer Yash Dayal. After Umesh Yadav took a single off the first delivery, leaving 28 required off 5 balls, which Aligarh-born left-hander struck five consecutive sixes to pull off an unprecedented last-over heist?',
    a: ['rinku singh (48* off 21 balls)', 'rinku singh'],
    fact: 'Rinku Singh (48* off 21 balls).',
    why: 'Rinku hit sixes off balls 2, 3, 4, 5, and 6 over extra cover, backward square leg, long-off, long-on, and straight down the ground.',
    factCheck: '29 runs is the highest target ever chased in the 20th over of an IPL match, eclipsing Rising Pune Supergiant\'s 23 chased against KXIP in 2016 via MS Dhoni.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In March 2019 at Jaipur, Rajasthan Royals were cruising at 108/1 chasing 185 against Kings XI Punjab when Punjab captain Ravichandran Ashwin paused in his delivery stride and ran out Jos Buttler (69) at the non-striker\'s end without warning, igniting global debate over the Spirit of Cricket. In which year did the Marylebone Cricket Club (MCC) officially amend the Laws of Cricket to reclassify this dismissal from Law 41 (\'Unfair Play\') to Law 38 (\'Run Out\')?',
    a: ['2022 (effective october 1, 2022)', 'october'],
    fact: '2022 (effective October 1, 2022).',
    why: 'The MCC relocated the non-striker run-out under Law 38 in March 2022, affirming that batters must remain inside their crease until the bowler releases the ball.',
    factCheck: 'Following Buttler\'s dismissal, Rajasthan Royals collapsed from 108/1 to lose by 14 runs. PART 7: BATTING, BOWLING, FIELDING, WICKETKEEPING, AND CAPTAINCY RECORD CASE STUDIES (Q121–Q140)'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across a career representing Delhi Daredevils, Sunrisers Hyderabad, and Delhi Capitals, this pugnacious Australian left-handed opener amassed 62 half-centuries and 4 centuries—making him the only overseas batter with over 65 fifty-plus scores in tournament history—and the only cricketer to win the Orange Cap three times (2015, 2017, and 2019). Identify him.',
    a: ['david warner'],
    fact: 'David Warner.',
    why: 'Warner scored 6,565 IPL runs across 184 matches at an average of 40.52, winning Orange Caps in 2015 (562 runs), 2017 (641 runs), and 2019 (692 runs).',
    factCheck: 'Warner also holds the record for the most consecutive IPL seasons scoring 500+ runs, achieving the feat six times in a row between 2014 and 2019.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For eleven years, Sohail Tanvir\'s 6/14 for Rajasthan Royals in 2008 stood as the best bowling figures in IPL history. In April 2019 at Hyderabad, Mumbai Indians handed an IPL debut to an Antiguan fast bowler flown in as an injury replacement for Adam Milne. Defending 136, he took 6 wickets for 12 runs in 3.4 overs to bowl Sunrisers Hyderabad out for 96. Name this West Indian fast bowler.',
    a: ['alzarri joseph'],
    fact: 'Alzarri Joseph.',
    why: 'Joseph dismissed David Warner, Vijay Shankar, Deepak Hooda, Rashid Khan, Bhuvneshwar Kumar, and Siddarth Kaul on debut to set the all-time best IPL bowling figures (6/12).',
    factCheck: 'Joseph\'s debut campaign was cut short weeks later when he dislocated his right shoulder while fielding on the boundary against Rajasthan Royals.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In IPL history, one captain-wicketkeeper stands peerless atop the wicketkeeping dismissal charts with over 190 dismissals (including 148+ catches and 42+ stumpings), highlighted by a 0.12-second stumping of Shubman Gill off Ravindra Jadeja in the 2023 final. Identify this legendary gloveman.',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Dhoni leads all wicketkeepers in IPL history in both total dismissals (190+) and stumpings (42+), ahead of Dinesh Karthik (174 dismissals, 37 stumpings).',
    factCheck: 'Dhoni also shares the IPL record for the most wicketkeeping dismissals in a single match (5 dismissals against Delhi Daredevils in 2013, alongside Kumar Sangakkara in 2011).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For over a decade, Suresh Raina held the all-time IPL record for the most catches taken by a non-wicketkeeper outfielder (109 catches). During the 2024 season, which Royal Challengers Bengaluru icon surpassed Raina\'s mark to become the all-time outfield catching leader in tournament history?',
    a: ['virat kohli'],
    fact: 'Virat Kohli.',
    why: 'Kohli overtook Suresh Raina\'s tally of 109 catches during the 2024 season against Punjab Kings at Mullanpur, becoming the first outfielder to surpass 110 catches.',
    factCheck: 'Kieron Pollard ranks third on the all-time outfield catching list with 103 catches, all taken while representing Mumbai Indians.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Taking over leadership mid-season in 2013 from Ricky Ponting, this Indian opener oversaw the most dominant captaincy tenure in IPL history, guiding Mumbai Indians to championship triumphs in 2013, 2015, 2017, 2019, and 2020 without ever losing an IPL final as skipper. Identify him.',
    a: ['rohit sharma'],
    fact: 'Rohit Sharma.',
    why: 'Rohit Sharma led Mumbai Indians in 158 matches (winning 87, win percentage 56.32%) and captured five titles as captain alongside his 2009 title as a Deccan Chargers player.',
    factCheck: 'Rohit Sharma and Ambati Rayudu share the all-time record of six IPL championship medals as players.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2009 at Kingsmead in Durban, Chennai Super Kings were restricted to 116/9 in 20 overs against Kings XI Punjab. In reply, CSK\'s spin trio of Muttiah Muralitharan (2/8 in 4 overs), Ravichandran Ashwin (2/13), and Suresh Raina (2/17) suffocated Punjab to 92/8 across their full 20 overs, winning by 24 runs. What unique historical record does this 116/9 total hold?',
    a: ['lowest total defended in a full 20 over match', 'lowest first innings total defended', '116/9'],
    fact: 'It is the lowest first-innings total successfully defended by any team across a complete, uninterrupted 20-over second innings in IPL history.',
    why: 'While Sunrisers Hyderabad defended 118 against Mumbai Indians in 2018, MI were bowled out in 18.5 overs; CSK\'s 116/9 against KXIP remains the lowest score defended across a full 20-over chase.',
    factCheck: 'Muttiah Muralitharan\'s figures of 4-0-8-2 included 16 dot balls and just a single boundary conceded.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Reaching 30 wickets in a single IPL campaign has been achieved by only two bowlers in history: Dwayne Bravo took 32 wickets in 18 matches for CSK in 2013, and eight years later in 2021, which Royal Challengers Bangalore medium-pacer equaled Bravo\'s all-time record by taking 32 wickets in just 15 matches (including a 5-for and a hat-trick against Mumbai Indians)?',
    a: ['harshal patel'],
    fact: 'Harshal Patel.',
    why: 'Harshal Patel took 32 wickets in 15 matches at an average of 14.34 in 2021, matching Bravo\'s single-season record in three fewer games.',
    factCheck: 'Harshal Patel won his second Purple Cap in 2024 with Punjab Kings (24 wickets), joining Bhuvneshwar Kumar and Dwayne Bravo as the only two-time Purple Cap winners.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across 142 IPL matches representing Kolkata Knight Riders, Royal Challengers Bangalore, and Kings XI Punjab, this Jamaican left-handed opener smashed an unprecedented 357 sixes—averaging 2.51 sixes per match—and remains the only batter in IPL history to breach the 300-six milestone. Name him.',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle hit 357 sixes in 141 innings (4,965 runs), far ahead of second-placed Rohit Sharma (280 sixes) and AB de Villiers (251 sixes).',
    factCheck: 'Gayle hit 59 sixes in the 2012 season alone, a single-season record that stood for over a decade.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Over a career spanning six franchises (Delhi Daredevils/Capitals, Mumbai Indians, Deccan Chargers, Sunrisers Hyderabad, and Punjab Kings), this Delhi-born left-handed opener became the first batter to cross 700 fours in the IPL, retiring with an unmatched 768 fours in 222 matches. Identify him.',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan scored 6,769 IPL runs (trailing only Virat Kohli among all-time run-scorers) and hit 768 fours, ahead of Virat Kohli (705 fours).',
    factCheck: 'Dhawan won the 2016 IPL championship with Sunrisers Hyderabad, scoring 501 runs alongside David Warner\'s 848.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In IPL history through the 2024 season, three prominent cricketers shared the unwanted record for the most ducks (dismissals for zero) in tournament history, each walking back without scoring on 17 separate occasions: two Indian stalwarts (a five-time title-winning MI captain and a veteran Tamil Nadu wicketkeeper-finisher) alongside an Australian all-rounder representing RCB and KXIP. Identify all three players.',
    a: ['rohit sharma, dinesh karthik, and glenn maxwell', 'rohit sharma', 'dinesh karthik', 'glenn maxwell'],
    fact: 'Rohit Sharma, Dinesh Karthik, and Glenn Maxwell.',
    why: 'Rohit Sharma (257 matches), Dinesh Karthik (257 matches), and Glenn Maxwell all reached 17 career IPL ducks by the conclusion of the 2024 season.',
    factCheck: 'Despite his 17 ducks, Rohit Sharma accumulated over 6,600 runs and two centuries across the same span.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['rohit sharma']
      },
      {
        label: 'ANSWER 2',
        answers: ['dinesh karthik']
      },
      {
        label: 'ANSWER 3',
        answers: ['and glenn maxwell', 'glenn maxwell']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For six years, Basil Thampi\'s 0/70 for Sunrisers Hyderabad against RCB in 2018 stood as the most expensive four-over spell in IPL history. In April 2024 at New Delhi, Gujarat Titans veteran seamer Mohit Sharma suffered a devastating onslaught from Rishabh Pant and Tristan Stubbs—leaking 31 runs in the 20th over alone—to finish with what all-time worst bowling figures in IPL history?',
    a: ['0 wickets for 73 runs in 4 overs (0/73, economy rate 18'],
    fact: '0 wickets for 73 runs in 4 overs (0/73, economy rate 18.',
    why: 'Mohit conceded 12, 16, 14, and 31 runs across his four overs as Rishabh Pant struck 3 sixes and 2 fours in the final over to power Delhi Capitals to 224/4.',
    factCheck: 'Just one season earlier in 2023, Mohit Sharma had finished joint-second on the Purple Cap leaderboard with 27 wickets at an economy of 8.17.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2024 at Jaipur, Rajasthan Royals leg-spinner Yuzvendra Chahal caught and bowled Mumbai Indians\' Mohammad Nabi in the eighth over. What historic milestone did this dismissal achieve in the seventeen-year history of the Indian Premier League?',
    a: ['he became the first bowler in ipl history to reach 200 career wickets'],
    fact: 'He became the first bowler in IPL history to reach 200 career wickets.',
    why: 'A former national junior chess champion, Chahal reached 200 wickets in his 153rd IPL match, having earlier surpassed Dwayne Bravo\'s 183-wicket mark in May 2023.',
    factCheck: 'Chahal won the 2022 Purple Cap with Rajasthan Royals (27 wickets), including a five-wicket haul and a hat-trick against KKR at Brabourne Stadium.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In October 2020 during the UAE edition, which Delhi Capitals opening batter made history by becoming the first player in IPL history to score centuries in consecutive matches—striking 101* off 58 balls against Chennai Super Kings in Sharjah, followed three days later by 106* off 61 balls against Kings XI Punjab in Dubai?',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan achieved the back-to-back centurion milestone on October 17 and October 20, 2020, a feat later matched by Jos Buttler (2022), Virat Kohli (2023), and Shubman Gill (2023).',
    factCheck: 'Remarkably, despite Dhawan\'s unbeaten 106* against Kings XI Punjab, Delhi Capitals lost the match by five wickets as no other Delhi batter exceeded 14 runs.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In September 2020 in Dubai, Kings XI Punjab captain KL Rahul tore into his former franchise RCB—taking 26 runs off Dale Steyn\'s 19th over—to finish unbeaten on 132 off 69 balls (14 fours, 7 sixes). What dual record did Rahul\'s 132* establish at the time, before he himself broke it with an unbeaten 152 for Delhi Capitals in 2026?',
    a: ['the highest individual score by an indian batter in ipl history at the time, and the highest score by an ipl captain'],
    fact: 'The highest individual score by an Indian batter in IPL history at the time, and the highest score by an IPL captain.',
    why: 'Rahul\'s 132* surpassed Rishabh Pant\'s 128* (2018) and Murali Vijay\'s 127 (2010), standing as the Indian IPL benchmark until Rahul himself posted 152* against Punjab Kings in 2026.',
    factCheck: 'While Rahul\'s 132* propelled KXIP to a 97-run victory over RCB in 2020, his 152* in 2026 came in a losing cause as Punjab Kings chased 265 in 18.5 overs.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['the highest individual score by an indian batter in ipl history at the time']
      },
      {
        label: 'ANSWER 2',
        answers: ['and the highest score by an ipl captain']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Representing Pune Warriors India and Sunrisers Hyderabad across a decorated career, this Meerut-born swing bowler holds the all-time IPL record for bowling the most dot balls in tournament history (over 1,600 dot balls) and remains the only Indian bowler to win the Purple Cap in consecutive editions (2016 and 2017). Identify him.',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'Bhuvneshwar bowled over 1,600 dot balls across 176 matches while winning back-to-back Purple Caps in 2016 (23 wickets) and 2017 (26 wickets).',
    factCheck: 'Bhuvneshwar also holds the IPL record for the most dot balls bowled specifically within powerplay overs (overs 1–6).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2009 at SuperSport Park in Centurion, opening the batting for Royal Challengers Bangalore against Deccan Chargers, a 19-year-old from Nainital carried his bat for an unbeaten 114 off 73 balls (10 fours, 4 sixes). Identify this batter and state the dual historical firsts he achieved with that innings.',
    a: ['manish pandey (aged 19 years and 253 days) — he became the first indian batter to score an ipl century and the youngest centurion in ipl history at the time', 'manish pandey', 'centurion'],
    fact: 'Manish Pandey (aged 19 years and 253 days) — he became the first Indian batter to score an IPL century and the youngest centurion in IPL history at the time.',
    why: 'After seven overseas centuries across 2008 and early 2009, Pandey broke the barrier for Indian domestic batters in RCB\'s must-win league finale.',
    factCheck: 'Pandey\'s age record (19y 253d) stood for nearly sixteen years before 14-year-old Vaibhav Sooryavanshi struck a century for Rajasthan Royals in 2025.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['manish pandey (aged 19 years', 'manish pandey']
      },
      {
        label: 'ANSWER 2',
        answers: ['253 days) — he became the first indian batter to score an ipl century']
      },
      {
        label: 'ANSWER 3',
        answers: ['the youngest centurion in ipl history at the time', 'centurion']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The January 2010 mini-auction in Mumbai imposed a strict $750,000 salary cap on individual players. When 22-year-old Kieron Pollard attracted maximum $750,000 bids from Mumbai Indians, CSK, RCB, and KKR, how did IPL regulations resolve the deadlock, which franchise won him, and where did the excess financial bid go?',
    a: ['via a \"silent tie-breaker bid\" submitted in sealed envelopes; mumbai indians won pollard with the highest undisclosed bid, and the excess amount went directly to the bcci/ipl central pool rather than to the player', 'mumbai indians', 'via', 'pollard'],
    fact: 'Via a \"silent tie-breaker bid\" submitted in sealed envelopes; Mumbai Indians won Pollard with the highest undisclosed bid, and the excess amount went directly to the BCCI/IPL central pool rather than to the player.',
    why: 'Pollard received the capped $750,000 player salary, while Mumbai Indians\' undisclosed tie-breaker premium (reportedly exceeding $2 million) was paid directly to the league.',
    factCheck: 'New Zealand fast bowler Shane Bond hit the exact same $750,000 ceiling in the 2010 auction, with KKR winning him in a silent tie-breaker over Deccan Chargers.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['via a \"silent tie-breaker bid\" submitted in sealed envelopes; mumbai indians won pollard with the highest undisclosed bid', 'mumbai indians']
      },
      {
        label: 'ANSWER 2',
        answers: ['and the excess amount went directly to the bcci/ipl central pool rather than to the player']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the first overseas IPL auction held at Dubai\'s Coca-Cola Arena in December 2023, Sunrisers Hyderabad broke the ₹20 crore barrier by signing Pat Cummins for ₹20.50 crore. Just two hours later, Kolkata Knight Riders outbid Gujarat Titans to acquire Cummins\'s Australian pace colleague—who had not played in the IPL since 2015—for an unprecedented ₹24.75 crore ($2.98 million). Name this bowler.',
    a: ['mitchell starc'],
    fact: 'Mitchell Starc.',
    why: 'Starc shattered Cummins\'s two-hour-old record at ₹24.75 crore and justified the outlay by winning Player of the Match awards in both Qualifier 1 and the 2024 Final.',
    factCheck: 'Starc\'s 2024 fee equated to roughly ₹7.3 lakh ($8,800) for every legal delivery he bowled across the season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the February 2021 mini-auction in Chennai, Rajasthan Royals outbid Punjab Kings and RCB to sign an experienced South African seam-bowling all-rounder for ₹16.25 crore, officially breaking Yuvraj Singh\'s six-year auction record. Name this cricketer.',
    a: ['chris morris'],
    fact: 'Chris Morris.',
    why: 'Morris surpassed Yuvraj Singh\'s ₹16 crore (2015) and Pat Cummins\'s ₹15.5 crore (2020), taking 15 wickets in 11 matches for Rajasthan in 2021 before retiring in early 2022.',
    factCheck: 'Morris had been released by RCB ahead of the 2021 auction after playing for them on a ₹10 crore contract in 2020.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Entering the 2016 player auction at a base price of ₹30 lakh after impressing as a lower-order hitter and left-arm orthodox spinner for Chennai Super Kings, this uncapped Delhi all-rounder triggered a bidding war between Rising Pune Supergiant and Delhi Daredevils, ultimately signing with Delhi for ₹8.5 crore—making him the most expensive Indian player in the 2016 auction ahead of Yuvraj Singh (₹7 crore). Name him.',
    a: ['pawan negi'],
    fact: 'Pawan Negi.',
    why: 'Negi fetched ₹8.5 crore (~$1.25 million) despite being uncapped at the time of the auction, though he scored just 57 runs and took 1 wicket in 8 matches for Delhi in 2016.',
    factCheck: 'Shortly after the auction, Negi was selected in India\'s 2016 ICC World T20 squad, making his T20I debut against the UAE in the 2016 Asia Cup.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While five franchises carried Icon Players in 2008, three of the original eight franchises entered the inaugural auction without an Icon Player—avoiding the mandatory 15% salary top-up penalty. Two of those franchises (Chennai Super Kings and Rajasthan Royals) had no local icon designated, while the third had a legendary Indian middle-order batter who voluntarily declined Icon status to preserve his team\'s auction purse. Identify that third franchise and the batter who declined Icon status.',
    a: ['deccan chargers and v', 'deccan chargers', 'laxman'],
    fact: 'Deccan Chargers and V.',
    why: 'Laxman stepped aside from Icon status so Deccan Chargers could afford Andrew Symonds ($1.35m) and Adam Gilchrist ($700,000), entering the normal pool where Deccan signed him for $375,000.',
    factCheck: 'CSK used their Icon-free financial flexibility to win the bidding war for MS Dhoni at $1.5 million, while Rajasthan Royals signed Shane Warne for $450,000 and won the inaugural title.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['deccan chargers']
      },
      {
        label: 'ANSWER 2',
        answers: ['v.v.s. laxman']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Ahead of the 2010 season, a young Saurashtra all-rounder who had starred in Rajasthan Royals\' 2008 title triumph was handed a full one-year ban from the IPL following an inquiry led by Lalit Modi. What specific regulatory violation caused his suspension?',
    a: ['ravindra jadeja attempted to negotiate a more lucrative contract directly with another franchise (mumbai indians) outside formal auction and renewal guidelines while still under contract with rajasthan royals', 'ravindra jadeja', 'mumbai indians', 'rajasthan royals'],
    fact: 'Ravindra Jadeja attempted to negotiate a more lucrative contract directly with another franchise (Mumbai Indians) outside formal auction and renewal guidelines while still under contract with Rajasthan Royals.',
    why: 'Jadeja refused to sign Rajasthan\'s renewal contract and held unauthorized negotiations with Mumbai Indians, violating IPL anti-tampering and player contract rules, resulting in his suspension for the 2010 edition.',
    factCheck: 'Returning in the 2011 mega-auction, Jadeja was purchased by Kochi Tuskers Kerala for $950,000.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['ravindra jadeja attempted to negotiate a more lucrative contract directly with another franchise (mumbai indians) outside formal auction', 'ravindra jadeja', 'mumbai indians']
      },
      {
        label: 'ANSWER 2',
        answers: ['renewal guidelines while still under contract with rajasthan royals', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2011 mega-auction in Bengaluru, this West Indian left-handed opener went completely unsold at his $400,000 base price. Weeks into the tournament, Royal Challengers Bangalore signed him as an injury replacement for Australian left-arm fast bowler Dirk Nannes—a move that saw him hit a century on debut against his former team KKR and win consecutive Orange Caps in 2011 and 2012. Name him.',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Signed as a replacement for Dirk Nannes, Gayle scored 102* off 55 balls on debut against KKR and won the 2011 Orange Cap (608 runs) despite missing RCB\'s first five matches.',
    factCheck: 'Gayle defended his Orange Cap in 2012 with 733 runs, hitting 59 sixes across the campaign.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'After failing to reach the semi-finals in their first three seasons, Kolkata Knight Riders made the radical decision not to retain Sourav Ganguly ahead of the 2011 mega-auction, instead paying an auction-record $2.4 million (~₹11.04 crore) for a fierce Delhi opener and appointing him captain. Identify this leader who guided KKR to championships in 2012 and 2014.',
    a: ['gautam gambhir'],
    fact: 'Gautam Gambhir.',
    why: 'Gambhir\'s $2.4 million bid was the highest in the 2011 auction and made him the most expensive player in IPL history at the time, leading KKR to five playoff appearances and two titles between 2011 and 2017.',
    factCheck: 'Gambhir returned to KKR as Team Mentor in 2024, overseeing their third IPL title.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2022 mega-auction in Bengaluru, Mumbai Indians outbid Sunrisers Hyderabad and Gujarat Titans to re-acquire their young left-handed wicketkeeper-opener for ₹15.25 crore ($2 million), making him the most expensive player ever purchased by Mumbai Indians at an open auction. Name him.',
    a: ['ishan kishan'],
    fact: 'Ishan Kishan.',
    why: 'Kishan\'s ₹15.25 crore fee made him the second-most expensive Indian player in IPL auction history at the time, trailing only Yuvraj Singh\'s ₹16 crore in 2015.',
    factCheck: 'Kishan had previously top-scored for Mumbai Indians during their 2020 championship campaign with 516 runs and 30 sixes.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2018 mega-auction, Kings XI Punjab pushed the bidding for a 19-year-old Afghan mystery leg-spinner up to ₹9 crore before his former franchise exercised its Right to Match (RTM) card to retain him—a decision rewarded with 21 wickets and a run to the 2018 final. Identify the leg-spinner and the franchise that retained him via RTM.',
    a: ['rashid khan — sunrisers hyderabad', 'rashid khan', 'sunrisers hyderabad'],
    fact: 'Rashid Khan — Sunrisers Hyderabad.',
    why: 'SRH exercised their RTM card at ₹9 crore to keep Rashid Khan alongside fellow RTM retentions Shikhar Dhawan (₹5.2 crore) and Deepak Hooda (₹3.6 crore).',
    factCheck: 'Rashid Khan stayed with SRH until 2021 before joining Gujarat Titans in the 2022 pre-auction draft for ₹15 crore.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For over a decade, Shane Watson was the only cricketer to win the IPL Most Valuable Player / Player of the Tournament award twice (2008 and 2013). In 2024, a Caribbean all-rounder claimed the MVP crown for an unprecedented third time—having scored 488 runs at a strike rate of 180.74 and taken 17 wickets at an economy of 6.69 to power Kolkata Knight Riders to the championship. Identify this three-time MVP winner who previously claimed the award in 2012 and 2018.',
    a: ['sunil narine'],
    fact: 'Sunil Narine.',
    why: 'Narine won MVP as a mystery spinner in 2012 (24 wickets, economy 5.47), as a pinch-hitting opener/bowler in 2018 (357 runs, 17 wickets), and as KKR\'s championship engine in 2024.',
    factCheck: 'Narine struck his maiden T20 century during his 2024 MVP campaign, scoring 109 off 56 balls against Rajasthan Royals at Eden Gardens.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across the seventeen IPL seasons between 2008 and 2024, fast bowlers won fourteen Purple Caps, while only three spin bowlers ever topped the single-season wicket charts: a left-arm orthodox spinner from Odisha in 2010 (21 wickets), a 40-year-old South African leg-spinner in 2019 (26 wickets), and an Indian wrist-spinner in 2022 (27 wickets). Identify all three spinners in chronological order.',
    a: ['pragyan ojha (2010, deccan chargers), imran tahir (2019, chennai super kings), and yuzvendra chahal (2022, rajasthan royals)', 'yuzvendra chahal', 'chennai super kings', 'rajasthan royals', 'deccan chargers', 'pragyan ojha', 'imran tahir'],
    fact: 'Pragyan Ojha (2010, Deccan Chargers), Imran Tahir (2019, Chennai Super Kings), and Yuzvendra Chahal (2022, Rajasthan Royals).',
    why: 'No other spinners won the Purple Cap across the tournament\'s first seventeen editions.',
    factCheck: 'Despite ranking among the highest all-time wicket-takers in T20 history, neither Sunil Narine nor Rashid Khan has ever won an IPL Purple Cap.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['pragyan ojha (2010']
      },
      {
        label: 'ANSWER 2',
        answers: ['deccan chargers)', 'deccan chargers']
      },
      {
        label: 'ANSWER 3',
        answers: ['imran tahir (2019']
      },
      {
        label: 'ANSWER 4',
        answers: ['chennai super kings)', 'chennai super kings']
      },
      {
        label: 'ANSWER 5',
        answers: ['and yuzvendra chahal', 'yuzvendra chahal']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Left unpicked at the inaugural 2008 auction before being signed as an injury replacement by Kings XI Punjab coach Tom Moody, this 24-year-old Western Australian left-hander missed his team\'s first four games yet scored 616 runs in 11 matches (average 68.44) to win the inaugural Orange Cap—remaining the only uncapped player in IPL history to top the season run charts. Name him.',
    a: ['shaun marsh'],
    fact: 'Shaun Marsh.',
    why: 'Marsh struck five fifties and an unbeaten 115 against Rajasthan Royals in 11 innings, outscoring Gautam Gambhir (534) and Sanath Jayasuriya (514).',
    factCheck: 'Marsh made his international ODI and T20I debuts for Australia against the West Indies in June 2008 immediately after the IPL final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Stepping in as Sunrisers Hyderabad captain during David Warner\'s 2018 suspension, New Zealand skipper Kane Williamson transformed his white-ball game to lead SRH to the final, amassing 735 runs at an average of 52.50 with eight half-centuries. What individual award did Williamson claim for this campaign?',
    a: ['the orange cap (leading run-scorer of the 2018 season)', 'the orange cap'],
    fact: 'The Orange Cap (leading run-scorer of the 2018 season).',
    why: 'Williamson comfortably outscored Rishabh Pant (684 runs) to claim the 2018 Orange Cap, posting what was then the third-highest single-season run tally in IPL history.',
    factCheck: 'Williamson\'s 8 half-centuries in 2018 tied the single-season record for fifty-plus scores alongside Virat Kohli (2016) and David Warner (2016).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across the history of the IPL, only one bowler has ever won the Purple Cap in two consecutive seasons—taking 23 wickets in 2016 during Sunrisers Hyderabad\'s title run and following it up with 26 wickets in 2017. Name this Meerut-born swing bowler.',
    a: ['bhuvneshwar kumar'],
    fact: 'Bhuvneshwar Kumar.',
    why: 'While Dwayne Bravo (2013, 2015) and Harshal Patel (2021, 2024) also won two Purple Caps, Bhuvneshwar Kumar is the only bowler to win them in consecutive seasons.',
    factCheck: 'Bhuvneshwar\'s 26 wickets in 2017 came in just 14 matches at an economy rate of 7.05.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Representing Chennai Super Kings in 2019, this Pakistan-born South African leg-spinner took 26 wickets in 17 matches at an economy rate of 6.69—becoming, at age 40 years and 46 days, the oldest cricketer in IPL history to win the Purple Cap. Name him.',
    a: ['imran tahir'],
    fact: 'Imran Tahir.',
    why: 'Tahir edged fellow South African Kagiso Rabada (25 wickets for Delhi Capitals) to claim the 2019 Purple Cap, remaining the oldest individual statistical cap winner in tournament history.',
    factCheck: 'Tahir claimed 82 wickets across 59 IPL appearances for Delhi Daredevils, Rising Pune Supergiant, and Chennai Super Kings.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Outbowling international legends like Glenn McGrath, Brett Lee, and Shane Warne, the inaugural 2008 Purple Cap was won by a Pakistani left-arm paceman from Rawalpindi whose wrong-foot delivery stride yielded 22 wickets in just 11 matches for Rajasthan Royals (average 12.09, economy 6.46). Name him.',
    a: ['sohail tanvir'],
    fact: 'Sohail Tanvir.',
    why: 'Tanvir\'s campaign included his 6/14 against CSK and hitting the winning run off the final ball of the 2008 championship final.',
    factCheck: 'Following the 2008 Mumbai terror attacks, Pakistani cricketers were excluded from subsequent IPL editions, making 2008 Tanvir\'s sole IPL season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the 2019 season, a Jamaican all-rounder representing Kolkata Knight Riders produced one of the most destructive batting campaigns in T20 history—scoring 510 runs at a strike rate of 204.81, smashing 52 sixes, and taking 11 wickets. Alongside winning the 2019 Most Valuable Player award, which batting velocity award did he claim?',
    a: ['andre russell — won the super striker of the season award', 'andre russell', 'super striker'],
    fact: 'Andre Russell — won the Super Striker of the Season award.',
    why: 'Russell\'s 2019 season featured extraordinary chases, including 48* off 13 balls against RCB at Bengaluru and 49* off 19 balls against SRH.',
    factCheck: 'Russell\'s 52 sixes in 2019 stood second only to Chris Gayle\'s 59 (2012) at the time.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2021, Royal Challengers Bangalore medium-pacer Harshal Patel became the first Indian specialist bowler to win the IPL Most Valuable Player award (accumulating 264.5 MVP points). Alongside the MVP trophy, what other major seasonal award did he claim after taking 32 wickets?',
    a: ['the purple cap (leading wicket-taker)', 'the purple cap'],
    fact: 'The Purple Cap (leading wicket-taker).',
    why: 'Harshal swept both the Purple Cap and MVP awards in 2021, matching Dwayne Bravo\'s single-season record of 32 wickets.',
    factCheck: 'Harshal won his second Purple Cap in 2024 with Punjab Kings (24 wickets).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'After Australian openers won the first two Orange Caps (Shaun Marsh in 2008, Matthew Hayden in 2009), a 37-year-old Indian legend broke the overseas streak in 2010—captaining Mumbai Indians to their first final while scoring 618 runs (average 47.53) to sweep both the Orange Cap and Player of the Tournament awards. Name him.',
    a: ['sachin tendulkar'],
    fact: 'Sachin Tendulkar.',
    why: 'Tendulkar became the first Indian batter to win the Orange Cap and Player of the Tournament, setting a single-season Indian run benchmark that stood until Virat Kohli scored 634 in 2013.',
    factCheck: 'Tendulkar batted with a protective fiberglass guard on his right hand during the 2010 final after splitting his finger webbing in the semi-final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Who is the only cricketer in IPL history to win the \'Maximum Sixes Award\' in three consecutive seasons, topping the six-hitting charts in 2011 (44 sixes), 2012 (59 sixes), and 2013 (51 sixes) for Royal Challengers Bangalore?',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle won the Maximum Sixes award four times overall (2011, 2012, 2013, and 2015), whereas no other player has won it more than twice.',
    factCheck: 'In 2012, Gayle\'s 59 sixes came in just 14 innings—an average of over 4.2 sixes per match.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Drafted by Delhi Capitals in 2024 as an injury replacement for South African pacer Lungi Ngidi, an uncapped 22-year-old Victorian opener scored 330 runs in 9 innings at a tournament-record strike rate of 234.04 (minimum 100 balls faced), smashing two 15-ball half-centuries. Name him.',
    a: ['jake fraser-mcgurk', 'jake fraser'],
    fact: 'Jake Fraser-McGurk.',
    why: 'Fraser-McGurk hit 15-ball fifties against both Sunrisers Hyderabad and Mumbai Indians, sending 42.5% of the legal deliveries he faced (32 fours, 28 sixes in 141 balls) to or over the boundary.',
    factCheck: 'Delhi Capitals retained Fraser-McGurk via RTM for ₹9 crore at the 2025 mega-auction.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Which franchise holds the all-time IPL record by winning the Fair Play Award six times—including an unprecedented three-year streak from 2013 to 2015—under the leadership of MS Dhoni?',
    a: ['chennai super kings'],
    fact: 'Chennai Super Kings.',
    why: 'CSK won the Fair Play Award in 2008, 2010, 2011, 2013, 2014, and 2015, consistently topping umpire evaluations for on-field discipline.',
    factCheck: 'Sunrisers Hyderabad won the Fair Play Award in 2024 under Pat Cummins.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Spearheading the bowling attack of defending champions Deccan Chargers in 2010, left-arm orthodox spinner Pragyan Ojha took 21 wickets in 16 matches at an economy rate of 7.29. What historic milestone did he achieve in IPL awards history?',
    a: ['he became the first spin bowler in ipl history to win the purple cap', 'purple cap'],
    fact: 'He became the first spin bowler in IPL history to win the Purple Cap.',
    why: 'Following fast-bowling winners Sohail Tanvir (2008) and RP Singh (2009), Ojha broke the pacers\' monopoly in 2010—a feat later matched only by Imran Tahir (2019) and Yuzvendra Chahal (2022).',
    factCheck: 'Ojha later joined Mumbai Indians in 2012, winning the 2013 IPL championship alongside Rohit Sharma. PART 10: FORGOTTEN INCIDENTS, REGULATORY CONTROVERSIES, AND OBSCURE GROUND REALITIES (Q181–Q200)'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2008, following Kings XI Punjab\'s 66-run win over Mumbai Indians at Mohali, broadcast cameras captured S. Sreesanth weeping uncontrollably on the field after Mumbai stand-in captain Harbhajan Singh struck him during the post-match handshake line. Following an inquiry by match referee Farokh Engineer, what unprecedented disciplinary penalty did the IPL impose on Harbhajan Singh?',
    a: ['harbhajan singh was banned for the remainder of the 2008 ipl season (11 matches) and forfeited his entire season salary/match fees', 'harbhajan singh'],
    fact: 'Harbhajan Singh was banned for the remainder of the 2008 IPL season (11 matches) and forfeited his entire season salary/match fees.',
    why: 'Found guilty of a Level 4.2 Code of Conduct breach, Harbhajan was suspended for the rest of the tournament, with Shaun Pollock taking over as Mumbai\'s interim captain.',
    factCheck: 'A separate BCCI disciplinary committee subsequently banned Harbhajan from five One-Day Internationals for India.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['harbhajan singh was banned for the remainder of the 2008 ipl season', 'harbhajan singh']
      },
      {
        label: 'ANSWER 2',
        answers: ['forfeited his entire season salary/match fees']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the early hours of May 16, 2013, following a match between Mumbai Indians and Rajasthan Royals at the Wankhede Stadium, the Delhi Police Special Cell raided Mumbai\'s Hotel Trident and arrested three active Rajasthan Royals cricketers on criminal charges of spot-fixing designated overs in collusion with bookmakers. Name all three arrested players.',
    a: ['s', 'sreesanth', 'ankeet chavan', 'ajit chandila'],
    fact: 'S.',
    why: 'The three players were accused of accepting bribes to concede pre-determined runs in specific overs against Pune Warriors India, Kings XI Punjab, and Mumbai Indians, resulting in life bans from the BCCI in September 2013 (Sreesanth\'s ban was later reduced to seven years by the Supreme Court in 2019).',
    factCheck: 'Former Rajasthan Royals cricketer Amit Singh was also arrested as a bookmaker intermediary who facilitated contact between bookies and players.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['s. sreesanth', 'sreesanth']
      },
      {
        label: 'ANSWER 2',
        answers: ['ankeet chavan']
      },
      {
        label: 'ANSWER 3',
        answers: ['and ajit chandila']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On July 14, 2015, the Supreme Court-appointed Justice R.M. Lodha Committee handed down a historic verdict suspending two founding IPL franchises for two seasons (2016 and 2017) following the illegal betting activities of team officials Gurunath Meiyappan and Raj Kundra. Name both suspended franchises.',
    a: ['chennai super kings and rajasthan royals', 'chennai super kings', 'rajasthan royals'],
    fact: 'Chennai Super Kings and Rajasthan Royals.',
    why: 'Meiyappan (CSK team principal) and Raj Kundra (RR co-owner) were banned for life for betting on IPL matches, triggering a mandatory two-year suspension of both franchises under IPL operational rules.',
    factCheck: 'Gujarat Lions and Rising Pune Supergiant were introduced as temporary two-year replacements for the 2016 and 2017 editions.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['chennai super kings']
      },
      {
        label: 'ANSWER 2',
        answers: ['rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2019 at Jaipur, with Chennai Super Kings needing 8 runs off the final three balls against Rajasthan Royals, Ben Stokes bowled a waist-high full toss to Mitchell Santner. Straight umpire Ulhas Gandhe initially raised his arm for a no-ball before revoking the call after square-leg umpire Bruce Oxenford declined to confirm it. Which CSK captain stormed onto the field of play from the dugout to confront both umpires, resulting in a 50% match fee fine?',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Dhoni strode onto the pitch to contest the revoked no-ball call, halting play for several minutes and receiving a 50% match-fee fine for a Level 2 breach of the IPL Code of Conduct.',
    factCheck: 'Despite the disruption, Mitchell Santner hit the final delivery from Ben Stokes for a straight six down the ground to seal victory for CSK.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2022 at the Wankhede Stadium, Delhi Capitals needed 36 runs off the final over against Rajasthan Royals when Rovman Powell hit three consecutive sixes off Obed McCoy—the third being a waist-high full toss that umpires Nitin Menon and Nikhil Patwardhan declined to refer to the third umpire as a no-ball. After Delhi captain Rishabh Pant gestured for his batters to walk off and forfeit the match, which Delhi assistant coach ran onto the pitch to confront the umpires, earning a one-match ban and a 100% match fee fine?',
    a: ['pravin amre'],
    fact: 'Pravin Amre.',
    why: 'Pant and bowling all-rounder Shardul Thakur were fined 100% and 50% of their match fees respectively, while assistant coach Pravin Amre received a one-match suspension for entering the playing surface.',
    factCheck: 'Obed McCoy regained composure after the interruption to close out a 15-run victory for Rajasthan Royals.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2012, following a KKR victory over Mumbai Indians at the Wankhede Stadium, a heated altercation broke out near the players\' pavilion between KKR principal owner Shah Rukh Khan and stadium security personnel over access to the ground for Khan\'s children and their friends. What punitive measure did the Mumbai Cricket Association (MCA) impose on Shah Rukh Khan?',
    a: ['a five-year ban from entering the wankhede stadium premises', 'wankhede', 'wankhede stadium'],
    fact: 'A five-year ban from entering the Wankhede Stadium premises.',
    why: 'The MCA managing committee barred Khan from entering the Wankhede Stadium for five years, though the association lifted the ban early in 2015.',
    factCheck: 'Despite the Wankhede ban, Shah Rukh Khan celebrated KKR\'s maiden championship title eleven days later at Chepauk in Chennai.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2014 at the Wankhede Stadium, after Mumbai Indians\' Kieron Pollard backed away from his stance mid-run-up and RCB fast bowler Mitchell Starc deliberately fired the ball at his legs anyway, what dangerous retaliatory action did Pollard take that earned him a 75% match-fee fine?',
    a: ['pollard hurled his cricket bat in the direction of mitchell starc', 'mitchell starc', 'pollard'],
    fact: 'Pollard hurled his cricket bat in the direction of Mitchell Starc.',
    why: 'The bat slipped out of Pollard\'s hand and crashed onto the turf roughly 30 feet away toward the covers; match referee Andy Pycroft fined Pollard 75% and Starc 50% of their match fees.',
    factCheck: 'Earlier in the very same over, Starc had collided with Rohit Sharma at the non-striker\'s end, escalating tensions prior to the bat-throwing incident.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2015 at Bengaluru, after New Zealand umpire Chris Gaffaney sternly warned Mumbai Indians fielder Kieron Pollard to stop engaging in constant verbal banter with RCB batter Chris Gayle, how did Pollard comically respond?',
    a: ['he walked to the mumbai indians dugout, grabbed a roll of white medical strapping tape, taped his mouth completely shut, and returned to his fielding position', 'mumbai indians'],
    fact: 'He walked to the Mumbai Indians dugout, grabbed a roll of white medical strapping tape, taped his mouth completely shut, and returned to his fielding position.',
    why: 'Pollard fielded for several overs with white medical tape across his lips to signify that the umpire had silenced him, removing it only when called upon to bowl.',
    factCheck: 'Gayle was dismissed for 10 off 24 balls as Mumbai Indians won by 18 runs.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['he walked to the mumbai indians dugout', 'mumbai indians']
      },
      {
        label: 'ANSWER 2',
        answers: ['grabbed a roll of white medical strapping tape']
      },
      {
        label: 'ANSWER 3',
        answers: ['taped his mouth completely shut']
      },
      {
        label: 'ANSWER 4',
        answers: ['and returned to his fielding position']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the IPL introduced mid-innings timeouts in South Africa in 2009, players and broadcasters strongly criticized the disruption to match tempo. What was the exact duration and timing of the timeout in 2009, and how was it restructured in 2010?',
    a: ['in 2009, it was a single mandatory 7', 'strategic timeouts'],
    fact: 'In 2009, it was a single mandatory 7.',
    why: 'Splitting the 7.5-minute stoppage into two 2.5-minute tactical windows reduced total stoppage time per innings from 7.5 to 5 minutes and restored rhythm to matches.',
    factCheck: 'During the 7.5-minute timeouts in South Africa in 2009, television networks conducted live on-field interviews with coaches and franchise owners.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['in 2009, it was a single mandatory 7.5-minute timeout per innings taken after the 10th over']
      },
      {
        label: 'ANSWER 2',
        answers: ['in 2010, it was reformed into two 2.5-minute strategic timeouts per innings']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Introduced ahead of the 2023 IPL season, what is the official name of the regulation that permits franchises to name five substitutes at the toss and introduce one substitute at any natural break in play to bat and bowl a full four-over quota in place of a starting XI player?',
    a: ['the impact player rule', 'the impact player'],
    fact: 'The Impact Player rule.',
    why: 'The Impact Player rule effectively turned IPL fixtures into 12-versus-12 contests, contributing directly to the 2024 batting explosion in which 250+ totals were breached eight times.',
    factCheck: 'Indian captain Rohit Sharma publicly criticized the rule in 2024, noting that it hindered the development of Indian all-rounders since teams rarely needed top-order batters to bowl.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While ICC international T20 playing conditions strictly limit bowlers to one shoulder-high bouncer per over, what rule modification did the BCCI introduce in the 2024 IPL to give fast bowlers greater tactical leverage against power-hitters?',
    a: ['bowlers were permitted to bowl two bouncers (short-pitched deliveries above shoulder height) per over', 'bowlers'],
    fact: 'Bowlers were permitted to bowl two bouncers (short-pitched deliveries above shoulder height) per over.',
    why: 'The IPL became the first major T20 tournament to allow two bouncers per over, helping fast bowlers disrupt batters pre-meditating scoops and front-foot swings.',
    factCheck: 'Fast bowlers such as Jasprit Bumrah, Pat Cummins, and Harshit Rana used the second bouncer extensively during the 2024 playoffs.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When Cauvery water-sharing protests forced Chennai Super Kings\' remaining six home fixtures in 2018 to be relocated from Chepauk to Pune\'s MCA Stadium, what extraordinary logistical gesture did CSK management organize for their local supporters?',
    a: ['they chartered a 14-coach special train named the \'whistle podu express\' to transport over 1,000 fans from chennai to pune and back with complimentary match tickets, accommodation, and meals', 'they', 'whistle podu express', 'chennai', 'pune'],
    fact: 'They chartered a 14-coach special train named the \'Whistle Podu Express\' to transport over 1,000 fans from Chennai to Pune and back with complimentary match tickets, accommodation, and meals.',
    why: 'CSK covered the entire rail journey, hotel stay, food, and match passes so their core fanbase could attend their adopted home clash against Rajasthan Royals in Pune.',
    factCheck: 'CSK won five of their six home fixtures in Pune on their way to lifting the 2018 trophy.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['they chartered a 14-coach special train named the \'whistle podu express\' to transport over 1']
      },
      {
        label: 'ANSWER 2',
        answers: ['000 fans from chennai to pune']
      },
      {
        label: 'ANSWER 3',
        answers: ['back with complimentary match tickets']
      },
      {
        label: 'ANSWER 4',
        answers: ['accommodation']
      },
      {
        label: 'ANSWER 5',
        answers: ['and meals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Minutes after presenting the 2010 IPL trophy to MS Dhoni at Navi Mumbai on April 25, 2010, IPL Chairman and Commissioner Lalit Modi was served a suspension notice via email from BCCI President Shashank Manohar containing 22 charges of financial impropriety and bid manipulation. Who succeeded Lalit Modi as interim Chairman of the IPL?',
    a: ['chirayu amin'],
    fact: 'Chirayu Amin.',
    why: 'Baroda Cricket Association chief Chirayu Amin was appointed interim IPL Chairman before Rajiv Shukla took over as full-time Chairman; Modi was permanently expelled by the BCCI in September 2013.',
    factCheck: 'The crisis had erupted weeks earlier when Modi publicly leaked the ownership structure and sweat equity details of the Kochi franchise on social media.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2016, acting on a Public Interest Litigation concerning severe drought in Marathwada and Vidarbha, the Bombay High Court ordered the BCCI to shift all 13 IPL matches scheduled in Maharashtra after April 30 out of the state. Which coastal city in Andhra Pradesh served as the adopted home ground for both Mumbai Indians and Rising Pune Supergiants?',
    a: ['visakhapatnam (dr', 'visakhapatnam', 'rajasekhara reddy', 'cricket stadium'],
    fact: 'Visakhapatnam (Dr.',
    why: 'Both Mumbai Indians and Rising Pune Supergiants played their relocated May 2016 home matches in Visakhapatnam, while the 2016 final was shifted from Mumbai to Bengaluru.',
    factCheck: 'It was in Visakhapatnam during this relocation that MS Dhoni chased 23 runs in the final over against Axar Patel to defeat Kings XI Punjab.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2023 season, the IPL became the first major men\'s T20 competition to allow teams to use their two allotted player reviews to challenge on-field umpires on what two non-dismissal calls?',
    a: ['wides and waist-high full-toss no-balls', 'wides'],
    fact: 'Wides and waist-high full-toss no-balls.',
    why: 'Captains or batters could signal a \'T\' to review off-side/leg-side wides and above-waist full tosses using Hawk-Eye ball-tracking and waist-height calibration cameras.',
    factCheck: 'The inaugural Women\'s Premier League (WPL) in March 2023 was the first BCCI tournament to trial wide and no-ball reviews before their rollout in the men\'s IPL.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['wides']
      },
      {
        label: 'ANSWER 2',
        answers: ['waist-high full-toss no-balls']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'After the BCCI terminated Kochi Tuskers Kerala in September 2011 for failing to submit an annual bank guarantee, the franchise initiated arbitration proceedings. In 2015, retired Supreme Court judge Justice R.C. Lahoti delivered an arbitral award against the BCCI. What did the arbitrator rule?',
    a: ['the termination was ruled illegal and wrongful because the bcci failed to provide the mandatory 30-day cure notice, ordering the bcci to pay kochi tuskers over ₹850 crore in damages plus 18% annual interest', 'kochi tuskers'],
    fact: 'The termination was ruled illegal and wrongful because the BCCI failed to provide the mandatory 30-day cure notice, ordering the BCCI to pay Kochi Tuskers over ₹850 crore in damages plus 18% annual interest.',
    why: 'Despite subsequent appeals, the Bombay High Court upheld the arbitral award against the BCCI.',
    factCheck: 'Because the BCCI declined to reinstate the franchise into the league, legal disputes over the final payout dragged on for over a decade.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['the termination was ruled illegal']
      },
      {
        label: 'ANSWER 2',
        answers: ['wrongful because the bcci failed to provide the mandatory 30-day cure notice']
      },
      {
        label: 'ANSWER 3',
        answers: ['ordering the bcci to pay kochi tuskers over ₹850 crore in damages plus 18% annual interest']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'After terminating Deccan Chargers in September 2012 over corporate insolvency and a missed ₹100 crore bank guarantee deadline, the BCCI floated a tender for a new Hyderabad franchise in October 2012. Which Chennai-based media group, owned by Kalanithi Maran, won the franchise rights for ₹85.05 crore per year to establish Sunrisers Hyderabad?',
    a: ['sun tv network', 'sun', 'network'],
    fact: 'Sun TV Network.',
    why: 'Sun TV Network acquired the Hyderabad rights on a five-year annual fee model and retained 20 players from the 2012 Deccan Chargers roster for their 2013 debut.',
    factCheck: 'Deccan Chronicle Holdings later won a ₹4,814 crore arbitration award against the BCCI in 2020, which was subsequently set aside by the Bombay High Court in 2021.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Introduced in the 2024 season to accelerate third-umpire reviews for stumpings, run-outs, and boundary catches, how does the \'Smart Replay System\' operate differently from traditional television umpire reviews?',
    a: ['the tv umpire sits directly alongside two hawk-eye operators, receiving instantaneous synchronized split-screen feeds from eight high-speed cameras directly—completely bypassing the television broadcast director', 'hawk', 'eye'],
    fact: 'The TV umpire sits directly alongside two Hawk-Eye operators, receiving instantaneous synchronized split-screen feeds from eight high-speed cameras directly—completely bypassing the television broadcast director.',
    why: 'Removing the broadcast director intermediary slashed review durations by nearly half and enabled simultaneous multi-angle views (such as crease and bail-dislodgement feeds side-by-side).',
    factCheck: 'The system also added dedicated boundary-rider cameras positioned at 90-degree angles to adjudicate relay catches along the ropes.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the Indian Ministry of Home Affairs declined to provide security cover during the 2009 Indian General Elections, IPL Commissioner Lalit Modi relocated the entire 59-match season to South Africa in just three weeks. Across how many South African cities was the 2009 edition staged?',
    a: ['eight cities (johannesburg, durban, centurion/pretoria, cape town, port elizabeth, east london, bloemfontein, and kimberley)', 'cape town', 'centurion', 'johannesburg', 'eight', 'durban', 'pretoria', 'port elizabeth', 'east london', 'bloemfontein'],
    fact: 'Eight cities (Johannesburg, Durban, Centurion/Pretoria, Cape Town, Port Elizabeth, East London, Bloemfontein, and Kimberley).',
    why: 'South Africa\'s time zone aligned closely with prime-time Indian television audiences, allowing the tournament to run smoothly from April 18 to May 24, 2009.',
    factCheck: 'During the 2014 Indian General Elections, the BCCI instead used a hybrid model, staging the first 20 matches in the UAE before returning to India.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On May 4, 2021, after multiple players and coaching staff across KKR, DC, SRH, and CSK tested positive for COVID-19 inside the Ahmedabad and Delhi bio-bubbles, what immediate decision did the BCCI and IPL Governing Council take after 29 matches?',
    a: ['the 2021 tournament was indefinitely suspended with immediate effect'],
    fact: 'The 2021 tournament was indefinitely suspended with immediate effect.',
    why: 'Positive cases involving Varun Chakaravarthy, Sandeep Warrier, Amit Mishra, Wriddhiman Saha, and Lakshmipathy Balaji forced an immediate halt, with the remaining 31 matches safely completed in the UAE in September–October 2021.',
    factCheck: 'Chennai Super Kings defeated Kolkata Knight Riders in the rescheduled Dubai final on October 15, 2021, to claim their fourth title. PART 11: THE TRAP ROOM: FACT-CHECK TRAPS, COMMON MISCONCEPTIONS, AND COMBINED CLUES (Q201–Q220)'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While dynasties like CSK (2010–2011) and MI (2019–2020) won back-to-back titles, which Indian leg-spinner achieved a personal three-peat by winning IPL championships in three consecutive seasons while representing three different franchises between 2016 and 2018?',
    a: ['karn sharma (sunrisers hyderabad in 2016, mumbai indians in 2017, and chennai super kings in 2018)', 'karn sharma', 'chennai super kings', 'mumbai indians', 'sunrisers hyderabad'],
    fact: 'Karn Sharma (Sunrisers Hyderabad in 2016, Mumbai Indians in 2017, and Chennai Super Kings in 2018).',
    why: 'Karn Sharma lifted the trophy with SRH in 2016, took 4/16 in Qualifier 2 and won the final with MI in 2017, and won his third consecutive title with CSK in 2018.',
    factCheck: 'Karn Sharma later represented Royal Challengers Bengaluru from 2022 to 2024.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On April 18, 2008, Praveen Kumar bowled the first legal delivery in IPL history to Sourav Ganguly at Bengaluru. How was the very first run of the tournament officially recorded on the scorecard, and who scored the first run off the bat?',
    a: ['the first run was recorded as an extra (a leg-bye off the first ball off ganguly\'s thigh pad); brendon mccullum scored the first run off the bat in the second over off zaheer khan', 'brendon mccullum', 'zaheer khan', 'ganguly', 'brendon'],
    fact: 'The first run was recorded as an extra (a leg-bye off the first ball off Ganguly\'s thigh pad); Brendon McCullum scored the first run off the bat in the second over off Zaheer Khan.',
    why: 'Praveen Kumar\'s opening delivery deflected off Ganguly\'s thigh pad for a leg-bye, and Ganguly did not score off the bat until the third over of the innings.',
    factCheck: 'Brendon McCullum also struck the tournament\'s first boundary (delivery 1.2) and first six (delivery 1.4), both off Zaheer Khan.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['the first run was recorded as an extra']
      },
      {
        label: 'ANSWER 2',
        answers: ['brendon mccullum scored the first run off the bat in the second over off zaheer khan', 'brendon mccullum', 'zaheer khan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Under Law 25.4.3 of the Laws of Cricket, a batter may retire their innings with the umpire\'s consent without injury, recorded as \'Retired Out\'. In April 2022 at the Wankhede Stadium, which Indian all-rounder walked off on 28 off 23 balls in the 19th over against Lucknow Super Giants to allow Riyan Parag to face the death overs, becoming the first player in IPL history to be recorded as \'Retired Out\'?',
    a: ['ravichandran ashwin (rajasthan royals)', 'ravichandran ashwin', 'rajasthan royals'],
    fact: 'Ravichandran Ashwin (Rajasthan Royals).',
    why: 'Ashwin voluntarily retired out after 18.2 overs so Riyan Parag (who hit 8 off 4 balls) could maximize the final balls in Rajasthan\'s 3-run victory.',
    factCheck: 'Punjab Kings\' Atharva Taide became the second player in IPL history to be retired out during a chase against Delhi Capitals in Dharamshala in 2023.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Despite scoring 5,162 IPL runs at a strike rate of 151.68 with three centuries and 40 half-centuries, AB de Villiers never won an Orange Cap. What was his highest single-season run tally, and in which edition did he achieve it?',
    a: ['687 runs in the 2016 season (finishing third behind virat kohli\'s 973 and david warner\'s 848)', 'virat kohli', 'david warner'],
    fact: '687 runs in the 2016 season (finishing third behind Virat Kohli\'s 973 and David Warner\'s 848).',
    why: 'Batting at No. 4 behind Chris Gayle and Virat Kohli limited de Villiers\'s volume compared to opening batters, though he won an all-time overseas record 25 Player of the Match awards.',
    factCheck: 'De Villiers struck 37 sixes in that 2016 campaign, including his unbeaten 129 off 52 balls against Gujarat Lions.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In October 2020 in Abu Dhabi, Royal Challengers Bangalore fast bowler Mohammed Siraj opened the bowling against Kolkata Knight Riders and returned final figures of 4-2-8-3. What unprecedented IPL bowling record did Siraj set during his first two overs?',
    a: ['two maiden overs in one match', 'back to back maiden overs', 'maiden double'],
    fact: 'He became the first bowler in IPL history to bowl two maiden overs in a single match—delivering back-to-back wicket-maiden overs (taking 3 wickets for 0 runs in his first 12 deliveries).',
    why: 'Siraj dismissed Rahul Tripathi and Nitish Rana in his first over without conceding a run, and removed Tom Banton in his second over for another maiden as KKR collapsed to 84/8.',
    factCheck: 'RCB chased down the 85-run target in 13.3 overs with eight wickets in hand.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only two cricketers in IPL history possess six championship winner\'s medals as players: Rohit Sharma (one with Deccan Chargers, five with Mumbai Indians) and which Indian middle-order batter who won three titles with Mumbai Indians and three titles with Chennai Super Kings?',
    a: ['ambati rayudu'],
    fact: 'Ambati Rayudu.',
    why: 'Rayudu won titles with MI in 2013, 2015, and 2017, and with CSK in 2018, 2021, and 2023.',
    factCheck: 'Hardik Pandya (4 with MI, 1 with GT), Jasprit Bumrah (5 with MI), and Kieron Pollard (5 with MI) sit directly behind them with five titles each.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Although Sohail Tanvir won the 2008 Purple Cap at the end of the season, the physical Purple Cap was not introduced until April 25, 2008. Which Australian fast-bowling legend playing for Delhi Daredevils topped the wicket charts on that date and became the first cricketer in history to physically don the Purple Cap on the field?',
    a: ['glenn mcgrath', 'glenn'],
    fact: 'Glenn McGrath.',
    why: 'McGrath led the tournament wicket tally on April 25, 2008, wearing the cap on the field before Tanvir overtook him later in the season.',
    factCheck: 'McGrath finished the 2008 season with 12 wickets in 14 matches at an economy rate of 6.61.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Similarly unveiled on April 25, 2008—a week into the inaugural season—who became the first player in IPL history to physically wear the Orange Cap during a match, courtesy of his 158* on opening night?',
    a: ['brendon mccullum (kolkata knight riders)', 'brendon mccullum', 'kolkata knight riders', 'brendon'],
    fact: 'Brendon McCullum (Kolkata Knight Riders).',
    why: 'McCullum wore the inaugural Orange Cap during KKR\'s fixture against Kings XI Punjab in Mohali on April 25, 2008, before Matthew Hayden and eventually Shaun Marsh took possession.',
    factCheck: 'McCullum\'s 158* stood as the highest individual score in IPL history for five years until Chris Gayle\'s 175* in 2013.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Despite winning the 2009 Emerging Player award and playing three seasons for Deccan Chargers (2008–2010), Rohit Sharma never captained the Hyderabad franchise. Identify the three overseas/Indian captains who led Deccan Chargers across its five-year existence (2008–2012).',
    a: ['v', 'adam gilchrist', 'laxman', 'kumar sangakkara', 'cameron white'],
    fact: 'V.',
    why: 'Rohit Sharma\'s first match as an IPL captain came in April 2013 when he succeeded Ricky Ponting at Mumbai Indians.',
    factCheck: 'Adam Gilchrist captained Deccan Chargers to the 2009 title in South Africa and the 2010 semi-finals.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['v.v.s. laxman']
      },
      {
        label: 'ANSWER 2',
        answers: ['adam gilchrist']
      },
      {
        label: 'ANSWER 3',
        answers: ['and kumar sangakkara']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only twice in IPL history has a bowler claimed a five-wicket haul while conceding exactly five runs (figures of 5/5): an Indian spin legend against Rajasthan Royals in Cape Town in 2009 (3.1-1-5-5), and an Uttarakhand fast bowler against Lucknow Super Giants in the 2023 Eliminator at Chennai (3.3-0-5-5). Identify both bowlers.',
    a: ['anil kumble (2009 for rcb) and akash madhwal (2023 for mumbai indians)', 'anil kumble', 'akash madhwal', 'mumbai indians', 'rcb'],
    fact: 'Anil Kumble (2009 for RCB) and Akash Madhwal (2023 for Mumbai Indians).',
    why: 'Kumble bowled Rajasthan out for 58 in 2009, while Akash Madhwal recorded the best bowling figures in IPL playoff history (5/5) to bowl LSG out for 101 in 2023.',
    factCheck: 'An engineer by qualification, Akash Madhwal played tennis-ball cricket in Uttarakhand before being scouted by Mumbai Indians.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['anil kumble']
      },
      {
        label: 'ANSWER 2',
        answers: ['akash madhwal']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In October 2021 at Abu Dhabi, Sunrisers Hyderabad all-rounder Mohammad Nabi set an all-time IPL record against Mumbai Indians by catching Rohit Sharma, Suryakumar Yadav, James Neesham, Krunal Pandya, and Nathan Coulter-Nile. What milestone did this performance establish?',
    a: ['the most catches taken by an outfield player (non-wicketkeeper) in a single ipl match (5 catches)'],
    fact: 'The most catches taken by an outfield player (non-wicketkeeper) in a single IPL match (5 catches).',
    why: 'No other non-wicketkeeper in IPL history has taken more than four catches in a single innings.',
    factCheck: 'Nabi\'s five catches equaled the overall single-match dismissal record for wicketkeepers held by Kumar Sangakkara (2011) and MS Dhoni (2013).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Shane Watson won the inaugural Player of the Tournament award in 2008 (472 runs and 17 wickets) for champions Rajasthan Royals. Yet his IPL career opened with an immediate dismissal in Rajasthan\'s first match at Delhi\'s Feroz Shah Kotla. What happened on Watson\'s very first delivery in the IPL, and who dismissed him?',
    a: ['he was dismissed for a golden duck (first ball), clean bowled by australian fast bowler glenn mcgrath', 'australian', 'glenn'],
    fact: 'He was dismissed for a golden duck (first ball), clean bowled by Australian fast bowler Glenn McGrath.',
    why: 'Watson fell first ball to McGrath as Rajasthan crashed to 129 all out and lost by 9 wickets to Delhi Daredevils before rebounding to win the championship.',
    factCheck: 'Watson also went wicketless (0/20 in 2 overs) in that opening fixture.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2018 at the Feroz Shah Kotla, a 20-year-old Delhi Daredevils wicketkeeper-batter smashed 128 not out off 63 balls (15 fours, 7 sixes) against Sunrisers Hyderabad—accounting for 68.4% of Delhi\'s 187/5—yet Delhi still lost by 9 wickets after Shikhar Dhawan (92*) and Kane Williamson (83*) shared an unbroken 176-run stand. Name this batter.',
    a: ['rishabh pant'],
    fact: 'Rishabh Pant.',
    why: 'Pant\'s 128* broke Murali Vijay\'s 127 (2010) to become the highest IPL score by an Indian batter at the time and the highest score in a losing cause.',
    factCheck: 'Pant took 26 runs off Bhuvneshwar Kumar\'s final over during that innings.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Seven of the eight founding IPL franchises began the inaugural 2008 season led by Indian captains. Which franchise was the sole team to appoint an overseas cricketer as its permanent captain at the outset of the 2008 tournament?',
    a: ['rajasthan royals (captained by australian leg-spinner shane warne)', 'shane warne', 'rajasthan royals', 'australian'],
    fact: 'Rajasthan Royals (captained by Australian leg-spinner Shane Warne).',
    why: 'While Sachin Tendulkar, Sourav Ganguly, Rahul Dravid, Yuvraj Singh, Virender Sehwag, V.V.S. Laxman, and MS Dhoni led the other seven franchises at launch, Shane Warne served as captain-coach of Rajasthan Royals and led them to the title.',
    factCheck: 'Shaun Pollock later captained Mumbai Indians in 2008 only as an interim stand-in after Harbhajan Singh\'s suspension and Sachin Tendulkar\'s injury.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the IPL expanded to ten teams in 2011 (and again in 2022), a full double round-robin would have required 90 league matches. How did the IPL Governing Council structure the group stage so that each franchise played exactly 14 league matches (70 league games total)?',
    a: ['two groups of five', 'group based scheduling', '14 league matches'],
    fact: 'The ten teams were divided into two virtual groups of five; each team played the other four teams in its own group twice (8 matches), four teams in the opposite group once (4 matches), and the remaining team in the opposite group twice (2 matches), totaling 14 matches per team.',
    why: 'This mathematical structure preserved balanced 14-match schedules while capping the full season (including playoffs) at 74 matches.',
    factCheck: 'In 2022, the virtual groups were seeded based on historical IPL championships and finals appearances.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['the ten teams were divided into two virtual groups of five; each team played the other four teams in its own group twice']
      },
      {
        label: 'ANSWER 2',
        answers: ['four teams in the opposite group once']
      },
      {
        label: 'ANSWER 3',
        answers: ['and the remaining team in the opposite group twice']
      },
      {
        label: 'ANSWER 4',
        answers: ['totaling 14 matches per team']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When Delhi Daredevils captain Zaheer Khan suffered a hamstring injury during the 2017 season, which Indian middle-order batter—who had scored a Test triple-century months earlier but remained uncapped in white-ball cricket—stepped in to become the first uncapped T20 cricketer to captain an IPL franchise?',
    a: ['karun nair'],
    fact: 'Karun Nair.',
    why: 'Nair captained Delhi Daredevils in three matches in May 2017, winning two—including a 209-run chase against Gujarat Lions powered by Rishabh Pant\'s 97 and Sanju Samson\'s 61.',
    factCheck: 'Nair later scored a century for Delhi Capitals in the 2025/2026 era upon returning to the franchise.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Representing Mumbai Indians exclusively across thirteen consecutive seasons (2010–2022), which Trinidadian all-rounder holds the all-time IPL record for the most appearances by an overseas cricketer for a single franchise (189 matches, 3,412 runs, 223 sixes, 69 wickets, and five championship titles)?',
    a: ['kieron pollard'],
    fact: 'Kieron Pollard.',
    why: 'Pollard\'s 189 appearances for MI sit behind only Virat Kohli (RCB) and MS Dhoni (CSK) among single-franchise appearance records.',
    factCheck: 'Immediately upon retiring as a player in late 2022, Pollard was appointed Mumbai Indians\' batting coach.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Finishing dead last (8th) in the inaugural 2008 season with just two wins, Deccan Chargers underwent a dramatic overhaul under coach Darren Lehmann and newly appointed captain Adam Gilchrist in 2009, defeating RCB in the Johannesburg final. What unique distinction did Deccan Chargers establish with this triumph?',
    a: ['they became the first and only franchise in ipl history to win the championship title in the very next edition immediately after finishing in last place (wooden spoon) the previous year', 'they'],
    fact: 'They became the first and only franchise in IPL history to win the championship title in the very next edition immediately after finishing in last place (wooden spoon) the previous year.',
    why: 'No other franchise in IPL history has climbed from last place on the points table to tournament champions in consecutive seasons.',
    factCheck: 'Deccan Chargers also replaced their 2008 beige-and-black kit with a new blue-and-silver identity ahead of the 2009 season.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['they became the first']
      },
      {
        label: 'ANSWER 2',
        answers: ['only franchise in ipl history to win the championship title in the very next edition immediately after finishing in last place (wooden spoon) the previous year']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In a do-or-die final league match at Dharamshala in April 2010, Chennai Super Kings needed 16 runs off Irfan Pathan\'s final over to reach the semi-finals. MS Dhoni blasted 4, 2, 6, 6 off the first four balls (finishing on 54* off 29). What uncharacteristic celebratory gesture did Dhoni make immediately upon striking the winning six over long-on?',
    a: ['he punched his own helmet/jaw with his right fist in an eruption of emotion'],
    fact: 'He punched his own helmet/jaw with his right fist in an eruption of emotion.',
    why: 'Normally stoic on the field, Dhoni later explained that the immense pressure of qualifying for the semi-finals after a poor start to 2010 triggered the rare emotional outburst.',
    factCheck: 'CSK went on to defeat Deccan Chargers in the semi-final and Mumbai Indians in the final to win their maiden championship.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The record for the most expensive over in IPL history stands at 37 runs, achieved by Chris Gayle against Prasanth Parameswaran in 2011 and matched by Ravindra Jadeja against RCB\'s Harshal Patel at the Wankhede Stadium in 2021. Reconstruct the exact seven-ball scoring sequence of Jadeja\'s 37-run assault in the 20th over.',
    a: ['6, 6, 6 + no-ball, 6, 2, 6, 4 (37 runs total)'],
    fact: '6, 6, 6 + No-Ball, 6, 2, 6, 4 (37 runs total).',
    why: 'Jadeja hit five sixes (including one off a waist-high no-ball), ran a two, and hit a final-ball four to vault CSK from 154/4 to 191/4.',
    factCheck: 'Before that final over, Harshal Patel had figures of 3-0-14-3; he finished with 4-0-51-3.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only two batters in IPL history have struck six fours in a single six-ball over: Ajinkya Rahane (against RCB\'s Sreenath Aravind in 2012) and Prithvi Shaw (against KKR\'s Shivam Mavi in Ahmedabad in 2021). What unique distinction makes Prithvi Shaw\'s feat even rarer than Rahane\'s?',
    a: ['prithvi shaw hit six consecutive fours in the very first over of the innings', 'prithvi shaw'],
    fact: 'Prithvi Shaw hit six consecutive fours in the very first over of the innings.',
    why: 'Facing Shivam Mavi in the opening over of Delhi\'s chase of 155, Shaw struck 4, 4, 4, 4, 4, 4 (plus a wide on the first attempted delivery, yielding 25 runs in the over).',
    factCheck: 'Ajinkya Rahane\'s six boundaries in 2012 occurred in the 14th over of Rajasthan Royals\' innings at Bengaluru.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2024 at New Delhi, Sunrisers Hyderabad openers Travis Head (84 off 26) and Abhishek Sharma (40 off 10) raced to the team hundred in just 30 legal deliveries (5.0 overs) against Delhi Capitals. How many runs did SRH accumulate at the end of the mandatory 6-over powerplay, setting an all-time men\'s T20 record?',
    a: ['125 runs for 0 wickets in 6 overs (125/0)'],
    fact: '125 runs for 0 wickets in 6 overs (125/0).',
    why: 'SRH struck 13 fours and 11 sixes inside the first six overs, obliterating the previous T20 powerplay benchmark of 106 held by Nottinghamshire.',
    factCheck: 'SRH finished on 266/7 and won by 67 runs as Delhi Capitals were bowled out for 199.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2016 at Bengaluru, Virat Kohli (109 off 55) and AB de Villiers (129* off 52) shared a 229-run second-wicket stand in 96 balls against Gujarat Lions. Alongside holding the record for the highest partnership in IPL history, what unique distinction did that innings achieve regarding individual centuries?',
    a: ['it was the first time in ipl history that two batters scored centuries in the same innings of a match'],
    fact: 'It was the first time in IPL history that two batters scored centuries in the same innings of a match.',
    why: 'Both de Villiers and Kohli reached triple figures during their 229-run stand, powering RCB to 248/3 and a 144-run victory.',
    factCheck: 'The feat of twin centuries in the same IPL innings was later repeated by Jonny Bairstow and David Warner for Sunrisers Hyderabad against RCB in 2019.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In September 2020 in Dubai, chasing RCB\'s 201/3, Mumbai Indians recovered from 78/4 via Kieron Pollard (60* off 24) and a young Jharkhand wicketkeeper who smashed two consecutive sixes in the final over to reach 99 before holing out on the boundary with 5 needed off 2 balls. Pollard hit a final-ball four to tie the match. Identify the batter dismissed on 99 and the team that won the ensuing Super Over.',
    a: ['ishan kishan (99 off 58 balls) — royal challengers bangalore won the super over', 'royal challengers bangalore', 'ishan kishan', 'super over'],
    fact: 'Ishan Kishan (99 off 58 balls) — Royal Challengers Bangalore won the Super Over.',
    why: 'Navdeep Saini restricted MI to 7 runs in the Super Over, and Virat Kohli and AB de Villiers chased 8 off Jasprit Bumrah on the final ball.',
    factCheck: 'Kishan became the third batter in IPL history to be dismissed for 99, following Virat Kohli (2013) and Prithvi Shaw (2019).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In IPL history, two overseas cricket legends stand atop the coaching leaderboard with multiple championships: a former New Zealand captain who has coached Chennai Super Kings since 2009 (five titles), and a Sri Lankan batting icon who coached Mumbai Indians to three titles in four years (2017, 2019, 2020). Identify both head coaches.',
    a: ['stephen fleming (csk) and mahela jayawardene (mi)', 'csk', 'mi', 'stephen fleming', 'mahela jayawardene'],
    fact: 'Stephen Fleming (CSK) and Mahela Jayawardene (MI).',
    why: 'Fleming guided CSK to titles in 2010, 2011, 2018, 2021, and 2023 alongside MS Dhoni, while Jayawardene oversaw Mumbai\'s 2017, 2019, and 2020 triumphs alongside Rohit Sharma.',
    factCheck: 'Trevor Bayliss is the only other head coach to win multiple IPL titles, guiding Kolkata Knight Riders to championships in 2012 and 2014.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['stephen fleming']
      },
      {
        label: 'ANSWER 2',
        answers: ['mahela jayawardene']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Replicating the 2016 feat of Virat Kohli and AB de Villiers, which two Sunrisers Hyderabad opening batters shared a 185-run stand against Royal Challengers Bangalore in Hyderabad in March 2019, with both reaching centuries in the same innings?',
    a: ['jonny bairstow (114 off 56 balls) and david warner (100* off 55 balls)', 'david warner', 'jonny bairstow'],
    fact: 'Jonny Bairstow (114 off 56 balls) and David Warner (100* off 55 balls).',
    why: 'Bairstow (in his debut IPL season) and Warner powered SRH to 231/2 before Mohammad Nabi took 4/11 to bowl RCB out for 113.',
    factCheck: 'Bairstow\'s 114 off 56 balls was the highest score by a Sunrisers Hyderabad batter at the time.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['jonny bairstow']
      },
      {
        label: 'ANSWER 2',
        answers: ['david warner']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only three cricketers in IPL history have won the championship in their very first season as an IPL captain: Shane Warne (Rajasthan Royals, 2008), Rohit Sharma (Mumbai Indians, 2013), and which Indian all-rounder who achieved the feat in 2022 while captaining an expansion franchise in its debut season?',
    a: ['hardik pandya (gujarat titans, 2022)', 'hardik pandya', 'gujarat titans'],
    fact: 'Hardik Pandya (Gujarat Titans, 2022).',
    why: 'Having never previously captained a senior professional side, Hardik led Gujarat Titans to top spot on the table and won Player of the Match in the final (3/17 and 34).',
    factCheck: 'Hardik also scored 487 runs across the 2022 season, finishing as Gujarat Titans\' leading run-scorer.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In April 2018 at the Wankhede Stadium, missing Bhuvneshwar Kumar, Sunrisers Hyderabad collapsed to 118 all out in 18.4 overs against Mumbai Indians. Against a batting lineup featuring Rohit Sharma, Suryakumar Yadav, Kieron Pollard, and the Pandya brothers, SRH bowled Mumbai out for just 87 in 18.5 overs to win by 31 runs. Which SRH fast bowler led the wickets column with 3/23, and what were Rashid Khan\'s figures in that spell?',
    a: ['siddarth kaul (3/23); rashid khan bowled 4 overs for 11 runs with 2 wickets (4-0-11-2, including 16 dot balls)', 'rashid khan', 'siddarth kaul'],
    fact: 'Siddarth Kaul (3/23); Rashid Khan bowled 4 overs for 11 runs with 2 wickets (4-0-11-2, including 16 dot balls).',
    why: 'Backed by Basil Thampi (2/4) and Sandeep Sharma (1/9), Kaul and Rashid strangled Mumbai Indians to 87 all out—the lowest total ever defended by bowling the opposition out completely.',
    factCheck: 'Only Suryakumar Yadav (34) and Krunal Pandya (24) reached double figures for Mumbai Indians.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['siddarth kaul']
      },
      {
        label: 'ANSWER 2',
        answers: ['rashid khan bowled 4 overs for 11 runs with 2 wickets', 'rashid khan']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In May 2023 at Eden Gardens, Kolkata Knight Riders captain Nitish Rana opened the bowling with his part-time off-spin against Rajasthan Royals. Which 21-year-old left-handed opener stepped down the pitch to launch the very first legal delivery of the chase over long-on for six, followed by another six off the second ball, igniting a record 13-ball half-century?',
    a: ['yashasvi jaiswal'],
    fact: 'Yashasvi Jaiswal.',
    why: 'Jaiswal took 26 runs off Rana\'s opening over (6, 6, 4, 4, 2, 4) on his way to an unbeaten 98 off 47 balls.',
    factCheck: 'Jaiswal\'s 13-ball fifty remains the fastest half-century in IPL history.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While batters like Virat Kohli and MS Dhoni appeared in every IPL season from 2008 to 2024, physical wear and auction turnover prevented any specialist bowler from playing all seventeen editions. Which Indian leg-spinner—representing Delhi Daredevils/Capitals, Deccan Chargers, Sunrisers Hyderabad, and Lucknow Super Giants—holds the longevity record of taking wickets across sixteen different IPL editions (missing only 2022 when he went unsold)?',
    a: ['amit mishra'],
    fact: 'Amit Mishra.',
    why: 'Mishra took wickets in every edition from 2008 through 2021, went unsold in 2022, and returned with Lucknow Super Giants in 2023 and 2024 to claim wickets across 16 distinct IPL seasons.',
    factCheck: 'Fellow veteran leg-spinner Piyush Chawla also appeared across 16 seasons (missing only 2022).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Having staged fixtures across thirteen venues since 22 March, the 18th edition of the IPL was abruptly suspended on 9 May 2025. A revised itinerary appeared three days later, and play resumed later that month compressed into fewer than half the original grounds. Exactly how many days elapsed between the suspension announcement and the first rescheduled match?',
    a: ['eight days', '8 days', '9 may to 17 may'],
    fact: 'Eight days (9 May to 17 May 2025).',
    why: 'The suspension was announced on 9 May 2025, the revised schedule was published on 12 May, and league play resumed on 17 May across six venues—Ahmedabad, Bengaluru, Delhi, Jaipur, Lucknow, and Mullanpur—instead of the original thirteen. All 74 scheduled matches were completed by 3 June.',
    factCheck: 'The tournament window originally announced in November 2024 was 14 March to 25 May; a January 2025 adjustment moved the start to 21 March before the curtain-raiser actually took place on 22 March. The May interruption pushed the climax nine days beyond the original 25 May finale.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the 2025 fixtures were unveiled in February, the opening pair of playoff matches was allotted to a southern venue and the closing pair to an eastern ground. Following the May suspension, the entire knockout phase was shifted to two northern and western venues. Reconstruct the original and revised playoff venues along with the rescheduled final date.',
    a: ['original qualifier 1 & eliminator venue: rajiv gandhi international cricket stadium, hyderabad original qualifier 2 & final venue: eden gardens, kolkata revised qualifier 1 & eliminator venue: maharaja yadavindra singh international cricket stadium, mullanpur revised final date: 3 june 2025', 'eden gardens', 'rajiv gandhi', 'original qualifier', 'rajiv gandhi international cricket stadium', 'hyderabad original qualifier', 'kolkata revised qualifier', 'maharaja yadavindra singh international cricket stadium', 'mullanpur revised final', 'june'],
    fact: 'Original Qualifier 1 & Eliminator venue: Rajiv Gandhi International Cricket Stadium, Hyderabad Original Qualifier 2 & Final venue: Eden Gardens, Kolkata Revised Qualifier 1 & Eliminator venue: Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur Revised Final date: 3 June 2025.',
    why: 'The 16 February 2025 schedule placed Qualifier 1 and the Eliminator in Hyderabad (20–21 May) and Qualifier 2 and the final in Kolkata (23 and 25 May). On 20 May, the BCCI reassigned Qualifier 1 and the Eliminator to Mullanpur (29–30 May) and Qualifier 2 and the final to Narendra Modi Stadium, Ahmedabad (1 and 3 June).',
    factCheck: 'The Mullanpur ground is widely referred to as the New PCA Stadium, while the Hyderabad venue is known locally as Uppal.',
    parts: [
      {
        label: 'Original Qualifier 1 & Eliminator venue',
        answers: ['rajiv gandhi international cricket stadium, hyderabad', 'rajiv gandhi']
      },
      {
        label: 'Original Qualifier 2 & Final venue',
        answers: ['eden gardens, kolkata', 'eden gardens']
      },
      {
        label: 'Revised Qualifier 1 & Eliminator venue',
        answers: ['maharaja yadavindra singh international cricket stadium, mullanpur']
      },
      {
        label: 'Revised Final date',
        answers: ['3 june 2025']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When play resumed in mid-May 2025, franchises were permitted to sign short-term substitutes to cover clashes with bilateral West Indies tours and the World Test Championship final. However, the governing council attached a strict squad-building restriction to these emergency contracts. What was that condition?',
    a: ['temporary replacement players could not be retained', 'not eligible for retention in 2026', 'temporary signings barred from 2026 retention'],
    fact: 'Temporary replacement players were ineligible for retention ahead of the 2026 auction.',
    why: 'To prevent franchises from bypassing auction dynamics via mid-season emergency signings, the BCCI ruled that temporary replacements drafted after the May restart could not be retained for 2026; teams had to release them into the auction pool if they wished to re-sign them.',
    factCheck: 'This rule operated alongside the mega-auction regulation under which players who pulled out after being bought without a verified medical or legitimate reason faced a two-year IPL ban.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the conclusion of the 2025 league stage, two franchises finished tied at the top of the table with identical records: nine wins, four defeats, one no-result, and 19 points. Which franchise claimed first place on the tiebreaker, and what was the exact margin separating their net run rates?',
    a: ['punjab kings', 'pbks', '0.372 vs 0.301'],
    fact: 'Punjab Kings claimed first place with a net run rate of +0.',
    why: 'Winning seven of their final nine league matches lifted Punjab Kings to +0.372, narrowly ahead of RCB\'s +0.301. Both teams advanced to Qualifier 1, where RCB overturned the league-table order with a comprehensive victory.',
    factCheck: 'It was the first time in franchise history that Punjab Kings topped the IPL league standings.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Two founding franchises—with six IPL titles between them—finished the 2025 league phase locked on eight points with four wins and ten defeats each. One had seen a five-time winning skipper resume the captaincy mid-season, while the other had a young all-rounder deputise at the start of the campaign. Which franchise suffered its first-ever bottom-place finish?',
    a: ['chennai super kings', 'csk'],
    fact: 'Chennai Super Kings.',
    why: 'Both Rajasthan Royals and Chennai Super Kings ended on eight points from 14 games, but CSK\'s net run rate of −0.647 fell behind Rajasthan\'s −0.549, consigning Chennai to 10th place for the first time in IPL history.',
    factCheck: 'CSK\'s slump followed Ruturaj Gaikwad\'s withdrawal after five matches, prompting MS Dhoni to take over as captain, while Riyan Parag stood in for an injured Sanju Samson at Rajasthan.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2025, one franchise finished fourth on the table with 16 points—trailing three teams on 19, 19, and 18 points—yet posted a net run rate of +1.142, nearly triple that of the table-toppers. They went on to win the Eliminator before falling in Qualifier 2. Identify the franchise.',
    a: ['mumbai indians', 'mi'],
    fact: 'Mumbai Indians.',
    why: 'Despite losing their season opener to Chennai Super Kings, Mumbai Indians compiled the league\'s highest net run rate (+1.142) from eight wins and six losses. They piled up 228/5 to eliminate Gujarat Titans before losing Qualifier 2 to Punjab Kings.',
    factCheck: 'Mumbai\'s 228/5 in the Eliminator was the highest team total of the 2025 playoffs.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The defending champions entered the 2025 season under a veteran domestic head coach and a newly appointed Indian test batter as skipper. With five wins, seven losses, and two washouts, they were eliminated well before the knockouts. Which franchise suffered this title defence collapse, and where did they finish?',
    a: ['kolkata knight riders eighth', 'kkr 8th'],
    fact: 'Kolkata Knight Riders, who finished eighth with 12 points.',
    why: 'Coached by Chandrakant Pandit and captained by Ajinkya Rahane, 2024 champions KKR ended with 12 points and a net run rate of −0.305, missing the playoffs for the first time since 2022.',
    factCheck: 'KKR\'s two washed-out fixtures came against Punjab Kings on 26 April and Royal Challengers Bengaluru on 17 May—the very night the tournament resumed.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'After spending heavily at the Jeddah mega auction and appointing an all-rounder as captain, a northern franchise finished the 2025 league stage with seven wins, six losses, and one washout for 15 points (NRR −0.011), finishing fifth. How many points separated them from the final playoff berth, and which team took fourth?',
    a: ['one point mumbai indians', '1 point mi'],
    fact: 'One point; Mumbai Indians took fourth place with 16 points.',
    why: 'Delhi Capitals finished on 15 points under captain Axar Patel, one point behind Mumbai Indians (16) and ahead of sixth-placed Sunrisers Hyderabad (13).',
    factCheck: 'Only three points separated fifth place (15) from seventh place (12) in one of the tightest mid-table finishes of the ten-team era.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['one point']
      },
      {
        label: 'ANSWER 2',
        answers: ['mumbai indians took fourth place with 16 points', 'mumbai indians']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Retained for ₹8.5 crore ahead of the Jeddah mega auction, a left-handed top-order batter amassed 759 runs in 2025 to become the youngest Orange Cap winner at the time, sweeping the Emerging Player, Most Fours, and Fantasy Player awards in the same campaign. Identify him.',
    a: ['sai sudharsan'],
    fact: 'Sai Sudharsan.',
    why: 'Opening alongside captain Shubman Gill for Gujarat Titans, Sai Sudharsan scored 759 runs (average 54.21, 88 fours) to capture four individual prizes at the 2025 awards ceremony.',
    factCheck: 'Sudharsan had earlier announced himself on the big stage with a 96 in the rain-affected 2023 IPL final against Chennai Super Kings.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While an opener from the 2022 champions secured the 2025 Orange Cap, a right-arm fast bowler from the very same franchise took 25 wickets in 14 matches to win the Purple Cap. Bought for ₹10.75 crore at the Jeddah mega auction, who was this bowler?',
    a: ['prasidh krishna'],
    fact: 'Prasidh Krishna.',
    why: 'Prasidh Krishna claimed 25 wickets for Gujarat Titans in 2025 to win the Purple Cap and ₹10 lakh, giving GT both headline individual caps despite their Eliminator exit.',
    factCheck: 'Gujarat Titans became one of the rare franchises to house both the Orange Cap and Purple Cap winners in the same season without reaching the final.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Two specialist prizes at the 2025 awards went to overseas and domestic stars at opposite ends of the playoff picture: the Maximum Sixes award went to a Trinidadian left-hander whose franchise finished seventh, while the Most Dot Balls prize went to a former RCB seamer representing the third-placed side. Name both winners and their 2025 franchises.',
    a: ['most sixes: nicholas pooran (lucknow super giants) most dot balls: mohammed siraj (gujarat titans)', 'nicholas pooran', 'mohammed siraj', 'gujarat titans', 'lucknow super giants', 'most'],
    fact: 'Most sixes: Nicholas Pooran (Lucknow Super Giants) Most dot balls: Mohammed Siraj (Gujarat Titans).',
    why: 'Nicholas Pooran cleared the ropes 40 times for seventh-placed LSG (retained at ₹21 crore), while Mohammed Siraj led the dot-ball tally in his debut season with Gujarat Titans after moving from RCB for ₹12.25 crore.',
    factCheck: 'Siraj went on to retain the Most Dot Balls award in 2026 as well.',
    parts: [
      {
        label: 'Most sixes',
        answers: ['nicholas pooran (lucknow super giants)', 'nicholas pooran', 'lucknow super giants']
      },
      {
        label: 'Most dot balls',
        answers: ['mohammed siraj (gujarat titans)', 'mohammed siraj', 'gujarat titans']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2025 awards night, a Sri Lankan all-rounder from the sixth-placed team won Catch of the Season, a northern capital venue won the ₹50 lakh Best Pitch prize, and the wooden-spoon finishers took the Team Fair Play award. Identify all three recipients.',
    a: ['catch of the season: kamindu mendis (sunrisers hyderabad) best pitch: arun jaitley cricket stadium, delhi fair play team: chennai super kings', 'chennai super kings', 'sunrisers hyderabad', 'arun jaitley', 'kamindu mendis', 'best', 'arun jaitley cricket stadium', 'delhi fair'],
    fact: 'Catch of the season: Kamindu Mendis (Sunrisers Hyderabad) Best pitch: Arun Jaitley Cricket Stadium, Delhi Fair play team: Chennai Super Kings.',
    why: 'Kamindu Mendis of SRH won Catch of the Season, Delhi\'s Arun Jaitley Stadium claimed the ₹50 lakh groundstaff prize, and CSK won the Fair Play award despite finishing 10th on net run rate.',
    factCheck: 'Fair Play standings are compiled from match-by-match umpire ratings rather than league points.',
    parts: [
      {
        label: 'Catch of the season',
        answers: ['kamindu mendis (sunrisers hyderabad)', 'sunrisers hyderabad']
      },
      {
        label: 'Best pitch',
        answers: ['arun jaitley cricket stadium, delhi', 'arun jaitley']
      },
      {
        label: 'Fair play team',
        answers: ['chennai super kings']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Only one franchise in 2025 housed both the leading run-scorer (759 runs) and the leading wicket-taker (25 wickets), yet their campaign ended in the Eliminator when they conceded 228/5 at Mullanpur. Identify this franchise.',
    a: ['gujarat titans', 'gt'],
    fact: 'Gujarat Titans.',
    why: 'Despite Sai Sudharsan\'s Orange Cap and Prasidh Krishna\'s Purple Cap, third-placed Gujarat Titans (18 points) were knocked out by fourth-placed Mumbai Indians in the rescheduled Eliminator.',
    factCheck: 'Skipper Shubman Gill\'s 84 in the chase fell short by 20 runs against Mumbai\'s 228/5.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While individual player categories at the 2025 awards carried ₹10 lakh each, the Best Pitch award carried ₹50 lakh and went to the home ground of the franchise that missed the playoffs by a single point in fifth place. Which stadium won it?',
    a: ['arun jaitley stadium', 'delhi'],
    fact: 'Arun Jaitley Cricket Stadium, Delhi.',
    why: 'The home venue of fifth-placed Delhi Capitals (15 points) was awarded the ₹50 lakh Best Pitch trophy for the 2025 season.',
    factCheck: 'In 2026, the ₹50 lakh Best Pitch award moved east to Kolkata\'s Eden Gardens.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Carrying ₹10 lakh, a trophy, and a brand-new car, the 2025 award for highest batting strike rate was won by the teenage opener whose 101 off 38 balls lit up Jaipur—and he went on to retain the exact same prize in 2026. Who is he?',
    a: ['vaibhav sooryavanshi', 'vaibhav suryavanshi'],
    fact: 'Vaibhav Sooryavanshi.',
    why: 'Vaibhav Sooryavanshi won the Super Striker / Highest Strike Rate award in both 2025 and 2026, becoming a back-to-back recipient of the prize and car.',
    factCheck: 'While Sai Sudharsan won Emerging Player in 2025, Sooryavanshi swept Emerging Player, Orange Cap, MVP, Most Sixes, and Highest Strike Rate in 2026.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'From 2008 through 2024, the IPL enforced its own standalone disciplinary framework for on-field offences and penalties. Starting with the 2025 edition, the league retired its domestic rulebook in favour of a global standard used in international Twenty20 cricket. Which code did the IPL adopt?',
    a: ['icc code of conduct', 'icc code of conduct for t20is', 'icc code'],
    fact: 'The ICC Code of Conduct for Twenty20 Internationals.',
    why: 'Effective from the 2025 season, the IPL aligned its on-field disciplinary offences, demerit points, and hearing procedures directly with the ICC Code of Conduct governing T20Is.',
    factCheck: 'This administrative change did not alter match-day playing conditions such as the Impact Player rule or wide/no-ball DRS reviews.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'The 19th edition of the IPL opened in Bengaluru with the defending champions hosting Sunrisers Hyderabad and concluded in Ahmedabad with the title decider on the final day of May. Retaining the ten-team, 70-league-plus-four-playoff structure for a fifth straight year, state the branded title, exact start and end dates, total matches, and number of venues.',
    a: ['19th edition', '28 march to 31 may 2026', 'tata ipl 2026', '74 matches', '13 venues'],
    fact: 'TATA IPL 2026; played from 28 March to 31 May 2026 across 74 matches and 13 venues.',
    why: 'Opening at M. Chinnaswamy Stadium on 28 March and concluding at Narendra Modi Stadium on 31 May, TATA IPL 2026 comprised 70 league matches and four playoff games across 13 Indian stadiums.',
    factCheck: 'Despite earlier Governing Council announcements projecting an expansion to 84 matches in 2026, the 74-match format was retained for a fifth consecutive season (2022–2026).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['tata ipl 2026; played from 28 march to 31 may 2026 across 74 matches']
      },
      {
        label: 'ANSWER 2',
        answers: ['13 venues']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2026, the ten franchises were divided into two five-team groups—not by prior-season standings, but by a historical metric that placed five-time champions Chennai and Mumbai in opposite pools. How were the groups seeded, and how many times did each franchise play within its own group versus the opposite group?',
    a: ['by number of titles won', 'once against own group', 'twice against other group', '14 league matches each'],
    fact: 'Seeded by total IPL titles won; each team played its four intra-group rivals once and the five cross-group rivals twice (14 league matches total).',
    why: 'Group A comprised CSK (5 titles), KKR (3), RR (1), RCB (1), and PBKS (0), while Group B comprised MI (5), SRH (1), GT (1), DC (0), and LSG (0). Each team played 14 games, with the top four on the combined table advancing to the playoffs.',
    factCheck: 'This reversed the 2025 pattern, where teams had played intra-group opponents twice and cross-group opponents once.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['seeded by total ipl titles won; each team played its four intra-group rivals once']
      },
      {
        label: 'ANSWER 2',
        answers: ['the five cross-group rivals twice']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the 2026 awards ceremony, a 15-year-old opener from Rajasthan pulled off a clean sweep never before seen in IPL history: winning the Orange Cap (776 runs), Most Valuable Player (436.5 points), Emerging Player, Most Sixes (72), and Highest Strike Rate (237.30). Name this prodigy.',
    a: ['vaibhav sooryavanshi', 'vaibhav suryavanshi'],
    fact: 'Vaibhav Sooryavanshi.',
    why: 'Vaibhav Sooryavanshi\'s 436.5 MVP points edged Purple Cap winner Kagiso Rabada (427.0), making him the first cricketer to sweep five major end-of-season honours in a single IPL campaign.',
    factCheck: 'He also became only the third player in IPL history to win the Orange Cap and Emerging Player in the same season, after Ruturaj Gaikwad (2021) and Sai Sudharsan (2025).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While a 15-year-old claimed the 2026 Orange Cap with 776 runs, the next four spots on the season\'s run chart were filled by two openers from the runners-up (separated by 10 runs), the 2026 final\'s Player of the Match (675), and a South African keeper-batter from Hyderabad (624). Name the four batters in descending order.',
    a: ['shubman gill 732', 'sai sudharsan 722', 'virat kohli 675', 'heinrich klaasen 624'],
    fact: 'Shubman Gill (732), Sai Sudharsan (722), Virat Kohli (675), and Heinrich Klaasen (624).',
    why: 'Shubman Gill\'s 104 in Qualifier 2 pushed him to 732 runs—10 clear of opening partner Sai Sudharsan (722)—while Virat Kohli\'s 75* in the final took him to 675, ahead of SRH\'s Heinrich Klaasen (624).',
    factCheck: 'Together, Gill and Sudharsan also became the first pair in men\'s T20 history to register 11 century partnerships during the 2026 season.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['shubman gill']
      },
      {
        label: 'ANSWER 2',
        answers: ['sai sudharsan']
      },
      {
        label: 'ANSWER 3',
        answers: ['virat kohli']
      },
      {
        label: 'ANSWER 4',
        answers: ['and heinrich klaasen']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Six years after winning his first Purple Cap with 30 wickets for Delhi Capitals in 2020, a South African pace spearhead claimed 29 wickets in 2026 to win his second—finishing one wicket ahead of an RCB veteran seamer (28) and four ahead of an English fast bowler at Rajasthan (25). Identify the 2026 Purple Cap winner and his franchise.',
    a: ['kagiso rabada', 'gujarat titans'],
    fact: 'Kagiso Rabada, representing Gujarat Titans.',
    why: 'Kagiso Rabada took 29 wickets for Gujarat Titans in 2026 (and finished second in MVP points with 427.0), narrowly edging RCB\'s Bhuvneshwar Kumar (28) and Rajasthan Royals\' Jofra Archer (25).',
    factCheck: 'Rabada joined Bhuvneshwar Kumar and Dwayne Bravo as the only bowlers to win multiple IPL Purple Caps.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Beyond the headline Orange Cap, Purple Cap, and MVP trophies, the 2026 awards night distributed five specialist prizes: Most Fours and Most Dot Balls both went to players from the runners-up, Catch of the Season and the ₹50 lakh Best Pitch prize both went to a seventh-placed eastern franchise and its iconic venue, and the Team Fair Play award went to the fifth-placed side. Identify all five winners.',
    a: ['most fours: sai sudharsan (gujarat titans — 75 fours) most dot balls: mohammed siraj (gujarat titans) catch of the season: manish pandey (kolkata knight riders) best pitch: eden gardens, kolkata fair play team: punjab kings', 'manish pandey', 'mohammed siraj', 'kolkata knight riders', 'punjab kings', 'gujarat titans', 'eden gardens', 'most', 'sai sudharsan', 'best'],
    fact: 'Most fours: Sai Sudharsan (Gujarat Titans — 75 fours) Most dot balls: Mohammed Siraj (Gujarat Titans) Catch of the season: Manish Pandey (Kolkata Knight Riders) Best pitch: Eden Gardens, Kolkata Fair play team: Punjab Kings.',
    why: 'Gujarat Titans\' Sai Sudharsan and Mohammed Siraj both retained the category prizes they had won in 2025, KKR\'s Manish Pandey and Eden Gardens took the catch and pitch awards, and Punjab Kings claimed the Team Fair Play trophy despite finishing fifth on 15 points.',
    factCheck: 'Eden Gardens\' ₹50 lakh Best Pitch award followed Arun Jaitley Stadium\'s win in 2025, making it the only prize on awards night worth more than the ₹10 lakh individual player awards.',
    parts: [
      {
        label: 'Most fours',
        answers: ['sai sudharsan (gujarat titans — 75 fours)', 'gujarat titans']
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
    q: 'At the end of the 2026 league phase, three franchises finished tied at the top of the table with nine wins, five losses, and 18 points each, separated solely by net run rate—meaning the third-placed side had to enter the Eliminator despite matching the top two on points and wins. Identify the three 18-point teams in exact finishing order alongside their net run rates.',
    a: ['royal challengers bengaluru gujarat titans sunrisers hyderabad', 'rcb gt srh'],
    fact: 'Royal Challengers Bengaluru (+0.',
    why: 'Under IPL tiebreaker rules (points, then wins, then net run rate), RCB edged Gujarat Titans for first place while Sunrisers Hyderabad dropped to third and were subsequently knocked out by fourth-placed Rajasthan Royals (16 points) in the Eliminator.',
    factCheck: 'At the bottom of the 2026 table, Mumbai Indians (−0.584) and Lucknow Super Giants (−0.740) also finished tied on eight points, with NRR consigning Lucknow to 10th place.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Confirmed on 6 May 2026, the 19th edition\'s playoffs unfolded across three cities over six days: Qualifier 1 debuted in a Himalayan hill station, the Eliminator and Qualifier 2 were staged at a Punjab ground, and the final took place in Gujarat. Supply the exact dates and venues for all four playoff fixtures.',
    a: ['26 may dharamshala 27 may mullanpur 29 may mullanpur 31 may ahmedabad'],
    fact: 'Qualifier 1: 26 May 2026 — HPCA Cricket Stadium, Dharamshala Eliminator: 27 May 2026 — Maharaja Yadavindra Singh Stadium, Mullanpur Qualifier 2: 29 May 2026 — Maharaja Yadavindra Singh Stadium, Mullanpur Final: 31 May 2026 — Narendra Modi Stadium, Ahmedabad.',
    why: 'Dharamshala hosted its first-ever IPL playoff match on 26 May before Mullanpur staged back-to-back knockouts on 27 and 29 May, leading into the 31 May decider in Ahmedabad.',
    factCheck: 'Unlike 2025, when the rescheduled playoffs were split between two venues (Mullanpur and Ahmedabad), 2026 spanned three cities.',
    parts: [
      {
        label: 'Qualifier 1',
        answers: ['dharamshala', 'hpca']
      },
      {
        label: 'Eliminator',
        answers: ['27 may 2026 — maharaja yadavindra singh stadium, mullanpur']
      },
      {
        label: 'Qualifier 2',
        answers: ['29 may 2026 — maharaja yadavindra singh stadium, mullanpur']
      },
      {
        label: 'Final',
        answers: ['narendra modi stadium']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Originally pencilled in for 15 March in a November 2024 draft, the 2026 season start was pushed first to 26 March (to preserve a three-week buffer after the 8 March Men\'s T20 World Cup final) and finally to 28 March. Moreover, the BCCI released only the opening 20 fixtures on 11 March before publishing the full schedule on 26 March. What domestic political event caused this two-part release?',
    a: ['state assembly elections', 'assam tamil nadu west bengal elections'],
    fact: 'Undated state assembly elections in Assam, Tamil Nadu, and West Bengal.',
    why: 'Because polling dates for assembly elections in Assam, Tamil Nadu, and West Bengal were not finalised until 15 March 2026, the BCCI initially released only the first 20 matches on 11 March before issuing the complete 70-match league itinerary on 26 March.',
    factCheck: 'For the second consecutive year, the IPL window (28 March–31 May) overlapped directly with the Pakistan Super League (28 March–3 May).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['undated state assembly elections in assam']
      },
      {
        label: 'ANSWER 2',
        answers: ['tamil nadu']
      },
      {
        label: 'ANSWER 3',
        answers: ['and west bengal']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Five different players served as stand-in captains during the 2026 season—including two at Mumbai Indians and one who led Sunrisers Hyderabad across their opening seven matches while Pat Cummins was unavailable. Identify all five stand-in captains and their franchises.',
    a: ['royal challengers bengaluru: jitesh sharma (vs pbks) rajasthan royals: yashasvi jaiswal (vs gt) mumbai indians (vs lsg & rcb): suryakumar yadav mumbai indians (vs pbks): jasprit bumrah sunrisers hyderabad (first 7 matches): ishan kishan', 'jasprit bumrah', 'yashasvi jaiswal', 'mumbai indians', 'rcb', 'royal challengers bengaluru', 'sunrisers hyderabad', 'rajasthan royals', 'pbks', 'gt'],
    fact: 'Royal Challengers Bengaluru: Jitesh Sharma (vs PBKS) Rajasthan Royals: Yashasvi Jaiswal (vs GT) Mumbai Indians (vs LSG & RCB): Suryakumar Yadav Mumbai Indians (vs PBKS): Jasprit Bumrah Sunrisers Hyderabad (first 7 matches): Ishan Kishan.',
    why: 'Jitesh Sharma deputised for Rajat Patidar, Yashasvi Jaiswal stood in for Riyan Parag, Ishan Kishan covered Pat Cummins\' seven-game absence, and Jasprit Bumrah captained MI for the first time in his IPL career when both Hardik Pandya and Suryakumar Yadav were sidelined against Punjab.',
    factCheck: 'Mumbai Indians were the only franchise to deploy three different captains across the 2026 campaign.',
    parts: [
      {
        label: 'Royal Challengers Bengaluru',
        answers: ['jitesh sharma (vs pbks)', 'royal challengers bengaluru', 'pbks']
      },
      {
        label: 'Rajasthan Royals',
        answers: ['yashasvi jaiswal (vs gt)', 'yashasvi jaiswal', 'rajasthan royals', 'gt']
      },
      {
        label: 'Mumbai Indians (vs LSG & RCB)',
        answers: ['suryakumar yadav', 'mumbai indians', 'rcb', 'lsg']
      },
      {
        label: 'Mumbai Indians (vs PBKS)',
        answers: ['jasprit bumrah', 'mumbai indians', 'pbks']
      },
      {
        label: 'Sunrisers Hyderabad (first 7 matches)',
        answers: ['ishan kishan', 'sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Drafted by Mumbai Indians in 2012, traded to Kolkata Knight Riders for 2014–2017 (winning the 2014 title), and re-signed by Mumbai in 2018 (winning titles in 2019 and 2020), this right-handed batter topped the tournament\'s MVP standings in 2025 with 320.5 points—claiming his second career MVP trophy despite his side finishing fourth. Identify him.',
    a: ['suryakumar yadav', 'suryakumar', 'sky'],
    fact: 'Suryakumar Yadav.',
    why: 'Having previously won Player of the Series / MVP in 2023 (when he scored 605 runs), Suryakumar Yadav captured his second MVP crown in 2025 while also deputising as captain in the season opener.',
    factCheck: 'His 13-season span between IPL debut (2012) and his second MVP award (2025) underscores his late-career peak as one of T20 cricket\'s premier batters.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'One season after becoming the youngest centurion in IPL history, a teenage opener produced the most decorated individual season ever seen in the league—sweeping the Orange Cap, MVP (436.5 points), Emerging Player, Most Sixes (breaking Chris Gayle\'s 2012 record of 59), and Highest Strike Rate (237.30). Supply the player, his franchise, his 2026 run total, and his season sixes tally.',
    a: ['player: vaibhav sooryavanshi franchise: rajasthan royals runs: 776 sixes: 72', 'rajasthan royals', 'vaibhav sooryavanshi franchise', 'rajasthan royals runs', 'sixes'],
    fact: 'Player: Vaibhav Sooryavanshi Franchise: Rajasthan Royals Runs: 776 Sixes: 72.',
    why: 'Vaibhav Sooryavanshi\'s 72 sixes in 2026 obliterated Chris Gayle\'s 14-year-old record of 59 maximums during Rajasthan Royals\' Eliminator win over Sunrisers Hyderabad, capping an unprecedented five-award sweep.',
    factCheck: 'Despite his historic individual dominance, Rajasthan Royals finished fourth on 16 points and exited in Qualifier 2.',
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
    q: 'Six years after claiming 30 wickets in 17 matches for Delhi Capitals to win the 2020 Purple Cap in the UAE, a Johannesburg-born fast bowler topped the wicket charts again in 2026 with 29 wickets for a western franchise. Along the way, in April 2023, he became the fastest bowler by matches (64) to reach 100 IPL wickets. Who is he?',
    a: ['kagiso rabada', 'rabada'],
    fact: 'Kagiso Rabada.',
    why: 'Kagiso Rabada won his first Purple Cap with Delhi Capitals in 2020 (30 wickets) and his second with Gujarat Titans in 2026 (29 wickets), joining Bhuvneshwar Kumar and Dwayne Bravo as multi-time winners.',
    factCheck: 'Rabada\'s 100th IPL wicket came in his 64th appearance while playing for Punjab Kings in April 2023, breaking Lasith Malinga\'s long-standing benchmark of 70 matches.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While a fellow fast bowler in the same Gujarat Titans attack grabbed headlines for leading the league\'s dot-ball count in 2025, this Karnataka right-arm seamer—formerly with KKR and Rajasthan Royals—quietly claimed 25 wickets in 14 games to take home the 2025 Purple Cap. Identify him.',
    a: ['prasidh krishna', 'prasidh'],
    fact: 'Prasidh Krishna.',
    why: 'Purchased for ₹10.75 crore at the Jeddah mega auction, Prasidh Krishna took 25 wickets in 2025 to win the Purple Cap, operating alongside Most Dot Balls winner Mohammed Siraj.',
    factCheck: 'In a season where no bowler reached 26 wickets, Krishna\'s 25 scalps gave Gujarat Titans both the Orange Cap (Sai Sudharsan) and Purple Cap.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A left-handed wicketkeeper-batter from Couva who debuted on Mumbai Indians\' bench in 2017 before starring for Punjab, Hyderabad, and Lucknow retired from international cricket in June 2025 at age 29—shortly after smashing 40 sixes (and 525 runs) to win the 2025 IPL Maximum Sixes award. Identify him.',
    a: ['nicholas pooran', 'pooran'],
    fact: 'Nicholas Pooran.',
    why: 'Retained by Lucknow Super Giants for ₹21 crore ahead of the 2025 season, Nicholas Pooran cleared the boundary 40 times—more than any other batter in the 18th edition.',
    factCheck: 'Pooran had previously struck 137 off 55 balls in the inaugural 2023 Major League Cricket final for MI New York and finished his T20I career as the West Indies\' all-time leading run-scorer.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2026, the IPL\'s Catch of the Season award went to a veteran Indian middle-order batter whose franchise finished seventh on 13 points—and who also won Player of the Match for a 45-run knock in a four-wicket win over Mumbai Indians at Eden Gardens. Name the player and his franchise.',
    a: ['manish pandey kolkata knight riders', 'manish pandey kkr'],
    fact: 'Manish Pandey, representing Kolkata Knight Riders.',
    why: 'Manish Pandey claimed the 2026 Catch of the Season prize (₹10 lakh) for KKR, succeeding 2025 winner Kamindu Mendis of Sunrisers Hyderabad.',
    factCheck: 'Pandey had previously been the first Indian batter to score an IPL century (114* for RCB in Centurion in 2009).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Before becoming the first captain to win five IPL championships, this Mumbai-born batter collected the 2009 Emerging Player award (then termed Under-23 Success of the Tournament) while helping Deccan Chargers win the title in South Africa. Bought by Mumbai Indians for $2 million in 2011, he took over as captain midway through 2013. Identify him.',
    a: ['rohit sharma', 'rohit'],
    fact: 'Rohit Sharma.',
    why: 'Rohit Sharma won the first of his six IPL titles with Deccan Chargers in 2009—earning the Emerging Player honour—before replacing Ricky Ponting as Mumbai Indians skipper in 2013 and winning titles in 2013, 2015, 2017, 2019, and 2020.',
    factCheck: 'Rohit never captained Deccan Chargers; Adam Gilchrist led the franchise throughout its 2009 championship run.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2018, a 20-year-old Delhi wicketkeeper-batter piled up 684 runs—highlighted by an unbeaten 128 off 63 balls against Sunrisers Hyderabad—to win both the Emerging Player award and the Maximum Sixes prize (37 sixes) in the same season. Six years later he became the costliest player in IPL auction history at ₹27 crore. Identify him.',
    a: ['rishabh pant', 'pant'],
    fact: 'Rishabh Pant.',
    why: 'Rishabh Pant\'s 128* at the Feroz Shah Kotla in May 2018 was then the highest individual score by an Indian in IPL history, anchoring a season in which he swept both Emerging Player and Super Sixes honours.',
    factCheck: 'Pant accounted for 68.4% of Delhi\'s 187/5 in that 2018 innings, though Sunrisers Hyderabad still chased the target down by nine wickets.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2010, a Mumbai batting legend amassed 618 runs to become the first Indian batter to win the Orange Cap, also collecting the Player of the Tournament award despite his franchise falling short in the final at DY Patil Stadium. It remained his sole individual season trophy in the IPL. Name him.',
    a: ['sachin tendulkar', 'tendulkar'],
    fact: 'Sachin Tendulkar.',
    why: 'Captaining Mumbai Indians to their first IPL final in 2010, Sachin Tendulkar topped the run charts with 618 runs (five half-centuries) before CSK defeated MI by 22 runs in the decider.',
    factCheck: 'Tendulkar struck his lone IPL century—100* off 66 balls—the following year against Kochi Tuskers Kerala at Wankhede Stadium.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'An Australian right-handed all-rounder won the IPL Maximum Sixes trophy twice in four seasons—smashing 36 sixes in 2014 (alongside 552 runs at a strike rate of 187.75 to claim that season\'s MVP award) and 26 sixes in 2017—both times representing Kings XI Punjab. Identify him.',
    a: ['glenn maxwell', 'maxwell'],
    fact: 'Glenn Maxwell.',
    why: 'Glenn Maxwell\'s 2014 campaign propelled Kings XI Punjab to their first IPL final, earning him both the MVP (286 points) and Maximum Sixes prizes before he reclaimed the six-hitting crown in 2017.',
    factCheck: 'Maxwell scored three scores in the 90s during that 2014 season (95, 89, 95) rather than a century, making his MVP win one of the most explosive non-century campaigns in IPL history. (Note: Corrected factual error in original prompt which falsely stated he scored four centuries in 2014—only Virat Kohli in 2016 and Jos Buttler in 2022 have hit four hundreds in a season).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'A Jamaican seam-bowling all-rounder won the tournament MVP award twice for the same eastern franchise—first with 312 points in 2015, and again with 369 points in 2019 when he blasted 52 sixes at an astonishing strike rate of 204.81 to sweep both MVP and Super Striker honours. Identify him.',
    a: ['andre russell', 'russell'],
    fact: 'Andre Russell.',
    why: 'Andre Russell joined Shane Watson (2008, 2013) as a two-time MVP winner for Kolkata Knight Riders before fellow West Indian Sunil Narine claimed a record third MVP in 2024.',
    factCheck: 'Russell\'s 204.81 strike rate in 2019 (510 runs from 249 balls) remains the highest by any MVP winner in IPL history.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2020, a Barbadian-born England fast bowler claimed 20 wickets at an economy rate of 6.55 and accumulated 307 MVP points to be named the tournament\'s Most Valuable Player—even though his franchise won only six of fourteen matches and finished dead last in the UAE. Identify the bowler and his franchise.',
    a: ['jofra archer rajasthan royals'],
    fact: 'Jofra Archer, representing Rajasthan Royals.',
    why: 'Bowling 175 dot balls across 14 games in 2020, Jofra Archer became the rare bowler—and the first player from a wooden-spoon side—to win the IPL Most Valuable Player award.',
    factCheck: 'Archer returned to Rajasthan Royals in the 2025–2026 cycle, taking 25 wickets in 2026 to finish third on the Purple Cap chart behind Kagiso Rabada and Bhuvneshwar Kumar.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the 2022 season, an English wicketkeeper-batter amassed 863 runs—equalling Virat Kohli\'s 2016 single-season record of four centuries—to sweep the Orange Cap, MVP (387 points), Most Fours (83), and Maximum Sixes (45) awards as his franchise reached its first final since 2008. Name the batter and his franchise.',
    a: ['jos buttler rajasthan royals'],
    fact: 'Jos Buttler, representing Rajasthan Royals.',
    why: 'Jos Buttler\'s 863 runs stood as the second-highest single-season aggregate in IPL history until Shubman Gill posted 890 in 2023.',
    factCheck: 'Rajasthan Royals reached the 2022 final in Ahmedabad off Buttler\'s unbeaten 106 in Qualifier 2 against RCB, before losing the title clash to Gujarat Titans.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Four years after winning the 2019 Emerging Player award with KKR, this Punjab-born right-handed opener piled up 890 runs (with three centuries and 85 fours) in 2023 to sweep the Orange Cap, MVP (343 points), and Most Fours trophies—falling just 83 runs short of Virat Kohli\'s all-time 973-run record. Identify him.',
    a: ['shubman gill', 'gill'],
    fact: 'Shubman Gill.',
    why: 'Playing for Gujarat Titans in 2023, Shubman Gill struck 129 off 60 balls in Qualifier 2 against Mumbai Indians to reach 890 runs, guiding GT to their second straight final.',
    factCheck: 'Gill became the first player in IPL history to win Emerging Player (2019) and later capture both the Orange Cap and MVP in the same season (2023).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'While Virat Kohli famously won both the Orange Cap and MVP for RCB in 2016, four other batters have pulled off that same-season double while wearing other franchise colours—in 2010, 2022, 2023, and 2026. Name all four batters and their franchises.',
    a: ['2010: sachin tendulkar (mumbai indians — 618 runs) 2022: jos buttler (rajasthan royals — 863 runs) 2023: shubman gill (gujarat titans — 890 runs) 2026: vaibhav sooryavanshi (rajasthan royals — 776 runs)', 'sachin tendulkar', 'shubman gill', 'jos buttler', 'mumbai indians', 'rajasthan royals', 'gujarat titans', 'vaibhav sooryavanshi'],
    fact: '2010: Sachin Tendulkar (Mumbai Indians — 618 runs) 2022: Jos Buttler (Rajasthan Royals — 863 runs) 2023: Shubman Gill (Gujarat Titans — 890 runs) 2026: Vaibhav Sooryavanshi (Rajasthan Royals — 776 runs).',
    why: 'Because the MVP award uses a cumulative points system (rewarding boundaries, wickets, dot balls, and fielding) rather than raw run totals, sweeping both honours remains an elite feat.',
    factCheck: 'David Warner won three Orange Caps (2015, 2017, 2019) without ever winning the tournament MVP award.',
    parts: [
      {
        label: '2010',
        answers: ['sachin tendulkar (mumbai indians — 618 runs)', 'sachin tendulkar', 'mumbai indians']
      },
      {
        label: '2022',
        answers: ['jos buttler (rajasthan royals — 863 runs)', 'jos buttler', 'rajasthan royals']
      },
      {
        label: '2023',
        answers: ['shubman gill (gujarat titans — 890 runs)', 'shubman gill', 'gujarat titans']
      },
      {
        label: '2026',
        answers: ['vaibhav sooryavanshi (rajasthan royals — 776 runs)', 'rajasthan royals']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Previously turning out for Delhi Daredevils and Rising Pune Supergiant, a South African leg-spinner claimed 26 wickets in 2019—including four four-wicket hauls—to win the Purple Cap at age 40, making him the oldest winner of the award. Name him and his 2019 franchise.',
    a: ['imran tahir chennai super kings'],
    fact: 'Imran Tahir, representing Chennai Super Kings.',
    why: 'Imran Tahir edged Kagiso Rabada (25 wickets) by a single scalp in 2019, powering CSK to the final where they fell one run short against Mumbai Indians.',
    factCheck: 'Tahir\'s trademark celebratory sprints across the outfield became one of the defining visual motifs of the 2019 season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Three individual category trophies at the 2025 awards went to a Gujarat opener (88 fours), a Lucknow wicketkeeper-batter (40 sixes), and a Gujarat fast bowler (most dot balls)—none of whom reached the final. Identify all three winners.',
    a: ['most fours: sai sudharsan (88 fours — gujarat titans) most sixes: nicholas pooran (40 sixes — lucknow super giants) most dot balls: mohammed siraj (gujarat titans)', 'nicholas pooran', 'mohammed siraj', 'gujarat titans', 'lucknow super giants', 'most', 'sai sudharsan'],
    fact: 'Most fours: Sai Sudharsan (88 fours — Gujarat Titans) Most sixes: Nicholas Pooran (40 sixes — Lucknow Super Giants) Most dot balls: Mohammed Siraj (Gujarat Titans).',
    why: 'Both Sai Sudharsan (75 fours) and Mohammed Siraj went on to retain their respective fours and dot-ball awards in 2026 as well.',
    factCheck: 'Introduced in 2022, the Most Fours award saw Sai Sudharsan become its first back-to-back winner in 2025–2026.',
    parts: [
      {
        label: 'Most fours',
        answers: ['sai sudharsan (88 fours — gujarat titans)', 'gujarat titans']
      },
      {
        label: 'Most sixes',
        answers: ['nicholas pooran (40 sixes — lucknow super giants)', 'nicholas pooran', 'lucknow super giants']
      },
      {
        label: 'Most dot balls',
        answers: ['mohammed siraj (gujarat titans)', 'mohammed siraj', 'gujarat titans']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Originally traded to Delhi Capitals in the 2019 Shikhar Dhawan deal before returning to Sunrisers Hyderabad, this Punjab left-handed opener blasted 484 runs at a strike rate of 204.21—including a 16-ball fifty against Mumbai Indians—and topped the 2024 sixes chart with 42 maximums. Identify him.',
    a: ['abhishek sharma', 'abhishek'],
    fact: 'Abhishek Sharma.',
    why: 'Forming a destructive opening partnership with Travis Head, Abhishek Sharma cleared the ropes 42 times in 2024 as Sunrisers Hyderabad finished runners-up to KKR.',
    factCheck: 'His 16-ball half-century in Hyderabad in March 2024 briefly broke Travis Head\'s 18-ball franchise record set earlier in the very same innings. (Note: Corrected 2024 run aggregate to 484 runs at SR 204.21).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Claiming 28 wickets in 17 matches for Gujarat Titans in 2023—including 17 wickets inside the powerplay—this Amroha-born right-arm fast bowler won the Purple Cap as his franchise reached back-to-back finals. Identify him.',
    a: ['mohammed shami', 'shami'],
    fact: 'Mohammed Shami.',
    why: 'Spearheading Gujarat Titans\' new-ball attack alongside Mohit Sharma (27 wickets) and Rashid Khan (27 wickets), Mohammed Shami topped the 2023 wicket charts before being traded from SRH to LSG in November 2025.',
    factCheck: 'Gujarat Titans became the first team in IPL history to have three bowlers take 25+ wickets in the same season in 2023 (Shami 28, Mohit 27, Rashid 27).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Originally signed by Gujarat Lions as an injury replacement before moving to Kings XI Punjab, this Australian right-arm pacer used his signature knuckleball and off-cutters to take 24 wickets in 2018 (including 18 in his first six games) and win the Purple Cap. Identify him.',
    a: ['andrew tye', 'tye'],
    fact: 'Andrew Tye.',
    why: 'Andrew Tye\'s 24 wickets edged Rashid Khan (21) and Siddarth Kaul (21) to secure the 2018 Purple Cap despite Kings XI Punjab missing the playoffs.',
    factCheck: 'Tye remains one of the few Purple Cap winners whose team failed to qualify for the playoffs in that same season.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Bowling with swing in South African conditions during the second edition of the IPL, this Uttar Pradesh left-arm fast bowler claimed 23 wickets in 16 matches to win the 2009 Purple Cap and power Deccan Chargers to their lone championship. Identify him.',
    a: ['r. p. singh', 'rp singh', 'r p singh'],
    fact: 'R.',
    why: 'R. P. Singh\'s 23 wickets edged Anil Kumble (21) and Ashish Nehra (19) in 2009, making him the first Indian bowler to win the Purple Cap.',
    factCheck: 'R. P. Singh later represented Kochi Tuskers Kerala, Mumbai Indians, Royal Challengers Bangalore, and Rising Pune Supergiants.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across the IPL\'s nineteen seasons from 2008 through 2026, two distinct championship trophies have been awarded: the original trophy (2008–2010) featured an engraved map of India alongside a batter in motion, whereas the redesigned gold-and-silver trophy introduced in 2011 bears a Sanskrit motto inscribed on its rim. Supply the Sanskrit motto and its English translation.',
    a: ['sanskrit motto: yatra pratibha avsara prapnotihi (यत्र प्रतिभा अवसर प्राप्नोति) english translation: \"where talent meets opportunity\"', 'sanskrit', 'yatra pratibha avsara prapnotihi', 'english', 'where'],
    fact: 'Sanskrit motto: Yatra Pratibha Avsara Prapnotihi (यत्र प्रतिभा अवसर प्राप्नोति) English translation: \"Where talent meets opportunity\".',
    why: 'Introduced for the fourth edition in 2011, the modern IPL trophy carries the league\'s official Sanskrit motto engraved around its rim alongside the names of every winning franchise.',
    factCheck: 'Only three franchises won the original 2008–2010 trophy design: Rajasthan Royals (2008), Deccan Chargers (2009), and Chennai Super Kings (2010).',
    parts: [
      {
        label: 'Sanskrit motto',
        answers: ['yatra pratibha avsara prapnotihi (यत्र प्रतिभा अवसर प्राप्नोति)']
      },
      {
        label: 'English translation',
        answers: ['\"where talent meets opportunity\"']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When Royal Challengers Bengaluru defeated Gujarat Titans in Ahmedabad on 31 May 2026 to retain their 2025 crown, they became only the third franchise in IPL history to win consecutive championships. Name the other two franchises that achieved back-to-back IPL titles and the years they did so.',
    a: ['chennai super kings mumbai indians', 'csk mi'],
    fact: 'Chennai Super Kings (2010 and 2011) and Mumbai Indians (2019 and 2020).',
    why: 'Across 19 seasons of the IPL, only CSK, MI, and RCB have ever successfully defended the trophy—while Kolkata Knight Riders (2012, 2014, 2024) have won three non-consecutive titles.',
    factCheck: 'Notably, all three back-to-back champions won their two consecutive titles under the exact same captain: MS Dhoni (2010–11), Rohit Sharma (2019–20), and Rajat Patidar (2025–26).',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['chennai super kings (2010', 'chennai super kings']
      },
      {
        label: 'ANSWER 2',
        answers: ['2011)']
      },
      {
        label: 'ANSWER 3',
        answers: ['mumbai indians']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'With Royal Challengers Bengaluru winning titles in 2025 and 2026, exactly eight different franchises have lifted the IPL trophy across its first nineteen editions (2008–2026)—including one defunct team from Hyderabad. Name the five franchises that have won exactly one IPL championship each.',
    a: ['rajasthan royals deccan chargers sunrisers hyderabad gujarat titans'],
    fact: 'Rajasthan Royals (2008), Deccan Chargers (2009), Sunrisers Hyderabad (2016), Gujarat Titans (2022), and Kolkata Knight Riders? (Correction: KKR have three titles—2012, 2014, 2024!) The four single-title champions are Rajasthan Royals (2008), Deccan Chargers (2009), Sunrisers Hyderabad (2016), and Gujarat Titans (2022), alongside multi-title winners CSK (5), MI (5), KKR (3), and RCB (2).',
    why: 'Counting CSK (5), MI (5), KKR (3), RCB (2), RR (1), DC/Deccan (1), SRH (1), and GT (1) accounts for all 19 championships from 2008 through 2026.',
    factCheck: 'Among active franchises in 2026, only Punjab Kings, Delhi Capitals, and Lucknow Super Giants have yet to win an IPL title.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['rajasthan royals']
      },
      {
        label: 'ANSWER 2',
        answers: ['deccan chargers']
      },
      {
        label: 'ANSWER 3',
        answers: ['sunrisers hyderabad']
      },
      {
        label: 'ANSWER 4',
        answers: ['gujarat titans']
      },
      {
        label: 'ANSWER 5',
        answers: ['and kolkata knight riders? (correction: kkr have three titles—2012', 'kolkata knight riders', 'kkr']
      },
      {
        label: 'ANSWER 6',
        answers: ['2014']
      },
      {
        label: 'ANSWER 7',
        answers: ['2024!) the four single-title champions are rajasthan royals', 'rajasthan royals']
      },
      {
        label: 'ANSWER 8',
        answers: ['deccan chargers']
      },
      {
        label: 'ANSWER 9',
        answers: ['sunrisers hyderabad']
      },
      {
        label: 'ANSWER 10',
        answers: ['and gujarat titans', 'gujarat titans']
      },
      {
        label: 'ANSWER 11',
        answers: ['alongside multi-title winners csk', 'csk']
      },
      {
        label: 'ANSWER 12',
        answers: ['mi']
      },
      {
        label: 'ANSWER 13',
        answers: ['kkr']
      },
      {
        label: 'ANSWER 14',
        answers: ['and rcb', 'rcb']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Introduced ahead of the 2023 season and retained through 2025 and 2026, one playing-condition innovation fundamentally altered team composition by allowing franchises to name five substitutes at the toss and introduce one into the playing XI at any point during the match—such as RCB substituting in Venkatesh Iyer to open the chase in the 2026 final. Supply the official name of this rule, the maximum overseas players allowed in the combined XI-plus-substitute, and the minimum overseas players in the starting XI required to bring on an overseas substitute.',
    a: ['official name: impact player rule maximum overseas players across starting xi + impact player: four condition to introduce an overseas impact player: only if the starting xi contained three or fewer overseas players', 'official', 'impact player', 'maximum', 'four condition', 'only'],
    fact: 'Official name: Impact Player rule Maximum overseas players across starting XI + Impact Player: Four Condition to introduce an overseas Impact Player: Only if the starting XI contained three or fewer overseas players.',
    why: 'Because no team may field more than four overseas cricketers in a match, a franchise naming four overseas players in its starting XI can only bring on an Indian Impact Player—as RCB did when replacing New Zealander Jacob Duffy with Indian batter Venkatesh Iyer in the 2026 final.',
    factCheck: 'Introduced alongside post-toss team sheet declarations in 2023, the Impact Player rule drove a sharp spike in 200-plus team totals across 2023–2026.',
    parts: [
      {
        label: 'Official name',
        answers: ['impact player rule']
      },
      {
        label: 'Condition to introduce an overseas Impact Player',
        answers: ['only if the starting xi contained three or fewer overseas players']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During every IPL match, each side is entitled to one mandatory 2-minute-30-second Strategic Timeout per innings (taken by the bowling team between overs 6 and 9, and by the batting team between overs 13 and 16). Ahead of the 2024 season, the IPL also adopted an anti-batter bowling law from India\'s domestic Syed Mushtaq Ali Trophy. What did that rule permit bowlers to deliver?',
    a: ['two bouncers per over', '2 bouncers per over'],
    fact: 'Two bouncers per over (up from one bouncer per over in international T20 cricket).',
    why: 'Trialled in the 2023–24 Syed Mushtaq Ali Trophy before entering the IPL in 2024, the two-bouncers-per-over rule gave fast bowlers an extra weapon against Impact Player-bolstered batting lineups.',
    factCheck: 'In 2023, the IPL had also become the first major cricket competition to allow DRS reviews for wides and waist-high no-balls.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the IPL launched in 2008, each franchise operated under a salary cap of US$5 million (roughly ₹20 crore). By the November 2024 mega auction in Jeddah, the per-franchise salary purse had risen sixfold, before climbing another ₹5 crore ahead of the December 2025 mini-auction in Abu Dhabi. State the exact franchise purses for the 2025 and 2026 seasons.',
    a: ['120 crore and 125 crore', '₹120 crore ₹125 crore'],
    fact: '₹120 crore for 2025, and ₹125 crore for 2026.',
    why: 'The ₹120 crore mega-auction purse in 2025 rose to ₹125 crore for 2026 as part of the three-year cycle (2025–2027), alongside the new ₹7.5 lakh per-match player fee pool.',
    factCheck: 'Even after spending ₹75 crore on five retained players, Mumbai Indians still retained ₹45 crore for the 2025 auction—more than double an entire franchise\'s total budget in 2008.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['₹120 crore for 2025']
      },
      {
        label: 'ANSWER 2',
        answers: ['and ₹125 crore for 2026']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across nineteen editions (2008–2026), the IPL has been forced to relocate either the entire tournament or its second half overseas on three occasions—due to Indian general elections in 2009 and 2014, and the COVID-19 pandemic in 2020 and 2021. Name all three host countries/territories that have staged IPL matches outside India.',
    a: ['2009 (entire tournament): south africa 2014 (first 20 matches): united arab emirates (uae) 2020 (entire tournament) & 2021 (second half, 31 matches): united arab emirates (uae)', 'south africa', 'united arab emirates'],
    fact: '2009 (entire tournament): South Africa 2014 (first 20 matches): United Arab Emirates (UAE) 2020 (entire tournament) & 2021 (second half, 31 matches): United Arab Emirates (UAE).',
    why: '(Note: Two overseas nations/territories—South Africa and the United Arab Emirates—have hosted official IPL matches across those four affected seasons, in addition to the 2024 and 2025 auctions in Dubai, Jeddah, and Abu Dhabi).',
    factCheck: 'Despite India holding general elections in April–May 2019 and April–May 2024, the entire IPL was successfully staged inside India during both election cycles.',
    parts: [
      {
        label: '2009 (entire tournament)',
        answers: ['south africa']
      },
      {
        label: '2014 (first 20 matches)',
        answers: ['united arab emirates (uae)']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On 26 May 2026, a scenic Himalayan venue—long used as a secondary home ground by Punjab Kings—hosted its first-ever IPL playoff match, witnessing Royal Challengers Bengaluru pile up an all-time playoff record of 254/5 in Qualifier 1. Name the stadium and its elevation above sea level (to the nearest hundred metres).',
    a: ['hpca stadium dharamshala', 'dharamshala'],
    fact: 'HPCA Cricket Stadium, Dharamshala (located at roughly 1,317–1,457 metres above sea level).',
    why: 'Chosen alongside Mullanpur and Ahmedabad when the 2026 playoff schedule was announced on 6 May, Dharamshala debuted as a postseason venue with RCB\'s 92-run victory over Gujarat Titans.',
    factCheck: 'Rajat Patidar\'s unbeaten 93 off 33 balls in that Qualifier 1 set the highest individual score by a captain in an IPL playoff match.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When 14-year-old Vaibhav Sooryavanshi reached three figures in 35 balls against Gujarat Titans on 28 April 2025, he broke Yusuf Pathan\'s 15-year-old record (37 balls in 2010) for the fastest century by an Indian in the IPL—and trailed only one innings in all-time league history. Supply the top three fastest centuries in IPL history (balls faced, batter, and year).',
    a: ['30 balls — chris gayle (rcb vs pune warriors india, 2013 — finished on 175*) 35 balls — vaibhav sooryavanshi (rr vs gujarat titans, 2025 — finished on 101) 37 balls — yusuf pathan (rr vs mumbai indians, 2010 — finished on 100) — later matched by sooryavanshi\'s 37-ball 103 vs srh in april 2026', 'chris gayle', 'yusuf pathan', 'mumbai indians', 'rcb', 'srh', 'rr', 'gujarat titans', 'pune warriors india', 'vaibhav sooryavanshi'],
    fact: '30 balls — Chris Gayle (RCB vs Pune Warriors India, 2013 — finished on 175*) 35 balls — Vaibhav Sooryavanshi (RR vs Gujarat Titans, 2025 — finished on 101) 37 balls — Yusuf Pathan (RR vs Mumbai Indians, 2010 — finished on 100) — later matched by Sooryavanshi\'s 37-ball 103 vs SRH in April 2026.',
    why: 'Both of Vaibhav Sooryavanshi\'s IPL centuries (35 balls in 2025 and 37 balls in 2026) rank among the four fastest hundreds in tournament history, just ahead of David Miller\'s 38-ball century in 2013.',
    factCheck: 'Chris Gayle\'s 175* off 66 balls in Bengaluru in April 2013 remains the highest individual score in all men\'s T20 cricket.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2012 IPL season, Chris Gayle smashed 59 sixes for Royal Challengers Bengaluru—a single-season record that survived for 14 years through the Impact Player era until a 15-year-old opener obliterated it during the 2026 Eliminator at Mullanpur. Name the record-breaker and his final 2026 sixes tally.',
    a: ['vaibhav sooryavanshi 72'],
    fact: 'Vaibhav Sooryavanshi, who hit 72 sixes in 2026.',
    why: 'Sooryavanshi struck 72 sixes across 16 innings in 2026—13 clear of Gayle\'s 2012 mark of 59—while also winning the Highest Strike Rate award at 237.30.',
    factCheck: 'Prior to 2026, the closest anyone had come to Gayle\'s 59 sixes was Andre Russell\'s 52 maximums in 2019 and Jos Buttler\'s 45 in 2022.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In September 2020 in Dubai, KL Rahul struck 132* off 69 balls for Kings XI Punjab against RCB to break Rishabh Pant\'s record (128* in 2018) for the highest IPL innings by an Indian batter. Nearly six years later, on 25 April 2026 in Delhi, Rahul shattered his own Indian record—only to finish on the losing side. What score did he make?',
    a: ['152', '152 not out', '152*'],
    fact: '152* off 67 balls (for Delhi Capitals vs Punjab Kings).',
    why: 'KL Rahul\'s 152* lifted Delhi Capitals to 264/2, though Punjab Kings chased down 265/4 in 18.5 overs for the highest successful run chase in IPL history.',
    factCheck: 'The all-time IPL individual score record remains Chris Gayle\'s 175* (2013), followed by Brendon McCullum\'s 158* in the very first IPL match in April 2008.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Punjab Kings hold both of the highest successful run chases in IPL history: first chasing down 262 against Kolkata Knight Riders at Eden Gardens in April 2024 behind Jonny Bairstow\'s 108* and Shashank Singh\'s 68*, and then eclipsing their own world-record T20 chase in April 2026 against Delhi Capitals. Supply the exact target chased in 2026, the venue, and the Punjab batter who top-scored with 76 off 26 balls.',
    a: ['target chased: 265 (pbks finished on 265/4 in 18', 'prabhsimran singh', 'pbks', 'arun jaitley', 'venue', 'arun jaitley cricket stadium', 'delhi top punjab'],
    fact: 'Target chased: 265 (PBKS finished on 265/4 in 18.',
    why: 'Chasing Delhi\'s 264/2 (built on KL Rahul\'s 152*), Punjab Kings reached 265/4 with seven balls to spare—setting a new benchmark for the highest successful run chase in men\'s T20 history.',
    factCheck: 'Prior to April 2024, the highest successful IPL run chase had been Rajasthan Royals\' 224 against Kings XI Punjab in Sharjah in 2020.',
    parts: [
      {
        label: 'Target chased',
        answers: ['pbks']
      },
      {
        label: 'Venue',
        answers: ['arun jaitley cricket stadium, delhi', 'arun jaitley']
      },
      {
        label: 'Top Punjab scorer',
        answers: ['prabhsimran singh (76 off 26 balls)', 'prabhsimran singh']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Following Sanju Samson\'s November 2025 trade to Chennai Super Kings, a 24-year-old Assam all-rounder—who had earlier debuted in the IPL at age 17 in 2019—was appointed full-time captain of Rajasthan Royals for 2026, leading them to a fourth-place league finish (16 points) and an Eliminator victory over SRH. Identify him.',
    a: ['riyan parag', 'parag'],
    fact: 'Riyan Parag.',
    why: 'Having deputised as Rajasthan Royals captain during Sanju Samson\'s injury absences in 2025, Riyan Parag took over permanently in 2026 and guided RR to Qualifier 2. (Note: Corrected original prompt which stated third-place finish—RR finished fourth on 16 points behind RCB, GT, and SRH on 18 points).',
    factCheck: 'Parag had previously become the youngest player to score an IPL half-century when he made 50 against Delhi Capitals in May 2019 at age 17 years and 175 days—a record later broken by Vaibhav Sooryavanshi in 2025.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Covering the five seasons from 2023 through 2027—including the 2025 and 2026 editions—the BCCI sold IPL media rights in June 2022 for ₹48,390 crore (making the IPL the second-most valuable sports league per match globally behind the NFL). Following the November 2024 Reliance–Disney Star merger in India, which joint venture unified both television (Star Sports) and digital streaming (JioHotstar) for the 2025 and 2026 seasons?',
    a: ['jiostar', 'jio star'],
    fact: 'JioStar.',
    why: 'After Disney Star won linear TV rights (₹23,575 crore) and Viacom18 won digital rights (₹23,758 crore) in 2022, their November 2024 merger created JioStar, consolidating TV and streaming coverage on Star Sports and JioHotstar for 2025–2026.',
    factCheck: 'The 2025 final between RCB and PBKS drew a record combined TV and digital reach surpassing 169 million television viewers alone.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On 29 May 2025, Qualifier 1 between Punjab Kings and Royal Challengers Bengaluru produced one of the most lopsided knockout results in IPL history: RCB bowled out the table-toppers for 101 in 14.1 overs and knocked off the target in exactly 10.0 overs (106/2) to win by eight wickets with 60 balls remaining. Who opened for RCB and smashed 56* off 27 balls to finish the chase?',
    a: ['phil salt', 'salt'],
    fact: 'Phil Salt.',
    why: 'Acquired by RCB for ₹11.50 crore at the Jeddah mega auction after winning the 2024 title with KKR, Phil Salt blasted 56* off 27 deliveries alongside leg-spinner Suyash Sharma\'s 3/17 to propel RCB into the 2025 final.',
    factCheck: 'Only Kolkata Knight Riders\' eight-wicket win over Sunrisers Hyderabad in the 2024 final (chasing 114 in 10.3 overs with 57 balls remaining) rivals RCB\'s 2025 Qualifier 1 in playoff dominance.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When Royal Challengers Bengaluru posted 254/5 against Gujarat Titans in the 2026 Qualifier 1 at Dharamshala on 26 May 2026, they shattered a 12-year-old record for the highest team total in an IPL playoff match—previously set by Kings XI Punjab against Chennai Super Kings in the 2014 Qualifier 2 at Wankhede Stadium behind Virender Sehwag\'s 122. What was Punjab\'s 2014 record score, and who hit 93* off 33 balls to break it in 2026?',
    a: ['previous playoff record (2014 qualifier 2): 226/6 by kings xi punjab 2026 record-breaker: rajat patidar (93* off 33 balls for rcb\'s 254/5)', 'rcb', 'kings xi punjab', 'previous', 'kings', 'punjab', 'rajat patidar'],
    fact: 'Previous playoff record (2014 Qualifier 2): 226/6 by Kings XI Punjab 2026 record-breaker: Rajat Patidar (93* off 33 balls for RCB\'s 254/5).',
    why: 'Before RCB\'s 254/5 in Dharamshala, no franchise had even reached 235 in an IPL playoff game—with Punjab\'s 226/6 (2014), Gujarat Titans\' 233/3 (2023 Qualifier 2), and Mumbai Indians\' 228/5 (2025 Eliminator) holding the top marks.',
    factCheck: 'Rajat Patidar\'s 93* off 33 balls also set the highest strike rate (281.81) for any 75-plus innings in IPL playoff history.',
    parts: [
      {
        label: 'Previous playoff record (2014 Qualifier 2)',
        answers: ['kings xi punjab']
      },
      {
        label: '2026 record-breaker',
        answers: ['rajat patidar (93* off 33 balls for rcb\'s 254/5)', 'rcb']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2026 Eliminator at Mullanpur on 27 May, Rajasthan Royals posted 243/8—the second-highest playoff total in IPL history behind RCB\'s 254/5 from the previous evening—and defeated Sunrisers Hyderabad by 47 runs. Which English fast bowler claimed 3/58 to bowl out SRH for 196 in 19.2 overs?',
    a: ['jofra archer', 'archer'],
    fact: 'Jofra Archer.',
    why: 'Supporting Vaibhav Sooryavanshi\'s 97 off 29 balls, Jofra Archer took three wickets to eliminate SRH and finish the 2026 campaign third on the Purple Cap chart with 25 wickets.',
    factCheck: 'It was Archer\'s second spell with Rajasthan Royals after winning the 2020 MVP award for the franchise.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Because the May 2025 suspension pushed the IPL final back nine days from 25 May to 3 June, the rescheduled playoffs collided directly with the build-up to the ICC World Test Championship final at Lord\'s (starting 11 June) and an England–West Indies white-ball series. Which two Test-playing nations were finalists in that June 2025 WTC final at Lord\'s?',
    a: ['south africa and australia', 'south africa', 'australia'],
    fact: 'South Africa and Australia.',
    why: 'Several Australian and South African players—including Josh Hazlewood, Kagiso Rabada, and Marco Jansen—had to navigate late May departures or special clearance ahead of the 11 June WTC final at Lord\'s, where South Africa defeated Australia.',
    factCheck: 'To cover such international withdrawals, the BCCI allowed franchises to sign temporary replacement players who were barred from 2026 retention.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['south africa']
      },
      {
        label: 'ANSWER 2',
        answers: ['australia']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'By claiming 29 wickets for Gujarat Titans in 2026 to add to his 30-wicket haul for Delhi Capitals in 2020, Kagiso Rabada became only the third bowler in IPL history to win multiple Purple Caps. Name the other two bowlers who have won the Purple Cap twice.',
    a: ['bhuvneshwar kumar and dwayne bravo'],
    fact: 'Bhuvneshwar Kumar (2016 and 2017) and Dwayne Bravo (2013 and 2015).',
    why: 'Bhuvneshwar Kumar remains the only bowler to win back-to-back Purple Caps (for Sunrisers Hyderabad), Dwayne Bravo won twice for CSK, and Kagiso Rabada joined them in 2026.',
    factCheck: 'Remarkably, Bhuvneshwar Kumar also finished second on the 2026 Purple Cap chart with 28 wickets for Royal Challengers Bengaluru—just one behind Rabada\'s 29.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['bhuvneshwar kumar (2016', 'bhuvneshwar kumar']
      },
      {
        label: 'ANSWER 2',
        answers: ['2017)']
      },
      {
        label: 'ANSWER 3',
        answers: ['dwayne bravo']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the close of the 2026 league stage, three teams finished tied on 18 points (9 wins, 5 losses) and a fourth qualified on 16 points (8 wins, 6 losses), leaving fifth-placed Delhi Capitals behind on 15 points. List the four playoff qualifiers in exact league-table order (1st to 4th).',
    a: ['royal challengers bengaluru (18 points, nrr +0', 'royal challengers bengaluru', 'sunrisers hyderabad', 'rajasthan royals', 'gujarat titans'],
    fact: 'Royal Challengers Bengaluru (18 points, NRR +0.',
    why: 'Net run rate proved decisive in 2026: Sunrisers Hyderabad matched RCB and GT on points and wins but dropped to third and were eliminated by fourth-placed Rajasthan Royals in the Eliminator.',
    factCheck: 'This marked the second consecutive season in which Mumbai Indians (2025) and Rajasthan Royals (2026) qualified in fourth place with 16 points, edging Delhi Capitals on 15 points both times.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During the 2026 playoffs, Mullanpur\'s Maharaja Yadavindra Singh Stadium hosted two knockout fixtures separated by a single rest day: on 27 May, Rajasthan Royals eliminated Sunrisers Hyderabad by 47 runs, and two days later on 29 May, Gujarat Titans defeated Rajasthan Royals by seven wickets behind Shubman Gill\'s 104. Which match was played on 29 May?',
    a: ['qualifier 2', 'qualifier two'],
    fact: 'Qualifier 2.',
    why: 'Following Qualifier 1 in Dharamshala on 26 May and the Eliminator in Mullanpur on 27 May, Qualifier 2 took place in Mullanpur on 29 May—two days after the Eliminator—before the 31 May final in Ahmedabad. (Note: Corrected original prompt which falsely stated Qualifier 2 happened \"a day earlier\" than the Eliminator).',
    factCheck: 'Shubman Gill\'s 104 off 53 balls in that Qualifier 2 was his fifth career IPL century, lifting him to second on the 2026 Orange Cap table (732 runs).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2026, one franchise won nine of its fourteen league matches to finish tied on 18 points with the top two sides—yet finished third on net run rate (+0.524), had to play the Eliminator at Mullanpur, and was knocked out after conceding 243/8 against Rajasthan Royals. Name this franchise.',
    a: ['sunrisers hyderabad', 'srh'],
    fact: 'Sunrisers Hyderabad.',
    why: 'Despite Ishan Kishan leading them strongly across the first seven games and Heinrich Klaasen piling up 624 runs across the season, SRH\'s third-place NRR left them without the double-chance advantage of Qualifier 1.',
    factCheck: 'In the 15 seasons since the IPL introduced the four-match Page playoff system in 2011, Sunrisers Hyderabad remain the only franchise to have won the title from third or fourth place (doing so from third in 2016).'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Across the 2025 and 2026 seasons, seven different cricketers stepped in as stand-in IPL captains—including a wicketkeeper who led RCB once in 2025 (vs SRH) and once in 2026 (vs PBKS), an Indian fast bowler who captained Mumbai Indians for the first time in 2026 (vs PBKS), and a left-handed opener who led RR against GT in 2026. Identify those three stand-in captains.',
    a: ['rcb stand-in (2025 & 2026): jitesh sharma mi stand-in (2026 vs pbks): jasprit bumrah rr stand-in (2026 vs gt): yashasvi jaiswal', 'jasprit bumrah', 'yashasvi jaiswal', 'mi', 'rcb', 'rr', 'pbks', 'gt', 'jitesh sharma'],
    fact: 'RCB stand-in (2025 & 2026): Jitesh Sharma MI stand-in (2026 vs PBKS): Jasprit Bumrah RR stand-in (2026 vs GT): Yashasvi Jaiswal.',
    why: 'Alongside MS Dhoni (CSK 2025), Riyan Parag (RR 2025), Faf du Plessis (DC 2025), Suryakumar Yadav (MI 2025 & 2026), and Ishan Kishan (SRH 2026), these deputies ensured smooth leadership transitions during injuries and suspensions.',
    factCheck: 'Jasprit Bumrah\'s match against Punjab Kings in 2026 made him the first specialist fast bowler to captain Mumbai Indians since Lasith Malinga led the side briefly in 2012.',
    parts: [
      {
        label: 'RCB stand-in (2025 & 2026)',
        answers: ['jitesh sharma', 'rcb']
      },
      {
        label: 'MI stand-in (2026 vs PBKS)',
        answers: ['jasprit bumrah', 'mi', 'pbks']
      },
      {
        label: 'RR stand-in (2026 vs GT)',
        answers: ['yashasvi jaiswal', 'rr', 'gt']
      }
    ]
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'On 25 April 2026, Punjab Kings chased down Delhi Capitals\' 264/2 to reach 265/4 in 18.5 overs at the Arun Jaitley Stadium—setting the record for the highest successful run chase in IPL (and all men\'s T20) history, while simultaneously spoiling KL Rahul\'s record-breaking 152* off 67 balls. Which franchise had previously held that record, and with what score?',
    a: ['punjab kings 262'],
    fact: 'Punjab Kings themselves, having chased 262 against Kolkata Knight Riders at Eden Gardens on 26 April 2024.',
    why: 'Almost two years to the day after chasing 262 in Kolkata, Punjab Kings surpassed their own world T20 benchmark by knocking off 265 in New Delhi behind Prabhsimran Singh\'s 76 off 26 balls.',
    factCheck: 'KL Rahul reached his half-century in 47 balls in that innings before exploding for 102 runs off his final 20 deliveries to finish unbeaten on 152.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'For the 2026 season, the ten IPL franchises were seeded into two five-team groups based on total championships won—placing five-time winners Chennai Super Kings in Group A and five-time winners Mumbai Indians in Group B. How many times did CSK and MI play each other in the 2026 league stage?',
    a: ['twice', '2 times', 'two'],
    fact: 'Twice (since teams played cross-group opponents twice and intra-group opponents once).',
    why: 'Under the 2026 scheduling matrix, each team faced the four other teams in its own group once (4 matches) and all five teams in the opposite group twice (10 matches) to make up its 14-match league slate.',
    factCheck: 'This ensured two marquee CSK–MI clashes every season despite the ten-team unequal-schedule format.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'During his record-breaking 152* off 67 balls for Delhi Capitals against Punjab Kings on 25 April 2026, KL Rahul reached his half-century in 47 balls before accelerating to smash 102 runs off his final 20 deliveries. Which franchise still chased down Delhi\'s 264/2 in 18.5 overs?',
    a: ['punjab kings', 'pbks'],
    fact: 'Punjab Kings (finishing on 265/4).',
    why: '(Note: Corrected original prompt which misstated that Rahul reached his century in 47 balls—he reached his fifty in 47 balls and finished unbeaten on 152 from 67 deliveries). Punjab Kings chased 265/4 behind Prabhsimran Singh\'s 76 off 26 balls.',
    factCheck: 'Despite losing the match, KL Rahul received the Player of the Match award for the highest score by an Indian in IPL history.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Born on 27 March 2011 in Samastipur, Bihar, this left-handed opener was bought at age 13 in November 2024, debuted at age 14 years and 23 days on 19 April 2025, hit a 35-ball century at age 14 years and 32 days on 28 April 2025, and swept five major trophies—including the Orange Cap (776 runs) and MVP—at age 15 in 2026. Name him.',
    a: ['vaibhav sooryavanshi', 'vaibhav suryavanshi'],
    fact: 'Vaibhav Sooryavanshi.',
    why: 'Vaibhav Sooryavanshi\'s 2025–2026 run rewrote nearly every age-related batting record in IPL and men\'s T20 history, culminating in 72 sixes and a 237.30 strike rate in 2026.',
    factCheck: 'In November 2026, he followed his IPL exploits by hitting 204 off 53 balls for India A against UAE, setting List A world records for fastest 100 (28 balls) and fastest 200.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Introduced as an official end-of-season award to recognize economical powerplay and death bowling, the Most Dot Balls prize was won in both 2025 and 2026 by the same Gujarat Titans fast bowler—after he moved from Royal Challengers Bengaluru for ₹12.25 crore at the Jeddah mega auction. Identify him.',
    a: ['mohammed siraj', 'siraj'],
    fact: 'Mohammed Siraj.',
    why: 'Mohammed Siraj\'s relentless new-ball accuracy earned him the ₹10 lakh Most Dot Balls award in consecutive seasons for Gujarat Titans.',
    factCheck: 'Siraj\'s former RCB teammate Bhuvneshwar Kumar finished second in the 2026 Purple Cap race with 28 wickets.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'When the 2026 IPL schedule spanned 13 venues, one central Indian stadium—with a seating capacity of around 65,000, making it one of the largest cricket grounds in India—hosted two home fixtures for defending champions Royal Challengers Bengaluru, returning to the IPL roster for the first time since 2016. Name the stadium and city.',
    a: ['shaheed veer narayan singh stadium raipur', 'raipur'],
    fact: 'Shaheed Veer Narayan Singh International Cricket Stadium, Raipur (New Raipur).',
    why: 'Having previously hosted six IPL matches as a secondary home venue for Delhi Daredevils in 2013, 2015, and 2016, Raipur returned in 2026 as RCB\'s secondary base while Visakhapatnam was omitted.',
    factCheck: 'Built in 2008, the Raipur stadium hosted its first-ever international match (an India–New Zealand ODI) in January 2023.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At both the 2025 and 2026 IPL finals, the championship-winning franchise collected ₹20 crore in prize money and the beaten finalists received ₹12.5 crore—while individual end-of-season award winners (Orange Cap, Purple Cap, MVP, Emerging Player, Most Fours, Most Sixes, Most Dot Balls, Catch of the Season, and Highest Strike Rate) each took home how much cash?',
    a: ['10 lakh', '₹10 lakh', 'ten lakh'],
    fact: '₹10 lakh each (alongside a trophy, plus a car for the Highest Strike Rate / Super Striker winner).',
    why: 'Only the Best Pitch and Ground award (₹50 lakh) carried a larger cash payout among the end-of-season ceremony categories.',
    factCheck: 'In both 2025 and 2026, Royal Challengers Bengaluru claimed the ₹20 crore champions\' cheque, while Punjab Kings (2025) and Gujarat Titans (2026) collected ₹12.5 crore apiece.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In 2025, Gujarat Titans opener Sai Sudharsan set a modern benchmark by winning four individual trophies at awards night (Orange Cap, Emerging Player, Most Fours, and Fantasy Player). Twelve months later, a 15-year-old opener shattered that mark by sweeping five trophies at the 2026 awards ceremony. List all five awards won by Vaibhav Sooryavanshi in 2026.',
    a: ['orange cap (776 runs) most valuable player / mvp (436', 'orange cap', 'most valuable player', 'emerging player', 'season most sixes', 'highest strike rate', 'super striker'],
    fact: 'Orange Cap (776 runs) Most Valuable Player / MVP (436.',
    why: 'Only Most Fours (Sai Sudharsan, 75), Purple Cap (Kagiso Rabada, 29), Most Dot Balls (Mohammed Siraj), and Catch of the Season (Manish Pandey) escaped Sooryavanshi\'s grasp in 2026.',
    factCheck: 'His 436.5 MVP points edged Purple Cap winner Kagiso Rabada (427.0) by 9.5 points.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Originally scheduled to conclude on 25 May 2025 at Kolkata\'s Eden Gardens, the 18th edition of the IPL instead crowned its champion nine days later on 3 June 2025 at Narendra Modi Stadium in Ahmedabad—making it the second-latest calendar finish in IPL history behind which pandemic-hit season that concluded on 10 November?',
    a: ['2020'],
    fact: '2020 (held in the UAE from 19 September to 10 November 2020).',
    why: 'Excluding the COVID-disrupted 2020 (November) and 2021 (15 October) editions, the 3 June 2025 final marked the latest calendar conclusion of a spring-summer IPL season—surpassing the rain-delayed 29–30 May 2023 final in Ahmedabad.',
    factCheck: 'The nine-day delay resulted from the eight-day suspension between 9 May and 17 May 2025.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'At the end of the 2026 league stage, two franchises finished locked at the bottom of the ten-team standings on eight points (four wins, ten losses each)—mirroring Chennai Super Kings and Rajasthan Royals a year earlier. Which franchise finished 10th on net run rate (−0.740 vs −0.584)?',
    a: ['lucknow super giants', 'lsg'],
    fact: 'Lucknow Super Giants (finishing behind ninth-placed Mumbai Indians).',
    why: 'Both Mumbai Indians (−0.584) and Lucknow Super Giants (−0.740) ended on eight points, consigning LSG to their first-ever last-place finish since joining the league in 2022.',
    factCheck: 'Within weeks of that wooden-spoon finish, LSG traded captain Rishabh Pant back to Delhi Capitals in exchange for Kuldeep Yadav.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'In the 2025 IPL final, Royal Challengers Bengaluru won by six runs; twelve months later, in the 2026 IPL final at the same Narendra Modi Stadium in Ahmedabad, they defeated Gujarat Titans by five wickets with two overs to spare (161/5 in 18 overs vs 155/8). How many balls remained when RCB sealed the chase?',
    a: ['12 balls', 'twelve balls', '2 overs'],
    fact: '12 balls (two full overs).',
    why: 'Anchored by Virat Kohli\'s 75* off 42 balls and Venkatesh Iyer\'s brisk 32 off 16, RCB cruised past Gujarat Titans\' 155/8 at the end of the 18th over.',
    factCheck: 'RCB\'s 12-balls-remaining margin made the 2026 final far more comfortable than their nerve-jangling six-run victory over Punjab Kings in 2025.'
  },
  {
    cat: 'IPL TOURNAMENT TRIVIA',
    q: 'Concluding on 31 May 2026 in Ahmedabad with its 19th championship decider, the Indian Premier League has crowned eight different champions across 19 seasons. Supply the all-time title leaderboard by listing the four franchises that have won two or more IPL championships, along with their exact title counts through 2026.',
    a: ['mumbai indians: 5 titles (2013, 2015, 2017, 2019, 2020) chennai super kings: 5 titles (2010, 2011, 2018, 2021, 2023) kolkata knight riders: 3 titles (2012, 2014, 2024) royal challengers bengaluru: 2 titles (2025, 2026)', 'chennai super kings', 'mumbai indians', 'royal challengers bengaluru', 'kolkata knight riders'],
    fact: 'Mumbai Indians: 5 titles (2013, 2015, 2017, 2019, 2020) Chennai Super Kings: 5 titles (2010, 2011, 2018, 2021, 2023) Kolkata Knight Riders: 3 titles (2012, 2014, 2024) Royal Challengers Bengaluru: 2 titles (2025, 2026).',
    why: 'Together, those four franchises account for 15 of the 19 IPL championships contested between 2008 and 2026, with Rajasthan Royals (2008), Deccan Chargers (2009), Sunrisers Hyderabad (2016), and Gujarat Titans (2022) claiming one apiece.',
    factCheck: 'Every single multi-title franchise in IPL history has now won at least two championships within a three-season window.',
    parts: [
      {
        label: 'Mumbai Indians',
        answers: ['mumbai indians']
      },
      {
        label: 'Chennai Super Kings',
        answers: ['chennai super kings']
      },
      {
        label: 'Kolkata Knight Riders',
        answers: ['kolkata knight riders']
      },
      {
        label: 'Royal Challengers Bengaluru',
        answers: ['royal challengers bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the first three seasons of the tournament, parity prevented any side from winning back-to-back editions: the inaugural winners hailed from Jaipur, the 2009 champions from Hyderabad, and the 2010 winners from Chennai. The 2011 season, which expanded the league to ten teams and introduced the modern four-match playoff system, ended with that same southern side successfully defending its crown on its home ground. Identify the franchise that completed the first successful title defence, its captain, the Player of the Match in the final, and the defeated finalist.',
    a: ['franchise: chennai super kings', 'ms dhoni', 'murali vijay', 'chennai super kings', 'royal challengers bangalore', 'dhoni', 'defeated'],
    fact: 'Franchise: Chennai Super Kings.',
    why: 'Having won their maiden title against Mumbai Indians in 2010, CSK hosted the 2011 final at the M.A. Chidambaram Stadium in Chennai. Murali Vijay (95) and Michael Hussey (63) put on a record 159-run opening stand to post 205/5, restricting RCB to 147/8.',
    factCheck: 'CSK\'s feat of back-to-back titles (2010 and 2011) stood unmatched for nine years until Mumbai Indians achieved consecutive championships in 2019 and 2020.',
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
        answers: ['murali vijay (95 off 52 balls)', 'murali vijay']
      },
      {
        label: 'Defeated opponent',
        answers: ['royal challengers bangalore']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In March 2010, the BCCI conducted an expansion auction in Chennai to introduce two new teams for the 2011 season, expanding the league from eight to ten franchises with bids exceeding $300 million each. One franchise represented a coastal southern state and was purchased by a consortium called Rendezvous Sports World, while the other represented a western Indian city and was bought by the Sahara Adventure Sports group. Both endured brief, turbulent lifespans: the southern team was terminated after a single season due to shareholder disputes and bank guarantee defaults, while the western team folded after three seasons. Identify both expansion franchises and their primary home cities.',
    a: ['kochi tuskers kerala (based in kochi, kerala)', 'kochi tuskers kerala', 'pune warriors india', 'kochi', 'kerala', 'pune', 'maharashtra'],
    fact: 'Kochi Tuskers Kerala (based in Kochi, Kerala).',
    why: 'Sahara Adventure Sports acquired the Pune franchise for $370 million (₹1,702 crore), while Rendezvous Sports World won the Kochi franchise for $333.33 million (₹1,533 crore). Kochi played only the 2011 season before BCCI termination in September 2011; Pune played from 2011 to 2013 before terminating operations over franchise fee disputes.',
    factCheck: 'Kochi Tuskers Kerala successfully challenged their termination in arbitration; in 2015, a court-appointed arbitrator ordered the BCCI to pay over ₹850 crore (plus 18% annual interest) for wrongful termination.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['kochi tuskers kerala (based in kochi', 'kochi tuskers kerala']
      },
      {
        label: 'ANSWER 2',
        answers: ['kerala). pune warriors india', 'pune warriors india']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Few overseas cricketers have experienced the IPL\'s shifting franchise landscape as extensively as this Australian white-ball captain. His nomadic career spanned nine different franchises between 2010 and 2022, taking him through established powerhouses, short-lived replacement teams, and franchises that later rebranded. His sequence began with Rajasthan Royals (2010), moved through Delhi Daredevils (2011–2012), Pune Warriors India (2013, where he captained), Sunrisers Hyderabad (2014), Mumbai Indians (2015), Gujarat Lions (2016–2017), Kings XI Punjab (2018), Royal Challengers Bangalore (2020), and concluded with Kolkata Knight Riders (2022). Identify this destructive opening batter.',
    a: ['aaron finch'],
    fact: 'Aaron Finch.',
    why: 'Aaron Finch holds the all-time IPL record for representing the most distinct franchises in tournament history (9). He joined KKR in 2022 as a replacement for Alex Hales.',
    factCheck: 'Despite playing for nine franchises across 92 matches, Finch never won an IPL championship or an individual season award, making him the most travelled franchise nomad without a winner\'s medal.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In the history of the Indian Premier League, only two cricketers have won six championship titles. One is Rohit Sharma; the other is an Indian middle-order batter and former wicketkeeper whose career began in the rebel Indian Cricket League before accepting the BCCI amnesty in 2009. He subsequently won three titles with Mumbai Indians (2013, 2015, 2017) and three titles with Chennai Super Kings (2018, 2021, 2023), announcing his retirement immediately after hitting an 8-ball 19 in the rain-affected 2023 final. Identify this decorated batter.',
    a: ['ambati rayudu'],
    fact: 'Ambati Rayudu.',
    why: 'Rayudu joined Mumbai Indians in 2010 and won three titles as a middle-order anchor before moving to CSK in 2018, where he reinvented himself as an opener (scoring 602 runs in 2018) and won three more titles. He is the only player to win a hat-trick of titles with both sides of the MI–CSK rivalry.',
    factCheck: 'Rayudu was also the player substituted off by MS Dhoni to bring in Tushar Deshpande as the first-ever Impact Player in IPL history during the 2023 season opener.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'This veteran Tamil Nadu wicketkeeper-batter is one of the select few cricketers to appear in both the inaugural 2008 season and the 2024 season. His journey began with Delhi Daredevils (2008–2010), moved to Kings XI Punjab (2011), took him to Mumbai Indians where he won the 2013 title, commanded huge auction bids from Delhi (₹12.5 crore in 2014) and RCB (₹10.5 crore in 2015), saw him represent Gujarat Lions (2016–2017), captain Kolkata Knight Riders (2018–2020), and concluded with a late-career renaissance as a death-overs finisher for Royal Challengers Bengaluru (2022–2024). Identify him.',
    a: ['dinesh karthik'],
    fact: 'Dinesh Karthik.',
    why: 'Dinesh Karthik accumulated 4,842 runs and 174 dismissals across 257 appearances for six franchises. His 2022 surge for RCB (330 runs at a strike rate of 183.33) earned him a recall to India\'s 2022 T20 World Cup squad before his retirement in May 2024.',
    factCheck: 'Immediately following his playing retirement in 2024, Royal Challengers Bengaluru appointed Dinesh Karthik as their batting coach and mentor for the 2025 cycle.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'An aggressive Indian left-handed opener began his career with his home franchise Delhi Daredevils (2008–2010) before Kolkata Knight Riders acquired him for an auction-record $2.4 million in 2011 and named him captain. Under his leadership, KKR won titles in 2012 and 2014. In 2018, he returned to Delhi to conclude his playing career, voluntarily stepping down from the captaincy and forfeiting his salary mid-season. After mentoring Lucknow Super Giants in 2022–2023, he returned to KKR as mentor in 2024 and guided them to their third title. Identify him.',
    a: ['gautam gambhir'],
    fact: 'Gautam Gambhir.',
    why: 'Gambhir scored 3,035 runs for KKR between 2011 and 2017, transforming their organizational culture. His 2024 return as mentor saw KKR dominate the season and defeat SRH in the Chennai final.',
    factCheck: 'Following KKR\'s 2024 championship triumph, Gambhir was appointed Head Coach of the Indian Men\'s Senior National Cricket Team in July 2024.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Having etched his name in IPL folklore by scoring the tournament\'s first Indian century in 2009, this Karnataka top-order batter embarked on a journey across seven franchises: Mumbai Indians (2008), RCB (2009–2010), Pune Warriors India (2011–2013), KKR (2014–2017), Sunrisers Hyderabad (2018–2021, signed for ₹11 crore), Lucknow Super Giants (2022), Delhi Capitals (2023), and a return to KKR in 2024. His crowning moment came in the 2014 final, where his 94 off 50 balls delivered KKR their second title. Identify this batter.',
    a: ['manish pandey'],
    fact: 'Manish Pandey.',
    why: 'Pandey connects two landmark achievements: the first Indian centurion in IPL history (2009) and the Player of the Match in the 2014 championship final.',
    factCheck: 'In the 2014 final against Kings XI Punjab, Pandey arrived at 19/1 in pursuit of 200 and struck 7 fours and 6 sixes before Piyush Chawla hit the winning boundary in the final over.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'An Indian leg-spinner who represented Kings XI Punjab from 2008 to 2013 was acquired by Kolkata Knight Riders in 2014, where he famously struck the championship-winning boundary off Mitchell Johnson in the final. He remained with KKR until 2019, spent a high-priced season with Chennai Super Kings in 2020 (₹6.75 crore), went unsold at the 2022 mega-auction, and was signed by Mumbai Indians for his base price (₹50 lakh) in 2023—where at age 34 he finished as Mumbai\'s leading wicket-taker with 22 wickets. Identify this bowler.',
    a: ['piyush chawla'],
    fact: 'Piyush Chawla.',
    why: 'Chawla claimed 192 wickets in 192 IPL matches, ranking among the top five wicket-takers in tournament history.',
    factCheck: 'In the final over of the 2014 final at Bengaluru, with KKR needing 5 runs from 4 balls, Chawla pulled Mitchell Johnson over backward point for four to seal the title.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Debuting with Delhi Daredevils in 2008, this Indian left-handed opening batter was traded to Mumbai Indians (2009–2010), played for Deccan Chargers (2011–2012), and formed an iconic opening partnership at Sunrisers Hyderabad (2013–2018), winning the 2016 title. Returning to Delhi Capitals (2019–2021), he became the first batter in IPL history to score consecutive centuries in back-to-back matches in October 2020, before finishing his career captaining Punjab Kings (2022–2024). Identify this batter who holds the all-time tournament record for the most fours struck.',
    a: ['shikhar dhawan'],
    fact: 'Shikhar Dhawan.',
    why: 'Dhawan scored 6,769 runs in 222 matches, smashing an unmatched 768 fours in his IPL career prior to his retirement in August 2024.',
    factCheck: 'Dhawan\'s trade from Sunrisers Hyderabad to Delhi Capitals ahead of the 2019 season was a rare three-for-one player swap: Delhi traded Vijay Shankar, Abhishek Sharma, and Shahbaz Nadeem to SRH.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In October 2021, the BCCI conducted an auction in Dubai to award two new expansion franchises for the 2022 season, expanding the league back to ten teams. One team was acquired by an Indian industrial conglomerate that had previously owned the temporary Rising Pune Supergiant, submitting a record bid of ₹7,090 crore (~$940 million). The second team was won by an American private equity firm for ₹5,625 crore (~$750 million). Identify both expansion franchises, the Indian conglomerate, and the private equity firm.',
    a: ['expansion franchises: lucknow super giants and gujarat titans', 'gujarat titans', 'lucknow super giants', 'rpsg', 'expansion', 'conglomerate', 'sanjiv goenka group', 'group', 'lucknow', 'private'],
    fact: 'Expansion franchises: Lucknow Super Giants and Gujarat Titans.',
    why: 'Sanjiv Goenka\'s RPSG Group submitted the highest sports franchise bid in Indian history (₹7,090 crore), while CVC Capital Partners secured Ahmedabad for ₹5,625 crore. Both debuted in IPL 2022.',
    factCheck: 'The combined bids of ₹12,715 crore (~$1.7 billion) exceeded the BCCI\'s internal revenue projections by more than 75%.',
    parts: [
      {
        label: 'Expansion franchises',
        answers: ['lucknow super giants and gujarat titans', 'gujarat titans', 'lucknow super giants']
      },
      {
        label: 'Conglomerate',
        answers: ['rp-sanjiv goenka group (rpsg group — acquired lucknow)', 'rpsg']
      },
      {
        label: 'Private equity firm',
        answers: ['cvc capital partners (acquired gujarat)']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After capturing championships in 2012 and 2014, a Kolkata-based franchise spent a full decade chasing a third title, reaching the final only once in 2021 where it fell to Chennai Super Kings in Dubai. Ahead of the 2024 season, the franchise brought back its two-time championship-winning captain in an off-field leadership role as mentor, pairing him with an Indian middle-order batter as captain. They swept the tournament, bowling Sunrisers Hyderabad out for 113 in the final. Identify the franchise, its 2024 captain, and its mentor.',
    a: ['franchise: kolkata knight riders', 'gautam gambhir', 'shreyas iyer', 'kolkata knight riders', 'mentor'],
    fact: 'Franchise: Kolkata Knight Riders.',
    why: 'Gambhir\'s return as mentor saw KKR promote Sunil Narine to open and back young pacers Harshit Rana and Vaibhav Arora, culminating in an 8-wicket victory in the Chennai final.',
    factCheck: 'Shreyas Iyer became the first captain in IPL history to lead two different franchises to an IPL final: Delhi Capitals in 2020 and Kolkata Knight Riders in 2024.',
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
    q: 'For the first eleven editions of the IPL, the Delhi-based franchise qualified for the playoffs only three times (2008, 2009, 2012) and finished last on the points table four times. In December 2018, after the JSW Group acquired a 50% ownership stake alongside the original GMR Group, the franchise retired its original moniker, unveiled a crest featuring three tigers, and hired Ricky Ponting as head coach. Identify the original name of the franchise and the rebranded name adopted ahead of the 2019 season.',
    a: ['original moniker: delhi daredevils', 'delhi capitals', 'delhi daredevils', 'original', 'rebranded'],
    fact: 'Original moniker: Delhi Daredevils.',
    why: 'Under the new identity of Delhi Capitals and captain Shreyas Iyer, the team reached the playoffs in 2019, reached their maiden final in 2020, and topped the league table in 2021.',
    factCheck: 'Delhi Daredevils and Kings XI Punjab were the only two original 2008 franchises that failed to reach a single championship final across the tournament\'s first twelve editions.',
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
    q: 'The city of Pune in Maharashtra has hosted two distinct IPL franchises in tournament history, operating under separate ownerships with entirely independent lifespans. The first entered as an expansion team in 2011, was owned by Sahara Adventure Sports, and folded after three seasons in 2013 following financial disputes with the BCCI. The second was introduced in 2016 as a temporary two-year replacement team, was owned by the RP-Sanjiv Goenka Group, and reached the 2017 championship final under Steve Smith. Identify both distinct franchises.',
    a: ['first franchise (2011–2013): pune warriors india', 'pune warriors india', 'rising pune supergiant', 'rising pune supergiants', 'first', 'second'],
    fact: 'First franchise (2011–2013): Pune Warriors India.',
    why: 'Pune Warriors India (Sahara Group) never qualified for the playoffs across 2011–2013, while Rising Pune Supergiant (RPSG Group) finished runners-up by 1 run to Mumbai Indians in the 2017 final.',
    factCheck: 'Ahead of the 2017 season, Rising Pune Supergiants dropped the plural \"s\" from their name on the advice of an astrologer, becoming Rising Pune Supergiant, and replaced MS Dhoni with Steve Smith as captain.',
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
    q: 'In March 2010, an unincorporated consortium called Rendezvous Sports World won the expansion auction for a Kerala-based franchise with a bid of ₹1,533 crore ($333 million). The team\'s formation ignited a major political scandal when IPL Chairman Lalit Modi leaked the ownership structure on social media, exposing \"sweat equity\" held by Sunanda Pushkar, leading to the resignation of Union Minister Shashi Tharoor. Captained by Mahela Jayawardene, the franchise played only the 2011 season before being terminated by the BCCI for failing to furnish a bank guarantee. Identify this franchise.',
    a: ['kochi tuskers kerala (initially named indi commandos kerala)', 'kochi tuskers kerala', 'indi commandos kerala'],
    fact: 'Kochi Tuskers Kerala (initially named Indi Commandos Kerala).',
    why: 'Despite featuring Brendon McCullum, Mahela Jayawardene, Brad Hodge, Muttiah Muralitharan, and Ravindra Jadeja, internal shareholder conflicts led to their termination after 14 matches (finishing 8th with 6 wins).',
    factCheck: 'Kochi Tuskers challenged the termination in arbitration; in 2015, a court-appointed arbitrator ruled the BCCI\'s termination wrongful and awarded the franchise over ₹850 crore with 18% annual interest.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'To expand the geographical footprint of the IPL into Northeastern India, Rajasthan Royals partnered with the Assam Cricket Association during the 2023 and 2024 seasons, designating an international stadium in Assam as their secondary home ground. Hosting high-profile matches against Punjab Kings, Delhi Capitals, and Kolkata Knight Riders, it became the first stadium in the Northeast to host IPL cricket. Identify the city and the stadium.',
    a: ['guwahati — barsapara cricket stadium (assam cricket association stadium)', 'guwahati', 'barsapara cricket stadium', 'assam cricket association stadium'],
    fact: 'Guwahati — Barsapara Cricket Stadium (Assam Cricket Association Stadium).',
    why: 'Rajasthan Royals hosted two home fixtures in Guwahati in April 2023 and two in May 2024, championed by local star Riyan Parag.',
    factCheck: 'The final league fixture of the 2024 season between Rajasthan Royals and Kolkata Knight Riders in Guwahati was washed out without a ball bowled, locking KKR into first place and RR into third.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In October 2010, the BCCI unilaterally terminated the franchise agreements of both Rajasthan Royals and Kings XI Punjab, alleging unauthorized changes in their shareholding patterns without prior board approval. Both franchises challenged the termination in court and through arbitration, securing a stay order in December 2010 that allowed them to participate in the January 2011 mega-auction. Identify the High Court that stayed these terminations.',
    a: ['the bombay high court'],
    fact: 'The Bombay High Court.',
    why: 'Justice S.J. Vazifdar of the Bombay High Court and arbitrator Justice B.N. Srikrishna ruled that the BCCI could not arbitrarily terminate the franchises without adequate notice or substantive prejudice, reinstating both founding members.',
    factCheck: 'While Rajasthan Royals and Kings XI Punjab survived the 2010 legal battle, Kochi Tuskers Kerala were terminated by the BCCI the following year (September 2011) over a bank guarantee default.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the two-year existence of Rising Pune Supergiant (2016–2017), the franchise shattered the overseas auction record in February 2017 by signing an English seam-bowling all-rounder for ₹14.5 crore. He justified the investment by scoring 316 runs (including an unbeaten 103 against Gujarat Lions) and taking 12 wickets at an economy rate of 7.18, carrying Pune into the playoffs and winning the tournament\'s Most Valuable Player award despite leaving early for international duty before the final. Identify this all-rounder.',
    a: ['ben stokes'],
    fact: 'Ben Stokes.',
    why: 'Ben Stokes\'s 103* against Gujarat Lions in Pune—coming after RPSG had collapsed to 10/3—anchored Pune\'s surge to the final.',
    factCheck: 'Without Stokes in the 2017 final due to England\'s bilateral commitments against South Africa, Rising Pune Supergiant fell 1 run short against Mumbai Indians. PART 4: TWO-PLAYER, THREE-PLAYER, AND DEEP RELATIONSHIP IDENTIFICATION CASES (Q61–Q80)'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the 2012 season, a towering South African fast bowler won the Purple Cap with 25 wickets for Delhi Daredevils, frequently troubling an Indian left-handed opener captaining Kolkata Knight Riders. Ahead of the 2014 mega-auction, the KKR skipper directed his management to bid aggressively for the Proteas speedster, signing him for ₹2.8 crore. The paceman spearheaded KKR\'s attack with 12 wickets as his captain guided the franchise to the 2014 championship. Identify the bowler and the captain.',
    a: ['morne morkel (bowler) and gautam gambhir (captain)', 'gautam gambhir', 'morne morkel'],
    fact: 'Morne Morkel (bowler) and Gautam Gambhir (captain).',
    why: 'Morne Morkel was Delhi\'s strike bowler in 2012 when they topped the table, before Gambhir brought him into KKR\'s setup from 2014 to 2016.',
    factCheck: 'Morne Morkel\'s older brother, Albie Morkel, represented Chennai Super Kings, creating a recurring brother-versus-brother matchup in IPL fixtures between 2008 and 2014.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['morne morkel']
      },
      {
        label: 'ANSWER 2',
        answers: ['gautam gambhir']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After winning just three of their opening six matches in 2013, Mumbai Indians\' Australian captain stepped down from the playing XI due to poor batting form, handing leadership to a 26-year-old Indian batter. Under the new skipper, Mumbai surged into the final at Eden Gardens and defeated Chennai Super Kings by 23 runs to capture their first IPL trophy. Identify the outgoing Australian captain, the incoming championship skipper, and the West Indian all-rounder who rescued Mumbai from 52/4 with 60* in the final.',
    a: ['relinquished captain: ricky ponting', 'rohit sharma', 'kieron pollard', 'relinquished', 'ricky ponting', 'incoming'],
    fact: 'Relinquished captain: Ricky Ponting.',
    why: 'Ponting benched himself to balance Mumbai\'s overseas slots, allowing Rohit Sharma to win 8 of his 10 matches as captain in 2013 and initiate MI\'s dynasty.',
    factCheck: 'Dwayne Bravo won the 2013 Purple Cap with an all-time tournament record of 32 wickets, while Michael Hussey won the Orange Cap with 733 runs.',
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
    q: 'The 2017 final in Hyderabad produced the lowest-scoring thriller in IPL championship history. Mumbai Indians struggled to 129/8, rescued by an Indian all-rounder\'s 47. Needing 11 runs in the final over with 7 wickets in hand, Rising Pune Supergiant were choked by an Australian left-arm seamer who dismissed Manoj Tiwary and Steve Smith off consecutive deliveries before Dan Christian was run out on the final ball to seal a 1-run victory. Identify the Player of the Match and the final-over bowler.',
    a: ['player of the match: krunal pandya (47 off 38 balls)', 'mitchell johnson', 'krunal pandya'],
    fact: 'Player of the Match: Krunal Pandya (47 off 38 balls).',
    why: 'Krunal Pandya\'s lone resistance lifted MI from 79/7 to 129/8, and Mitchell Johnson defended 10 runs off the last five deliveries to secure Mumbai\'s third title.',
    factCheck: 'Ben Stokes was named 2017 MVP for Rising Pune Supergiant (316 runs and 12 wickets) despite leaving early for England duty prior to the playoffs.',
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
    q: 'Expanding back to ten franchises in 2022, the tournament concluded at Ahmedabad with debutants Gujarat Titans defeating Rajasthan Royals in the final. Identify the Rajasthan Royals opener who swept the Orange Cap (863 runs, 4 centuries) and MVP award, and the Indian leg-spinner who won the Purple Cap with 27 wickets.',
    a: ['orange cap & mvp: jos buttler (rajasthan royals)', 'yuzvendra chahal', 'jos buttler', 'rajasthan royals', 'orange cap', 'purple cap'],
    fact: 'Orange Cap & MVP: Jos Buttler (Rajasthan Royals).',
    why: 'Buttler equaled Virat Kohli\'s record of four centuries in a single season, while Chahal took a hat-trick against KKR on his way to 27 wickets before Gujarat Titans defeated them in the final.',
    factCheck: 'Hardik Pandya was named Player of the Match in the 2022 final (3/17 and 34 off 30 balls).',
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
    q: 'In the 2017 final at Hyderabad, Mumbai Indians posted a modest 129/8 before Rising Pune Supergiant cruised to 98/2. Tight death overs from Jasprit Bumrah and Lasith Malinga left Pune needing 11 runs off the 20th over. Which Australian left-arm fast bowler conceded a first-ball four to Manoj Tiwary, dismissed Tiwary and Steve Smith on consecutive deliveries, and watched Dan Christian get run out attempting a third run off the final ball to seal a 1-run victory?',
    a: ['mitchell johnson'],
    fact: 'Mitchell Johnson.',
    why: 'Johnson\'s 20th-over sequence (4, W, W, 1lb, 2, W-runout) defended 10 runs off the last five balls, finishing with Parthiv Patel running out Dan Christian at the striker\'s end.',
    factCheck: 'Krunal Pandya was named Player of the Match for his fighting 47 off 38 balls, while Mumbai Indians became the first franchise to win three IPL titles.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'While Yuvraj Singh claimed two hat-tricks in a single edition (2009), which Indian leg-spinner stands alone in IPL history as the only bowler to take three hat-tricks—achieving them for three different franchises: Delhi Daredevils (2008), Deccan Chargers (2011), and Sunrisers Hyderabad (2013)?',
    a: ['amit mishra'],
    fact: 'Amit Mishra.',
    why: 'Mishra\'s three hat-tricks came against Deccan Chargers (2008), Kings XI Punjab (2011), and Pune Warriors India (2013).',
    factCheck: 'Mishra claimed 174 wickets across 162 IPL appearances, remaining among the top five all-time wicket-takers well into his forties.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Across the seventeen IPL championship finals contested between 2008 and 2024—spanning multiple titles for Chennai Super Kings (5), Mumbai Indians (5), and Kolkata Knight Riders (3)—how many cricketers have won the Player of the Match award in an IPL final more than once?',
    a: ['zero (none) — every single ipl final from 2008 to 2024 produced a unique player of the match winner (17 finals, 17 distinct recipients)', 'zero'],
    fact: 'Zero (none) — every single IPL final from 2008 to 2024 produced a unique Player of the Match winner (17 finals, 17 distinct recipients).',
    why: 'Despite repeat title-winning teams and captains, no player won the final POTM twice across that 17-year span (from Yusuf Pathan in 2008 to Mitchell Starc in 2024).',
    factCheck: 'Anil Kumble (2009 for RCB) remains the sole recipient from a losing side among those 17 winners. PART 12: GRAND MASTER CHAMPIONSHIP REVISION SET (Q221–Q250)'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After losing their first four matches of the 2015 season and sitting last after six games, Mumbai Indians mounted a historic recovery to defeat Chennai Super Kings by 41 runs in the Eden Gardens final. What key opening combination adjustment sparked Mumbai\'s turnaround?',
    a: ['drafting west indian opener lendl simmons into the playing xi to open alongside parthiv patel, while shifting captain rohit sharma to no', 'rohit sharma', 'parthiv patel', 'drafting west indian', 'lendl simmons'],
    fact: 'Drafting West Indian opener Lendl Simmons into the playing XI to open alongside Parthiv Patel, while shifting captain Rohit Sharma to No.',
    why: 'Simmons amassed 540 runs in 13 matches (average 45.00), stabilizing Mumbai\'s powerplay starts and enabling Rohit Sharma (482 runs) and Kieron Pollard to dominate the middle and death overs.',
    factCheck: 'Rohit Sharma scored 50 off 26 balls in the 2015 final to claim Player of the Match.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'While Virat Kohli scored all eight of his 2008–2024 centuries for RCB, seven batters scored IPL centuries for two different franchises—including AB de Villiers, David Warner, Shane Watson, Sanju Samson, KL Rahul, and Shikhar Dhawan. Who is the seventh batter in that group, having scored five centuries for RCB and one unbeaten 104 for Kings XI Punjab in 2018?',
    a: ['chris gayle'],
    fact: 'Chris Gayle.',
    why: 'Gayle struck five hundreds for RCB between 2011 and 2015 before hitting 104* off 63 balls for KXIP against Sunrisers Hyderabad in Mohali in 2018.',
    factCheck: 'KL Rahul is the only batter in IPL history to score multiple centuries for two different franchises (two for Punjab Kings and two for Lucknow Super Giants).'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The 2025 champions finished second in the league standings on 19 points, defeated the table-toppers in Qualifier 1, and beat the same opponent again in the final. It was their fourth appearance in an IPL title decider. Name the three franchises that had defeated them in their three previous finals.',
    a: ['deccan chargers chennai super kings sunrisers hyderabad', '2009 2011 2016'],
    fact: 'Deccan Chargers (2009), Chennai Super Kings (2011), and Sunrisers Hyderabad (2016).',
    why: 'Royal Challengers Bengaluru lost all three of their earlier finals—to Deccan Chargers in Johannesburg (2009), Chennai Super Kings in Chennai (2011), and Sunrisers Hyderabad in Bengaluru (2016)—before Rajat Patidar captained them to victory over Punjab Kings in 2025.',
    factCheck: 'Virat Kohli had captained RCB in the 2016 defeat and featured as a player in 2009 and 2011, making him the sole survivor from all three prior finals.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['deccan chargers']
      },
      {
        label: 'ANSWER 2',
        answers: ['chennai super kings']
      },
      {
        label: 'ANSWER 3',
        answers: ['and sunrisers hyderabad', 'sunrisers hyderabad']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'A five-time champion side opened the 2025 season under the batter who had led them to a fifth-place finish in 2024. When that skipper withdrew after five matches due to injury, the franchise turned back to the veteran wicketkeeper who had stepped down after lifting the 2023 trophy. Who took over for the remainder of the season?',
    a: ['ms dhoni', 'dhoni'],
    fact: 'MS Dhoni.',
    why: 'Ruturaj Gaikwad withdrew after five games of the 2025 season, prompting MS Dhoni—retained as an uncapped player for ₹4 crore—to resume the captaincy for the remaining nine league fixtures.',
    factCheck: 'Dhoni\'s return could not prevent CSK from finishing 10th with just four wins.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Although a ₹18 crore retained wicketkeeper-batter was the designated captain of the inaugural champions in 2025, a ₹14 crore retained all-rounder led the side in their opening three fixtures and stood in again later in the tournament whenever the regular skipper was sidelined. Name the stand-in captain.',
    a: ['riyan parag'],
    fact: 'Riyan Parag.',
    why: 'With Sanju Samson restricted by injury in the early rounds of 2025, Riyan Parag captained Rajasthan Royals in their first three matches and again during Samson\'s subsequent absences.',
    factCheck: 'Parag was later appointed full-time captain of Rajasthan Royals for the 2026 season after Samson was traded to Chennai Super Kings.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'During the 2025 league stage, a wicketkeeper-batter captained the eventual champions in a fixture against Sunrisers Hyderabad, while a former Proteas skipper led a northern franchise against Mumbai Indians. Identify both stand-in captains and the regular skippers they replaced.',
    a: ['rcb stand-in captain: jitesh sharma (replacing rajat patidar) dc stand-in captain: faf du plessis (replacing axar patel)', 'faf du plessis', 'rcb', 'dc', 'jitesh sharma', 'rajat patidar', 'faf', 'plessis', 'axar patel'],
    fact: 'RCB stand-in captain: Jitesh Sharma (replacing Rajat Patidar) DC stand-in captain: Faf du Plessis (replacing Axar Patel).',
    why: 'Jitesh Sharma led Royal Challengers Bengaluru against Sunrisers Hyderabad when Rajat Patidar was unavailable, while Faf du Plessis captained Delhi Capitals against Mumbai Indians in Axar Patel\'s absence.',
    factCheck: 'Du Plessis had captained RCB from 2022 to 2024 before moving to Delhi Capitals at the Jeddah mega auction.',
    parts: [
      {
        label: 'RCB stand-in captain',
        answers: ['jitesh sharma (replacing rajat patidar)', 'rcb']
      },
      {
        label: 'DC stand-in captain',
        answers: ['faf du plessis (replacing axar patel)', 'faf du plessis', 'dc']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Because their regular captain was serving a one-match slow over-rate suspension carried over from their final league game of 2024, a five-time champion franchise fielded a stand-in skipper in their 2025 curtain-raiser. Although they lost that opening game, the stand-in went on to win the tournament\'s Most Valuable Player award. Identify the stand-in captain and the banned skipper.',
    a: ['suryakumar yadav hardik pandya', 'sky hardik'],
    fact: 'Suryakumar Yadav stood in for Hardik Pandya.',
    why: 'Hardik Pandya was suspended for Mumbai Indians\' opening fixture against Chennai Super Kings due to a slow over-rate offence in MI\'s final match of 2024. Suryakumar Yadav led the team in his place and later collected his second career IPL MVP award.',
    factCheck: 'Suryakumar had previously won the IPL Player of the Series / MVP honour in 2023.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Match the head coaches who oversaw five notable 2025 campaigns: the eventual champions, the runners-up, the ninth-placed side, the eighth-placed defending champions, and the fourth-placed Eliminator winners.',
    a: ['champions (rcb): andy flower runners-up (pbks): ricky ponting ninth-placed team (rr): rahul dravid eighth-placed team (kkr): chandrakant pandit fourth-placed team (mi): mahela jayawardene', 'rahul dravid', 'mi', 'rcb', 'kkr', 'rr', 'pbks', 'andy flower runners', 'ricky ponting ninth', 'rahul dravid eighth'],
    fact: 'Champions (RCB): Andy Flower Runners-up (PBKS): Ricky Ponting Ninth-placed team (RR): Rahul Dravid Eighth-placed team (KKR): Chandrakant Pandit Fourth-placed team (MI): Mahela Jayawardene.',
    why: 'Andy Flower coached RCB to their maiden title, Ricky Ponting guided PBKS to the final after leaving Delhi, Rahul Dravid returned to RR after coaching India, Chandrakant Pandit led KKR, and Mahela Jayawardene returned to MI\'s dugout.',
    factCheck: 'The remaining five head coaches in 2025 were Stephen Fleming (CSK), Hemang Badani (DC), Ashish Nehra (GT), Justin Langer (LSG), and Daniel Vettori (SRH).',
    parts: [
      {
        label: 'Champions (RCB)',
        answers: ['andy flower', 'rcb']
      },
      {
        label: 'Runners-up (PBKS)',
        answers: ['ricky ponting', 'pbks']
      },
      {
        label: 'Ninth-placed team (RR)',
        answers: ['rahul dravid', 'rr']
      },
      {
        label: 'Eighth-placed team (KKR)',
        answers: ['chandrakant pandit', 'kkr']
      },
      {
        label: 'Fourth-placed team (MI)',
        answers: ['mahela jayawardene', 'mi']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The IPL Governing Council had originally earmarked an increase from 74 matches to a larger tally for 2026 and 2027, followed by a full ten-team double round-robin from 2028 onward. When the 2026 fixtures were released in March, the 74-match slate remained unchanged. State the deferred match count for 2026–2027 and the full double round-robin total projected for 2028.',
    a: ['84 matches', '74 matches retained', '94 matches from 2028', 'full double round robin'],
    fact: '84 matches had been planned for 2026–2027, and 94 matches (90 league + 4 playoffs) are projected from 2028.',
    why: 'A full double round-robin across ten franchises requires 18 matches per team (90 league games plus four playoffs = 94 matches), a format last used in 2021 when the league had eight teams.',
    factCheck: 'Tight international scheduling around the February–March 2026 Men\'s T20 World Cup contributed to keeping the 2026 IPL at 74 games.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['84 matches had been planned for 2026–2027']
      },
      {
        label: 'ANSWER 2',
        answers: ['and 94 matches (90 league + 4 playoffs) are projected from 2028']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'By winning the 2026 final in Ahmedabad, a franchise that had endured an 18-season wait for its first trophy became only the third team in IPL history to successfully defend its crown—joining Chennai Super Kings (2010–11) and Mumbai Indians (2019–20). Name the champion, the beaten finalist, and the winning margin.',
    a: ['royal challengers bengaluru', 'gujarat titans', 'won by 5 wickets', 'second title'],
    fact: 'Royal Challengers Bengaluru defeated Gujarat Titans by 5 wickets.',
    why: 'Playing in their fifth overall IPL final on 31 May 2026, RCB chased down Gujarat Titans\' 155/8 to reach 161/5 in 18 overs, securing back-to-back titles in 2025 and 2026.',
    factCheck: 'Both finalists had won their maiden IPL trophies at Narendra Modi Stadium—Gujarat in 2022 and RCB in 2025.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'When the 2026 men\'s trophy was lifted on 31 May, one organisation became the first franchise in Indian cricket history to capture both the IPL and the Women\'s Premier League (WPL) championships in the same calendar year. Identify the franchise.',
    a: ['royal challengers bengaluru', '2026', 'ipl and wpl same year', 'first franchise'],
    fact: 'Royal Challengers Bengaluru.',
    why: 'Having won the 2026 WPL title earlier in the year, RCB\'s men\'s team completed the unprecedented double by defeating Gujarat Titans in the 2026 IPL final.',
    factCheck: 'Launched in 2023, the WPL had seen Mumbai Indians (2023, 2025) and RCB (2024, 2026) win titles, making RCB\'s 2026 sweep the first simultaneous men\'s-and-women\'s double.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Across the 13 venues of the 2026 league phase, a central Indian stadium that last hosted matches for Delhi until 2016 returned to stage two home fixtures for the defending champions, while Mullanpur and Guwahati remained secondary bases for Punjab and Rajasthan respectively. Which coastal Andhra venue—previously used by Delhi Capitals—was dropped from the 2026 roster?',
    a: ['visakhapatnam', 'vizag'],
    fact: 'Visakhapatnam (ACA–VDCA Cricket Stadium).',
    why: 'Shaheed Veer Narayan Singh Stadium in Raipur hosted two Royal Challengers Bengaluru matches in 2026, while Visakhapatnam was omitted from Delhi Capitals\' home itinerary.',
    factCheck: 'Mullanpur also hosted the Eliminator and Qualifier 2 in 2026, cementing its status as a regular postseason venue.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Winner of the 2015 Emerging Player award, this Mumbai middle-order batter became the youngest captain in Delhi franchise history in 2018, led Delhi Capitals to their maiden final in 2020, captained Kolkata Knight Riders to the 2024 championship, and—after a ₹26.75 crore auction move—guided Punjab Kings to the 2025 final. Identify him.',
    a: ['shreyas iyer', 's iyer'],
    fact: 'Shreyas Iyer.',
    why: 'Shreyas Iyer is the only captain in IPL history to lead three different franchises into an IPL final: Delhi Capitals (2020), Kolkata Knight Riders (2024), and Punjab Kings (2025).',
    factCheck: 'Iyer scored 604 runs at a strike rate of 175.10 during Punjab\'s 2025 runner-up campaign and was appointed India\'s T20I captain in June 2026.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Opening alongside Matthew Hayden for Chennai Super Kings (2008–2010) without keeping wicket, this Ahmedabad-born left-hander went on to captain Kochi Tuskers Kerala midway through 2011, represent Deccan Chargers (2012), Sunrisers Hyderabad (2013), Mumbai Indians (2015–2017), and enjoy two spells with Royal Challengers Bangalore (2014, 2018–2020) before joining Gujarat Titans\' coaching staff. Name him.',
    a: ['parthiv patel', 'parthiv'],
    fact: 'Parthiv Patel.',
    why: 'Parthiv Patel replaced Mahela Jayawardene as Kochi Tuskers Kerala captain during the franchise\'s sole IPL season in 2011 and won IPL titles with both Chennai Super Kings (2010) and Mumbai Indians (2015, 2017).',
    factCheck: 'At age 17 years and 152 days in 2002, Parthiv had also become the youngest wicketkeeper to appear in Test cricket.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Turning out for Kolkata Knight Riders (2008–2010), Chennai Super Kings (2011–2013), Kings XI Punjab (2014–2017), Sunrisers Hyderabad (2018–2021), and Gujarat Titans (2022–2024) before retiring in 2025, this Bengal wicketkeeper-batter became the first player to score a century in an IPL final—making 115* off 55 balls in a losing cause in 2014. Name him.',
    a: ['wriddhiman saha', 'saha'],
    fact: 'Wriddhiman Saha.',
    why: 'Wriddhiman Saha\'s 115* against Kolkata Knight Riders in the 2014 final at Bengaluru was the first hundred in an IPL title decider, though KKR chased down 200 to win by three wickets.',
    factCheck: 'Saha later won an IPL title as a key opener for Gujarat Titans in their debut 2022 championship season.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Winner of the 2020 Orange Cap with 670 runs in the UAE, this Karnataka wicketkeeper-batter followed up with 626 runs in 2021 and 616 runs in 2022, and has captained Punjab Kings, Lucknow Super Giants, and Delhi Capitals—striking an unbeaten 152 for Delhi in 2026. Identify him.',
    a: ['kl rahul', 'rahul'],
    fact: 'KL Rahul.',
    why: 'KL Rahul captained Punjab Kings (2020–2021), Lucknow Super Giants (2022–2024), and Delhi Capitals (2026), setting the all-time record for the highest IPL score by an Indian (152*) in April 2026.',
    factCheck: 'He was drafted by Lucknow Super Giants for ₹17 crore ahead of their inaugural 2022 campaign before moving to Delhi Capitals at the Jeddah mega auction.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Scoring 316 runs (including an unbeaten 103) and claiming 20 wickets in 14 matches, an English all-rounder won the 2017 Most Valuable Player award with 279 points—playing for a Pune franchise in its second and final season before its scheduled exit from the league. Identify the player and the franchise.',
    a: ['ben stokes rising pune supergiant'],
    fact: 'Ben Stokes, representing Rising Pune Supergiant.',
    why: 'Bought for a then-record ₹14.5 crore ahead of the 2017 season, Ben Stokes powered Rising Pune Supergiant to the 2017 final before departing for international duty ahead of the playoffs.',
    factCheck: 'Rising Pune Supergiant and Gujarat Lions operated for two seasons (2016–2017) during the suspensions of Chennai Super Kings and Rajasthan Royals.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After losing three finals in 2009, 2011, and 2016, a founding franchise finally claimed its maiden IPL title on 3 June 2025 in a rescheduled final—posting 190/9 and surviving an unbeaten 30-ball 61 from Shashank Singh to win by six runs. Identify the champion franchise, the defeated finalist, and the Player of the Match.',
    a: ['royal challengers bengaluru punjab kings krunal pandya'],
    fact: 'Royal Challengers Bengaluru defeated Punjab Kings, with Krunal Pandya named Player of the Match.',
    why: 'Krunal Pandya\'s 2/17 in four overs sealed RCB\'s six-run win at Narendra Modi Stadium, making him the first player to win Player of the Match in two IPL finals.',
    factCheck: 'The final drew an official stadium attendance of 91,419 and a record television audience exceeding 169 million viewers.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Twelve months after lifting their maiden trophy at Narendra Modi Stadium, the defending champions returned to the exact same venue on 31 May 2026, chased down 155/8 in 18 overs with an Impact Player opening the batting, and became the first organisation to win both the IPL and WPL titles in the same calendar year. Identify the champion, the runner-up, and the final\'s Player of the Match.',
    a: ['royal challengers bengaluru gujarat titans virat kohli'],
    fact: 'Royal Challengers Bengaluru defeated Gujarat Titans, with Virat Kohli named Player of the Match.',
    why: 'Virat Kohli\'s 75* off 42 balls and a 62-run opening stand with Impact Player Venkatesh Iyer (32 off 16) delivered RCB\'s second consecutive IPL championship.',
    factCheck: 'This was Virat Kohli\'s first career Player of the Match award in an IPL final across five final appearances.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Across the 2025 and 2026 seasons that yielded Royal Challengers Bengaluru\'s first two championships, one Madhya Pradesh batter captained the side, a former Zimbabwe skipper served as head coach, and a wicketkeeper-batter stood in as captain once in each season (against SRH in 2025 and PBKS in 2026). Identify the captain, head coach, and stand-in skipper.',
    a: ['captain: rajat patidar head coach: andy flower stand-in captain: jitesh sharma', 'rajat patidar head', 'andy flower stand', 'jitesh sharma'],
    fact: 'Captain: Rajat Patidar Head coach: Andy Flower Stand-in captain: Jitesh Sharma.',
    why: 'Appointed head coach ahead of 2024, Andy Flower paired with captain Rajat Patidar to guide RCB to consecutive championships in 2025 and 2026.',
    factCheck: 'Former RCB wicketkeeper Dinesh Karthik served as the franchise\'s batting coach and mentor during both title-winning campaigns.',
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
    q: 'Purchased in January 2008 by Vijay Mallya for US$111.6 million—second only to Reliance Industries\' $111.9 million bid for Mumbai—this founding franchise altered the English spelling of its home city and unveiled a refreshed lion-and-crown crest just one year before ending its trophy drought. State the old name, the new name, and the year the change took effect.',
    a: ['royal challengers bangalore royal challengers bengaluru 2024'],
    fact: 'Royal Challengers Bangalore became Royal Challengers Bengaluru ahead of the 2024 season.',
    why: 'Announced at the RCB Unbox event in March 2024, the name change aligned the franchise with the official spelling of Karnataka\'s capital city.',
    factCheck: 'Rahul Dravid served as the franchise\'s designated icon player in the inaugural 2008 season.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Following their back-to-back championships, Royal Challengers Bengaluru were sold in 2026 for an IPL-record US$1.78 billion, ending the era of United Spirits (controlled by British drinks giant Diageo since 2013). The winning three-way consortium combined an Indian conglomerate, a major Indian media house, and an American private-equity firm. Name all three consortium members and the outgoing corporate owner.',
    a: ['consortium member 1: aditya birla group consortium member 2: the times group consortium member 3: blackstone outgoing owner: united spirits (diageo)', 'consortium', 'aditya birla group consortium', 'the times group consortium', 'blackstone outgoing', 'united spirits', 'diageo'],
    fact: 'Consortium member 1: Aditya Birla Group Consortium member 2: The Times Group Consortium member 3: Blackstone Outgoing owner: United Spirits (Diageo).',
    why: 'The $1.78 billion acquisition in 2026 surpassed the $1.65 billion valuation of Rajasthan Royals earlier the same year to set a new benchmark for IPL franchise valuations.',
    factCheck: 'Diageo had taken full operational control of United Spirits following Vijay Mallya\'s resignation as chairman in February 2016.',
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
        label: 'Outgoing owner',
        answers: ['united spirits (diageo)']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Only one cricketer has won Player of the Match in two IPL finals—doing so eight years apart while representing two different franchises (first defending 129 in Hyderabad, and later defending 190 in Ahmedabad). Identify the player, both franchises, and both final years.',
    a: ['player: krunal pandya first franchise & year: mumbai indians (2017) second franchise & year: royal challengers bengaluru (2025)', 'mumbai indians', 'royal challengers bengaluru', 'krunal pandya first', 'second'],
    fact: 'Player: Krunal Pandya First franchise & year: Mumbai Indians (2017) Second franchise & year: Royal Challengers Bengaluru (2025).',
    why: 'Krunal Pandya\'s 47 off 38 balls in 2017 and 2/17 in four overs in 2025 made him the sole multi-time Player of the Match in IPL final history.',
    factCheck: 'Across the 17 IPL finals from 2008 through 2024, every single decider had produced a unique Player of the Match winner.',
    parts: [
      {
        label: 'Player',
        answers: ['krunal pandya']
      },
      {
        label: 'First franchise & year',
        answers: ['mumbai indians (2017)', 'mumbai indians']
      },
      {
        label: 'Second franchise & year',
        answers: ['royal challengers bengaluru (2025)', 'royal challengers bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2025, a five-time champion franchise finished 10th for the first time in IPL history—ending on eight points (4 wins, 10 losses) and losing out to Rajasthan Royals on net run rate (−0.647 vs −0.549) after its appointed skipper withdrew five games into the season. Name the franchise, its head coach, the withdrawing captain, and his mid-season replacement.',
    a: ['chennai super kings stephen fleming ruturaj gaikwad ms dhoni'],
    fact: 'Chennai Super Kings; head coach Stephen Fleming; withdrawing captain Ruturaj Gaikwad; replacement captain MS Dhoni.',
    why: 'Despite MS Dhoni returning as skipper at age 43 and CSK winning the 2025 Fair Play Award, the franchise suffered its lowest league finish in 18 seasons.',
    factCheck: 'Prior to 2025, CSK\'s lowest league finish had been ninth in the ten-team 2022 edition.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['chennai super kings']
      },
      {
        label: 'ANSWER 2',
        answers: ['head coach stephen fleming']
      },
      {
        label: 'ANSWER 3',
        answers: ['withdrawing captain ruturaj gaikwad', 'ruturaj gaikwad']
      },
      {
        label: 'ANSWER 4',
        answers: ['replacement captain ms dhoni', 'ms dhoni']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Rebounding from their 2025 wooden spoon, Chennai Super Kings entered 2026 under head coach Stephen Fleming and restored captain Ruturaj Gaikwad, retaining Shivam Dube (₹12 crore), Afghan spinner Noor Ahmad (₹10 crore), Dewald Brevis (₹2.2 crore), and MS Dhoni (₹4 crore) alongside a marquee wicketkeeper-batter acquired via trade from Rajasthan. Name that traded keeper.',
    a: ['sanju samson', 'samson'],
    fact: 'Sanju Samson.',
    why: 'Acquired for ₹18 crore on 13 November 2025 in exchange for Ravindra Jadeja and Sam Curran, Sanju Samson anchored CSK\'s top order in 2026.',
    factCheck: 'CSK retained 16 players overall ahead of the December 2025 mini-auction in Abu Dhabi.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Finishing top of the 2025 league table on 19 points (NRR +0.372), a northern franchise lost Qualifier 1 to Royal Challengers Bengaluru, defeated Mumbai Indians in Qualifier 2 behind Shreyas Iyer\'s 87*, and reached its first IPL final since 2014—only to lose by six runs in Ahmedabad. Identify the runner-up franchise.',
    a: ['punjab kings', 'pbks'],
    fact: 'Punjab Kings.',
    why: 'Coached by Ricky Ponting and captained by ₹26.75 crore signing Shreyas Iyer, Punjab Kings reached their second overall IPL final (after 2014 as Kings XI Punjab).',
    factCheck: 'Punjab Kings remain one of only three founding franchises (alongside Delhi Capitals and Lucknow Super Giants among current teams) yet to win an IPL title.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'One Indian batter holds the unique distinction of captaining three different franchises into an IPL final—losing in Dubai in 2020, winning the title in Chennai in 2024, and falling six runs short in Ahmedabad in 2025. Identify the captain and all three franchises in chronological order.',
    a: ['captain: shreyas iyer 2020 finalist: delhi capitals 2024 champion: kolkata knight riders 2025 finalist: punjab kings', 'shreyas iyer', 'kolkata knight riders', 'delhi capitals', 'punjab kings'],
    fact: 'Captain: Shreyas Iyer 2020 finalist: Delhi Capitals 2024 champion: Kolkata Knight Riders 2025 finalist: Punjab Kings.',
    why: 'Having become the first captain to lead two different teams to an IPL final in 2024, Shreyas Iyer extended his own record to three franchises in 2025.',
    factCheck: 'No other captain in IPL history has even led two different franchises to a championship title; Iyer came within six runs of doing so in 2025.',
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
        label: '2024 champion',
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
    q: 'Opened in 2024 as Punjab Kings\' new home stadium roughly 15 km from Mohali\'s traditional PCA ground, this venue hosted Qualifier 1 and the Eliminator in 2025 before staging the Eliminator and Qualifier 2 in 2026. Name the stadium and its locality.',
    a: ['maharaja yadavindra singh stadium mullanpur', 'mullanpur'],
    fact: 'Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur (New Chandigarh).',
    why: 'Following the May 2025 schedule revision, Mullanpur replaced Hyderabad as host of Qualifier 1 and the Eliminator, and returned in May 2026 to host two more knockout fixtures.',
    factCheck: 'In 2025, Mullanpur witnessed RCB bowl out Punjab Kings for 101 in Qualifier 1 and Mumbai Indians post 228/5 in the Eliminator.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Finishing second on the 2026 league table on 18 points (NRR +0.695), losing Qualifier 1 by 92 runs, rebounding to defeat Rajasthan Royals in Qualifier 2 behind skipper Shubman Gill\'s 104, and then losing the final by five wickets in Ahmedabad, this franchise also housed 2026 Purple Cap winner Kagiso Rabada (29 wickets). Identify the franchise and its head coach.',
    a: ['gujarat titans ashish nehra'],
    fact: 'Gujarat Titans, coached by Ashish Nehra.',
    why: 'Guided by captain Shubman Gill and head coach Ashish Nehra, Gujarat Titans reached their third IPL final in five seasons in 2026.',
    factCheck: 'Gujarat Titans have reached the final in every even-numbered year since their debut: 2022 (champions), 2024 (8th—actually missed playoffs in 2024), and 2026 (runners-up), plus 2023 (runners-up).'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Finishing third on 18 points in the 2025 league phase, Gujarat Titans were eliminated on 30 May at Mullanpur when fourth-placed Mumbai Indians piled up 228/5 (behind Rohit Sharma\'s 81) and held off Sai Sudharsan\'s 80 to win by 20 runs. Who captained Gujarat Titans in that Eliminator?',
    a: ['shubman gill', 'gill'],
    fact: 'Shubman Gill.',
    why: 'Shubman Gill, who assumed the Gujarat Titans captaincy in 2024 after Hardik Pandya\'s trade to Mumbai Indians, saw his side exit in the 2025 Eliminator despite housing both Orange Cap winner Sai Sudharsan and Purple Cap winner Prasidh Krishna.',
    factCheck: '(Note: Corrected venue from Narendra Modi Stadium in original prompt to Mullanpur on 30 May 2025 to match the official rescheduled playoff calendar).'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2025, Gujarat Titans became one of the rare franchises in IPL history to house both the Orange Cap winner (759 runs) and the Purple Cap winner (25 wickets) in the exact same campaign—yet still missed the final after exiting in the Eliminator. Name both cap winners.',
    a: ['sai sudharsan prasidh krishna'],
    fact: 'Sai Sudharsan (Orange Cap) and Prasidh Krishna (Purple Cap).',
    why: 'Retained for ₹8.5 crore, Sai Sudharsan topped the 2025 batting charts, while ₹10.75 crore auction acquisition Prasidh Krishna led all bowlers with 25 scalps before GT lost the Eliminator to Mumbai Indians.',
    factCheck: 'Gujarat Titans\' 2025 squad also produced the season\'s Most Dot Balls winner in Mohammed Siraj.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['sai sudharsan']
      },
      {
        label: 'ANSWER 2',
        answers: ['prasidh krishna']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After seven seasons spearheading Royal Challengers Bengaluru\'s new-ball attack (2018–2024), this Hyderabad fast bowler moved to Gujarat Titans for ₹12.25 crore at the Jeddah mega auction and won the IPL\'s Most Dot Balls prize in both 2025 and 2026—also dismissing Impact opener Venkatesh Iyer in the 2026 final. Name him.',
    a: ['mohammed siraj', 'siraj'],
    fact: 'Mohammed Siraj.',
    why: 'Mohammed Siraj became a fixture of Gujarat Titans\' powerplay attack across 2025 and 2026, earning consecutive Most Dot Balls trophies.',
    factCheck: 'Siraj\'s dismissal of Venkatesh Iyer broke a threatening 62-run opening stand in the 2026 title decider in Ahmedabad.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Five-time champions between 2013 and 2020, Mumbai Indians endured a trophy drought stretching past 2025 and 2026—finishing fourth on 16 points (NRR +1.142) with a Qualifier 2 exit in 2025, before slumping to ninth on eight points in 2026 despite opening the campaign with a 221-run chase against KKR. Name the head coach who returned to their dugout in 2025.',
    a: ['mahela jayawardene', 'jayawardene'],
    fact: 'Mahela Jayawardene.',
    why: 'Having previously guided Mumbai Indians to three IPL titles (2017, 2019, 2020), Mahela Jayawardene returned as head coach ahead of the 2025 season, replacing Mark Boucher.',
    factCheck: 'Mumbai Indians\' ninth-place finish in 2026 (tied on eight points with 10th-placed LSG, ahead on NRR −0.584 vs −0.740) was their lowest since finishing 10th in 2024.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'From 2013 through 2025—a span in which they won five championships—Mumbai Indians famously lost their opening fixture of every single IPL season. On 29 March 2026 at Wankhede Stadium, they finally snapped that 13-match opening-game losing streak by chasing down 221 against Kolkata Knight Riders in their 300th overall T20 match. Who top-scored with 81 in that chase?',
    a: ['ryan rickelton', 'rickelton'],
    fact: 'Ryan Rickelton.',
    why: 'South African wicketkeeper-batter Ryan Rickelton\'s 81 paired with Shardul Thakur\'s 3/39 to seal Mumbai\'s first opening-match victory since 2012.',
    factCheck: 'Mumbai Indians\' last opening-fixture win prior to 2026 had come against Chennai Super Kings in April 2012.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In Match 31 of the 2026 season on 20 April at Narendra Modi Stadium, a left-handed middle-order batter struck his maiden IPL century (101* off 45 balls) to lift Mumbai Indians to 199/5, before a young left-arm pacer returned 4/24 to dismiss Gujarat Titans for exactly 100. Name both the centurion and the four-wicket bowler.',
    a: ['tilak varma ashwani kumar'],
    fact: 'Tilak Varma and Ashwani Kumar.',
    why: 'The 99-run margin was one of Mumbai Indians\' largest away victories in IPL history and stood out as a high point in an otherwise difficult 2026 campaign.',
    factCheck: 'In the same match, Hardik Pandya crossed 2,000 career IPL runs for Mumbai Indians.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['tilak varma']
      },
      {
        label: 'ANSWER 2',
        answers: ['ashwani kumar']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After winning their third IPL championship in 2024 under Shreyas Iyer and mentor Gautam Gambhir, Kolkata Knight Riders failed to reach the playoffs in either of the next two seasons—finishing eighth on 12 points in 2025 and seventh on 13 points in 2026. Identify their head coach in 2025, their captain across 2025–2026, and the Australian all-rounder they signed for ₹25.20 crore ahead of 2026.',
    a: ['head coach (2025): chandrakant pandit captain (2025–2026): ajinkya rahane ₹25', 'cameron green', 'head', 'chandrakant pandit captain', 'ajinkya rahane'],
    fact: 'Head coach (2025): Chandrakant Pandit Captain (2025–2026): Ajinkya Rahane ₹25.',
    why: 'With Gautam Gambhir departing to coach India and Shreyas Iyer bought by Punjab Kings for ₹26.75 crore, KKR appointed Ajinkya Rahane captain and spent a record ₹25.20 crore on Cameron Green in Abu Dhabi.',
    factCheck: 'Despite missing the playoffs in 2026, KKR claimed both the Catch of the Season (Manish Pandey) and Best Pitch (Eden Gardens) awards.',
    parts: [
      {
        label: 'Head coach (2025)',
        answers: ['chandrakant pandit']
      },
      {
        label: 'Captain (2025–2026)',
        answers: ['ajinkya rahane']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'On 16 May 2026, Kolkata Knight Riders became only the second franchise in IPL history—after Mumbai Indians at Wankhede Stadium—to play 100 IPL matches at a single home venue, celebrating with a 247/2 total and a 29-run victory over Gujarat Titans. Which overseas KKR icon celebrated his 200th IPL appearance in that very same game?',
    a: ['sunil narine', 'narine'],
    fact: 'Sunil Narine.',
    why: 'Sunil Narine took 2/29 to earn Player of the Match on his 200th IPL outing—all played for Kolkata Knight Riders since his 2012 debut—becoming the first overseas cricketer to reach the 200-match milestone.',
    factCheck: 'Narine is one of the very few overseas players in league history to spend 15 consecutive seasons with a single IPL franchise.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Ahead of the December 2025 mini-auction, Kolkata Knight Riders lost a key architect of their 2014 and 2024 title triumphs when a 37-year-old Jamaican all-rounder announced his retirement from the IPL on 30 November 2025—having been retained for ₹12 crore a year earlier. Name him and state how many IPL MVP trophies he won during his KKR career.',
    a: ['andre russell two', 'andre russell 2'],
    fact: 'Andre Russell; he won two IPL MVP trophies (2015 and 2019).',
    why: 'Andre Russell\'s retirement closed a 12-season association with KKR (2014–2025) in which he won two titles and became synonymous with death-overs power-hitting.',
    factCheck: 'Russell\'s departure left KKR with the largest auction war chest entering the December 2025 Abu Dhabi mini-auction, which they used to sign Cameron Green for ₹25.20 crore.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['andre russell']
      },
      {
        label: 'ANSWER 2',
        answers: ['he won two ipl mvp trophies']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'At the November 2024 mega auction in Jeddah, Kolkata Knight Riders stunned observers by paying ₹23.75 crore to buy back a Madhya Pradesh batting all-rounder—making him the fourth-most expensive player in IPL history at the time—only to release him ahead of the 2026 auction, where Royal Challengers Bengaluru signed him and used him as an Impact Player opener in the 2026 final. Identify the player and the two franchises.',
    a: ['player: venkatesh iyer franchise that paid ₹23', 'royal challengers bengaluru', 'kolkata knight riders', 'venkatesh iyer franchise', 'kolkata knight riders franchise'],
    fact: 'Player: Venkatesh Iyer Franchise that paid ₹23.',
    why: 'After an underwhelming 2025 campaign with KKR, Venkatesh Iyer joined RCB for 2026 and scored a vital 32 off 16 balls in a 62-run opening partnership with Virat Kohli in the Ahmedabad final.',
    factCheck: 'Iyer had first broken into the IPL with KKR in 2021, helping them reach that year\'s final in Dubai.',
    parts: [
      {
        label: 'Player',
        answers: ['venkatesh iyer']
      },
      {
        label: 'Franchise he won the title with (2026)',
        answers: ['royal challengers bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Coached by Daniel Vettori and captained by Pat Cummins, Sunrisers Hyderabad followed a sixth-place finish (13 points) in 2025 by tying for first on 18 points in 2026—only to drop to third on net run rate (+0.524 behind RCB\'s +0.783 and GT\'s +0.695) and lose the Eliminator to Rajasthan Royals by 47 runs. Who deputised as SRH captain for their first seven games of 2026?',
    a: ['ishan kishan', 'kishan'],
    fact: 'Ishan Kishan.',
    why: 'With Pat Cummins unavailable for the opening half of the 2026 campaign, wicketkeeper-batter Ishan Kishan captained Sunrisers Hyderabad across their first seven matches.',
    factCheck: 'SRH\'s 2025 campaign also featured Sri Lankan all-rounder Kamindu Mendis winning the Catch of the Season award.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'On 25 April 2026 at the Sawai Mansingh Stadium, Sunrisers Hyderabad chased down Rajasthan Royals\' 228/6 in 18.3 overs to win by five wickets—spoiling Vaibhav Sooryavanshi\'s 103 off 37 balls. Which SRH batter won Player of the Match for his 74 off 31 deliveries while captaining the side?',
    a: ['ishan kishan', 'kishan'],
    fact: 'Ishan Kishan.',
    why: 'Leading SRH during Pat Cummins\' absence, Ishan Kishan\'s 31-ball 74 anchored a 229-run chase—one of the highest successful run chases in Jaipur\'s IPL history.',
    factCheck: 'Just over a month later, Rajasthan Royals avenged that defeat by knocking SRH out in the 2026 Eliminator at Mullanpur.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In both 2025 and 2026, one founding franchise finished fifth on the league table with 15 points—missing the playoffs by a single point behind Mumbai Indians (16) in 2025 and Rajasthan Royals (16) in 2026. Name the franchise and the all-rounder who captained them across both seasons.',
    a: ['delhi capitals axar patel'],
    fact: 'Delhi Capitals, captained by Axar Patel.',
    why: 'Coached by Hemang Badani, Delhi Capitals finished on 15 points in consecutive seasons (7 wins, 6 losses, 1 no-result in 2025; 7 wins, 7 losses, 1 no-result—actually 7 wins, 6 losses, 1 NR = 15 points in both), narrowly missing postseason qualification twice.',
    factCheck: 'In June 2026, Delhi Capitals traded left-arm wrist-spinner Kuldeep Yadav to LSG to bring Rishabh Pant back to the franchise.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Ahead of the November 2024 mega auction, Delhi Capitals released Rishabh Pant and retained four players: an Indian spin-bowling all-rounder at ₹16.5 crore who became captain, a left-arm wrist-spinner at ₹13.25 crore, a South African middle-order finisher at ₹10 crore, and an uncapped Bengal wicketkeeper-batter at ₹4 crore. Name all four retained players.',
    a: ['axar patel (₹16', 'axar patel', 'kuldeep yadav', 'tristan stubbs', 'abishek porel'],
    fact: 'Axar Patel (₹16.',
    why: 'Spending ₹43.75 crore on this four-player core left Delhi Capitals with ₹76.25 crore to sign KL Rahul (₹14 crore), Mitchell Starc (₹11.75 crore), and Faf du Plessis in Jeddah.',
    factCheck: 'Tristan Stubbs went on to help finish Delhi\'s Super Over victory against Rajasthan Royals on 16 April 2025 alongside KL Rahul.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After slumping to ninth place on eight points in 2025 under head coach Rahul Dravid, Rajasthan Royals rebounded in 2026 to finish fourth on 16 points, defeat Sunrisers Hyderabad by 47 runs in the Eliminator, and fall to Gujarat Titans in Qualifier 2—powered by a 15-year-old opener who won five major season awards. Name the franchise\'s full-time captain in 2026.',
    a: ['riyan parag', 'parag'],
    fact: 'Riyan Parag.',
    why: 'After deputising as captain during Sanju Samson\'s injury absences in 2025, Riyan Parag was appointed full-time skipper of Rajasthan Royals for 2026 following Samson\'s trade to Chennai Super Kings.',
    factCheck: 'During the 2026 campaign, Yashasvi Jaiswal stood in as Rajasthan Royals captain for one match against Gujarat Titans when Parag was unavailable.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After qualifying for the playoffs in each of their first three IPL seasons (2022–2024), Lucknow Super Giants missed the top four in both 2025 (seventh place, 12 points) and 2026 (10th place, 8 points, NRR −0.740)—leading to a June 2026 trade that sent their ₹27 crore captain back to Delhi Capitals. Name LSG\'s head coach during this period.',
    a: ['justin langer', 'langer'],
    fact: 'Justin Langer.',
    why: 'Appointed ahead of the 2024 season to succeed Andy Flower, Justin Langer oversaw LSG through the 2025 and 2026 campaigns as Rishabh Pant captained the franchise.',
    factCheck: 'LSG\'s 2025 campaign did yield one individual honour: Nicholas Pooran won the Maximum Sixes award with 40 sixes.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'In 2026, two founding IPL franchises changed hands in landmark billion-dollar transactions: first, Rajasthan Royals were acquired by a consortium led by US private-equity firm RedBird Capital Partners (backed by the Tisch family and other investors) for US$1.65 billion, ending Emerging Media\'s majority era—only for Royal Challengers Bengaluru to set an even higher benchmark soon after. What price did RCB fetch?',
    a: ['1.78 billion', 'us$1.78 billion', '$1.78 billion'],
    fact: 'US$1.',
    why: 'Coming off back-to-back titles in 2025 and 2026, RCB\'s sale from United Spirits (Diageo) to the Aditya Birla Group–Times Group–Blackstone consortium for $1.78 billion eclipsed Rajasthan Royals\' $1.65 billion valuation.',
    factCheck: 'In January 2008, Rajasthan Royals had originally been purchased by Manoj Badale\'s Emerging Media consortium for US$67 million—the lowest franchise bid at the inaugural auction.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Awarded annually based on cumulative umpire ratings across all league matches, the IPL Team Fair Play trophy went to a wooden-spoon side in 2025 (despite winning only four matches) and to a fifth-place finisher in 2026 (who missed the playoffs by one point). Name both Fair Play winning franchises.',
    a: ['chennai super kings punjab kings', 'csk pbks'],
    fact: 'Chennai Super Kings (2025) and Punjab Kings (2026).',
    why: 'Chennai Super Kings won their seventh Fair Play Award in 2025 despite finishing 10th, while Punjab Kings claimed the 2026 Fair Play prize after finishing fifth on 15 points.',
    factCheck: 'Sunrisers Hyderabad had won the Fair Play Award in 2024 before CSK and PBKS claimed the 2025 and 2026 editions.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['chennai super kings']
      },
      {
        label: 'ANSWER 2',
        answers: ['punjab kings']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'By defeating Gujarat Titans in the IPL final on 31 May 2026 after winning the Women\'s Premier League (WPL) title earlier in the year, Royal Challengers Bengaluru became the first franchise to hold both trophies in the same calendar year. Which Australian all-rounder captained RCB to their WPL titles in 2024 and 2026—or wait: who actually captained RCB Women to their WPL championships?',
    a: ['smriti mandhana (captaining rcb women to both the 2024 and 2026 wpl titles)', 'rcb', 'smriti mandhana', 'women'],
    fact: 'Smriti Mandhana (captaining RCB Women to both the 2024 and 2026 WPL titles).',
    why: 'Led by Indian vice-captain Smriti Mandhana (with Ellyse Perry as their star overseas all-rounder), RCB Women won the WPL in 2024 and 2026, setting up the historic 2026 men\'s-and-women\'s double alongside Rajat Patidar\'s IPL-winning side.',
    factCheck: 'Between 2023 and 2026, only two organisations won WPL championships: Mumbai Indians (2023, 2025) and Royal Challengers Bengaluru (2024, 2026).'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Between March 2024 and May 2026, Royal Challengers Bengaluru captured four major franchise trophies across the WPL and IPL—ending an 18-season title drought across both competitions. List all four championship years across the two leagues.',
    a: ['wpl 2024 2026 ipl 2025 2026'],
    fact: 'WPL titles in 2024 and 2026; IPL titles in 2025 and 2026.',
    why: 'After failing to win a trophy in their first 16 IPL seasons (2008–2023) and inaugural WPL campaign (2023), RCB won four titles in 26 months under Smriti Mandhana (WPL) and Rajat Patidar (IPL).',
    factCheck: 'In 2026, RCB became the first franchise in Indian cricket to win both the WPL and IPL trophies in the same calendar year.',
    parts: [
      {
        label: 'ANSWER 1',
        answers: ['wpl titles in 2024']
      },
      {
        label: 'ANSWER 2',
        answers: ['2026; ipl titles in 2025']
      },
      {
        label: 'ANSWER 3',
        answers: ['2026']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Across an IPL career spanning 2008 to 2026, this Maharashtra batter represented Mumbai Indians, Rajasthan Royals, Rising Pune Supergiant, Delhi Capitals, Chennai Super Kings, and Kolkata Knight Riders—winning the 2023 championship with CSK and captaining KKR across 2025 and 2026 before retiring from all cricket in July 2026. Identify him.',
    a: ['ajinkya rahane', 'rahane'],
    fact: 'Ajinkya Rahane.',
    why: 'Ajinkya Rahane played his 200th IPL match in KKR\'s 2026 season opener against Mumbai Indians at Wankhede Stadium—against the very franchise where he had debuted in 2008.',
    factCheck: 'Rahane\'s most prolific IPL run came with Rajasthan Royals (2011–2015, 2018–2019), including a 560-run campaign in 2012.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'On 27 August 2025, at age 38, one of India\'s greatest off-spinners announced his retirement from the IPL after returning to his original home franchise Chennai Super Kings for the 2025 season—finishing with 187 IPL wickets across CSK, Rising Pune Supergiant, Punjab Kings, Delhi Capitals, and Rajasthan Royals. Name him.',
    a: ['ravichandran ashwin', 'r ashwin', 'ashwin'],
    fact: 'Ravichandran Ashwin.',
    why: 'Winner of back-to-back IPL titles with CSK in 2010 and 2011 and captain of Kings XI Punjab in 2018–2019, Ravichandran Ashwin retired ahead of the December 2025 auction in Abu Dhabi.',
    factCheck: 'In April 2022, Ashwin also became the first batter in IPL history to strategically \"retire out\" during a match (for Rajasthan Royals against LSG).'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Introduced as expansion teams ahead of the 2022 season—purchased by CVC Capital Partners (₹5,625 crore) and RPSG Group (₹7,090 crore) respectively—Gujarat Titans and Lucknow Super Giants experienced contrasting fortunes in 2026: one reached its third IPL final in five seasons, while the other finished 10th on eight points (NRR −0.740). State the head coach and captain of each franchise in 2026.',
    a: ['gujarat titans (2026 runners-up): head coach ashish nehra; captain shubman gill lucknow super giants (2026 10th place): head coach justin langer; captain rishabh pant', 'rishabh pant', 'shubman gill', 'ashish nehra', 'gujarat titans', 'lucknow super giants', 'head', 'shubman gill lucknow super giants', 'justin langer'],
    fact: 'Gujarat Titans (2026 runners-up): Head coach Ashish Nehra; captain Shubman Gill Lucknow Super Giants (2026 10th place): Head coach Justin Langer; captain Rishabh Pant.',
    why: 'While Gujarat Titans have reached the final in 2022, 2023, and 2026 under Ashish Nehra, LSG endured back-to-back playoff misses in 2025 and 2026 before trading Rishabh Pant back to Delhi Capitals in June 2026.',
    factCheck: 'RPSG Group had previously owned Rising Pune Supergiant during the 2016–2017 seasons before acquiring the Lucknow franchise in October 2021.',
    parts: [
      {
        label: 'Gujarat Titans (2026 runners-up)',
        answers: ['head coach ashish nehra; captain shubman gill', 'shubman gill', 'ashish nehra', 'gujarat titans']
      },
      {
        label: 'Lucknow Super Giants (2026 10th place)',
        answers: ['head coach justin langer; captain rishabh pant', 'rishabh pant', 'lucknow super giants']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'After retiring from international cricket in June 2025 at age 29 as the West Indies\' all-time leading T20I run-scorer—shortly after hitting 40 sixes for Lucknow Super Giants to win the 2025 IPL Maximum Sixes trophy—this Trinidadian left-hander blasted a 31-ball century in Major League Cricket in July 2026. Name him.',
    a: ['nicholas pooran', 'pooran'],
    fact: 'Nicholas Pooran.',
    why: 'Retained by LSG for ₹21 crore ahead of the 2025 mega auction, Nicholas Pooran remained one of T20 cricket\'s deadliest middle-order hitters across global franchise leagues.',
    factCheck: 'His 31-ball hundred in July 2026 trailed only Chris Gayle\'s 30-ball IPL century (2013) among the fastest hundreds in major franchise T20 leagues.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Royal Challengers Bengaluru\'s back-to-back championships in 2025 and 2026 followed three painful final defeats in 2009, 2011, and 2016. Identify the four captains who led RCB in those five finals (one captain led them in two finals).',
    a: ['2009 (runners-up vs deccan chargers): anil kumble 2011 (runners-up vs chennai super kings): daniel vettori 2016 (runners-up vs sunrisers hyderabad): virat kohli 2025 & 2026 (champions vs pbks and gt): rajat patidar', 'virat kohli', 'daniel vettori', 'anil kumble', 'chennai super kings', 'sunrisers hyderabad', 'pbks', 'gt', 'deccan chargers', 'rajat patidar'],
    fact: '2009 (runners-up vs Deccan Chargers): Anil Kumble 2011 (runners-up vs Chennai Super Kings): Daniel Vettori 2016 (runners-up vs Sunrisers Hyderabad): Virat Kohli 2025 & 2026 (champions vs PBKS and GT): Rajat Patidar.',
    why: 'After Kumble, Vettori, and Kohli fell short in 2009, 2011, and 2016, Rajat Patidar became the first captain to deliver an IPL trophy to Bengaluru in 2025 and defended it in 2026.',
    factCheck: 'Virat Kohli is the only cricketer to have played in all five of RCB\'s IPL finals across 18 years.',
    parts: [
      {
        label: '2009 (runners-up vs Deccan Chargers)',
        answers: ['anil kumble', 'deccan chargers']
      },
      {
        label: '2011 (runners-up vs Chennai Super Kings)',
        answers: ['daniel vettori', 'chennai super kings']
      },
      {
        label: '2016 (runners-up vs Sunrisers Hyderabad)',
        answers: ['virat kohli', 'sunrisers hyderabad']
      },
      {
        label: '2025 & 2026 (champions vs PBKS and GT)',
        answers: ['rajat patidar', 'pbks', 'gt']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Chennai Super Kings home ground; stadium and city.',
    a: ['stadium: m', 'chepauk', 'chidambaram', 'stadium', 'chidambaram stadium', 'city', 'chennai'],
    fact: 'Stadium: M.',
    why: 'CSK home Chepauk.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['m', 'chepauk', 'chidambaram']
      },
      {
        label: 'City',
        answers: ['chennai']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Mumbai Indians home ground; stadium and city.',
    a: ['stadium: wankhede stadium city: mumbai', 'wankhede', 'stadium', 'wankhede stadium city', 'mumbai'],
    fact: 'Stadium: Wankhede Stadium City: Mumbai.',
    why: 'MI home Wankhede.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['wankhede stadium', 'wankhede']
      },
      {
        label: 'City',
        answers: ['mumbai']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Kolkata Knight Riders home ground; stadium and city.',
    a: ['stadium: eden gardens city: kolkata', 'eden gardens', 'stadium', 'eden gardens city', 'kolkata'],
    fact: 'Stadium: Eden Gardens City: Kolkata.',
    why: 'KKR home Eden.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['eden gardens']
      },
      {
        label: 'City',
        answers: ['kolkata']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Royal Challengers Bengaluru home ground; stadium and city.',
    a: ['stadium: m', 'chinnaswamy', 'stadium', 'chinnaswamy stadium city', 'bengaluru'],
    fact: 'Stadium: M.',
    why: 'RCB home Chinnaswamy.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['m', 'chinnaswamy']
      },
      {
        label: 'City',
        answers: ['bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Sunrisers Hyderabad home ground; stadium and city.',
    a: ['stadium: rajiv gandhi international cricket stadium city: hyderabad', 'rajiv gandhi', 'stadium', 'rajiv gandhi international cricket stadium city', 'hyderabad'],
    fact: 'Stadium: Rajiv Gandhi International Cricket Stadium City: Hyderabad.',
    why: 'SRH home RGI.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['rajiv gandhi international cricket stadium', 'rajiv gandhi']
      },
      {
        label: 'City',
        answers: ['hyderabad']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Delhi Capitals home ground; stadium and city.',
    a: ['stadium: arun jaitley stadium (feroz shah kotla) city: delhi', 'feroz shah kotla', 'arun jaitley', 'stadium', 'arun jaitley stadium', 'city', 'delhi'],
    fact: 'Stadium: Arun Jaitley Stadium (Feroz Shah Kotla) City: Delhi.',
    why: 'DC home Arun Jaitley.',
    factCheck: 'Formerly Feroz Shah Kotla.',
    parts: [
      {
        label: 'Stadium',
        answers: ['arun jaitley stadium (feroz shah kotla)', 'feroz shah kotla', 'arun jaitley']
      },
      {
        label: 'City',
        answers: ['delhi']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Rajasthan Royals home ground; stadium and city.',
    a: ['stadium: sawai mansingh stadium city: jaipur', 'sawai mansingh', 'jaipur', 'stadium', 'sawai mansingh stadium city'],
    fact: 'Stadium: Sawai Mansingh Stadium City: Jaipur.',
    why: 'RR home Sawai Mansingh.',
    factCheck: 'Finals often neutral.',
    parts: [
      {
        label: 'Stadium',
        answers: ['sawai mansingh stadium', 'sawai mansingh']
      },
      {
        label: 'City',
        answers: ['jaipur']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Punjab Kings home ground; stadium and city.',
    a: ['stadium: pca stadium city: mohali', 'pca stadium', 'mohali', 'stadium', 'stadium city'],
    fact: 'Stadium: PCA Stadium City: Mohali.',
    why: 'PBKS home PCA Mohali; also Dharamshala.',
    factCheck: 'Renamed.',
    parts: [
      {
        label: 'Stadium',
        answers: ['pca stadium']
      },
      {
        label: 'City',
        answers: ['mohali']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Gujarat Titans home ground; stadium and city.',
    a: ['stadium: narendra modi stadium city: ahmedabad', 'narendra modi stadium', 'stadium', 'narendra modi stadium city', 'ahmedabad'],
    fact: 'Stadium: Narendra Modi Stadium City: Ahmedabad.',
    why: 'GT home NMS.',
    factCheck: 'Won title here 2022.',
    parts: [
      {
        label: 'Stadium',
        answers: ['narendra modi stadium']
      },
      {
        label: 'City',
        answers: ['ahmedabad']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Lucknow Super Giants home ground; stadium and city.',
    a: ['stadium: ekana cricket stadium city: lucknow', 'stadium', 'ekana cricket stadium city', 'lucknow'],
    fact: 'Stadium: Ekana Cricket Stadium City: Lucknow.',
    why: 'LSG home Ekana.',
    factCheck: 'Added 2022.',
    parts: [
      {
        label: 'Stadium',
        answers: ['ekana cricket stadium']
      },
      {
        label: 'City',
        answers: ['lucknow']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'The eight franchises in inaugural 2008.',
    a: ['teams: chennai super kings, delhi daredevils, kolkata knight riders, kings xi punjab, mumbai indians, rajasthan royals, royal challengers bangalore, deccan chargers', 'chennai super kings', 'mumbai indians', 'royal challengers bangalore', 'kolkata knight riders', 'rajasthan royals', 'delhi daredevils', 'kings xi punjab', 'deccan chargers', 'teams'],
    fact: 'Teams: Chennai Super Kings, Delhi Daredevils, Kolkata Knight Riders, Kings XI Punjab, Mumbai Indians, Rajasthan Royals, Royal Challengers Bangalore, Deccan Chargers.',
    why: '2008 eight teams.',
    factCheck: 'Names changed since.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Franchises no longer in IPL; list several.',
    a: ['defunct: deccan chargers, kochi tuskers kerala, pune warriors india, rising pune supergiant, gujarat lions', 'deccan chargers', 'kochi tuskers kerala', 'pune warriors india', 'rising pune supergiant', 'gujarat lions', 'defunct'],
    fact: 'Defunct: Deccan Chargers, Kochi Tuskers Kerala, Pune Warriors India, Rising Pune Supergiant, Gujarat Lions.',
    why: 'Verified.',
    factCheck: 'SRH replaced Deccan; Kochi terminated; Pune exited; RPS/GL 2016-17.'
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Franchise renamings; give old→new + year.',
    a: ['change 1: delhi daredevils → delhi capitals (2018) change 2: kings xi punjab → punjab kings (2021) change 3: royal challengers bangalore → royal challengers bengaluru (2024)', 'royal challengers bangalore', 'royal challengers bengaluru', 'delhi capitals', 'delhi daredevils', 'kings xi punjab', 'punjab kings', 'change', 'kings', 'punjab'],
    fact: 'Change 1: Delhi Daredevils → Delhi Capitals (2018) Change 2: Kings XI Punjab → Punjab Kings (2021) Change 3: Royal Challengers Bangalore → Royal Challengers Bengaluru (2024).',
    why: 'Verified.',
    factCheck: 'Identities retained.',
    parts: [
      {
        label: 'Change 1',
        answers: ['delhi daredevils → delhi capitals (2018)', 'delhi capitals', 'delhi daredevils']
      },
      {
        label: 'Change 2',
        answers: ['kings xi punjab → punjab kings (2021)', 'kings xi punjab', 'punjab kings']
      },
      {
        label: 'Change 3',
        answers: ['royal challengers bangalore → royal challengers bengaluru (2024)', 'royal challengers bangalore', 'royal challengers bengaluru']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Sunrisers Hyderabad succeeded Deccan Chargers.',
    a: ['predecessor: deccan chargers replacement: sunrisers hyderabad year: 2013 title: srh won 2016', 'sunrisers hyderabad', 'srh', 'deccan chargers', 'predecessor', 'deccan chargers replacement', 'sunrisers hyderabad year', 'title'],
    fact: 'Predecessor: Deccan Chargers Replacement: Sunrisers Hyderabad Year: 2013 Title: SRH won 2016.',
    why: 'DC ceased 2012; SRH 2013; title 2016.',
    factCheck: 'Rohit started with DC.',
    parts: [
      {
        label: 'Predecessor',
        answers: ['deccan chargers']
      },
      {
        label: 'Replacement',
        answers: ['sunrisers hyderabad']
      },
      {
        label: 'Year',
        answers: ['2013']
      },
      {
        label: 'Title',
        answers: ['srh won 2016', 'srh']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Kochi Tuskers Kerala, 2011.',
    a: ['team: kochi tuskers kerala season: 2011 fate: terminated for contractual breach', 'kochi tuskers kerala', 'kochi tuskers kerala season', 'fate', 'terminated'],
    fact: 'Team: Kochi Tuskers Kerala Season: 2011 Fate: Terminated for contractual breach.',
    why: 'One season; BCCI terminated.',
    factCheck: '10-team era.',
    parts: [
      {
        label: 'Team',
        answers: ['kochi tuskers kerala']
      },
      {
        label: 'Season',
        answers: ['2011']
      },
      {
        label: 'Fate',
        answers: ['terminated for contractual breach']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: '2016-2017 suspended pair + replacements.',
    a: ['suspended 1: chennai super kings suspended 2: rajasthan royals replacement 1: gujarat lions replacement 2: rising pune supergiant', 'chennai super kings', 'rajasthan royals', 'rising pune supergiant', 'gujarat lions', 'suspended', 'chennai super kings suspended', 'rajasthan royals replacement', 'gujarat lions replacement'],
    fact: 'Suspended 1: Chennai Super Kings Suspended 2: Rajasthan Royals Replacement 1: Gujarat Lions Replacement 2: Rising Pune Supergiant.',
    why: '2013 betting case; two-year ban; returned 2018.',
    factCheck: '2017 champion MI.',
    parts: [
      {
        label: 'Suspended 1',
        answers: ['chennai super kings']
      },
      {
        label: 'Suspended 2',
        answers: ['rajasthan royals']
      },
      {
        label: 'Replacement 1',
        answers: ['gujarat lions']
      },
      {
        label: 'Replacement 2',
        answers: ['rising pune supergiant']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: '2022 expansion teams + cities.',
    a: ['team 1: gujarat titans city 1: ahmedabad team 2: lucknow super giants city 2: lucknow', 'gujarat titans', 'lucknow super giants', 'gujarat titans city', 'ahmedabad team', 'lucknow super giants city', 'lucknow'],
    fact: 'Team 1: Gujarat Titans City 1: Ahmedabad Team 2: Lucknow Super Giants City 2: Lucknow.',
    why: 'Added 2022; 10 teams.',
    factCheck: 'GT first champions among new.',
    parts: [
      {
        label: 'Team 1',
        answers: ['gujarat titans']
      },
      {
        label: 'City 1',
        answers: ['ahmedabad']
      },
      {
        label: 'Team 2',
        answers: ['lucknow super giants']
      },
      {
        label: 'City 2',
        answers: ['lucknow']
      }
    ]
  },
  {
    cat: 'FRANCHISE CHRONICLES',
    q: 'Most IPL titles.',
    a: ['tied leaders: chennai super kings & mumbai indians titles: 5 each csk years: 2010, 2011, 2018, 2021, 2023 mi years: 2013, 2015, 2017, 2019, 2020', 'chennai super kings', 'csk', 'mumbai indians', 'mi', 'mumbai indians titles'],
    fact: 'Tied leaders: Chennai Super Kings & Mumbai Indians Titles: 5 each CSK years: 2010, 2011, 2018, 2021, 2023 MI years: 2013, 2015, 2017, 2019, 2020.',
    why: 'Verified Q500 + table.',
    factCheck: 'KKR 3; RCB 2; others 1.',
    parts: [
      {
        label: 'Tied leaders',
        answers: ['chennai super kings & mumbai indians', 'chennai super kings', 'mumbai indians']
      },
      {
        label: 'Titles',
        answers: ['5 each']
      },
      {
        label: 'CSK years',
        answers: ['csk']
      },
      {
        label: 'MI years',
        answers: ['mi']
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
  const { round: nextRound, nextSeenQuestionIds } = createStarredRound(bank, starredQuestions, readSeen());
  writeSeen(nextSeenQuestionIds);
  return nextRound;
}

window.makeFootballRound = makeRound;
window.rememberFootballQuestions = rememberQuestions;

async function begin() {
  stopAllThemes();
  playCue('start');
  startTheme('quiz');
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
    score += pointsFor(item, 1); // starred questions (Q5/Q10/Q15) count double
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
  stopTheme('quiz');
  playCue('finish');
  startTheme('results');
  show('results');
  const maxScore = (round || []).reduce((sum, q) => sum + pointsFor(q, 1), 0) || 15;
  $('finalScore').textContent = String(score).padStart(2, '0');
  $('resultFill').style.width = `${(score / maxScore) * 100}%`;

  let title, copy;
  if (score === maxScore) {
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
  $('shareHint').textContent = `${score} / ${maxScore} POINTS · ${Math.round((score / maxScore) * 100)}% ACCURACY`;

  renderStudyMode();
}

window.renderStudyMode = renderStudyMode;

$('startBtn')?.addEventListener('click', begin);
$('replayBtn')?.addEventListener('click', begin);
function backToIntro() {
  if (advanceTimer) { clearTimeout(advanceTimer); advanceTimer = null; }
  locked = false;
  show('intro');
  stopAllThemes();
  if (isSoundOn()) startTheme('landing');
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
  if (on && !$('intro').classList.contains('hidden')) startTheme('landing');
});
$('intro')?.addEventListener('pointerdown', () => {
  if (isSoundOn() && !$('intro').classList.contains('hidden')) startTheme('landing');
}, { once: true });
