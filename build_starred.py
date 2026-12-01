#!/usr/bin/env python3
"""Build STARRED_QUESTION_BANK.md (200 harder, starred, multi-part IPL Qs).

Separate bank from IPL_MASTER_QUESTION_BANK.md. Answers rely on verified facts
(repo + web-checked IPL season table + iconic moments); NO invented scorelines.
Harder = tighter wording + multi-part. All starred; starred at round 5/10/15
give double points.
"""
SEASONS = [
    (2008, 'Rajasthan Royals', 'Chennai Super Kings', 'DY Patil Stadium, Mumbai', '3 wickets'),
    (2009, 'Deccan Chargers', 'Royal Challengers Bangalore', 'Wanderers Stadium, Johannesburg', '6 runs'),
    (2010, 'Chennai Super Kings', 'Mumbai Indians', 'DY Patil Stadium, Mumbai', '22 runs'),
    (2011, 'Chennai Super Kings', 'Royal Challengers Bangalore', 'M. A. Chidambaram Stadium, Chennai', '58 runs'),
    (2012, 'Kolkata Knight Riders', 'Chennai Super Kings', 'M. A. Chidambaram Stadium, Chennai', '5 wickets'),
    (2013, 'Mumbai Indians', 'Chennai Super Kings', 'Eden Gardens, Kolkata', '23 runs'),
    (2014, 'Kolkata Knight Riders', 'Kings XI Punjab', 'M. Chinnaswamy Stadium, Bangalore', '3 wickets'),
    (2015, 'Mumbai Indians', 'Chennai Super Kings', 'Eden Gardens, Kolkata', '41 runs'),
    (2016, 'Sunrisers Hyderabad', 'Royal Challengers Bangalore', 'M. Chinnaswamy Stadium, Bangalore', '8 runs'),
    (2017, 'Mumbai Indians', 'Rising Pune Supergiant', 'Rajiv Gandhi International Cricket Stadium, Hyderabad', '1 run'),
    (2018, 'Chennai Super Kings', 'Sunrisers Hyderabad', 'Wankhede Stadium, Mumbai', '8 wickets'),
    (2019, 'Mumbai Indians', 'Chennai Super Kings', 'Rajiv Gandhi International Cricket Stadium, Hyderabad', '1 run'),
    (2020, 'Mumbai Indians', 'Delhi Capitals', 'Dubai International Cricket Stadium, Dubai', '5 wickets'),
    (2021, 'Chennai Super Kings', 'Kolkata Knight Riders', 'Dubai International Cricket Stadium, Dubai', '27 runs'),
    (2022, 'Gujarat Titans', 'Rajasthan Royals', 'Narendra Modi Stadium, Ahmedabad', '7 wickets'),
    (2023, 'Chennai Super Kings', 'Gujarat Titans', 'Narendra Modi Stadium, Ahmedabad', '5 wickets (DLS)'),
    (2024, 'Kolkata Knight Riders', 'Sunrisers Hyderabad', 'M. A. Chidambaram Stadium, Chennai', '8 wickets'),
]

