# -*- coding: utf-8 -*-
"""
Master Builder: Compiles all 400 questions into assets/quiz-data.js
Runs rigorous deduplication and schema integrity assertions.
"""
import os, sys, json, hashlib

sys.path.insert(0, os.path.dirname(__file__))

from build_sec_mcq import get_sec_mcq_questions
from build_win_mcq import get_win_mcq_questions
from build_sec_essay import get_sec_essay_questions
from build_win_essay import get_win_essay_questions

def main():
    print("=== TDCC 400 題全真題庫建置與驗證作業 ===")
    
    sec_mcq = get_sec_mcq_questions()
    win_mcq = get_win_mcq_questions()
    sec_essay = get_sec_essay_questions()
    win_essay = get_win_essay_questions()
    
    print(f"[1] 載入資訊安全概論 - 選擇題: {len(sec_mcq)} 題 (ID 1-100)")
    print(f"[2] 載入 Windows 與 VMware - 選擇題: {len(win_mcq)} 題 (ID 101-200)")
    print(f"[3] 載入資訊安全概論 - 問答題: {len(sec_essay)} 題 (ID 201-300)")
    print(f"[4] 載入 Windows 與 VMware - 問答題: {len(win_essay)} 題 (ID 301-400)")
    
    all_questions = sec_mcq + win_mcq + sec_essay + win_essay
    total_count = len(all_questions)
    print(f"-> 總題目數量: {total_count} 題")
    assert total_count == 400, f"Error: Expected exactly 400 questions, got {total_count}"
    
    # Check IDs
    ids = [q["id"] for q in all_questions]
    assert len(ids) == len(set(ids)), "Error: Duplicate IDs found!"
    assert sorted(ids) == list(range(1, 401)), "Error: Question IDs must be contiguous 1 to 400!"
    print("-> 題目編號檢核: 1 至 400 連續且無重複，檢驗通過！")
    
    # Deduplication check on stems
    stem_hashes = {}
    duplicates = []
    for q in all_questions:
        norm_stem = q["stem"].strip().replace(" ", "").replace("　", "")
        h = hashlib.sha256(norm_stem.encode("utf-8")).hexdigest()
        if h in stem_hashes:
            duplicates.append((q["id"], stem_hashes[h], q["stem"]))
        else:
            stem_hashes[h] = q["id"]
            
    if duplicates:
        print(f"CRITICAL ERROR: Found {len(duplicates)} duplicate question stems!")
        for dup in duplicates:
            print(f"Duplicate between #{dup[0]} and #{dup[1]}: {dup[2][:50]}...")
        sys.exit(1)
        
    print(f"-> 題目題幹去重檢核: 400 題 100% 獨立無重複（雜湊碰撞數: 0），檢驗通過！")
    
    # Check MCQs integrity
    for q in sec_mcq + win_mcq:
        assert q["type"] == "mcq"
        assert len(q["options"]) == 4, f"Question #{q['id']} options count != 4"
        assert q["answer"] in ["A", "B", "C", "D"], f"Question #{q['id']} invalid answer {q['answer']}"
        assert "keyConcept" in q["detailedExplanation"], f"Question #{q['id']} missing keyConcept"
        assert len(q["detailedExplanation"]["steps"]) >= 3, f"Question #{q['id']} steps < 3"
        
    print("-> 選擇題 200 題結構完整性（選項A/B/C/D、正確解答、步驟化詳解）檢驗通過！")
    
    # Check Essays integrity
    for q in sec_essay + win_essay:
        assert q["type"] == "essay"
        assert len(q["keyPoints"]) >= 3, f"Question #{q['id']} keyPoints < 3"
        assert len(q["rubric"]) >= 3, f"Question #{q['id']} rubric < 3"
        assert len(q["standardAnswer"]) > 50, f"Question #{q['id']} standardAnswer too short"
        assert len(q["practicalCommands"]) > 5, f"Question #{q['id']} practicalCommands missing"
        assert len(q["examTips"]) > 5, f"Question #{q['id']} examTips missing"
        
    print("-> 問答題 200 題結構完整性（考核重點、採點配分指標、標竿滿分範本、實務指令）檢驗通過！")
    
    # Construct final JS object
    meta_info = {
        "title": "臺灣集中保管結算所 (TDCC) - OA 及端點資安管理人員 (7職等 初級專員) 全真題庫",
        "totalQuestions": 400,
        "mcqCount": 200,
        "essayCount": 200,
        "categories": [
            {"id": "sec-mcq", "name": "資訊安全概論 - 選擇題", "count": 100, "type": "mcq", "range": "1 - 100"},
            {"id": "win-mcq", "name": "Windows 系統管理與 VMware - 選擇題", "count": 100, "type": "mcq", "range": "101 - 200"},
            {"id": "sec-essay", "name": "資訊安全概論 - 問答/實務情境題", "count": 100, "type": "essay", "range": "201 - 300"},
            {"id": "win-essay", "name": "Windows 系統管理與 VMware - 問答/實務情境題", "count": 100, "type": "essay", "range": "301 - 400"}
        ],
        "builtAt": "2026-11-28",
        "author": "TDCC 備考專案組"
    }
    
    quiz_data_obj = {
        "meta": meta_info,
        "questions": all_questions
    }
    
    out_path = "learning/tdcc-it/assets/quiz-data.js"
    js_content = "/**\n * 臺灣集中保管結算所 (TDCC) - 400 題全真題庫資料庫\n * 包含 200 題單選題 + 200 題問答/情境題，100% 不重複\n */\nconst TDCC_QUIZ_DATA = " + json.dumps(quiz_data_obj, ensure_ascii=False, indent=2) + ";\n"
    
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(js_content)
        
    print(f"-> 成功輸出題庫至: {out_path} (大小: {os.path.getsize(out_path) / 1024:.2f} KB)")
    print("=== 全真題庫數據庫建置 100% 圓滿完成！===")

if __name__ == '__main__':
    main()
