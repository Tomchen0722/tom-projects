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

# Fig 13: 電容、電阻、直流／交流電壓四大項目「探棒擺法與插孔接線」實戰全圖解
DIAGRAMS.append({
    "name": "fig13-probe-placement-voltage-res-cap",
    "width": 1280,
    "height": 830,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 13｜探棒到底怎麼擺？直流 / 交流電壓、電阻、電容四大項目接線圖解</h1>
          <p>一張圖記牢「紅黑棒插哪兩孔？」、「電源開或關？」、「哪裡拆線？」以及「並聯跨接擺法怎麼擺！」</p>
        </div>
        <span class="banner-tag">FIG. 13 探棒擺法四大項目</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 16px; padding:16px 22px;">
        <!-- Panel 1: DC Voltage -->
        <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#1d4ed8;">1. 直流電壓 (V⎓ DC)｜量電池、24V 電源</strong>
            <span style="background:#2563eb; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">⚡ 通電並聯｜不用拆線</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">🔌 插孔：<strong>紅插 VΩ</strong> ／ <strong>黑插 COM</strong> ｜ 轉盤選 <strong>V⎓</strong>（大於目標一階）</div>
          <svg viewBox="0 0 540 168" width="100%" style="background:#fff; border:1px solid #bfdbfe; border-radius:8px; display:block;">
            <!-- DC Supply -->
            <rect x="24" y="28" width="120" height="72" rx="8" fill="#1e293b"/>
            <text x="84" y="54" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">24V 直流電源</text>
            <text x="84" y="74" fill="#38bdf8" font-size="11" text-anchor="middle">(正上 + / 負下 -)</text>
            <!-- Top + line and bottom - line to Load -->
            <line x1="144" y1="45" x2="430" y2="45" stroke="#dc2626" stroke-width="3"/>
            <line x1="144" y1="84" x2="430" y2="84" stroke="#0f172a" stroke-width="3"/>
            <circle cx="235" cy="45" r="5" fill="#dc2626"/>
            <circle cx="315" cy="84" r="5" fill="#0f172a"/>
            <!-- Load -->
            <rect x="430" y="30" width="88" height="68" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <text x="474" y="60" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">負載/馬達</text>
            <text x="474" y="78" fill="#475569" font-size="10.5" text-anchor="middle">正常通電中</text>
            <!-- Labels + / - -->
            <text x="235" y="32" fill="#dc2626" font-size="12" font-weight="bold" text-anchor="middle">+24V 正極</text>
            <text x="362" y="102" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">0V 負極</text>
            <!-- Probes & Meter -->
            <path d="M 235 48 L 235 128 L 258 128" fill="none" stroke="#dc2626" stroke-width="2.5"/>
            <path d="M 315 87 L 315 128 L 302 128" fill="none" stroke="#0f172a" stroke-width="2.5"/>
            <rect x="180" y="114" width="204" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="282" y="132" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">電表顯示：+24.05 V</text>
            <text x="282" y="149" fill="#78350f" font-size="9.5" text-anchor="middle">紅正黑負並聯跨接（接反變 -24.05V）</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#1e3a8a; line-height:1.5;">
            • <strong>探棒擺法：</strong>「並聯」像兩隻腳跨在河流兩岸！<strong>紅棒點正極 (+)、黑棒點負極 (0V)</strong>。<br>
            • 若紅黑不小心點反只會出現「<code>-24.05V</code>」負號，不會壞表！記住看到負號＝你拿反邊了。
          </div>
        </div>

        <!-- Panel 2: AC Voltage -->
        <div style="background:#fffbeb; border:2px solid #d97706; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#b45309;">2. 交流電壓 (V∿ AC)｜插座、變頻器進線</strong>
            <span style="background:#d97706; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">⚡ 通電並聯｜⚠️高壓防觸電</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">🔌 插孔：<strong>紅插 VΩ</strong> ／ <strong>黑插 COM</strong> ｜ 轉盤選 <strong>V∿ 600V+</strong></div>
          <svg viewBox="0 0 540 168" width="100%" style="background:#fff; border:1px solid #fde68a; border-radius:8px; display:block;">
            <!-- Outlet box -->
            <rect x="34" y="24" width="145" height="92" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
            <text x="106" y="42" fill="#475569" font-size="11" font-weight="bold" text-anchor="middle">牆壁插座 / 變頻器 R-S-T</text>
            <rect x="64" y="58" width="12" height="32" rx="2" fill="#0f172a"/>
            <rect x="134" y="58" width="12" height="32" rx="2" fill="#0f172a"/>
            <text x="70" y="106" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">火線 L</text>
            <text x="140" y="106" fill="#2563eb" font-size="10.5" font-weight="bold" text-anchor="middle">零線 N</text>
            <!-- Red & Black Probe wires -->
            <path d="M 70 74 L 70 136 L 235 136" fill="none" stroke="#dc2626" stroke-width="2.8"/>
            <path d="M 140 74 L 140 124 L 235 124" fill="none" stroke="#0f172a" stroke-width="2.8"/>
            <!-- Meter display -->
            <rect x="235" y="96" width="150" height="54" rx="8" fill="#1e293b"/>
            <text x="310" y="121" fill="#fde047" font-size="14" font-weight="bold" text-anchor="middle">220.4 V∿</text>
            <text x="310" y="140" fill="#cbd5e1" font-size="10" text-anchor="middle">紅黑棒對調讀值完全一樣！</text>
            <!-- Safety Callout -->
            <rect x="400" y="24" width="122" height="126" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
            <text x="461" y="48" fill="#dc2626" font-size="12" font-weight="bold" text-anchor="middle">⚠️ 防觸電鐵則</text>
            <text x="461" y="72" fill="#7f1d1d" font-size="10.5" text-anchor="middle">手指必握在</text>
            <text x="461" y="88" fill="#7f1d1d" font-size="10.5" text-anchor="middle">探棒「護環後方」</text>
            <text x="461" y="110" fill="#7f1d1d" font-size="10.5" text-anchor="middle">量三相電請</text>
            <text x="461" y="126" fill="#7f1d1d" font-size="10.5" font-weight="bold" text-anchor="middle">R-S / S-T / T-R</text>
            <text x="461" y="142" fill="#7f1d1d" font-size="10" text-anchor="middle">兩兩互量看平衡</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#78350f; line-height:1.5;">
            • <strong>探棒擺法：</strong>一樣「並聯」插進兩孔或鎖緊兩顆端子螺絲，<strong>交流電沒有正負極，不用分紅黑誰左誰右</strong>！<br>
            • 量變頻器進線時，<code>R-S</code>、<code>S-T</code>、<code>T-R</code> 三組都應顯示平衡的 <code>220V</code> (或 <code>380V</code>)。
          </div>
        </div>

        <!-- Panel 3: Resistance -->
        <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#15803d;">3. 電阻 (Ω Resistance)｜馬達線圈、煞車電阻</strong>
            <span style="background:#dc2626; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">🛑 必先關電＋拆開一端線！</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">🔌 插孔：<strong>紅插 VΩ</strong> ／ <strong>黑插 COM</strong> ｜ 轉盤選 <strong>Ω</strong></div>
          <svg viewBox="0 0 540 168" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; display:block;">
            <!-- Circuit board lines -->
            <line x1="25" y1="62" x2="115" y2="62" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4"/>
            <text x="68" y="46" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">✂️ 已斷電並拆開</text>
            <!-- Gap showing disconnected! -->
            <circle cx="115" cy="62" r="4" fill="#dc2626"/>
            <circle cx="152" cy="62" r="5" fill="#16a34a"/>
            <!-- Resistor Symbol -->
            <line x1="152" y1="62" x2="195" y2="62" stroke="#0f172a" stroke-width="3"/>
            <rect x="195" y="42" width="125" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>
            <text x="257" y="67" fill="#92400e" font-size="12" font-weight="bold" text-anchor="middle">煞車電阻 / 線圈</text>
            <line x1="320" y1="62" x2="365" y2="62" stroke="#0f172a" stroke-width="3"/>
            <circle cx="365" cy="62" r="5" fill="#16a34a"/>
            <line x1="365" y1="62" x2="505" y2="62" stroke="#64748b" stroke-width="2.5"/>
            <!-- Red and Black probes touching both sides of Resistor -->
            <path d="M 172 62 L 172 130 L 210 130" fill="none" stroke="#dc2626" stroke-width="2.8"/>
            <path d="M 342 62 L 342 130 L 310 130" fill="none" stroke="#0f172a" stroke-width="2.8"/>
            <rect x="210" y="106" width="100" height="44" rx="6" fill="#0f172a"/>
            <text x="260" y="126" fill="#4ade80" font-size="13" font-weight="bold" text-anchor="middle">40.2 Ω</text>
            <text x="260" y="142" fill="#cbd5e1" font-size="9.5" text-anchor="middle">不分紅黑方向</text>
            <!-- Finger warning -->
            <rect x="385" y="92" width="142" height="62" rx="6" fill="#fef2f2" stroke="#ef4444"/>
            <text x="456" y="112" fill="#b91c1c" font-size="10.5" font-weight="bold" text-anchor="middle">❌ 手指別捏住金屬針!</text>
            <text x="456" y="129" fill="#7f1d1d" font-size="9.8" text-anchor="middle">人體電阻約幾十 kΩ</text>
            <text x="456" y="144" fill="#7f1d1d" font-size="9.8" text-anchor="middle">同捏兩針會把數字拉歪</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#14532d; line-height:1.5;">
            • <strong>為什麼必拆開一頭再量？</strong> 沒拆開的話，電路板背後其他電線會偷偷「繞道並聯」，量出來永遠比真實電阻小很多！<br>
            • 量 <code>0.x Ω</code> 極小電阻前，先碰兩棒按一下 <strong>REL 歸零</strong>，再量元件兩腳會最準確。
          </div>
        </div>

        <!-- Panel 4: Capacitance -->
        <div style="background:#fdf2f8; border:2px solid #db2777; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#be185d;">4. 電容 (┤├ Capacitance)｜馬達助跑電容、電解電容</strong>
            <span style="background:#dc2626; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">🛑 拆下＋必先放電到 0V！</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">🔌 插孔：<strong>紅插 VΩ┤├</strong> ／ <strong>黑插 COM</strong> ｜ 轉盤選 <strong>┤├</strong></div>
          <svg viewBox="0 0 540 168" width="100%" style="background:#fff; border:1px solid #fbcfe8; border-radius:8px; display:block;">
            <!-- Left box: Pre-discharge step -->
            <rect x="14" y="18" width="150" height="132" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
            <text x="89" y="38" fill="#dc2626" font-size="11.5" font-weight="bold" text-anchor="middle">步驟 ① 先放電！</text>
            <text x="89" y="60" fill="#7f1d1d" font-size="10.2" text-anchor="middle">• ＜50V：絕緣起子</text>
            <text x="89" y="75" fill="#7f1d1d" font-size="10.2" text-anchor="middle">  短接兩腳 2 秒</text>
            <text x="89" y="96" fill="#7f1d1d" font-size="10.2" text-anchor="middle">• ≥50V：1k~10kΩ</text>
            <text x="89" y="111" fill="#7f1d1d" font-size="10.2" text-anchor="middle">  水泥大電阻放 10 秒</text>
            <text x="89" y="135" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">✓ V⎓ 確認 0.00V 再量</text>
            <!-- Electrolytic Capacitor -->
            <rect x="220" y="24" width="110" height="68" rx="8" fill="#1e293b"/>
            <!-- White negative stripe -->
            <rect x="305" y="24" width="18" height="68" rx="2" fill="#e2e8f0"/>
            <text x="314" y="52" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">-</text>
            <text x="314" y="68" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">-</text>
            <text x="262" y="54" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">電解電容</text>
            <text x="262" y="71" fill="#f9a8d4" font-size="10.5" text-anchor="middle">標 100 μF</text>
            <!-- Long leg (+) and short leg (-) -->
            <line x1="242" y1="92" x2="242" y2="128" stroke="#64748b" stroke-width="4"/>
            <line x1="312" y1="92" x2="312" y2="116" stroke="#64748b" stroke-width="4"/>
            <text x="218" y="114" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="end">長腳 (+)</text>
            <text x="332" y="110" fill="#0f172a" font-size="11" font-weight="bold">短腳(-白紋)</text>
            <!-- Red & Black Probe connections -->
            <circle cx="242" cy="126" r="5" fill="#dc2626"/>
            <circle cx="312" cy="116" r="5" fill="#0f172a"/>
            <path d="M 242 131 L 242 146 L 405 146" fill="none" stroke="#dc2626" stroke-width="2.5"/>
            <path d="M 312 121 L 312 136 L 405 136" fill="none" stroke="#0f172a" stroke-width="2.5"/>
            <!-- Readout box -->
            <rect x="405" y="106" width="122" height="48" rx="6" fill="#0f172a"/>
            <text x="466" y="128" fill="#f472b6" font-size="13.5" font-weight="bold" text-anchor="middle">101.4 μF</text>
            <text x="466" y="144" fill="#cbd5e1" font-size="9.5" text-anchor="middle">壓住等 2~3 秒穩定</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#831843; line-height:1.5;">
            • <strong>探棒擺法：</strong>大電容需先放電再拆下！若是有分正負極的圓筒電解電容，<strong>紅棒點長腳 (+)、黑棒點有白色豎線的那側短腳 (-)</strong>（馬達進相方塊電容則無正負極之分）。
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 14: 直流／交流「電流 (A/mA)」串聯探棒擺法 vs 勾表 (Clamp Meter) 安全量測完整對照圖
DIAGRAMS.append({
    "name": "fig14-probe-placement-current-clamp",
    "width": 1280,
    "height": 830,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 14｜最常接錯炸表！直流 / 交流電流 (A / mA) 串聯擺法 vs 勾表安全夾法</h1>
          <p>為什麼量電流「絕不能像電壓一樣並聯跨接」？搞懂拆線串聯「裝水表」原理、紅棒改插孔位置與勾表單線夾法</p>
        </div>
        <span class="banner-tag">FIG. 14 電流串聯與勾表擺法</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 18px; padding:16px 22px;">
        <!-- Left Column: Parallel Error vs Series Correct -->
        <div style="display:flex; flex-direction:column; gap:12px;">
          <!-- Top Error Box -->
          <div style="background:#fef2f2; border:2px solid #dc2626; border-radius:12px; padding:12px 14px;">
            <strong style="font-size:14.5px; color:#dc2626;">❌ 致命錯誤：拿「電流檔 (10A孔)」像電壓一樣並聯跨接！</strong>
            <svg viewBox="0 0 540 135" width="100%" style="background:#fff; border:1px solid #fecaca; border-radius:8px; margin-top:6px; display:block;">
              <rect x="20" y="25" width="90" height="58" rx="6" fill="#1e293b"/>
              <text x="65" y="50" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">24V 電源</text>
              <text x="65" y="67" fill="#fca5a5" font-size="10" text-anchor="middle">大電流湧出!</text>
              <line x1="110" y1="38" x2="430" y2="38" stroke="#dc2626" stroke-width="3"/>
              <line x1="110" y1="70" x2="430" y2="70" stroke="#0f172a" stroke-width="3"/>
              <rect x="430" y="26" width="88" height="56" rx="6" fill="#e2e8f0" stroke="#64748b"/>
              <text x="474" y="58" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">馬達/負載</text>
              <!-- Wrong Meter in parallel -->
              <line x1="205" y1="38" x2="205" y2="92" stroke="#dc2626" stroke-width="3"/>
              <line x1="285" y1="70" x2="285" y2="92" stroke="#0f172a" stroke-width="3"/>
              <rect x="135" y="92" width="210" height="34" rx="6" fill="#dc2626"/>
              <text x="240" y="113" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">💥 BANG! 直接短路炸保險絲!</text>
              <text x="436" y="106" fill="#b91c1c" font-size="10.2" font-weight="bold" text-anchor="middle">電表電流孔內部是粗銅線</text>
              <text x="436" y="122" fill="#7f1d1d" font-size="9.8" text-anchor="middle">跨接等於直接拿鐵絲短路!</text>
            </svg>
          </div>

          <!-- Bottom Correct Series Box -->
          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:12px; padding:12px 14px; flex:1;">
            <strong style="font-size:14.5px; color:#15803d;">✅ 三用電表唯一正確電流擺法：「把電線切開 → 串聯裝水表」</strong>
            <div style="font-size:11.5px; color:#334155; margin:4px 0 6px;">🛑 先關電拆一端 ➔ 🔌 <strong>紅插【10A】或【mA】孔、黑插【COM】</strong> ➔ 轉盤選 <strong>A⎓(直流) / A∿(交流)</strong></div>
            <svg viewBox="0 0 540 208" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; display:block;">
              <!-- Power supply -->
              <rect x="18" y="34" width="90" height="72" rx="8" fill="#1e293b"/>
              <text x="63" y="65" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">電源 (+ / -)</text>
              <text x="63" y="83" fill="#38bdf8" font-size="10" text-anchor="middle">直流或交流</text>
              <!-- Top positive line broken! -->
              <line x1="108" y1="50" x2="185" y2="50" stroke="#dc2626" stroke-width="3.5"/>
              <circle cx="185" cy="50" r="5" fill="#dc2626"/>
              <text x="242" y="32" fill="#15803d" font-size="11" font-weight="bold" text-anchor="middle">✂️ 拆開螺絲做成斷口 (讓電走進電表)</text>
              <line x1="305" y1="50" x2="430" y2="50" stroke="#0f172a" stroke-width="3.5"/>
              <circle cx="305" cy="50" r="5" fill="#0f172a"/>
              <!-- Return wire -->
              <line x1="108" y1="90" x2="430" y2="90" stroke="#475569" stroke-width="3"/>
              <!-- Load -->
              <rect x="430" y="34" width="92" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
              <text x="476" y="66" fill="#1e40af" font-size="12" font-weight="bold" text-anchor="middle">馬達 / 燈泡</text>
              <text x="476" y="84" fill="#3b82f6" font-size="10" text-anchor="middle">負載吃電中</text>
              <!-- Series loop through Meter -->
              <path d="M 185 50 L 185 142 L 210 142" fill="none" stroke="#dc2626" stroke-width="3"/>
              <text x="155" y="114" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="end">電流流進</text>
              <text x="155" y="128" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="end">紅棒 ⬇</text>
              <path d="M 305 50 L 305 142 L 285 142" fill="none" stroke="#0f172a" stroke-width="3"/>
              <text x="335" y="114" fill="#0f172a" font-size="10.5" font-weight="bold">⬆ 黑棒流出</text>
              <text x="335" y="128" fill="#0f172a" font-size="10.5" font-weight="bold">進馬達</text>
              <!-- Multimeter in series -->
              <rect x="195" y="122" width="108" height="66" rx="8" fill="#0f172a" stroke="#16a34a" stroke-width="2.5"/>
              <text x="249" y="146" fill="#4ade80" font-size="13.5" font-weight="bold" text-anchor="middle">1.85 A</text>
              <text x="249" y="164" fill="#fde047" font-size="10" font-weight="bold" text-anchor="middle">紅插 [10A] 孔</text>
              <text x="249" y="179" fill="#cbd5e1" font-size="10" text-anchor="middle">黑插 [COM] 孔</text>
            </svg>
            <div style="margin-top:8px; background:#fef3c7; border:1px solid #f59e0b; border-radius:6px; padding:7px 10px; font-size:11.8px; color:#92400e; line-height:1.45;">
              🚨 <strong>量完電流的第一秒鐵則：</strong>立刻把紅棒從【<code>10A / mA</code> 孔】拔回【<code>VΩ</code> 孔】！忘記拔回下次拿去量 24V 或插座電壓就會當場爆保險絲！
            </div>
          </div>
        </div>

        <!-- Right Column: Clamp Meter Beginner Hero -->
        <div style="display:flex; flex-direction:column; gap:12px;">
          <div style="background:#f0f9ff; border:2px solid #0284c7; border-radius:12px; padding:12px 14px; flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="font-size:14.5px; color:#0369a1;">🛡️ 初學者首選：勾表 (Clamp Meter) 安全免拆線量電流！</strong>
              <span style="background:#0284c7; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">不斷電｜零爆炸風險</span>
            </div>
            <p style="font-size:12px; color:#334155; margin-bottom:8px; line-height:1.5;">
              不想拆線又怕接錯炸電表？現場只要 1 安培以上馬達／設備電流，拿「<strong>勾表</strong>」（注意：量交流買 AC 勾表，連直流 24V 也要量則買 <strong>AC/DC 交直流兩用勾表</strong>）套外皮一夾就讀出電流！
            </p>

            <!-- Clamp Right SVG -->
            <svg viewBox="0 0 540 158" width="100%" style="background:#fff; border:2px solid #22c55e; border-radius:8px; margin-bottom:10px; display:block;">
              <rect x="10" y="8" width="142" height="22" rx="4" fill="#16a34a"/>
              <text x="81" y="23" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">✅ 正確：只夾單獨一條線!</text>
              <!-- Two separate wires -->
              <line x1="25" y1="68" x2="375" y2="68" stroke="#dc2626" stroke-width="6"/>
              <text x="70" y="56" fill="#dc2626" font-size="11" font-weight="bold">火線 / +24V (去電 →)</text>
              <line x1="25" y1="118" x2="375" y2="118" stroke="#0f172a" stroke-width="6"/>
              <text x="70" y="140" fill="#0f172a" font-size="11" font-weight="bold">零線 / 0V (回電 ←)</text>
              <!-- Clamp Jaw around ONLY top wire -->
              <ellipse cx="245" cy="68" rx="22" ry="30" fill="none" stroke="#eab308" stroke-width="8"/>
              <rect x="275" y="42" width="120" height="58" rx="8" fill="#1e293b"/>
              <text x="335" y="68" fill="#4ade80" font-size="15" font-weight="bold" text-anchor="middle">2.45 A</text>
              <text x="335" y="87" fill="#cbd5e1" font-size="10" text-anchor="middle">單線磁場完整讀出!</text>
              <rect x="410" y="34" width="115" height="90" rx="6" fill="#ecfdf5" stroke="#16a34a"/>
              <text x="467" y="58" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">去電箱找分線!</text>
              <text x="467" y="78" fill="#166534" font-size="9.8" text-anchor="middle">開關 (NFB) 端點</text>
              <text x="467" y="94" fill="#166534" font-size="9.8" text-anchor="middle">的線都是單條分開</text>
              <text x="467" y="110" fill="#166534" font-size="9.8" text-anchor="middle">剝開護套處隨手夾</text>
            </svg>

            <!-- Clamp Wrong SVG -->
            <svg viewBox="0 0 540 158" width="100%" style="background:#fff; border:2px solid #ef4444; border-radius:8px; display:block;">
              <rect x="10" y="8" width="196" height="22" rx="4" fill="#dc2626"/>
              <text x="108" y="23" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">❌ 新手 90% 常錯：整條電纜一起夾!</text>
              <!-- Outer cable sheath wrapping 2 wires -->
              <rect x="25" y="50" width="350" height="54" rx="14" fill="#475569"/>
              <line x1="35" y1="66" x2="365" y2="66" stroke="#ef4444" stroke-width="5"/>
              <line x1="35" y1="90" x2="365" y2="90" stroke="#94a3b8" stroke-width="5"/>
              <text x="25" y="144" fill="#b91c1c" font-size="10.8" font-weight="bold">⚠️ 去 +2.45A 與 回 -2.45A 同時包在裡面 ➔ 磁場互相抵銷！</text>
              <!-- Clamp Jaw around BOTH wires -->
              <ellipse cx="245" cy="77" rx="22" ry="38" fill="none" stroke="#eab308" stroke-width="8"/>
              <rect x="278" y="48" width="122" height="58" rx="8" fill="#1e293b"/>
              <text x="339" y="74" fill="#f87171" font-size="15" font-weight="bold" text-anchor="middle">0.00 A</text>
              <text x="339" y="93" fill="#cbd5e1" font-size="10" text-anchor="middle">誤以為沒吃電!</text>
              <rect x="412" y="42" width="113" height="82" rx="6" fill="#fef2f2" stroke="#dc2626"/>
              <text x="468" y="66" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">記得口訣:</text>
              <text x="468" y="86" fill="#7f1d1d" font-size="10" text-anchor="middle">電線有幾芯?</text>
              <text x="468" y="102" fill="#7f1d1d" font-size="10" font-weight="bold" text-anchor="middle">夾「單一條」才對!</text>
            </svg>
          </div>

          <!-- Summary Cheat Sheet Card -->
          <div style="background:#1e293b; color:#fff; border-radius:10px; padding:11px 14px; font-size:12px; line-height:1.55;">
            <strong style="color:#fde047;">📋 五大物理量探棒擺法一句話總口訣（存手機現場看！）：</strong><br>
            1. <strong>直／交流電壓 (V⎓/V∿)</strong>：<code>開電 ＋ 並聯跨接兩點</code>（紅 VΩ、黑 COM）。<br>
            2. <strong>電阻 (Ω) ＆ 電容 (┤├)</strong>：<code>關電 ＋ 拆開一端 (電容先放電!) ＋ 並聯夾兩腳</code>。<br>
            3. <strong>直／交流電流 (A/mA)</strong>：<code>拆開電線 ＋ 串聯當水表</code>（紅改插 <code>10A</code>孔，或改用<strong>勾表只夾單條線</strong>）！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 15: 導通蜂鳴檔 (•)))) 三大實戰探棒擺法、正反向好壞解讀與抓漏電/半斷線圖解
DIAGRAMS.append({
    "name": "fig15-probe-placement-continuity",
    "width": 1280,
    "height": 830,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 15｜導通蜂鳴檔 (•))) Continuity) 怎麼用？探棒擺法與三大抓鬼場景全圖解</h1>
          <p>關掉電源再量！看懂「起手碰兩針測試」、「抓電線斷芯/保險絲」、「抓電源短路與馬達碰殼漏電」，以及為什麼「沒叫有數字」也算通！</p>
        </div>
        <span class="banner-tag">FIG. 15 導通檔實戰擺法</span>
      </div>
      <div class="body-pad" style="display:grid; grid-template-columns: 1fr 1fr; gap: 16px; padding:16px 22px;">
        <!-- Panel 1: Pre-check -->
        <div style="background:#f8fafc; border:2px solid #475569; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#0f172a;">步驟 0｜每次測前必做「碰針自檢」+ 插孔確認</strong>
            <span style="background:#dc2626; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">🛑 必須關掉設備總電源!</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">🔌 插孔：<strong>紅插 VΩ</strong> ／ <strong>黑插 COM</strong> ｜ 轉盤轉到 <strong>•)))</strong>（若與 Ω 共用，按 <strong>SELECT</strong> 切出喇叭）</div>
          <svg viewBox="0 0 540 164" width="100%" style="background:#fff; border:1px solid #cbd5e1; border-radius:8px; display:block;">
            <!-- Red and Black probes touching tip-to-tip -->
            <line x1="65" y1="82" x2="215" y2="82" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
            <polygon points="215,77 248,82 215,87" fill="#94a3b8"/>
            <line x1="475" y1="82" x2="325" y2="82" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
            <polygon points="325,77 292,82 325,87" fill="#94a3b8"/>
            <!-- Spark / Sound wave -->
            <circle cx="270" cy="82" r="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4"/>
            <text x="270" y="79" fill="#15803d" font-size="11.5" font-weight="bold" text-anchor="middle">互碰!</text>
            <text x="270" y="95" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">🔊 嗶—</text>
            <rect x="135" y="16" width="270" height="36" rx="6" fill="#0f172a"/>
            <text x="270" y="39" fill="#4ade80" font-size="13" font-weight="bold" text-anchor="middle">✓ 螢幕顯示 0.0 ~ 0.3 Ω ＋ 長響「嗶！」</text>
            <text x="270" y="138" fill="#475569" font-size="11" font-weight="bold" text-anchor="middle">這步就像敲麥克風『喂喂』：如果碰在一起竟不會叫，代表你忘記按 SELECT 或探棒線斷了！</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#334155; line-height:1.5;">
            • <strong>為什麼要先關電才能用導通檔？</strong> 導通檔運作時電表自己會吐出一點小電去試探線路通不通；如果對象還通著電，外面的高壓電倒灌進電表會瞬間誤差甚至損壞保護電路！
          </div>
        </div>

        <!-- Panel 2: Wire / Fuse Check (Want Beep) -->
        <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#15803d;">實戰 A｜抓「電線內斷線」＆「保險絲」👉 會叫才好!</strong>
            <span style="background:#16a34a; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">目標：要聽到「嗶！」</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">📌 擺法：拔開線頭兩端 ➔ <strong>紅棒點這頭金屬針、黑棒點同一條線的另一頭</strong></div>
          <svg viewBox="0 0 540 164" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; display:block;">
            <!-- Wire & Drag chain flex -->
            <path d="M 55 56 C 145 56, 175 104, 265 104 C 355 104, 385 56, 475 56" fill="none" stroke="#eab308" stroke-width="8"/>
            <path d="M 55 56 C 145 56, 175 104, 265 104 C 355 104, 385 56, 475 56" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="6"/>
            <circle cx="55" cy="56" r="6" fill="#dc2626"/>
            <circle cx="475" cy="56" r="6" fill="#0f172a"/>
            <text x="55" y="34" fill="#dc2626" font-size="11.5" font-weight="bold" text-anchor="middle">🔴 紅棒點起點</text>
            <text x="475" y="34" fill="#0f172a" font-size="11.5" font-weight="bold" text-anchor="middle">⚫ 黑棒點終點</text>
            <!-- Hand bend callout -->
            <rect x="172" y="18" width="196" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="270" y="35" fill="#92400e" font-size="10.8" font-weight="bold" text-anchor="middle">🤚 一邊量一邊用手凹折這段線!</text>
            <text x="270" y="51" fill="#78350f" font-size="10" text-anchor="middle">抓外皮完好但裡面銅絲「半斷裂」絕招</text>
            <!-- Bottom outcomes -->
            <rect x="20" y="118" width="155" height="36" rx="5" fill="#dcfce7" stroke="#16a34a"/>
            <text x="97" y="135" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">長響 嗶— (0.2Ω)</text>
            <text x="97" y="149" fill="#166534" font-size="9.5" text-anchor="middle">✅ 完好暢通沒斷!</text>

            <rect x="190" y="118" width="160" height="36" rx="5" fill="#fef9c3" stroke="#ca8a04"/>
            <text x="270" y="135" fill="#a16207" font-size="10.5" font-weight="bold" text-anchor="middle">嗶…停…嗶 斷續跳動</text>
            <text x="270" y="149" fill="#854d0e" font-size="9.5" text-anchor="middle">⚠️ 抓到拖鏈內部快斷線!</text>

            <rect x="365" y="118" width="155" height="36" rx="5" fill="#fee2e2" stroke="#dc2626"/>
            <text x="442" y="135" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">安靜 ＋ 顯示 OL</text>
            <text x="442" y="149" fill="#991b1b" font-size="9.5" text-anchor="middle">❌ 徹底斷芯 / 保險絲燒斷!</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#14532d; line-height:1.5;">
            • <strong>同樣擺法測玻璃／陶瓷保險絲：</strong>拿下來把紅黑棒夾在保險絲兩頭金屬帽，<strong>會「嗶」就是好的、沒聲音顯示 <code>OL</code> 就代表裡面熔斷必須換新</strong>（別只用眼睛看，很多裂痕細到肉眼看不見！）。
          </div>
        </div>

        <!-- Panel 3: Short Circuit & Ground Fault Check (Silence OL is GOOD!) -->
        <div style="background:#fef2f2; border:2px solid #dc2626; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#dc2626;">實戰 B｜查「電源短路」＆「馬達漏電」👉 不叫才好!</strong>
            <span style="background:#0284c7; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px;">目標：要安靜 OL！</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">📌 擺法：關電拆線後 ➔ <strong>紅棒點動力線/正極、黑棒點「負極」或「機器金屬外殼」</strong></div>
          <svg viewBox="0 0 540 164" width="100%" style="background:#fff; border:1px solid #fecaca; border-radius:8px; display:block;">
            <!-- Motor metal housing -->
            <rect x="38" y="26" width="190" height="86" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
            <text x="133" y="54" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">馬達鐵殼 / 機台接地金屬</text>
            <text x="133" y="74" fill="#475569" font-size="10.5" text-anchor="middle">內部銅線正常應與鐵殼完全隔離</text>
            <!-- Wire coming out -->
            <line x1="228" y1="68" x2="315" y2="68" stroke="#f59e0b" stroke-width="6"/>
            <circle cx="315" cy="68" r="6" fill="#dc2626"/>
            <text x="325" y="48" fill="#dc2626" font-size="11" font-weight="bold">🔴 紅棒點馬達接線</text>
            <!-- Black probe on housing -->
            <circle cx="133" cy="112" r="6" fill="#0f172a"/>
            <text x="133" y="138" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">⚫ 黑棒點裸露鐵殼螺絲</text>
            <!-- Results -->
            <rect x="345" y="72" width="180" height="38" rx="6" fill="#eff6ff" stroke="#2563eb"/>
            <text x="435" y="90" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">安靜無聲 ＋ 顯示 OL</text>
            <text x="435" y="104" fill="#1e40af" font-size="9.5" text-anchor="middle">✅ 絕緣正常！可安心送電開機</text>

            <rect x="345" y="118" width="180" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
            <text x="435" y="135" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">🚨 竟然「嗶——！」</text>
            <text x="435" y="149" fill="#991b1b" font-size="9.5" text-anchor="middle">❌ 抓到線皮磨破碰殼漏電短路!</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#7f1d1d; line-height:1.5;">
            • <strong>送電前保命檢查：</strong>剛裝好新變頻器或電源供應器時，先拿導通檔點點看 <code>+24V</code> 與 <code>0V</code> 之間或馬達線與機殼之間——<strong>必須靜音顯示 <code>OL</code></strong>，若竟響起嗶聲代表某條線壓破皮短路，絕對不可開電！
          </div>
        </div>

        <!-- Panel 4: Beginner Trap (Silent but has number like 45.2 Ohm!) -->
        <div style="background:#f5f3ff; border:2px solid #7c3aed; border-radius:12px; padding:12px 14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="font-size:15px; color:#6d28d9;">初學者最大陷阱｜沒發出「嗶」聲，但螢幕顯示數字 (如 45.2 Ω)？</strong>
            <span style="background:#7c3aed; color:#fff; font-size:11px; font-weight:800; padding:2px 8px; border-radius:99px; white-space:nowrap;">≠ 斷路！其實有通</span>
          </div>
          <div style="font-size:11.5px; color:#334155; margin-bottom:6px;">💡 很多初學者以為「不響＝斷掉」！事實上大多數電表只會在電阻「小於 30~50 Ω」時才會嗶嗶叫！</div>
          <svg viewBox="0 0 540 164" width="100%" style="background:#fff; border:1px solid #ddd6fe; border-radius:8px; display:block;">
            <!-- Bar scale 0 to OL -->
            <rect x="25" y="22" width="150" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <text x="100" y="45" fill="#15803d" font-size="12" font-weight="bold" text-anchor="middle">0.0 ~ 30 Ω 區間</text>
            <text x="100" y="65" fill="#166534" font-size="11" font-weight="bold" text-anchor="middle">🔊 會叫「嗶——！」</text>

            <rect x="190" y="22" width="165" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="272" y="45" fill="#b45309" font-size="12" font-weight="bold" text-anchor="middle">50 ~ 2000 Ω 區間</text>
            <text x="272" y="65" fill="#92400e" font-size="11" font-weight="bold" text-anchor="middle">🔇 不會叫，但有數字!</text>

            <rect x="370" y="22" width="145" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="442" y="45" fill="#dc2626" font-size="12" font-weight="bold" text-anchor="middle">無窮大 區間</text>
            <text x="442" y="65" fill="#991b1b" font-size="11" font-weight="bold" text-anchor="middle">🔇 不叫 ＋ 顯示 OL</text>

            <!-- Explanations bottom -->
            <rect x="25" y="94" width="490" height="56" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="270" y="116" fill="#4c1d95" font-size="11.5" font-weight="bold" text-anchor="middle">👉 實戰例子：拿蜂鳴檔量馬達線圈、繼電器線圈或電磁閥，常顯示「45Ω ~ 600Ω」卻安靜不叫！</text>
            <text x="270" y="136" fill="#334155" font-size="11" text-anchor="middle">記住：只要螢幕有數字（不是 OL），代表它「有導通沒燒斷」！想精準看阻值直接切換到 Ω 檔讀取。</text>
          </svg>
          <div style="margin-top:8px; font-size:12px; color:#4c1d95; line-height:1.5;">
            • <strong>一句話記住導通三種判讀：</strong> ① 叫＋接近 <code>0Ω</code>＝像銅線直通； ② 沒叫＋有數字（例如 <code>45.2Ω</code>）＝有通只是繞很多圈有阻值； ③ 沒叫＋寫 <code>OL</code>＝徹底斷開！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 16: 電容安全「取下／拆解」完整步驟圖解（鎖螺絲端子款 vs PCB 電路板焊錫款）
