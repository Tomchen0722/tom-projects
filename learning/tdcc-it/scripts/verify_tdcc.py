# -*- coding: utf-8 -*-
"""
自動化驗證腳本：臺灣集中保管結算所 (TDCC) 備考系統完整性與規範檢核
"""

import os
import re
import json
import hashlib

def run_verification():
    base_dir = r"c:\AI\tom-projects\learning\tdcc-it"
    assets_dir = os.path.join(base_dir, "assets")
    
    print("=" * 70)
    print("【TDCC 系統自動化完整性檢核】開始執行...")
    print("=" * 70)

    # 1. 檢查核心檔案存在性
    required_files = [
        "index.html",
        "assets/style.css",
        "assets/quiz-data.js",
        "assets/notes-data.js",
        "assets/sim-data.js",
        "assets/speak.js"
    ]

    for rf in required_files:
        full_path = os.path.join(base_dir, rf)
        if not os.path.exists(full_path):
            raise FileNotFoundError(f"[錯誤] 缺少關鍵檔案: {rf}")
        size_kb = os.path.getsize(full_path) / 1024
        print(f"  ✓ 核心檔案就緒: {rf:<25} ({size_kb:.2f} KB)")

    # 2. 檢核 index.html 引用
    with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()

    assert "assets/style.css" in html, "index.html 缺少 style.css 引用"
    assert "assets/quiz-data.js" in html, "index.html 缺少 quiz-data.js 引用"
    assert "assets/notes-data.js" in html, "index.html 缺少 notes-data.js 引用"
    assert "assets/sim-data.js" in html, "index.html 缺少 sim-data.js 引用"
    assert "assets/speak.js" in html, "index.html 缺少 speak.js 引用"
    print("  ✓ index.html 標籤與各 JavaScript/CSS 模組關聯驗證通過")

    # 3. 檢核 400 題題庫 (quiz-data.js)
    with open(os.path.join(assets_dir, "quiz-data.js"), "r", encoding="utf-8") as f:
        q_raw = f.read()

    # 萃取 JSON
    start_pos = q_raw.find("{")
    end_pos = q_raw.rfind("}") + 1
    q_data = json.loads(q_raw[start_pos:end_pos])
    questions = q_data["questions"]

    total_q = len(questions)
    assert total_q == 400, f"題目總數應為 400 題，實際為: {total_q}"

    mcq_list = [q for q in questions if q["type"] == "mcq"]
    essay_list = [q for q in questions if q["type"] == "essay"]

    assert len(mcq_list) == 200, f"選擇題應為 200 題，實際為: {len(mcq_list)}"
    assert len(essay_list) == 200, f"問答題應為 200 題，實際為: {len(essay_list)}"

    # 題號連續性與唯一性
    ids = [q["id"] for q in questions]
    assert len(set(ids)) == 400, "題號有重複！"
    assert min(ids) == 1 and max(ids) == 400, "題號範圍不為 1 - 400！"

    # 題幹雜湊不重複性檢核
    stems = [q["stem"].strip() for q in questions]
    stem_hashes = set([hashlib.sha256(s.encode("utf-8")).hexdigest() for s in stems])
    assert len(stem_hashes) == 400, "題幹存在重複碰撞！"

    # 欄位完整性檢核
    for q in mcq_list:
        assert q["stem"], f"MCQ #{q['id']} 缺少題幹"
        assert len(q["options"]) == 4, f"MCQ #{q['id']} 選項數不為 4"
        assert q["answer"] in ["A", "B", "C", "D"], f"MCQ #{q['id']} 答案格式異常: {q['answer']}"
        assert q["analysis"], f"MCQ #{q['id']} 缺少分析總結"
        assert "keyConcept" in q["detailedExplanation"], f"MCQ #{q['id']} 缺少核心觀念"
        assert len(q["detailedExplanation"]["steps"]) >= 3, f"MCQ #{q['id']} 詳細解析步驟不足 3 項"

    for q in essay_list:
        assert q["stem"], f"問答題 #{q['id']} 缺少題幹"
        assert len(q["keyPoints"]) >= 3, f"問答題 #{q['id']} 關鍵考點不足 3 項"
        assert len(q["rubric"]) >= 3, f"問答題 #{q['id']} 評分規準不足 3 項"
        assert len(q["standardAnswer"]) > 100, f"問答題 #{q['id']} 標準解答過短"
        assert q["practicalCommands"], f"問答題 #{q['id']} 缺少實務指令"
        assert q["examTips"], f"問答題 #{q['id']} 缺少考場提點"

    print(f"  ✓ 400 題題庫完美檢核: 200 題單選 + 200 題問答，100% 獨立無重複！")

    # 4. 檢核講義資料 (notes-data.js)
    with open(os.path.join(assets_dir, "notes-data.js"), "r", encoding="utf-8") as f:
        notes_raw = f.read()
    n_start = notes_raw.find("[")
    n_end = notes_raw.rfind("]") + 1
    notes_data = json.loads(notes_raw[n_start:n_end])

    assert len(notes_data) == 6, f"講義模組數應為 6，實際為: {len(notes_data)}"
    total_sections = sum(len(m["sections"]) for m in notes_data)
    assert total_sections >= 24, f"講義小節數應 >= 24，實際為: {total_sections}"
    print(f"  ✓ 講義庫驗證通過: 6 大模組，共 {total_sections} 個深度技術小節。")

    # 5. 檢核實務模擬 (sim-data.js)
    with open(os.path.join(assets_dir, "sim-data.js"), "r", encoding="utf-8") as f:
        sim_raw = f.read()
    assert "TDCC_SIM_DATA" in sim_raw
    assert "powershell" in sim_raw
    assert "gpoLab" in sim_raw
    assert "edrLab" in sim_raw
    assert "vSphereLab" in sim_raw
    print("  ✓ 實務操作模擬器驗證通過: 涵蓋 PowerShell、GPO、EDR、vSphere 四大實驗室！")

    print("=" * 70)
    print("【檢核成功】所有 400 題題目、講義、模擬實驗室與前端應用完全通過測試！")
    print("=" * 70)

if __name__ == "__main__":
    run_verification()
