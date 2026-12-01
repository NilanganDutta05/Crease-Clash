import re
import json

with open('IPL_MASTER_QUESTION_BANK.md', 'r', encoding='utf-8') as f:
    content = f.read()

# Split by question headers. The master bank may contain an older, bold-headed
# draft followed by a newer plain-headed bank with the same Q numbers: when both
# exist, the newer entries win so the quiz always plays the latest revision.
header_pattern = r'^(?:###\s*)?Q(\d+)\. Level (\d+)\s*[\u2014\u2013-]\s*([^\n]+)'
headers = list(re.finditer(header_pattern, content, re.M))
new_numbers = {
    int(m.group(1)) for m in headers if not m.group(0).startswith('###')
}

questions = []

def synthesize_unlabelled_parts(answer_raw, question_text, known_players, known_teams, known_venues):
    """Split an unlabelled multi-answer block into per-entity parts.

    Conservative: only fires when the question wording implies several answers
    or the answer itself clearly lists >=2 separate entities. Returns [] when
    it cannot confidently split.
    """
    ans = answer_raw.strip()
    if not ans:
        return []
    # Remove labelled lines (handled separately) and Accepted-style noise.
    lines = [ln.strip() for ln in ans.split('\n') if ln.strip() and ln.strip() != '---']
    labelled = [ln for ln in lines if re.match(r"^(?:[-–]\s*)?[A-Za-z0-9][A-Za-z0-9 &().'\u2013\u2014-]{0,60}:\s*\S", ln)]
    if len(labelled) >= 2:
        return []  # labelled path already handled
    # Work on a single cleaned answer string.
    text = ' '.join(lines)
    text = re.sub(r'\s+', ' ', text).strip()
    text = text.rstrip('.').strip()
    # Drop a trailing parenthetical that applies to the whole answer.
    text = re.sub(r'\s*\([^()]*\)\s*$', '', text).strip()

    multi_q = bool(re.search(
        r'\b(identify both|name both|identify the two|name the two|identify these two|identify these three|'
        r'name these three|name all three|identify the three|identify all|name all|both cricketers|both batsmen|'
        r'both bowlers|both players|both teams|both franchises|which three|name the three|list both)\b',
        question_text or '', re.I))

    def split_top_level(value):
        """Split on /, and / & / ; only OUTSIDE parentheses, so commas inside
        '(127 vs RR, 2010)' or 'de Villiers (133* off 59)' stay with their entity."""
        value = re.sub(r',\s+and\s+', ', ', value, flags=re.I)
        seps = [', ', '; ', ' and ', ' & ']
        depth = 0
        out, buf, i = [], [], 0
        while i < len(value):
            ch = value[i]
            if ch == '(':
                depth += 1
            elif ch == ')':
                depth = max(0, depth - 1)
            matched = next((s for s in seps if depth == 0 and value.startswith(s, i)), None)
            if matched:
                out.append(''.join(buf))
                buf = []
                i += len(matched)
                continue
            buf.append(ch)
            i += 1
        out.append(''.join(buf))
        return [part.strip() for part in out if part.strip()]

    def keyify(token):
        token = token.strip().rstrip('.').strip()
        token = re.sub(r'\s*\([^()]*\)\s*$', '', token).strip()  # strip per-token parenthetical
        token = re.sub(r'^and\s+', '', token, flags=re.I).strip()
        if not token or token.count('(') != token.count(')'):
            return []
        if token.startswith(')') or token.endswith('('):
            return []
        # Bare numbers / years / score fragments are not an entity to type.
        if re.fullmatch(r'[\d./\s*]+', token):
            return []
        base = re.sub(r'^[-–—]\s*', '', token).strip()
        if len(base) < 4:
            return []
        keys = [base.lower()]
        value_lower = token.lower()
        for group in (known_players, known_teams, known_venues):
            for entity in group:
                if re.search(r'\b' + re.escape(entity) + r'\b', value_lower):
                    keys.append(entity)
        return list(dict.fromkeys(keys))[:10]

    def to_parts(tokens):
        out = []
        for i, tok in enumerate(tokens, 1):
            keys = keyify(tok)
            if keys:
                out.append({'label': f'ANSWER {i}', 'answers': keys})
        return out if len(out) >= 2 else []

    # Try a split; if any token is junk the whole synthesis is rejected and the
    # question falls back to a single answer box rather than shipping fragments
    # like "2010)" or "and Manish Pandey" as separate required fields.
    for allow_comma in (False, True):
        if not allow_comma and not re.search(r'\sand\s|\s&\s|;', text, re.I):
            continue
        if allow_comma and not multi_q:
            continue
        tokens = split_top_level(text)
        if len(tokens) < 2:
            continue
        parts = to_parts(tokens)
        if parts and len(parts) == len([t for t in tokens if t.strip()]):
            return parts
    return []


