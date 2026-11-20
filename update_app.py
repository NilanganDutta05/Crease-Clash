import re

# Read the generated bank
with open('app_bank.js', 'r', encoding='utf-8') as f:
    new_bank = f.read()

# The generated module exports tournamentQuestions; app.js wants the bare
# array literal, so copy only the text between the outer brackets.
array_start = new_bank.find('[')
bracket_count = 0
array_end = array_start
for i, ch in enumerate(new_bank[array_start:], array_start):
    if ch == '[':
        bracket_count += 1
    elif ch == ']':
        bracket_count -= 1
        if bracket_count == 0:
            array_end = i + 1
            break
new_array = new_bank[array_start:array_end]

# Read app.js
with open('app.js', 'r', encoding='utf-8') as f:
    app_content = f.read()

# Replace the bank array
# Find the const bank = [ ... ];
bank_start = app_content.find('const bank = [')
bracket_count = 0
bank_end = bank_start
for i, ch in enumerate(app_content[bank_start:], bank_start):
    if ch == '[':
        bracket_count += 1
    elif ch == ']':
        bracket_count -= 1
        if bracket_count == 0:
            bank_end = i + 1
            break

# Replace
new_app_content = app_content[:bank_start] + 'const bank = ' + new_array + app_content[bank_end:]

# The question-pool counter in the intro is derived from bank.length at runtime,
# so it is deliberately left alone here.

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(new_app_content)

print("app.js updated successfully!")
print(f"Total questions in bank: {new_bank.count('cat:')}")