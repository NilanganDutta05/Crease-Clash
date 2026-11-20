import json

# Load extracted questions
with open('extracted_questions_v3.json', 'r', encoding='utf-8') as f:
    extracted = json.load(f)

# Group by category
cats = {}
for q in extracted:
    cat = q['cat']
    if cat not in cats:
        cats[cat] = []
    cats[cat].append(q)

# Format a question as JS object
def format_question(q):
    def esc(s):
        # Backslashes must be escaped before quotes, otherwise an apostrophe
        # that is already escaped in the source produces invalid JavaScript.
        return s.replace('\\', '\\\\').replace("'", "\\'").replace('"', '\\"').replace('\n', ' ').replace('\r', '')
    
    # Format answer array
    a_str = ', '.join([f"'{esc(ans)}'" for ans in q['a']])

    # Optional per-entity answers for questions that ask for several things.
    parts = q.get('parts') or []
    parts_str = ''
    if parts:
        entries = []
        for part in parts:
            part_answers = ', '.join([f"'{esc(ans)}'" for ans in part['answers']])
            entries.append("{\n        label: '%s',\n        answers: [%s]\n      }" % (esc(part['label']), part_answers))
        parts_str = ",\n    parts: [\n      " + ",\n      ".join(entries) + "\n    ]"

    return f"""  {{
    cat: '{esc(q['cat'])}',
    q: '{esc(q['q'])}',
    a: [{a_str}],
    fact: '{esc(q['fact'])}',
    why: '{esc(q['why'])}',
    factCheck: '{esc(q['factCheck'])}'{parts_str}
  }}"""

# Generate content for each file
app_cats = ['IPL TOURNAMENT TRIVIA', 'FRANCHISE CHRONICLES']
hist_cats = ['IPL AUCTIONS & TRANSFERS', 'IPL ICONIC PLAYERS']
icon_cats = ['IPL ICONIC MOMENTS']

app_questions = []
for cat in app_cats:
    if cat in cats:
        app_questions.extend(cats[cat])

hist_questions = []
for cat in hist_cats:
    if cat in cats:
        hist_questions.extend(cats[cat])

icon_questions = []
for cat in icon_cats:
    if cat in cats:
        icon_questions.extend(cats[cat])

print(f"app.js questions: {len(app_questions)}")
print(f"history-questions.js questions: {len(hist_questions)}")
print(f"iconic-moments.js questions: {len(icon_questions)}")

# Write the tournament bank as a module the tests can import. update_app.py
# copies just the array literal into app.js, so the export name stays here.
app_bank = "export const tournamentQuestions = [\n" + ",\n".join([format_question(q) for q in app_questions]) + "\n];"
with open('app_bank.js', 'w', encoding='utf-8') as f:
    f.write(app_bank)

# Write history-questions.js
hist_content = "export const historyQuestions = [\n" + ",\n".join([format_question(q) for q in hist_questions]) + "\n];"
with open('history_questions_new.js', 'w', encoding='utf-8') as f:
    f.write(hist_content)

# Write iconic-moments.js
icon_content = "export const iconicQuestions = [\n" + ",\n".join([format_question(q) for q in icon_questions]) + "\n];"
with open('iconic_moments_new.js', 'w', encoding='utf-8') as f:
    f.write(icon_content)

print("\nFiles written!")