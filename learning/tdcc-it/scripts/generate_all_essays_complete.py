# -*- coding: utf-8 -*-
"""
Generate complete 200 Essay questions (201-400)
100 questions for 資訊安全概論 (201-300)
100 questions for Windows 系統管理與 VMware (301-400)
"""
import json, os, sys

def make_essay(qid, category, category_name, tag, stem, kps, rubric, ans, cmd, tips):
    return {
        "id": qid,
        "type": "essay",
        "category": category,
        "categoryName": category_name,
        "tag": tag,
        "stem": stem,
        "keyPoints": kps,
        "rubric": [{"name": r[0], "desc": r[1]} for r in rubric],
        "standardAnswer": ans,
        "practicalCommands": cmd,
        "examTips": tips
    }

print("Generator skeleton ready.")
