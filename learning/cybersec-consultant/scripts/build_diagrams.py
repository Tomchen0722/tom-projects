# -*- coding: utf-8 -*-
"""
產生 7 張高解析度 (2x Retina) 繁體中文圖解圖片 (PNG)
用於「資安管理助理顧問 — 文書實戰技能與面試攻略」
"""

import os
import subprocess

IMG_DIR = r"c:\AI\tom-projects\learning\cybersec-consultant\assets\images"
HTML_DIR = r"c:\AI\tom-projects\learning\cybersec-consultant\scripts\diagrams_html"
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(HTML_DIR, exist_ok=True)

COMMON_CSS = """
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Microsoft JhengHei", "Noto Sans TC", "Segoe UI", sans-serif;
    background: #f1f5f9;
    color: #0f172a;
    width: 1280px;
    padding: 28px;
  }
  .canvas {
    background: #ffffff;
    border-radius: 18px;
    border: 2px solid #cbd5e1;
    box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
    overflow: hidden;
  }
  .banner {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
    color: #ffffff;
    padding: 20px 28px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .banner-tag {
    background: rgba(56, 189, 248, 0.2);
    border: 1px solid #38bdf8;
    color: #bae6fd;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
  }
  .banner h1 { font-size: 24px; font-weight: 800; letter-spacing: 0.5px; }
  .banner p { font-size: 14px; color: #cbd5e1; margin-top: 4px; }
  .body-pad { padding: 24px 28px; }
  .step-badge {
    display: inline-block;
    background: #1d4ed8;
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
    padding: 2px 10px;
    border-radius: 999px;
    margin-right: 6px;
  }
  .kbd {
    display: inline-block;
    background: #e2e8f0;
    border: 1px solid #94a3b8;
    border-bottom-width: 2px;
    border-radius: 4px;
    padding: 1px 6px;
    font-family: Consolas, monospace;
    font-size: 12px;
    font-weight: 700;
    color: #1e293b;
  }
"""

DIAGRAMS = []

