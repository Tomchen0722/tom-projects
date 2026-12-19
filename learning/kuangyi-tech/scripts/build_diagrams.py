# -*- coding: utf-8 -*-
"""
產生 6 張「高中程度一看就懂」的白話工程圖解圖片 (PNG, 2x Retina)
專案：廣億科技 (KUANG YI) 代理品牌白話技術教學與失效排查百科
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
"""

DIAGRAMS = []

# Fig 1
DIAGRAMS.append({
    "name": "fig1-kuangyi-architecture",
    "width": 1280,
    "height": 700,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 1｜廣億科技代理的 9 大品牌在做什麼？（白話全景圖）</h1>
          <p>把一台精密自動化設備想成一個人：腳要站得穩（防震）、手要動得準（馬達滑台）、耳朵心臟要正常（檢測與供電）</p>
        </div>
        <span class="banner-tag">FIG. 01 白話全景圖</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 18px;">
          <div style="border:2px solid #2563eb; border-radius:12px; background:#eff6ff; padding:14px;">
            <div style="background:#1d4ed8; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
              一、讓機器精準動起來（作動定位）
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:12.5px;">
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>1. Oriental Motor 東方馬達</strong><br>
                <span style="color:#475569;">工廠最常見的各式小馬達、電動滑台、旋轉台與散熱風扇（免電池就能記住位置的明星馬達）</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>2. NSK 日本精工</strong><br>
                <span style="color:#475569;">像超滑順的高精度軌道與螺桿（滾珠螺桿、線性滑軌），還有沒齒輪也能精準轉盤的 D.D. 馬達</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>3. TOYO NANO 東佑達奈米</strong><br>
                <span style="color:#475569;">利用噴氣把平台「浮在空中」移動（空氣軸承），完全不摩擦不會掉粉塵，奈米等級精度！</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>4. SURUGA SEIKI 駿河精機</strong><br>
                <span style="color:#475569;">專門微調鏡頭、光纖對準的小巧滑台（能上下、左右、還能微調傾斜角度）</span>
              </div>
              <div style="background:#fff; border-left:4px solid #1d4ed8; padding:8px 10px; border-radius:6px;">
                <strong>5. THK PRECISION</strong><br>
                <span style="color:#475569;">通電就會長高縮短的「壓電陶瓷」超微動滑台，以及感應極微弱觸碰力道的感測器</span>
              </div>
            </div>
          </div>

          <div style="border:2px solid #0d9488; border-radius:12px; background:#f0fdfa; padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="background:#0f766e; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
                二、讓機器穩如泰山（除振防震）
              </div>
              <div style="background:#fff; border-left:4px solid #0f766e; padding:12px; border-radius:6px; font-size:12.5px; line-height:1.6;">
                <strong>6. KURASHIKI KAKO 倉敷化工</strong><br>
                • 主動式除振台（像抗噪耳機一樣，偵測到晃動就主動出反向力抵消）<br>
                • 被動式氣壓防震桌（像坐在充氣球上面隔離地板震動）<br>
                • 高性能防震橡膠與腳座
              </div>
              <div style="margin-top:12px; background:#ccfbf1; border:1px dashed #0f766e; border-radius:8px; padding:10px; font-size:12px; color:#134e4a; line-height:1.55;">
                <strong>生活化比喻：</strong><br>
                要在搖晃的公車上拿針穿線（就像左邊的奈米滑台在做精密加工）是不可能的！所以必須先在下面墊一張<strong>倉敷除振台</strong>擋掉大樓冷氣和卡車經過的震動。
              </div>
            </div>
            <div style="background:#0f172a; color:#38bdf8; border-radius:8px; padding:10px; font-size:12px; text-align:center; margin-top:10px;">
              底層防震做好 ➔ 上層定位才能準！
            </div>
          </div>

          <div style="border:2px solid #d97706; border-radius:12px; background:#fffbeb; padding:14px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="background:#b45309; color:#fff; padding:8px 12px; border-radius:8px; font-weight:800; font-size:15px; margin-bottom:12px; text-align:center;">
                三、耳朵測量與穩定心臟供電（檢測控制）
              </div>
              <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px;">
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>7. SONIC CORPORATION</strong><br>
                  <span style="color:#475569;">用「聽不到的音波」從管子外面測藥水流多快、或測無塵室裡微弱空氣往哪吹</span>
                </div>
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>8. ABB 工業變頻器</strong><br>
                  <span style="color:#475569;">幫大馬達控制油門快慢的變速箱（馬達轉慢一點就能省下超多電費！）</span>
                </div>
                <div style="background:#fff; border-left:4px solid #b45309; padding:9px 10px; border-radius:6px;">
                  <strong>9. COSEL 科索電源與濾波器</strong><br>
                  <span style="color:#475569;">把牆壁 110V/220V 電變成乾淨穩定 24V 的頂級供電心臟，並過濾電流雜訊</span>
                </div>
              </div>
            </div>
            <div style="margin-top:10px; background:#fef3c7; border:1px dashed #b45309; border-radius:8px; padding:10px; font-size:12px; color:#78350f;">
              <strong>白話工程鐵則：</strong>供電不穩（像喝到髒水），感測器和電腦就一直當機亂報警！修機器時先看供電和雜訊最省事。
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 2
DIAGRAMS.append({
    "name": "fig2-motor-drive-failures",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 2｜馬達與滑軌（東方馬達 / NSK / 駿河）最常壞在哪？（高中生白話圖解）</h1>
          <p>看懂電線斷裂、助跑電容衰退、軸心沒對齊折斷，還有像腳踏車鍊條乾磨冒紅粉的現場真相</p>
        </div>
        <span class="banner-tag">FIG. 02 馬達滑軌失效</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:14px; margin-bottom:16px;">
          <div style="border:2px solid #dc2626; border-radius:10px; padding:12px; background:#fef2f2;">
            <div style="font-weight:800; color:#991b1b; font-size:14px; margin-bottom:6px;">① 電箱裡與訊號線（最易壞）</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">易壞 1</span> <strong>裡面的蓄水小電池乾掉（電容）</strong><br>
              箱子太熱讓電容裡的水份蒸發，穩壓能力失效，驅動器一重載就跳電報警。<br>
              <span class="fail-badge">易壞 2</span> <strong>線材來回折斷（拖鏈斷芯）</strong><br>
              跟手機充電線每天彎折一樣，裡面銅線半斷不斷，走到某個角度就斷訊報錯！
            </div>
          </div>

          <div style="border:2px solid #d97706; border-radius:10px; padding:12px; background:#fffbeb;">
            <div style="font-weight:800; color:#92400e; font-size:14px; margin-bottom:6px;">② 馬達本體與煞車（最易壞）</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">易壞 1</span> <strong>煞車沒全放開就硬轉（磨光）</strong><br>
              給煞車的 24V 電壓太弱，就像手煞車沒放到底硬開車，煞車片磨光後停電垂直軸就往下掉！<br>
              <span class="fail-badge">易壞 2</span> <strong>小馬達助跑電容沒力</strong><br>
              AC 調速馬達的進相電容老化，馬達像沒人推一樣在原地嗡嗡叫發燙。
            </div>
          </div>

          <div style="border:2px solid #2563eb; border-radius:10px; padding:12px; background:#eff6ff;">
            <div style="font-weight:800; color:#1e40af; font-size:14px; margin-bottom:6px;">③ 兩根軸沒對準硬鎖（斷軸）</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">易壞</span> <strong>聯軸器偏心折斷鐵棒</strong><br>
              馬達軸和螺桿沒對正，硬鎖在一起轉，就像你把一根迴紋針來回折彎，轉幾萬圈後鐵軸直接從根部應聲折斷！<br>
              • 檢查工具：<strong>槓桿千分表</strong>看它轉的時候有沒有晃。
            </div>
          </div>

          <div style="border:2px solid #0d9488; border-radius:10px; padding:12px; background:#f0fdfa;">
            <div style="font-weight:800; color:#0f766e; font-size:14px; margin-bottom:6px;">④ 螺桿／滑軌（冒紅粉＆卡死）</div>
            <div style="font-size:12px; color:#334155; line-height:1.55;">
              <span class="fail-badge">易壞 1</span> <strong>微動磨耗（一直蹭同個點）</strong><br>
              一直只在 2mm 小範圍來回動，旁邊的油進不去，乾磨出像生鏽的「紅褐色鐵粉」且間隙變大！<br>
              <span class="fail-badge">易壞 2</span> <strong>滾柱架滑歪頂死 (駿河)</strong><br>
              煞停太猛把軌道裡裝鋼珠的塑膠架甩到撞牆，行程直接卡住走不完。
            </div>
          </div>
        </div>

        <div style="border:1px solid #cbd5e1; border-radius:10px; overflow:hidden;">
          <div style="background:#0f172a; color:#fff; padding:8px 14px; font-size:13px; font-weight:800;">
            現場一分鐘排查懶人表（看症狀 ➔ 拿什麼表測 ➔ 怎麼修）
          </div>
          <table style="width:100%; border-collapse:collapse; font-size:12px;">
            <thead>
              <tr style="background:#e2e8f0; text-align:left;">
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">現場看到的怪現象</th>
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">電子怎麼查（拿電表／看燈號）</th>
                <th style="padding:7px 10px; border:1px solid #cbd5e1;">機構怎麼查（動手檢查／量表）</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">馬達尖叫、摸起來超燙或過載跳電</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">量煞車接頭電有沒有掉到 21V 以下；量線圈有沒有漏電碰殼</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">把聯軸器鬆開，用手直接轉轉看滑台順不順（如果超緊代表卡住或歪掉了！）</td>
              </tr>
              <tr style="background:#f8fafc;">
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">每次停的位置越跑越歪（不準了）</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">檢查細線有沒有接觸不良；看編碼器線是不是跟高壓線綁一起被干擾</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">用千分表頂住滑台，往前走再立刻退回，看有沒有「空轉沒動」的間隙 (背隙)</td>
              </tr>
              <tr>
                <td style="padding:7px 10px; border:1px solid #cbd5e1; font-weight:700;">滑軌上出現乾乾的紅褐色粉末</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">看驅動器電流有沒有在那個區段突然飆高</td>
                <td style="padding:7px 10px; border:1px solid #cbd5e1;">擦乾淨補原廠油脂，並改程式讓機器定時「全行程大步走一回」把油帶過去</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    """
})

# Fig 3
DIAGRAMS.append({
    "name": "fig3-nanostage-airbearing",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 3｜TOYO NANO 空氣浮動平台 &amp; THK 壓電磚塊：超嬌貴元件別踩雷！</h1>
          <p>這兩種平台精度高到可以移動幾百個原子的距離，但也因為極精密，只要一斷氣或手潮濕撞到就會立刻報銷</p>
        </div>
        <span class="banner-tag">FIG. 03 氣浮與壓電系統</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div style="border:2px solid #0284c7; border-radius:12px; padding:16px; background:#f0f9ff;">
          <h3 style="font-size:16px; color:#0369a1; margin-bottom:10px;">🔵 TOYO NANO 空氣軸承（像空氣曲棍球桌！）</h3>
          <div style="background:#fff; border:1px solid #bae6fd; border-radius:8px; padding:12px; margin-bottom:12px; font-size:12.5px; line-height:1.6;">
            <strong>白話原理：</strong><br>
            玩過夜市空氣曲棍球嗎？底部吹氣把球浮起來滑動完全沒阻力！這個平台也是從特製多孔石墨墊吹出氣體，讓滑塊浮在石頭軌上方僅 <strong>5 微米（比頭髮細 10 倍）</strong> 完全不接觸移動。
          </div>
          <div style="background:#fef2f2; border-left:4px solid #dc2626; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">一秒報銷大忌</span> <strong>沒開氣壓就用手硬推！</strong><br>
            氣壓低於 <strong>0.4 MPa</strong> 時氣墊消失，石墨墊直接貼死石頭表面。這時候如果用手硬推或馬達強拉，石頭軌會像用砂紙刮玻璃一樣瞬間刮花報廢！
          </div>
          <div style="background:#fffbeb; border-left:4px solid #d97706; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">常見環境問題</span> <strong>空氣裡有水氣油漬堵住小氣孔</strong><br>
            吹氣管路的過濾棉沒定期換，油泥堵住石墨微孔 → 一邊浮不起來斜掉，旁邊量尺就擦撞壞掉！
          </div>
          <div style="background:#dcfce7; border:1px solid #86efac; border-radius:6px; padding:8px 12px; font-size:12px; color:#14532d; font-weight:700;">
            ✅ 保命規則：未通潔淨乾空氣前，一根手指都不能去推氣浮平台！
          </div>
        </div>

        <div style="border:2px solid #7c3aed; border-radius:12px; padding:16px; background:#f5f3ff;">
          <h3 style="font-size:16px; color:#5b21b6; margin-bottom:10px;">🟣 THK PRECISION 壓電平台（通電就長高的魔法陶瓷）</h3>
          <div style="background:#fff; border:1px solid #ddd6fe; border-radius:8px; padding:12px; margin-bottom:12px; font-size:12.5px; line-height:1.6;">
            <strong>白話原理：</strong><br>
            壓電陶瓷疊在一起像一塊會通電伸長的魔法磚頭，通入 0~150V 直流電就能精準伸長幾十微米，快到一秒動幾千次！完全沒有滾珠不會磨損。
          </div>
          <div style="background:#fef2f2; border-left:4px solid #dc2626; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">電子最易壞</span> <strong>空氣太潮濕 (＞60% RH) 通高壓直接燒毀</strong><br>
            濕氣跑到陶瓷表面加上高電壓，金屬電極會長出像樹枝的導電絲短路，一送電就爆電流燒毀控制器！
          </div>
          <div style="background:#fffbeb; border-left:4px solid #d97706; padding:10px 12px; border-radius:6px; font-size:12.5px; line-height:1.6; margin-bottom:10px;">
            <span class="fail-badge">機構最易壞</span> <strong>像餅乾／瓷磚一樣，最怕側撞或扳歪！</strong><br>
            陶瓷很能承受「正上方往下壓」，但只要從旁邊敲到或鎖東西重心歪一邊，裡面直接啪一聲脆裂！
          </div>
          <div style="background:#dcfce7; border:1px solid #86efac; border-radius:6px; padding:8px 12px; font-size:12px; color:#14532d; font-weight:700;">
            ✅ 檢查禁忌：絕對不可以用 500V/1000V 傳統高壓搖表去電它，會直接把陶瓷打穿！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 4
DIAGRAMS.append({
    "name": "fig4-vibration-isolation",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 4｜倉敷化工除振台：為什麼開了防震反而自己晃個不停？</h1>
          <p>一張圖秒懂「氣球漏氣下沉」、「水閥卡住呼吸晃動」跟「抗噪電子偵測壞掉自激狂晃」怎麼一秒分出來</p>
        </div>
        <span class="banner-tag">FIG. 04 除振防震排查</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom:16px;">
          <div style="border:2px solid #0d9488; border-radius:12px; padding:16px; background:#f0fdfa;">
            <h3 style="font-size:15px; color:#0f766e; margin-bottom:10px;">⚙️ 氣球與機械閥門出問題（跟沒開電有關嗎？無關！）</h3>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">1. 橡膠氣球龜裂漏氣</span><br>
                <strong>白話原因：</strong>底下的橡膠氣囊用久老化產生小破洞。<br>
                <strong>看到現象：</strong>桌子某一角慢慢塌下去、空壓機一直在打氣、拿肥皂水塗邊緣會冒泡！
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">2. 水平調整閥門卡垢（像馬桶水箱浮球卡住）</span><br>
                <strong>白話原因：</strong>氣源有油泥水垢卡住進排氣小針。<br>
                <strong>看到現象：</strong>桌子一直重複「充氣變太高 ➔ 放氣變太低」，每隔幾秒上下喘氣呼吸晃動！
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #99f6e4;">
                <span class="fail-badge">3. 搬家後忘記拆掉「紅色固定螺絲」</span><br>
                <strong>白話原因：</strong>防撞螺絲沒拆根本還鎖死在鋼架上，氣充再滿也沒浮起來！
              </div>
            </div>
          </div>

          <div style="border:2px solid #dc2626; border-radius:12px; padding:16px; background:#fef2f2;">
            <h3 style="font-size:15px; color:#991b1b; margin-bottom:10px;">⚡ 電子感測器故障（主動式就像抗噪耳機壞掉！）</h3>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">1. 震動感測器飄移／線被壓傷</span><br>
                <strong>白話原因：</strong>就像抗噪耳機的麥克風壞掉一直傳出嗡嗡雜音，主動馬達收到假警報就一直反向推撞桌子！<br>
                <strong>看到現象：</strong>一開電源桌子反而<strong>自己狂抖發出嗡嗡高頻鳴響</strong>！
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">2. 桌上加了重物卻沒重新做電腦校準</span><br>
                <strong>白話原因：</strong>桌子上多放了一台大顯微鏡重量變了，沒按 Auto-Tuning 重新計算力道，控制力道過頭就會震盪。
              </div>
              <div style="background:#fff; padding:10px; border-radius:8px; border:1px solid #fecaca;">
                <span class="fail-badge">3. 控制氣壓比例閥漂移</span><br>
                控制板輸出失準造成某一角氣囊一直狂打氣頂死到上限警報。
              </div>
            </div>
          </div>
        </div>

        <div style="background:#0f172a; color:#f8fafc; border-radius:10px; padding:12px 18px; font-size:13px;">
          <strong>一秒抓兇手「二分法」：</strong>直接把除振台的控制電源 <strong>OFF 關掉</strong>！➔ 如果立刻不晃變安靜 ＝ <strong>電子感測器／參數問題</strong>；如果一樣歪一邊或呼吸上下晃 ＝ <strong>氣囊破洞／水平閥卡住</strong>！
        </div>
      </div>
    </div>
    """
})

# Fig 5
DIAGRAMS.append({
    "name": "fig5-power-vfd-diagnostics",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 5｜ABB 變頻器 &amp; COSEL 電源：電表量出 24V 正常為何電腦還一直重開機？</h1>
          <p>高中生必懂的電力診斷精華：水塔破洞（紋波）、高溫壽命減半、風扇積灰過熱，以及絕不直接換機重炸！</p>
        </div>
        <span class="banner-tag">FIG. 05 電力與變頻排查</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div style="border:2px solid #dc2626; border-radius:12px; padding:16px; background:#fef2f2;">
          <h3 style="font-size:16px; color:#991b1b; margin-bottom:10px;">⚡ ABB 工業變頻器（大馬達的電子變速箱）</h3>
          <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>① 散熱風扇積灰卡死（第 1 名耗材）</strong><br>
              跟桌上型電腦一樣，底部風扇卡滿灰塵不轉了，散熱片滾燙直接跳 <code>OH 過熱警報</code> 停機保護。
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>② 內部開關晶體 (IGBT) 燒毀炸機</strong><br>
              常常是因為<strong>外面的馬達電線破皮接地短路</strong>把變頻器拖下水！⚠️ 換新機前沒先拔線測馬達絕緣，新機送電一秒馬上跟著炸！
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #fecaca;">
              <strong>③ 頻繁一直開關總電燒斷緩衝電阻 + 端子鬆動燒黑</strong><br>
              兩次送電之間沒等 3 分鐘讓大電容放完電就開開關關，或是鎖電線螺絲熱鬆脫打火花碳化！
            </div>
          </div>
        </div>

        <div style="border:2px solid #2563eb; border-radius:12px; padding:16px; background:#eff6ff;">
          <h3 style="font-size:16px; color:#1e40af; margin-bottom:10px;">🔋 COSEL 電源供應器（把市電變純淨直流的心臟）</h3>
          <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>① 現場最大陷阱：三用電表看有 24V，電腦卻一直當機！</strong><br>
              電源裡負責穩壓的大電容就像「儲水塔」乾掉了，一般電表只算出平均水位有 24V；拿<strong>示波器調 AC 檔</strong>一看，上面全是 500mV 狂跳的大水波（紋波），電腦立刻當機！
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>② 溫度每升高 10℃，電容壽命少一半！</strong><br>
              電控箱裡面不透風聚熱到 65℃，本來能用 10 年的頂級電源會提早在 2 年多就老化乾涸。
            </div>
            <div style="background:#fff; border-radius:6px; padding:8px 10px; border:1px solid #bfdbfe;">
              <strong>③ 裸板掉進鐵屑拉弧 ＋ 沒裝「洩壓二極體」被打穿</strong><br>
              金屬粉塵掉進沒蓋子的電源直接短路起火；電磁閥斷電反彈回的「回馬槍高壓」沒加二極體擋掉會擊穿電源輸出端！
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 6
DIAGRAMS.append({
    "name": "fig6-sonic-flow-troubleshooting",
    "width": 1280,
    "height": 680,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 6｜SONIC 超音波流量計 &amp; 3D 風速計：明明水管有水為何測出來是 0？</h1>
          <p>用蝙蝠發射音波的原理就能想通：音波只要撞到「空氣泡泡」或「接觸縫隙」就會全部彈回去收不到！</p>
        </div>
        <span class="banner-tag">FIG. 06 超音波檢測圖解</span>
      </div>
      <div class="body-pad">
        <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap: 18px; margin-bottom:16px;">
          <div style="border:2px solid #0284c7; border-radius:12px; padding:16px; background:#f0f9ff;">
            <h3 style="font-size:16px; color:#0369a1; margin-bottom:10px;">💧 液體流量計：音波穿不過去的 3 個原因</h3>
            <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; border-left:4px solid #dc2626; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">最常見 1</span> <strong>水管裡混進小氣泡 / 水沒流滿</strong><br>
                超音波只要碰到小氣泡就像撞到牆壁一樣彈走！所以千萬不要裝在水管最高處（容易積空氣），要裝在「水由下往上流、保證滿管」的地方。
              </div>
              <div style="background:#fff; border-left:4px solid #d97706; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">最常見 2</span> <strong>貼片塗的「矽脂果凍 (耦合劑)」乾裂掉了</strong><br>
                就像做超音波產檢要塗果凍趕走空氣！一旦用久乾掉產生空氣縫，音波就傳不進水管裡直接顯示 Signal Weak 歸零。
              </div>
              <div style="background:#fff; border-left:4px solid #2563eb; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">常見失誤 3</span> <strong>離轉彎處太近，水流正在打轉亂流</strong><br>
                轉彎處水流會像漩渦一樣亂跑，前後必須留夠直管距離（<strong>上游至少 10 倍管寬、下游至少 5 倍管寬</strong>）讓水流變順才準。
              </div>
            </div>
          </div>

          <div style="border:2px solid #0d9488; border-radius:12px; padding:16px; background:#f0fdfa;">
            <h3 style="font-size:16px; color:#0f766e; margin-bottom:10px;">🌬️ 3D 超音波風速計：極微小的擦撞就會害準度報銷</h3>
            <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
              <div style="background:#fff; border-left:4px solid #dc2626; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">機構易損 1</span> <strong>做無塵室清潔時不小心撞歪支架</strong><br>
                3D 風速計靠算兩顆探頭之間音波飛過去的時間差。只要探頭架被抹布撞歪短短 <strong>0.5 毫米</strong>，完全沒風的室內也會錯顯示風速 0.8 m/s！
              </div>
              <div style="background:#fff; border-left:4px solid #d97706; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">環境問題 2</span> <strong>探頭結水珠露水或卡厚灰塵</strong><br>
                發射頭表面被凝結的水珠或酸鹼結晶覆蓋後，聲音發不出去就收不到回波。
              </div>
              <div style="background:#fff; border-left:4px solid #7c3aed; padding:8px 10px; border-radius:6px;">
                <span class="fail-badge">電線問題 3</span> <strong>訊號線跟大馬達線放一起被打壞通訊晶片</strong><br>
                4-20mA 或 RS-485 通訊線跟變頻馬達綁同一條線槽，高壓雜訊會直接打穿裡面的通訊小晶片，電腦端永遠讀到 0！
              </div>
            </div>
          </div>
        </div>

        <div style="background:#0f172a; color:#f8fafc; border-radius:10px; padding:12px 18px; font-size:12.5px;">
          <strong>現場排查口訣：</strong>80% 不是流量計壞掉！先看主機畫面「訊號強度 (Signal)」➔ 補塗超音波耦合果凍 ➔ 排除氣泡與直管段 ➔ 最後查電線干擾與供電！
        </div>
      </div>
    </div>
    """
})

# Fig 7: 三用電表五大檔位、插孔與安全接法圖解
DIAGRAMS.append({
    "name": "fig7-multimeter-guide",
    "width": 1280,
    "height": 720,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 7｜三用電表 (Digital Multimeter) 五大常用檔位 × 紅黑棒插孔實戰</h1>
          <p>高中生 3 分鐘學會現場抓故障：什麼情況「絕不能通電量」、紅棒插錯孔會發生什麼事、以及五大符號怎麼用</p>
        </div>
        <span class="banner-tag">FIG. 07 三用電表教學</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 390px 1fr; gap: 20px;">
        <!-- Left: Visual Multimeter Panel Mockup -->
        <div style="background:#1e293b; border-radius:16px; padding:18px; color:#fff; border:3px solid #eab308; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-size:13px; color:#fde047; font-weight:800; text-align:center; margin-bottom:8px;">數位三用電表正面結構圖解</div>
            <!-- LCD -->
            <div style="background:#cbd5e1; color:#0f172a; border-radius:8px; padding:10px 14px; font-family:Consolas, monospace; text-align:right; border:3px solid #334155; margin-bottom:14px;">
              <div style="font-size:11px; text-align:left; font-weight:700;">AUTO  DC  V</div>
              <div style="font-size:28px; font-weight:800; letter-spacing:1px;">24.02 V</div>
            </div>
            <!-- Dial Diagram -->
            <div style="background:#334155; border-radius:12px; padding:12px; margin-bottom:14px;">
              <div style="font-size:12px; font-weight:800; color:#38bdf8; margin-bottom:8px; text-align:center;">中間大轉盤五大核心符號</div>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; font-size:12px;">
                <div style="background:#0f172a; padding:6px 8px; border-radius:6px; border-left:3px solid #38bdf8;"><strong>V⎓</strong> 直流電壓 (DC)</div>
                <div style="background:#0f172a; padding:6px 8px; border-radius:6px; border-left:3px solid #f59e0b;"><strong>V∿</strong> 交流電壓 (AC)</div>
                <div style="background:#0f172a; padding:6px 8px; border-radius:6px; border-left:3px solid #10b981;"><strong>Ω</strong> 電阻檔 (斷電!)</div>
                <div style="background:#0f172a; padding:6px 8px; border-radius:6px; border-left:3px solid #a855f7;"><strong>•)))</strong> 導通嗶嗶 (斷電!)</div>
                <div style="grid-column:span 2; background:#0f172a; padding:6px 8px; border-radius:6px; border-left:3px solid #ec4899; text-align:center;"><strong>┤├ (F / μF)</strong> 電容檔 (必須先放電!)</div>
              </div>
            </div>
          </div>

          <!-- Bottom Probe Jacks -->
          <div style="background:#0f172a; border-radius:10px; padding:12px;">
            <div style="font-size:12px; font-weight:800; color:#fca5a5; margin-bottom:8px; text-align:center;">下方插孔規則（99% 時間插右邊這兩個！）</div>
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; text-align:center; font-size:11px;">
              <div style="background:#450a0a; border:1px solid #ef4444; border-radius:8px; padding:8px 4px;">
                <div style="width:18px; height:18px; border-radius:50%; background:#ef4444; margin:0 auto 4px; border:2px solid #fff;"></div>
                <strong>10A / mA 孔</strong><br><span style="color:#fca5a5;">量電流才插!<br>平常禁止插這</span>
              </div>
              <div style="background:#1e293b; border:2px solid #38bdf8; border-radius:8px; padding:8px 4px;">
                <div style="width:18px; height:18px; border-radius:50%; background:#0f172a; margin:0 auto 4px; border:2px solid #94a3b8;"></div>
                <strong>COM 孔</strong><br><span style="color:#7dd3fc;">黑棒永遠插這<br>當作 0V 基準</span>
              </div>
              <div style="background:#450a0a; border:2px solid #22c55e; border-radius:8px; padding:8px 4px;">
                <div style="width:18px; height:18px; border-radius:50%; background:#dc2626; margin:0 auto 4px; border:2px solid #fff;"></div>
                <strong>V Ω ┤├ 孔</strong><br><span style="color:#86efac;">紅棒日常插這<br>量電壓/電阻</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: 5 Modes Explained -->
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="background:#eff6ff; border-left:5px solid #2563eb; border-radius:8px; padding:10px 14px; font-size:12.5px;">
            <strong>1. V⎓ 直流電壓 (DC Voltage) — 【可通電並聯量】</strong><br>
            • <strong>用途：</strong>量 COSEL 24V 電源、東方馬達煞車線 (須 ≥ 21.6V)、電池 (≥ 3.3V)。紅碰正(+)、黑碰負(-)，出現負號只代表紅黑反了不用慌！
          </div>
          <div style="background:#fffbeb; border-left:5px solid #d97706; border-radius:8px; padding:10px 14px; font-size:12.5px;">
            <strong>2. V∿ 交流電壓 (AC Voltage) — 【可通電並聯量｜防觸電！】</strong><br>
            • <strong>用途：</strong>量牆壁插座 (110V)、ABB 變頻器輸入三相電 (R/S/T 兩兩之間應為 220V 或 380V)。兩根棒不分正負。
          </div>
          <div style="background:#ecfdf5; border-left:5px solid #10b981; border-radius:8px; padding:10px 14px; font-size:12.5px;">
            <strong>3. Ω 電阻檔 (Resistance) — 【⚠️ 一定要先關電源並拆掉待測物！】</strong><br>
            • <strong>用途：</strong>量 ABB 外接煞車電阻有無燒斷 (OL 代表斷路無窮大)、量馬達三組線圈阻值是否相等。帶電硬量電阻會直接燒掉電表！
          </div>
          <div style="background:#f5f3ff; border-left:5px solid #7c3aed; border-radius:8px; padding:10px 14px; font-size:12.5px;">
            <strong>4. •))) 導通蜂鳴檔 (Continuity) — 【⚠️ 一定要先斷電！】</strong><br>
            • <strong>用途：</strong>起手式先把紅黑棒碰在一起確認有「嗶！」聲。用來抓「外皮沒破但裡面斷掉的細電線」、查保險絲斷沒斷、查電線有沒有碰鐵殼短路。
          </div>
          <div style="background:#fef2f2; border-left:5px solid #dc2626; border-radius:8px; padding:10px 14px; font-size:12.5px;">
            <strong>5. ┤├ 電容檔 (Capacitance) — 【⚠️ 必先斷電並拿絕緣起子短接兩腳「放電」！】</strong><br>
            • <strong>用途：</strong>量東方單相馬達「進相助跑電容」容值有無掉到規格 85% 以下；沒放電直接量會讓電容裡面殘電瞬間炸壞電表！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 8: 示波器使用步驟與 AC/DC 耦合抓紋波圖解
DIAGRAMS.append({
    "name": "fig8-oscilloscope-guide",
    "width": 1280,
    "height": 720,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 8｜示波器 (Oscilloscope) 新手秒懂攻略：探棒 1X/10X 與 AC 耦合抓紋波</h1>
          <p>為什麼三用電表是盲人摸象，示波器卻能把肉眼看不見的「高頻水面波浪 (Ripple)」和「馬達干擾毛刺」拍成照片？</p>
        </div>
        <span class="banner-tag">FIG. 08 示波器教學</span>
      </div>
      <div class="body-pad">
        <!-- Top Row: Probe + 3 Core Knobs -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom:14px;">
          <div style="border:2px solid #0284c7; border-radius:12px; padding:14px; background:#f0f9ff;">
            <h3 style="font-size:15px; color:#0369a1; margin-bottom:8px;">🔌 第一步：探棒 (Probe) 怎麼接才不會量錯 10 倍？</h3>
            <div style="font-size:12.5px; color:#1e293b; line-height:1.6;">
              1. <strong>鱷魚夾接負極 (0V / GND)</strong>、<strong>前面彈簧鉤子鉤訊號正極</strong>。<br>
              2. ⚠️ <strong>新手 90% 必犯錯誤 —「1X / 10X 撥片」沒對齊！</strong><br>
              探棒握把上有個小撥片寫著 <code>1X</code> / <code>10X</code>。通常建議切到 <strong>10X</strong>（比較保護示波器能耐高壓），但<strong>示波器螢幕頻道設定也必須同步改為 10X</strong>，否則螢幕上的 24V 會被縮小看成 2.4V！
            </div>
          </div>

          <div style="border:2px solid #0d9488; border-radius:12px; padding:14px; background:#f0fdfa;">
            <h3 style="font-size:15px; color:#0f766e; margin-bottom:8px;">🎛️ 第二步：三大旋鈕（把示波器想成相機放大鏡）</h3>
            <div style="font-size:12.5px; color:#1e293b; line-height:1.6;">
              1. <strong>垂直格數 (Volts/div)</strong>：調「上下高低倍率」，像把電壓高度拉大或縮小。<br>
              2. <strong>水平時間 (Time/div)</strong>：調「左右時間快慢」，把每秒跑幾萬次的波拉寬來看。<br>
              3. <strong>觸發線 (Trigger Level)</strong>：相機對焦鎖定！要把箭頭轉到波浪穿過的中間高度，畫面波形才會定住不動；不會調時先按右上角 <strong>AUTO (自動對焦)</strong>！
            </div>
          </div>
        </div>

        <!-- Bottom Row: DC vs AC Coupling Waveform Comparison -->
        <div style="background:#0f172a; border-radius:12px; padding:16px; color:#fff;">
          <div style="font-size:15px; font-weight:800; color:#38bdf8; margin-bottom:10px;">
            🔍 第三步（必殺絕技！）：切換「DC 耦合」vs「AC 耦合」抓出老化電源裡的大波浪！
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px;">
            <!-- Box 1: DC Coupling -->
            <div style="background:#1e293b; border:1px solid #475569; border-radius:8px; padding:12px;">
              <div style="font-size:13px; font-weight:800; color:#94a3b8; margin-bottom:6px;">① 用 DC 耦合模式看 24V 電源</div>
              <div style="background:#020617; height:86px; border-radius:6px; position:relative; border:1px solid #334155; padding:8px;">
                <div style="position:absolute; left:8px; right:8px; bottom:14px; border-top:1px dashed #475569; font-size:10px; color:#64748b;">0V 基準線</div>
                <div style="position:absolute; left:8px; right:8px; top:20px; height:4px; background:#22c55e; border-radius:2px;"></div>
                <div style="position:absolute; right:10px; top:6px; font-size:11px; color:#22c55e; font-weight:700;">看起來是一條平平的 24V 直線</div>
              </div>
              <div style="font-size:11.5px; color:#cbd5e1; margin-top:6px;">
                因為 24V 太高，每一格設 10V，頂端 0.5V 的震動根本小到看不見！（三用電表也是被這樣騙過去）
              </div>
            </div>

            <!-- Box 2: AC Coupling -->
            <div style="background:#1e293b; border:2px solid #ef4444; border-radius:8px; padding:12px;">
              <div style="font-size:13px; font-weight:800; color:#fca5a5; margin-bottom:6px;">② 切 AC 耦合 + 放大看頂端水面波浪！</div>
              <div style="background:#020617; height:86px; border-radius:6px; position:relative; border:1px solid #ef4444; overflow:hidden;">
                <svg viewBox="0 0 300 86" width="100%" height="100%">
                  <line x1="0" y1="43" x2="300" y2="43" stroke="#334155" stroke-dasharray="4"/>
                  <polyline points="0,43 15,12 30,74 45,10 60,76 75,14 90,72 105,12 120,75 135,11 150,74 165,13 180,73 195,12 210,75 225,11 240,74 255,14 270,73 285,12 300,72" fill="none" stroke="#ef4444" stroke-width="2.5"/>
                </svg>
                <div style="position:absolute; right:8px; top:4px; font-size:11px; color:#fca5a5; font-weight:800; background:rgba(0,0,0,0.6); padding:1px 6px;">抓到了! 600 mVp-p 大紋波</div>
              </div>
              <div style="font-size:11.5px; color:#fecaca; margin-top:6px;">
                AC 耦合幫你把 24V 高度剪掉歸零，再轉 Volts/div 到 100mV/格，立刻揪出老化電容的狂跳鋸齒波！
              </div>
            </div>

              <!-- Box 3: Pulse Square Wave -->
            <div style="background:#1e293b; border:2px solid #38bdf8; border-radius:8px; padding:12px;">
              <div style="font-size:13px; font-weight:800; color:#7dd3fc; margin-bottom:6px;">③ 正常方波 vs 變頻器干擾毛刺</div>
              <div style="background:#020617; height:86px; border-radius:6px; position:relative; border:1px solid #0284c7; overflow:hidden;">
                <svg viewBox="0 0 300 86" width="100%" height="100%">
                  <polyline points="10,65 10,20 70,20 70,65 130,65 130,20 190,20 190,65 250,65 250,20 290,20" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
                  <polyline points="20,20 23,5 26,35 29,12 32,20" fill="none" stroke="#facc15" stroke-width="2"/>
                  <polyline points="155,20 158,3 161,38 164,10 167,20" fill="none" stroke="#facc15" stroke-width="2"/>
                </svg>
                <div style="position:absolute; right:8px; bottom:4px; font-size:10.5px; color:#fde047; font-weight:700; background:rgba(0,0,0,0.6); padding:1px 6px;">黃色尖刺＝高壓電干擾!</div>
              </div>
              <div style="font-size:11.5px; color:#bae6fd; margin-top:6px;">
                馬達脈波本來該是乾淨整齊的「藍色方塊波」，上面長滿黃色細針＝旁邊電線有電磁干擾，立刻分槽！
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 9: 初學者圖解 - 電容安全放電 SOP + 什麼是導通 & 蜂鳴檔 4 種狀態判讀
DIAGRAMS.append({
    "name": "fig9-beginner-discharge-continuity",
    "width": 1280,
    "height": 740,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 9｜初學者入門必看：電容怎麼安全放電？什麼叫「導通」＆ 蜂鳴檔 4 狀態判讀</h1>
          <p>一步一步教你放掉電容裡會炸表的高壓殘電，並聽懂三用電表「嗶聲 vs 沒叫卻有數字 vs OL」代表什麼意思</p>
        </div>
        <span class="banner-tag">FIG. 09 初學者安全基礎</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <!-- Left: Capacitor Discharge -->
        <div style="border:2px solid #dc2626; border-radius:12px; padding:16px; background:#fef2f2;">
          <h3 style="font-size:16px; color:#991b1b; margin-bottom:10px;">⚡ 一、電容如何安全放電（Discharge）四步驟</h3>
          <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px; line-height:1.55;">
            <div style="background:#fff; border-radius:8px; padding:9px 12px; border-left:4px solid #dc2626;">
              <strong>Step 1｜斷電與拆線（手別同時摸兩腳！）</strong><br>
              關掉總電源、拔掉插頭，拆下電容。⚠️ 雙手只握塑膠外殼，千萬不要兩隻手指同時碰到下面兩根金屬接腳！
            </div>
            <div style="background:#fff; border-radius:8px; padding:9px 12px; border-left:4px solid #d97706;">
              <strong>Step 2｜先用電表「直流電壓檔 (V⎓)」檢查還剩幾伏！</strong><br>
              這步決定你用哪種放電法：如果剩下 <strong>＜ 50V</strong>（小電容）用方法 A；如果高達 <strong>50V ~ 400V+</strong>（電源/變頻器大電容）一定要用方法 B！
            </div>
            <div style="background:#fff; border-radius:8px; padding:9px 12px; border-left:4px solid #2563eb;">
              <strong>Step 3｜動手放電（分兩種尺寸安全放光）</strong><br>
              • <strong>方法 A（小電容 ＜50V）</strong>：單手握緊<strong>塑膠絕緣把手的一字起子</strong>，讓起子頭同時橫跨碰觸兩支電容腳 <strong>2 秒</strong>，聽到微弱「啪」一聲放完。<br>
              • <strong>方法 B（大電容 ≥50V，防爆火花！）</strong>：不可用起子直接短接會熔斷炸傷！要拿一顆<strong>「1kΩ~10kΩ / 10W 水泥大電阻」</strong>接上絕緣夾子跨接兩腳 <strong>10 秒</strong>，像開水龍頭一樣溫柔放完電！
            </div>
            <div style="background:#dcfce7; border-radius:8px; padding:8px 12px; border:1px solid #16a34a; color:#14532d; font-weight:700;">
              <strong>Step 4｜再用 V⎓ 確認變「0.00V」才可轉到 ┤├ 電容檔量測！</strong>
            </div>
          </div>
        </div>

        <!-- Right: Continuity & 4 States -->
        <div style="border:2px solid #7c3aed; border-radius:12px; padding:16px; background:#f5f3ff;">
          <h3 style="font-size:16px; color:#5b21b6; margin-bottom:8px;">🔊 二、什麼是「導通」？蜂鳴檔 (•)))) 四大狀態判讀</h3>
          <div style="background:#fff; border-radius:8px; padding:8px 12px; border:1px solid #ddd6fe; font-size:12px; margin-bottom:10px; color:#334155;">
            <strong>💡 白話定義：</strong>「導通 (Continuity)」就是「<strong>路完全通暢，電能從 A 點順暢流到 B 點</strong>」。測量前一定要先關掉機台總電源，並把紅黑棒碰一下聽「嗶！」測試電表正常。
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; font-size:12px; line-height:1.5;">
            <div style="background:#ecfdf5; border-left:5px solid #16a34a; border-radius:6px; padding:8px 10px;">
              <strong>狀態 1｜長響「嗶——」＋ 螢幕 `0.0 ~ 2.0 Ω`</strong> ➔ <strong>完全導通 (通路)</strong><br>
              代表電線沒斷、保險絲是好的！⚠️ 但如果你量「電源正負極之間」或「馬達線對鐵殼」竟然響了＝<strong>發生嚴重短路/漏電了！</strong>
            </div>
            <div style="background:#eff6ff; border-left:5px solid #2563eb; border-radius:6px; padding:8px 10px;">
              <strong>狀態 2｜完全沒聲音 ＋ 螢幕顯示 `OL`</strong> ➔ <strong>完全沒通 (斷路 / Open Loop)</strong><br>
              代表路斷掉了（例如電線斷了、保險絲燒斷）。相反地，正常量馬達線對鐵殼顯示 `OL` 才代表絕緣沒漏電！
            </div>
            <div style="background:#fffbeb; border-left:5px solid #d97706; border-radius:6px; padding:8px 10px;">
              <strong>狀態 3｜邊折線邊「嗶…斷…嗶」＋ 數字跳動</strong> ➔ <strong>快斷了／接觸不良！</strong><br>
              拖鏈裡的電線外皮看似完整，裡面銅絲其實斷剩兩三根，動一下就斷訊，最常在現場這樣抓出來！
            </div>
            <div style="background:#fef2f2; border-left:5px solid #dc2626; border-radius:6px; padding:8px 10px;">
              <strong>狀態 4｜沒叫聲，但螢幕有數字如 `45 Ω`</strong> ➔ <strong>有通但阻礙較大（新手最常誤會！）</strong><br>
              電表通常規定 <strong>＜ 30~50 Ω 才會叫</strong>！量馬達線圈時有數字但沒聲音代表線圈有通沒斷，想看更準請切到 Ω 檔。
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 10: 初學者深入圖解 - 示波器「DC / AC / GND 三種耦合」台北 101 頂樓天線比喻
DIAGRAMS.append({
    "name": "fig10-oscilloscope-coupling-detail",
    "width": 1280,
    "height": 740,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 10｜初學者秒懂示波器「耦合 (Coupling)」是什麼？101 大樓比喻一秒搞懂</h1>
          <p>深入講解 DC 耦合、AC 耦合、GND 耦合 到底按下去會發生什麼事？以及觸發線 (Trigger) 與接線 5 步驟</p>
        </div>
        <span class="banner-tag">FIG. 10 示波器耦合詳解</span>
      </div>
      <div class="body-pad">
        <!-- Definition Bar -->
        <div style="background:#f0f9ff; border:2px solid #0284c7; border-radius:10px; padding:12px 16px; margin-bottom:16px; font-size:13px; color:#0c4a6e;">
          <strong>🤔 什麼叫做「耦合 (Coupling)」？</strong> 白話文就是「<strong>你要讓哪一種電跑進示波器螢幕裡給你看？</strong>」示波器每個頻道 (CH1/CH2) 入口處都有一個三選一的開關：<strong>DC、AC、GND</strong>。想像你要拍「台北 101 大樓頂樓一根正在搖晃的 0.5 公尺小天線」：
        </div>

        <!-- 3 Columns: DC, AC, GND -->
        <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom:16px;">
          <!-- DC -->
          <div style="border:2px solid #2563eb; border-radius:12px; padding:14px; background:#eff6ff;">
            <div style="background:#1d4ed8; color:#fff; padding:6px 10px; border-radius:6px; font-weight:800; font-size:14px; text-align:center; margin-bottom:10px;">
              ① DC 耦合（全部都看｜直流＋交流）
            </div>
            <div style="font-size:12.5px; color:#1e293b; line-height:1.6;">
              <strong>📸 大樓比喻：</strong>站在地面把整棟 101（24V 大樓高度）跟頂樓天線一起拍進照片裡。<br>
              <strong>✅ 何時使用：</strong><br>
              • 要看 <strong>24V 電源</strong> 到底有沒有掉到 18V。<br>
              • 要看馬達 <strong>0V~5V 脈波方塊 (Pulse)</strong>。<br>
              <strong>⚠️ 缺點：</strong>因為 24V 大樓太高了，頂樓那 0.5V 的小波浪會被縮成一條綠線，完全看不清楚它晃多大！
            </div>
          </div>

          <!-- AC -->
          <div style="border:2px solid #dc2626; border-radius:12px; padding:14px; background:#fef2f2;">
            <div style="background:#b91c1c; color:#fff; padding:6px 10px; border-radius:6px; font-weight:800; font-size:14px; text-align:center; margin-bottom:10px;">
              ② AC 耦合（只看波浪｜擋掉直流！）
            </div>
            <div style="font-size:12.5px; color:#1e293b; line-height:1.6;">
              <strong>📸 大樓比喻：</strong>示波器入口放一顆小電容當閘門，<strong>把 24V 靜止不動的樓層全部砍掉歸零</strong>！就像你直接坐電梯上頂樓，拿放大鏡單獨拍那根天線晃得多厲害！<br>
              <strong>✅ 何時使用：</strong><br>
              • <strong>專抓 COSEL 老化電源的「Ripple 高頻大波浪」</strong>！把格數開到 100mV/格，原本看不見的 0.6V 雜訊立刻佔滿整個螢幕！
            </div>
          </div>

          <!-- GND -->
          <div style="border:2px solid #475569; border-radius:12px; padding:14px; background:#f8fafc;">
            <div style="background:#334155; color:#fff; padding:6px 10px; border-radius:6px; font-weight:800; font-size:14px; text-align:center; margin-bottom:10px;">
              ③ GND 耦合（歸零確認起跑線）
            </div>
            <div style="font-size:12.5px; color:#1e293b; line-height:1.6;">
              <strong>📸 大樓比喻：</strong>先把相機鏡頭蓋蓋上不拍外面，確認照片上的「地面海平面 (0V)」畫在哪一條橫線上。<br>
              <strong>✅ 何時使用：</strong><br>
              • 按下 GND 時，示波器會暫時不聽探棒的電，直接把畫面線接回內部 0V。讓你方便上下旋轉 <code>Position</code> 旋鈕，把 0V 起跑線對準螢幕最底下或正中間！<br>
              • 對準後再切回 DC 或 AC 就能開始精準量測。
            </div>
          </div>
        </div>

        <!-- Bottom: 5-step beginner workflow -->
        <div style="background:#0f172a; color:#f8fafc; border-radius:12px; padding:14px 18px; font-size:12.5px; line-height:1.65;">
          <strong style="color:#38bdf8;">🎯 初學者實戰 5 步驟（照著按絕對不會錯）：</strong><br>
          <strong>1. 檢查雙邊倍率：</strong>探棒撥片切 <code>10X</code> ➔ 進螢幕 CH1 選單也設定探棒為 <code>10X</code>（最常忘！）。<br>
          <strong>2. 接上待測電路：</strong>黑色鱷魚夾夾穩機台負極 (<code>0V / GND</code>)，再用鉤子鉤訊號正極（⚠️ 千萬不可夾在 220V 火線上會跳電燒探棒！）。<br>
          <strong>3. 按 AUTO 鍵：</strong>不知道怎麼調轉鈕時，直接按示波器右上角 <code>AUTO</code>，電腦會幫你抓好大小和時間讓波形出現。<br>
          <strong>4. 鎖定畫面不亂跑：</strong>若波形一直左右飛，微調 <code>Trigger Level (觸發)</code> 箭頭指到波浪中間高度，畫面就會瞬間定格。<br>
          <strong>5. 看懂數值：</strong>想量 24V 有沒有降壓選 <strong>DC 耦合</strong>看 <code>Mean/Avg</code>；想抓電源老化波浪選 <strong>AC 耦合</strong>看 <code>Vpp (峰對峰值，應 ＜ 150mV)</code>！
        </div>
      </div>
    </div>
    """
})

# Fig 11: 三用電表外觀、按鍵、螢幕符號與全轉盤檔位 360° 完全解剖
DIAGRAMS.append({
    "name": "fig11-multimeter-anatomy-full",
    "width": 1280,
    "height": 780,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 11｜零基礎看外觀：三用電表正面按鍵、螢幕符號、全檔位與探棒構造完全解析</h1>
          <p>第一次拿到實機也不會傻眼！看懂 SELECT / HOLD / RANGE 按鍵、二極體與電流串聯孔，以及手動量程怎麼挑</p>
        </div>
        <span class="banner-tag">FIG. 11 電表外觀全解析</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 420px 1fr; gap: 20px;">
        <!-- Left: Detailed Multimeter Physical Body -->
        <div style="background:#1e293b; border:4px solid #f59e0b; border-radius:20px; padding:16px; color:#fff; display:flex; flex-direction:column; gap:10px;">
          <!-- LCD -->
          <div style="background:#cbd5e1; color:#0f172a; border-radius:8px; padding:8px 12px; border:3px solid #0f172a;">
            <div style="display:flex; justify-content:space-between; font-size:10.5px; font-weight:800; color:#334155;">
              <span>AUTO</span><span>HOLD</span><span>DC / AC</span><span>🔋電量格</span>
            </div>
            <div style="font-size:28px; font-family:Consolas, monospace; font-weight:800; text-align:right; line-height:1.1; margin:2px 0;">-24.05 <span style="font-size:16px;">V</span></div>
            <div style="font-size:10px; color:#475569;">看到負號 (-)＝紅黑反了；看到 OL＝超過上限或斷路；🔋亮起＝快換電池否則會量不準！</div>
          </div>

          <!-- Top Buttons Row -->
          <div style="background:#334155; border-radius:10px; padding:8px;">
            <div style="font-size:11px; font-weight:800; color:#fde047; margin-bottom:6px; text-align:center;">螢幕下方 4 顆必認識的功能按鈕</div>
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:6px; text-align:center; font-size:10.5px;">
              <div style="background:#eab308; color:#0f172a; border-radius:6px; padding:5px 2px; font-weight:800;">SELECT<br><span style="font-weight:500;font-size:9.5px;">切換同格<br>隱藏功能</span></div>
              <div style="background:#0284c7; color:#fff; border-radius:6px; padding:5px 2px; font-weight:800;">HOLD<br><span style="font-weight:500;font-size:9.5px;">凍結畫面<br>方便抄寫</span></div>
              <div style="background:#475569; color:#fff; border-radius:6px; padding:5px 2px; font-weight:800;">RANGE<br><span style="font-weight:500;font-size:9.5px;">手動切換<br>小數點位</span></div>
              <div style="background:#475569; color:#fff; border-radius:6px; padding:5px 2px; font-weight:800;">REL / Δ<br><span style="font-weight:500;font-size:9.5px;">扣掉表線<br>誤差歸零</span></div>
            </div>
          </div>

          <!-- Full Rotary Dial -->
          <div style="background:#0f172a; border-radius:12px; padding:10px; border:2px solid #475569;">
            <div style="font-size:11px; font-weight:800; color:#38bdf8; margin-bottom:6px; text-align:center;">中間大轉盤全符號一覽 (從 OFF 順時針看)</div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:5px; font-size:11px;">
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#94a3b8;">OFF</strong>：不用時務必轉回這省電</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#f59e0b;">V∿</strong>：交流電 (牆壁插座/變頻進線)</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#38bdf8;">V⎓</strong>：直流電 (24V電源/電池)</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#10b981;">mV</strong>：毫伏 (微弱感測訊號)</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#4ade80;">Ω</strong>：電阻 (必先關電拆線!)</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#c084fc;">•))) / ▸|</strong>：蜂鳴導通 &amp; 二極體檔</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#f472b6;">┤├</strong>：電容檔 (必先放電再量!)</div>
              <div style="background:#1e293b; padding:5px 7px; border-radius:5px;"><strong style="color:#f87171;">A / mA</strong>：電流檔 (串聯才用!慎用)</div>
            </div>
          </div>

          <!-- 4 Probe Jacks + Probe Tip anatomy -->
          <div style="background:#334155; border-radius:10px; padding:10px;">
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:6px; text-align:center; font-size:10px;">
              <div style="background:#450a0a; border:1px solid #ef4444; border-radius:6px; padding:5px 2px;"><strong>10A</strong><br>大電流孔</div>
              <div style="background:#450a0a; border:1px solid #f97316; border-radius:6px; padding:5px 2px;"><strong>mA/μA</strong><br>小電流孔</div>
              <div style="background:#0f172a; border:2px solid #38bdf8; border-radius:6px; padding:5px 2px;"><strong>COM</strong><br>黑棒必插</div>
              <div style="background:#14532d; border:2px solid #22c55e; border-radius:6px; padding:5px 2px;"><strong>V Ω ┤├</strong><br>紅棒日常</div>
            </div>
            <div style="margin-top:8px; font-size:10.5px; color:#e2e8f0; background:#0f172a; padding:6px 8px; border-radius:6px;">
              ✏️ <strong>探棒結構：</strong>握把前端那圈凸起的「護指安全環」是防滑線！手指絕不能越過那圈碰到前方金屬針。
            </div>
          </div>
        </div>

        <!-- Right: Detailed Beginner Explanations -->
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div style="background:#f8fafc; border:1px solid #cbd5e1; border-left:5px solid #eab308; border-radius:8px; padding:10px 14px; font-size:12.5px; line-height:1.55;">
            <strong>1. 最常見困惑：為什麼同一個轉盤格子上印了 3 個符號（如 Ω / •))) / ▸| ）？</strong><br>
            電表為了省空間把功能疊在一起！轉過去預設通常是 <code>Ω</code>，按下黃/藍色的 <strong>SELECT（或 MODE）按鈕</strong> 才會切換成 <strong>•))) 蜂鳴導通</strong> 或 <strong>▸| 二極體檔</strong>（螢幕左上角符號會跟著變！）。
          </div>

          <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:5px solid #2563eb; border-radius:8px; padding:10px 14px; font-size:12.5px; line-height:1.55;">
            <strong>2. 如果你的電表沒有「AUTO」寫著 <code>20V / 200V / 600V</code>（手動量程怎麼選）？</strong><br>
            <strong>鐵則：「永遠選比你要量的電還大一階的數字！」</strong> 例如要量 24V 電源，轉盤選 20V 會顯示 <code>OL</code>（爆表看不見），必須轉到 <strong>200V</strong>；如果不確定這條線幾伏，一律先從最大 <strong>600V</strong> 量起再往下調精準！
          </div>

          <div style="background:#f5f3ff; border:1px solid #ddd6fe; border-left:5px solid #7c3aed; border-radius:8px; padding:10px 14px; font-size:12.5px; line-height:1.55;">
            <strong>3. ▸| 二極體檔（Diode Mode）怎麼用？跟測「續流二極體」有何關係？</strong><br>
            二極體就像單向止逆閥，只允許電從正極流向負極（有白線/銀環那頭是負極）。用 <code>▸|</code> 檔量：<strong>順向（紅正黑負）應顯示 <code>0.4V ~ 0.7V</code>；反過來量應顯示 <code>OL</code> 不通</strong>。若正反兩邊都顯示 <code>0.00V</code> 嗶叫，代表這顆保護二極體已經燒穿短路了！
          </div>

          <div style="background:#fef2f2; border:1px solid #fecaca; border-left:5px solid #dc2626; border-radius:8px; padding:10px 14px; font-size:12.5px; line-height:1.55;">
            <strong>4. 電流檔 (<code>A</code> / <code>mA</code>) 是「並聯」還是「串聯」？為什麼初學者最容易在這裡炸保險絲？</strong><br>
            • <strong>量電壓是「並聯」</strong>（電表兩棒直接跨接在正負極上量水位差）。<br>
            • <strong>量電流是「串聯」</strong>（必須把電線切開/拆下一頭，讓電流『穿過紅棒 ➔ 經過電表內部 ➔ 從黑棒流出來』像裝水表一樣！）。<br>
            ⚠️ <strong>初學者推薦替代法：</strong>現場不想拆線又怕炸電表，量幾安培以上大電流請直接買一支<strong>「勾表 (Clamp Meter)」</strong>從電線外皮套過去一夾就量出來，安全零風險！
          </div>

          <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-left:5px solid #16a34a; border-radius:8px; padding:10px 14px; font-size:12.5px; line-height:1.55;">
            <strong>5. <code>HOLD</code> 與 <code>REL (歸零)</code> 超實用現場技巧：</strong><br>
            雙手各拿一根針在窄電箱裡蹲著看，頭轉不過去看螢幕時，大拇指按一下 <strong>HOLD</strong> 把數字鎖住，站起來慢慢抄寫！量 0.幾歐姆超小電阻前，先兩棒相碰看線本身阻值 (約 0.2Ω)，按一下 <strong>REL</strong> 歸零扣重就會超精準。
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 12: 數位示波器實體正面外觀全分區與探棒構造解剖圖解
DIAGRAMS.append({
    "name": "fig12-oscilloscope-anatomy-full",
    "width": 1280,
    "height": 780,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 12｜零基礎看外觀：示波器正面四大區域、每顆旋鈕功用與探棒全構造</h1>
          <p>面對一台滿滿按鈕旋鈕的數位示波器不再害怕！拆解螢幕格線、AUTO / RUN-STOP / SINGLE、三大旋鈕群與右下角校準耳環</p>
        </div>
        <span class="banner-tag">FIG. 12 示波器外觀全解析</span>
      </div>
      <div class="body-pad">
        <!-- Simulated Oscilloscope Front Panel -->
        <div style="background:#e2e8f0; border:3px solid #475569; border-radius:16px; padding:16px; display:grid; grid-template-columns: 1.35fr 1fr; gap: 16px; margin-bottom:14px;">
          <!-- Left: Screen Area -->
          <div style="background:#0f172a; border-radius:10px; padding:12px; color:#fff; border:3px solid #334155; display:flex; flex-direction:column; justify-content:space-between;">
            <div style="display:flex; justify-content:space-between; font-size:11px; color:#94a3b8; margin-bottom:6px;">
              <span style="color:#4ade80; font-weight:800;">● RUN / STOP</span>
              <span>Trigger: Edge ↑ 12.0V</span>
              <span style="color:#38bdf8;">CH1: 10X | AC / DC</span>
            </div>
            <!-- Grid SVG -->
            <div style="background:#020617; border:1px solid #334155; height:220px; position:relative; border-radius:4px; overflow:hidden;">
              <svg viewBox="0 0 500 220" width="100%" height="100%">
                <!-- grid lines -->
                <g stroke="#1e293b" stroke-width="1">
                  <line x1="0" y1="55" x2="500" y2="55"/><line x1="0" y1="110" x2="500" y2="110"/><line x1="0" y1="165" x2="500" y2="165"/>
                  <line x1="100" y1="0" x2="100" y2="220"/><line x1="200" y1="0" x2="200" y2="220"/><line x1="300" y1="0" x2="300" y2="220"/><line x1="400" y1="0" x2="400" y2="220"/>
                </g>
                <!-- sine wave -->
                <path d="M 0 120 Q 50 56, 100 120 T 200 120 T 300 120 T 400 120 T 500 120" fill="none" stroke="#facc15" stroke-width="3"/>
                <!-- Trigger marker -->
                <line x1="0" y1="68" x2="500" y2="68" stroke="#f97316" stroke-dasharray="5" stroke-width="1.5"/>
                <polygon points="0,62 14,68 0,74" fill="#f97316"/>
                <rect x="16" y="52" width="114" height="17" rx="3" fill="#020617" fill-opacity="0.9"/>
                <text x="20" y="64" fill="#fdba74" font-size="11" font-weight="bold">Trigger 觸發箭頭</text>
                <text x="210" y="34" fill="#fef08a" font-size="11">高度 = 格數 × Volts/div</text>
                <text x="210" y="204" fill="#93c5fd" font-size="11">時間寬度 = 格數 × Time/div</text>
              </svg>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:11px; margin-top:6px; background:#1e293b; padding:5px 8px; border-radius:4px;">
              <span style="color:#facc15; font-weight:800;">CH1: 5.00V/格</span>
              <span style="color:#38bdf8; font-weight:800;">M: 500μs/格</span>
              <span style="color:#86efac; font-weight:800;">Vpp: 18.2V | Freq: 1.00kHz</span>
            </div>
          </div>

          <!-- Right: Knob Panel Area -->
          <div style="display:flex; flex-direction:column; gap:8px;">
            <!-- Top system keys -->
            <div style="background:#cbd5e1; border-radius:8px; padding:8px; border:1px solid #94a3b8;">
              <div style="font-size:11px; font-weight:800; color:#1e293b; margin-bottom:5px;">① 上方系統四大按鈕</div>
              <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:4px; text-align:center; font-size:10px; font-weight:800;">
                <div style="background:#16a34a; color:#fff; padding:6px 2px; border-radius:5px;">AUTO<br><span style="font-weight:400;">一鍵自動<br>抓波救星</span></div>
                <div style="background:#dc2626; color:#fff; padding:6px 2px; border-radius:5px;">RUN/STOP<br><span style="font-weight:400;">暫停定格<br>看清畫面</span></div>
                <div style="background:#d97706; color:#fff; padding:6px 2px; border-radius:5px;">SINGLE<br><span style="font-weight:400;">單次捕捉<br>開機突波</span></div>
                <div style="background:#2563eb; color:#fff; padding:6px 2px; border-radius:5px;">MEASURE<br><span style="font-weight:400;">直接顯示<br>數字結果</span></div>
              </div>
            </div>

            <!-- 3 Knob Groups -->
            <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:6px; font-size:10.5px;">
              <div style="background:#fff; border:2px solid #eab308; border-radius:8px; padding:7px;">
                <strong style="color:#b45309;">② 垂直 (上下)</strong><br>
                • 大鈕 <code>Volts/div</code>：調上下一格幾伏<br>
                • 小鈕 <code>Position</code>：上下移位置<br>
                • <code>CH1</code> 鈕：選耦合 &amp; 10X
              </div>
              <div style="background:#fff; border:2px solid #0284c7; border-radius:8px; padding:7px;">
                <strong style="color:#0369a1;">③ 水平 (左右)</strong><br>
                • 大鈕 <code>Time/div</code>：調左右快慢拉寬看細節<br>
                • 小鈕 <code>Position</code>：左右捲動時間前後
              </div>
              <div style="background:#fff; border:2px solid #f97316; border-radius:8px; padding:7px;">
                <strong style="color:#c2410c;">④ 觸發 (鎖定)</strong><br>
                • <code>Level</code>：上下移動鎖波箭頭<br>
                • <code>Slope ↑↓</code>：選上升或下降瞬間定格
              </div>
            </div>

            <!-- Bottom BNC & Probe Comp -->
            <div style="background:#334155; color:#fff; border-radius:8px; padding:8px; font-size:11px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <div>
                <strong style="color:#facc15;">⑤ CH1 / CH2 圓形金屬接頭 (BNC)：</strong>插入探棒順時針轉 90° 卡緊！
              </div>
              <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:6px; padding:5px 8px; white-space:nowrap;">
                <strong style="color:#38bdf8;">右下角方波小鐵環 (Probe Comp)</strong><br>
                <span style="font-size:10px; color:#cbd5e1;">送出標準 1kHz 測試波!<br>出發前先勾這裡測探棒沒壞</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom: Probe Anatomy & Calibration -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div style="background:#f0f9ff; border:2px solid #0284c7; border-radius:10px; padding:12px 14px; font-size:12.5px; line-height:1.55;">
            <strong style="color:#0369a1;">📌 示波器探棒 (Probe) 外觀 4 部位全說明：</strong><br>
            1. <strong>BNC 接頭</strong>：插進 CH1 轉半圈卡死；旁邊有時有個小孔拿來拿塑膠起子調方波平直（補償）。<br>
            2. <strong>1X / 10X 切換開關</strong>：10X 可保護機器耐更高壓，記得螢幕內也要設成 10X！<br>
            3. <strong>黑色鱷魚夾 (地線夾)</strong>：⚠️ 永遠只能夾 0V 負極或機殼接地點，<strong style="color:#dc2626;">禁止夾火線</strong>！<br>
            4. <strong>伸縮彈簧鉤</strong>：大拇指往後壓就會伸出小鉤子，勾緊電路針腳不用手一直扶。
          </div>

          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:10px; padding:12px 14px; font-size:12.5px; line-height:1.55;">
            <strong style="color:#15803d;">💡 初學者最實用的兩顆神按鈕：<code>SINGLE</code> 與 <code>Probe Comp</code>！</strong><br>
            • <strong>為什麼機器一開機瞬間跳電、平時量卻沒事？</strong> 按下 <strong>SINGLE (單次捕捉)</strong> 待機，這時送電機器只要閃過那 0.001 秒的瞬間高壓火花，示波器就會立刻拍照定格下來給你看！<br>
            • <strong>出門現場懷疑示波器探棒斷線怎麼辦？</strong> 把鉤子直接勾上右下角 <strong>Probe Comp</strong> 測試耳環按 AUTO，能出現漂亮直角方波＝探棒與主機 100% 正常！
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

        subprocess.run([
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
            print(f"[FAIL] {name}")


if __name__ == "__main__":
    render_all()
