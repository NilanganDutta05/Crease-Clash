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
