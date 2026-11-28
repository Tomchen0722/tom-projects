# -*- coding: utf-8 -*-
"""
TDCC OA 及端點資安管理人員 - Windows 系統管理與 VMware (選擇題 100 題: ID 101 ~ 200)
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))

from win_mcq_data_1 import WIN_MCQ_PART_1
from win_mcq_data_2 import WIN_MCQ_PART_2

def make_mcq(qid, tag, stem, options_dict, answer, analysis, key_concept, steps_list, tdcc_link):
    labels = ["A", "B", "C", "D"]
    options = [{"label": lbl, "text": options_dict[lbl]} for lbl in labels]
    return {
        "id": qid,
        "type": "mcq",
        "category": "win",
        "categoryName": "Windows 系統管理與 VMware",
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

WIN_MCQ_RAW = WIN_MCQ_PART_1 + WIN_MCQ_PART_2

def get_win_mcq_questions():
    res = []
    for item in WIN_MCQ_RAW:
        qid, tag, stem, opts, ans, analysis, kc, steps, link = item
        res.append(make_mcq(qid, tag, stem, opts, ans, analysis, kc, steps, link))
    return res

if __name__ == '__main__':
    qs = get_win_mcq_questions()
    print(f"Successfully loaded {len(qs)} WIN MCQ questions! IDs from {qs[0]['id']} to {qs[-1]['id']}")
