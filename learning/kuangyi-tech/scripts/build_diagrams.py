# -*- coding: utf-8 -*-
"""
產生 6 張高解析度 (2x Retina) 電子及機構資深工程師圖解圖片 (PNG)
專案：廣億科技 (KUANG YI) 代理品牌技術教學與失效模式診斷百科
"""

import os
import subprocess

IMG_DIR = r"c:\AI\tom-projects\learning\kuangyi-tech\assets\images"
HTML_DIR = r"c:\AI\tom-projects\learning\kuangyi-tech\scripts\diagrams_html"
CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(HTML_DIR, exist_ok=True)

COMMON_CSS = """
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Microsoft JhengHei", "Segoe UI", sans-serif;
    background: #eef2f6;
    color: #0f172a;
    width: 1280px;
    padding: 24px;
  }
  .canvas {
    background: #ffffff;
    border-radius: 16px;
    border: 2px solid #cbd5e1;
    box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
    overflow: hidden;
  }
  .banner {
    background: linear-gradient(135deg, #0b192c 0%, #1e3a5f 65%, #0e7490 100%);
    color: #ffffff;
    padding: 18px 26px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .banner h1 { font-size: 23px; font-weight: 800; letter-spacing: 0.4px; }
  .banner p { font-size: 13.5px; color: #cbd5e1; margin-top: 3px; }
  .banner-tag {
    background: rgba(56, 189, 248, 0.22);
    border: 1px solid #38bdf8;
    color: #e0f2fe;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 12.5px;
    font-weight: 700;
    white-space: nowrap;
  }
  .body-pad { padding: 20px 26px; }
  .fail-badge {
    display: inline-block;
    background: #dc2626;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    margin-right: 4px;
  }
  .ok-badge {
    display: inline-block;
    background: #16a34a;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    padding: 2px 8px;
    border-radius: 4px;
    margin-right: 4px;
  }
  .mono { font-family: Consolas, monospace; font-weight: 700; }
"""

DIAGRAMS = []

