/**
 * 臺灣集中保管結算所 (TDCC) - 核心考點講義與知識精華庫
 * 涵蓋六大模組：AD網域安全、GPO加固、PowerShell自動化、VMware虛擬化、端點資安與金融法規
 */
const TDCC_NOTES_DATA = [
  {
    "id": "mod-1",
    "title": "模組一：Active Directory 企業網域服務與權限安全架構",
    "subtitle": "網域安全邊界、FSMO 角色調度、Kerberos 驗證協議與特權階層隔離",
    "icon": "fas fa-network-wired",
    "color": "var(--primary-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "1.1 Active Directory 安全邊界與樹系架構",
        "content": "\n### 一、核心架構定義：樹系 (Forest) 才是真正的安全邊界\n在 Microsoft Active Directory 體系中，初學者常誤以為「網域 (Domain)」是安全防護的邊界，然而微軟官方明確定義：**「樹系 (Forest)」才是 Active Directory 唯一真正的安全邊界 (Security Boundary)**。\n- **管理邊界 (Administrative Boundary)**：**網域 (Domain)** 與 **組織單位 (OU)** 屬於管理授權邊界。管理員可以在 OU 上委派特定權限（如密碼重設），但這並不構成絕對的安全隔離。\n- **安全邊界 (Security Boundary)**：**樹系 (Forest)**。同一樹系內包含 Enterprise Admins（企業系統管理員）與 Schema Admins。任何在同一樹系內的網域，只要任一子網域遭到攻擊者攻破取得網域管理員特權，攻擊者即可透過 `SID History 注入` 或架構操縱攻陷全樹系！\n- **集保跨機構連線策略**：臺灣集保結算所與其他外部周邊單位進行身分信任時，一律建立**獨立樹系**並透過**單向選擇性驗證 (Selective Authentication)** 信任連接，確保核心資產位於堅不可摧的獨立安全邊界內。\n"
      },
      {
        "title": "1.2 FSMO 五大彈性單一主機角色職能與災難抓取 (Seize)",
        "content": "\n### 一、FSMO 角色架構劃分與職能矩陣\nActive Directory 絕大多數資料庫操作支援多主體複寫 (Multi-Master)，但為了防範特定關鍵操作發生數據衝突，特別指派了五大單一主機操作角色：\n\n| 角色名稱 (FSMO) | 作用層級 | 唯一性 | 核心職能與中斷衝擊 |\n| :--- | :--- | :--- | :--- |\n| **架構主機 (Schema Master)** | 全樹系 (Forest-wide) | 樹系僅 1 台 | 掌管 AD 物件類別與屬性定義的擴充（如 Exchange 安裝）。平時離線不影響日常驗證。 |\n| **網域名稱主機 (Domain Naming Master)** | 全樹系 (Forest-wide) | 樹系僅 1 台 | 掌管樹系中網域的加入、刪除與應用程式目錄分割區。 |\n| **PDC 模擬器 (PDC Emulator)** | 網域層級 (Domain-wide) | 每個網域 1 台 | **最繁忙核心角色**：(1) 全網域 NTP 根時間同步；(2) 密碼變更即時優先複寫；(3) 處理 NTLM 驗證與帳號鎖定。故障會引發 Kerberos 時間偏差中斷。 |\n| **RID 主機 (RID Master)** | 網域層級 (Domain-wide) | 每個網域 1 台 | 分配相對識別碼集區 (RID Pool) 給各 DC，供建立新使用者/電腦物件產生唯一 SID。 |\n| **基礎結構主機 (Infrastructure Master)** | 網域層級 (Domain-wide) | 每個網域 1 台 | 負責跨網域物件參照 (GUID/SID 映射)。若所有 DC 皆為通用類別目錄 (GC)，此角色無額外負擔。 |\n\n### 二、FSMO 角色災難轉移：Transfer vs Seize\n1. **正常傳送 (Transfer Role)**：原 DC 正常在線，透過 GUI (Active Directory 使用者和電腦) 或 PowerShell 平順移交角色至新 DC。\n2. **災難抓取 (Seize Role)**：原持有 FSMO 之主機發生嚴重實體損毀（如硬碟全毀、主機板燒毀）且**永久無法復原**時，在健康備援 DC 上強制執行抓取：\n   - 指令：`Move-ADDirectoryServerOperationMasterRole -Identity \"DC02\" -OperationMasterRole SchemaMaster,DomainNamingMaster,PDCEmulator,RIDMaster,InfrastructureMaster -Force`\n   - **極重要維運鐵律**：一旦角色遭到「強制抓取 (-Force)」，**原故障之主機絕對禁止重新連線開機上網**！否則會引發全網 AD 資料庫嚴重的邏輯衝突；必須在修復後執行中繼資料清除 (Metadata Cleanup)。\n"
      },
      {
        "title": "1.3 Kerberos v5 驗證通訊協定三方六步交互與時鐘偏差",
        "content": "\n### 一、Kerberos v5 三方認證核心交互模型\nKerberos 是 Windows 企業網域的預設身分驗證協定，其基於票據（Tickets）與對稱金鑰機制，全程絕不在網路傳輸明文密碼。參與三方包含：**用戶端 (Client)**、**金鑰發放中心 (KDC，位於網域控制站)** 與 **目標應用伺服器 (Application Server)**。\n\n```\n[ 用戶端 (Client) ] \n       │\n       ├─ (1) AS-REQ (傳送身分與時間戳加密認證) ────────────> [ KDC 驗證服務 (AS) ]\n       │<─ (2) AS-REP (回傳 TGT 票據 + 登入 Session Key) ───┘\n       │\n       ├─ (3) TGS-REQ (出示 TGT 申請特定服務訪問) ──────────> [ KDC 票據發放服務 (TGS) ]\n       │<─ (4) TGS-REP (回傳 Service Ticket 服務門票) ──────┘\n       │\n       ├─ (5) AP-REQ (出示 Service Ticket 請求連線) ───────> [ 目標伺服器 (App Server) ]\n       │<─ (6) AP-REP (可選雙向驗證確認伺服器身分) ──────────┘\n```\n\n### 二、Kerberos 時鐘偏差 (Clock Skew) 與排障\n- **時間偏差上限**：預設容許用戶端電腦與 KDC 之間的時鐘誤差**最大不得超過 5 分鐘**。此設計旨在防範網路竊聽者攔截票據發動「重送攻擊 (Replay Attack)」。\n- **典型故障症狀**：同仁登入失敗，Windows 事件檢視器記錄安全事件 `KRB_AP_ERR_SKEW`。\n- **維運排障指令**：\n  ```powershell\n  # 檢視當前電腦時間同步狀態與時間源\n  w32tm /query /status\n  w32tm /query /peers\n  # 強制與網域控制站重新同步時間\n  w32tm /resync /force\n  ```\n"
      },
      {
        "title": "1.4 網域特權防禦：Tier 0/1/2 模型、PAW 與 KRBTGT 雙次輪替",
        "content": "\n### 一、Active Directory 階層式存取模型 (Tier Model)\n為了阻斷勒索軟體攻陷一台 OA 電腦後橫向移動控制全網域，微軟提出嚴格的 Tier 階層隔離架構：\n- **Tier 0（控制層）**：網域控制站、企業 PKI、Entra Connect、ADFS、vCenter。由 Domain Admins 管理。\n- **Tier 1（伺服器層）**：內部業務資料庫 (SQL)、IIS 網站伺服器、檔案伺服器。由 Server Admins 管理。\n- **Tier 2（端點層）**：OA 辦公電腦、筆電、印表機。由 Helpdesk 管理。\n- **核心控制鐵律**：**「嚴禁高權限帳號在低階設備登入 (No Tier-0 on Tier-2)」**。透過 GPO 強制設定【拒絕本機登入】與【拒絕遠端桌面連線】，確保 Tier 0 管理員憑證永不留在一般 OA 電腦記憶體中。\n\n### 二、特權存取工作站 (PAW, Privileged Access Workstation)\n- 網域管理員日常處理公務信件與上網，使用一般 Tier 2 辦公電腦；執行任何網域管理與核心維運時，必須在專屬實體隔離的 PAW 工作站上操作，經由堡壘機雙因子認證進入 Tier 0。\n\n### 三、KRBTGT 雙次重設 SOP（清除黃金票據後門）\n當懷疑網域遭受嚴重入侵且黑客可能取得 KRBTGT 密碼雜湊時，必須執行雙次密碼重設：\n1. **原理**：Active Directory 底層保留「當前密碼」與「上一代歷史密碼」以防業務斷線。重設一次舊票據依然有效，唯有重設第二次方能徹底擠出快取。\n2. **間隔原則**：兩次重設之間必須**間隔至少 10 小時（建議 12-24 小時）**，等待全網合法 TGT 自然換新，避免全公司同仁瞬間斷線。\n3. **操作工具**：使用微軟官方授權腳本 `New-KrbtgtKeys.ps1` 在測試模式確認無誤後分階段執行。\n"
      }
    ]
  },
  {
    "id": "mod-2",
    "title": "模組二：GPO 群組原則管理、加固原則與安全基線",
    "subtitle": "LSDOU 繼承決策、WMI 篩選器、AppLocker/WDAC 白名單與進階稽核",
    "icon": "fas fa-shield-alt",
    "color": "var(--success-color)",
    "readTime": "30 分鐘",
    "sections": [
      {
        "title": "2.1 GPO 繼承順序 (LSDOU) 與強制執行 (Enforced)",
        "content": "\n### 一、GPO 標準套用與繼承順序\nWindows 端點開機與同仁登入時，群組原則引擎依據 **L-S-D-OU** 順序由上而下逐層繼承套用：\n1. **Local (本機原則)** -> 2. **Site (站台原則)** -> 3. **Domain (網域原則)** -> 4. **OU (組織單位原則)**\n- **後套用者勝出 (Last Writer Wins)**：後套用的原則優先級高於先套用者。若網域層級與子 OU 層級設定了相互衝突的參數，預設由底層子 OU 的設定生效。\n\n### 二、強制執行 (Enforced) vs 封鎖繼承 (Block Inheritance)\n- **封鎖繼承 (Block Inheritance)**：在特定 OU 上勾選，防止上方父 OU 或網域原則向下滲透（常用於特定測試環境）。\n- **強制執行 (Enforced，舊稱 No Override)**：在網域或高層 GPO 上設定。\n- **仲裁金律**：**「Enforced 優先度絕對大於 Block Inheritance」**。即使子 OU 設定了封鎖繼承，父層標註 Enforced 的原則依然強制穿透生效！集保資訊處以此確保防毒軟體、BitLocker 與密碼長度基線全網無一豁免。\n"
      },
      {
        "title": "2.2 WMI 篩選器動態條件評估實務",
        "content": "\n### 一、WMI 篩選器 (WMI Filters) 運作機制\n安全性篩選 (Security Filtering) 針對「人員/群組帳號」；WMI 篩選器則針對「作業系統版本、硬體規格與裝置屬性」。\n端點電腦在評估 GPO 時執行 WQL 查詢，僅當查詢結果返回至少一筆紀錄 (True) 時，該 GPO 才會套用。\n\n### 二、高頻實務 WQL 語法範例\n```sql\n-- 範例 1：僅套用至 64 位元 Windows 11 企業版\nSELECT * FROM Win32_OperatingSystem WHERE Version LIKE \"10.0.22%\" AND ProductType = \"1\" AND OSArchitecture = \"64-bit\"\n\n-- 範例 2：僅套用至實體 RAM 大於等於 16GB 之高效能工作站\nSELECT * FROM Win32_ComputerSystem WHERE TotalPhysicalMemory >= 17179869184\n\n-- 範例 3：區分筆記型電腦 (ChassisTypes 9, 10, 14) 派送專屬 BitLocker 外攜策略\nSELECT * FROM Win32_SystemEnclosure WHERE ChassisTypes = 9 OR ChassisTypes = 10 OR ChassisTypes = 14\n```\n"
      },
      {
        "title": "2.3 應用程式白名單：WDAC 與 AppLocker 實踐",
        "content": "\n### 一、WDAC vs AppLocker 雙軌加固架構\n- **WDAC (Windows Defender Application Control)**：在 Windows **核心層 (Kernel-mode)** 運作，基於虛擬化安全 (VBS) 保護。即使具備本機管理員權限也無法輕易繞過，是防禦勒索軟體的最高標準。\n- **AppLocker**：在 **使用者層 (User-mode)** 運作，依賴 `Application Identity (AppIDSvc)` 服務。規則靈活易維護，支援按群組授權。\n\n### 二、規則條件選擇與維運原則\n1. **發行者規則 (Publisher / Digital Signature)**：**強烈推薦**。依賴原廠合法數位簽名（如 Microsoft Corporation）。軟體小版本升級時只要簽名不變即維持信任，維護成本最低。\n2. **檔案雜湊規則 (File Hash)**：極端安全但維護困難。軟體每次補丁更新雜湊即變更，需重新擷取。\n3. **路徑規則 (Path)**：最脆弱。攻擊者常利用一般使用者具備寫入權限的目錄（如 Temp, AppData）繞過路徑檢查。\n"
      },
      {
        "title": "2.4 進階稽核原則與 GPO 診斷排查 (gpresult)",
        "content": "\n### 一、進階安全性稽核原則 (Advanced Audit Policies)\n金融 SOC 與 EDR 監控的核心日誌基礎，透過 GPO 強制推播：\n- **行程建立 (Event ID 4688)**：必須勾選【在行程建立事件中納入命令列參數 (Include command line)】，徹底捕捉攻擊者下達的 Base64 混淆代碼。\n- **帳號登入 (Event ID 4624 / 4625)**：記錄成功與失敗登入及 Logon Type。\n- **帳號與群組異動 (Event ID 4720, 4728, 4732)**：監控新增特權使用者。\n\n### 二、GPO 疑難排解神機：gpresult 診斷\n當端點原則未生效時，維運專員標準排查指令：\n```powershell\n# 產出完整結構化 HTML 原則結果組 (RSoP) 報告\ngpresult /h C:\\gp_report.html\n# 命令列快速檢視當前入選 GPO 與被拒絕原因\ngpresult /r\n```\n- **分析焦點**：檢查報告中的「入選 GPO (Winning GPO)」，確認是否被同優先級的其他 GPO 覆蓋，或是因 WMI Filter 不符合而被 Denied。\n"
      }
    ]
  },
  {
    "id": "mod-3",
    "title": "模組三：PowerShell 自動化維運與端點鑑識技術",
    "subtitle": "強型別管線、Active Directory 治理、受限語言模式 CLM 與 JEA 最小授權",
    "icon": "fas fa-terminal",
    "color": "var(--accent-color)",
    "readTime": "30 分鐘",
    "sections": [
      {
        "title": "3.1 物件導向管線 (Object Pipeline) 與屬性過濾優勢",
        "content": "\n### 一、PowerShell 物件導向管線的核心革命\n傳統 Unix/Linux Shell 管線傳遞的是純文字串流（ASCII Text Streams），需要搭配 `grep`, `awk`, `sed`, `cut` 等工具切割字串，一旦工具版本微調輸出格式，腳本極易崩潰。\n**PowerShell 管線傳遞的是強型別的 .NET 物件 (Objects)**：\n- 每個管線流動的都是完整的物件，包含豐富的**屬性 (Properties)** 與**方法 (Methods)**。\n- 使用者無需關心排版空格，直接透過 `Select-Object`, `Where-Object` 或點運算子提取屬性。\n\n### 二、實戰對比範例\n```powershell\n# 查詢消耗 CPU 最高的 5 個進程並輸出名稱與記憶體使用量 (MB)\nGet-Process | \n    Sort-Object -Property CPU -Descending | \n    Select-Object -First 5 -Property Name, Id, CPU, @{Name=\"RAM(MB)\"; Expression={[math]::round($_.WorkingSet64 / 1MB, 2)}} | \n    Format-Table -AutoSize\n```\n"
      },
      {
        "title": "3.2 PowerShell 執行原則 (ExecutionPolicy) vs 受限語言模式 (CLM)",
        "content": "\n### 一、執行原則 (ExecutionPolicy) 的本質限制\n- 包含：`Restricted` (預設，不跑腳本)、`RemoteSigned` (本機可跑，遠端下載需簽名)、`AllSigned` (所有腳本皆需簽名)、`Bypass` (不攔阻)。\n- **資安核心認知**：**執行原則不是安全性邊界 (Not a Security Boundary)**！它只是防範一般同仁無意中點錯腳本的防護網。具備本地權限的黑客有一百種方式輕易繞過（如 `powershell -ep bypass` 或 `Get-Content script.ps1 | iex`）。\n\n### 二、受限語言模式 (Constrained Language Mode, CLM) 的硬核防禦\n- **防禦深度**：CLM 將 PowerShell 降級為僅允許基本核心命令與安全模組。\n- **嚴格封鎖**：\n  1. 嚴禁調用任意 .NET API（如 `[System.Reflection.Assembly]::Load`）。\n  2. 嚴禁反射載入二進位碼至記憶體。\n  3. 嚴禁使用 `Add-Type` 動態編譯 C# 代碼。\n- **實務成效**：徹底封殺 Mimikatz、PowerSploit 等無檔案滲透工具。配合 WDAC 或系統環境變數 `__PSLockdownPolicy=4` 強制全域啟用。\n"
      },
      {
        "title": "3.3 PowerShell Remoting (WinRM) 與 JEA 最小特權架構",
        "content": "\n### 一、Enter-PSSession (1:1) vs Invoke-Command (1:N 平行維運)\n- `Enter-PSSession -ComputerName Server01`：建立 1 對 1 互動式遠端 Shell，適用於單機故障排除。\n- `Invoke-Command -ComputerName (Get-Content servers.txt) -ScriptBlock { ... }`：1 對多平行派送。底層以執行緒集區同時發起連線，數秒內收斂數百台伺服器之巡檢數據。\n\n### 二、Just Enough Administration (JEA) 最小權限委派\n- **架構優勢**：操作員完全不需要伺服器管理員帳號！\n- **運作模式**：定義端點設定檔 (.pssc) 與角色能力檔 (.psrc)。操作員連線時，僅能看到白名單允許的 3 個 Cmdlet（如 `Restart-Service -Name Spooler`）。指令在背景由系統預先配置的高特權虛擬帳戶代理執行，徹底消除常設特權。\n"
      },
      {
        "title": "3.4 Get-WinEvent FilterHashtable 高速日誌鑑識實戰",
        "content": "\n### 一、為何拋棄 Get-EventLog，改採 Get-WinEvent FilterHashtable\n- `Get-EventLog` 僅支援舊版日誌，且將全量日誌拉回客戶端才進行 Where-Object 過濾，在數十萬筆安全日誌環境下動輒耗時數十分鐘。\n- `Get-WinEvent -FilterHashtable`：**在伺服器/日誌提供者底層直接過濾**，速度提升達 100 倍以上，且支援現代 `.evtx` Applications and Services Logs（如 Sysmon, PowerShell 4104）。\n\n### 二、資安排查實戰語法\n```powershell\n# 快速篩選過去 24 小時內之登入失敗事件 (Event ID 4625)\n$Events = Get-WinEvent -FilterHashtable @{\n    LogName   = 'Security'\n    Id        = 4625\n    StartTime = (Get-Date).AddHours(-24)\n}\n\n# 解析被嘗試攻擊之帳號與來源 IP 統計排行\n$Events | ForEach-Object {\n    [xml]$xml = $_.ToXml()\n    [PSCustomObject]@{\n        Time        = $_.TimeCreated\n        TargetUser  = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'TargetUserName'}).'#text'\n        IpAddress   = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'IpAddress'}).'#text'\n        FailureReason = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'Status'}).'#text'\n    }\n} | Group-Object TargetUser | Sort-Object Count -Descending | Select-Object Count, Name\n```\n"
      }
    ]
  },
  {
    "id": "mod-4",
    "title": "模組四：VMware vSphere 8.x / ESXi 虛擬化平台管理",
    "subtitle": "Type-1 原生架構、vMotion 熱移轉、vSphere HA/DRS 叢集、快照整合與 vTPM",
    "icon": "fas fa-server",
    "color": "var(--info-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "4.1 Type-1 裸機架構與 ESXi 系統安全加固",
        "content": "\n### 一、Type-1 (Bare-Metal) 原生虛擬化優勢\nVMware ESXi 是直接安裝於裸機伺服器實體硬體上的 Type-1 Hypervisor，相較於安裝在作業系統上的 Type-2 (Workstation)，ESXi 具備極小系統腳印 (Footprint < 150MB)、直接硬體驅動調度與極低虛擬化開銷 (Overhead < 2%)。\n\n### 二、ESXi 資安加固最佳實踐 (CIS VMware Benchmark)\n1. **啟用鎖定模式 (Lockdown Mode)**：\n   - 模式分為 Normal 與 Strict。強制所有維運操作一律經由 vCenter Server 集中管理並審計，禁止維運人員私自直接透過本機控制台 (DCUI) 或網頁 Host Client 登入個別實體機。\n2. **停用本機 ESXi Shell 與 SSH 遠端服務**：\n   - 平時常態保持 Stopped 狀態，僅在排查特定硬體故障時臨時開啟，操作完畢立即關閉。\n3. **加固密碼與防暴力破解**：\n   - 設定至少 12 碼以上複雜度密碼，啟用登入失敗 3 次鎖定原則。\n"
      },
      {
        "title": "4.2 vMotion 即時運算遷移與 Storage vMotion 實務",
        "content": "\n### 一、vMotion 即時運算熱遷移技術奧秘\nvMotion 允許在虛擬機器持續提供服務、業務**「零停機、零中斷 (Zero Downtime)」**的情況下，將執行中的虛擬機自一台 ESXi 實體主機熱遷移至另一台實體主機：\n1. **規格複製**：目標主機預先配置相同的虛擬機容器結構。\n2. **記憶體預先拷貝 (Pre-copy)**：將當前 VM 的記憶體頁面全量拷貝至目標機，同時以記憶體點陣圖 (Bitmap) 追蹤遷移期間新產生的變更頁面。\n3. **反覆迭代**：反覆傳輸變更頁面，直到未同步的記憶體量極小。\n4. **最後靜止切換 (Quiesce & Switchover)**：將來源 VM 短暫凍結數毫秒，傳輸最後的點陣圖，目標機即刻恢復執行並發送 Gratuitous ARP 通知實體交換器更新 MAC 轉發表，終端連線完全不中斷！\n\n### 二、Storage vMotion 儲存熱移轉\n- 專注於虛擬磁碟檔案 (.vmdk) 跨儲存陣列 (Datastore) 搬遷。\n- 採用鏡像驅動程式 (Mirror Driver)，在資料複製期間將 VM 的所有寫入 I/O 同步鏡像寫入來源與目的地磁區，支援更換底層 SAN 儲存陣列時業務零停擺。\n"
      },
      {
        "title": "4.3 vSphere HA 故障重啟機制 vs DRS 動態資源負載平衡",
        "content": "\n### 一、vSphere HA (High Availability) 容錯高可用\n- **定位**：硬體突發故障時的**自動重開機保護**。\n- **運作機制**：依賴 FDM (Fault Domain Manager) Agent 監控主機心跳。當某一 ESXi 主機突發斷電死機，叢集其他健康節點在數分鐘內自動從共用儲存 (SAN/NAS) 上掛載該 VM 並重新開機恢復業務，大幅縮減 RTO。\n- **隔離回應 (Isolation Response)**：當主機未死機但網路孤立時，可設定「關閉電源並重新啟動 VM」由正常主機接管。\n\n### 二、vSphere DRS (Distributed Resource Scheduler) 動態資源平衡\n- **定位**：運算資源 (CPU/RAM) 的**全自動智慧調配**。\n- **親和性規則 (Affinity Rules) 金融最佳實踐**：\n  - **VM-VM 反親和性 (Anti-Affinity)**：強制將同一套雙機高可用資料庫（如 SQL AlwaysOn 的 Node 1 與 Node 2）分開放置在不同的實體 ESXi 主機上，徹底杜絕單一實體機故障導致兩台資料庫同時掛掉的單點風險。\n"
      },
      {
        "title": "4.4 虛擬機快照 (Snapshots) 本質原理與 Snapshot Consolidation",
        "content": "\n### 一、快照的底層原理：Delta VMDK 機制\n- 當建立快照時，原始基礎磁碟 `base-flat.vmdk` 立即被標記為**「唯讀 (Read-Only)」**。\n- 系統自動產生一個差量磁碟 `base-000001-delta.vmdk`。後續所有的寫入變更均寫入差量磁碟中。\n\n### 二、「快照絕非備份」之資安觀念與整合 SOP\n1. **長態快照之巨大危害**：\n   - 快照保留越久或層數越多，差量檔案會迅速膨脹佔滿 Datastore 引發全機房 VM 凍結。\n   - 每次讀取需遍歷快照鏈，造成磁碟 I/O 嚴重延遲。\n   - 快照無法抵禦儲存硬體陣列損毀，絕不能替代獨立離線備份！\n2. **黃金使用準則**：快照僅限用於軟體重大升級或高風險補丁前的暫時保護，**保存以 24-72 小時為限**。\n3. **快照整合 (Snapshot Consolidation)**：\n   - 變更確認無誤後，必須執行【全部刪除 (Delete All)】或【合併 (Consolidate)】，將差量數據寫回基礎磁碟並釋放空間。\n"
      }
    ]
  },
  {
    "id": "mod-5",
    "title": "模組五：OA 端點資安防禦 (EDR, XDR, 勒索軟體與無檔案攻擊)",
    "subtitle": "EDR 網路隔離、KQL 進階搜捕、LOLBins 寄生攻擊防禦與端點 DLP",
    "icon": "fas fa-shield-virus",
    "color": "var(--warning-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "5.1 勒索軟體事件應變黃金 15 分鐘：EDR 網路隔離",
        "content": "\n### 一、第一時間嚴禁粗暴拔電源關機\n同仁電腦一旦跳出勒索加密訊息，第一線資安人員最常犯的致命錯誤就是直接拔電源線或關機。\n- **拔電危害**：RAM 實體記憶體屬於揮發性媒體 (Volatile Data)。一旦斷電，記憶體中暫存的勒索病毒解密金鑰、未落盤之注入代碼、行程樹結構與黑客 C2 伺服器連線全數湮滅，徹底破壞數位鑑識證據鏈！\n\n### 二、EDR 網路隔離 (Network Isolation) 黃金標準\n1. **立即啟動隔離**：透過 Microsoft Defender for Endpoint (MDE) 主控台對目標端點下達 `Isolate device`。\n2. **隔離效果**：\n   - 阻斷該主機對外網際網路與內部所有區域網路的所有 TCP/UDP 連線，徹底切斷勒索軟體向其他伺服器的橫向漫延 (Lateral Movement)，並阻止黑客 C2 下達摧毀指令。\n   - **保留與 EDR 雲端平台的專屬安全控制通道**，資安專員仍可利用 Live Response 發起連線，執行記憶體傾印與鑑識取證。\n"
      },
      {
        "title": "5.2 MDE Kusto Query Language (KQL) 進階威脅搜捕",
        "content": "\n### 一、KQL 表格驅動搜捕架構\nKQL 是 Microsoft Defender XDR 與 Sentinel SIEM 的核心查詢語言，採用管線符號 `|` 進行資料篩選聚合。\n- `DeviceProcessEvents`：端點進程建立、父子進程樹與完整命令列參數。\n- `DeviceNetworkEvents`：端點發起之 TCP/UDP 網路外連與遠端目標 IP/Port。\n- `DeviceFileEvents`：檔案建立、修改、重新命名與大量副檔名竄改事件。\n\n### 二、搜捕疑似勒索加密行為 KQL 實戰語法\n```kusto\n// 搜捕過去 1 小時內快速重新命名大量檔案且呼叫 vssadmin 破壞備份之可疑進程\nDeviceProcessEvents\n| where Timestamp > ago(1h)\n| where FileName =~ \"vssadmin.exe\" and ProcessCommandLine has \"delete\" and ProcessCommandLine has \"shadows\"\n| project Timestamp, DeviceName, InitiatingProcessFileName, InitiatingProcessCommandLine, AccountName\n```\n"
      },
      {
        "title": "5.3 無檔案攻擊 (Fileless) 與 LOLBins 寄生攻擊防護",
        "content": "\n### 一、LOLBins (Living off the Land) 攻擊原理\n攻擊者不再撰寫未知病毒執行檔落盤，而是直接濫用作業系統內建且具備微軟合法數位簽章的工具：\n- `certutil.exe -urlcache -split -f <URL>`：濫用為木馬下載器。\n- `mshta.exe vbscript:...`：在記憶體中直接執行無檔案 VBScript/JavaScript 腳本。\n- `powershell.exe -enc <Base64>`：執行混淆編碼之記憶體注入後門。\n\n### 二、端點加固與防禦策略\n1. **GPO 進階稽核**：強制啟用 Event ID 4688 命令行參數稽核與 Sysmon Event ID 1 監控。\n2. **WDAC 封鎖清單**：導入微軟推薦的應用程式封鎖清單，限制一般 OA 使用者執行 certutil 下載功能。\n3. **ASR 攻擊表面縮小規則**：啟用 `封鎖可執行檔呼叫 WMI/PSExec` 與 `封鎖 Office 建立子進程`。\n"
      },
      {
        "title": "5.4 端點資料外洩防護 (DLP) 與外接周邊技術管制",
        "content": "\n### 一、GPO 卸除式儲存裝置硬阻斷\n- 路徑：【電腦設定】->【系統管理範本】->【系統】->【抽取式存放裝置存取權】。\n- 策略：啟用 `所有抽取式存放裝置類別: 拒絕寫入存取權`，預設封死 USB 隨身碟寫入功能。\n- 硬體白名單：透過裝置執行個體識別碼 (Device Instance ID) 僅允許配發之特定公務加密隨身碟。\n\n### 二、端點 DLP 內容識別與審批機制\n- 部署 Microsoft Purview Endpoint DLP，結合正則表示式 (Regex) 偵測臺灣身分證字號與集保證券帳號。\n- 分級阻斷：輕度個資顯示警示需輸入公務理由放行；大量機敏個資（>10筆）直接硬阻斷拷貝與上傳，並即刻向 SOC 發出告警。\n"
      }
    ]
  },
  {
    "id": "mod-6",
    "title": "模組六：零信任架構、身分治理與金融資安法規",
    "subtitle": "NIST 零信任三支柱、FIDO2 抗釣魚、資安法 A 級規範、30分鐘通報與 ISO 27001",
    "icon": "fas fa-user-lock",
    "color": "var(--secondary-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "6.1 零信任三大原則與條件式存取 (Conditional Access)",
        "content": "\n### 一、NIST SP 800-207 零信任架構三大支柱\n1. **持續驗證 (Verify Explicitly)**：不因在內網即給予信任，依身分、設備、位置等多維信號動態驗證。\n2. **最低權限 (Use Least Privilege)**：落實 JIT/JEA，消除 24 小時常設特權。\n3. **假設已遭入侵 (Assume Breach)**：落實網絡微切分，端到端傳輸加密，持續監控。\n\n### 二、條件式存取 (Conditional Access) 策略設計\n- **信號輸入 (Signals)**：使用者身分、Intune 設備合規狀態 (Compliant Device)、受信任 IP 位置、登入風險等級。\n- **存取決策 (Controls)**：\n  - 合規列管設備 + 低風險：要求 FIDO2 抗釣魚 MFA 放行。\n  - 非列管私人設備 (BYOD)：直接阻斷存取核心結算系統。\n  - 高風險登入（如不可能的移動速度）：立即強制封鎖並觸發 SOC 告警。\n"
      },
      {
        "title": "6.2 抗釣魚多因子認證 (FIDO2) 與 WHfB 技術本質",
        "content": "\n### 一、傳統 MFA 的 AitM 中間人釣魚破綻\n攻擊者利用 Evilginx2 架設反向代理。使用者輸入帳密與傳統 OTP 短訊後，反向代理即時轉發真實伺服器並攔截伺服器發放之 Session Cookie，直接繞過傳統 MFA！\n\n### 二、FIDO2 / WebAuthn 的 Origin 綁定抗釣魚機制\n- FIDO2 在簽署 Challenge 時，底層強制注入當前造訪的 URL 來源 (Origin)。\n- 釣魚網站即便外觀仿真，因網域名稱不符，FIDO2 金鑰拒絕簽名，從根本上徹底免疫網路釣魚！\n- **Windows Hello for Business (WHfB)**：非對稱私鑰鎖在硬體 TPM 晶片中，本機 PIN 碼僅在該特定設備有效，無密碼洩露風險。\n"
      },
      {
        "title": "6.3 資通安全管理法 A 級責任義務與重大事件 30 分鐘通報",
        "content": "\n### 一、集保結算所之 A 級機關責任等級義務\n臺灣集中保管結算所作為國家關鍵基礎設施 (CI)，法定責任等級為 **A 級機關**：\n- 必須配置專職資安長 (CISO) 與充足資安專職人員。\n- 核心系統必須導入並維持 **ISO/IEC 27001** 國際驗證有效性。\n- 每年至少辦理一次弱點掃描與滲透測試、每年辦理兩次全員社交工程防制演練。\n\n### 二、重大資安事件 30 分鐘法定通報時效鐵律\n- **第三級與第四級重大資安事件**（關鍵基礎設施核心中斷或重大個資外洩）：**知悉後「30 分鐘以內」必須完成法定初報**！\n- 通報窗口：金管會證期局、F-ISAC 與國家資通安全通報應變網站。\n- 復原時限：重大事件應於知悉後 36 小時內完成復原。\n- 改善報告：事件發生後「一個月以內」，必須向金管會提報完整根因分析 (RCA) 改善報告。\n"
      },
      {
        "title": "6.4 ISO/IEC 27001:2022 轉版與金融資安行動方案 2.0",
        "content": "\n### 一、ISO/IEC 27001:2022 轉版核心變更\n- 控制措施由舊版 114 項精簡整併為四大主題共 **93 項控制措施**：組織 (37項)、人員 (8項)、實體 (14項)、技術 (34項)。\n- **11 項新增控制措施**中金融端點資安重點：\n  - **A.8.12 Data leakage prevention (資料外洩防範)**：端點、網路與雲端 DLP 部署。\n  - **A.8.28 Secure coding (安全程式設計)**：落實 SSDLC 與源碼檢測。\n  - **A.8.16 Monitoring activities (監控活動)**：異常行為分析與日誌稽核。\n\n### 二、金管會「金融資安行動方案 2.0」四大核心策略\n1. **深植資安文化**：提升全員資安意識與個資保護。\n2. **精進資安治理**：強化資安長職能、導入零信任架構藍圖。\n3. **加強資安監控**：深化 SOC 全天候即時監控與威脅獵捕。\n4. **強化資安聯防**：擴大 F-ISAC 威脅情資共享與 F-CERT/F-SOC 跨機構協同應變。\n"
      }
    ]
  },
  {
    "id": "mod-7",
    "title": "模組七：Windows Server 核心通訊埠、Event ID 鑑識與憑證保護",
    "subtitle": "AD/VMware 防火牆連接埠矩陣、14 大資安 Event ID、LSASS PPL 與 AD CS 加固",
    "icon": "fas fa-microchip",
    "color": "var(--danger-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "7.1 Active Directory、Windows 維運與 VMware 核心通訊埠 (Ports) 矩陣",
        "content": "\n### 一、筆試與微分段防火牆設定必背 Port 清單\n在設計 Zero Trust Micro-segmentation（微分段）或排查「網域驗證不通 / WinRM 連不上」時，必須精準掌握關鍵協定埠號：\n\n| 通訊埠 (Port) | 協定 (Protocol) | 核心服務名稱 | 集保網域與防火牆管制原則 |\n| :--- | :--- | :--- | :--- |\n| **53** | TCP / UDP | DNS (Domain Name System) | 網域定位核心，OA 電腦僅允許查詢內部授權 AD/DNS 伺服器，阻斷外部 DNS 隧道 (DNS Tunneling)。 |\n| **88** | TCP / UDP | Kerberos v5 Authentication | 申請 TGT 與 Service Ticket 必備，禁用舊式明文 NTLM。 |\n| **123** | UDP | NTP (Network Time Protocol) | 維持全網時鐘誤差 ＜ 5 分鐘，由 PDC Emulator 統籌校時。 |\n| **135** | TCP | RPC Endpoint Mapper | AD 複寫、WMI 與 DCOM 動態埠分配入口（配合高埠範圍 TCP 49152-65535）。 |\n| **389 / 636** | TCP (389/UDP) | LDAP / LDAPS (over TLS) | 查詢 AD 目錄物件；金融合規應停用明文 389 綁定，全面改採憑證加密之 **LDAPS 636**（防 LDAP Relay）。 |\n| **445** | TCP | SMB (Server Message Block) | GPO `SYSVOL` 讀取與檔案共用；**端點對端點預設禁止互通 TCP 445**，徹底截斷勒索軟體橫向擴散！ |\n| **3268 / 3269** | TCP | Global Catalog (GC / GC over SSL) | 跨樹系／多網域全域物件查詢（如 UPN 登入查詢）。 |\n| **5985 / 5986** | TCP | WinRM (HTTP / HTTPS) | PowerShell Remoting 遠端維運通道；企業內網建議啟用 **5986 HTTPS + Kerberos**。 |\n| **3389** | TCP / UDP | RDP (Remote Desktop Protocol) | **Tier 2 OA 電腦預設封鎖**；Tier 0/1 伺服器僅限透過 PAW ＋ 堡壘機 (PAM) 存取。 |\n| **443 / 902 / 8000** | TCP / UDP | vSphere / ESXi vMotion & NFC | vCenter 管理 (443)、ESXi Host Client 與 NFC/VM Console (902)、獨立隔離之 vMotion VLAN (8000)。 |\n"
      },
      {
        "title": "7.2 資安事件鑑識必背 14 大 Windows Event ID 完整對照",
        "content": "\n### 一、SOC 與 EDR 搜捕高頻關鍵 Event ID\n| Event ID | 所屬日誌 (Log) | 事件含義 (Description) | 資安監控判讀與關鍵指標 (Red Flags) |\n| :--- | :--- | :--- | :--- |\n| **4624** | Security | 成功登入 (Successful Logon) | 重點看 `Logon Type`：**2** (本機互動)、**3** (網路連線/SMB/PsExec)、**10** (RemoteInteractive / RDP)。 |\n| **4625** | Security | 登入失敗 (Failed Logon) | 短時間大量出現且 `Status` 為 `0xC000006A` 代表密碼暴力猜測 (Brute Force) 或 Password Spray。 |\n| **4648** | Security | 使用明確認證登入 (Explicit Credentials) | 常見於 `runas` 或攻擊者拿竊取帳號橫向移動。 |\n| **4672** | Security | 指派特殊權限給新登入 (Special Privileges) | 確認一般 OA 帳號是否異常取得 `SeDebugPrivilege`。 |\n| **4688** | Security | 建立新行程 (Process Creation) | 必透過 GPO 啟用「包含命令列參數 (Command Line)」抓出 Base64 與 LOLBins 參數！ |\n| **4697 / 7045** | Security / System | 安裝新的系統服務 (Service Installed) | 捕捉 PsExec (`PSEXESVC`)、Cobalt Strike 橫向移動植入惡意服務最典型跡證。 |\n| **4720 / 4728 / 4732** | Security | 新增帳號 / 加入全域或本機特權群組 | 偵測攻擊者自建後門帳號或加入 `Domain Admins` / `Administrators`。 |\n| **4768 / 4769** | Security | Kerberos AS-REQ (TGT) / TGS-REQ 要求 | 若出現異常 `RC4-HMAC (0x17)` 加密降級請求，高度懷疑 **Kerberoasting** 或黃金票據！ |\n| **1102 / 104** | Security / System | 稽核日誌遭清除 (Audit Log Cleared) | 攻擊者消除入侵足跡之極高風險警報（Severity Critical）。 |\n| **4104** | PowerShell Operational | 腳本區塊記錄 (Script Block Logging) | 直接記錄解混淆後真正執行之惡意 PowerShell 原始碼，無檔案攻擊剋星！ |\n| **Sysmon ID 1 / 3 / 11** | Microsoft-Windows-Sysmon | 行程含雜湊 (1)、網路外連 (3)、檔案寫入 (11) | 補齊標準 Security 日誌缺少檔案 Hash 與外連連線之細粒度監控。 |\n"
      },
      {
        "title": "7.3 Windows 憑證防竊：LSASS PPL、Credential Guard 與停用 WDigest",
        "content": "\n### 一、為什麼黑客總愛攻擊 LSASS 記憶體？\n`lsass.exe` (Local Security Authority Subsystem Service) 負責本機與網域身分驗證，會在記憶體快取 NTLM Hash 與 Kerberos TGT 票據。工具如 Mimikatz 常藉由 `SeDebugPrivilege` 讀取 `lsass.exe` 記憶體竊取憑證（Dump Credentials）並發動 Pass-the-Hash (PtH) 橫向擴散。\n\n### 二、三層縱深記憶體防護基線\n1. **停用 WDigest 明文憑證快取**：確保機碼 `HKLM\\SYSTEM\\CurrentControlSet\\Control\\SecurityProviders\\WDigest` 下 `UseLogonCredential = 0`（Windows 10/11 預設為 0，但仍需以 GPO 防範攻擊者改回 1）。\n2. **啟用 LSA Protection (RunAsPPL)**：透過設定 `RunAsPPL = 1` 將 `lsass.exe` 升格為 **Protected Process Light (PPL)**，除非具備微軟簽章的受保護核心驅動，否則連本機 SYSTEM 與 Administrator 都無法注入或傾印 LSASS 記憶體。\n3. **啟用 Windows Defender Credential Guard**：利用 **VBS (Virtualization-based Security)** 與 Hyper-V 硬體隔離建立「安全容器 (Isolated User Mode)」，將 NTLM Hash 與 Kerberos TGT 直接鎖在獨立虛擬微容器內，徹底免疫作業系統核心層級之記憶體傾印攻擊！\n"
      },
      {
        "title": "7.4 Active Directory Certificate Services (AD CS) 憑證風險防禦",
        "content": "\n### 一、AD CS 為何成為現代網域滲透破口 (ESC1 ~ ESC8)？\n許多企業內部部署 AD CS 頒發電腦與使用者憑證以支援 Wi-Fi / VPN / LDAPS，若「憑證範本 (Certificate Template)」權限設定過度寬鬆，一般 OA 員工即可偽造 Domain Admin 憑證登入全網域！\n- **ESC1 (Enrollee Supplies Subject)**：允許低權限帳號申請憑證時自行填寫 Subject Alternative Name (SAN) 冒充管理員 UPN。\n- **ESC8 (NTLM Relay to AD CS Web Enrollment)**：利用 `http://<CA>/certsrv/` 未強制 HTTPS / EPA (Extended Protection for Authentication) 漏洞，將網域控制站機器帳戶的認證中繼轉送去核發 DC 憑證，瞬間攻陷全網域！\n\n### 二、集保企業憑證安全加固準則\n1. 全面檢視所有已發布之 Certificate Templates，移除不必要的 `CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT` 屬性，或強制要求憑證管理員核准 (CA Certificate Manager Approval)。\n2. 停用不需要的 HTTP Web Enrollment (`/certsrv`)，或強制僅允許 HTTPS 搭配 EPA 防護。\n3. 定期使用工具如 `Locksmith` 或 `Certify` 稽核 AD CS 範本安全性。\n"
      }
    ]
  },
  {
    "id": "mod-8",
    "title": "模組八：集保業務全景、3-2-1-1-0 不可變備份與 BCP/DR 面試實務",
    "subtitle": "TDCC 核心業務隔離、WORM 不可變儲存、Active-Active 雙活與證照考官必問解析",
    "icon": "fas fa-building-shield",
    "color": "var(--primary-color)",
    "readTime": "35 分鐘",
    "sections": [
      {
        "title": "8.1 臺灣集保結算所 (TDCC) 核心系統認知與雙網安全架構",
        "content": "\n### 一、集保結算所之核心角色與數位服務全景\n臺灣集中保管結算所 (Taiwan Depository & Clearing Corporation, TDCC) 屬於我國證券期貨暨金融市場核心後台機構（資安法 **A 級關鍵基礎設施**）：\n- **證券與衍生性商品**：負責全臺上市、上櫃、興櫃有價證券、短期票券與期貨之帳簿劃撥結算交割與無實體保管。\n- **基金暨綜合數位平台**：維運 **境外基金資訊觀測站 (FundClear)**、**股東會電子投票平台 (股票e票通 / eVoting)**、**集保e存摺 (ePASSBOOK)** 及 **防制洗錢及打擊資恐查詢系統 (AML Screening)**。\n\n### 二、OA 端點與核心結算主機之邏輯／實體安全隔離\n1. **嚴格網路分區 (Network Segmentation)**：一般員工收信上網之 **OA 辦公區 (Tier 2)**、對外服務之 **DMZ 區**、與後台核心結算系統之 **Production Core Zone** 之間採多層次世代防火牆與資料單向/代理閘道隔絕。\n2. **跳板與特權稽核 (PAM)**：OA 端點無法直連核心系統後台，必須經過 PAW 特權工作站與堡壘機錄影全程側錄稽核。\n"
      },
      {
        "title": "8.2 勒索軟體最終防線：3-2-1-1-0 備份原則與不可變動儲存 (WORM)",
        "content": "\n### 一、為何傳統 3-2-1 備份仍可能被勒索軟體全滅？\n現代勒索攻擊（如 LockBit, BlackCat）進入內網潛伏期會優先鎖定並刪除 Veeam / Windows Backup 的線上 NAS 備份檔及磁碟陰影複本 (`vssadmin delete shadows`)。因此金融業全面升級為 **`3-2-1-1-0` 黃金原則**：\n- **3 份資料複本**：1 份線上生產資料 ＋ 至少 2 份備份複本。\n- **2 種不同儲存媒體**：如企業級 NVMe/SAN 陣列 ＋ LTO 磁帶或物件儲存。\n- **1 份異地存放 (Offsite)**：置於異地備援機房，防範機房火災、地震等實體區域災害。\n- **1 份離線／不可變動儲存 (Offline / Immutable WORM)**：**最關鍵防線！** 採用硬化 Linux 儲存庫 (Hardened Repository) 或雲端/物件鎖 (`Object Lock WORM - Write Once, Read Many`)。在保留期限屆滿前，**連最高權限 Storage Admin 與 Root 都無法刪除或加密篡改備份檔**！\n- **0 錯誤復原驗證 (Zero Errors with SureBackup)**：定期自動化將備份掛載進隔離沙盒開機測試資料庫與 AD 服務，確保緊急復原時保證「100% 拿得出來、開得起來」。\n\n### 二、Active Directory 專屬災難還原機制\n1. **AD 資源回收筒 (AD Recycle Bin)**：必預先啟用，誤刪重要 OU 或員工帳號時可在保留期 (Tombstone Lifetime 預設 180 天) 內無損還原全部屬性與群組成員資格。\n2. **DSRM (目錄服務還原模式)**：**Authoritative Restore（權威還原）** 透過 `ntdsutil` 提升物件版本序號 (USN)，強制把還原出來的正確物件覆寫複寫到全網所有 DC；**Non-authoritative Restore（非權威還原）** 則讓還原的 DC 乖乖從其他健康 DC 追趕最新異動。\n"
      },
      {
        "title": "8.3 營運持續計畫 (BCP)、RTO / RPO 分級與雙活機房切換演練",
        "content": "\n### 一、RTO 與 RPO 金融實務指標定義\n- **RPO (Recovery Point Objective，復原點目標)**：「容許流失多少時間內的資料量？」（決策備份/同步頻率，核心結算帳務通常要求 RPO ≈ 0，採同步鏡像寫入）。\n- **RTO (Recovery Time Objective，復原時間目標)**：「系統中斷後必須在多久時間內恢復服務？」（決策架構高可用，如 vSphere HA / Active-Active 雙活叢集與資安法重大事件 36 小時復原上限）。\n\n### 二、年度社交工程演練與 BCP 斷網演練重點\n- 集保每年辦理兩次以上全體員工偽釣魚信件演練（檢核點開連結與輸入帳密比率），針對重複點擊人員提供再教育並調高 MFA 與郵件告警強度。\n- 異地備援切換 Runbook（含 DNS TTL 事先調低為 60~300 秒、AD PDC 切換與防火牆路由導流）需定期實地不預警演練。\n"
      },
      {
        "title": "8.4 微軟證照實務重點 (AZ-800/801, SC-200/300) 與面試高頻追問指南",
        "content": "\n### 一、簡章尤佳條件對應之實務能力檢核\n1. **Windows Server 混合雲與高可用 (AZ-800 / AZ-801)**：熟悉 Failover Cluster、Storage Spaces Direct、Azure Arc / Entra Connect、Windows LAPS 與 Kerberos/DFS-R 複寫。\n2. **Microsoft Defender XDR / Sentinel (SC-200) & 身分治理 (SC-300)**：熟練 KQL 威脅搜捕、Conditional Access 條件式存取設計與 PIM (Privileged Identity Management) JIT 限時提權。\n\n### 二、口試／實務情境追問標準回答示範\n- **Q1：若早晨 8:45 股市開盤前收到 EDR 警報，某股務部門同仁電腦執行混淆 PowerShell 並嘗試連線外網 IP，如何應變？**\n  - **標準回答架構**：(1) **1 分鐘內鎖定止血**：不拔電源保留 RAM 記憶體，立刻在 EDR 下達 `Host Isolation` 網路隔離阻斷橫向擴散；(2) **鑑識定性**：經由安全控制通道檢視 Process Tree 與 Event `4688/4104`，並從郵件閘道與 DNS 日誌查出最初入口與 IOC Hash；(3) **全網搜捕與通報**：透過 KQL 執行 Fleet Hunt 清查是否有其他受害主機，評估影響範圍並依規定時間向 CISO 與金管會／F-ISAC 完成應變通報。\n- **Q2：vMotion 執行失敗常見四大卡關原因與排查手順？**\n  - **標準回答架構**：依序檢查 (1) **共儲一致性**：兩台 ESXi 是否能同時讀寫同一份 SAN Datastore LUN；(2) **CPU 相容性**：不同世代 Intel Xeon 必須在叢集啟用 **EVC (Enhanced vMotion Compatibility)**；(3) **網路與 Portgroup**：來源與目的主機必須具備相同名稱的 VM Network Portgroup 且專屬 vMotion VMkernel 網卡 (TCP 8000) MTU 1500/9000 一致互通；(4) **掛載衝突**：檢查 VM 是否掛著本機主機光碟機 (`Client Device ISO`) 未卸載！\n"
      }
    ]
  }
];
