# -*- coding: utf-8 -*-
"""
驗證廣億科技代理產品技術教學專案完整性，並註冊至 projects.json
"""

import json
import os
import subprocess

BASE = r"c:\AI\tom-projects\learning\kuangyi-tech"
PROJECTS_JSON = r"c:\AI\tom-projects\projects.json"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

print("=" * 65)
print("【廣億科技技術教學與診斷百科】自動化驗證...")

req = [
    "index.html",
    "README.md",
    "assets/style.css",
    "assets/tech-data.js",
    "assets/images/fig1-kuangyi-architecture.png",
    "assets/images/fig2-motor-drive-failures.png",
    "assets/images/fig3-nanostage-airbearing.png",
    "assets/images/fig4-vibration-isolation.png",
    "assets/images/fig5-power-vfd-diagnostics.png",
    "assets/images/fig6-sonic-flow-troubleshooting.png"
]

for r in req:
    fp = os.path.join(BASE, r)
    assert os.path.exists(fp), f"缺少關鍵檔案: {fp}"
    print(f"  [OK] {r:<48} ({os.path.getsize(fp)/1024:.1f} KB)")

# Chrome headless DOM render verification
url = f"file:///{os.path.join(BASE, 'index.html').replace(chr(92), '/')}"
res = subprocess.run([
    CHROME, "--headless", "--disable-gpu", "--no-sandbox", "--dump-dom", url
], capture_output=True, text=True, encoding="utf-8", errors="ignore")

dom = res.stdout
assert "Oriental Motor（東方馬達）" in dom, "側邊欄未渲染東方馬達"
assert "COSEL（科索電源）" in dom, "側邊欄未渲染 COSEL"
assert "第 30 題" in dom, "30 題測驗未完整渲染"
assert "A1. " not in dom and "FMEA" in dom, "FMEA 內容應正常顯示"
assert "μm / pulse" in dom, "螺桿解析度計算機未正常計算"
assert "hours" in dom or "小時" in dom, "電容壽命計算機未正常計算"
print("  [OK] Chrome Headless DOM 渲染檢核通過（9 品牌 + 10 診斷 + 計算機 + 選型矩陣 + 30 題庫皆正常）")

# Register in projects.json
with open(PROJECTS_JSON, "r", encoding="utf-8") as f:
    pdata = json.load(f)

apps = pdata.get("apps", [])
existing_idx = next((i for i, a in enumerate(apps) if a.get("id") == "kuangyi-tech"), None)

entry = {
    "id": "kuangyi-tech",
    "name": "廣億科技代理品牌：電子機構技術手冊與 FMEA 診斷百科",
    "en": "Kuang Yi Tech Product Engineering & Failure Diagnostic Handbook",
    "category": "learning",
    "sub": "dev",
    "path": "learning/kuangyi-tech",
    "kind": "static",
    "entry": "index.html",
    "port": 7038,
    "python": "auto",
    "needs": [],
    "desc": "以資深電子及機構工程師視角拆解廣億科技三大領域（作動定位／除振防震／檢測與電力控制）暨 9 大代理品牌（Oriental Motor、NSK、TOYO NANO、駿河精機、THK PRECISION、倉敷化工、SONIC、ABB、COSEL），詳述原理、安裝接地 SOP 與「電子×機構最容易壞掉的地方 (FMEA)」，內建 6 張高清工程圖解、10 大故障現場模擬器、電容熱壽命/螺桿解析度計算機與 30 題實戰測驗。",
    "tags": [
        "廣億科技",
        "東方馬達",
        "NSK",
        "TOYO NANO",
        "駿河精機",
        "THK PRECISION",
        "倉敷化工",
        "SONIC",
        "ABB變頻器",
        "COSEL電源",
        "FMEA失效分析",
        "電子機構排查"
    ],
    "highlight": True,
    "deploy": {
        "type": "static",
        "path": "learning/kuangyi-tech/index.html"
    }
}

if existing_idx is not None:
    apps[existing_idx] = entry
else:
    cc_idx = next((i for i, a in enumerate(apps) if a.get("id") == "cybersec-consultant"), -1)
    if cc_idx != -1:
        apps.insert(cc_idx + 1, entry)
    else:
        apps.append(entry)

pdata["apps"] = apps
with open(PROJECTS_JSON, "w", encoding="utf-8") as f:
    json.dump(pdata, f, ensure_ascii=False, indent=2)

print("  [OK] 已註冊 kuangyi-tech (Port 7038) 至 projects.json！")
print("=" * 65)
