import re

# Read the generated iconic questions
with open('iconic_moments_new.js', 'r', encoding='utf-8') as f:
    new_icon = f.read()

# Read iconic-moments.js
with open('iconic-moments.js', 'r', encoding='utf-8') as f:
    icon_content = f.read()

# Replace the export const iconicQuestions = [ ... ];
icon_start = icon_content.find('export const iconicQuestions = [')
bracket_count = 0
icon_end = icon_start
for i, ch in enumerate(icon_content[icon_start:], icon_start):
    if ch == '[':
        bracket_count += 1
    elif ch == ']':
        bracket_count -= 1
        if bracket_count == 0:
            icon_end = i + 1
            break

new_icon_content = icon_content[:icon_start] + new_icon + icon_content[icon_end:]

with open('iconic-moments.js', 'w', encoding='utf-8') as f:
    f.write(new_icon_content)

print("iconic-moments.js updated successfully!")
print(f"Total questions: {new_icon.count('cat:')}")