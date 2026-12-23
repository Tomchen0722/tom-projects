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
    "assets/speak.js",
    "assets/images/fig1-kuangyi-architecture.png",
    "assets/images/fig2-motor-drive-failures.png",
    "assets/images/fig3-nanostage-airbearing.png",
    "assets/images/fig4-vibration-isolation.png",
    "assets/images/fig5-power-vfd-diagnostics.png",
    "assets/images/fig6-sonic-flow-troubleshooting.png",
    "assets/images/fig7-multimeter-guide.png",
    "assets/images/fig8-oscilloscope-guide.png",
    "assets/images/fig9-beginner-discharge-continuity.png",
    "assets/images/fig10-oscilloscope-coupling-detail.png",
    "assets/images/fig11-multimeter-anatomy-full.png",
    "assets/images/fig12-oscilloscope-anatomy-full.png",
    "assets/images/fig13-probe-placement-voltage-res-cap.png",
    "assets/images/fig14-probe-placement-current-clamp.png",
    "assets/images/fig15-probe-placement-continuity.png",
    "assets/images/fig16-safe-capacitor-removal.png",
    "assets/images/fig17-resistor-types-and-id.png",
    "assets/images/fig18-capacitor-types-and-id.png",
    "assets/images/fig19-resistor-capacitor-calc.png",
    "assets/images/fig20-mech-oriental.png",
    "assets/images/fig21-mech-nsk.png",
    "assets/images/fig22-mech-toyo.png",
    "assets/images/fig23-mech-suruga.png",
    "assets/images/fig24-mech-thk.png",
    "assets/images/fig25-mech-kurashiki.png",
    "assets/images/fig26-mech-sonic.png",
    "assets/images/fig27-mech-abb.png",
    "assets/images/fig28-mech-cosel.png"
]

for r in req:
    fp = os.path.join(BASE, r)
    assert os.path.exists(fp), f"缺少關鍵檔案: {fp}"
    print(f"  [OK] {r:<48} ({os.path.getsize(fp)/1024:.1f} KB)")

# Chrome headless DOM render verification
url = f"file:///{os.path.join(BASE, 'index.html').replace(chr(92), '/')}"
res = subprocess.run([
    CHROME, "--headless", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=2000", "--dump-dom", url
], capture_output=True, text=True, encoding="utf-8", errors="ignore")

dom = res.stdout
assert "Oriental Motor（東方馬達）" in dom or "Oriental Motor" in dom, "側邊欄未渲染東方馬達"
assert "COSEL" in dom, "側邊欄未渲染 COSEL"
assert "第 52 題" in dom, "52 題測驗未完整渲染"
assert "Multimeter" in dom and "DC Voltage" in dom, "三用電表分頁未渲染"
assert "Oscilloscope" in dom and "Alternating Coupling" in dom, "示波器耦合說明未渲染"
assert "Probe Comp" in dom and "SINGLE" in dom, "示波器外觀按鈕說明未渲染"
assert "Clamp Meter" in dom and "Solder Sucker" in dom, "探棒擺法與電容安全拆取說明未渲染"
assert "Resistor" in dom and "MLCC" in dom, "電阻電容種類與辨識未渲染"
assert "0.1 μF" in dom and "20 Ω" in dom, "電阻電容計算機未正常計算"
assert "tab-mech" in dom and "Dial Indicator" in dom and "Auto-Tuning" in dom and "ID Run" in dom, "設備構造與調校大全分頁未完整渲染"
assert "最容易壞掉的地方" in dom, "易損壞解析內容應正常顯示"
assert "微米" in dom, "螺桿解析度計算機未正常計算"
assert "小時" in dom, "電容壽命計算機未正常計算"
spk_count = dom.count('class="spk-btn"')
assert spk_count >= 50, f"應自動掛載大量英文發音按鈕，實際僅: {spk_count}"
print(f"  [OK] Chrome Headless DOM 渲染檢核通過（共自動注入 {spk_count} 個英文發音按鈕！）")

# Register in projects.json
with open(PROJECTS_JSON, "r", encoding="utf-8") as f:
    pdata = json.load(f)

apps = pdata.get("apps", [])
existing_idx = next((i for i, a in enumerate(apps) if a.get("id") == "kuangyi-tech"), None)

entry = {
    "id": "kuangyi-tech",
    "name": "廣億科技代理品牌：高中程度白話技術手冊與故障圖解",
    "en": "Kuang Yi Tech Product Plain-Language Handbook & Troubleshooting Guide",
    "category": "learning",
    "sub": "dev",
    "path": "learning/kuangyi-tech",
    "kind": "static",
    "entry": "index.html",
    "port": 7038,
    "python": "auto",
    "needs": [],
    "desc": "以高中物理＋生活比喻讓初學者一看就懂！全面拆解廣億科技三大領域暨 9 大代理品牌之原理、「各品牌專屬設備機械構造剖面、逐一零件詳解與精度調校 SOP」暨最容易壞掉的地方，並收錄零基礎「三用電表＆示波器外觀按鍵、探棒擺法、電容安全拆取放電、電阻電容辨識與串並聯計算機」，附 28 張高清白話圖解、現場模擬器、全頁自動英文發音與 52 題白話測驗。",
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
        "三用電表",
        "示波器",
        "電子機構排查",
        "英文語音發音"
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