DIAGRAMS.append({
    "name": "fig16-safe-capacitor-removal",
    "width": 1280,
    "height": 840,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 16｜電容要如何「安全取下」？從拆前放電記極性到鎖螺絲＆電路板拆焊全步驟</h1>
          <p>千萬別帶電伸手拆、別直接暴力硬扯焊腳！一次學會「工業端子插片款」與「PCB 焊在板子上」兩種電容的無傷安全拆法</p>
        </div>
        <span class="banner-tag">FIG. 16 電容安全拆取圖解</span>
      </div>
      <div class="body-pad" style="padding:16px 22px; display:flex; flex-direction:column; gap:14px;">
        <!-- Top Bar: Step 0 Pre-Removal Golden Rules -->
        <div style="background:#fef2f2; border:2px solid #dc2626; border-radius:12px; padding:10px 14px;">
          <div style="font-size:14.5px; font-weight:800; color:#dc2626; margin-bottom:6px;">🛑 動手拆任何電容前！必做的「保命三動作」（缺一不可）</div>
          <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:10px; font-size:11.8px;">
            <div style="background:#fff; border:1px solid #fecaca; border-radius:8px; padding:8px 10px;">
              <strong style="color:#b91c1c;">① 斷電等待 5 分鐘 (LOTO)</strong><br>
              關掉總開關並拔下插頭，大電源／變頻器先等 3~5 分鐘讓內部洩放電阻耗掉大部分高壓電。
            </div>
            <div style="background:#fff; border:1px solid #fecaca; border-radius:8px; padding:8px 10px;">
              <strong style="color:#b91c1c;">② 拆之前就先「量電 ➔ 放電」</strong><br>
              還沒拆離板子前，先用 <code>V⎓</code> 量背腳殘電！＜50V 用起子、≥50V 用水泥電阻放電，親眼看變 <code>0.00V</code> 才動手！
            </div>
            <div style="background:#fff; border:1px solid #fecaca; border-radius:8px; padding:8px 10px;">
              <strong style="color:#b91c1c;">③ 先拿手機拍照記「極性方向」</strong><br>
              一定要拍清楚電解電容<strong>「白色條紋負極 (-) 朝哪邊」</strong>！裝新電容時反裝送電會當場噴煙爆開！
            </div>
          </div>
        </div>

        <!-- Bottom 2 Columns: Type A (Terminal Screw/Lug) vs Type B (PCB Desolder) -->
        <div style="display:grid; grid-template-columns: 0.92fr 1.18fr; gap:16px;">
          <!-- Left: Industrial Screw / Spade Capacitor Removal -->
          <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:12px; padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="font-size:14.5px; color:#1d4ed8;">類型 A｜工業「插片 / 鎖螺絲式」大電容拆法</strong>
              <span style="background:#2563eb; color:#fff; font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:99px;">東方馬達 / 變頻器常見</span>
            </div>
            <svg viewBox="0 0 470 230" width="100%" style="background:#fff; border:1px solid #bfdbfe; border-radius:8px; display:block;">
              <!-- Cap Body -->
              <rect x="30" y="38" width="128" height="125" rx="8" fill="#1e293b"/>
              <text x="94" y="92" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">馬達助跑 / 母線電容</text>
              <text x="94" y="112" fill="#93c5fd" font-size="10.5" text-anchor="middle">(方塊或大型鋁圓罐)</text>
              <!-- Two top lugs -->
              <rect x="58" y="20" width="16" height="18" fill="#94a3b8"/>
              <rect x="114" y="20" width="16" height="18" fill="#94a3b8"/>
              <!-- Connectors + wires -->
              <rect x="52" y="8" width="28" height="14" rx="2" fill="#fde047" stroke="#ca8a04"/>
              <line x1="66" y1="8" x2="66" y2="1" stroke="#dc2626" stroke-width="4"/>
              <text x="155" y="24" fill="#15803d" font-size="10.8" font-weight="bold">👈 捏住「黃色硬殼插片」平行拔出!</text>
              <text x="155" y="42" fill="#dc2626" font-size="10.5" font-weight="bold">❌ 嚴禁用手拉扯後方軟電線 (會扯斷!)</text>
              <!-- Lock clip note -->
              <rect x="180" y="64" width="275" height="68" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
              <text x="192" y="85" fill="#0f172a" font-size="11" font-weight="bold">1. 插片端子若有「防脫小彈片」：</text>
              <text x="192" y="103" fill="#334155" font-size="10.5">先拿尖嘴鉗/手指輕壓中間釋放鈕再抽，別硬撬!</text>
              <text x="192" y="121" fill="#334155" font-size="10.5">拔下若有多線，立即貼紙膠帶標記「紅 / 白」線號。</text>
              <!-- Screw & Pad note -->
              <rect x="180" y="142" width="275" height="72" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
              <text x="192" y="162" fill="#92400e" font-size="11" font-weight="bold">2. 鎖螺絲款 ＋ 拆下後擺放禁忌：</text>
              <text x="192" y="180" fill="#78350f" font-size="10.5">• 用絕緣柄起子轉下螺絲，小墊片收進磁吸碗防遺失。</text>
              <text x="192" y="198" fill="#78350f" font-size="10.5">• 取下後放乾燥桌面，絕不可把兩根腳擺在鐵桌上短路!</text>
            </svg>
            <div style="margin-top:8px; font-size:12px; color:#1e3a8a; line-height:1.5;">
              • <strong>小秘訣（防極高壓回充效應）：</strong>超大變頻器鋁罐電容放完電拆下放旁邊 10 分鐘後，金屬電極有時會自己「回魂 (Dielectric Absorption)」浮出幾十伏電，拆下後兩腳若不用時可拿一條小短線夾住保持 <code>0V</code>！
            </div>
          </div>

          <!-- Right: PCB Desoldering 4 Steps -->
          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:12px; padding:12px 14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <strong style="font-size:14.5px; color:#15803d;">類型 B｜「焊在電路板 (PCB) 上」圓筒電解電容無傷拆法 4 步驟</strong>
              <span style="background:#16a34a; color:#fff; font-size:10.5px; font-weight:800; padding:2px 8px; border-radius:99px;">COSEL 電源板 / 驅動板</span>
            </div>
            <svg viewBox="0 0 610 230" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; display:block;">
              <!-- Step 1 -->
              <rect x="12" y="12" width="140" height="206" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
              <rect x="20" y="18" width="124" height="22" rx="4" fill="#0284c7"/>
              <text x="82" y="33" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Step 1 刮膠 + 補新錫</text>
              <!-- PCB Cap drawing -->
              <rect x="52" y="54" width="60" height="44" rx="4" fill="#1e293b"/>
              <line x1="68" y1="98" x2="68" y2="122" stroke="#64748b" stroke-width="3"/>
              <line x1="96" y1="98" x2="96" y2="122" stroke="#64748b" stroke-width="3"/>
              <rect x="24" y="116" width="116" height="10" fill="#16a34a"/>
              <text x="82" y="148" fill="#0f172a" font-size="10.2" font-weight="bold" text-anchor="middle">舊無鉛錫難融化!</text>
              <text x="82" y="165" fill="#334155" font-size="9.5" text-anchor="middle">1. 先刮除固定用白/黃膠</text>
              <text x="82" y="181" fill="#334155" font-size="9.5" text-anchor="middle">2. 兩腳各點一點新錫</text>
              <text x="82" y="197" fill="#0369a1" font-size="9.5" font-weight="bold" text-anchor="middle">熱傳導瞬間加快 3 倍!</text>

              <!-- Step 2 -->
              <rect x="160" y="12" width="144" height="206" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
              <rect x="168" y="18" width="128" height="22" rx="4" fill="#16a34a"/>
              <text x="232" y="33" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Step 2 交替微搖取出</text>
              <rect x="202" y="54" width="60" height="44" rx="4" fill="#1e293b"/>
              <!-- rocking arrows -->
              <text x="188" y="78" fill="#dc2626" font-size="13" font-weight="bold">↙</text>
              <text x="268" y="78" fill="#2563eb" font-size="13" font-weight="bold">↘</text>
              <rect x="172" y="116" width="120" height="10" fill="#16a34a"/>
              <line x1="218" y1="98" x2="218" y2="122" stroke="#64748b" stroke-width="3"/>
              <line x1="246" y1="98" x2="246" y2="122" stroke="#64748b" stroke-width="3"/>
              <text x="232" y="148" fill="#15803d" font-size="10.2" font-weight="bold" text-anchor="middle">像拔牙一樣輪流搖!</text>
              <text x="232" y="165" fill="#334155" font-size="9.5" text-anchor="middle">左手輕扶、右手烙鐵:</text>
              <text x="232" y="181" fill="#334155" font-size="9.5" text-anchor="middle">加熱左腳微拉 ➔ 右腳微拉</text>
              <text x="232" y="197" fill="#dc2626" font-size="9.5" font-weight="bold" text-anchor="middle">❌ 禁止未融化就硬拔!</text>

              <!-- Step 3 -->
              <rect x="312" y="12" width="140" height="206" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
              <rect x="320" y="18" width="124" height="22" rx="4" fill="#d97706"/>
              <text x="382" y="33" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Step 3 吸錫清通孔</text>
              <rect x="324" y="116" width="116" height="10" fill="#16a34a"/>
              <!-- clear hole in green pcb -->
              <rect x="364" y="115" width="8" height="12" fill="#fff"/>
              <rect x="394" y="115" width="8" height="12" fill="#fff"/>
              <!-- Solder sucker tube -->
              <rect x="361" y="54" width="14" height="44" rx="2" fill="#3b82f6"/>
              <polygon points="363,98 373,98 368,112" fill="#94a3b8"/>
              <text x="382" y="148" fill="#b45309" font-size="10.2" font-weight="bold" text-anchor="middle">把雙孔吸到透光!</text>
              <text x="382" y="165" fill="#334155" font-size="9.5" text-anchor="middle">烙鐵融錫 + 吸錫器喀擦!</text>
              <text x="382" y="181" fill="#334155" font-size="9.5" text-anchor="middle">(或用吸錫銅編織帶吸淨)</text>
              <text x="382" y="197" fill="#334155" font-size="9.5" text-anchor="middle">讓新電容能輕鬆直插下去</text>

              <!-- Step 4 -->
              <rect x="460" y="12" width="138" height="206" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
              <rect x="468" y="18" width="122" height="22" rx="4" fill="#dc2626"/>
              <text x="529" y="33" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">Step 4 安全禁忌</text>
              <text x="529" y="66" fill="#dc2626" font-size="10.8" font-weight="bold" text-anchor="middle">⚠️ 三大毀板NG動作</text>
              <text x="529" y="92" fill="#7f1d1d" font-size="9.6" text-anchor="middle">1. 未全融就拿尖嘴鉗死扯</text>
              <text x="529" y="108" fill="#7f1d1d" font-size="9.6" text-anchor="middle">➔ 整片銅箔焊盤被撕破!</text>
              <text x="529" y="132" fill="#7f1d1d" font-size="9.6" text-anchor="middle">2. 剛拆下立刻徒手抓兩腳</text>
              <text x="529" y="148" fill="#7f1d1d" font-size="9.6" text-anchor="middle">➔ 高溫燙手起水泡! 先晾涼</text>
              <text x="529" y="172" fill="#7f1d1d" font-size="9.6" text-anchor="middle">3. 新電容裝回去正負裝反</text>
              <text x="529" y="188" fill="#dc2626" font-size="9.6" font-weight="bold" text-anchor="middle">➔ 送電 3 秒後原地爆漿!</text>
            </svg>
            <div style="margin-top:8px; font-size:12px; color:#14532d; line-height:1.5;">
              • <strong>怎麼避免電表量不準？</strong> 拆下後如果腳上沾滿黑色助焊劑殘渣，先用酒精擦乾淨並等金屬腳涼透至室溫，再轉到電容檔 <code>┤├</code> 量測！
            </div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 17: 電阻 (Resistor) 有哪些種類？如何從外觀/色碼/貼片字/PCB代號一眼認出是電阻？
DIAGRAMS.append({
    "name": "fig17-resistor-types-and-id",
    "width": 1280,
    "height": 840,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 17｜看外觀認零件 ①：電阻 (Resistor) 有哪些種類？怎麼一眼認出它？</h1>
          <p>看見電路板或控制箱裡的零件不再霧煞煞！學會看「PCB 字母代號 R」、色碼花生、黑塊貼片字 103 與大塊煞車電阻</p>
        </div>
        <span class="banner-tag">FIG. 17 電阻種類與辨識</span>
      </div>
      <div class="body-pad" style="padding:16px 22px; display:flex; flex-direction:column; gap:12px;">
        <!-- Top ID Rules Banner -->
        <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:12px; padding:10px 14px; display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; font-size:12px;">
          <div style="background:#fff; border-radius:8px; padding:8px 10px; border:1px solid #bfdbfe;">
            <strong style="color:#1d4ed8;">線索 ① 看電路板印字「R 開頭」</strong><br>
            板子旁邊白字只要寫 <code>R1</code>、<code>R12</code>、<code>R105</code>，<strong>100% 是電阻 (Resistor)</strong>！電路圖常畫鋸齒線或小長方形。
          </div>
          <div style="background:#fff; border-radius:8px; padding:8px 10px; border:1px solid #bfdbfe;">
            <strong style="color:#1d4ed8;">線索 ② 看外觀「印數字／彩環」</strong><br>
            有彩色環帶的小花生、黑色方塊印白字（如 <code>103</code>）、白色大瓷磚頭，而且<strong>完全沒有正負極之分</strong>！
          </div>
          <div style="background:#fff; border-radius:8px; padding:8px 10px; border:1px solid #bfdbfe;">
            <strong style="color:#1d4ed8;">線索 ③ 拿三用電表 Ω 檔實測</strong><br>
            兩棒量下去數字會<strong>「立刻停在一個固定歐姆值不動」</strong>（不會像電容一樣一直往上爬變成 <code>OL</code>）！
          </div>
        </div>

        <!-- 5 Common Resistor Types -->
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px;">
          <!-- Type 1: Color Code Film -->
          <div style="background:#fff; border:2px solid #0284c7; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#0369a1;">1. 色碼薄膜電阻（傳統插孔最常見）</strong>
            <svg viewBox="0 0 360 118" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <!-- Axial leads -->
              <line x1="25" y1="45" x2="335" y2="45" stroke="#94a3b8" stroke-width="5"/>
              <!-- Peanut body -->
              <rect x="85" y="25" width="190" height="40" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
              <!-- Color bands: Brown, Black, Red, Gold -->
              <rect x="115" y="25" width="14" height="40" fill="#78350f"/>
              <rect x="148" y="25" width="14" height="40" fill="#0f172a"/>
              <rect x="181" y="25" width="14" height="40" fill="#dc2626"/>
              <rect x="232" y="25" width="12" height="40" fill="#eab308"/>
              <!-- Labels -->
              <text x="118" y="83" fill="#78350f" font-size="10.2" font-weight="bold" text-anchor="middle">棕(1)</text>
              <text x="152" y="83" fill="#0f172a" font-size="10.2" font-weight="bold" text-anchor="middle">黑(0)</text>
              <text x="195" y="83" fill="#dc2626" font-size="10.2" font-weight="bold" text-anchor="middle">紅(×100)</text>
              <text x="244" y="83" fill="#a16207" font-size="10.2" font-weight="bold" text-anchor="middle">金(±5%)</text>
              <text x="180" y="106" fill="#0369a1" font-size="11.5" font-weight="bold" text-anchor="middle">= 10 × 100 = 1,000 Ω (1kΩ)</text>
            </svg>
            <div style="font-size:11.5px; color:#334155; line-height:1.45;">
              • <strong>米黃色</strong>為一般碳膜 (±5%)、<strong>淺藍色</strong>為精密金屬膜 (±1%)；看色環或直接用電表 <code>Ω</code> 檔量最快！
            </div>
          </div>

          <!-- Type 2: SMD Chip Resistor -->
          <div style="background:#fff; border:2px solid #0f172a; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#0f172a;">2. 貼片電阻 (SMD)｜黑色方塊印白字!</strong>
            <svg viewBox="0 0 360 118" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <!-- SMD chip -->
              <rect x="85" y="22" width="32" height="54" rx="3" fill="#cbd5e1" stroke="#64748b"/>
              <rect x="243" y="22" width="32" height="54" rx="3" fill="#cbd5e1" stroke="#64748b"/>
              <rect x="115" y="22" width="130" height="54" fill="#0f172a"/>
              <text x="180" y="57" fill="#fff" font-size="24" font-family="Consolas, monospace" font-weight="bold" text-anchor="middle">103</text>
              <text x="180" y="94" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">前兩碼「10」＋ 後面加「3個0」= 10,000 Ω (10kΩ)</text>
              <text x="180" y="110" fill="#475569" font-size="10" text-anchor="middle">⚠️ 若印「000」或「0」＝ 零歐姆跨接線 (當保險絲或跳線用!)</text>
            </svg>
            <div style="font-size:11.5px; color:#334155; line-height:1.45;">
              • <strong>超關鍵認法：</strong>電路板上<strong>「黑色表面印有白色數字」</strong>是 SMD 電阻；沒印數字且偏土黃色的多半是電容！
            </div>
          </div>

          <!-- Type 3: Cement Power Resistor -->
          <div style="background:#fff; border:2px solid #d97706; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#b45309;">3. 水泥大瓦數電阻（白色長方磚）</strong>
            <svg viewBox="0 0 360 118" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <line x1="25" y1="50" x2="335" y2="50" stroke="#94a3b8" stroke-width="5"/>
              <rect x="75" y="20" width="210" height="60" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
              <text x="180" y="46" fill="#0f172a" font-size="14" font-family="Consolas, monospace" font-weight="bold" text-anchor="middle">10W 1KΩ J</text>
              <text x="180" y="66" fill="#b45309" font-size="10.5" font-weight="bold" text-anchor="middle">耐高熱! 常用來幫大電容「溫柔放電」</text>
              <text x="180" y="102" fill="#78350f" font-size="11" font-weight="bold" text-anchor="middle">直覺特徵：白白方方像粉筆／小磚塊，體積越大耐瓦數越高</text>
            </svg>
            <div style="font-size:11.5px; color:#334155; line-height:1.45;">
              • 常用於電源限流保護，也是維修人員必備的<strong>「高壓大電容安全放電神器」</strong>（建議自備 1k~10kΩ / 10W）！
            </div>
          </div>
        </div>

        <!-- Bottom Row: Brake Resistor + Trimmer + Cheat Table -->
        <div style="display:grid; grid-template-columns: 1fr 1fr 1.15fr; gap:12px;">
          <!-- Type 4: Aluminum Brake Resistor -->
          <div style="background:#fff; border:2px solid #eab308; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#a16207;">4. 鋁殼煞車電阻（機器側面金色散熱塊）</strong>
            <svg viewBox="0 0 320 96" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="45" y="22" width="200" height="44" rx="4" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
              <line x1="65" y1="28" x2="225" y2="28" stroke="#a16207" stroke-width="2"/>
              <line x1="65" y1="60" x2="225" y2="60" stroke="#a16207" stroke-width="2"/>
              <text x="145" y="49" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">100W 40Ω (鋁散熱殼)</text>
              <line x1="245" y1="36" x2="295" y2="36" stroke="#dc2626" stroke-width="4"/>
              <line x1="245" y1="54" x2="295" y2="54" stroke="#0f172a" stroke-width="4"/>
              <text x="160" y="84" fill="#92400e" font-size="10.5" font-weight="bold" text-anchor="middle">NSK / ABB 變頻器急煞時把多餘能量轉熱量散掉</text>
            </svg>
            <div style="font-size:11.5px; color:#334155; line-height:1.45;">
              • <strong>壞掉怎麼看？</strong> 摸起來冰冷（急停卻報過壓警訊），用 <code>Ω</code> 檔量顯示 <code>OL</code> 就代表裡面電熱絲燒斷！
            </div>
          </div>

          <!-- Type 5: Potentiometer / Trimmer -->
          <div style="background:#fff; border:2px solid #16a34a; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#15803d;">5. 可變電阻 / 微調 (VR / Trimmer)</strong>
            <svg viewBox="0 0 320 96" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="65" y="18" width="68" height="58" rx="6" fill="#2563eb"/>
              <circle cx="99" cy="46" r="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
              <line x1="87" y1="46" x2="111" y2="46" stroke="#475569" stroke-width="4"/>
              <line x1="99" y1="34" x2="99" y2="58" stroke="#475569" stroke-width="4"/>
              <text x="225" y="38" fill="#15803d" font-size="11.5" font-weight="bold" text-anchor="middle">上面有十字起子調校槽</text>
              <text x="225" y="56" fill="#334155" font-size="10.5" text-anchor="middle">常見 3 隻腳，轉動可改變歐姆值</text>
              <text x="225" y="74" fill="#dc2626" font-size="10" font-weight="bold" text-anchor="middle">⚠️ 別亂拿鐵起子亂轉原廠校正VR!</text>
            </svg>
            <div style="font-size:11.5px; color:#334155; line-height:1.45;">
              • 例如電源上的 <code>V.ADJ</code> 旋鈕（微調 24.0V↔24.5V）或面板調速旋鈕，裡面就是一顆可變電阻！
            </div>
          </div>

          <!-- Quick Color Code Mnemonic -->
          <div style="background:#1e293b; color:#fff; border-radius:10px; padding:10px 14px; font-size:11.8px; line-height:1.55;">
            <strong style="color:#fde047;">🎨 色碼與代號 10 秒速記表（初學者夠用版）：</strong><br>
            • <strong>四環色碼數字口訣：</strong><code>黑0 棕1 紅2 橙3 黃4 綠5 藍6 紫7 灰8 白9</code>（第3條是「後面加幾個 0」，例如 <code>黃-紫-紅</code> ＝ 47 加 2 個 0 ＝ <strong>4.7kΩ</strong>）。<br>
            • <strong>常見歐姆單位換算：</strong><code>1,000 Ω ＝ 1 kΩ</code>；<code>1,000 kΩ ＝ 1 MΩ</code>。<br>
            • <strong>現場速認口訣：</strong>板上印 <strong>R</strong>、黑色貼片印數字、彩色環帶花生、白瓷大磚塊 ➔ <strong>通通都是電阻！</strong>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 18: 電容 (Capacitor) 有哪些種類？如何跟電阻區分 & 各類正負極怎麼認？
DIAGRAMS.append({
    "name": "fig18-capacitor-types-and-id",
    "width": 1280,
    "height": 840,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 18｜看外觀認零件 ②：電容 (Capacitor) 有哪些種類？怎麼一眼分辨「電容 vs 電阻」？</h1>
          <p>學會「PCB 字母 C」、「鋁罐白條負極 (-) vs 黃豆鉭電容棕色正極 (+)」、「咖啡色無印字貼片」，以及用三用電表盲測分辨電容/電阻！</p>
        </div>
        <span class="banner-tag">FIG. 18 電容種類與辨識</span>
      </div>
      <div class="body-pad" style="padding:16px 22px; display:flex; flex-direction:column; gap:12px;">
        <!-- Top Bar: How to Tell Capacitor vs Resistor Apart -->
        <div style="background:#fdf2f8; border:2px solid #db2777; border-radius:12px; padding:10px 14px;">
          <strong style="font-size:14px; color:#be185d;">🔍 初學者必學：桌上混著一顆零件或電路板上密密麻麻，怎麼 3 秒判斷是「電容」還是「電阻」？</strong>
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:10px; margin-top:6px; font-size:11.5px;">
            <div style="background:#fff; border-radius:8px; padding:7px 9px; border:1px solid #fbcfe8;">
              <strong style="color:#be185d;">① 看 PCB 板印字</strong><br>
              寫 <strong><code>C</code></strong>（如 C1, C102）＝ <strong>電容</strong>！<br>
              寫 <strong><code>R</code></strong>（如 R1, R12）＝ 電阻！
            </div>
            <div style="background:#fff; border-radius:8px; padding:7px 9px; border:1px solid #fbcfe8;">
              <strong style="color:#be185d;">② 看超小貼片顏色與字</strong><br>
              <strong>咖啡／土黃且「完全沒印字」</strong> ＝ 貼片電容 (MLCC)！<br>
              黑色有印白字 ＝ 電阻！
            </div>
            <div style="background:#fff; border-radius:8px; padding:7px 9px; border:1px solid #fbcfe8;">
              <strong style="color:#be185d;">③ 看極性與外型</strong><br>
              站立圓鋁罐／側邊有 <code>-</code> 白紋、方盒子印 <code>μF / V</code> ＝ <strong>電容</strong>；電阻永遠不分正負極！
            </div>
            <div style="background:#fff; border-radius:8px; padding:7px 9px; border:1px solid #fbcfe8;">
              <strong style="color:#be185d;">④ 沒標示用 Ω 檔盲測</strong><br>
              兩棒碰上去數字<strong>「一直往上跳最後變 OL」</strong>＝ <strong>電容正在充電！</strong>（電阻則數字死死不動）。
            </div>
          </div>
        </div>

        <!-- 6 Capacitor Types in 3x2 Grid -->
        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px;">
          <!-- Type 1: Electrolytic -->
          <div style="background:#fff; border:2px solid #0f172a; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#0f172a;">1. 鋁質電解電容（COSEL 電源最常老化爆漿!）</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="65" y="16" width="84" height="60" rx="6" fill="#1e293b"/>
              <rect x="128" y="16" width="15" height="60" fill="#e2e8f0"/>
              <text x="135" y="42" fill="#0f172a" font-size="13" font-weight="bold" text-anchor="middle">-</text>
              <text x="135" y="58" fill="#0f172a" font-size="13" font-weight="bold" text-anchor="middle">-</text>
              <text x="96" y="42" fill="#fff" font-size="10.5" font-weight="bold" text-anchor="middle">470μF</text>
              <text x="96" y="58" fill="#38bdf8" font-size="10.5" text-anchor="middle">35V</text>
              <line x1="84" y1="76" x2="84" y2="104" stroke="#64748b" stroke-width="4"/>
              <line x1="134" y1="76" x2="134" y2="95" stroke="#64748b" stroke-width="4"/>
              <text x="246" y="34" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">⚠️ 有正負極! 不可裝反</text>
              <text x="246" y="54" fill="#0f172a" font-size="10.5" text-anchor="middle">• 側面白色豎條 ＝ 負極 (-)</text>
              <text x="246" y="72" fill="#0f172a" font-size="10.5" text-anchor="middle">• 頂端「K / 十字刻痕」鼓起</text>
              <text x="246" y="88" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">  ＝ 裡面乾裂爆漿壞掉了!</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">容量最大 (<code>10~4700μF</code>)、怕高溫（箱內熱 10℃ 壽命減半）。</div>
          </div>

          <!-- Type 2: Solid Polymer -->
          <div style="background:#fff; border:2px solid #2563eb; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#1d4ed8;">2. 固態鋁電容（銀色亮罐、長壽防爆）</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <circle cx="95" cy="52" r="32" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
              <path d="M 95 20 A 32 32 0 0 1 95 84 Z" fill="#2563eb"/>
              <text x="110" y="57" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">-</text>
              <text x="80" y="57" fill="#0f172a" font-size="12" font-weight="bold" text-anchor="middle">+</text>
              <text x="242" y="36" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">俯視頂部「塗色半圓」＝負極 (-)</text>
              <text x="242" y="56" fill="#334155" font-size="10.5" text-anchor="middle">裡面不用液態電解水改用高分子，</text>
              <text x="242" y="74" fill="#334155" font-size="10.5" text-anchor="middle">耐高溫且不會流出腐蝕液爆漿！</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">常用於伺服驅動器或工業主機板高頻濾波穩壓。</div>
          </div>

          <!-- Type 3: MLCC -->
          <div style="background:#fff; border:2px solid #b45309; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#b45309;">3. 貼片陶瓷電容 (MLCC)｜咖啡無字小磚!</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="42" y="28" width="22" height="44" fill="#cbd5e1" stroke="#64748b"/>
              <rect x="136" y="28" width="22" height="44" fill="#cbd5e1" stroke="#64748b"/>
              <rect x="64" y="28" width="72" height="44" fill="#b45309"/>
              <text x="100" y="54" fill="#fde68a" font-size="10" text-anchor="middle">(沒印字!)</text>
              <text x="252" y="36" fill="#92400e" font-size="11" font-weight="bold" text-anchor="middle">無正負極！怎麼認？</text>
              <text x="252" y="56" fill="#334155" font-size="10.5" text-anchor="middle">• 咖啡色／米黃色且表面沒寫字</text>
              <text x="252" y="74" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">• 若龜裂容易造成電源短路!</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">數量最多，緊貼晶片旁吃掉高頻突波（注意折彎板子會碎裂！）。</div>
          </div>

          <!-- Type 4: Film / X2 Safety Cap -->
          <div style="background:#fff; border:2px solid #ca8a04; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#a16207;">4. 薄膜 / 安規方盒電容 (馬達進相／抗干擾)</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="36" y="18" width="108" height="62" rx="4" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
              <text x="90" y="44" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">0.47μF X2</text>
              <text x="90" y="62" fill="#78350f" font-size="10.5" font-weight="bold" text-anchor="middle">275V∿ AC</text>
              <line x1="60" y1="80" x2="60" y2="104" stroke="#64748b" stroke-width="4"/>
              <line x1="120" y1="80" x2="120" y2="104" stroke="#64748b" stroke-width="4"/>
              <text x="248" y="38" fill="#a16207" font-size="11" font-weight="bold" text-anchor="middle">沒有正負極！兩腳隨便接</text>
              <text x="248" y="58" fill="#334155" font-size="10.5" text-anchor="middle">常見黃色/藍色/黑色塑膠方盒</text>
              <text x="248" y="76" fill="#334155" font-size="10.5" text-anchor="middle">東方單相馬達「助跑電容」就是它!</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">耐交流高壓、自癒能力強，久用容量下降會讓馬達嗡嗡叫轉不動。</div>
          </div>

          <!-- Type 5: Ceramic Disc -->
          <div style="background:#fff; border:2px solid #ea580c; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#c2410c;">5. 陶瓷圓片電容（小豆豆，無極性）</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <circle cx="88" cy="48" r="28" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
              <text x="88" y="53" fill="#0f172a" font-size="13" font-weight="bold" text-anchor="middle">104</text>
              <line x1="74" y1="74" x2="74" y2="104" stroke="#64748b" stroke-width="3.5"/>
              <line x1="102" y1="74" x2="102" y2="104" stroke="#64748b" stroke-width="3.5"/>
              <text x="235" y="34" fill="#c2410c" font-size="11" font-weight="bold" text-anchor="middle">數字算法 (單位是 pF 皮法):</text>
              <text x="235" y="54" fill="#334155" font-size="10.5" text-anchor="middle">104 = 10 × 10⁴ pF</text>
              <text x="235" y="72" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">= 100 nF = 0.1 μF</text>
              <text x="235" y="90" fill="#475569" font-size="10" text-anchor="middle">(藍色圓豆通常為高壓 Y 安規電容)</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">容量很小 (<code>pF~0.1μF</code>)，專門濾除高頻雜訊、保護開關接點。</div>
          </div>

          <!-- Type 6: Tantalum -->
          <div style="background:#fff; border:2px solid #dc2626; border-radius:10px; padding:10px 12px;">
            <strong style="font-size:13.5px; color:#dc2626;">6. 鉭質電容（⚠️ 條紋反而是正極 +！）</strong>
            <svg viewBox="0 0 360 112" width="100%" style="background:#f8fafc; border-radius:6px; margin:6px 0; display:block;">
              <rect x="48" y="26" width="96" height="46" rx="4" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
              <rect x="48" y="26" width="18" height="46" fill="#92400e"/>
              <text x="57" y="54" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">+</text>
              <text x="104" y="53" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">106 A</text>
              <text x="250" y="34" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">🚨 超級陷阱！別和鋁電容搞混</text>
              <text x="250" y="54" fill="#7f1d1d" font-size="10.5" text-anchor="middle">黃色小磚畫「棕線」那頭是 正極(+)</text>
              <text x="250" y="72" fill="#7f1d1d" font-size="10.5" text-anchor="middle">(鋁圓筒白線反而是負極!)</text>
              <text x="250" y="90" fill="#dc2626" font-size="10" font-weight="bold" text-anchor="middle">接反耐壓不過瞬間冒火燃燒!</text>
            </svg>
            <div style="font-size:11.5px; color:#334155;">小巧耐溫穩定，但超怕過壓與接反，看到黃色帶深棕橫線一定要認清是 <code>+</code>！</div>
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 19: 電阻、電容數值怎麼計算？（色碼／三位數讀法、單位換算階梯 × 串並聯公式完整圖解）
DIAGRAMS.append({
    "name": "fig19-resistor-capacitor-calc",
    "width": 1280,
    "height": 850,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 19｜電阻、電容數值怎麼算？外觀讀數算法、單位換算 × 串聯／並聯計算公式</h1>
          <p>高中數學就夠用！學會「四環／五環色碼」、「SMD 103 / 4R7」、「電容 104 變 0.1μF」以及缺零件時串聯並聯怎麼湊數值</p>
        </div>
        <span class="banner-tag">FIG. 19 數值與串並聯計算</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <!-- Top Row: Reading Calculations (Resistor vs Capacitor) -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <!-- Left: Resistor Value Calculation -->
          <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:12px; padding:12px 14px;">
            <strong style="font-size:14.5px; color:#1d4ed8;">1. 電阻值怎麼算？（色碼算法 ＋ 貼片數字 ＋ R 小數點）</strong>
            <div style="margin-top:6px; background:#fff; border:1px solid #bfdbfe; border-radius:8px; padding:8px 10px; font-size:11.5px; line-height:1.55;">
              <strong style="color:#0369a1;">🎨 色碼記憶口訣：</strong><code>黑0 棕1 紅2 橙3 黃4 綠5 藍6 紫7 灰8 白9</code>（誤差：金±5%、銀±10%、棕±1%）<br>
              • <strong>四環電阻</strong> ＝ 前 2 碼數字 × 第 3 環 (幾個 0)：如 <code>棕(1) 黑(0) 紅(×100) 金</code> ＝ <strong>10 × 100 = 1,000Ω (1kΩ)</strong><br>
              • <strong>五環精密電阻</strong> ＝ 前 3 碼 × 第 4 環：如 <code>棕(1) 黑(0) 黑(0) 紅(×100) 棕</code> ＝ <strong>100 × 100 = 10kΩ (±1%)</strong>
            </div>
            <div style="margin-top:8px; background:#fff; border:1px solid #bfdbfe; border-radius:8px; padding:8px 10px; font-size:11.5px; line-height:1.55;">
              <strong style="color:#0369a1;">🔢 貼片 SMD 數字與「R」當小數點算法：</strong><br>
              • <strong>3 位數（前兩碼＋幾個 0）</strong>：<code>103</code> ＝ 10 加 3 個 0 = <strong>10,000Ω (10kΩ)</strong>；<code>472</code> ＝ <strong>4.7kΩ</strong><br>
              • <strong>4 位數精密</strong>：<code>1002</code> ＝ 100 加 2 個 0 = <strong>10,000Ω (10kΩ)</strong><br>
              • <strong>字母「R」直接就是小數點！</strong> <code>4R7</code> ＝ <strong>4.7 Ω</strong>；<code>R22</code> ＝ <strong>0.22 Ω</strong>；<code>2R0</code> ＝ <strong>2.0 Ω</strong>
            </div>
            <div style="margin-top:7px; background:#dbeafe; border-radius:6px; padding:5px 10px; font-size:11.5px; font-weight:800; color:#1e3a8a;">
              📏 歐姆單位換算（每階 1,000 倍）：<code>1 MΩ (百萬歐姆) ＝ 1,000 kΩ ＝ 1,000,000 Ω</code>
            </div>
          </div>

          <!-- Right: Capacitor Value Calculation -->
          <div style="background:#fdf2f8; border:2px solid #db2777; border-radius:12px; padding:12px 14px;">
            <strong style="font-size:14.5px; color:#be185d;">2. 電容值怎麼算？（三位數 104 ➔ pF / nF / μF 三秒換算）</strong>
            <div style="margin-top:6px; background:#fff; border:1px solid #fbcfe8; border-radius:8px; padding:8px 10px; font-size:11.5px; line-height:1.55;">
              <strong style="color:#be185d;">💡 核心鐵則：三位數基本單位固定是「pF (皮法)」！</strong><br>
              • <strong>算法</strong>：<code>104</code> ＝ 前兩碼 <strong>10</strong> ＋ 後面補 <strong>4 個 0</strong> ＝ <strong>100,000 pF</strong><br>
              • <strong>連續除以 1,000 換大單位</strong>：<code>100,000 pF</code> ➔ <code>100 nF</code> ➔ <strong>0.1 μF (微法)</strong>！<br>
              • <strong>快算對照</strong>：<code>101=100pF</code> ｜ <code>102=1nF (0.001μF)</code> ｜ <code>103=10nF (0.01μF)</code> ｜ <code>474=0.47μF</code>
            </div>
            <div style="margin-top:8px; background:#fff; border:1px solid #fbcfe8; border-radius:8px; padding:8px 10px; font-size:11.5px; line-height:1.55;">
              <strong style="color:#be185d;">🔤 英文單位「μ / n / p」直接當小數點：</strong><br>
              • <code>4μ7</code> ＝ <strong>4.7 μF</strong> ｜ <code>2n2</code> ＝ <strong>2.2 nF</strong> ｜ <code>4p7</code> ＝ <strong>4.7 pF</strong><br>
              • <strong>大型圓筒電容</strong>：直接把數值印在皮上，例如 <code>470 μF 35V</code>（完全不需換算！）
            </div>
            <div style="margin-top:7px; background:#fce7f3; border-radius:6px; padding:5px 10px; font-size:11.5px; font-weight:800; color:#831843;">
              📏 電容單位換算（每階 1,000 倍）：<code>1 μF (微法) ＝ 1,000 nF (奈法) ＝ 1,000,000 pF (皮法)</code>
            </div>
          </div>
        </div>

        <!-- Bottom Row: Series vs Parallel Math (SVG Visuals!) -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <!-- Left: Resistor Series vs Parallel -->
          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:12px; padding:12px 14px;">
            <strong style="font-size:14.5px; color:#15803d;">3. 電阻 串聯 vs 並聯 計算（想像：水管變長還是多開一條路？）</strong>
            <svg viewBox="0 0 560 198" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; margin-top:6px; display:block;">
              <!-- Top half: Series -->
              <text x="16" y="24" fill="#15803d" font-size="12" font-weight="bold">① 電阻串聯（一條接一條 ➔ 阻礙變大）</text>
              <line x1="20" y1="54" x2="70" y2="54" stroke="#0f172a" stroke-width="3"/>
              <rect x="70" y="38" width="76" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="108" y="59" fill="#92400e" font-size="11.5" font-weight="bold" text-anchor="middle">R1 = 10Ω</text>
              <line x1="146" y1="54" x2="180" y2="54" stroke="#0f172a" stroke-width="3"/>
              <rect x="180" y="38" width="76" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="218" y="59" fill="#92400e" font-size="11.5" font-weight="bold" text-anchor="middle">R2 = 10Ω</text>
              <line x1="256" y1="54" x2="292" y2="54" stroke="#0f172a" stroke-width="3"/>
              <!-- Formula Series -->
              <rect x="305" y="14" width="242" height="72" rx="8" fill="#f0fdf4" stroke="#22c55e"/>
              <text x="426" y="36" fill="#15803d" font-size="12.5" font-weight="bold" text-anchor="middle">R總 ＝ R1 ＋ R2</text>
              <text x="426" y="56" fill="#0f172a" font-size="11.5" text-anchor="middle">例：10Ω ＋ 10Ω ＝ 20 Ω</text>
              <text x="426" y="75" fill="#475569" font-size="10" text-anchor="middle">✓ 直接相加！欠缺 20Ω 可用兩顆 10Ω 串起來</text>

              <!-- Divider -->
              <line x1="15" y1="96" x2="545" y2="96" stroke="#e2e8f0" stroke-width="1.5"/>

              <!-- Bottom half: Parallel -->
              <text x="16" y="116" fill="#0369a1" font-size="12" font-weight="bold">② 電阻並聯（開兩條路 ➔ 變好通、阻值變小！）</text>
              <line x1="20" y1="152" x2="70" y2="152" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="132" x2="70" y2="174" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="132" x2="115" y2="132" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="174" x2="115" y2="174" stroke="#0f172a" stroke-width="3"/>
              <rect x="115" y="118" width="90" height="26" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
              <text x="160" y="135" fill="#1e40af" font-size="11" font-weight="bold" text-anchor="middle">R1 = 10Ω</text>
              <rect x="115" y="160" width="90" height="26" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
              <text x="160" y="177" fill="#1e40af" font-size="11" font-weight="bold" text-anchor="middle">R2 = 10Ω</text>
              <line x1="205" y1="132" x2="250" y2="132" stroke="#0f172a" stroke-width="3"/>
              <line x1="205" y1="174" x2="250" y2="174" stroke="#0f172a" stroke-width="3"/>
              <line x1="250" y1="132" x2="250" y2="174" stroke="#0f172a" stroke-width="3"/>
              <line x1="250" y1="152" x2="292" y2="152" stroke="#0f172a" stroke-width="3"/>
              <!-- Formula Parallel -->
              <rect x="305" y="110" width="242" height="78" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
              <text x="426" y="131" fill="#1d4ed8" font-size="12" font-weight="bold" text-anchor="middle">R總 ＝ (R1 × R2) ÷ (R1 ＋ R2)</text>
              <text x="426" y="151" fill="#0f172a" font-size="11.5" text-anchor="middle">例：(10×10)÷(10+10) ＝ 5 Ω</text>
              <text x="426" y="169" fill="#dc2626" font-size="10.2" font-weight="bold" text-anchor="middle">⚡ 速記：兩顆相同電阻並聯 ＝ 變一半！</text>
              <text x="426" y="182" fill="#475569" font-size="9.5" text-anchor="middle">(而且總承受瓦數加倍，分流散熱超好用！)</text>
            </svg>
          </div>

          <!-- Right: Capacitor Parallel vs Series -->
          <div style="background:#fffbeb; border:2px solid #d97706; border-radius:12px; padding:12px 14px;">
            <strong style="font-size:14.5px; color:#b45309;">4. 電容 並聯 vs 串聯 計算（⚠️ 與電阻完全相反！想像成裝水水桶）</strong>
            <svg viewBox="0 0 560 198" width="100%" style="background:#fff; border:1px solid #fde68a; border-radius:8px; margin-top:6px; display:block;">
              <!-- Top half: Cap Parallel (ADDS!) -->
              <text x="16" y="24" fill="#15803d" font-size="12" font-weight="bold">① 電容並聯（兩個水桶並排 ➔ 容量直接相加！）</text>
              <line x1="20" y1="54" x2="70" y2="54" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="34" x2="70" y2="76" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="34" x2="115" y2="34" stroke="#0f172a" stroke-width="3"/>
              <line x1="70" y1="76" x2="115" y2="76" stroke="#0f172a" stroke-width="3"/>
              <rect x="115" y="22" width="100" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
              <text x="165" y="38" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">100μF / 25V</text>
              <rect x="115" y="64" width="100" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
              <text x="165" y="80" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">100μF / 25V</text>
              <line x1="215" y1="34" x2="255" y2="34" stroke="#0f172a" stroke-width="3"/>
              <line x1="215" y1="76" x2="255" y2="76" stroke="#0f172a" stroke-width="3"/>
              <line x1="255" y1="34" x2="255" y2="76" stroke="#0f172a" stroke-width="3"/>
              <line x1="255" y1="54" x2="292" y2="54" stroke="#0f172a" stroke-width="3"/>
              <rect x="305" y="14" width="242" height="72" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
              <text x="426" y="36" fill="#15803d" font-size="12.5" font-weight="bold" text-anchor="middle">C總 ＝ C1 ＋ C2</text>
              <text x="426" y="56" fill="#0f172a" font-size="11.5" text-anchor="middle">例：100μF ＋ 100μF ＝ 200 μF</text>
              <text x="426" y="75" fill="#475569" font-size="10" text-anchor="middle">✓ 耐壓不變(取最低 25V)，電源板加大容量最常用!</text>

              <!-- Divider -->
              <line x1="15" y1="96" x2="545" y2="96" stroke="#e2e8f0" stroke-width="1.5"/>

              <!-- Bottom half: Cap Series (HALVES cap, DOUBLES voltage!) -->
              <text x="16" y="116" fill="#b45309" font-size="12" font-weight="bold">② 電容串聯（頭尾相接 ➔ 容量變小，但耐壓變高！）</text>
              <line x1="20" y1="152" x2="62" y2="152" stroke="#0f172a" stroke-width="3"/>
              <rect x="62" y="136" width="95" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="109" y="156" fill="#92400e" font-size="10.5" font-weight="bold" text-anchor="middle">100μF/25V</text>
              <line x1="157" y1="152" x2="180" y2="152" stroke="#0f172a" stroke-width="3"/>
              <rect x="180" y="136" width="95" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="227" y="156" fill="#92400e" font-size="10.5" font-weight="bold" text-anchor="middle">100μF/25V</text>
              <line x1="275" y1="152" x2="295" y2="152" stroke="#0f172a" stroke-width="3"/>
              <rect x="305" y="110" width="242" height="78" rx="8" fill="#fefce8" stroke="#eab308"/>
              <text x="426" y="131" fill="#a16207" font-size="12" font-weight="bold" text-anchor="middle">C總 ＝ (C1 × C2) ÷ (C1 ＋ C2)</text>
              <text x="426" y="151" fill="#0f172a" font-size="11.5" text-anchor="middle">容量：(100×100)÷200 ＝ 50 μF</text>
              <text x="426" y="169" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">⚡ 但耐壓加倍：25V ＋ 25V ＝ 50V！</text>
              <text x="426" y="182" fill="#475569" font-size="9.5" text-anchor="middle">(高壓變頻器直流母線常用兩顆大電容串聯拉高耐壓!)</text>
            </svg>
          </div>
        </div>

        <!-- Golden Mnemonic Footer -->
        <div style="background:#1e293b; color:#fff; border-radius:10px; padding:9px 16px; font-size:12.5px; text-align:center;">
          🏆 <strong style="color:#fde047;">一輩子不會忘記的總結口訣：</strong> 電阻是阻力（<strong>串聯越串越大 <code>R1+R2</code></strong>）；電容是水桶（<strong>並聯越並越大 <code>C1+C2</code></strong>）— 兩者串並聯公式剛好完全顛倒！
        </div>
      </div>
    </div>
    """
})

# Fig 20: Oriental Motor 東方馬達（電動滑台／αSTEP AZ 減速機馬達組）機械結構剖面與調校圖
DIAGRAMS.append({
    "name": "fig20-mech-oriental",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 20｜東方馬達 (Oriental Motor) 機械結構剖面：AZ 馬達＋減速機＋螺桿滑台＆同心度調校</h1>
          <p>看懂馬達後端「免電池 ABZO 機械記憶齒輪盒」、24V 電磁煞車、行星減速箱到聯軸器對心（＜0.03mm）與滑台組裝調校細節</p>
        </div>
        <span class="banner-tag">FIG. 20 東方馬達構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <!-- Large Cross-Section Diagram -->
        <div style="background:#f8fafc; border:2px solid #0284c7; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 285" width="100%" style="background:#fff; border:1px solid #cbd5e1; border-radius:8px; display:block;">
            <!-- ABZO Mechanical Encoder -->
            <rect x="24" y="88" width="84" height="106" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
            <circle cx="54" cy="126" r="14" fill="#fde047" stroke="#b45309" stroke-width="2"/>
            <circle cx="76" cy="154" r="18" fill="#fb923c" stroke="#c2410c" stroke-width="2"/>
            <text x="66" y="185" fill="#7dd3fc" font-size="10.5" font-weight="bold" text-anchor="middle">ABZO 齒輪</text>

            <!-- 24V Brake -->
            <rect x="112" y="82" width="66" height="118" rx="4" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
            <line x1="126" y1="88" x2="126" y2="194" stroke="#fca5a5" stroke-width="4"/>
            <text x="145" y="146" fill="#fff" font-size="10.5" font-weight="bold" text-anchor="middle">24V煞車</text>

            <!-- Motor Body -->
            <rect x="182" y="72" width="146" height="138" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2"/>
            <rect x="200" y="92" width="110" height="32" rx="4" fill="#d97706"/>
            <rect x="200" y="158" width="110" height="32" rx="4" fill="#d97706"/>
            <rect x="208" y="128" width="96" height="26" fill="#94a3b8"/>
            <text x="255" y="145" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">轉子 &amp; 銅線定子</text>

            <!-- Planetary Gearbox -->
            <rect x="332" y="80" width="106" height="122" rx="6" fill="#334155" stroke="#0284c7" stroke-width="2"/>
            <circle cx="385" cy="116" r="18" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <circle cx="385" cy="164" r="18" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <text x="385" y="145" fill="#fde047" font-size="10.5" font-weight="bold" text-anchor="middle">行星減速機</text>

            <!-- Jaw Coupling -->
            <line x1="438" y1="141" x2="478" y2="141" stroke="#64748b" stroke-width="14"/>
            <rect x="478" y="110" width="66" height="62" rx="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
            <rect x="504" y="112" width="14" height="58" fill="#ef4444"/>
            <text x="511" y="192" fill="#dc2626" font-size="10.8" font-weight="bold" text-anchor="middle">梅花彈性墊</text>

            <!-- Fixed Bearing Block & Ball Screw & Slider -->
            <rect x="562" y="96" width="38" height="90" rx="4" fill="#475569"/>
            <line x1="544" y1="141" x2="1085" y2="141" stroke="#64748b" stroke-width="16"/>
            <line x1="608" y1="141" x2="1065" y2="141" stroke="#94a3b8" stroke-width="8" stroke-dasharray="10,6"/>
            <!-- Stage Base & Carriage -->
            <rect x="556" y="212" width="560" height="24" rx="4" fill="#334155"/>
            <text x="836" y="229" fill="#cbd5e1" font-size="11" font-weight="bold" text-anchor="middle">鋁合金滑台底座 (鎖機台時須對角交叉壓緊基準面!)</text>
            <rect x="745" y="102" width="145" height="78" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
            <text x="817" y="145" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">移動滑座 (螺帽)</text>
            <!-- End Support Bearing & Sensor -->
            <rect x="1080" y="96" width="36" height="90" rx="4" fill="#475569"/>
            <rect x="615" y="184" width="28" height="24" rx="3" fill="#eab308" stroke="#ca8a04"/>
            <rect x="1020" y="184" width="28" height="24" rx="3" fill="#eab308" stroke="#ca8a04"/>
            <rect x="795" y="182" width="44" height="12" fill="#0f172a"/>

            <!-- Dial Indicator Probe touching coupling! -->
            <rect x="492" y="20" width="38" height="38" rx="19" fill="#fff" stroke="#dc2626" stroke-width="2.5"/>
            <text x="511" y="44" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">千分錶</text>
            <line x1="511" y1="58" x2="511" y2="108" stroke="#dc2626" stroke-width="2.5"/>
            <polygon points="507,104 515,104 511,110" fill="#dc2626"/>

            <!-- Callout Circles 1 to 8 -->
            <circle cx="66" cy="54" r="14" fill="#0284c7"/><text x="66" y="59" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">①</text>
            <line x1="66" y1="68" x2="66" y2="88" stroke="#0284c7" stroke-width="1.5"/>
            <text x="66" y="34" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">免電池記憶器</text>

            <circle cx="145" cy="54" r="14" fill="#dc2626"/><text x="145" y="59" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">②</text>
            <line x1="145" y1="68" x2="145" y2="82" stroke="#dc2626" stroke-width="1.5"/>
            <text x="145" y="34" fill="#b91c1c" font-size="11" font-weight="bold" text-anchor="middle">24V 電磁煞車</text>

            <circle cx="255" cy="46" r="14" fill="#1e293b"/><text x="255" y="51" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">③</text>
            <line x1="255" y1="60" x2="255" y2="72" stroke="#1e293b" stroke-width="1.5"/>
            <text x="255" y="26" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">馬達定轉子線圈</text>

            <circle cx="385" cy="52" r="14" fill="#0284c7"/><text x="385" y="57" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">④</text>
            <line x1="385" y1="66" x2="385" y2="80" stroke="#0284c7" stroke-width="1.5"/>
            <text x="385" y="32" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">行星齒輪減速箱</text>

            <circle cx="578" cy="54" r="14" fill="#dc2626"/><text x="578" y="59" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">⑤</text>
            <line x1="578" y1="68" x2="540" y2="112" stroke="#dc2626" stroke-width="1.5"/>
            <text x="618" y="34" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">撓性聯軸器對心點</text>

            <circle cx="817" cy="64" r="14" fill="#0369a1"/><text x="817" y="69" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">⑥</text>
            <line x1="817" y1="78" x2="817" y2="102" stroke="#0369a1" stroke-width="1.5"/>
            <text x="817" y="44" fill="#0369a1" font-size="11" font-weight="bold" text-anchor="middle">滑座與內部滾珠螺帽</text>

            <circle cx="965" cy="64" r="14" fill="#475569"/><text x="965" y="69" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">⑦</text>
            <line x1="965" y1="78" x2="965" y2="136" stroke="#475569" stroke-width="1.5"/>
            <text x="965" y="44" fill="#334155" font-size="11" font-weight="bold" text-anchor="middle">螺桿＆兩端軸承座</text>

            <circle cx="1034" cy="258" r="14" fill="#ca8a04"/><text x="1034" y="263" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">⑧</text>
            <line x1="1034" y1="244" x2="1034" y2="208" stroke="#ca8a04" stroke-width="1.5"/>
            <text x="935" y="263" fill="#a16207" font-size="11" font-weight="bold" text-anchor="end">原點 / 極限光電感測器與擋片</text>
          </svg>
        </div>

        <!-- Bottom 2 Columns: Part Breakdown vs Calibration SOP -->
        <div style="display:grid; grid-template-columns: 1.08fr 0.92fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 每個零件在做什麼？（編號 ①～⑧ 白話拆解）</strong><br>
            • <strong>① ABZO 純機械齒輪計數器</strong>：靠小齒輪咬住轉幾圈，<strong>完全免電池</strong>！拔插頭也不忘位置。<br>
            • <strong>② 24V 電磁煞車</strong>：平常沒電靠彈簧夾緊鐵軸；送進足額 24V 才會打開手煞車放行。<br>
            • <strong>③ 定／轉子線圈 ＋ ④ 行星減速機</strong>：把馬達轉速變慢、扭力放大（如 10 倍力量去推重滑台）。<br>
            • <strong>⑤ 爪型撓性聯軸器</strong>：中間夾著紅色塑膠「梅花墊」吸收震動與微誤差，若歪過頭梅花墊會粉碎掉黑屑！<br>
            • <strong>⑥ 滾珠螺帽與滑座 ＋ ⑦ 兩端支撐軸承</strong>：螺桿一頭固定死防前後竄動，另一頭預留微量熱脹空間。<br>
            • <strong>⑧ 原點 / 極限感測擋片</strong>：滑座鐵片插進 U 型光電槽遮光時，告訴電腦「到終點請煞車」。
          </div>
          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#15803d;">🛠️ 現場精度拆裝＆調校 SOP（數據公差必看！）</strong><br>
            1. <strong>聯軸器偏心千分錶調校</strong>：先把馬達底座螺絲「微鬆八分緊」，磁座吸在機台、千分錶 (Dial Indicator) 針頭頂住聯軸器外圓，手轉一圈看跳動<strong>必須 ＜ 0.03 mm（半張影印紙厚）</strong>！對準後對角線分兩次鎖緊螺絲。<br>
            2. <strong>煞車檢查與手動微調</strong>：接線前先量煞車端有 <code>23.8V+</code> 才轉軸；垂直軸改動原點須先重設 <code>ABZO Preset</code> 歸零點。<br>
            3. <strong>減速機背隙與增益調校</strong>：用支援面板或軟體 (MEXE02) 微調電子阻尼與剛性 <code>GAIN</code>；若有高頻鳴叫代表增益過大往下調 1~2 格！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 21: NSK 日本精工（雙線軌＋滾珠螺桿＋Megatorque D.D. 馬達）機械剖面與平行度調校圖
DIAGRAMS.append({
    "name": "fig21-mech-nsk",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 21｜NSK 日本精工機械結構剖面：雙線軌＋滾珠螺桿＆D.D. 直驅轉盤平行鎖附調校</h1>
          <p>看懂固定側雙軸承、預壓鋼珠螺帽、K1 自潤油封與 D.D. 轉盤內部編碼器；學會「主副軌平行度千分錶調校 (＜0.02mm)」與假軸換滑塊</p>
        </div>
        <span class="banner-tag">FIG. 21 NSK 機構與調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <!-- Top: Linear Guide + Ball Screw Cross Section + D.D. Motor -->
        <div style="display:grid; grid-template-columns: 1.35fr 0.85fr; gap:14px;">
          <!-- Left SVG: Master/Slave Rail + Ball Screw -->
          <div style="background:#f8fafc; border:2px solid #2563eb; border-radius:12px; padding:10px 12px;">
            <strong style="font-size:13px; color:#1d4ed8;">左側構造：NSK 線性滑軌（主軌＋副軌）＆ 滾珠螺桿（固定端＋支撐端）</strong>
            <svg viewBox="0 0 670 250" width="100%" style="background:#fff; border:1px solid #bfdbfe; border-radius:8px; margin-top:6px; display:block;">
              <!-- Machined Datum Step -->
              <rect x="20" y="34" width="620" height="22" fill="#cbd5e1" stroke="#64748b"/>
              <text x="330" y="49" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">基準靠肩牆面 (Datum Edge) ➔ 先把「① 主軌 (老大)」緊貼這面從中間向兩邊鎖緊!</text>
              <!-- Master Rail -->
              <rect x="40" y="56" width="580" height="22" fill="#334155"/>
              <rect x="220" y="48" width="105" height="36" rx="4" fill="#0284c7"/>
              <text x="272" y="70" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">主滑塊+K1油封</text>

              <!-- Ball Screw in middle -->
              <rect x="45" y="102" width="48" height="44" rx="4" fill="#dc2626"/>
              <text x="69" y="128" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">固定軸承</text>
              <line x1="93" y1="124" x2="575" y2="124" stroke="#64748b" stroke-width="14"/>
              <rect x="235" y="102" width="82" height="44" rx="6" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
              <text x="276" y="128" fill="#0f172a" font-size="10.5" font-weight="bold" text-anchor="middle">預壓鋼珠螺帽</text>
              <rect x="575" y="104" width="42" height="40" rx="4" fill="#475569"/>
              <text x="596" y="128" fill="#fff" font-size="10" text-anchor="middle">支撐座</text>

              <!-- Slave Rail at bottom with Dial Indicator -->
              <rect x="40" y="176" width="580" height="22" fill="#334155"/>
              <rect x="220" y="168" width="105" height="36" rx="4" fill="#2563eb"/>
              <text x="272" y="190" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">副滑塊 (② 跟班)</text>

              <!-- Bridge with Dial Indicator checking parallel! -->
              <line x1="272" y1="84" x2="272" y2="168" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5"/>
              <rect x="345" y="156" width="155" height="24" rx="12" fill="#fee2e2" stroke="#dc2626"/>
              <text x="422" y="172" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">千分錶沿線跑全程 ＜ 0.02mm</text>

              <!-- Dummy shaft callout -->
              <rect x="42" y="210" width="578" height="30" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
              <text x="331" y="229" fill="#92400e" font-size="11" font-weight="bold" text-anchor="middle">⚠️ 拆裝鐵則：滑塊抽出軌道前一定要先頂入「白色塑膠假軸 (Dummy Shaft)」防止鋼珠散落一地！</text>

              <!-- Numbers 1-4 -->
              <circle cx="140" cy="67" r="11" fill="#fde047"/><text x="140" y="71" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">①</text>
              <circle cx="195" cy="124" r="11" fill="#fde047"/><text x="195" y="128" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">②</text>
              <circle cx="69" cy="160" r="11" fill="#dc2626"/><text x="69" y="164" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">③</text>
              <circle cx="140" cy="187" r="11" fill="#fde047"/><text x="140" y="191" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">④</text>
            </svg>
          </div>

          <!-- Right SVG: D.D. Motor Cutaway -->
          <div style="background:#f8fafc; border:2px solid #0284c7; border-radius:12px; padding:10px 12px;">
            <strong style="font-size:13px; color:#0369a1;">右側構造：Megatorque D.D. 直驅轉盤剖面</strong>
            <svg viewBox="0 0 420 250" width="100%" style="background:#fff; border:1px solid #bae6fd; border-radius:8px; margin-top:6px; display:block;">
              <!-- Base & Cross Roller Bearing -->
              <rect x="30" y="170" width="360" height="32" rx="4" fill="#334155"/>
              <text x="210" y="190" fill="#cbd5e1" font-size="11" font-weight="bold" text-anchor="middle">基座安裝面 (平坦度必須 ＜ 0.02mm!)</text>
              <!-- Outer Stator & Inner Rotor -->
              <rect x="46" y="72" width="54" height="98" fill="#d97706" stroke="#b45309"/>
              <rect x="320" y="72" width="54" height="98" fill="#d97706" stroke="#b45309"/>
              <rect x="106" y="54" width="208" height="116" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
              <text x="210" y="102" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">⑤ 高扭力直驅轉子大盤</text>
              <text x="210" y="122" fill="#e0f2fe" font-size="10.5" text-anchor="middle">零減速箱・零齒輪背隙!</text>
              <!-- Encoder disk inside -->
              <rect x="145" y="136" width="130" height="24" rx="4" fill="#0f172a" stroke="#4ade80"/>
              <text x="210" y="152" fill="#4ade80" font-size="10.5" font-weight="bold" text-anchor="middle">⑥ 圓盤光/磁編碼尺</text>
              <!-- Cross bolt diagram at bottom -->
              <rect x="30" y="210" width="360" height="30" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
              <text x="210" y="229" fill="#1e40af" font-size="10.5" font-weight="bold" text-anchor="middle">🔧 鎖轉盤螺絲：星形對角分 3 段扭力逐步鎖緊，禁止單側鎖死!</text>
            </svg>
          </div>
        </div>

        <!-- Bottom: Part Descriptions + Precision Calibration -->
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大關鍵零件拆解說明</strong><br>
            • <strong>① 主軌 ＋ K1 自潤油封</strong>：線軌有基準面那條當主軌；端蓋黑塊是 <code>K1</code> 含油樹脂，滑過就自動幫鋼珠擦一層薄油膜。<br>
            • <strong>② 預壓滾珠螺帽與迴流管</strong>：內部塞入稍微大千分之幾毫米的鋼珠撐緊消除空轉；外掛鐵管讓鋼珠走到頭繞回循環。<br>
            • <strong>③ 固定端角接觸雙軸承座</strong>：兩顆斜向對頂的軸承鎖死螺桿不准前後滑動；對面「支撐座」單純扶著防晃並留熱脹空間。<br>
            • <strong>④ 副軌（跟班滑軌）</strong> ＋ <strong>⑤ D.D. 無齒輪轉子</strong> ＋ <strong>⑥ 圓盤編碼尺</strong>（一圈切數十萬格超高解析定位）。
          </div>
          <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#1d4ed8;">🛠️ 現場精度調校 SOP（避免夾死與扭曲）</strong><br>
            1. <strong>雙滑軌平行度調校</strong>：主軌緊貼機座靠肩牆面「從中間往兩頭交錯鎖緊」；把千分錶架在主滑塊上、測針頂住副軌側面滑行全長，敲正副軌使跳動 <strong>＜ 0.01~0.02 mm</strong> 後再鎖緊！<br>
            2. <strong>螺桿與軌道同軸度調校</strong>：放鬆固定座螺絲，把滑座移到「最靠近固定座」鎖固定座、移到「最遠端」鎖支撐座，避免遠端歪斜咬死。<br>
            3. <strong>嚴禁混油 ＋ 定期全行程潤滑</strong>：補黃油前先確認舊油顏色與稠化劑（不可混牌）；設定下班前全行程來回 3 趟防紅粉磨耗！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 22: TOYO NANO 東佑達奈米（氣浮空氣軸承平台）機械剖面與氣壓/光學尺調校圖
DIAGRAMS.append({
    "name": "fig22-mech-toyo",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 22｜TOYO NANO（東佑達奈米）機械構造剖面：5μm 空氣軸承氣浮平台與調校</h1>
          <p>透視多孔質石墨塊如何吹出 5 微米空氣墊、無鐵芯線性馬達驅動、三段淨氣濾芯，以及光學尺讀頭間隙 (0.8~1.0mm) 調校</p>
        </div>
        <span class="banner-tag">FIG. 22 東佑達氣浮構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #0d9488; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #99f6e4; border-radius:8px; display:block;">
            <!-- Left: CDA 3-Stage Filter & Pressure Switch -->
            <rect x="20" y="60" width="175" height="165" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
            <text x="107" y="82" fill="#0f766e" font-size="11.5" font-weight="bold" text-anchor="middle">① 三段氣源淨化＋壓力開關</text>
            <rect x="36" y="96" width="38" height="65" rx="4" fill="#cbd5e1" stroke="#475569"/><text x="55" y="132" fill="#0f172a" font-size="9.5" text-anchor="middle">除水</text>
            <rect x="86" y="96" width="38" height="65" rx="4" fill="#bae6fd" stroke="#0284c7"/><text x="105" y="132" fill="#0f172a" font-size="9.5" text-anchor="middle">0.01μ</text>
            <rect x="136" y="96" width="38" height="65" rx="4" fill="#e2e8f0" stroke="#334155"/><text x="155" y="132" fill="#0f172a" font-size="9.5" text-anchor="middle">除味</text>
            <rect x="36" y="176" width="138" height="36" rx="6" fill="#0f172a"/>
            <text x="105" y="198" fill="#4ade80" font-size="11" font-weight="bold" text-anchor="middle">調壓穩在 0.50 MPa</text>
            <!-- Air pipe to carriage -->
            <path d="M 195 140 L 290 140 L 290 95 L 355 95" fill="none" stroke="#38bdf8" stroke-width="5"/>
            <text x="205" y="128" fill="#0284c7" font-size="10.2" font-weight="bold">乾燥潔淨氣 (CDA)</text>

            <!-- Granite Base -->
            <rect x="260" y="195" width="530" height="58" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <text x="525" y="230" fill="#e2e8f0" font-size="12.5" font-weight="bold" text-anchor="middle">② 精密研磨花崗岩基座 (平直度達 1μm，禁止刮傷!)</text>

            <!-- 5um Air Gap Glow -->
            <rect x="355" y="180" width="380" height="14" fill="#bae6fd"/>
            <text x="545" y="191" fill="#0369a1" font-size="10.2" font-weight="bold" text-anchor="middle">④ 5 微米空氣浮動層 (Air Gap — 絕不能沒氣硬推!)</text>

            <!-- Porous Graphite Pads -->
            <rect x="375" y="156" width="120" height="24" rx="2" fill="#0f172a"/>
            <text x="435" y="172" fill="#fde047" font-size="10.5" font-weight="bold" text-anchor="middle">③ 多孔石墨墊</text>
            <rect x="590" y="156" width="120" height="24" rx="2" fill="#0f172a"/>
            <text x="650" y="172" fill="#fde047" font-size="10.5" font-weight="bold" text-anchor="middle">③ 多孔石墨墊</text>

            <!-- Stage Top Table -->
            <rect x="345" y="82" width="400" height="74" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
            <text x="545" y="114" fill="#fff" font-size="13.5" font-weight="bold" text-anchor="middle">氣浮滑動載台 (完全零接觸浮在空中!)</text>
            <!-- Coreless Linear Motor Coil -->
            <rect x="450" y="126" width="190" height="24" rx="4" fill="#d97706"/>
            <text x="545" y="142" fill="#fff" font-size="10.8" font-weight="bold" text-anchor="middle">⑤ 無鐵芯線性馬達動子線圈 (無吸力)</text>

            <!-- Glass Linear Scale & Readhead -->
            <rect x="815" y="68" width="335" height="184" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="982" y="92" fill="#1d4ed8" font-size="12" font-weight="bold" text-anchor="middle">⑥ 玻璃光學尺條與讀頭調校特寫</text>
            <rect x="845" y="114" width="275" height="16" fill="#bfdbfe" stroke="#3b82f6"/>
            <text x="982" y="126" fill="#1e3a8a" font-size="10" font-weight="bold" text-anchor="middle">透明玻璃刻度尺條 (用純無水酒精擦拭)</text>
            <!-- Spacer Gap 0.8~1.0mm -->
            <text x="982" y="146" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">↕ 厚薄規調精確間隙 0.8 ~ 1.0 mm</text>
            <rect x="920" y="154" width="125" height="44" rx="5" fill="#1e293b"/>
            <circle cx="945" cy="176" r="8" fill="#4ade80"/>
            <text x="992" y="180" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">讀頭 (亮綠燈)</text>
            <text x="982" y="222" fill="#334155" font-size="10.5" text-anchor="middle">紅燈/閃燈 ＝ 歪斜角度過大或沾到油氣霧</text>
            <text x="982" y="238" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">微調讀頭偏擺螺絲直到底亮穩綠燈!</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大零件白話詳解</strong><br>
            • <strong>① 三段淨氣與壓力開關</strong>：氣壓只要掉下 <code>0.45 MPa</code> 立刻切斷馬達電源，保護石頭不刮傷。<br>
            • <strong>② 花崗岩基座</strong>：天然石材熱脹冷縮極小，磨成奈米級平面軌道。<br>
            • <strong>③ 多孔質石墨塊 ＋ ④ 5μm 氣膜</strong>：空氣透過石墨無數微細小孔均勻噴出，托起整個平台 zero 接觸。<br>
            • <strong>⑤ 無鐵芯線性馬達</strong>：線圈裡面不放鐵芯，移動時完全沒有磁鐵吸附頓挫感，速度超平滑。<br>
            • <strong>⑥ 玻璃光學尺＋讀頭</strong>：像奈米級條碼掃描器，每一奈米位移都能回報給控制器。
          </div>
          <div style="background:#f0fdfa; border:2px solid #0d9488; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f766e;">🛠️ 氣浮平台精準調校 SOP</strong><br>
            1. <strong>氣壓調校</strong>：先開進氣閥把調壓閥鎖在原廠指定 <strong>0.50 MPa</strong>；手輕推滑台應像冰塊一樣「吹口氣就飄走」。若某邊感覺偏沉，代表該石墨塊氣孔堵住或分流閥沒平衡！<br>
            2. <strong>光學尺讀頭調校</strong>：塞入塑膠專用「<code>0.8~1.0 mm</code> 厚薄規墊片」決定上下高度，推拉全長確認讀頭 LED <strong>全程綠燈不閃橘／紅</strong>（進階可用示波器看兩組訊號呈正圓 <code>Lissajous</code> 圖）。<br>
            3. <strong>伺服剛性調校</strong>：因氣浮零摩擦力，增益 (Gain) 調太高會在原地「高頻自激蜂鳴」，微調速度環與濾波器讓停位誤差收斂在 <code>±1 count</code>。
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 23: SURUGA SEIKI 駿河精機（交叉滾柱光學微調滑台）機械剖面與滾輪架/預壓調校圖
DIAGRAMS.append({
    "name": "fig23-mech-suruga",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 23｜駿河精機 (SURUGA SEIKI) 機械構造：交叉滾柱導軌、預壓螺絲與 Cage Creep 調校</h1>
          <p>解構微型光學滑台的「90° 交錯滾柱」、消除空轉的拉簧、側面預壓止付螺絲，以及經典故障「滾輪架歪斜頂死」歸位調校手順</p>
        </div>
        <span class="banner-tag">FIG. 23 駿河精機構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #7c3aed; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #ddd6fe; border-radius:8px; display:block;">
            <!-- Left: Top Stage Cross Section View (End-On Crossed Rollers) -->
            <rect x="24" y="24" width="380" height="232" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
            <text x="214" y="48" fill="#6d28d9" font-size="12" font-weight="bold" text-anchor="middle">正視剖面：交叉滾柱 (Crossed Rollers) 與預壓調校</text>
            <!-- Fixed Base U-shape -->
            <polygon points="65,120 115,120 115,195 315,195 315,120 365,120 365,230 65,230" fill="#334155"/>
            <text x="215" y="218" fill="#cbd5e1" font-size="11" font-weight="bold" text-anchor="middle">① 固定底座 V 型精密磨削槽</text>
            <!-- Moving Table inside -->
            <rect x="135" y="88" width="160" height="84" rx="4" fill="#0284c7"/>
            <text x="215" y="134" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">② 活動載台塊</text>
            <!-- Crossed Rollers + Preload Screws -->
            <circle cx="125" cy="148" r="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>
            <circle cx="305" cy="148" r="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>
            <!-- Side Preload Set Screws! -->
            <rect x="36" y="138" width="30" height="16" fill="#dc2626"/>
            <text x="98" y="76" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">③ 側面「預壓止付螺絲」</text>
            <line x1="88" y1="82" x2="54" y2="138" stroke="#dc2626" stroke-width="1.5"/>
            <text x="315" y="76" fill="#6d28d9" font-size="10.5" font-weight="bold" text-anchor="middle">④ 90°交錯小滾柱</text>
            <line x1="305" y1="82" x2="305" y2="138" stroke="#6d28d9" stroke-width="1.5"/>

            <!-- Right: Side Drive View (Micrometer/5-Phase Stepper + Roller Cage + U-Photo Sensor) -->
            <rect x="424" y="24" width="732" height="232" rx="8" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
            <text x="790" y="48" fill="#0369a1" font-size="12" font-weight="bold" text-anchor="middle">側面縱剖面：滾輪架漂移 (Cage Creep) ＋ 消隙拉簧 ＋ 五相馬達／U型光電</text>
            <!-- 5-Phase Stepper or Micrometer -->
            <rect x="448" y="88" width="125" height="90" rx="6" fill="#1e293b"/>
            <text x="510" y="128" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">⑤ 五相步進馬達</text>
            <text x="510" y="148" fill="#93c5fd" font-size="10" text-anchor="middle">(或手動精密測微頭)</text>
            <!-- Fine pitch screw pushing carriage -->
            <line x1="573" y1="133" x2="660" y2="133" stroke="#64748b" stroke-width="10"/>
            <!-- Return Spring pulling carriage back against screw! -->
            <path d="M 660 112 L 620 112" stroke="#eab308" stroke-width="4" stroke-dasharray="4"/>
            <rect x="660" y="82" width="225" height="72" rx="6" fill="#0284c7"/>
            <text x="772" y="122" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">滑動工作台面</text>
            <!-- Roller Cage underneath -->
            <rect x="640" y="160" width="275" height="24" rx="4" fill="#fef3c7" stroke="#dc2626" stroke-width="2"/>
            <circle cx="670" cy="172" r="6" fill="#475569"/><circle cx="715" cy="172" r="6" fill="#475569"/>
            <circle cx="760" cy="172" r="6" fill="#475569"/><circle cx="805" cy="172" r="6" fill="#475569"/>
            <circle cx="850" cy="172" r="6" fill="#475569"/><circle cx="890" cy="172" r="6" fill="#475569"/>
            <text x="777" y="204" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">⑥ 塑膠滾輪保持架 (垂直裝或急停太猛會整排滑歪頂死盡頭 = Cage Creep!)</text>
            <!-- U Photo Sensor -->
            <rect x="975" y="112" width="44" height="58" rx="4" fill="#0f172a"/>
            <rect x="988" y="124" width="18" height="28" fill="#fff"/>
            <rect x="885" y="135" width="112" height="8" fill="#ef4444"/>
            <text x="1030" y="96" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">⑦ U型光電開關與遮光鐵片</text>
            <text x="1030" y="204" fill="#334155" font-size="10.5" text-anchor="middle">留足夠減速空間防撞牆!</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 七大零件功能拆解</strong><br>
            • <strong>① 固定底座 V 型槽 ＋ ② 活動台</strong>：夾住中間滾柱保持直線移動不偏斜。<br>
            • <strong>③ 側面預壓止付螺絲</strong>：往裡頂住滑軌消除間隙；調太緊卡死、調太鬆手推會晃！<br>
            • <strong>④ 90° 交錯排列小滾柱 ＋ ⑥ 滾輪保持架</strong>：相鄰兩顆呈十字交錯排列，可同時承受上下左右重壓。<br>
            • <strong>⑤ 五相微步進馬達 / 測微頭</strong>：每顆脈波只動 <code>0.5~2μm</code>；旁邊配消隙拉簧隨時拉緊螺帽消除倒退間隙。<br>
            • <strong>⑦ U 型光電遮光片</strong>：走到原點切斷槽內紅外光就回報「歸零」。
          </div>
          <div style="background:#f5f3ff; border:2px solid #7c3aed; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#6d28d9;">🛠️ 現場調校 SOP（解決頂死與回程搖晃）</strong><br>
            1. <strong>滾輪架偏移 (Cage Creep) 復位調校</strong>：滑台沒到底卻突然像撞鐵板硬頂死？拆下外蓋微鬆極限擋塊，<strong>斷電用手把台面推到兩端極限來回滑動 3 趟</strong>，把歪掉的保持架推回正中，並在控制器把「加減速時間」拉長一倍！<br>
            2. <strong>預壓螺絲微調法</strong>：拿小型扭力六角起子，把側邊止付螺絲全退鬆半圈後，依序「從中間向兩側輕輕旋緊」，手推感覺<strong>無搖晃且單指可順滑推進</strong>即立刻鎖緊防鬆螺帽。<br>
            3. <strong>底座鎖附平整</strong>：裝上桌面如發現某區段突緊，底座下墊 <code>0.02mm</code> 銅箔紙墊平，不可硬鎖把鋁底座拉彎！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 24: THK PRECISION（壓電陶瓷致動器＋柔性鉸鏈微動台）機械剖面與零側力調校圖
DIAGRAMS.append({
    "name": "fig24-mech-thk",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 24｜THK PRECISION 機械構造剖面：壓電陶瓷 (PZT)＋柔性鉸鏈平台＆雙扳手零側力調校</h1>
          <p>看懂沒有馬達沒有齒輪、靠數百片陶瓷通電長高的極微結構；掌握「雙扳手抗扭法」、「＜55% RH 防潮」與電容表檢驗秘訣</p>
        </div>
        <span class="banner-tag">FIG. 24 THK 壓電構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #eab308; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #fde68a; border-radius:8px; display:block;">
            <!-- Outer Aluminum Frame with Flexure Hinges -->
            <rect x="45" y="45" width="650" height="190" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>
            <text x="150" y="218" fill="#334155" font-size="11.5" font-weight="bold">① 一體線切割鋁合金彈性導片外框 (沒有滑軌沒有鋼珠!)</text>
            <!-- Flexure cut-outs (Neck hinges!) -->
            <circle cx="135" cy="95" r="14" fill="#fff" stroke="#64748b"/>
            <circle cx="135" cy="175" r="14" fill="#fff" stroke="#64748b"/>
            <circle cx="570" cy="95" r="14" fill="#fff" stroke="#64748b"/>
            <circle cx="570" cy="175" r="14" fill="#fff" stroke="#64748b"/>
            <text x="135" y="138" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">② 柔性鉸鏈</text>

            <!-- Moving Center Stage -->
            <rect x="440" y="68" width="105" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
            <text x="492" y="130" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">③ 活動載台</text>
            <text x="492" y="148" fill="#e0f2fe" font-size="10.5" text-anchor="middle">(靠彈性微彎伸出)</text>

            <!-- Stacked PZT Ceramic inside -->
            <rect x="200" y="106" width="195" height="60" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
            <line x1="220" y1="106" x2="220" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="240" y1="106" x2="240" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="260" y1="106" x2="260" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="280" y1="106" x2="280" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="300" y1="106" x2="300" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="320" y1="106" x2="320" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="340" y1="106" x2="340" y2="166" stroke="#b45309" stroke-width="2"/>
            <line x1="360" y1="106" x2="360" y2="166" stroke="#b45309" stroke-width="2"/>
            <text x="297" y="96" fill="#92400e" font-size="11.5" font-weight="bold" text-anchor="middle">④ 堆疊式壓電陶瓷片 (通 0~150V 就長高!)</text>
            <!-- Ball tip -->
            <circle cx="418" cy="136" r="14" fill="#475569"/>
            <text x="398" y="198" fill="#475569" font-size="10.5" font-weight="bold" text-anchor="middle">⑤ 傳力鋼珠</text>

            <!-- Strain gauge sensor -->
            <rect x="245" y="182" width="110" height="22" rx="3" fill="#16a34a"/>
            <text x="300" y="197" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">⑥ 應變規位置感測器</text>

            <!-- Right Box: Double Wrench Calibration Illustration -->
            <rect x="720" y="26" width="435" height="228" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="937" y="52" fill="#dc2626" font-size="13" font-weight="bold" text-anchor="middle">🔧 現場鎖附調校保命鐵則：雙扳手抗扭法！</text>
            <rect x="742" y="70" width="390" height="86" rx="6" fill="#fff" stroke="#fecaca"/>
            <text x="937" y="92" fill="#0f172a" font-size="11.5" font-weight="bold" text-anchor="middle">壓電陶瓷只耐「直直往下壓」，最怕「水平旋轉掰力」！</text>
            <text x="937" y="114" fill="#334155" font-size="11" text-anchor="middle">✓ 左手必須用「另一支固定扳手」緊緊夾住活動載台側面不讓它動</text>
            <text x="937" y="133" fill="#334155" font-size="11" text-anchor="middle">✓ 右手才去轉鎖鏡頭或轉接頭！單手硬轉扭力一傳進去馬上脆裂！</text>
            <text x="937" y="150" fill="#dc2626" font-size="10.5" font-weight="bold" text-anchor="middle">🚨 嚴禁用 500V/1000V 傳統高阻搖表電它！改用三用電表「電容檔 ┤├」檢查</text>
            <rect x="742" y="168" width="390" height="72" rx="6" fill="#ecfdf5" stroke="#16a34a"/>
            <text x="937" y="190" fill="#15803d" font-size="11.5" font-weight="bold" text-anchor="middle">📊 電氣閉迴路 PID 調校與防潮要求</text>
            <text x="937" y="210" fill="#166534" font-size="10.8" text-anchor="middle">• 濕度必須 ＜ 55% RH (或通乾燥氮氣吹掃，防 150V 表面銀電極電遷移短路)</text>
            <text x="937" y="229" fill="#166534" font-size="10.8" text-anchor="middle">• 用示波器看階躍響應調「Notch Filter 凹口濾波器」壓掉機械共振峰！</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大無磨損核心零件拆解</strong><br>
            • <strong>① 鋁合金外框 ＋ ② 柔性鉸鏈</strong>：整塊實心金屬線切割出細薄彎曲脖子，靠彈性微彎伸出 <code>10~100μm</code>，永遠免上油！<br>
            • <strong>③ 活動載台 ＋ ⑤ 傳力鋼珠點</strong>：中間放一顆小圓珠當關節，讓陶瓷只吃純軸向推力不吃歪斜扭力。<br>
            • <strong>④ 堆疊式壓電陶瓷 (PZT)</strong>：幾百層極薄陶瓷黏成柱狀，給 <code>0~150V</code> 直流電就微秒級長高，反應超快。<br>
            • <strong>⑥ 應變規 / 電容回授感測器</strong>：彌補陶瓷本身「磁滯誤差」，閉迴路控制準度衝到奈米級。
          </div>
          <div style="background:#fffbeb; border:2px solid #d97706; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#b45309;">🛠️ 拆裝檢修與閉迴路調校 SOP</strong><br>
            1. <strong>零側向扭力拆裝調校</strong>：安裝或拆卸物鏡前一定要<strong>「雙扳手對夾」</strong>固定活動台再轉螺紋；載重重心需落在台面正中心。<br>
            2. <strong>電容值健檢法 (替代高阻表)</strong>：正常陶瓷就像一顆大電容（例如 <code>2.0 μF</code>）。關電拔頭後拿三用電表電容檔量測，若容量暴跌一半剩 <code>0.8 μF</code> 即代表陶瓷裡面裂掉！<br>
            3. <strong>放大器閉迴路調校</strong>：換上不同重量的鏡頭時，利用示波器看方波階躍反應，微調放大器 <code>P/I</code> 增益與 <code>Notch Filter</code> 避免鏡頭震鈴過沖。
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 25: KURASHIKI KAKO 倉敷化工（主動式＋被動式空氣彈簧除振台）機械剖面與水平震動調校圖
DIAGRAMS.append({
    "name": "fig25-mech-kurashiki",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 25｜倉敷化工 (KURASHIKI KAKO) 除振桌剖面：空氣彈簧、水平閥與 Auto-Tuning</h1>
          <p>透視蜂巢桌面、橡膠空氣彈簧、輔助儲氣筒、紅色運輸鎖緊螺絲與音圈主動抵消馬達；學會「水平閥調平 (＜0.1mm/m)」與重心改變校正</p>
        </div>
        <span class="banner-tag">FIG. 25 倉敷除振構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #16a34a; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #bbf7d0; border-radius:8px; display:block;">
            <!-- Honeycomb Steel Tabletop -->
            <rect x="65" y="42" width="760" height="54" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
            <text x="445" y="74" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">① 高剛性鋼製蜂巢阻尼台面 (Honeycomb Top — 必須擺設設備居中且保持水平!)</text>

            <!-- Shipping Bolt WARNING! -->
            <rect x="78" y="30" width="22" height="165" rx="3" fill="#dc2626"/>
            <text x="90" y="218" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">⑥ 紅色運輸鎖固螺栓</text>
            <text x="90" y="234" fill="#b91c1c" font-size="10" font-weight="bold" text-anchor="middle">(裝機必拆! 否則無防震)</text>

            <!-- Air Springs + Surge Tank -->
            <ellipse cx="265" cy="134" rx="56" ry="34" fill="#0f172a" stroke="#475569" stroke-width="3"/>
            <text x="265" y="139" fill="#fde047" font-size="11.5" font-weight="bold" text-anchor="middle">② 橡膠空氣彈簧</text>
            <rect x="215" y="176" width="100" height="44" rx="8" fill="#334155"/>
            <text x="265" y="202" fill="#cbd5e1" font-size="10.5" font-weight="bold" text-anchor="middle">③ 輔助儲氣筒</text>
            <line x1="265" y1="168" x2="265" y2="176" stroke="#38bdf8" stroke-width="6"/>

            <!-- Leveling Valve -->
            <rect x="405" y="114" width="128" height="48" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
            <text x="469" y="135" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">④ 機械水平高度閥</text>
            <text x="469" y="152" fill="#334155" font-size="9.5" text-anchor="middle">(像馬桶浮球自動充放氣)</text>
            <line x1="469" y1="96" x2="469" y2="114" stroke="#2563eb" stroke-width="4"/>

            <!-- Active Vibration Sensor & Voice Coil Actuator -->
            <rect x="615" y="102" width="150" height="72" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.5"/>
            <text x="690" y="128" fill="#15803d" font-size="11" font-weight="bold" text-anchor="middle">⑤ 震動感測器＋</text>
            <text x="690" y="146" fill="#15803d" font-size="11" font-weight="bold" text-anchor="middle">主動音圈推力馬達</text>
            <text x="690" y="164" fill="#166534" font-size="9.5" text-anchor="middle">(即時反向推力消震!)</text>

            <!-- Floor Frame -->
            <rect x="65" y="242" width="760" height="22" rx="4" fill="#64748b"/>
            <text x="445" y="257" fill="#fff" font-size="10.5" font-weight="bold" text-anchor="middle">地面固定腳座架 (承受建築物與樓下傳來的地板震動)</text>

            <!-- Right Panel: Calibration Gauge / Auto-Tuning -->
            <rect x="855" y="26" width="305" height="238" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
            <text x="1007" y="52" fill="#15803d" font-size="13" font-weight="bold" text-anchor="middle">📐 裝機水平＆主動防震調校要領</text>
            <rect x="875" y="68" width="265" height="84" rx="6" fill="#fff" stroke="#bbf7d0"/>
            <text x="1007" y="88" fill="#0f172a" font-size="11.2" font-weight="bold" text-anchor="middle">1. 四角氣墊水平高度調校 (誤差＜0.1mm/m)</text>
            <text x="1007" y="108" fill="#334155" font-size="10.3" text-anchor="middle">放高精度氣泡水平儀在桌面，順逆轉動各腳</text>
            <text x="1007" y="125" fill="#334155" font-size="10.3" text-anchor="middle">④ 水平閥感測推桿高度，調平後鎖緊防鬆螺帽!</text>
            <text x="1007" y="143" fill="#0284c7" font-size="10" font-weight="bold" text-anchor="middle">建議氣源壓力：0.4 ~ 0.6 MPa 乾燥空氣</text>

            <rect x="875" y="164" width="265" height="86" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="1007" y="185" fill="#b45309" font-size="11.5" font-weight="bold" text-anchor="middle">2. 變更桌載必按「Auto-Tuning」!</text>
            <text x="1007" y="205" fill="#78350f" font-size="10.3" text-anchor="middle">每次搬上或撤除設備，控制箱必須按</text>
            <text x="1007" y="222" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">Auto-Tuning 重新辨識桌子總重量!</text>
            <text x="1007" y="240" fill="#78350f" font-size="10" text-anchor="middle">狂抖故障抓兇：先關主動電切被動模式檢查!</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大防震結構零件說明</strong><br>
            • <strong>① 蜂巢鋼製桌面</strong>：中間是蜂巢六角支架，超硬極輕能防止桌板本身像大鼓一樣共振。<br>
            • <strong>② 橡膠空氣彈簧 ＋ ③ 輔助儲氣筒</strong>：靠內部大儲氣筒增加空氣緩衝體積，讓除振能力低到 <code>1~2 Hz</code>。<br>
            • <strong>④ 機械水平高度閥</strong>：桌上多放東西沉下去就自動補氣浮起、搬走就自動排氣降回原高。<br>
            • <strong>⑤ 震動感測器＋音圈推力器</strong>：主動抗噪耳機核心！偵測微震後瞬間反推抵消。<br>
            • <strong>⑥ 紅色運輸固定螺絲</strong>：運送時怕氣球被甩壞鎖緊的螺絲，現場裝好機一定要拆下來！
          </div>
          <div style="background:#ecfdf5; border:2px solid #16a34a; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#15803d;">🛠️ 現場水平＆呼吸晃動調校 SOP</strong><br>
            1. <strong>拆除運輸鎖＋檢查過濾器排水</strong>：拆光四角落紅色螺絲，把空壓機調壓閥調至 <code>0.5 MPa</code>，確定桌面浮起離開下框 <code>3~5 mm</code>。<br>
            2. <strong>水平高度閥調校</strong>：微鬆水平閥感測桿鎖緊螺帽，看著氣泡水平儀慢慢轉動調整桿把桌面向前後左右校正到 <strong>&lt; 0.1 mm/m</strong>。<br>
            3. <strong>主動控制箱 Auto-Tuning 與止振抓漏</strong>：重物定位後按 <code>Auto-Tuning</code>（約 30 秒完成）；若桌上不開電也上下呼吸 (Hunting)，清洗換掉被油水卡住的水平小氣閥！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 26: SONIC CORPORATION（外夾式超音波流量計＆ 3D 風速計）結構原理與安裝距離調校圖
DIAGRAMS.append({
    "name": "fig26-mech-sonic",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 26｜SONIC CORPORATION 結構圖：外夾式超音波流量計 ＆ 3D 風速計安裝距離調校</h1>
          <p>透視管外「V 型 / Z 型反射音波路徑」、白色矽脂耦合劑排氣密貼、上游 10D / 下游 5D 直管距，以及 3D 風速計零點罩袋校準法</p>
        </div>
        <span class="banner-tag">FIG. 26 SONIC 結構調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #0284c7; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #bae6fd; border-radius:8px; display:block;">
            <!-- Left: Clamp-On Liquid Flowmeter Pipe Diagram -->
            <rect x="20" y="20" width="760" height="240" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
            <text x="400" y="44" fill="#0369a1" font-size="12.5" font-weight="bold" text-anchor="middle">外夾式超音波流量計結構：V 法貼裝與直管段要求 (不碰藥水、不切斷管路!)</text>
            <!-- Pipe walls -->
            <line x1="45" y1="120" x2="755" y2="120" stroke="#334155" stroke-width="8"/>
            <line x1="45" y1="205" x2="755" y2="205" stroke="#334155" stroke-width="8"/>
            <rect x="45" y="124" width="710" height="77" fill="#e0f2fe"/>
            <text x="120" y="166" fill="#0284c7" font-size="12" font-weight="bold">水流方向 ➔➔ (必滿管!)</text>

            <!-- Clamp-On Mounting Rail & Transducers -->
            <rect x="290" y="88" width="290" height="14" rx="3" fill="#94a3b8"/>
            <rect x="315" y="96" width="58" height="22" rx="3" fill="#0f172a"/>
            <text x="344" y="111" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">① 上游探頭</text>
            <rect x="495" y="96" width="58" height="22" rx="3" fill="#0f172a"/>
            <text x="524" y="111" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">② 下游探頭</text>
            <!-- White Silicone Grease Layer -->
            <rect x="318" y="116" width="52" height="5" fill="#fef08a"/>
            <rect x="498" y="116" width="52" height="5" fill="#fef08a"/>
            <!-- V-shape Sound Wave bounce! -->
            <path d="M 344 121 L 434 201 L 524 121" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6"/>
            <text x="434" y="76" fill="#dc2626" font-size="11.5" font-weight="bold" text-anchor="middle">📏 L 距離照主機輸入管徑後精算刻度調整鎖緊!</text>
            <text x="434" y="188" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">③ V型反射音波路徑 + 白色矽脂擠出空氣!</text>

            <!-- Upstream 10D / Downstream 5D labels -->
            <line x1="65" y1="230" x2="310" y2="230" stroke="#16a34a" stroke-width="2.5"/>
            <text x="187" y="248" fill="#15803d" font-size="11" font-weight="bold" text-anchor="middle">④ 上游直管 ≧ 10 × 管徑 (10D 遠離彎頭!)</text>
            <line x1="560" y1="230" x2="740" y2="230" stroke="#16a34a" stroke-width="2.5"/>
            <text x="650" y="248" fill="#15803d" font-size="11" font-weight="bold" text-anchor="middle">下游直管 ≧ 5D</text>

            <!-- Right: 3D Ultrasonic Anemometer -->
            <rect x="800" y="20" width="360" height="240" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
            <text x="980" y="44" fill="#15803d" font-size="12" font-weight="bold" text-anchor="middle">⑤ 3D 超音波風速計探頭支架調校</text>
            <!-- 3-Axis probe arm sketch -->
            <line x1="980" y1="190" x2="980" y2="95" stroke="#475569" stroke-width="7"/>
            <line x1="910" y1="130" x2="1050" y2="100" stroke="#0f172a" stroke-width="3"/>
            <line x1="910" y1="100" x2="1050" y2="130" stroke="#0f172a" stroke-width="3"/>
            <circle cx="910" cy="100" r="8" fill="#ef4444"/><circle cx="1050" cy="130" r="8" fill="#ef4444"/>
            <circle cx="910" cy="130" r="8" fill="#0284c7"/><circle cx="1050" cy="100" r="8" fill="#0284c7"/>
            <!-- Bag test note -->
            <rect x="820" y="198" width="320" height="50" rx="6" fill="#fff" stroke="#16a34a"/>
            <text x="980" y="218" fill="#dc2626" font-size="10.8" font-weight="bold" text-anchor="middle">🛍️ 現場零點校準絕招：無風塑膠袋罩住探頭!</text>
            <text x="980" y="237" fill="#334155" font-size="10.2" text-anchor="middle">應顯示 0.00 m/s；若仍有假風速＝支架被擦撞歪了 0.5mm!</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大檢測構造零件說明</strong><br>
            • <strong>①② 上下游收發探頭與不鏽鋼軌道尺</strong>：內部裝壓電發聲晶片斜射進管壁，靠夾具刻度固定兩探頭精確距離。<br>
            • <strong>③ 白色超音波矽脂耦合劑</strong>：填滿探頭跟塑膠/鐵管表面微小凹凸隙縫，把「阻擋音波的空氣」完全趕跑！<br>
            • <strong>④ 上游 10D / 下游 5D 滿管段</strong>：水流剛轉過彎頭會打轉產生亂流誤差，一定要挑筆直滿水管段安裝。<br>
            • <strong>⑤ 3D 風速計正交支架 ＋ ⑥ 訊號轉換箱</strong>：將時間差 <code>Δt</code> 轉換為 <code>4-20mA</code> 或 <code>RS-485</code> 給電腦監控。
          </div>
          <div style="background:#f0f9ff; border:2px solid #0284c7; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0369a1;">🛠️ 現場安裝計算與訊號調校 SOP</strong><br>
            1. <strong>精算貼裝間距 (Mounting Spacing)</strong>：拿捲尺量真實外徑周長、選正確管材質（PVC / SUS / PTFE）與液體種類輸入主機，主機會直接算出<strong>兩顆探頭應相距幾毫米 (mm)</strong>，對準軌道刻度鎖緊。<br>
            2. <strong>V 法 vs Z 法挑選</strong>：管徑小或純淨水用 <strong>V 法</strong>（同側來回反射路長更準）；大管徑或混濁液改對夾 <strong>Z 法</strong>（直接穿透訊號最強）。<br>
            3. <strong>進畫面看『Signal 強度 / 品質』</strong>：調微移距離讓訊號強度最大化 (＞70%) 後塗足矽脂鎖定；3D 風速計每年罩袋確認 <code>Zero Calibration</code>！
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 27: ABB（ACS580 / ACS880 工業變頻器）內部結構剖面與馬達 ID Run 調校圖
DIAGRAMS.append({
    "name": "fig27-mech-abb",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 27｜ABB 工業變頻器內部結構剖面：動力流層次、風道散熱與馬達 ID Run 自學習調校</h1>
          <p>拆開外殼看懂前段整流橋、緩衝電阻、蓄水大電容、IGBT 開關、底部快拆風扇風道，以及調校核心「輸入馬達銘牌 + ID Run」</p>
        </div>
        <span class="banner-tag">FIG. 27 ABB 內部構造調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #dc2626; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #fecaca; border-radius:8px; display:block;">
            <!-- Outer VFD Chassis + Top/Bottom 15cm Clearance! -->
            <rect x="45" y="18" width="665" height="245" rx="10" fill="#f1f5f9" stroke="#334155" stroke-width="2.5"/>
            <text x="377" y="38" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">⬆️ 上方與下方至少留 10~15 cm 垂直散熱空間 (絕對不可橫躺安裝!)</text>

            <!-- Control Panel & I/O -->
            <rect x="65" y="52" width="160" height="82" rx="6" fill="#0f172a"/>
            <text x="145" y="84" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">① 中文協助控制面板</text>
            <text x="145" y="106" fill="#38bdf8" font-size="10" text-anchor="middle">設參數 + 執行 ID Run</text>
            <text x="145" y="122" fill="#94a3b8" font-size="9.5" text-anchor="middle">&amp; I/O 控制端子排</text>

            <!-- Power Flow: Rectifier + Pre-charge -> DC Capacitors -> IGBT -->
            <rect x="242" y="52" width="135" height="82" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
            <text x="309" y="82" fill="#b91c1c" font-size="11" font-weight="bold" text-anchor="middle">② 整流二極體橋</text>
            <text x="309" y="102" fill="#7f1d1d" font-size="10" text-anchor="middle">＋緩衝充電電阻</text>
            <text x="309" y="120" fill="#dc2626" font-size="9.5" text-anchor="middle">(勿狂切開關電源!)</text>

            <rect x="392" y="52" width="135" height="82" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
            <text x="459" y="82" fill="#92400e" font-size="11" font-weight="bold" text-anchor="middle">③ 直流大電容排</text>
            <text x="459" y="102" fill="#78350f" font-size="10" text-anchor="middle">(蓄水穩壓 DC Bus)</text>
            <text x="459" y="120" fill="#dc2626" font-size="9.5" text-anchor="middle">(斷電等5分才不電人)</text>

            <rect x="542" y="52" width="148" height="82" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
            <text x="616" y="82" fill="#1e40af" font-size="11" font-weight="bold" text-anchor="middle">④ IGBT 開關模組</text>
            <text x="616" y="102" fill="#1e3a8a" font-size="10" text-anchor="middle">切出 10~60Hz 電波</text>
            <text x="616" y="120" fill="#2563eb" font-size="9.5" text-anchor="middle">緊貼後方大型鋁散熱鰭片</text>

            <!-- Bottom Terminals & Quick-Detach Fan -->
            <rect x="65" y="148" width="462" height="58" rx="6" fill="#1e293b"/>
            <text x="296" y="172" fill="#fde047" font-size="11.5" font-weight="bold" text-anchor="middle">⑥ 底部動力端子排：輸入 [L1/L2/L3] ｜ 外接煞車電阻 [BRK+/-] ｜ 輸出馬達 [U/V/W]</text>
            <text x="296" y="192" fill="#cbd5e1" font-size="10" text-anchor="middle">⚠️ U/V/W 請用遮蔽線且「整圈 360° 壓緊接地線夾」擋高頻干擾，每年定期重鎖防止螺絲鬆動燒融!</text>

            <rect x="542" y="148" width="148" height="58" rx="6" fill="#16a34a"/>
            <text x="616" y="174" fill="#fff" font-size="11.5" font-weight="bold" text-anchor="middle">⑤ 底部快拆風扇</text>
            <text x="616" y="192" fill="#dcfce7" font-size="9.8" text-anchor="middle">(第 1 名易積灰跳 OH!)</text>

            <text x="377" y="238" fill="#475569" font-size="11" font-weight="bold" text-anchor="middle">💨 下吹上排散熱風道：冷空氣從底部風扇吸入 ➔ 吹過後方鋁鰭片帶走 IGBT 高熱</text>

            <!-- Right Box: ABB ID Run Calibration -->
            <rect x="730" y="18" width="430" height="245" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
            <text x="945" y="45" fill="#dc2626" font-size="13" font-weight="bold" text-anchor="middle">⚡ ABB 變頻器精準調校核心：ID Run 自學習!</text>
            <rect x="748" y="60" width="394" height="104" rx="6" fill="#fff" stroke="#fecaca"/>
            <text x="945" y="82" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">為什麼光接好線馬達轉起來還會抖或低速沒力？</text>
            <text x="945" y="102" fill="#334155" font-size="10.4" text-anchor="middle">1. 照馬達身上鐵牌把「額定電壓/電流/Hz/轉速/kW」輸入參數 (99組)</text>
            <text x="945" y="121" fill="#dc2626" font-size="10.8" font-weight="bold" text-anchor="middle">2. 執行「ID Run (靜止/旋轉自學習)」讓變頻器量出馬達體質!</text>
            <text x="945" y="140" fill="#334155" font-size="10.2" text-anchor="middle">(變頻器送出測試電量完線圈電阻電感後，直接扭力控制超穩!)</text>
            <text x="945" y="156" fill="#0369a1" font-size="10" text-anchor="middle">3. 依需求調整加減速時間 (Accel/Decel) 與 S 曲線防止起停晃動</text>

            <rect x="748" y="176" width="394" height="74" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="945" y="198" fill="#b45309" font-size="11.2" font-weight="bold" text-anchor="middle">🛑 維修備品喚醒與換新保命法則</text>
            <text x="945" y="218" fill="#78350f" font-size="10.2" text-anchor="middle">• 換新變頻器前必先「拆下 U/V/W 線用高阻計量馬達對地 ＞50MΩ」</text>
            <text x="945" y="236" fill="#78350f" font-size="10.2" text-anchor="middle">• 倉庫放超過 2 年備品需用調壓器逐步升壓幫大電容整形 (Reforming)</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大內部構造拆解說明</strong><br>
            • <strong>① 中文控制面板</strong>：設定參數、觀看電流負載百分比、執行開關機與 <code>ID Run</code> 學習。<br>
            • <strong>② 整流橋 ＋ 緩衝電阻</strong>：先把交流電變直流，靠小水泥緩衝電阻阻擋開機瞬間大電流湧入。<br>
            • <strong>③ 直流大電容排 (DC Link)</strong>：像超級儲水池維持直流平穩，斷電後需等 5 分鐘才會放完高壓電。<br>
            • <strong>④ IGBT 核心開關</strong>：貼在鋁鰭片上高速開關造出任意頻率；後面馬達一漏電這裡最容易炸。<br>
            • <strong>⑤ 底部快拆散熱風扇 ＋ ⑥ 端子遮蔽接地夾</strong>：風扇每 3~4 年換新、輸出電纜銅網須整圈夾緊接地。
          </div>
          <div style="background:#fef2f2; border:2px solid #dc2626; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#b91c1c;">🛠️ 現場參數＆機械維護調校 SOP</strong><br>
            1. <strong>裝機調校三部曲</strong>：輸入馬達銘牌參數 (Group 99) ➔ 執行 <strong>靜止式 (Standstill) 或完整旋轉式 (Normal) <code>ID Run</code></strong> ➔ 試跑設定合理「加速／減速秒數」，若大轉盤急停報過壓 (OV) 就拉長減速時間或裝外接煞車電阻。<br>
            2. <strong>端子扭力複鎖與清灰調校</strong>：每年停機拿扭力起子依手冊扭力重鎖 <code>L1/L2/L3</code> 與 <code>U/V/W</code>，用塑膠毛刷與無油乾空氣清乾淨風道底部散熱片。<br>
            3. <strong>過濾極限溫度檢視</strong>：進面板看「風扇運轉時數」與「散熱片實測溫度 (<code>&lt; 75℃</code> 為佳)」。
          </div>
        </div>
      </div>
    </div>
    """
})

# Fig 28: COSEL 科索電源供應器（交換式電源與濾波器）內部構造分解與 V.ADJ 調校圖
DIAGRAMS.append({
    "name": "fig28-mech-cosel",
    "width": 1280,
    "height": 860,
    "body": """
    <div class="canvas">
      <div class="banner">
        <div>
          <h1>圖解 28｜COSEL 科索電源內部構造剖面：EMI 濾波、變壓器隔離牆與 V.ADJ 輸出微調</h1>
          <p>透視交流變直流的四關卡電路與散熱片配置；學會拿小塑膠起子微調「V.ADJ 電壓補線損」、示波器抓 Ripple 老化與續流二極體接法</p>
        </div>
        <span class="banner-tag">FIG. 28 COSEL 構造與調校</span>
      </div>
      <div class="body-pad" style="padding:14px 22px; display:flex; flex-direction:column; gap:12px;">
        <div style="background:#f8fafc; border:2px solid #0284c7; border-radius:12px; padding:10px 14px;">
          <svg viewBox="0 0 1180 280" width="100%" style="background:#fff; border:1px solid #bae6fd; border-radius:8px; display:block;">
            <!-- Outer Aluminum Case (Open/Enclosed) -->
            <rect x="30" y="34" width="790" height="218" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>
            <text x="425" y="24" fill="#dc2626" font-size="11.5" font-weight="bold" text-anchor="middle">⚠️ 自然對流散熱電源嚴禁「上下顛倒裝」或「貼死線槽堵氣孔」；粉塵廠務必選有鐵蓋 (Enclosed) 防掉落鐵屑短路!</text>

            <!-- Primary HV Area (Left) -->
            <rect x="48" y="48" width="315" height="190" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="205" y="68" fill="#dc2626" font-size="11" font-weight="bold" text-anchor="middle">高壓一次側 (⚡ 斷電後內部仍殘留 300V+!)</text>
            <rect x="64" y="84" width="128" height="62" rx="5" fill="#fff" stroke="#ef4444"/>
            <text x="128" y="108" fill="#b91c1c" font-size="10.8" font-weight="bold" text-anchor="middle">① AC 保險絲</text>
            <text x="128" y="128" fill="#7f1d1d" font-size="10" text-anchor="middle">＋ EMI 共模濾波線圈</text>

            <rect x="208" y="84" width="138" height="62" rx="5" fill="#1e293b"/>
            <text x="277" y="108" fill="#fde047" font-size="10.8" font-weight="bold" text-anchor="middle">② 400V 大濾波電容</text>
            <text x="277" y="128" fill="#cbd5e1" font-size="9.5" text-anchor="middle">(拆解前必用電阻放電!)</text>

            <rect x="64" y="160" width="282" height="64" rx="5" fill="#cbd5e1" stroke="#475569"/>
            <text x="205" y="188" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">一次側鋁散熱片＋高壓切換電晶體 (MOSFET)</text>
            <text x="205" y="206" fill="#334155" font-size="9.5" text-anchor="middle">把直流切成數十萬 Hz 高頻脈衝送進變壓器</text>

            <!-- Isolation Wall: Transformer & Optocoupler -->
            <rect x="378" y="48" width="128" height="190" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
            <text x="442" y="72" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">③ 安全隔離牆</text>
            <rect x="394" y="88" width="96" height="72" rx="5" fill="#facc15" stroke="#ca8a04"/>
            <text x="442" y="120" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">高頻主變壓器</text>
            <text x="442" y="138" fill="#78350f" font-size="9.5" text-anchor="middle">高壓變低壓+隔離</text>
            <rect x="394" y="176" width="96" height="44" rx="4" fill="#1e293b"/>
            <text x="442" y="202" fill="#4ade80" font-size="10.2" font-weight="bold" text-anchor="middle">⑤ 光耦合器回授</text>

            <!-- Secondary LV Area (Right) -->
            <rect x="520" y="48" width="282" height="190" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
            <text x="661" y="68" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">安全低壓二次側 (24V DC 輸出區)</text>
            <rect x="536" y="84" width="132" height="72" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="602" y="110" fill="#38bdf8" font-size="10.8" font-weight="bold" text-anchor="middle">④ 105°C 低阻輸出</text>
            <text x="602" y="128" fill="#fff" font-size="10.8" font-weight="bold" text-anchor="middle">電解電容排</text>
            <text x="602" y="145" fill="#fca5a5" font-size="9.5" text-anchor="middle">(老化乾掉＝紋波大!)</text>

            <!-- V.ADJ Trim Pot! -->
            <rect x="680" y="84" width="108" height="72" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
            <circle cx="734" cy="112" r="14" fill="#2563eb"/>
            <line x1="726" y1="112" x2="742" y2="112" stroke="#fff" stroke-width="3"/>
            <text x="734" y="143" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">⑥ V.ADJ 旋鈕</text>

            <!-- Output Terminals + Flyback Diode Reminder -->
            <rect x="536" y="168" width="252" height="58" rx="5" fill="#fff" stroke="#2563eb"/>
            <text x="662" y="190" fill="#0f172a" font-size="10.8" font-weight="bold" text-anchor="middle">輸出銅端子：[+V / -V / FG 地線]</text>
            <text x="662" y="210" fill="#dc2626" font-size="10" font-weight="bold" text-anchor="middle">帶電磁閥/煞車線圈必並聯「續流二極體」防逆壓!</text>

            <!-- Right Panel: V.ADJ + Derating + Oscilloscope Check -->
            <rect x="840" y="34" width="320" height="218" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
            <text x="1000" y="60" fill="#0f766e" font-size="13" font-weight="bold" text-anchor="middle">🔧 COSEL 電源三大現場調校實務</text>
            <rect x="858" y="76" width="284" height="72" rx="6" fill="#fff" stroke="#99f6e4"/>
            <text x="1000" y="96" fill="#1d4ed8" font-size="11" font-weight="bold" text-anchor="middle">1. V.ADJ 微調補償電線壓降</text>
            <text x="1000" y="115" fill="#334155" font-size="10.2" text-anchor="middle">三用電表量「設備遠端」僅 23.2V 時：</text>
            <text x="1000" y="133" fill="#15803d" font-size="10.5" font-weight="bold" text-anchor="middle">塑膠起子輕轉 V.ADJ 把輸出微升到 24.30V!</text>

            <rect x="858" y="160" width="284" height="78" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
            <text x="1000" y="180" fill="#b45309" font-size="11" font-weight="bold" text-anchor="middle">2. 高溫降額曲線 ＋ 示波器健檢</text>
            <text x="1000" y="200" fill="#78350f" font-size="10.2" text-anchor="middle">• 電箱達 60℃ 時輸出僅能用到標示 60% 瓦數!</text>
            <text x="1000" y="218" fill="#dc2626" font-size="10.2" font-weight="bold" text-anchor="middle">• 示波器 AC 耦合測紋波須 ＜ 150 mVp-p</text>
            <text x="1000" y="232" fill="#78350f" font-size="9.5" text-anchor="middle">否則 ④ 電容已經老化乾枯須整顆更換!</text>
          </svg>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="background:#fff; border:2px solid #cbd5e1; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#0f172a;">🔩 六大內部電力零件拆解說明</strong><br>
            • <strong>① 保險絲 ＋ EMI 濾波線圈</strong>：擋掉外界高頻突波干擾進來，也防止電源雜訊跑出去弄髒電網。<br>
            • <strong>② 400V 高壓主電容</strong>：高壓大蓄水池（斷電拆機前必先放電至 0V!）。<br>
            • <strong>③ 高頻主變壓器 ＋ ⑤ 光耦合器</strong>：建立安全隔離牆，靠「紅外線光束」告訴一次側現在電壓夠不夠穩，雙邊完全不共地。<br>
            • <strong>④ 105℃ 長壽輸出電容排</strong>：濾平出口電壓，決定設備當不當機的靈魂部件。<br>
            • <strong>⑥ V.ADJ 微調電位器</strong>：出廠定在 <code>24.0V</code>，可微調約 <code>±10%</code> (21.6V ~ 26.4V)。
          </div>
          <div style="background:#eff6ff; border:2px solid #2563eb; border-radius:10px; padding:10px 14px; font-size:11.6px; line-height:1.52;">
            <strong style="font-size:13.5px; color:#1d4ed8;">🛠️ 現場電壓微調與保護調校 SOP</strong><br>
            1. <strong>拿「絕緣塑膠調整起子」微調 V.ADJ</strong>：帶載開機狀態下把三用電表並聯跨接遠端 PLC/煞車端，順時針輕轉 <code>V.ADJ</code> 直到現場端吃飽 <code>24.0V ~ 24.3V</code>（⚠️ 切勿拿太大鐵起子硬轉碎陶瓷微調片！）。<br>
            2. <strong>FG 接地與低漏電濾波調配</strong>：<code>FG</code> 接頭必須鎖實大地線才會有 EMI 防雜訊效果；若整排裝超過 10 台跳總漏電開關，改選 <code>NAC/NAM</code> 低漏電濾波器。<br>
            3. <strong>熱電容健檢調校</strong>：每年夏季開箱量溫度與示波器 AC 耦合 <code>Ripple</code>；溫升 10℃ 電容壽命直接砍半！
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