for i, header in enumerate(headers):
    q_num = header.group(1)
    level = header.group(2)
    title = header.group(3)
    if header.group(0).startswith('###') and int(q_num) in new_numbers:
        continue
    start = header.end()
    
    if i + 1 < len(headers):
        end = headers[i + 1].start()
    else:
        end = len(content)
    
    section = content[start:end].strip()

    # Optional Accepted block (bold in the old draft, plain in the new bank):
    # hand-authored short answers replace the generated keys.
    accepted = []
    accepted_match = re.search(
        r'\*{0,2}Accepted:\*{0,2}\s*(.*?)\s*(?=\*{0,2}(?:Answer|Why|Additional fact check):\*{0,2}|\Z)',
        section,
        re.S,
    )
    if accepted_match:
        accepted = [
            line.strip() for line in accepted_match.group(1).splitlines()
            if line.strip() and line.strip() != '---'
        ]
        section = section[:accepted_match.start()] + section[accepted_match.end():]

    # Every entry must carry **Answer:**, **Why:** and **Additional fact check:**
    # in that order. Fill in any missing heading instead of dropping the question,
    # so a single malformed entry can never silently vanish from the game bank.
    has = lambda name: bool(re.search(r'\*{0,2}' + name + r':\*{0,2}', section, re.M))
    if not has('Answer'):
        print(f'SKIPPED Q{q_num}: no Answer block')
        continue
    # Fill any missing heading instead of dropping the question. Append a
    # missing trailing fact-check marker FIRST so the Why insertion below has
    # an anchor (a question missing BOTH Why and Additional fact check must
    # still split into all seven fields).
    if not has('Additional fact check'):
        section = section.rstrip() + '\n\nAdditional fact check: \n'
        print(f'Q{q_num}: missing Additional fact check block, left it blank')
    if not has('Why'):
        derived = re.search(r'\*{0,2}Answer:\*{0,2}\s*(.*?)\s*(?=\*{0,2}Additional fact check:\*{0,2}|$)', section, re.S)
        derived_why = re.sub(r'\s+', ' ', derived.group(1)).strip() if derived else ''
        section = re.sub(
            r'(\*{0,2}Additional fact check:\*{0,2})',
            lambda m: f'Why: \n{derived_why}\n\n{m.group(1)}',
            section, count=1,
        )
        print(f'Q{q_num}: missing Why block, derived it from the answer')

    # Parse the section
    parts = re.split(r'\*{0,2}(Answer|Why|Additional fact check):\*{0,2}', section)
    
    if len(parts) >= 7:
        question_text = parts[0].strip()
        answer = parts[2].strip()
        answer_raw = answer
        why = parts[4].strip()
        fact_check = parts[6].strip()
        
        # Clean up
        question_text = re.sub(r'\n+', ' ', question_text).strip()
        answer = re.sub(r'\n+', ' ', answer).strip()
        why = re.sub(r'\n+', ' ', why).strip()
        fact_check = re.sub(r'\n+', ' ', fact_check).strip()
        
        # Extract clean answer keys - focus on proper nouns and key entities
        answer_keys = []
        
        # First, get the first sentence as a full answer
        first_sentence = answer.split('.')[0].strip()
        if first_sentence:
            answer_keys.append(first_sentence.lower())
        
        # Extract names (capitalized words) from the answer
        # Look for patterns like "Name Surname" or "Name"
        # Common IPL entities: player names, team names, venues
        known_players = [
            'virat kohli', 'ms dhoni', 'rohit sharma', 'sachin tendulkar', 'rahul dravid',
            'sourav ganguly', 'yuvraj singh', 'vvs laxman', 'gautam gambhir', 'shane warne',
            'shane watson', 'brendon mccullum', 'chris gayle', 'ab de villiers', 'david warner',
            'lasith malinga', 'sunil narine', 'andre russell', 'ravindra jadeja', 'ravichandran ashwin',
            'jasprit bumrah', 'bhuvneshwar kumar', 'mohammed shami', 'rashid khan', 'yuzvendra chahal',
            'kl rahul', 'hardik pandya', 'rishabh pant', 'shubman gill', 'ruturaj gaikwad',
            'manish pandey', 'ambati rayudu', 'suresh raina', 'dinesh karthik', 'robin uthappa',
            'parthiv patel', 'wriddhiman saha', 'naman ojha', 'quinton de kock', 'faf du plessis',
            'kane williamson', 'steve smith', 'ben stokes', 'jos buttler', 'jonny bairstow',
            'travis head', 'mitchell starc', 'pat cummins', 'glenn maxwell', 'marcus stoinis',
            'marnus labuschagne', 'cameron green', 'tim david', 'nicholas pooran', 'shimron hetmyer',
            'kieron pollard', 'dwayne bravo', 'albie morkel', 'michael hussey', 'matthew hayden',
            'adam gilchrist', 'shane bond', 'daniel vettori', 'brendon mccullum', 'nathan coulter-nile',
            'trent boult', 'lockie ferguson', 'kyle jamieson', 'adam milne', 'ish sodhi',
            'muttiah muralitharan', 'harbhajan singh', 'anil kumble', 'praveen kumar', 'zaheer khan',
            'sreesanth', 'irfan pathan', 'yusuf pathan', 'rp singh', 'munaf patel', 'ashish nehra',
            'zaheer khan', 'sohail tanvir', 'mohammad asif', 'shoaib akhtar', 'umar gul',
            'aaron finch', 'david warner', 'shane watson', 'glenn maxwell', 'mitchell johnson',
            'james faulkner', 'mitchell starc', 'pat cummins', 'josh hazlewood', 'nathan lyon',
            'adam zampa', 'ashton agar', 'marcus stoinis', 'glenn maxwell', 'aaron finch',
            'david warner', 'steve smith', 'marc sullivan', 'travis head', 'marcus stoinis',
            'josh philippe', 'cameron green', 'tim david', 'nathan ellis', 'jhye richardson',
            'kane williamson', 'martin guptill', 'trent boult', 'tim southee', 'lockie ferguson',
            'ish sodhi', 'matt henry', 'adam milne', 'blair tickner', 'ben lister',
            'kagiso rabada', 'anrich nortje', 'lunge ngidi', 'dwaine pretorius', 'marco jansen',
            'heino kuhn', 'rian van der duyven', 'tabraiz shamsi', 'kwena maphaka', 'gerald coetzee',
            'rassie van der duyven', 'reza hendricks', 'aiden markram', 'david miller', 'quinton de kock',
            'faf du plessis', 'janneman malan', 'hannes leonard', 'wihan lubbe', 'donovan ferreira',
            'jofra archer', 'chris woakes', 'tom curran', 'sam curran', 'liam livingstone',
            'harry brook', 'phil salt', 'will jacks', 'rehan ahmed', 'adid rashid',
            'jos buttler', 'jonny bairstow', 'jason roy', 'alex hales', 'david malan',
            'ben stokes', 'moeen ali', 'adid rashid', 'liam livingstone', 'chris jordan',
            'tymal mills', 'reece topley', 'david willey', 'chris woakes', 'tom curran',
            'george garton', 'richard gleeson', 'brydon carse', 'luke wood', 'saqib mahmood',
            'nitish rana', 'shivam mavi', 'kartik tyagi', 'arjun tendulkar', 'yashasvi jaiswal',
            'tilak varma', 'nehal wadhera', 'suyash sharma', 'vaibhav arora', 'harshit rana',
            'akash madhwal', 'akash deep', 'mukesh kumar', 'navdeep saini', 'awesh khan',
            'prasidh krishna', 'avish khan', 'umran malik', 'yash dayal', 'vaibhav arora',
            'shashank singh', 'prabhsimran singh', 'ashutosh sharma', 'abhishek sharma', 'nitish kumar reddy',
            'ramesh nair', 'rahul tewatia', 'rahul tripathi', 'rahul dravid', 'rahul sharma',
            'piyush chawla', 'amit mishra', 'pravin tambe', 'rajat bhatia', 'jaydev unadkat',
            'thisara perera', 'shikhar dhawan', 'murali vijay', 'shreyas iyer', 'shubman gill',
            'prithvi shaw', 'devdutt padikkal', 'yashasvi jaiswal', 'tilak varma', 'nehal wadhera',
            'karn sharma', 'shahbaz nadeem', 'vijay shankar', 'washington sundar', 'krishnappa gowtham',
            'shardul thakur', 'deepak chahar', 'rahul chahar', 'khaleel ahmed', 'navdeep saini',
            't nathan', 'mohammed siraj', 'mohammed shami', 'jasprit bumrah', 'bhuvneshwar kumar',
            'arshdeep singh', 'avish khan', 'prasidh krishna', 'kartik tyagi', 'umran malik',
            'yash dayal', 'akash deep', 'akash madhwal', 'mukesh kumar', 'navdeep saini',
            'mahipal lomror', 'abhishek sharma', 'nitish kumar reddy', 'ramesh nair', 'rahul tewatia',
            'shashank singh', 'prabhsimran singh', 'ashutosh sharma', 'abhishek sharma',
            'nitish kumar reddy', 'ramesh nair', 'rahul tewatia', 'shashank singh',
            'prabhsimran singh', 'ashutosh sharma', 'abhishek sharma', 'nitish kumar reddy',
            'heindrich klaasen', 'henrich klaasen', 'klasen', 'klasen', 'klasen'
        ]
        
        known_teams = [
            'chennai super kings', 'csk', 'mumbai indians', 'mi', 'royal challengers bangalore',
            'rcb', 'royal challengers bengaluru', 'kolkata knight riders', 'kkr', 'sunrisers hyderabad',
            'srh', 'rajasthan royals', 'rr', 'delhi capitals', 'dc', 'delhi daredevils', 'kings xi punjab',
            'kxip', 'punjab kings', 'pbks', 'gujarat titans', 'gt', 'lucknow super giants', 'lsg',
            'deccan chargers', 'kochi tuskers kerala', 'pune warriors india', 'rising pune supergiant',
            'rpsg', 'gujarat lions', 'rising pune supergiants'
        ]
        
        known_venues = [
            'chinnaswamy', 'chepauk', 'wankhede', 'eden gardens', 'narendra modi stadium',
            'dubai', 'abu dhabi', 'sharjah', 'wankhede', 'chidambaram', 'ma chidambaram',
            'dy patil', 'dy patil stadium', 'navi mumbai', 'firoz shah kotla', 'feroz shah kotla',
            'arun jaitley', 'rajiv gandhi', 'uppal', 'sawai mansingh', 'jaipur', 'pca stadium',
            'mohali', 'dharamshala', 'hpca', 'hpca stadium', 'brabourne', 'brabourne stadium',
            'cuttack', 'barabati', 'barabati stadium', 'green park', 'kanpur', 'indore', 'holkar',
            'hubble', 'newlands', 'cape town', 'centurion', 'supersport park', 'wanderers',
            'johannesburg', 'dubai international', 'sheikh zayed', 'abudhabi', 'sharjah cricket'
        ]
        
        # Extract from answer using known entities. Short abbreviations such as
        # "mi" or "dc" must match whole words, otherwise "Amit" becomes "MI".
        answer_lower = answer.lower()

        def has_entity(entity):
            return re.search(r'\b' + re.escape(entity) + r'\b', answer_lower) is not None

        for player in known_players:
            if has_entity(player):
                answer_keys.append(player)

        for team in known_teams:
            if has_entity(team):
                answer_keys.append(team)

        for venue in known_venues:
            if has_entity(venue):
                answer_keys.append(venue)
        
        # Also extract capitalized words (proper nouns)
        # Find sequences of capitalized words
        proper_nouns = re.findall(r'\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b', answer)
        for noun in proper_nouns:
            if len(noun) > 2 and noun.lower() not in ['the', 'and', 'for', 'with', 'from', 'against', 'captain', 'player', 'match', 'final', 'season', 'auction', 'over', 'ball', 'runs', 'wickets', 'balls', 'overs', 'innings', 'powerplay', 'death', 'middle', 'opening', 'chase', 'target', 'score', 'total', 'record', 'history', 'tournament', 'league', 'franchise', 'team', 'side', 'captaincy', 'wicketkeeper', 'batsman', 'bowler', 'allrounder', 'all-rounder', 'spinner', 'pacer', 'fielder', 'catch', 'stumping', 'run-out', 'lbw', 'bowled', 'caught', 'hit', 'four', 'six', 'boundary', 'dot', 'maiden', 'economy', 'strike', 'rate', 'average', 'century', 'half-century', 'fifty', 'hundred', 'debut', 'retirement', 'injury', 'replacement', 'trade', 'transfer', 'retention', 'release', 'auction', 'mega', 'mini', 'draft', 'pick', 'bid', 'base', 'price', 'crore', 'lakh', 'million', 'dollar', 'rupee', 'indian', 'overseas', 'foreign', 'domestic', 'international', 'world', 'cup', 't20', 'odi', 'test', 'icc', 'bcci', 'ipl', 'champions', 'winner', 'runner', 'up', 'finalist', 'semifinal', 'qualifier', 'eliminator', 'playoff', 'points', 'table', 'net', 'run', 'rate', 'nrr', 'dls', 'method', 'rain', 'interruption', 'reserve', 'day', 'super', 'over', 'tie', 'tied', 'bowl-out', 'bowl', 'out', 'umpire', 'referee', 'match', 'referee', 'third', 'tv', 'umpire', 'drs', 'review', 'challenge', 'wide', 'no-ball', 'no', 'ball', 'free', 'hit', 'penalty', 'runs', 'awarded', 'fair', 'play', 'spirit', 'cricket', 'mcc', 'law', 'spirit', 'cricket', 'non-striker', 'run', 'out', 'mankad', 'mankading', 'controversy', 'debate', 'spirit', 'game']:
                answer_keys.append(noun.lower())
        
        # Deduplicate
        answer_keys = list(dict.fromkeys(answer_keys))
        # Limit
        answer_keys = answer_keys[:10]

        # Hand-authored accepted answers win over the generated keys.
        if accepted:
            answer_keys = accepted

        # Multi-part answers: the markdown writes one labelled line per entity.
        # Each part gets its own accepted answers so the UI can show one input
        # per entity and check them independently.
        parts = []
        labelled_lines = [
            line.strip() for line in answer_raw.split('\n')
            if re.match(r"^(?:[-–]\s*)?[A-Za-z0-9][A-Za-z0-9 &().'\u2013\u2014-]{0,60}:\s*\S", line.strip())
        ]
        if len(labelled_lines) >= 2:
            for line in labelled_lines:
                label, value = re.sub(r'^[-–]\s*', '', line).split(':', 1)
                label = label.strip()
                value = value.strip()
                keys = []
                # Keep the whole value: splitting on '.' truncates decimals
                # such as "₹2.4 crore" into a stray "₹2" key.
                first = value.rstrip('.').strip()
                # Skip count-style values such as "5 titles (2013, 2015)":
                # there the label is the entity the player has to type.
                if first and (first.isdigit() or not first[0].isdigit()):
                    keys.append(first.lower())
                value_lower = (value + ' ' + label).lower()
                for player in known_players:
                    if re.search(r'\b' + re.escape(player) + r'\b', value_lower):
                        keys.append(player)
                for team in known_teams:
                    if re.search(r'\b' + re.escape(team) + r'\b', value_lower):
                        keys.append(team)
                for venue in known_venues:
                    if re.search(r'\b' + re.escape(venue) + r'\b', value_lower):
                        keys.append(venue)
                keys = list(dict.fromkeys(keys))[:10]
                if not keys and value.strip():
                    # Count-style values such as "3 wickets" or "5 titles":
                    # keep the raw value so the part stays answerable. (The
                    # label names the entity; here the value itself is the answer.)
                    keys.append(value.strip().lower())
                if keys:
                    parts.append({'label': label.strip(), 'answers': keys})

        # Multi-answer questions that are NOT written as labelled lines:
        # "n answers equals n spaces to answer". If no labelled parts were
        # found but the answer lists several entities (X and Y / X; Y / X, Y
        # or one per line) or the question asks for both/three, synthesize one
        # part per entity, each with its own accepted answers.
        if len(parts) < 2:
            synthesized = synthesize_unlabelled_parts(
                answer_raw, question_text, known_players, known_teams, known_venues
            )
            if synthesized and len(synthesized) >= 2 and len(parts) < len(synthesized):
                parts = synthesized

        # Determine category
        cat = 'IPL TOURNAMENT TRIVIA'
        if 'Auction' in title or 'Trade' in title or 'Transfer' in title or 'Retention' in title:
            cat = 'IPL AUCTIONS & TRANSFERS'
        elif 'Franchise' in title or 'Ownership' in title or 'Rebranding' in title or 'Expansion' in title or 'Championship' in title:
            cat = 'FRANCHISE CHRONICLES'
        elif 'Career' in title or 'Nomad' in title or 'Journey' in title or 'Player' in title:
            cat = 'IPL ICONIC PLAYERS'
        elif 'Moment' in title or 'Final' in title or 'Match' in title or 'Super Over' in title or 'Hat-Trick' in title or 'Century' in title or 'Opener' in title:
            cat = 'IPL ICONIC MOMENTS'
        elif 'Season' in title:
            cat = 'IPL TOURNAMENT TRIVIA'
        elif 'Relationship' in title or 'Partnership' in title or 'Identification' in title:
            cat = 'IPL ICONIC PLAYERS'
        elif 'Award' in title or 'Orange Cap' in title or 'Purple Cap' in title or 'MVP' in title or 'Fair Play' in title or 'Emerging' in title:
            cat = 'IPL TOURNAMENT TRIVIA'
        elif 'Controversy' in title or 'Regulatory' in title or 'Trap' in title:
            cat = 'IPL TOURNAMENT TRIVIA'
        
        # Fact is first sentence of answer
        fact = first_sentence + '.' if first_sentence and not first_sentence.endswith('.') else first_sentence
        
        questions.append({
            'cat': cat,
            'q': question_text,
            'a': answer_keys,
            'fact': fact,
            'why': why,
            'factCheck': fact_check,
            'parts': parts
        })

# Save
superseded = sum(1 for m in headers if m.group(0).startswith('###') and int(m.group(1)) in new_numbers)
expected = len(headers) - superseded
if len(questions) != expected:
    print(f'WARNING: parsed {len(questions)} of {expected} current question headers - check the entries above')

with open('extracted_questions_v3.json', 'w', encoding='utf-8') as f:
    json.dump(questions, f, indent=2, ensure_ascii=False)

print(f"Extracted {len(questions)} questions")
if questions:
    print("\nSample:")
    for q in questions[:5]:
        print(f"  Cat: {q['cat']}")
        print(f"  Q: {q['q'][:80]}...")
        print(f"  A: {q['a']}")
        print(f"  Fact: {q['fact'][:80]}...")
        print()