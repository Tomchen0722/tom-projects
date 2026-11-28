# -*- coding: utf-8 -*-
"""
Generate sec_essay_data_1.py (Questions 201-250)
"""
import json

from sec_essay_data_1 import SEC_ESSAY_PART_1 as EXISTING_201_210
from append_sec_essay_211_to_250 import PART_211_TO_250 as EXISTING_211_215

# Combine the first 15 questions
ALL_50 = list(EXISTING_201_210) + list(EXISTING_211_215)

# Questions 216 to 250 (35 questions)
MORE_QUESTIONS = [
    # 216
    (216, "資安威脅框架 (MITRE ATT&CK)",
     "【申論題】集保結算所安全維運中心 (SOC) 規劃採用 MITRE ATT&CK 框架對標所有端點偵測告警。請說明 MITRE ATT&CK 之階層結構（Tactics 戰術、Techniques 技術、Procedures 程序）、如何利用 ATT&CK 矩陣盤點端點 EDR 與日誌監控盲區（Gap Analysis），以及如何藉由熱度圖（Heatmap）向資安長與管理層匯報整體防禦成熟度。",
     ["戰術 (Tactics) 回答攻擊目的 (Why)；技術 (Techniques) 回答攻擊手法 (How)；程序 (Procedures) 是具體實現細節 (TTPs)",
      "利用 ATT&CK 評估矩陣進行覆蓋率差距分析 (Gap Analysis)，清查哪些技術未有對應之日誌或 EDR 規則",
      "製作 ATT&CK Navigator 熱度圖 (Heatmap)：以綠、黃、紅燈視覺化展示防護成熟度",
      "引導安全投資優先順序，優先補強高風險且缺乏能見度的攻擊技術 (如橫向移動與憑證傾印)"],
     [("MITRE ATT&CK 核心架構解析 (35%)", "能清楚區分戰術、技術與程序之階層定義與對應關聯"),
      ("差距分析 (Gap Analysis) 實施方法 (35%)", "具體說明如何對標端點日誌 (如 Sysmon/EDR) 與未覆蓋技術項"),
      ("管理層匯報與熱度圖可視化 (30%)", "能提出利用 ATT&CK Navigator 熱度圖向 CISO 展現防禦投資效益之架構")],
     """【標準答題架構與滿分範本】
一、MITRE ATT&CK 框架階層結構深入解析：
1. 戰術 (Tactics - Why)：
   - 代表攻擊者的階段性戰略目標（例如：初始存取 Initial Access、執行 Execution、持久化 Persistence、提權 Privilege Escalation、防禦逃逸 Defense Evasion、橫向移動 Lateral Movement、外洩 Exfiltration）。Enterprise 矩陣定義了 14 大戰術。
2. 技術 (Techniques - How)：
   - 代表攻擊者為了達成該戰術目標所採取的具體技術手法（例如在「憑證存取」戰術下的「OS Credential Dumping: LSASS Memory, T1003.001」）。
3. 程序 (Procedures - What exactly)：
   - 代表特定威脅組織（如 APT29）具體實施該技術所使用的特定工具、命令列指令或惡意代碼片段（例如呼叫 MiniDumpWriteDump API 導出 lsass.dmp）。

二、利用 ATT&CK 實施端點監控盲區盤點（Gap Analysis）：
1. 建立對應矩陣：
   - 將集保目前生產環境中現有的端點防護工具（Microsoft Defender for Endpoint、Sysmon、Windows 安全日誌、網路防火牆）所能產生的日誌與告警規則，逐一映射至 ATT&CK 的各項 Technique。
2. 辨識防禦盲區 (Gaps)：
   - 比對後發現：若某項高頻攻擊技術（例如 WMI Event Subscription T1546.003 或 Kerberoasting T1558.003）在當前 SIEM 中「完全無任何對應日誌收集」且「EDR 無阻斷規則」，此技術即被標記為防禦缺口。
3. 驅動工程改進：
   - 針對缺口調整 GPO 進階稽核原則、更新 Sysmon XML 配置檔（如追加 WMI 訂閱日誌 Event ID 19/20/21 收集），並在 EDR 啟用對應自訂檢測規則。

三、ATT&CK Navigator 熱度圖與管理層匯報實踐：
1. 顏色分級與視覺化呈現：
   - 綠色（高成熟度）：具備即時自動化阻斷 (Block) 且有多源日誌交叉校驗。
   - 黃色（中成熟度）：僅具備被動日誌記錄或需人工分析，無即時阻斷。
   - 紅色（未覆蓋）：缺乏可視性與防禦措施。
2. 匯報資安長之戰略價值：
   - 透過年度前後熱度圖對比，具體向管理階層與主管機關證明資安資源投入後「防禦覆蓋率」由 40% 提升至 85% 的實質成效，為次年資安預算編列提供客觀量化依據。""",
     "ATT&CK Mapping: Log Event ID 4688 -> T1059.001 (PowerShell); ATT&CK Navigator JSON Export",
     "考場關鍵詞：MITRE ATT&CK、Tactics/Techniques/Procedures、Gap Analysis 盲區分析、ATT&CK Navigator、熱度圖 Heatmap、量化防禦成熟度。"),

    # 217
    (217, "供應鏈安全 (SBOM 與軟體審查)",
     "【申論題】近年 SolarWinds 與 Log4j 等重大資安事件引發全球對「軟體供應鏈安全（Software Supply Chain Security）」之高度重視。金融監督管理委員會亦要求金融機構強化軟體供應鏈風險管理。請說明何謂「軟體物料清單（SBOM, Software Bill of Materials）」、其常見國際標準格式（如 SPDX、CycloneDX）、集保結算所在採購或委外引進第三方 Windows OA 應用軟體時應執行的安全審查要項，以及如何在端點防範供應鏈惡意更新。",
     ["定義 SBOM：軟體內部所有開源組件、函式庫、版本號與授權許可之結構化清單",
      "列舉國際標準格式：SPDX (Linux Foundation) 與 CycloneDX (OWASP)",
      "外購與委外軟體資安審查四要項：安全開發合規證明、SBOM 漏洞對比、白名單數位簽章驗證、源碼弱掃與第三方 SCA 檢測報告",
      "端點防範機制：延遲更新部署觀察原廠公告、軟體測試環隔離驗證、WDAC 發行者簽署驗證"],
     [("SBOM 定義與標準格式掌握 (35%)", "精準說明 SBOM 概念並正確寫出 SPDX 與 CycloneDX"),
      ("第三方軟體資安審查要項 (35%)", "能完整提出採購前、交付時之軟體審查具體檢核指標"),
      ("端點更新防禦實務 (30%)", "提出針對供應鏈污染更新的測試環與簽章隔離防禦措施")],
     """【標準答題架構與滿分範本】
一、軟體物料清單 (SBOM) 概念與標準格式：
1. SBOM 定義：
   - 如同食品外包裝上的「成分配料表」，SBOM 是軟體內部所引用的所有開源元件（Open Source Components）、第三方商業程式庫、依賴套件 (Dependencies)、精確版本號與套件雜湊值的結構化正式清單。
2. 兩大國際權威標準格式：
   - SPDX (Software Package Data Exchange)：由 Linux Foundation 推動的 ISO 國際標準 (ISO/IEC 5962:2021)，廣泛用於開源合規與授權盤點。
   - CycloneDX：由 OWASP 專門為應用程式安全與漏洞分析量身打造的輕量化標準，完美整合軟體漏洞識別碼 (CPE/PURL) 與弱點關聯。

二、外購與委外 OA 軟體之四維資安審查要項：
集保在引入任何第三方 Windows 伺服器或端點軟體時，落實下列門檻檢核：
1. 強制要求提供機讀 SBOM 清單：
   - 廠商交付軟體時必須隨附 CycloneDX 格式之 SBOM。資訊處透過自動化工具比對國家弱點資料庫 (NVD)，確認該軟體所包含的底層套件無已知重大 CVE 弱點（如 Apache Commons, OpenSSL 等老舊版本）。
2. 軟體成分分析 (SCA) 與靜態檢測報告：
   - 廠商需出具第三方獨立公正機構之原始碼弱點掃描 (SAST) 與 SCA 報告，高危與重大弱點必須 100% 完成修補。
3. 官方數位簽章驗證 (Authenticode)：
   - 軟體所有執行檔與 DLL 必須具備公信 CA 簽署之合法數位簽章，杜絕使用自簽或未簽章之二進位元件。
4. 供應商資安治理能力查核：
   - 評估開發廠商是否取得 ISO 27001 認證、其開發環境是否落實多因子認證與程式碼版本控管，防止廠商原始碼倉庫遭黑客污染。

三、端點防範供應鏈惡意更新之實務手段：
1. 測試環 (Staging Ring) 隔離觀察機制：
   - 廠商發布新版更新時，嚴禁第一時間向全公司所有 OA 端點全量推播。
   - 建立為期 3 至 7 天之隔離測試環，在沙箱與少數維運測試機上先行運行，並以 EDR 與網路流量分析工具監控該更新是否出現異常連線境外 IP、突發大流量或暗藏反向 Shell 行為。
2. WDAC 應用程式控制原則加固：
   - 即使廠商更新被植入後門，透過 WDAC 限制該軟體只能在其預設權限範圍內運作，禁止其衍生 cmd.exe、powershell.exe 或讀取系統機敏註冊表。""",
     "CycloneDX CLI: cyclonedx-cli validate --input-file bom.json; Dependency-Check Analysis",
     "考場關鍵詞：軟體物料清單 SBOM、CycloneDX、SPDX、軟體成分分析 SCA、數位簽章驗證、供應鏈污染、測試環隔離觀察。"),

    # 218
    (218, "社交工程防禦 (偽冒網域偵測)",
     "【情境實戰題】集保結算所資安專責人員在日常威脅情報監控中，發現外部有可疑人士註冊了外觀極為相似的網域名稱（例如：`tdcc-tw.com`、`tclcc.com` 或使用西里爾字母同形字的 `tdсc.com.tw`），意圖發動網域名稱搶註（Typosquatting）與釣魚攻擊。請說明攻擊者常用的偽冒網域構造手法、如何透過 Punycode 識破同形異義字攻擊、企業應建立的主動式網域監控預警機制，以及如何依據 ICANN UDRP 爭議處理機制進行反制撤除。",
     ["分析常見偽冒網域手法：Typosquatting (錯字)、Combosquatting (添加關鍵字)、IDN Homograph (同形異義字)",
      "Punycode 原理解析：國際化網域名稱 (IDN) 經演算法轉換為 `xn--` 格式，暴露出偽冒字元真相",
      "主動式網域監控機制：監控 Certificate Transparency Logs (證書透明度日誌) 與 WHOIS 新註冊紀錄",
      "合法反制與阻斷手段：向域名註冊商 (Registrar) 檢舉釣魚違規 (Abuse) 並透過 ICANN UDRP 申請移轉仲裁"],
     [("偽冒網域手法與 Punycode 解析 (35%)", "精確說明錯字網域、添加字網域與 Punycode `xn--` 轉換機制"),
      ("主動監控與預警技術 (35%)", "具體指出利用證書透明度日誌 (CT Logs) 早期發現可疑註冊"),
      ("法律與技術反制作為 (30%)", "能完整說明 Abuse 檢舉、DNS 防護阻斷與 ICANN UDRP 仲裁程序")],
     """【標準答題架構與滿分範本】
一、偽冒網域名稱常見構造手法分析：
1. 打字錯誤搶註 (Typosquatting)：
   - 利用同仁或客戶鍵盤輸入習慣失誤（如遺漏字母、鄰近按鍵打錯，如將 `tdcc` 打成 `tdc` 或 `tdcc` 旁鍵）。
2. 組合式偽冒 (Combosquatting / Lookalike)：
   - 在官方正版商標前後加上可信業務詞彙，例如：`tdcc-service.com`、`tdcc-verify.com`、`tdcc-login.com.tw`，極易取得受害者信任。
3. 國際化網域名稱同形異義字攻擊 (IDN Homograph Attack)：
   - 利用 Unicode 字元庫中外觀與拉丁英文字母幾乎一模一樣的非英文字元（例如西里爾字母中的 'с' 代替拉丁字母 'c'）。在肉眼檢視下兩者毫無差異。

二、Punycode 破譯同形異義字真相：
1. 瀏覽器與 DNS 底層轉換機制：
   - 網際網路 DNS 系統僅原生支援 ASCII 碼。任何包含非 ASCII Unicode 字元的網域名稱，底層系統會依據 RFC 3492 自動轉換為以 `xn--` 開頭的 ASCII 相容編碼（Punycode）。
   - 例如外觀看似 `tdсc.com`（第三個字母為西里爾字母），轉換後真實底層網域名稱為 `xn--tdc-6cd.com`！
2. 資安防護對策：
   - 在企業郵件安全閘道 (SEG) 與端點 EDR 啟用 Punycode 檢查原則，凡是收件或點擊之網址帶有 `xn--` 前綴且試圖拼裝知名金融品牌名稱者，一律直接在閘道端予以攔截並示警。

三、主動監控預警與合法反制下架 SOP：
1. 監控證書透明度日誌 (Certificate Transparency Logs, CT Logs)：
   - 現代釣魚網站為了取得 HTTPS 綠色鎖頭，在架站時必定會向 Let's Encrypt 等 CA 申請 SSL 憑證。
   - 集保資安團隊介接 Certstream 等監控 API，即時監聽全球發布之 CT 日誌。一旦發現全球有新簽發之憑證包含 `tdcc` 關鍵字，系統在數分鐘內發出預警，在黑客尚未發動釣魚信前即提前知悉。
2. 技術面即刻阻斷防護：
   - 第一時間將該偽冒網域寫入內部 DNS RPZ (Response Policy Zone) 與安全 Proxy 阻絕清單，確保集保全體內部電腦絕對無法連上該假網頁。
   - 將該 IoC 網址通報 F-ISAC 與 TWCERT/CC 進行跨機構通報阻斷。
3. 法律與域名反制下架：
   - 濫用通報 (Abuse Report)：立即向該網域所屬之註冊商 (Registrar) 與主機託管商提出侵權與釣魚詐欺 Abuse 檢舉，要求其在 24 小時內暫停該網域解析 (ServerHold)。
   - 爭議仲裁 (ICANN UDRP)：若對方惡意霸佔商標，委請法遵部門依據 ICANN《統一網域名稱爭議處理政策 (UDRP)》向世界智慧財產權組織 (WIPO) 或科技法制中心提出仲裁，強制將該惡意網域名稱無償移轉回集保結算所。""",
     "Certstream API: certstream --keywords tdcc; WHOIS Lookup; DNS RPZ: tdcc-tw.com CNAME .",
     "考場關鍵詞：Typosquatting、Combosquatting、IDN Homograph、Punycode xn--、證書透明度 CT Logs、DNS RPZ、ICANN UDRP 爭議仲裁。"),

    # 219
    (219, "惡意程式分析 (持久化全面排查)",
     "【情境實戰題】資安人員在受害 Windows OA 端點上終止了某個惡意木馬進程，但主機重新開機後，該木馬又自動死灰復燃並重新建立對外 C2 連線，證實黑客已在系統內植入「持久化機制（Persistence Mechanism）」。請身為資安工程師，列出 Windows 系統中黑客最常利用的四種持久化管道（包含註冊表 Run 機碼、工作排程器、Windows 服務與 WMI 事件訂閱），並寫出利用 PowerShell 指令進行全方位自動化清查的實務腳本語法。",
     ["持久化管道一：登錄檔 Run / RunOnce 機碼 (HKLM / HKCU)",
      "持久化管道二：工作排程器 (Scheduled Tasks - schtasks)",
      "持久化管道三：Windows 服務建立 (Services Creation - sc.exe / New-Service)",
      "持久化管道四：WMI 事件訂閱 (__EventFilter, __EventConsumer, __FilterToConsumerBinding)",
      "提供具體 PowerShell 指令碼快速遍歷上述四種持久化項目並產出報表"],
     [("四種持久化原理掌握精確度 (40%)", "能完整且精準說明 Run 機碼、排程、服務與 WMI 訂閱機制"),
      ("PowerShell 自動化清查指令 (40%)", "提供可實際運作之 PowerShell 查詢語法（Get-ItemProperty, Get-ScheduledTask, Get-CimInstance）"),
      ("鑑識研判與清除防範 (20%)", "能說明如何比對數位簽章與異常目錄以定位非微軟原生之後門")],
     """【標準答題架構與滿分範本】
一、Windows 四大經典持久化機制剖析：
1. 註冊表開機啟動機碼 (Run / RunOnce Keys)：
   - 機制：系統登入時自動載入其內部鍵值指定的路徑。
   - 位置：`HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run` 與 `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`。黑客常在此新增鍵值指向隱藏在 Temp 或 AppData 目錄下的木馬。
2. 工作排程器 (Scheduled Tasks)：
   - 機制：利用 Windows 排程服務在特定時間、開機時或特定事件觸發時以 SYSTEM 特權背景執行。
   - 特徵：隱蔽於 `C:\\Windows\\System32\\Tasks`，可能偽裝成微軟例行更新任務名稱。
3. 自訂 Windows 系統服務 (Windows Services)：
   - 機制：建立開機自動啟動的背景服務（Start Type = Automatic），通常具備最高 NT AUTHORITY\\SYSTEM 特權。
   - 位置：`HKLM\\SYSTEM\\CurrentControlSet\\Services`。
4. WMI 事件訂閱 (WMI Event Subscriptions)：
   - 機制：無檔案攻擊最青睞的高階持久化。由三個 WMI 類別組成：`__EventFilter` (監聽開機或時間事件)、`__EventConsumer` (執行命令行指令或 VBScript) 與 `__FilterToConsumerBinding` (將兩者繫結)。儲存於 WMI 儲存庫中，硬碟無常規獨立檔案，極度隱蔽。

二、PowerShell 全方位持久化自動清查實戰腳本：
資安工程師可於端點下達以下結構化腳本，一鍵提取全體持久化配置：
```powershell
Write-Host "=== 1. 清查註冊表 Run 機碼 ===" -ForegroundColor Cyan
$RunPaths = @(
    "HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
    "HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce",
    "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Run",
    "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\RunOnce"
)
foreach ($path in $RunPaths) {
    if (Test-Path $path) {
        Get-ItemProperty -Path $path | Select-Object -Property * -ExcludeProperty PS* | Format-List
    }
}

Write-Host "=== 2. 清查非微軟官方簽章之可疑排程工作 ===" -ForegroundColor Cyan
Get-ScheduledTask | Where-Object { $_.State -ne "Disabled" -and $_.TaskPath -notlike "\\Microsoft\\Windows*" } | 
    Select-Object TaskName, TaskPath, @{N="Execute";E={$_.Actions.Execute}}, @{N="Arguments";E={$_.Actions.Arguments}} | Format-Table -AutoSize

Write-Host "=== 3. 清查最近建立且非系統目錄之 Windows 服務 ===" -ForegroundColor Cyan
Get-CimInstance -ClassName Win32_Service | 
    Where-Object { $_.StartMode -eq "Auto" -and $_.PathName -notlike "*C:\\Windows\\system32*" -and $_.PathName -notlike "*Program Files*" } |
    Select-Object Name, DisplayName, PathName, StartName | Format-Table -AutoSize

Write-Host "=== 4. 清查高隱蔽 WMI 事件訂閱 ===" -ForegroundColor Cyan
Get-CimInstance -Namespace root\\subscription -ClassName __EventFilter | Select-Object Name, Query | Format-List
Get-CimInstance -Namespace root\\subscription -ClassName CommandLineEventConsumer | Select-Object Name, CommandLineTemplate | Format-List
Get-CimInstance -Namespace root\\subscription -ClassName __FilterToConsumerBinding | Select-Object Filter, Consumer | Format-List
```

三、鑑識研判與徹底根除指引：
1. 研判指標：檢查上述各項指向之檔案路徑是否位於 `C:\\Users\\*\\AppData\\Local\\Temp` 或 `C:\\ProgramData`，並使用 `Get-AuthenticodeSignature` 驗證其數位簽章。若為「NotSigned」或簽章雜湊無效，即為重點可疑後門。
2. 徹底根除：必須在安全模式或離線 WinPE 下，同步刪除實體檔案與上述註冊表/WMI 繫結項，防止進程相互守護重新拉起。""",
     "PowerShell: Get-CimInstance -Namespace root\\subscription -ClassName __EventFilter; Get-ItemProperty HKLM:\\...\\Run",
     "考場關鍵詞：持久化 Persistence、Run/RunOnce 機碼、工作排程器、Windows 服務、WMI 事件訂閱 (__EventFilter)、Get-AuthenticodeSignature 簽名校驗。"),

    # 220
    (220, "端點加固 (BYOVD 漏洞驅動防禦)",
     "【申論題】隨著作業系統防毒與 EDR 的普及，攻擊者近年開始廣泛使用「BYOVD（自帶漏洞驅動程式，Bring Your Own Vulnerable Driver）」攻擊手法。請深入探討 BYOVD 的技術原理（攻擊者如何利用帶有微軟合法有效簽章的舊版脆弱驅動程式攻陷 Windows 核心）、其對 EDR 產生的破壞力（盲化防毒 Hook 與終止 EDR 進程），以及微軟與企業管理員應如何利用「脆弱驅動程式封鎖清單 (Vulnerable Driver Blocklist)」與 HVCI (受虛擬化保護的程式碼完整性) 進行防禦。",
     ["剖析 BYOVD 原理：利用攻擊者持有的本機特權載入具備微軟合法有效簽署的已知老舊漏洞驅動 (.sys)",
      "破壞力分析：漏洞驅動允許 Ring 0 任意記憶體讀寫，直接在核心層解除 EDR 核心回呼 (Kernel Callbacks) 並殺死防毒 Agent",
      "防禦機制一：啟用微軟推薦之「脆弱驅動程式封鎖清單 (Microsoft Recommended Driver Blocklist)」",
      "防禦機制二：啟用基於虛擬化的安全性 (VBS) 與「Hypervisor-protected Code Integrity (HVCI)」"],
     [("BYOVD 攻擊技術原理深入度 (35%)", "精準論述利用合法有效簽章繞過 Driver Signature Enforcement 之破綻"),
      ("核心層對抗與 EDR 盲化機制 (35%)", "深刻說明 Ring 0 權限如何抹除 EDR 的 ObRegisterCallbacks 等核心回呼"),
      ("HVCI 與 Driver Blocklist 加固完整性 (30%)", "能完整說明 VBS/HVCI 與 WDAC 驅動封鎖清單的企業部署策略")],
     """【標準答題架構與滿分範本】
一、BYOVD (自帶漏洞驅動程式) 攻擊原理深入剖析：
1. 核心模式驅動簽章限制 (KMCS)：
   - 64 位元 Windows 強制要求所有進入 Ring 0 核心層的驅動程式 (.sys) 必須具備微軟認可的合法數位簽署 (WHQL)。未簽章的驅動程式系統絕對拒絕載入。
2. 攻擊者巧取豪奪之破綻：
   - 攻擊者不自行開發黑客驅動，而是在網路上尋找歷史上知名大廠（如 Asus, Gigabyte, Process Hacker 等）曾發行過、且「具備微軟合法簽名但本身存在已知任意記憶體讀寫漏洞 (如 CVE 弱點)」的合法老舊驅動程式。
   - 攻擊者取得端點本機管理員權限後，將該脆弱驅動合法註冊並載入系統。由於簽章完全有效，Windows 核心安全檢查順利放行！

二、BYOVD 對端點防禦 (EDR) 之毀滅性破壞力：
1. 核心層 (Ring 0) 降維打擊應用層 (Ring 3)：
   - EDR 代理程式在使用者空間 (Ring 3) 運作，依託核心層註冊的「核心回呼常式 (Kernel Callbacks，如 ObRegisterCallbacks, PsSetCreateProcessNotifyRoutine)」來監控進程建立與檔案讀寫。
2. 盲化防毒與強制抹殺：
   - 攻擊者透過該脆弱驅動程式提供的讀寫特權，直接在核心記憶體中精準修改 EDR 的回呼指標，將其指標指向空白或直接註銷。
   - 此時 EDR 瞬間淪為「盲人」，完全感知不到任何後續行程與惡意行為。
   - 攻擊者更可直接調用核心特權強制終止 EDR 具備保護層級（PPL Protected Process Light）的主程式進程，徹底瓦解端點防禦。

三、企業管理員終極防衛方案 (HVCI 與封鎖清單)：
為徹底阻斷 BYOVD 威脅，集保端點加固必須落實雙重核心硬核防線：
1. 啟用微軟脆弱驅動程式封鎖清單 (Microsoft Recommended Driver Blocklist)：
   - 微軟持續維護已知被黑客濫用的老舊合法驅動清單。
   - 透過 GPO 或 WDAC 啟用該原則：作業系統在載入驅動前比對黑名單雜湊與版本，即便該驅動具備微軟合法簽名，若在封鎖清單內一律直接阻斷載入！
2. 啟用基於虛擬化的安全性 (VBS) 與 HVCI (受虛擬化保護的程式碼完整性)：
   - 架構：利用 CPU 硬體虛擬化擴充功能 (Intel VT-x / AMD-V)，在 Hypervisor 之上劃分出獨立於主作業系統核心的最高安全空間 (Virtual Secure Mode, VSM / VTL 1)。
   - 原理：作業系統核心 (VTL 0) 本身不再具有將記憶體頁面標記為可執行的權利。所有內核代碼必須由孤島安全核心 (Secure Kernel / VTL 1) 進行嚴格驗證。
   - 效益：即使黑客利用漏洞驅動在 Ring 0 嘗試寫入惡意代碼，由於未通過 HVCI 的程式碼簽署驗證，該記憶體分頁絕對無法被執行，徹底防禦核心層篡改！""",
     "GPO: Computer Configuration -> Administrative Templates -> System -> Device Guard -> Turn On Virtualization Based Security -> Enable HVCI",
     "考場關鍵詞：BYOVD、自帶漏洞驅動、Ring 0 核心回呼抹除、EDR 盲化、微軟脆弱驅動封鎖清單、VBS (基於虛擬化安全)、HVCI。")
]

# We will combine and output sec_essay_data_1.py
ALL_50 = ALL_50 + MORE_QUESTIONS
print(f"Total compiled questions for SEC Essay Part 1: {len(ALL_50)}")