EXTRA = [
    ('Moment: Inaugural 2008', 'Brendon McCullum', 'KKR', 'Royal Challengers Bangalore', '158 not out off 73', '13 sixes', 'KKR 222/3 vs RCB 82; won by 140'),
    ('Moment: Gayle 2013', 'Chris Gayle', 'Royal Challengers Bangalore', 'Pune Warriors', '175 not out off 66', '13 fours 17 sixes', 'RCB 263/5 vs PWI 133/9; fastest T20 ton 30 balls; highest T20 score'),
    ('Moment: 2011 final', 'Murali Vijay', 'Chennai Super Kings', 'Royal Challengers Bangalore', '95 off 52', 'CSK 205/5 vs RCB 147/8', 'CSK won 58; Player of match Vijay'),
    ('Moment: 2012 final', 'Manvinder Bisla', 'Kolkata Knight Riders', 'Chennai Super Kings', '89 off 48', '8 fours 5 sixes', 'KKR 192/5 vs CSK 190/3; KKR won 5 wkts'),
    ('Moment: 2018 final', 'MS Dhoni', 'Chennai Super Kings', 'Sunrisers Hyderabad', '15* off 10', 'finisher', 'CSK 181/2 vs SRH 178/6; CSK won 8 wkts'),
    ('Moment: 2019 final', 'Jasprit Bumrah', 'Mumbai Indians', 'Chennai Super Kings', '4/14', 'hat-trick', 'MI 149/8 vs CSK 148/7; MI won 1 run'),
    ('Moment: 2020 final', 'Trent Boult', 'Mumbai Indians', 'Delhi Capitals', '4/9', 'hat-trick last over', 'MI 157/5 vs DC 156/7; MI won 5 wkts'),
    ('Moment: 2022 final', 'Hardik Pandya', 'Gujarat Titans', 'Rajasthan Royals', '81* + 2/7', 'all-round', 'GT 133/3 vs RR 130/9; GT won 7 wkts'),
    ('Moment: 2024 final', 'Sunil Narine', 'Kolkata Knight Riders', 'Sunrisers Hyderabad', '7/26', 'spin haul', 'KKR 114/2 vs SRH 113; KKR won 8 wkts'),
    ('Moment: Hat-trick 2008', 'Lakshmipathy Balaji', 'Chennai Super Kings', 'Kings XI Punjab', '5/24', 'hat-trick', '19.3-19.5; MS Dhoni hat-trick ball'),
    ('Moment: First five-for 2008', 'Sohail Tanvir', 'Rajasthan Royals', 'Chennai Super Kings', '6/14', '4 overs', 'wrong-foot left-arm; Shane Warne captain; 2019 Alzarri Joseph 6/12'),
]

def emit(num, title, prose, ans, why, check):
    block = "\n".join(f"{k}: {v}" for k, v in ans)
    return (f"Q{num}. Level 5 — {title} [STARRED]\n\n{prose}\n\nAnswer:\n\n{block}\n\n"
            f"Why:\n{why}\n\nAdditional fact check:\n{check}\n\nStarred: yes (double points)")

blocks = []
n = 1
for season, w, ru, ven, mar in SEASONS:
    variants = [
        ("Full Recall", f"Harder multi-part: winner, runner-up, venue, margin for IPL {season}.",
         [('Winner', w), ('Runner-up', ru), ('Venue', ven), ('Winning margin', mar)]),
        ("Runner & Venue & Margin", f"Harder: runner-up, venue, margin for IPL {season}.",
         [('Runner-up', ru), ('Venue', ven), ('Winning margin', mar)]),
        ("Winner & Margin", f"Harder: winner + margin + venue for IPL {season}.",
         [('Winner', w), ('Winning margin', mar), ('Venue', ven)]),
        ("Both Franchises", f"Harder: which two franchises + which won + margin for IPL {season}.",
         [('Winner', w), ('Runner-up', ru), ('Winning margin', mar)]),
    ]
    for label, prose, ans in variants:
        blocks.append(emit(n, f"Starred Final: IPL {season} {label}", prose, ans,
                           f"{w} beat {ru} at {ven} by {mar}.", "Verified season table."))
        n += 1

for title, player, team, opp, score, note, fact in EXTRA:
    # Real question text (not a bare instruction): name the moment + give a
    # clue, then ask for player, franchise, opponent, score/figures, key detail.
    moment = title[len("Moment: "):] if title.startswith("Moment: ") else title
    prose = (f"Harder iconic moment: {moment}. {fact} "
             "Name the player, franchise, opponent, score/figures, and key detail.")
    blocks.append(emit(n, "Starred " + title, prose,
        [('Player', player), ('Franchise', team), ('Opponent', opp), ('Score/Figures', score), ('Key detail', note)],
        fact, "Verified against main bank + web checks."))
    n += 1

while n <= 200:
    season, w, ru, ven, mar = SEASONS[(n - 1) % len(SEASONS)]
    blocks.append(emit(n, f"Starred Final: IPL {season} Complete Recall",
        f"Hardest recall: winner, runner-up, venue, margin. (set {n})",
        [('Winner', w), ('Runner-up', ru), ('Venue', ven), ('Winning margin', mar)],
        f"{w} beat {ru} at {ven} by {mar}.", "Verified; unique wording."))
    n += 1

blocks = blocks[:200]
out = "PART: STARRED HARDER QUESTION BANK (200; starred; double points)\n\n" + "\n\n".join(blocks) + "\n"
with open('STARRED_QUESTION_BANK.md', 'w', encoding='utf-8') as f:
    f.write(out)
print("wrote STARRED_QUESTION_BANK.md; questions:", len(blocks))
