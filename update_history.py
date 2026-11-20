import re

# Read the generated history questions
with open('history_questions_new.js', 'r', encoding='utf-8') as f:
    new_hist = f.read()

# Read history-questions.js
with open('history-questions.js', 'r', encoding='utf-8') as f:
    hist_content = f.read()

# Replace the export const historyQuestions = [ ... ];
hist_start = hist_content.find('export const historyQuestions = [')
bracket_count = 0
hist_end = hist_start
for i, ch in enumerate(hist_content[hist_start:], hist_start):
    if ch == '[':
        bracket_count += 1
    elif ch == ']':
        bracket_count -= 1
        if bracket_count == 0:
            hist_end = i + 1
            break

new_hist_content = hist_content[:hist_start] + new_hist + hist_content[hist_end:]

with open('history-questions.js', 'w', encoding='utf-8') as f:
    f.write(new_hist_content)

print("history-questions.js updated successfully!")
print(f"Total questions: {new_hist.count('cat:')}")