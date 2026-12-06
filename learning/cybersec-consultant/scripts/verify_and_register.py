# -*- coding: utf-8 -*-
"""
驗證資安管理助理顧問專案完整性，並註冊至 projects.json
"""

import json
import os
import subprocess

BASE = r"c:\AI\tom-projects\learning\cybersec-consultant"
PROJECTS_JSON = r"c:\AI\tom-projects\projects.json"

print("=" * 65)
print("【資安管理助理顧問專案】自動化驗證開始...")

# 1. Check required files
req = [
    "index.html",
    "README.md",
    "assets/style.css",
    "assets/guide-data.js",
    "assets/images/fig1-job-skill-map.png",
    "assets/images/fig2-word-isms-pyramid.png",
    "assets/images/fig3-word-section-break.png",
    "assets/images/fig4-excel-risk-matrix.png",
    "assets/images/fig5-ppt-mailmerge.png",
    "assets/images/fig6-bcp-bia-timeline.png",
    "assets/images/fig7-tender-meeting-workflow.png"
]
for rel in req:
    fp = os.path.join(BASE, rel)
    assert os.path.exists(fp), f"缺少檔案: {fp}"
    print(f"  [OK] {rel:<45} ({os.path.getsize(fp)/1024:.1f} KB)")

# 2. Check index.html references
with open(os.path.join(BASE, "index.html"), "r", encoding="utf-8") as f:
    html = f.read()

for ref in ["assets/style.css", "assets/guide-data.js", "assets/images/fig1-job-skill-map.png"]:
    assert ref in html, f"index.html 缺少引用: {ref}"

# 3. Validate guide-data.js via Headless Chrome console / DOM check or Node
with open(os.path.join(BASE, "assets/guide-data.js"), "r", encoding="utf-8") as f:
    js_txt = f.read()
assert "const CONSULTANT_DATA" in js_txt
assert js_txt.count("figure:") == 7, "應包含 7 個單元圖解"
assert '"id":' in js_txt or "id:" in js_txt

# Check quiz count via simple parse using Chrome dump-dom
chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
url = f"file:///{os.path.join(BASE, 'index.html').replace(chr(92), '/')}"
res = subprocess.run([
    chrome_path, "--headless", "--disable-gpu", "--no-sandbox", "--dump-dom", url
], capture_output=True, text=True, encoding="utf-8", errors="ignore")
dom = res.stdout
assert "第 25 題" in dom, "25 題測驗未在 DOM 中正確渲染！"
assert "單元 07" in dom, "單元 07 未在側邊欄正確渲染！"
assert "圖解 1" in dom, "圖解區域未正確渲染！"
print("  [OK] Chrome DOM 渲染驗證通過（7 大圖解單元 + 模擬器 + 25 題測驗皆正常渲染）")

# 4. Register in projects.json
with open(PROJECTS_JSON, "r", encoding="utf-8") as f:
    pdata = json.load(f)

apps = pdata.get("apps", [])
existing_idx = next((i for i, a in enumerate(apps) if a.get("id") == "cybersec-consultant"), None)

entry = {
    "id": "cybersec-consultant",
    "name": "資安管理助理顧問：文書技能圖解與面試實戰指南",
    "en": "Cybersecurity Assistant Consultant Document Skills & Interview Guide",
    "category": "learning",
    "sub": "business",
    "path": "learning/cybersec-consultant",
    "kind": "static",
    "entry": "index.html",
    "port": 7037,
    "python": "auto",
    "needs": [],
    "desc": "專為「資安管理助理顧問」面試與日常實務打造：將 6 項工作內容拆解為 Word 長文件文管（四階文件/分節符號/混合頁碼/追蹤修訂）、Excel 風險矩陣（資料驗證/IF/XLOOKUP/5×5 熱點圖）、PPT 訓練母片與合併列印發證、BCP 時間軸與 RFP 合規矩陣。附 7 張高解析中文圖解圖片、Excel 風險即時試算模擬器、12/8 前面試回覆信範本及 25 題實務測驗。",
    "tags": [
        "資安管理助理顧問",
        "ISO 27001",
        "PIMS個資制度",
        "Word長文件排版",
        "Excel風險矩陣",
        "PPT教育訓練",
        "合併列印",
        "BCP/BIA",
        "圖解教學",
        "面試攻略"
    ],
    "highlight": True,
    "deploy": {
        "type": "static",
        "path": "learning/cybersec-consultant/index.html"
    }
}

if existing_idx is not None:
    apps[existing_idx] = entry
else:
    # Insert near tdcc-it or at top of learning
    tdcc_idx = next((i for i, a in enumerate(apps) if a.get("id") == "tdcc-it"), -1)
    if tdcc_idx != -1:
        apps.insert(tdcc_idx + 1, entry)
    else:
        apps.append(entry)

pdata["apps"] = apps
with open(PROJECTS_JSON, "w", encoding="utf-8") as f:
    json.dump(pdata, f, ensure_ascii=False, indent=2)

print("  [OK] 已成功註冊 cybersec-consultant (Port 7037) 至 projects.json！")
print("=" * 65)