# ==============================================================================
# Fig 1: 6 大工作內容 × 核心文書技能全景圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig1-job-skill-map",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 1｜資安管理助理顧問：6 大工作內容 × 核心文書技能全景對照</h1>
          <p>將招募條件精準轉化為 Word / Excel / PowerPoint / PDF 日常產出物與稽核佐證能力</p>
        </div>
        <span class="banner-tag">FIG. 01 全景圖</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
          <!-- Card 1 -->
          <div style="border:2px solid #3b82f6; border-radius:12px; padding:16px; background:#eff6ff;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#1d4ed8; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 1：資安/個資制度與驗證</span>
              <span style="font-size:12px; font-weight:800; color:#1e40af;">Word + 文管</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>ISMS 四階文件、適用性聲明書 (SoA)、矯正措施表 (CAR)<br>
              <strong>必備操作：</strong><br>
              • 多層次清單與樣式統一排版<br>
              • 頁首文管表（版次/核准/跨頁重複）<br>
              • 追蹤修訂與「比較文件」核對差異
            </div>
          </div>

          <!-- Card 2 -->
          <div style="border:2px solid #8b5cf6; border-radius:12px; padding:16px; background:#f5f3ff;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#6d28d9; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 2：專案投標與履約彙整</span>
              <span style="font-size:12px; font-weight:800; color:#5b21b6;">Word + PDF + Excel</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>服務建議書 (RFP)、合規矩陣、期中/期末履約交付包<br>
              <strong>必備操作：</strong><br>
              • 分節符號切換羅馬/阿拉伯頁碼<br>
              • 多人文件合併與樣式清洗不跑版<br>
              • PDF 標題書籤與電子投標加密輸出
            </div>
          </div>

          <!-- Card 3 -->
          <div style="border:2px solid #10b981; border-radius:12px; padding:16px; background:#ecfdf5;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#047857; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 3：資訊安全教育訓練</span>
              <span style="font-size:12px; font-weight:800; color:#065f46;">PPT + 合併列印</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>訓練教材簡報、講義手冊、簽到表、完訓證書、滿意度報告<br>
              <strong>必備操作：</strong><br>
              • Slide Master 投影片母片統一 CI<br>
              • 每頁 3 張講義含筆記欄 / 轉 Word<br>
              • Word + Excel 合併列印批次發證
            </div>
          </div>

          <!-- Card 4 -->
          <div style="border:2px solid #ef4444; border-radius:12px; padding:16px; background:#fef2f2;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#b91c1c; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 4：組織風險與業務持續</span>
              <span style="font-size:12px; font-weight:800; color:#991b1b;">Excel 函數與矩陣</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>資產盤點清冊、風險評鑑表 (RTP)、BIA 衝擊表、BCP 演練報告<br>
              <strong>必備操作：</strong><br>
              • 資料驗證下拉選單鎖定填寫規範<br>
              • <code style="background:#fee2e2;padding:1px 4px;">IF / MAX / XLOOKUP</code> 自動評級<br>
              • 條件格式 5×5 紅黃綠燈風險矩陣
            </div>
          </div>

          <!-- Card 5 -->
          <div style="border:2px solid #f59e0b; border-radius:12px; padding:16px; background:#fffbeb;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#b45309; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 5：溝通簡報與客戶關係</span>
              <span style="font-size:12px; font-weight:800; color:#92400e;">PPT + 商務文書</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>啟動會議簡報、雙週進度報告、會議紀錄 (MOM)、商務信件<br>
              <strong>必備操作：</strong><br>
              • 金字塔結論先行簡報結構化表達<br>
              • 五欄法會議紀錄（決議/Owner/Due）<br>
              • 委婉催收資料之客戶追蹤信模板
            </div>
          </div>

          <!-- Card 6 -->
          <div style="border:2px solid #06b6d4; border-radius:12px; padding:16px; background:#ecfeff;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span style="background:#0e7490; color:#fff; padding:3px 10px; border-radius:6px; font-weight:700; font-size:13px;">工作 6：主動細心與自我管理</span>
              <span style="font-size:12px; font-weight:800; color:#155e75;">甘特圖 + 版控規範</span>
            </div>
            <div style="font-size:13px; color:#1e293b; line-height:1.55;">
              <strong>核心產出：</strong>多客戶專案甘特圖、稽核前檢核清單、標準檔名規範<br>
              <strong>必備操作：</strong><br>
              • <code style="background:#cffafe;padding:1px 4px;">YYYYMMDD_客戶_檔名_v1.0</code> 命名法<br>
              • Excel 條件格式動態甘特進度條<br>
              • 交件前 15 項防呆自檢 SOP
            </div>
          </div>
        </div>

        <!-- Bottom synthesis bar -->
        <div style="margin-top:18px; background:#0f172a; color:#f8fafc; border-radius:12px; padding:14px 20px; display:flex; align-items:center; justify-content:space-between;">
          <div style="font-size:14px;">
            <strong style="color:#38bdf8;">💡 面試轉化核心優勢：</strong>
            20+ 年半導體精密設備維運底蘊 ＝ <strong>零失誤 SOP 執行力 × 數據異常敏感度 × 跨部門設備/MIS 溝通經驗</strong>
          </div>
          <div style="background:#0284c7; padding:6px 14px; border-radius:8px; font-size:13px; font-weight:700; white-space:nowrap;">
            助理顧問＝把複雜制度落地為精準文書
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 2: ISMS 四階文件金字塔與 Word 文管控制框操作圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig2-word-isms-pyramid",
    "width": 1280,
    "height": 700,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 2｜ISO 27001 / PIMS 四階文件金字塔與 Word 文管排版實務</h1>
          <p>對應工作內容 1：協助客戶建立與維護管理制度，確保版次正確、目錄自動連動並通過第三方稽核</p>
        </div>
        <span class="banner-tag">FIG. 02 WORD 文管圖解</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 440px 1fr; gap: 22px;">
        <!-- Left: Pyramid -->
        <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:18px;">
          <h3 style="font-size:16px; color:#1e3a8a; margin-bottom:14px; text-align:center;">ISMS / PIMS 四階文件架構</h3>
          <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
            <div style="width:52%; background:linear-gradient(135deg,#1e3a8a,#2563eb); color:#fff; padding:12px; border-radius:10px; text-align:center;">
              <div style="font-size:14px; font-weight:800;">一階：政策 Policy</div>
              <div style="font-size:11px; opacity:0.9;">最高指導原則 (例: ISMS-M-001)</div>
            </div>
            <div style="font-size:14px; color:#64748b;">▼ 往下展開具體作法</div>
            <div style="width:68%; background:linear-gradient(135deg,#0284c7,#0ea5e9); color:#fff; padding:12px; border-radius:10px; text-align:center;">
              <div style="font-size:14px; font-weight:800;">二階：程序書 Procedure</div>
              <div style="font-size:11px; opacity:0.9;">誰/何時/做什麼 (例: ISMS-P-004 風險評鑑)</div>
            </div>
            <div style="font-size:14px; color:#64748b;">▼ 往下展開作業細節</div>
            <div style="width:84%; background:linear-gradient(135deg,#0d9488,#14b8a6); color:#fff; padding:12px; border-radius:10px; text-align:center;">
              <div style="font-size:14px; font-weight:800;">三階：作業指導書 WI</div>
              <div style="font-size:11px; opacity:0.9;">標準步驟與設定參數 (例: ISMS-W-012 防火牆規則)</div>
            </div>
            <div style="font-size:14px; color:#64748b;">▼ 留下稽核執行的證據</div>
            <div style="width:100%; background:linear-gradient(135deg,#475569,#64748b); color:#fff; padding:12px; border-radius:10px; text-align:center;">
              <div style="font-size:14px; font-weight:800;">四階：表單與紀錄 Form / Record</div>
              <div style="font-size:11px; opacity:0.9;">已填寫簽核之證據 (例: ISMS-F-008 權限申請單)</div>
            </div>
          </div>
          <div style="margin-top:16px; background:#fef3c7; border-left:4px solid #d97706; padding:10px 12px; font-size:12px; color:#78350f; line-height:1.5;">
            <strong>稽核鐵則：</strong>「說、寫、做」一致！<br>程序書寫「每半年盤點」，四階紀錄就必須拿得出一年兩次的盤點簽核表。
          </div>
        </div>

        <!-- Right: Word Document Mockup -->
        <div style="background:#ffffff; border:2px solid #94a3b8; border-radius:12px; overflow:hidden; display:flex; flex-direction:column;">
          <!-- Simulated Word Ribbon -->
          <div style="background:#185abd; color:#fff; padding:8px 14px; font-size:12px; display:flex; justify-content:space-between; align-items:center;">
            <span><strong>Microsoft Word</strong> — ISMS-P-004_風險管理程序書_v1.2.docx</span>
            <span style="background:rgba(255,255,255,0.2); padding:2px 8px; border-radius:4px;">常用 │ 插入 │ 版面配置 │ 參照 │ 校閱</span>
          </div>

          <div style="padding:16px 20px; flex:1; display:flex; flex-direction:column; gap:12px; background:#f8fafc;">
            <!-- Step 1: Header Control Box -->
            <div style="background:#fff; border:2px dashed #2563eb; border-radius:8px; padding:10px;">
              <div style="font-size:12px; font-weight:800; color:#1d4ed8; margin-bottom:6px;">
                <span class="step-badge">步驟 1</span> 頁首文管控制框（連點頁首兩下 → 插入 2×4 表格 → 跨頁自動重複）
              </div>
              <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:center;">
                <tr>
                  <td rowspan="2" style="border:1px solid #334155; padding:6px; font-weight:800; width:28%; background:#f1f5f9;">〇〇科技股份有限公司<br><span style="color:#1e40af;">資安管理制度文件</span></td>
                  <td style="border:1px solid #334155; padding:4px; font-weight:700; width:16%; background:#e2e8f0;">文件編號</td>
                  <td style="border:1px solid #334155; padding:4px; width:22%;">ISMS-P-004</td>
                  <td style="border:1px solid #334155; padding:4px; font-weight:700; width:14%; background:#e2e8f0;">版次</td>
                  <td style="border:1px solid #334155; padding:4px;">v1.2 (公開/內部)</td>
                </tr>
                <tr>
                  <td style="border:1px solid #334155; padding:4px; font-weight:700; background:#e2e8f0;">文件名稱</td>
                  <td style="border:1px solid #334155; padding:4px; font-weight:700;">風險評鑑與處理程序書</td>
                  <td style="border:1px solid #334155; padding:4px; font-weight:700; background:#e2e8f0;">頁次</td>
                  <td style="border:1px solid #334155; padding:4px;">第 <span style="color:#dc2626;font-weight:700;">{PAGE}</span> 頁 / 共 <span style="color:#dc2626;font-weight:700;">{NUMPAGES}</span> 頁</td>
                </tr>
              </table>
            </div>

            <!-- Step 2: Styles & Multilevel List -->
            <div style="background:#fff; border:2px dashed #0d9488; border-radius:8px; padding:10px;">
              <div style="font-size:12px; font-weight:800; color:#0f766e; margin-bottom:6px;">
                <span class="step-badge" style="background:#0d9488;">步驟 2</span> 套用「多層次清單」＋「樣式 (標題 1~3)」嚴禁手動輸入 1.1 編號
              </div>
              <div style="font-size:12px; line-height:1.65; color:#1e293b; padding-left:6px;">
                <div><strong style="color:#0f172a;">1. 目的</strong> <span style="color:#64748b;">← 套用「標題 1」（自動更新目錄來源）</span></div>
                <div style="padding-left:18px;"><strong>1.1 適用範圍</strong> <span style="color:#64748b;">← 套用「標題 2」（按下 Tab 鍵自動縮排降階）</span></div>
                <div style="padding-left:36px;">1.1.1 資產清查週期：依據 <span style="background:#dbeafe;padding:1px 4px;border-radius:3px;">參照 → 交互參照 [附表 A-01]</span> 每年至少一次。</div>
              </div>
            </div>

            <!-- Step 3: Track Changes -->
            <div style="background:#fff; border:2px dashed #dc2626; border-radius:8px; padding:10px;">
              <div style="font-size:12px; font-weight:800; color:#b91c1c; margin-bottom:6px;">
                <span class="step-badge" style="background:#dc2626;">步驟 3</span> 校閱 → 開啟「追蹤修訂」(<span class="kbd">Ctrl+Shift+E</span>) 與「比較文件」應對第三方稽核
              </div>
              <div style="font-size:12px; line-height:1.6; background:#fff5f5; padding:8px; border-radius:6px; border:1px solid #fecaca;">
                <span style="text-decoration:line-through; color:#dc2626;">權限審查每年執行一次</span>
                <span style="color:#dc2626; text-decoration:underline; font-weight:700;"> 高特權帳號審查每季執行一次，一般帳號每半年執行一次</span>
                <span style="background:#fef08a; color:#854d0e; padding:1px 6px; border-radius:4px; margin-left:8px; font-size:11px;">💬 [註解] 依稽核 CAR-02 修訂</span>
              </div>
            </div>

            <!-- Step 4: Auto TOC & Revision Table -->
            <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:8px; padding:10px; font-size:12px; color:#1e3a8a;">
              <span class="step-badge" style="background:#1e40af;">步驟 4</span>
              完稿必按 <span class="kbd">Ctrl+A</span> 全選 → 按 <span class="kbd">F9</span> 一鍵強制更新所有目錄頁碼與交互參照編號！
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 3: 投標服務建議書「分節符號 + 頁碼切換 + PDF書籤」神操作圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig3-word-section-break",
    "width": 1280,
    "height": 660,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 3｜標案／履約長文件必考絕技：分節符號、混合頁碼與 PDF 書籤輸出</h1>
          <p>對應工作內容 2：服務建議書、期中期末報告排版（解決封面無頁碼、目錄羅馬字、正文第 1 頁重新起算難題）</p>
        </div>
        <span class="banner-tag">FIG. 03 長文件分節圖解</span>
      </div>
      <div class="body-pad">
        <!-- 3-Section Visual Timeline -->
        <div style="display:grid; grid-template-columns: 1fr 70px 1fr 70px 1fr; align-items:stretch; gap:0; margin-bottom:20px;">
          <!-- Section 1 -->
          <div style="border:2px solid #64748b; border-radius:12px; padding:16px; background:#f8fafc;">
            <div style="background:#475569; color:#fff; padding:4px 10px; border-radius:6px; font-size:13px; font-weight:800; display:inline-block; margin-bottom:10px;">
              第 1 節 (Section 1)：封面頁
            </div>
            <div style="background:#fff; border:1px solid #cbd5e1; height:140px; border-radius:8px; padding:12px; display:flex; flex-direction:column; justify-content:space-between; text-align:center;">
              <div style="font-weight:800; color:#0f172a; font-size:15px;">〇〇機關資安委外專案<br>服務建議書</div>
              <div style="font-size:11px; color:#64748b;">投標廠商：〇〇資安顧問公司</div>
              <div style="border-top:1px dashed #cbd5e1; padding-top:6px; font-size:12px; color:#dc2626; font-weight:700;">
                頁尾：【無頁碼】（勾選「首頁不同」）
              </div>
            </div>
            <div style="margin-top:10px; font-size:12px; color:#334155;">
              <strong>關鍵設定：</strong><br>
              頁首及頁尾工具 → 勾選 <code>☑ 首頁不同</code>
            </div>
          </div>

          <!-- Arrow Break 1 -->
          <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:4px;">
            <div style="background:#fef2f2; border:2px solid #ef4444; color:#b91c1c; border-radius:8px; padding:6px 4px; font-size:11px; font-weight:800; writing-mode: horizontal-tb;">
              分節符號<br>下一頁
            </div>
            <div style="font-size:22px; color:#ef4444; font-weight:800;">➜</div>
          </div>

          <!-- Section 2 -->
          <div style="border:2px solid #0284c7; border-radius:12px; padding:16px; background:#f0f9ff;">
            <div style="background:#0284c7; color:#fff; padding:4px 10px; border-radius:6px; font-size:13px; font-weight:800; display:inline-block; margin-bottom:10px;">
              第 2 節 (Section 2)：目錄／圖表目錄
            </div>
            <div style="background:#fff; border:1px solid #bae6fd; height:140px; border-radius:8px; padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="font-size:12px; line-height:1.5;">
                <strong>目 錄</strong><br>
                第一章 專案概述 ............ 1<br>
                第二章 團隊組織 ............ 5
              </div>
              <div style="border-top:1px dashed #bae6fd; padding-top:6px; font-size:12px; color:#0284c7; font-weight:800; text-align:center;">
                頁尾：頁碼格式設為 i, ii, iii
              </div>
            </div>
            <div style="margin-top:10px; font-size:12px; color:#0c4a6e;">
              <strong>關鍵操作：</strong><br>
              1. 取消亮燈 <code>☒ 連結到前一節</code><br>
              2. 頁碼格式 → <code>i, ii, iii</code>，起始頁碼 <code>i</code>
            </div>
          </div>

          <!-- Arrow Break 2 -->
          <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:4px;">
            <div style="background:#fef2f2; border:2px solid #ef4444; color:#b91c1c; border-radius:8px; padding:6px 4px; font-size:11px; font-weight:800;">
              分節符號<br>下一頁
            </div>
            <div style="font-size:22px; color:#ef4444; font-weight:800;">➜</div>
          </div>

          <!-- Section 3 -->
          <div style="border:2px solid #16a34a; border-radius:12px; padding:16px; background:#f0fdf4;">
            <div style="background:#16a34a; color:#fff; padding:4px 10px; border-radius:6px; font-size:13px; font-weight:800; display:inline-block; margin-bottom:10px;">
              第 3 節 (Section 3)：正文第一章起
            </div>
            <div style="background:#fff; border:1px solid #bbf7d0; height:140px; border-radius:8px; padding:12px; display:flex; flex-direction:column; justify-content:space-between;">
              <div style="font-size:12px; line-height:1.5;">
                <strong>第一章 專案概述與服務目標</strong><br>
                1.1 專案背景與法規依據<br>
                依據資通安全管理法及 ISO 27001...
              </div>
              <div style="border-top:1px dashed #bbf7d0; padding-top:6px; font-size:12px; color:#15803d; font-weight:800; text-align:center;">
                頁尾：頁碼格式 1, 2, 3 (從 1 開始)
              </div>
            </div>
            <div style="margin-top:10px; font-size:12px; color:#14532d;">
              <strong>關鍵操作：</strong><br>
              1. 取消亮燈 <code>☒ 連結到前一節</code><br>
              2. 頁碼格式 → <code>1, 2, 3</code>，起始頁碼 <code>1</code>
            </div>
          </div>
        </div>

        <!-- Bottom 2 Boxes: Path + PDF Bookmark -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 18px;">
          <div style="background:#fffbeb; border:2px solid #f59e0b; border-radius:12px; padding:16px;">
            <h3 style="font-size:15px; color:#92400e; margin-bottom:8px;">⚠️ 分節操作防呆口訣：一定要開啟「顯示編輯標記 (¶)」</h3>
            <p style="font-size:13px; color:#78350f; line-height:1.6;">
              1. 在「常用」分頁點選 <strong>¶（顯示/隱藏編輯標記）</strong>，才能看見「分節符號(下一頁)」虛線。<br>
              2. 插入路徑：<strong>版面配置 → 分隔設定 → 分節符號：下一頁</strong>（切忌只按 Ctrl+Enter 分頁符號！）。<br>
              3. 若要雙面印刷裝訂：版面配置 → 版面設定 → <strong>裝訂線設 1 cm</strong> + 多頁選「<strong>頁碼對稱</strong>」。
            </p>
          </div>
          <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:12px; padding:16px;">
            <h3 style="font-size:15px; color:#1e40af; margin-bottom:8px;">📑 政府電子採購網／投標 PDF 書籤輸出步驟</h3>
            <p style="font-size:13px; color:#1e3a8a; line-height:1.6;">
              1. 另存新檔 → 存檔類型選 <strong>PDF (*.pdf)</strong> → 點擊下方「<strong>選項(O)...</strong>」。<br>
              2. 勾選 <code>☑ 使用下列項目建立書籤：標題</code>（讓評審點選左側書籤秒跳章節）。<br>
              3. 多份 PDF 合併（封面＋建議書＋證照掃描檔）後，檢查檔案大小是否符合標案限制（通常 ≤ 20~50 MB）。
            </p>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 4: Excel 資訊資產風險評鑑公式與 5×5 熱點矩陣圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig4-excel-risk-matrix",
    "width": 1280,
    "height": 700,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 4｜Excel 資產盤點、風險自動化公式與 5×5 風險熱點矩陣實作</h1>
          <p>對應工作內容 1 & 4：建立客戶資產清冊、計算風險值並產出風險處理計畫 (RTP)</p>
        </div>
        <span class="banner-tag">FIG. 04 EXCEL 風險矩陣</span>
      </div>
      <div class="body-pad">
        <!-- Simulated Excel Table -->
        <div style="border:2px solid #166534; border-radius:10px; overflow:hidden; margin-bottom:18px;">
          <div style="background:#217346; color:#fff; padding:8px 14px; font-size:13px; display:flex; justify-content:space-between;">
            <span><strong>Microsoft Excel</strong> — ISMS_資產盤點與風險評鑑表_v2.xlsx</span>
            <span>fx  =IF(I2>=12, "極高風險(RTP)", IF(I2>=6, "中風險(控管)", "低風險(接受)"))</span>
          </div>
          <table style="width:100%; border-collapse:collapse; font-size:12px; text-align:center;">
            <thead>
              <tr style="background:#e2e8f0; font-weight:800; color:#334155;">
                <th style="border:1px solid #cbd5e1; padding:6px;">資產編號 (A)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">資產名稱 (B)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">機密 C (C)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">完整 I (D)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">可用 A (E)</th>
                <th style="border:1px solid #cbd5e1; padding:6px; background:#dbeafe;">資產價值 (F)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">威脅機率 (G)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">弱點衝擊 (H)</th>
                <th style="border:1px solid #cbd5e1; padding:6px; background:#fef08a;">風險總分 (I)</th>
                <th style="border:1px solid #cbd5e1; padding:6px;">風險等級 (J)</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#fff;">
                <td style="border:1px solid #cbd5e1; padding:6px;">AST-DB-01</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:left;">客戶個資核心資料庫</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">3</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">3</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">3</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#eff6ff; font-family:Consolas;">=MAX(C2:E2) → <strong>3</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2 (中)</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">3 (高)</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#fef9c3; font-family:Consolas;">=F2*G2*H2 → <strong>18</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#fee2e2; color:#b91c1c; font-weight:800;">🔴 極高風險 (需 RTP)</td>
              </tr>
              <tr style="background:#f8fafc;">
                <td style="border:1px solid #cbd5e1; padding:6px;">AST-OA-09</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:left;">業務人員公用筆記型電腦</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#eff6ff; font-family:Consolas;">=MAX(C3:E3) → <strong>2</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2 (中)</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2 (中)</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#fef9c3; font-family:Consolas;">=F3*G3*H3 → <strong>8</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#fef3c7; color:#b45309; font-weight:800;">🟡 中風險 (控管)</td>
              </tr>
              <tr style="background:#fff;">
                <td style="border:1px solid #cbd5e1; padding:6px;">AST-PR-03</td>
                <td style="border:1px solid #cbd5e1; padding:6px; text-align:left;">大廳訪客公告顯示螢幕</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">1</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">1</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">1</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#eff6ff; font-family:Consolas;">=MAX(C4:E4) → <strong>1</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px;">1 (低)</td>
                <td style="border:1px solid #cbd5e1; padding:6px;">2 (中)</td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#fef9c3; font-family:Consolas;">=F4*G4*H4 → <strong>2</strong></td>
                <td style="border:1px solid #cbd5e1; padding:6px; background:#dcfce7; color:#15803d; font-weight:800;">🟢 低風險 (接受)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Bottom 2 Columns: 5x5 Heatmap + Key Excel Techniques -->
        <div style="display:grid; grid-template-columns: 500px 1fr; gap: 20px;">
          <!-- 5x5 Risk Matrix -->
          <div style="border:1px solid #cbd5e1; border-radius:12px; padding:16px; background:#f8fafc;">
            <h3 style="font-size:15px; color:#0f172a; margin-bottom:10px; text-align:center;">5×5 風險熱點矩陣 (發生機率 × 衝擊程度)</h3>
            <table style="width:100%; border-collapse:collapse; text-align:center; font-size:12px; font-weight:700;">
              <tr>
                <td style="padding:6px; width:80px; background:#e2e8f0;">極高 (5)</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">5</td>
                <td style="padding:8px; border:1px solid #fff; background:#fdba74; color:#9a3412;">10</td>
                <td style="padding:8px; border:1px solid #fff; background:#fca5a5; color:#991b1b;">15</td>
                <td style="padding:8px; border:1px solid #fff; background:#f87171; color:#fff;">20</td>
                <td style="padding:8px; border:1px solid #fff; background:#dc2626; color:#fff;">25</td>
              </tr>
              <tr>
                <td style="padding:6px; background:#e2e8f0;">高 (4)</td>
                <td style="padding:8px; border:1px solid #fff; background:#bbf7d0; color:#166534;">4</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">8</td>
                <td style="padding:8px; border:1px solid #fff; background:#fdba74; color:#9a3412;">12</td>
                <td style="padding:8px; border:1px solid #fff; background:#fca5a5; color:#991b1b;">16</td>
                <td style="padding:8px; border:1px solid #fff; background:#f87171; color:#fff;">20</td>
              </tr>
              <tr>
                <td style="padding:6px; background:#e2e8f0;">中 (3)</td>
                <td style="padding:8px; border:1px solid #fff; background:#bbf7d0; color:#166534;">3</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">6</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">9</td>
                <td style="padding:8px; border:1px solid #fff; background:#fdba74; color:#9a3412;">12</td>
                <td style="padding:8px; border:1px solid #fff; background:#fca5a5; color:#991b1b;">15</td>
              </tr>
              <tr>
                <td style="padding:6px; background:#e2e8f0;">低 (2)</td>
                <td style="padding:8px; border:1px solid #fff; background:#86efac; color:#14532d;">2</td>
                <td style="padding:8px; border:1px solid #fff; background:#bbf7d0; color:#166534;">4</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">6</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">8</td>
                <td style="padding:8px; border:1px solid #fff; background:#fdba74; color:#9a3412;">10</td>
              </tr>
              <tr>
                <td style="padding:6px; background:#e2e8f0;">極低 (1)</td>
                <td style="padding:8px; border:1px solid #fff; background:#86efac; color:#14532d;">1</td>
                <td style="padding:8px; border:1px solid #fff; background:#86efac; color:#14532d;">2</td>
                <td style="padding:8px; border:1px solid #fff; background:#bbf7d0; color:#166534;">3</td>
                <td style="padding:8px; border:1px solid #fff; background:#bbf7d0; color:#166534;">4</td>
                <td style="padding:8px; border:1px solid #fff; background:#fef08a; color:#854d0e;">5</td>
              </tr>
              <tr style="background:#e2e8f0; color:#334155;">
                <td style="padding:6px;">機率＼衝擊</td>
                <td>極低(1)</td><td>低(2)</td><td>中(3)</td><td>高(4)</td><td>極高(5)</td>
              </tr>
            </table>
          </div>

          <!-- Excel Operations -->
          <div style="border:1px solid #cbd5e1; border-radius:12px; padding:16px; background:#ffffff; display:flex; flex-direction:column; gap:10px;">
            <h3 style="font-size:15px; color:#166534;">顧問必學 4 大 Excel 實務操作步驟</h3>
            <div style="font-size:13px; line-height:1.55;">
              <span class="step-badge" style="background:#166534;">1</span> <strong>資料驗證鎖定下拉選單（防客戶亂填）</strong>：<br>
              選取 C~E 欄 → <code>資料 → 資料驗證 → 儲存格內允許：清單 → 來源輸入「1,2,3」</code>。
            </div>
            <div style="font-size:13px; line-height:1.55;">
              <span class="step-badge" style="background:#166534;">2</span> <strong>跨表帶出 Annex A 控制措施</strong>：<br>
              <code>=XLOOKUP(K2, '控制項總表'!$A:$A, '控制項總表'!$B:$B, "查無條文")</code>（或 <code>VLOOKUP</code>）。
            </div>
            <div style="font-size:13px; line-height:1.55;">
              <span class="step-badge" style="background:#166534;">3</span> <strong>條件式格式自動亮燈警示</strong>：<br>
              選取 J 欄 → <code>常用 → 條件式格式設定 → 醒目提示儲存格規則 → 等於「極高風險」設紅底白字</code>。
            </div>
            <div style="font-size:13px; line-height:1.55;">
              <span class="step-badge" style="background:#166534;">4</span> <strong>樞紐分析表一秒產出各部門風險報告</strong>：<br>
              點選表格任意格 → <code>插入 → 樞紐分析表</code> → 列：部門別 / 欄：風險等級 / 值：資產編號計數。
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 5: 教育訓練籌備：PPT 母片 + 講義匯出 + Word/Excel 合併列印圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig5-ppt-mailmerge",
    "width": 1280,
    "height": 640,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 5｜資安教育訓練籌備：PPT 簡報母片輸出 ＋ 合併列印批次發證</h1>
          <p>對應工作內容 3：課程規劃、講師講義準備、簽到清冊整理與百人完訓證書自動產出</p>
        </div>
        <span class="banner-tag">FIG. 05 簡報與合併列印</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 22px;">
        <!-- Left: PPT Master & Handouts -->
        <div style="border:2px solid #d97706; border-radius:12px; padding:18px; background:#fffbeb;">
          <h3 style="font-size:16px; color:#b45309; margin-bottom:12px;">📽️ PowerPoint 課程簡報與講義產出流程</h3>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
              <div style="font-size:13px; font-weight:800; color:#92400e;"><span class="step-badge" style="background:#d97706;">Step 1</span> 投影片母片統一 CI 設計</div>
              <div style="font-size:12px; color:#451a03; margin-top:4px; line-height:1.55;">
                路徑：<strong>檢視 → 投影片母片 (Slide Master)</strong><br>
                將客戶公司 Logo、頁碼、版權字樣放於第 1 張最上層母片，全份 60 頁簡報自動套用且無法被誤拖移。
              </div>
            </div>
            <div style="background:#fff; border:1px solid #fde68a; border-radius:8px; padding:12px;">
              <div style="font-size:13px; font-weight:800; color:#92400e;"><span class="step-badge" style="background:#d97706;">Step 2</span> 講師講授腳本 vs 學員紙本講義</div>
              <div style="font-size:12px; color:#451a03; margin-top:4px; line-height:1.55;">
                • <strong>備忘稿寫重點</strong>：授課時開「簡報者檢視 (<span class="kbd">Alt+F5</span>)」看講稿，學員畫面乾淨精簡。<br>
                • <strong>印製學員講義</strong>：<code>檔案 → 列印 → 設定「每頁 3 張投影片」</code>，右側自動出現橫線筆記欄！<br>
                • <strong>產出 Word 圖文講義</strong>：<code>檔案 → 匯出 → 建立講義 → 含空白線條之備忘錄</code>。
              </div>
            </div>
            <div style="background:#fef3c7; border-radius:8px; padding:10px 12px; font-size:12px; color:#78350f;">
              <strong>內嵌字型保命技巧：</strong>交給外部講師或現場筆電前，勾選「<code>儲存時將字型內嵌在檔案中</code>」，防止字體跑版！
            </div>
          </div>
        </div>

        <!-- Right: Mail Merge -->
        <div style="border:2px solid #2563eb; border-radius:12px; padding:18px; background:#eff6ff;">
          <h3 style="font-size:16px; color:#1d4ed8; margin-bottom:12px;">🎓 Excel ＋ Word 合併列印：1 分鐘產出 100 張證書</h3>
          <div style="display:flex; flex-direction:column; gap:10px;">
            <!-- Source Excel -->
            <div style="background:#fff; border:1px solid #93c5fd; border-radius:8px; padding:10px;">
              <div style="font-size:12px; font-weight:800; color:#166534; margin-bottom:4px;">① 資料來源：學員完訓名單.xlsx（必須有明確第一列欄位名）</div>
              <table style="width:100%; border-collapse:collapse; font-size:11px; text-align:center;">
                <tr style="background:#dcfce7; font-weight:800;">
                  <td style="border:1px solid #86efac; padding:3px;">姓名</td>
                  <td style="border:1px solid #86efac; padding:3px;">部門</td>
                  <td style="border:1px solid #86efac; padding:3px;">測驗成績</td>
                  <td style="border:1px solid #86efac; padding:3px;">證書編號</td>
                </tr>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:3px;">王小明</td>
                  <td style="border:1px solid #cbd5e1; padding:3px;">資訊部</td>
                  <td style="border:1px solid #cbd5e1; padding:3px;">92 分</td>
                  <td style="border:1px solid #cbd5e1; padding:3px;">TD-2026-001</td>
                </tr>
              </table>
            </div>

            <div style="text-align:center; font-size:13px; color:#1d4ed8; font-weight:800;">
              ▼ Word「郵件 → 選取收件者 → 使用現有清單」導入 Excel
            </div>

            <!-- Word Template -->
            <div style="background:#fff; border:2px dashed #2563eb; border-radius:8px; padding:12px; text-align:center;">
              <div style="font-size:13px; font-weight:800; color:#0f172a; margin-bottom:4px;">資 訊 安 全 教 育 訓 練 完 訓 證 明</div>
              <div style="font-size:12px; color:#334155; line-height:1.7;">
                茲證明 <span style="background:#dbeafe; color:#1d4ed8; font-weight:800; padding:1px 6px; border-radius:4px;">«部門»</span>
                <span style="background:#dbeafe; color:#1d4ed8; font-weight:800; padding:1px 6px; border-radius:4px;">«姓名»</span> 君 完成 3 小時訓練暨測驗及格（<span style="background:#dbeafe; color:#1d4ed8; font-weight:800; padding:1px 6px; border-radius:4px;">«測驗成績»</span>）<br>
                證書字號：<span style="background:#dbeafe; color:#1d4ed8; font-weight:800; padding:1px 6px; border-radius:4px;">«證書編號»</span>
              </div>
            </div>

            <div style="background:#1e3a8a; color:#fff; border-radius:8px; padding:10px 12px; font-size:12px;">
              <strong>③ 完稿輸出：</strong>點選「<strong>完成與合併 → 編輯個別文件 (全部)</strong>」，另存 PDF 分寄或印出，0 錯字高效率！
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 6: BCP / BIA 關鍵時間軸與演練文書架構圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig6-bcp-bia-timeline",
    "width": 1280,
    "height": 640,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 6｜組織風險管理與業務持續運作 (BIA / BCP) 時間軸暨演練文書架構</h1>
          <p>對應工作內容 4：協助組織規劃風險架構、進行營運衝擊分析 (BIA) 並完成 BCP 演練紀錄</p>
        </div>
        <span class="banner-tag">FIG. 06 BCP 時間軸圖解</span>
      </div>
      <div class="body-pad">
        <!-- Timeline graphic -->
        <div style="background:#f8fafc; border:2px solid #94a3b8; border-radius:12px; padding:18px 24px; margin-bottom:18px;">
          <h3 style="font-size:15px; color:#0f172a; margin-bottom:14px;">災難事件關鍵時間軸：RPO、RTO 與 MTPD 定義關係</h3>
          <div style="display:grid; grid-template-columns: 160px 1fr 160px 1fr 160px 160px; align-items:center; gap:6px; margin-bottom:10px;">
            <div style="text-align:center;">
              <div style="background:#0284c7; color:#fff; padding:6px 8px; border-radius:8px; font-size:12px; font-weight:800;">最後成功備份</div>
              <div style="font-size:11px; color:#0369a1; margin-top:4px; font-weight:700;">T - 4 小時</div>
            </div>
            <div style="text-align:center;">
              <div style="background:#e0f2fe; border:1.5px solid #0284c7; color:#0369a1; padding:5px 8px; border-radius:6px; font-size:11.5px; font-weight:800; white-space:nowrap;">◄─ RPO 可容忍資料遺失量 ─►</div>
            </div>
            <div style="text-align:center;">
              <div style="background:#dc2626; color:#fff; padding:6px 8px; border-radius:8px; font-size:12px; font-weight:800;">⚡ 災難/勒索發生</div>
              <div style="font-size:11px; color:#b91c1c; margin-top:4px; font-weight:800;">T0 (中斷起點)</div>
            </div>
            <div style="text-align:center;">
              <div style="background:#fef3c7; border:1.5px solid #d97706; color:#b45309; padding:5px 8px; border-radius:6px; font-size:11.5px; font-weight:800; white-space:nowrap;">◄─ RTO 系統恢復時間上限 ─►</div>
            </div>
            <div style="text-align:center;">
              <div style="background:#16a34a; color:#fff; padding:6px 8px; border-radius:8px; font-size:12px; font-weight:800;">系統恢復運作</div>
              <div style="font-size:11px; color:#15803d; margin-top:4px; font-weight:700;">T0 + 4 小時</div>
            </div>
            <div style="text-align:center;">
              <div style="background:#7f1d1d; color:#fff; padding:6px 8px; border-radius:8px; font-size:12px; font-weight:800;">MTPD 營運底線</div>
              <div style="font-size:11px; color:#7f1d1d; margin-top:4px; font-weight:700;">T0 + 24 小時</div>
            </div>
          </div>
          <div style="height:6px; background:linear-gradient(90deg, #0284c7 0%, #dc2626 42%, #16a34a 75%, #7f1d1d 100%); border-radius:3px; margin:8px 0 12px;"></div>
          <div style="text-align:center; font-size:13px; color:#334155; font-weight:700;">
            核心公式檢查點：必須滿足 <code style="background:#e2e8f0;padding:2px 8px;border-radius:4px;">實際復原演練耗時 ≤ RTO ＜ MTPD</code>，才算通過第三方驗證！
          </div>
        </div>

        <!-- 4 Deliverables Cards -->
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap: 14px;">
          <div style="border:1px solid #cbd5e1; border-top:4px solid #0284c7; border-radius:10px; padding:14px; background:#fff;">
            <div style="font-size:14px; font-weight:800; color:#0369a1; margin-bottom:6px;">文書 1：BIA 衝擊問卷彙整</div>
            <p style="font-size:12px; color:#334155; line-height:1.55;">
              用 Excel 回收各部門關鍵流程中斷 2 小時 / 1 天 / 3 天的財務與法規損失，彙算出各流程 RTO 與 RPO 目標值。
            </p>
          </div>
          <div style="border:1px solid #cbd5e1; border-top:4px solid #16a34a; border-radius:10px; padding:14px; background:#fff;">
            <div style="font-size:14px; font-weight:800; color:#15803d; margin-bottom:6px;">文書 2：BCP 計畫書與通訊錄</div>
            <p style="font-size:12px; color:#334155; line-height:1.55;">
              Word 撰擬應變組織架構圖 (SmartArt)、緊急聯絡人樹狀表、替代辦公方案與廠商 SLA 電話清單。
            </p>
          </div>
          <div style="border:1px solid #cbd5e1; border-top:4px solid #d97706; border-radius:10px; padding:14px; background:#fff;">
            <div style="font-size:14px; font-weight:800; color:#b45309; margin-bottom:6px;">文書 3：演練腳本 (Runbook)</div>
            <p style="font-size:12px; color:#334155; line-height:1.55;">
              表格化列出「預計時間 / 執行步驟 / 負責人員 / 檢核點 / 實際耗時」，供演練現場精準對表計時。
            </p>
          </div>
          <div style="border:1px solid #cbd5e1; border-top:4px solid #dc2626; border-radius:10px; padding:14px; background:#fff;">
            <div style="font-size:14px; font-weight:800; color:#b91c1c; margin-bottom:6px;">文書 4：演練檢討報告暨佐證</div>
            <p style="font-size:12px; color:#334155; line-height:1.55;">
              整合演練過程截圖（需顯示系統時間戳記）、簽到表掃描件、檢討改善項目，彙整為第三方稽核必查資料夾。
            </p>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 7: 專案投標與履約管控：合規矩陣、甘特圖與會議紀錄 (Action Items) 圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig7-tender-meeting-workflow",
    "width": 1280,
    "height": 640,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 7｜專案投標合規矩陣、Excel 甘特圖與會議紀錄 (MOM) 標準範本</h1>
          <p>對應工作內容 2, 5, 6：展現顧問團隊高度執行力、零遺漏履約交付與專業客戶溝通紀錄</p>
        </div>
        <span class="banner-tag">FIG. 07 專案履約與溝通</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <!-- Left Top & Bottom -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <!-- Compliance Matrix -->
          <div style="border:2px solid #4f46e5; border-radius:12px; padding:14px; background:#eef2ff;">
            <h3 style="font-size:15px; color:#3730a3; margin-bottom:8px;">📋 投標致勝武器：RFP 需求合規矩陣 (Compliance Matrix)</h3>
            <table style="width:100%; border-collapse:collapse; font-size:12px; background:#fff;">
              <thead>
                <tr style="background:#c7d2fe; color:#1e1b4b; font-weight:800;">
                  <th style="border:1px solid #818cf8; padding:5px;">招標規格書條次</th>
                  <th style="border:1px solid #818cf8; padding:5px;">機關要求重點</th>
                  <th style="border:1px solid #818cf8; padding:5px;">建議書對應章節/頁次</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:5px;">規範 3.2.1</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">須提供至少 2 場資安訓練</td>
                  <td style="border:1px solid #cbd5e1; padding:5px; color:#1d4ed8; font-weight:700;">第 4.3 節 / P.42</td>
                </tr>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:5px;">規範 3.4.2</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">產出 ISO 27001 風險處理計畫</td>
                  <td style="border:1px solid #cbd5e1; padding:5px; color:#1d4ed8; font-weight:700;">第 5.1 節 / P.58</td>
                </tr>
              </tbody>
            </table>
            <div style="font-size:11px; color:#312e81; margin-top:6px;">
              <strong>為什麼必做？</strong> 評選委員審查時間有限，合規矩陣讓評審 10 秒確認「每項需求都有回應」，大幅提升技術評分！
            </div>
          </div>

          <!-- Naming Convention -->
          <div style="border:2px solid #0891b2; border-radius:12px; padding:14px; background:#ecfeff;">
            <h3 style="font-size:15px; color:#155e75; margin-bottom:8px;">🗂️ 顧問團隊「零覆蓋」檔案命名與資料夾版控規範</h3>
            <div style="background:#0f172a; color:#38bdf8; padding:10px 12px; border-radius:8px; font-family:Consolas, monospace; font-size:13px; text-align:center;">
              YYYYMMDD_專案簡稱_文件編號_文件名稱_v版次_編輯者.docx
            </div>
            <div style="font-size:12px; color:#164e63; margin-top:8px; line-height:1.55;">
              ✅ 正確範例：<code>20261209_板橋金控_ISMS-P-004_風險評鑑程序_v1.2_陳志和.docx</code><br>
              ❌ 絕對禁止：<code>風險評鑑_最終版_真最終版_改好再交.docx</code>
            </div>
          </div>
        </div>

        <!-- Right: Meeting Minutes + Gantt -->
        <div style="display:flex; flex-direction:column; gap:16px;">
          <div style="border:2px solid #059669; border-radius:12px; padding:14px; background:#ecfdf5;">
            <h3 style="font-size:15px; color:#065f46; margin-bottom:8px;">📝 顧問會議紀錄 (MOM) 標準五欄追蹤表</h3>
            <table style="width:100%; border-collapse:collapse; font-size:11.5px; background:#fff;">
              <thead>
                <tr style="background:#a7f3d0; color:#064e3b; font-weight:800;">
                  <th style="border:1px solid #34d399; padding:5px;">項次</th>
                  <th style="border:1px solid #34d399; padding:5px;">討論事項與決議 (Action Item)</th>
                  <th style="border:1px solid #34d399; padding:5px;">負責單位/人</th>
                  <th style="border:1px solid #34d399; padding:5px;">預計完成日</th>
                  <th style="border:1px solid #34d399; padding:5px;">狀態</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">1</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">提供人資部最新員工個資清冊以供盤點</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">客戶-人資林主任</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">12/15</td>
                  <td style="border:1px solid #cbd5e1; padding:5px; color:#b45309; font-weight:700;">進行中</td>
                </tr>
                <tr>
                  <td style="border:1px solid #cbd5e1; padding:5px; text-align:center;">2</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">完成新版《存取控制程序書》初稿並寄審</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">顧問-陳志和</td>
                  <td style="border:1px solid #cbd5e1; padding:5px;">12/18</td>
                  <td style="border:1px solid #cbd5e1; padding:5px; color:#15803d; font-weight:700;">已排程</td>
                </tr>
              </tbody>
            </table>
            <div style="font-size:11.5px; color:#065f46; margin-top:6px;">
              <strong>黃金時效原則：</strong>會議結束後 <strong>24 小時內</strong> 寄出 MOM，讓客戶清楚知道雙方各自要交付什麼，避免推諉！
            </div>
          </div>

          <div style="border:2px solid #d97706; border-radius:12px; padding:14px; background:#fffbeb;">
            <h3 style="font-size:15px; color:#92400e; margin-bottom:8px;">📊 Excel 履約進度甘特圖 (堆疊長條圖或條件格式)</h3>
            <table style="width:100%; border-collapse:collapse; font-size:11px; background:#fff; text-align:center;">
              <tr style="background:#fde68a; font-weight:800;">
                <td style="border:1px solid #f59e0b; padding:4px; text-align:left; width:38%;">導入階段 / 里程碑</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M1</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M2</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M3</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M4</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M5</td>
                <td style="border:1px solid #f59e0b; padding:4px;">M6</td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:left;">1. 啟始會議暨差異分析</td>
                <td style="background:#2563eb; color:#fff; font-weight:700;">M1 執行</td>
                <td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:left;">2. 制度建置與資產盤點</td>
                <td style="border:1px solid #cbd5e1;"></td>
                <td colspan="2" style="background:#0d9488; color:#fff; font-weight:700;">M2 - M3 制度撰擬</td>
                <td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:left;">3. 教育訓練暨內部稽核</td>
                <td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td>
                <td colspan="2" style="background:#d97706; color:#fff; font-weight:700;">M4 - M5 訓練/內稽</td>
                <td style="border:1px solid #cbd5e1;"></td>
              </tr>
              <tr>
                <td style="border:1px solid #cbd5e1; padding:5px; text-align:left;">4. 第三方驗證暨結案驗收</td>
                <td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td><td style="border:1px solid #cbd5e1;"></td>
                <td style="background:#dc2626; color:#fff; font-weight:700;">M6 驗證</td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </div>
    """
})


def render_all():
    for d in DIAGRAMS:
        name = d["name"]
        w = d["width"]
        h = d["height"]
        html_doc = f"""<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<style>{COMMON_CSS}</style>
</head>
<body>
{d['body']}
</body>
</html>"""
        html_path = os.path.join(HTML_DIR, f"{name}.html")
        png_path = os.path.join(IMG_DIR, f"{name}.png")
        with open(html_path, "w", encoding="utf-8") as f:
            f.write(html_doc)

        res = subprocess.run([
            CHROME_PATH,
            "--headless",
            "--disable-gpu",
            "--no-sandbox",
            f"--screenshot={png_path}",
            f"--window-size={w},{h}",
            "--force-device-scale-factor=2",
            f"file:///{html_path.replace(chr(92), '/')}"
        ], capture_output=True, text=True)

        if os.path.exists(png_path):
            print(f"[OK] {name}.png ({os.path.getsize(png_path)/1024:.1f} KB)")
        else:
            print(f"[FAIL] {name}: {res.stderr}")


if __name__ == "__main__":
    render_all()
