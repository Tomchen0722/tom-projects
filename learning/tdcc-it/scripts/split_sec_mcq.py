# -*- coding: utf-8 -*-
"""
Helper to split SEC MCQ data cleanly
"""
from append_sec_mcq_41_to_100 import PART_41_TO_100
import re

# Read original 1 to 40
with open("learning/tdcc-it/scripts/build_sec_mcq.py", "r", encoding="utf-8") as f:
    text = f.read()

# Grab everything up to line 553 (the end of tuple 40)
idx_40 = text.find("(40, \"勒索軟體防禦\"")
if idx_40 == -1:
    idx_40 = text.find("(40, '勒索軟體防禦'")

# Find the closing parenthesis of item 40
end_tuple_40 = text.find(")", idx_40)
# Find the next closing bracket ']' before the corrupted injection
bracket_idx = text.find("]", end_tuple_40)

part1_text = text[:bracket_idx].strip()
if part1_text.endswith(","):
    part1_text = part1_text[:-1]

# Write sec_mcq_data_1.py
with open("learning/tdcc-it/scripts/sec_mcq_data_1.py", "w", encoding="utf-8") as f:
    f.write(part1_text + "\n]\n")

print("Wrote sec_mcq_data_1.py")

# Write sec_mcq_data_2.py
with open("learning/tdcc-it/scripts/sec_mcq_data_2.py", "w", encoding="utf-8") as f:
    f.write("# -*- coding: utf-8 -*-\nPART_41_TO_100 = " + repr(PART_41_TO_100) + "\n")

print("Wrote sec_mcq_data_2.py")

# Now rewrite build_sec_mcq.py cleanly
build_sec_code = '''# -*- coding: utf-8 -*-
"""
TDCC OA 及端點資安管理人員 - 資訊安全概論 (選擇題 100 題: ID 1 ~ 100)
"""
from sec_mcq_data_1 import SEC_MCQ_RAW as PART_1_TO_40
from sec_mcq_data_2 import PART_41_TO_100

def make_mcq(qid, tag, stem, options_dict, answer, analysis, key_concept, steps_list, tdcc_link):
    labels = ["A", "B", "C", "D"]
    options = [{"label": lbl, "text": options_dict[lbl]} for lbl in labels]
    return {
        "id": qid,
        "type": "mcq",
        "category": "sec",
        "categoryName": "資訊安全概論",
        "tag": tag,
        "stem": stem,
        "options": options,
        "answer": answer,
        "analysis": analysis,
        "detailedExplanation": {
            "keyConcept": key_concept,
            "steps": [
                {"title": "觀念剖析", "content": steps_list[0]},
                {"title": "選項辨析", "content": steps_list[1]},
                {"title": "集保實務連結", "content": tdcc_link}
            ]
        }
    }

SEC_MCQ_RAW = PART_1_TO_40 + PART_41_TO_100

def get_sec_mcq_questions():
    res = []
    for item in SEC_MCQ_RAW:
        qid, tag, stem, opts, ans, analysis, kc, steps, link = item
        res.append(make_mcq(qid, tag, stem, opts, ans, analysis, kc, steps, link))
    return res

if __name__ == '__main__':
    qs = get_sec_mcq_questions()
    print(f"Successfully loaded {len(qs)} SEC MCQ questions! IDs from {qs[0]['id']} to {qs[-1]['id']}")
'''

with open("learning/tdcc-it/scripts/build_sec_mcq.py", "w", encoding="utf-8") as f:
    f.write(build_sec_code)

print("Rewrote build_sec_mcq.py cleanly.")