# ==============================================================================
# Fig 1: 廣億科技三大領域 × 9 大品牌系統架構全景圖
# ==============================================================================
DIAGRAMS.append({
    "name": "fig1-kuangyi-architecture",
    "width": 1280,
    "height": 700,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 1｜廣億科技 (KUANG YI) 三大核心應用領域 × 9 大代理品牌系統拓撲</h1>
          <p>資深電子/機構工程師視角：從機台電力供給、除振隔離、奈米級作動定位到流體環境檢測的完整設備關聯</p>
        </div>
        <span class="banner-tag">FIG. 01 系統拓撲總覽</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px;">
          <!-- Domain 1 -->
          <div style="border:2px solid #2563eb; border-radius:12px; background:#eff6ff; padding:14px;">
            <div style="background:#1d4ed8; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
              一、作動與精密定位（Motion）
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>1. Oriental Motor 東方馬達</strong><br>
                <span style="color:#475569;">AC標準/調速、步進 (αSTEP AZ)、伺服、電動缸/旋轉平台、冷卻風扇</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>2. NSK 日本精工</strong><br>
                <span style="color:#475569;">D.D.直驅馬達 (Megatorque)、滾珠螺桿、線性滑軌、單軸致動器</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>3. TOYO NANO 東佑達奈米</strong><br>
                <span style="color:#475569;">空氣軸承氣浮平台、XY中空平台、高精度線性馬達與升降台</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>4. SURUGA SEIKI 駿河精機</strong><br>
                <span style="color:#475569;">直動/傾角/旋轉自動滑台、手動光學微調台、光感測元件</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>5. THK PRECISION</strong><br>
                <span style="color:#475569;">超精密壓電陶瓷滑台、調焦鏡滑台、微小力感測器、衝擊致動器</span>
              </div>
            </div>
          </div>

          <!-- Domain 2 -->
          <div style="border:2px solid #0d9488; border-radius:12px; background:#f0fdfa; padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="background:#0f766e; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
                二、除振與防震對策（Isolation）
              </div>
              <div style="background:#fff; border-left:4px solid #0f766e; padding:12px; border-radius:6px; font-size:12.5px; line-height:1.6;">
                <strong>6. KURASHIKI KAKO 倉敷化工</strong><br>
                • 主動式除振台（氣壓伺服 / 線性馬達型）<br>
                • 被動式氣壓除振台 / 桌上型除振台<br>
                • 氣壓彈簧 (Air Spring)、高剛性腳座與防振墊材
              </div>
              <div style="margin-top:12px; background:#ccfbf1; border:1px dashed #0f766e; border-radius:8px; padding:10px; font-size:12px; color:#134e4a; line-height:1.55;">
                <strong>機台整合關係：</strong><br>
                上述 <strong>TOYO NANO / NSK / THK</strong> 等高精度機台必須架設在倉敷除振台上，才能阻隔無塵室地板低頻共振 (1~10 Hz)，發揮奈米級重複定位精度！
              </div>
            </div>
            <div style="background:#0f172a; color:#38bdf8; border-radius:8px; padding:10px; font-size:12px; text-align:center; margin-top:10px;">
              精度金字塔：防震底座 ➔ 剛性機架 ➔ 精密滑台 ➔ 閉迴路回授
            </div>
          </div>

          <!-- Domain 3 -->
          <div style="border:2px solid #d97706; border-radius:12px; background:#fffbeb; padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="background:#b45309; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
                三、微量檢測與電力驅控（Control）
              </div>
              <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>7. SONIC CORPORATION</strong><br>
                  <span style="color:#475569;">3D超音波風向風速計（無塵室氣流）、超音波液體/微流量計、氣體流量計、界面液位計</span>
                </div>
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>8. ABB 工業變頻器</strong><br>
                  <span style="color:#475569;">AC感應馬達變頻調速控制、風機水泵節能控制、扭力與過電流保護</span>
                </div>
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>9. COSEL 科索電源與濾波</strong><br>
                  <span style="color:#475569;">Enclosed/Open Frame/DIN Rail/POL 交換式電源、單/三相 EMI 雜訊濾波器</span>
                </div>
              </div>
            </div>
            <div style="margin-top:10px; background:#fef3c7; border:1px dashed #b45309; border-radius:8px; padding:10px; font-size:12px; color:#78350f;">
              <strong>電子工程師鐵律：</strong>80% 的「感測器誤報／編碼器掉步」背後元兇是 <strong>COSEL 電源紋波過大</strong> 或 <strong>EMI 接地迴路幹擾</strong>！
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 2: 馬達與傳動機構最常壞掉的地方 (東方 / NSK / 駿河)
# ==============================================================================
DIAGRAMS.append({
    "name": "fig2-motor-drive-failures",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 2｜作動傳動系統（東方馬達 / NSK / 駿河精機）高發失效點與量測排查</h1>
          <p>電子訊號 × 機械結構雙維度拆解：最常燒壞的驅動電容、編碼器斷芯與微動磨耗 (Fretting)、聯軸器斷軸</p>
        </div>
        <span class="banner-tag">FIG. 02 馬達與傳動失效</span>
      </div>
      <div class="body-pad">
        <!-- Mechanical Chain Diagram -->
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:14px; margin-bottom:16px;">
          <div style="border:2px solid #dc2626; border-radius:10px; padding:12px; background:#fef2f2;">
            <div style="font-weight:800; color:#991b1b; font-size:14px; margin-bottom:6px;">① 驅動器內部電源/通訊端</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">最易壞</span> <strong>DC-Bus 電解電容乾涸</strong><br>
              高溫環境 (＞50℃) 使電容壽命腰斬，造成漣波升高、報 Overvoltage/Undervoltage。<br>
              <span class="fail-badge">最易壞</span> <strong>編碼器/ABZO 拖鏈斷線</strong><br>
              訊號線反覆彎折導致內部銅絲疲勞斷裂或接頭氧化退針。
            </div>
          </div>

          <div style="border:2px solid #d97706; border-radius:10px; padding:12px; background:#fffbeb;">
            <div style="font-weight:800; color:#92400e; font-size:14px; margin-bottom:6px;">② 馬達本體、軸承與煞車</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">最易壞</span> <strong>電磁煞車來令片磨耗/燒線圈</strong><br>
              煞車電壓不足 (＜21.6V) 未完全吸開，邊磨邊轉導致間隙過大、斷電時 Z 軸下滑！<br>
              <span class="fail-badge">最易壞</span> <strong>AC 馬達進相電容衰退</strong><br>
              電容容值掉 ＞15% 即啟動無力、線圈發燙。
            </div>
          </div>

          <div style="border:2px solid #2563eb; border-radius:10px; padding:12px; background:#eff6ff;">
            <div style="font-weight:800; color:#1e40af; font-size:14px; margin-bottom:6px;">③ 聯軸器與軸向同心度</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">最易壞</span> <strong>偏心 / 偏角超標斷軸</strong><br>
              聯軸器對心不良（＞0.05mm）產生週期性徑向應力，數週內震碎馬達前軸承或扭斷軸心！<br>
              • 檢查工具：<strong>槓桿千分表</strong>貼測馬達軸與螺桿偏擺量。
            </div>
          </div>

          <div style="border:2px solid #0d9488; border-radius:10px; padding:12px; background:#f0fdfa;">
            <div style="font-weight:800; color:#0f766e; font-size:14px; margin-bottom:6px;">④ NSK 滾珠螺桿／滑軌</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">最易壞</span> <strong>微動磨耗 (Fretting) 與剝落</strong><br>
              短行程高頻往復導致油膜無法建立，鋼珠原地乾磨產生氧化鐵紅鏽粉與嚴重背隙！<br>
              <span class="fail-badge">最易壞</span> <strong>保持器偏移 (Cage Creep)</strong><br>
              駿河精機交叉滾柱滑台垂直急停導致保持器撞歪卡死。
            </div>
          </div>
        </div>

        <!-- Diagnostic Matrix Table -->
        <div style="border:1px solid #cbd5e1; border-radius:10px; overflow:hidden;">
          <div style="background:#0f172a; color:#fff; padding:8px 14px; font-size:13px; font-weight:800;">
            現場電子及機構快篩量測基準表（Maintenance Checkpoints）
          </div>
          <table style="width:100%; border-collapse:collapse; font-size:12px;">
            <thead>
              <tr style="background:#e2e8f0; text-align:left;">
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">異常現場現象</th>
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">電子量測步驟與合格數值</th>
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">機構檢驗步驟與處理對策</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">馬達運轉尖叫 / 過載報警 (OL)</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">勾表測三相電流平衡度；高阻計 500V 測 UVW 對機殼絕緣電阻須 <strong>＞ 100 MΩ</strong>；測煞車端 DC 24V 是否壓降</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">拆開聯軸器單獨手轉螺桿測試阻尼；千分表測偏心度 (須 ≤ 0.03mm)；檢查滑塊刮油片有無卡入金屬碎屑</td>
              </tr>
              <tr style="background:#f8fafc;">
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">重複定位飄移 (丟步 / 背隙)</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">示波器檢查 Pulse/Dir 脈波訊號與遮蔽線單端接地，確認周邊 ABB 變頻器未造成高頻干擾</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">千分表頂住滑台面，正反各進給 1mm 測「反轉差值 (Backlash)」；檢查鎖附螺絲是否脫落或微動生鏽</td>
              </tr>
              <tr>
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">NSK D.D. 馬達振動異音 / 飛車</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">檢視磁/光編碼器讀頭 LED 狀態；檢查多圈備份電池電壓（須 <strong>≥ 3.3V</strong>）與光學隙縫有無油污</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">拆下重測底座平面度 (Flatness)；交叉滾子軸承對角均勻打扭力，避免不對稱鎖附造成外環橢圓變形</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 3: 奈米氣浮平台與壓電滑台失效防護 (TOYO NANO + THK PRECISION)
# ==============================================================================
DIAGRAMS.append({
    "name": "fig3-nanostage-airbearing",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 3｜TOYO NANO 氣浮平台 &amp; THK 壓電滑台最致命失效機制與防護</h1>
          <p>奈米級傳動對「氣源油水、環境濕度與橫向剪力」極度敏感，一次異常即可導致精密陶瓷或花崗岩軌永久刮傷</p>
        </div>
        <span class="banner-tag">FIG. 03 氣浮與壓電系統</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <!-- Left: TOYO NANO Air Bearing -->
        <div style="border:2px solid #0284c7; border-radius:12px; padding:16px; background:#f0f9ff;">
          <h3 style="font-size:16px; color:#0369a1; margin-bottom:10px;">🔵 TOYO NANO 空氣軸承 (Air Bearing) 氣浮系統</h3>
          <div style="background:#fff; border:1px solid #bae6fd; border-radius:8px; padding:12px; margin-bottom:12px; font-size:12.5px; line-height:1.6;">
            <strong>正常運作原理：</strong><br>
            潔淨乾燥空氣 (CDA) 經 0.01 μm 過濾後，穿過多孔質石墨墊形成僅 <strong>5 ~ 10 μm（微米）</strong> 均勻氣膜，使線性馬達平台「零接觸摩擦」懸浮於花崗岩導軌上。
          </div>
          <div style="background:#fef2f2; border-left:4px solid #dc2626; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">致命故障 1</span> <strong>無氣壓狀態強行推拉／斷氣墜毀 (Crash)</strong><br>
            空壓機跳機或管路折彎使壓力低於 <strong>0.4 MPa</strong> 時，5μm 氣膜瞬間消失，石墨滑塊與精密花崗岩硬擦撞，導軌立即刮花報廢！
          </div>
          <div style="background:#fffbeb; border-left:4px solid #d97706; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">高發故障 2</span> <strong>油水／微塵堵塞多孔質微氣孔 (Orifice)</strong><br>
            過濾棉逾期未換導致油霧堵塞石墨毛細孔 → 單側浮起高度不足，Pitch/Yaw 姿態歪斜、光學尺掃描頭擦碰破損！
          </div>
          <div style="background:#dcfce7; border:1px solid #86efac; border-radius:6px; padding:8px 12px; font-size:12px; color:#14532d; font-weight:700;">
            ✅ 強制聯鎖保護：機台 PLC 必須串接數位氣壓開關，壓力不足立即切斷線性馬達 Servo On 並發出 Interlock 急停！
          </div>
        </div>

        <!-- Right: THK PRECISION Piezo Stage -->
        <div style="border:2px solid #7c3aed; border-radius:12px; padding:16px; background:#f5f3ff;">
          <h3 style="font-size:16px; color:#5b21b6; margin-bottom:10px;">🟣 THK PRECISION 壓電滑台 &amp; 微小力感測器</h3>
          <div style="background:#fff; border:1px solid #ddd6fe; border-radius:8px; padding:12px; margin-bottom:12px; font-size:12.5px; line-height:1.6;">
            <strong>正常運作原理：</strong><br>
            利用壓電陶瓷疊層 (PZT Stack) 逆壓電效應，施加 0~150V DC 高壓產生次奈米級位移，並透過無摩擦之柔性鉸鏈 (Flexure Hinge) 與應變規 (Strain Gauge) 閉迴路定位。
          </div>
          <div style="background:#fef2f2; border-left:4px solid #dc2626; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">電子最易壞</span> <strong>高濕度下壓電陶瓷「電遷移擊穿」</strong><br>
            壓電疊層外皮微裂或環境濕度 <strong>＞ 60% RH</strong> 時，高壓直流導致銀電極發生遷移短路，漏電流暴增並瞬間燒毀昂貴壓電驅動放大器！
          </div>
          <div style="background:#fffbeb; border-left:4px solid #d97706; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">機構最易壞</span> <strong>偏心負載／側向剪力導致陶瓷脆裂</strong><br>
            壓電陶瓷耐高壓縮力但「極度怕拉力、扭力與側向撞擊」！鎖附治具未對正中心或用硬敲擊調整即內部裂開，電容值 (Capacitance) 遽降。
          </div>
          <div style="background:#dcfce7; border:1px solid #86efac; border-radius:6px; padding:8px 12px; font-size:12px; color:#14532d; font-weight:700;">
            ✅ 現場快篩測試：拆線下用 LCR 表量壓電元件電容值與 100V 絕緣電阻（須 ＞ 10 MΩ）；並檢查微力感測器遮蔽線接地。
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 4: 倉敷化工除振台：主動伺服震盪 vs 被動氣壓漏氣圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig4-vibration-isolation",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 4｜KURASHIKI KAKO 倉敷化工除振台：氣壓彈簧與主動伺服故障剖析</h1>
          <p>精密光學、SEM 電鏡與晶圓檢測設備的防震基石：如何分辨「氣壓漏氣下沉」與「主動控制迴路自激震盪」</p>
        </div>
        <span class="banner-tag">FIG. 04 除振系統排查</span>
      </div>
      <div class="body-pad">
        <!-- Cross-section Conceptual Flow -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom:16px;">
          <div style="border:2px solid #0d9488; border-radius:12px; padding:16px; background:#f0fdfa;">
            <h3 style="font-size:15px; color:#0f766e; margin-bottom:10px;">⚙️ 機構／氣壓迴路最易損壞點（被動/氣壓型共用）</h3>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">1. 氣壓彈簧橡膠隔膜 (Diaphragm)</span><br>
                <strong>故障特徵：</strong>天然/合成橡膠接觸臭氧、油霧或長期彎折老化產生龜裂針孔。<br>
                <strong>現場症狀：</strong>台面高度單角下沉、空壓機每隔幾分鐘就頻繁打氣、聽見絲絲漏氣聲（噴肥皂水檢漏立即起泡）。
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">2. 機械式水平調整閥 (Leveling Valve)</span><br>
                <strong>故障特徵：</strong>CDA 氣源含油水或銅綠堵住微米級進/排氣閥芯，導致閥針卡滯。<br>
                <strong>現場症狀：</strong>台面出現約 0.5~2Hz 週期性的上下「呼吸晃動 (Hunting)」，無法穩定停在水平基準線 (±0.1mm)。
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">3. 忘記拆除運輸鎖定栓／負載重心偏心</span><br>
                <strong>故障特徵：</strong>移機後忘記鬆開底部防撞螺栓，或上方加裝重型機械臂卻未調平，氣囊單邊爆壓頂死。
              </div>
            </div>
          </div>

          <div style="border:2px solid #dc2626; border-radius:12px; padding:16px; background:#fef2f2;">
            <h3 style="font-size:15px; color:#991b1b; margin-bottom:10px;">⚡ 電子／控制迴路最易損壞點（主動式除振台）</h3>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">1. 加速度感測器 (Sensor) 零點飄移與斷線</span><br>
                <strong>故障特徵：</strong>感測器內建放大電路老化或連接線在進出通道被壓傷。<br>
                <strong>現場症狀：</strong>最典型！控制器收到假震動訊號後驅動線性馬達反向推撞，引發全機台<strong>「自激狂晃 / 嗡嗡高頻鳴響」</strong>！
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">2. 電空伺服閥 / 比例閥線圈與驅動級</span><br>
                <strong>故障特徵：</strong>主動氣壓型比例閥線圈長期微電流調變發熱，或主控板 DAC 漂移。<br>
                <strong>現場症狀：</strong>開機切入 Active Mode 瞬間台面劇烈跳動並觸發 Over-stroke 報警切回被動保護。
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">3. 機台剛性連動造成增益匹配失調</span><br>
                <strong>排查絕招：</strong>當台面上加裝了新的光學架改變共振頻率時，必須重新執行 <strong>Auto-Tuning（增益自整定）</strong> 否則必產生高頻諧振！
              </div>
            </div>
          </div>
        </div>

        <div style="background:#0f172a; color:#f8fafc; border-radius:10px; padding:12px 18px; font-size:13px; display:flex; justify-content:space-between; align-items:center;">
          <span><strong>黃金二分法快篩 SOP：</strong>先把主動除振電源 <strong>OFF</strong> 切回純被動氣壓支撐 ➔ 若晃動消失 = <strong>電子感測/增益迴路問題</strong>；若依舊下沉或呼吸晃動 = <strong>氣囊漏氣/水平閥卡滯</strong>！</span>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 5: ABB 變頻器與 COSEL 電源供應器電子與散熱失效圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig5-power-vfd-diagnostics",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 5｜ABB 變頻器 &amp; COSEL 電源/濾波器：電力電子核心失效與壽命評估</h1>
          <p>電控機櫃心臟常見損壞：IGBT 擊穿、電解電容阿倫尼烏斯熱老化 (Ripple 暴衝)、風扇堵塞與 Open Frame 拉弧</p>
        </div>
        <span class="banner-tag">FIG. 05 變頻與電源系統</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <!-- Left: ABB VFD -->
        <div style="border:2px solid #dc2626; border-radius:12px; padding:16px; background:#fef2f2;">
          <h3 style="font-size:16px; color:#991b1b; margin-bottom:10px;">⚡ ABB 工業變頻器 (VFD) 五大易損件</h3>
          <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>① 底部散熱風扇 (Cooling Fan) — 第 1 名消耗品</strong><br>
              壽命約 3~5 年。軸承卡死或粉塵堵死鋁鰭片後，變頻器報警 <code>OH (Overheat)</code> 過熱停機，進而加速 IGBT 熱疲勞！
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>② 直流母線 (DC-Bus) 主電解電容</strong><br>
              容值衰減或鼓包漏液後無法濾平整流波形，重載啟動瞬間跳脫 <code>UV (Undervoltage)</code> 欠壓報警。
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>③ IGBT 逆變模組擊穿炸毀</strong><br>
              主因：馬達端線纜破皮對地短路 (Earth Fault)、或未使用煞車電阻吸收再生能量使 DC-Bus 飆破 800V。
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>④ 緩衝充電電阻燒毀 + 動力端子熱鬆脫</strong><br>
              切忌 1 分鐘內頻繁斷送電！端子台每半年須依扭力鎖緊防高電流接點熔毀。
            </div>
          </div>
        </div>

        <!-- Right: COSEL PSU & EMI Filter -->
        <div style="border:2px solid #2563eb; border-radius:12px; padding:16px; background:#eff6ff;">
          <h3 style="font-size:16px; color:#1e40af; margin-bottom:10px;">🔋 COSEL 交換式電源 &amp; EMI 濾波器</h3>
          <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>① 二次側電解電容老化 (ESR 上升 → 漣波暴增)</strong><br>
              萬用表 DC 檔測仍顯示「24.0V」，但用示波器 AC 耦合一量竟發現 <strong>＞ 500 mVp-p 高頻漣波</strong>！直接造成 PLC/Sensor 莫名重啟或編碼器跳錯！
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>② 溫度減半鐵律 (Arrhenius Law)：溫度 +10℃ 壽命減半</strong><br>
              密閉電控箱不對流（65℃ vs 45℃）會讓 10 年設計壽命的 COSEL 電源提早在 2.5 年內報廢！Open Frame 型不可倒裝阻礙空氣對流。
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>③ Open Frame 爬電拉弧 + 突波 MOV 炸裂</strong><br>
              導電金屬屑／濕氣掉入裸板式電源一次側極易拉弧碳化；EMI 濾波器 Y 電容老化漏電流增加會使機台無故跳 ELCB 漏電斷路器。
            </div>
          </div>
          <div style="background:#1e3a8a; color:#fff; border-radius:8px; padding:8px 12px; font-size:12px; margin-top:10px;">
            <strong>示波器檢驗必做：</strong>探棒切換 <strong>AC 耦合 + 20MHz 頻寬限制</strong> 並改用彈簧接地針，測 24V 輸出紋波須 <strong>＜ 120 mVp-p</strong>！
          </div>
        </div>
      </div>
    </div>
    """
})

# ==============================================================================
# Fig 6: SONIC 超音波流量計與 3D 風速計現場失效排查圖解
# ==============================================================================
DIAGRAMS.append({
    "name": "fig6-sonic-flow-troubleshooting",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 6｜SONIC 超音波流量計 &amp; 3D 風速計：非接觸量測現場四大盲區</h1>
          <p>為何實驗室測試正常、裝到半導體機台管線卻數值亂跳？深入剖析「氣泡散射、耦合劑乾裂、直管段不足與接地雜訊」</p>
        </div>
        <span class="banner-tag">FIG. 06 超音波檢測排查</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-bottom:16px;">
          <!-- Liquid/Micro Flowmeter -->
          <div style="border:2px solid #0284c7; border-radius:12px; padding:16px; background:#f0f9ff;">
            <h3 style="font-size:16px; color:#0369a1; margin-bottom:10px;">💧 超音波液體／微流量計・最容易出問題的 4 個點</h3>
            <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; border-left:4px solid #dc2626; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">最常見 1</span> <strong>管內微氣泡 (Micro-bubbles) 與不滿管</strong><br>
                超音波極度敏感氣液界面，只要混入氣泡即產生嚴重散射與 Signal Weak 歸零；須確認安裝於「由下往上垂直管」或滿管低處，嚴禁裝在最高點！
              </div>
              <div style="background:#fff; border-left:4px solid #d97706; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">最常見 2</span> <strong>耦合劑 (Couplant) 乾裂脫落／藥液結垢</strong><br>
                外夾式探頭矽脂乾化產生空氣層導致訊號衰減；PFA 化學管內壁結晶變厚亦會改變傳播時間差 (Δt)。
              </div>
              <div style="background:#fff; border-left:4px solid #2563eb; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">安裝錯誤 3</span> <strong>前後直管段不足引發渦流</strong><br>
                緊貼彎頭或閥門後方安裝造成流場嚴重紊流，必須預留 <strong>上游 ≥ 10D / 下游 ≥ 5D</strong> 直管段（D 為管徑）。
              </div>
            </div>
          </div>

          <!-- 3D Ultrasonic Anemometer & Electronics -->
          <div style="border:2px solid #0d9488; border-radius:12px; padding:16px; background:#f0fdfa;">
            <h3 style="font-size:16px; color:#0f766e; margin-bottom:10px;">🌬️ 3D 超音波風向風速計 &amp; 電控常見損壞</h3>
            <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; border-left:4px solid #dc2626; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">機構易損 1</span> <strong>精密探頭支柱碰撞歪斜</strong><br>
                3D 風速計靠三對探頭發射時間差 (ToF) 計算風速向量，只要機械清潔時不小心撞歪 <strong>1° 角度或縮短 0.5mm 距離</strong>，風速零點立即永久偏移！
              </div>
              <div style="background:#fff; border-left:4px solid #d97706; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">環境易損 2</span> <strong>感測器表面結露／化學腐蝕／粉塵附著</strong><br>
                潔淨室酸鹼氣體或冷凝水附著於壓電陶瓷頭，造成阻抗失配與發射衰減。
              </div>
              <div style="background:#fff; border-left:4px solid #7c3aed; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">電子易損 3</span> <strong>4-20mA / RS-485 接地電位差燒通訊晶片</strong><br>
                與高壓變頻馬達共管佈線導致浪湧擊穿收發器；現場須測迴路電流是否落在 4.00~20.00 mA 對應線性區，並檢查光耦合隔離。
              </div>
            </div>
          </div>
        </div>

        <div style="background:#0f172a; color:#f8fafc; border-radius:10px; padding:12px 18px; font-size:12.5px;">
          <strong>現場檢核三步驟：</strong>① 檢視接收波形強度 (AGC / Signal Strength) 是否達標 ➔ ② 排除氣泡、補塗耐高溫耦合矽脂、檢查上下游直管段 ➔ ③ 量測 24V 供電品質與 4-20mA 迴路負載電阻 (通常 ≤ 500 Ω)。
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
