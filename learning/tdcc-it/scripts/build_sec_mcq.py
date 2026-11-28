# -*- coding: utf-8 -*-
"""
TDCC OA 及端點資安管理人員 - 資訊安全概論 (選擇題 100 題: ID 1 ~ 100)
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))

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
