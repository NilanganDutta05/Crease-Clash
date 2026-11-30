#!/usr/bin/env python3
"""Parse STARRED_QUESTION_BANK.md -> starred-questions.js (export starredQuestions).

Starred, harder bank; entries are multi-part; starred flag + double points.
"""
import json, re

SRC = 'STARRED_QUESTION_BANK.md'
OUT = 'starred-questions.js'

content = open(SRC, encoding='utf-8').read()
header_pattern = r'^(?:###\s*)?Q(\d+)\. Level (\d+)\s*[\u2014\u2013-]\s*([^\n]+)'
headers = list(re.finditer(header_pattern, content, re.M))
LABELLED = re.compile(r"^(?:[-–]\s*)?[A-Za-z0-9][A-Za-z0-9 &().'\u2013\u2014-]{0,60}:\s*\S")
ANSWER = re.compile(r'\*{0,2}(Answer|Why|Additional fact check):\*{0,2}')

def esc(s):
    return s.replace('\\', '\\\\').replace("'", "\\'").replace('"', '\\"').replace('\n', ' ').replace('\r', '')

def keyify(v):
    v = v.strip().strip().rstrip('.').strip()
    return v.lower()

questions = []
for i, header in enumerate(headers):
    start = header.end()
    end = headers[i + 1].start() if i + 1 < len(headers) else len(content)
    section = content[start:end].strip()
    title = re.sub(r'\s*\[STARRED\]\s*$', '', header.group(3)).strip()
    # split answer block
    parts_split = re.split(r'\*{0,2}(Answer|Why|Additional fact check):\*{0,2}', section)
    if len(parts_split) < 3:
        continue
    question_text = re.sub(r'\n+', ' ', parts_split[0]).strip()
    answer = parts_split[2].strip()
    why = parts_split[4].strip() if len(parts_split) >= 5 else ''
    fact_check = parts_split[6].strip() if len(parts_split) >= 7 else ''
    # labelled parts
    labelled = [ln.strip() for ln in answer.split('\n') if LABELLED.match(ln.strip())]
    parts = []
    for line in labelled:
        label, value = re.sub(r'^[-–]\s*', '', line).split(':', 1)
        label = label.strip(); value = value.strip()
        keys = [keyify(value)]
        # include aliases inside parentheses too
        keys = list(dict.fromkeys(k for k in keys if k))
        if keys:
            parts.append({'label': label, 'answers': keys})
    # accepted answers flat list
    a = list(dict.fromkeys([keyify(v) for _, v in (ln.split(':', 1) for ln in labelled) if keyify(v)]))
    if not a:
        a = [keyify(answer)]
    questions.append({
        'cat': 'IPL STARRED', 'q': question_text, 'a': a,
        'fact': keyify(answer) + '.', 'why': re.sub(r'\s+', ' ', why).strip(),
        'factCheck': re.sub(r'\s+', ' ', fact_check).strip(),
        'parts': parts, 'starred': True, 'title': title,
    })

def fmt(q):
    a_str = ', '.join(f"'{esc(x)}'" for x in q['a'])
    parts_str = ''
    if q['parts']:
        entries = []
        for p in q['parts']:
            pa = ', '.join(f"'{esc(x)}'" for x in p['answers'])
            entries.append("{\n      label: '%s',\n      answers: [%s]\n    }" % (esc(p['label']), pa))
        parts_str = ",\n  parts: [\n    " + ",\n    ".join(entries) + "\n  ]"
    return ("{\n  cat: '%s',\n  q: '%s',\n  a: [%s],\n  fact: '%s',\n  why: '%s',\n  factCheck: '%s',\n  starred: true%s\n}"
            % (esc(q['cat']), esc(q['q']), a_str, esc(q['fact']), esc(q['why']), esc(q['factCheck']), parts_str))

out = "export const starredQuestions = [\n" + ",\n".join(fmt(q) for q in questions) + "\n];\n"
with open(OUT, 'w', encoding='utf-8') as f:
    f.write(out)
print(f"Wrote {OUT}; {len(questions)} starred questions; multipart={sum(1 for q in questions if q['parts'])}")
