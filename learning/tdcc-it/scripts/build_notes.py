# -*- coding: utf-8 -*-
"""
Generate comprehensive lecture notes for tdcc-it in assets/notes-data.js
"""
import json, os

MODULES = [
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
                "content": """
### 一、核心架構定義：樹系 (Forest) 才是真正的安全邊界
在 Microsoft Active Directory 體系中，初學者常誤以為「網域 (Domain)」是安全防護的邊界，然而微軟官方明確定義：**「樹系 (Forest)」才是 Active Directory 唯一真正的安全邊界 (Security Boundary)**。
- **管理邊界 (Administrative Boundary)**：**網域 (Domain)** 與 **組織單位 (OU)** 屬於管理授權邊界。管理員可以在 OU 上委派特定權限（如密碼重設），但這並不構成絕對的安全隔離。
- **安全邊界 (Security Boundary)**：**樹系 (Forest)**。同一樹系內包含 Enterprise Admins（企業系統管理員）與 Schema Admins。任何在同一樹系內的網域，只要任一子網域遭到攻擊者攻破取得網域管理員特權，攻擊者即可透過 `SID History 注入` 或架構操縱攻陷全樹系！
- **集保跨機構連線策略**：臺灣集保結算所與其他外部周邊單位進行身分信任時，一律建立**獨立樹系**並透過**單向選擇性驗證 (Selective Authentication)** 信任連接，確保核心資產位於堅不可摧的獨立安全邊界內。
"""
            },
            {
                "title": "1.2 FSMO 五大彈性單一主機角色職能與災難抓取 (Seize)",
                "content": """
### 一、FSMO 角色架構劃分與職能矩陣
Active Directory 絕大多數資料庫操作支援多主體複寫 (Multi-Master)，但為了防範特定關鍵操作發生數據衝突，特別指派了五大單一主機操作角色：

| 角色名稱 (FSMO) | 作用層級 | 唯一性 | 核心職能與中斷衝擊 |
| :--- | :--- | :--- | :--- |
| **架構主機 (Schema Master)** | 全樹系 (Forest-wide) | 樹系僅 1 台 | 掌管 AD 物件類別與屬性定義的擴充（如 Exchange 安裝）。平時離線不影響日常驗證。 |
| **網域名稱主機 (Domain Naming Master)** | 全樹系 (Forest-wide) | 樹系僅 1 台 | 掌管樹系中網域的加入、刪除與應用程式目錄分割區。 |
| **PDC 模擬器 (PDC Emulator)** | 網域層級 (Domain-wide) | 每個網域 1 台 | **最繁忙核心角色**：(1) 全網域 NTP 根時間同步；(2) 密碼變更即時優先複寫；(3) 處理 NTLM 驗證與帳號鎖定。故障會引發 Kerberos 時間偏差中斷。 |
| **RID 主機 (RID Master)** | 網域層級 (Domain-wide) | 每個網域 1 台 | 分配相對識別碼集區 (RID Pool) 給各 DC，供建立新使用者/電腦物件產生唯一 SID。 |
| **基礎結構主機 (Infrastructure Master)** | 網域層級 (Domain-wide) | 每個網域 1 台 | 負責跨網域物件參照 (GUID/SID 映射)。若所有 DC 皆為通用類別目錄 (GC)，此角色無額外負擔。 |

### 二、FSMO 角色災難轉移：Transfer vs Seize
1. **正常傳送 (Transfer Role)**：原 DC 正常在線，透過 GUI (Active Directory 使用者和電腦) 或 PowerShell 平順移交角色至新 DC。
2. **災難抓取 (Seize Role)**：原持有 FSMO 之主機發生嚴重實體損毀（如硬碟全毀、主機板燒毀）且**永久無法復原**時，在健康備援 DC 上強制執行抓取：
   - 指令：`Move-ADDirectoryServerOperationMasterRole -Identity "DC02" -OperationMasterRole SchemaMaster,DomainNamingMaster,PDCEmulator,RIDMaster,InfrastructureMaster -Force`
   - **極重要維運鐵律**：一旦角色遭到「強制抓取 (-Force)」，**原故障之主機絕對禁止重新連線開機上網**！否則會引發全網 AD 資料庫嚴重的邏輯衝突；必須在修復後執行中繼資料清除 (Metadata Cleanup)。
"""
            },
            {
                "title": "1.3 Kerberos v5 驗證通訊協定三方六步交互與時鐘偏差",
                "content": """
### 一、Kerberos v5 三方認證核心交互模型
Kerberos 是 Windows 企業網域的預設身分驗證協定，其基於票據（Tickets）與對稱金鑰機制，全程絕不在網路傳輸明文密碼。參與三方包含：**用戶端 (Client)**、**金鑰發放中心 (KDC，位於網域控制站)** 與 **目標應用伺服器 (Application Server)**。

```
[ 用戶端 (Client) ] 
       │
       ├─ (1) AS-REQ (傳送身分與時間戳加密認證) ────────────> [ KDC 驗證服務 (AS) ]
       │<─ (2) AS-REP (回傳 TGT 票據 + 登入 Session Key) ───┘
       │
       ├─ (3) TGS-REQ (出示 TGT 申請特定服務訪問) ──────────> [ KDC 票據發放服務 (TGS) ]
       │<─ (4) TGS-REP (回傳 Service Ticket 服務門票) ──────┘
       │
       ├─ (5) AP-REQ (出示 Service Ticket 請求連線) ───────> [ 目標伺服器 (App Server) ]
       │<─ (6) AP-REP (可選雙向驗證確認伺服器身分) ──────────┘
```

### 二、Kerberos 時鐘偏差 (Clock Skew) 與排障
- **時間偏差上限**：預設容許用戶端電腦與 KDC 之間的時鐘誤差**最大不得超過 5 分鐘**。此設計旨在防範網路竊聽者攔截票據發動「重送攻擊 (Replay Attack)」。
- **典型故障症狀**：同仁登入失敗，Windows 事件檢視器記錄安全事件 `KRB_AP_ERR_SKEW`。
- **維運排障指令**：
  ```powershell
  # 檢視當前電腦時間同步狀態與時間源
  w32tm /query /status
  w32tm /query /peers
  # 強制與網域控制站重新同步時間
  w32tm /resync /force
  ```
"""
            },
            {
                "title": "1.4 網域特權防禦：Tier 0/1/2 模型、PAW 與 KRBTGT 雙次輪替",
                "content": """
### 一、Active Directory 階層式存取模型 (Tier Model)
為了阻斷勒索軟體攻陷一台 OA 電腦後橫向移動控制全網域，微軟提出嚴格的 Tier 階層隔離架構：
- **Tier 0（控制層）**：網域控制站、企業 PKI、Entra Connect、ADFS、vCenter。由 Domain Admins 管理。
- **Tier 1（伺服器層）**：內部業務資料庫 (SQL)、IIS 網站伺服器、檔案伺服器。由 Server Admins 管理。
- **Tier 2（端點層）**：OA 辦公電腦、筆電、印表機。由 Helpdesk 管理。
- **核心控制鐵律**：**「嚴禁高權限帳號在低階設備登入 (No Tier-0 on Tier-2)」**。透過 GPO 強制設定【拒絕本機登入】與【拒絕遠端桌面連線】，確保 Tier 0 管理員憑證永不留在一般 OA 電腦記憶體中。

### 二、特權存取工作站 (PAW, Privileged Access Workstation)
- 網域管理員日常處理公務信件與上網，使用一般 Tier 2 辦公電腦；執行任何網域管理與核心維運時，必須在專屬實體隔離的 PAW 工作站上操作，經由堡壘機雙因子認證進入 Tier 0。

### 三、KRBTGT 雙次重設 SOP（清除黃金票據後門）
當懷疑網域遭受嚴重入侵且黑客可能取得 KRBTGT 密碼雜湊時，必須執行雙次密碼重設：
1. **原理**：Active Directory 底層保留「當前密碼」與「上一代歷史密碼」以防業務斷線。重設一次舊票據依然有效，唯有重設第二次方能徹底擠出快取。
2. **間隔原則**：兩次重設之間必須**間隔至少 10 小時（建議 12-24 小時）**，等待全網合法 TGT 自然換新，避免全公司同仁瞬間斷線。
3. **操作工具**：使用微軟官方授權腳本 `New-KrbtgtKeys.ps1` 在測試模式確認無誤後分階段執行。
"""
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
                "content": """
### 一、GPO 標準套用與繼承順序
Windows 端點開機與同仁登入時，群組原則引擎依據 **L-S-D-OU** 順序由上而下逐層繼承套用：
1. **Local (本機原則)** -> 2. **Site (站台原則)** -> 3. **Domain (網域原則)** -> 4. **OU (組織單位原則)**
- **後套用者勝出 (Last Writer Wins)**：後套用的原則優先級高於先套用者。若網域層級與子 OU 層級設定了相互衝突的參數，預設由底層子 OU 的設定生效。

### 二、強制執行 (Enforced) vs 封鎖繼承 (Block Inheritance)
- **封鎖繼承 (Block Inheritance)**：在特定 OU 上勾選，防止上方父 OU 或網域原則向下滲透（常用於特定測試環境）。
- **強制執行 (Enforced，舊稱 No Override)**：在網域或高層 GPO 上設定。
- **仲裁金律**：**「Enforced 優先度絕對大於 Block Inheritance」**。即使子 OU 設定了封鎖繼承，父層標註 Enforced 的原則依然強制穿透生效！集保資訊處以此確保防毒軟體、BitLocker 與密碼長度基線全網無一豁免。
"""
            },
            {
                "title": "2.2 WMI 篩選器動態條件評估實務",
                "content": """
### 一、WMI 篩選器 (WMI Filters) 運作機制
安全性篩選 (Security Filtering) 針對「人員/群組帳號」；WMI 篩選器則針對「作業系統版本、硬體規格與裝置屬性」。
端點電腦在評估 GPO 時執行 WQL 查詢，僅當查詢結果返回至少一筆紀錄 (True) 時，該 GPO 才會套用。

### 二、高頻實務 WQL 語法範例
```sql
-- 範例 1：僅套用至 64 位元 Windows 11 企業版
SELECT * FROM Win32_OperatingSystem WHERE Version LIKE "10.0.22%" AND ProductType = "1" AND OSArchitecture = "64-bit"

-- 範例 2：僅套用至實體 RAM 大於等於 16GB 之高效能工作站
SELECT * FROM Win32_ComputerSystem WHERE TotalPhysicalMemory >= 17179869184

-- 範例 3：區分筆記型電腦 (ChassisTypes 9, 10, 14) 派送專屬 BitLocker 外攜策略
SELECT * FROM Win32_SystemEnclosure WHERE ChassisTypes = 9 OR ChassisTypes = 10 OR ChassisTypes = 14
```
"""
            },
            {
                "title": "2.3 應用程式白名單：WDAC 與 AppLocker 實踐",
                "content": """
### 一、WDAC vs AppLocker 雙軌加固架構
- **WDAC (Windows Defender Application Control)**：在 Windows **核心層 (Kernel-mode)** 運作，基於虛擬化安全 (VBS) 保護。即使具備本機管理員權限也無法輕易繞過，是防禦勒索軟體的最高標準。
- **AppLocker**：在 **使用者層 (User-mode)** 運作，依賴 `Application Identity (AppIDSvc)` 服務。規則靈活易維護，支援按群組授權。

### 二、規則條件選擇與維運原則
1. **發行者規則 (Publisher / Digital Signature)**：**強烈推薦**。依賴原廠合法數位簽名（如 Microsoft Corporation）。軟體小版本升級時只要簽名不變即維持信任，維護成本最低。
2. **檔案雜湊規則 (File Hash)**：極端安全但維護困難。軟體每次補丁更新雜湊即變更，需重新擷取。
3. **路徑規則 (Path)**：最脆弱。攻擊者常利用一般使用者具備寫入權限的目錄（如 Temp, AppData）繞過路徑檢查。
"""
            },
            {
                "title": "2.4 進階稽核原則與 GPO 診斷排查 (gpresult)",
                "content": """
### 一、進階安全性稽核原則 (Advanced Audit Policies)
金融 SOC 與 EDR 監控的核心日誌基礎，透過 GPO 強制推播：
- **行程建立 (Event ID 4688)**：必須勾選【在行程建立事件中納入命令列參數 (Include command line)】，徹底捕捉攻擊者下達的 Base64 混淆代碼。
- **帳號登入 (Event ID 4624 / 4625)**：記錄成功與失敗登入及 Logon Type。
- **帳號與群組異動 (Event ID 4720, 4728, 4732)**：監控新增特權使用者。

### 二、GPO 疑難排解神機：gpresult 診斷
當端點原則未生效時，維運專員標準排查指令：
```powershell
# 產出完整結構化 HTML 原則結果組 (RSoP) 報告
gpresult /h C:\\gp_report.html
# 命令列快速檢視當前入選 GPO 與被拒絕原因
gpresult /r
```
- **分析焦點**：檢查報告中的「入選 GPO (Winning GPO)」，確認是否被同優先級的其他 GPO 覆蓋，或是因 WMI Filter 不符合而被 Denied。
"""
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
                "content": """
### 一、PowerShell 物件導向管線的核心革命
傳統 Unix/Linux Shell 管線傳遞的是純文字串流（ASCII Text Streams），需要搭配 `grep`, `awk`, `sed`, `cut` 等工具切割字串，一旦工具版本微調輸出格式，腳本極易崩潰。
**PowerShell 管線傳遞的是強型別的 .NET 物件 (Objects)**：
- 每個管線流動的都是完整的物件，包含豐富的**屬性 (Properties)** 與**方法 (Methods)**。
- 使用者無需關心排版空格，直接透過 `Select-Object`, `Where-Object` 或點運算子提取屬性。

### 二、實戰對比範例
```powershell
# 查詢消耗 CPU 最高的 5 個進程並輸出名稱與記憶體使用量 (MB)
Get-Process | 
    Sort-Object -Property CPU -Descending | 
    Select-Object -First 5 -Property Name, Id, CPU, @{Name="RAM(MB)"; Expression={[math]::round($_.WorkingSet64 / 1MB, 2)}} | 
    Format-Table -AutoSize
```
"""
            },
            {
                "title": "3.2 PowerShell 執行原則 (ExecutionPolicy) vs 受限語言模式 (CLM)",
                "content": """
### 一、執行原則 (ExecutionPolicy) 的本質限制
- 包含：`Restricted` (預設，不跑腳本)、`RemoteSigned` (本機可跑，遠端下載需簽名)、`AllSigned` (所有腳本皆需簽名)、`Bypass` (不攔阻)。
- **資安核心認知**：**執行原則不是安全性邊界 (Not a Security Boundary)**！它只是防範一般同仁無意中點錯腳本的防護網。具備本地權限的黑客有一百種方式輕易繞過（如 `powershell -ep bypass` 或 `Get-Content script.ps1 | iex`）。

### 二、受限語言模式 (Constrained Language Mode, CLM) 的硬核防禦
- **防禦深度**：CLM 將 PowerShell 降級為僅允許基本核心命令與安全模組。
- **嚴格封鎖**：
  1. 嚴禁調用任意 .NET API（如 `[System.Reflection.Assembly]::Load`）。
  2. 嚴禁反射載入二進位碼至記憶體。
  3. 嚴禁使用 `Add-Type` 動態編譯 C# 代碼。
- **實務成效**：徹底封殺 Mimikatz、PowerSploit 等無檔案滲透工具。配合 WDAC 或系統環境變數 `__PSLockdownPolicy=4` 強制全域啟用。
"""
            },
            {
                "title": "3.3 PowerShell Remoting (WinRM) 與 JEA 最小特權架構",
                "content": """
### 一、Enter-PSSession (1:1) vs Invoke-Command (1:N 平行維運)
- `Enter-PSSession -ComputerName Server01`：建立 1 對 1 互動式遠端 Shell，適用於單機故障排除。
- `Invoke-Command -ComputerName (Get-Content servers.txt) -ScriptBlock { ... }`：1 對多平行派送。底層以執行緒集區同時發起連線，數秒內收斂數百台伺服器之巡檢數據。

### 二、Just Enough Administration (JEA) 最小權限委派
- **架構優勢**：操作員完全不需要伺服器管理員帳號！
- **運作模式**：定義端點設定檔 (.pssc) 與角色能力檔 (.psrc)。操作員連線時，僅能看到白名單允許的 3 個 Cmdlet（如 `Restart-Service -Name Spooler`）。指令在背景由系統預先配置的高特權虛擬帳戶代理執行，徹底消除常設特權。
"""
            },
            {
                "title": "3.4 Get-WinEvent FilterHashtable 高速日誌鑑識實戰",
                "content": """
### 一、為何拋棄 Get-EventLog，改採 Get-WinEvent FilterHashtable
- `Get-EventLog` 僅支援舊版日誌，且將全量日誌拉回客戶端才進行 Where-Object 過濾，在數十萬筆安全日誌環境下動輒耗時數十分鐘。
- `Get-WinEvent -FilterHashtable`：**在伺服器/日誌提供者底層直接過濾**，速度提升達 100 倍以上，且支援現代 `.evtx` Applications and Services Logs（如 Sysmon, PowerShell 4104）。

### 二、資安排查實戰語法
```powershell
# 快速篩選過去 24 小時內之登入失敗事件 (Event ID 4625)
$Events = Get-WinEvent -FilterHashtable @{
    LogName   = 'Security'
    Id        = 4625
    StartTime = (Get-Date).AddHours(-24)
}

# 解析被嘗試攻擊之帳號與來源 IP 統計排行
$Events | ForEach-Object {
    [xml]$xml = $_.ToXml()
    [PSCustomObject]@{
        Time        = $_.TimeCreated
        TargetUser  = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'TargetUserName'}).'#text'
        IpAddress   = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'IpAddress'}).'#text'
        FailureReason = ($xml.Event.EventData.Data | Where-Object {$_.Name -eq 'Status'}).'#text'
    }
} | Group-Object TargetUser | Sort-Object Count -Descending | Select-Object Count, Name
```
"""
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
                "content": """
### 一、Type-1 (Bare-Metal) 原生虛擬化優勢
VMware ESXi 是直接安裝於裸機伺服器實體硬體上的 Type-1 Hypervisor，相較於安裝在作業系統上的 Type-2 (Workstation)，ESXi 具備極小系統腳印 (Footprint < 150MB)、直接硬體驅動調度與極低虛擬化開銷 (Overhead < 2%)。

### 二、ESXi 資安加固最佳實踐 (CIS VMware Benchmark)
1. **啟用鎖定模式 (Lockdown Mode)**：
   - 模式分為 Normal 與 Strict。強制所有維運操作一律經由 vCenter Server 集中管理並審計，禁止維運人員私自直接透過本機控制台 (DCUI) 或網頁 Host Client 登入個別實體機。
2. **停用本機 ESXi Shell 與 SSH 遠端服務**：
   - 平時常態保持 Stopped 狀態，僅在排查特定硬體故障時臨時開啟，操作完畢立即關閉。
3. **加固密碼與防暴力破解**：
   - 設定至少 12 碼以上複雜度密碼，啟用登入失敗 3 次鎖定原則。
"""
            },
            {
                "title": "4.2 vMotion 即時運算遷移與 Storage vMotion 實務",
                "content": """
### 一、vMotion 即時運算熱遷移技術奧秘
vMotion 允許在虛擬機器持續提供服務、業務**「零停機、零中斷 (Zero Downtime)」**的情況下，將執行中的虛擬機自一台 ESXi 實體主機熱遷移至另一台實體主機：
1. **規格複製**：目標主機預先配置相同的虛擬機容器結構。
2. **記憶體預先拷貝 (Pre-copy)**：將當前 VM 的記憶體頁面全量拷貝至目標機，同時以記憶體點陣圖 (Bitmap) 追蹤遷移期間新產生的變更頁面。
3. **反覆迭代**：反覆傳輸變更頁面，直到未同步的記憶體量極小。
4. **最後靜止切換 (Quiesce & Switchover)**：將來源 VM 短暫凍結數毫秒，傳輸最後的點陣圖，目標機即刻恢復執行並發送 Gratuitous ARP 通知實體交換器更新 MAC 轉發表，終端連線完全不中斷！

### 二、Storage vMotion 儲存熱移轉
- 專注於虛擬磁碟檔案 (.vmdk) 跨儲存陣列 (Datastore) 搬遷。
- 採用鏡像驅動程式 (Mirror Driver)，在資料複製期間將 VM 的所有寫入 I/O 同步鏡像寫入來源與目的地磁區，支援更換底層 SAN 儲存陣列時業務零停擺。
"""
            },
            {
                "title": "4.3 vSphere HA 故障重啟機制 vs DRS 動態資源負載平衡",
                "content": """
### 一、vSphere HA (High Availability) 容錯高可用
- **定位**：硬體突發故障時的**自動重開機保護**。
- **運作機制**：依賴 FDM (Fault Domain Manager) Agent 監控主機心跳。當某一 ESXi 主機突發斷電死機，叢集其他健康節點在數分鐘內自動從共用儲存 (SAN/NAS) 上掛載該 VM 並重新開機恢復業務，大幅縮減 RTO。
- **隔離回應 (Isolation Response)**：當主機未死機但網路孤立時，可設定「關閉電源並重新啟動 VM」由正常主機接管。

### 二、vSphere DRS (Distributed Resource Scheduler) 動態資源平衡
- **定位**：運算資源 (CPU/RAM) 的**全自動智慧調配**。
- **親和性規則 (Affinity Rules) 金融最佳實踐**：
  - **VM-VM 反親和性 (Anti-Affinity)**：強制將同一套雙機高可用資料庫（如 SQL AlwaysOn 的 Node 1 與 Node 2）分開放置在不同的實體 ESXi 主機上，徹底杜絕單一實體機故障導致兩台資料庫同時掛掉的單點風險。
"""
            },
            {
                "title": "4.4 虛擬機快照 (Snapshots) 本質原理與 Snapshot Consolidation",
                "content": """
### 一、快照的底層原理：Delta VMDK 機制
- 當建立快照時，原始基礎磁碟 `base-flat.vmdk` 立即被標記為**「唯讀 (Read-Only)」**。
- 系統自動產生一個差量磁碟 `base-000001-delta.vmdk`。後續所有的寫入變更均寫入差量磁碟中。

### 二、「快照絕非備份」之資安觀念與整合 SOP
1. **長態快照之巨大危害**：
   - 快照保留越久或層數越多，差量檔案會迅速膨脹佔滿 Datastore 引發全機房 VM 凍結。
   - 每次讀取需遍歷快照鏈，造成磁碟 I/O 嚴重延遲。
   - 快照無法抵禦儲存硬體陣列損毀，絕不能替代獨立離線備份！
2. **黃金使用準則**：快照僅限用於軟體重大升級或高風險補丁前的暫時保護，**保存以 24-72 小時為限**。
3. **快照整合 (Snapshot Consolidation)**：
   - 變更確認無誤後，必須執行【全部刪除 (Delete All)】或【合併 (Consolidate)】，將差量數據寫回基礎磁碟並釋放空間。
"""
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
                "content": """
### 一、第一時間嚴禁粗暴拔電源關機
同仁電腦一旦跳出勒索加密訊息，第一線資安人員最常犯的致命錯誤就是直接拔電源線或關機。
- **拔電危害**：RAM 實體記憶體屬於揮發性媒體 (Volatile Data)。一旦斷電，記憶體中暫存的勒索病毒解密金鑰、未落盤之注入代碼、行程樹結構與黑客 C2 伺服器連線全數湮滅，徹底破壞數位鑑識證據鏈！

### 二、EDR 網路隔離 (Network Isolation) 黃金標準
1. **立即啟動隔離**：透過 Microsoft Defender for Endpoint (MDE) 主控台對目標端點下達 `Isolate device`。
2. **隔離效果**：
   - 阻斷該主機對外網際網路與內部所有區域網路的所有 TCP/UDP 連線，徹底切斷勒索軟體向其他伺服器的橫向漫延 (Lateral Movement)，並阻止黑客 C2 下達摧毀指令。
   - **保留與 EDR 雲端平台的專屬安全控制通道**，資安專員仍可利用 Live Response 發起連線，執行記憶體傾印與鑑識取證。
"""
            },
            {
                "title": "5.2 MDE Kusto Query Language (KQL) 進階威脅搜捕",
                "content": """
### 一、KQL 表格驅動搜捕架構
KQL 是 Microsoft Defender XDR 與 Sentinel SIEM 的核心查詢語言，採用管線符號 `|` 進行資料篩選聚合。
- `DeviceProcessEvents`：端點進程建立、父子進程樹與完整命令列參數。
- `DeviceNetworkEvents`：端點發起之 TCP/UDP 網路外連與遠端目標 IP/Port。
- `DeviceFileEvents`：檔案建立、修改、重新命名與大量副檔名竄改事件。

### 二、搜捕疑似勒索加密行為 KQL 實戰語法
```kusto
// 搜捕過去 1 小時內快速重新命名大量檔案且呼叫 vssadmin 破壞備份之可疑進程
DeviceProcessEvents
| where Timestamp > ago(1h)
| where FileName =~ "vssadmin.exe" and ProcessCommandLine has "delete" and ProcessCommandLine has "shadows"
| project Timestamp, DeviceName, InitiatingProcessFileName, InitiatingProcessCommandLine, AccountName
```
"""
            },
            {
                "title": "5.3 無檔案攻擊 (Fileless) 與 LOLBins 寄生攻擊防護",
                "content": """
### 一、LOLBins (Living off the Land) 攻擊原理
攻擊者不再撰寫未知病毒執行檔落盤，而是直接濫用作業系統內建且具備微軟合法數位簽章的工具：
- `certutil.exe -urlcache -split -f <URL>`：濫用為木馬下載器。
- `mshta.exe vbscript:...`：在記憶體中直接執行無檔案 VBScript/JavaScript 腳本。
- `powershell.exe -enc <Base64>`：執行混淆編碼之記憶體注入後門。

### 二、端點加固與防禦策略
1. **GPO 進階稽核**：強制啟用 Event ID 4688 命令行參數稽核與 Sysmon Event ID 1 監控。
2. **WDAC 封鎖清單**：導入微軟推薦的應用程式封鎖清單，限制一般 OA 使用者執行 certutil 下載功能。
3. **ASR 攻擊表面縮小規則**：啟用 `封鎖可執行檔呼叫 WMI/PSExec` 與 `封鎖 Office 建立子進程`。
"""
            },
            {
                "title": "5.4 端點資料外洩防護 (DLP) 與外接周邊技術管制",
                "content": """
### 一、GPO 卸除式儲存裝置硬阻斷
- 路徑：【電腦設定】->【系統管理範本】->【系統】->【抽取式存放裝置存取權】。
- 策略：啟用 `所有抽取式存放裝置類別: 拒絕寫入存取權`，預設封死 USB 隨身碟寫入功能。
- 硬體白名單：透過裝置執行個體識別碼 (Device Instance ID) 僅允許配發之特定公務加密隨身碟。

### 二、端點 DLP 內容識別與審批機制
- 部署 Microsoft Purview Endpoint DLP，結合正則表示式 (Regex) 偵測臺灣身分證字號與集保證券帳號。
- 分級阻斷：輕度個資顯示警示需輸入公務理由放行；大量機敏個資（>10筆）直接硬阻斷拷貝與上傳，並即刻向 SOC 發出告警。
"""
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
                "content": """
### 一、NIST SP 800-207 零信任架構三大支柱
1. **持續驗證 (Verify Explicitly)**：不因在內網即給予信任，依身分、設備、位置等多維信號動態驗證。
2. **最低權限 (Use Least Privilege)**：落實 JIT/JEA，消除 24 小時常設特權。
3. **假設已遭入侵 (Assume Breach)**：落實網絡微切分，端到端傳輸加密，持續監控。

### 二、條件式存取 (Conditional Access) 策略設計
- **信號輸入 (Signals)**：使用者身分、Intune 設備合規狀態 (Compliant Device)、受信任 IP 位置、登入風險等級。
- **存取決策 (Controls)**：
  - 合規列管設備 + 低風險：要求 FIDO2 抗釣魚 MFA 放行。
  - 非列管私人設備 (BYOD)：直接阻斷存取核心結算系統。
  - 高風險登入（如不可能的移動速度）：立即強制封鎖並觸發 SOC 告警。
"""
            },
            {
                "title": "6.2 抗釣魚多因子認證 (FIDO2) 與 WHfB 技術本質",
                "content": """
### 一、傳統 MFA 的 AitM 中間人釣魚破綻
攻擊者利用 Evilginx2 架設反向代理。使用者輸入帳密與傳統 OTP 短訊後，反向代理即時轉發真實伺服器並攔截伺服器發放之 Session Cookie，直接繞過傳統 MFA！

### 二、FIDO2 / WebAuthn 的 Origin 綁定抗釣魚機制
- FIDO2 在簽署 Challenge 時，底層強制注入當前造訪的 URL 來源 (Origin)。
- 釣魚網站即便外觀仿真，因網域名稱不符，FIDO2 金鑰拒絕簽名，從根本上徹底免疫網路釣魚！
- **Windows Hello for Business (WHfB)**：非對稱私鑰鎖在硬體 TPM 晶片中，本機 PIN 碼僅在該特定設備有效，無密碼洩露風險。
"""
            },
            {
                "title": "6.3 資通安全管理法 A 級責任義務與重大事件 30 分鐘通報",
                "content": """
### 一、集保結算所之 A 級機關責任等級義務
臺灣集中保管結算所作為國家關鍵基礎設施 (CI)，法定責任等級為 **A 級機關**：
- 必須配置專職資安長 (CISO) 與充足資安專職人員。
- 核心系統必須導入並維持 **ISO/IEC 27001** 國際驗證有效性。
- 每年至少辦理一次弱點掃描與滲透測試、每年辦理兩次全員社交工程防制演練。

### 二、重大資安事件 30 分鐘法定通報時效鐵律
- **第三級與第四級重大資安事件**（關鍵基礎設施核心中斷或重大個資外洩）：**知悉後「30 分鐘以內」必須完成法定初報**！
- 通報窗口：金管會證期局、F-ISAC 與國家資通安全通報應變網站。
- 復原時限：重大事件應於知悉後 36 小時內完成復原。
- 改善報告：事件發生後「一個月以內」，必須向金管會提報完整根因分析 (RCA) 改善報告。
"""
            },
            {
                "title": "6.4 ISO/IEC 27001:2022 轉版與金融資安行動方案 2.0",
                "content": """
### 一、ISO/IEC 27001:2022 轉版核心變更
- 控制措施由舊版 114 項精簡整併為四大主題共 **93 項控制措施**：組織 (37項)、人員 (8項)、實體 (14項)、技術 (34項)。
- **11 項新增控制措施**中金融端點資安重點：
  - **A.8.12 Data leakage prevention (資料外洩防範)**：端點、網路與雲端 DLP 部署。
  - **A.8.28 Secure coding (安全程式設計)**：落實 SSDLC 與源碼檢測。
  - **A.8.16 Monitoring activities (監控活動)**：異常行為分析與日誌稽核。

### 二、金管會「金融資安行動方案 2.0」四大核心策略
1. **深植資安文化**：提升全員資安意識與個資保護。
2. **精進資安治理**：強化資安長職能、導入零信任架構藍圖。
3. **加強資安監控**：深化 SOC 全天候即時監控與威脅獵捕。
4. **強化資安聯防**：擴大 F-ISAC 威脅情資共享與 F-CERT/F-SOC 跨機構協同應變。
"""
            }
        ]
    }
]

out_file = "learning/tdcc-it/assets/notes-data.js"
js_text = "/**\n * 臺灣集中保管結算所 (TDCC) - 核心考點講義與知識精華庫\n * 涵蓋六大模組：AD網域安全、GPO加固、PowerShell自動化、VMware虛擬化、端點資安與金融法規\n */\nconst TDCC_NOTES_DATA = " + json.dumps(MODULES, ensure_ascii=False, indent=2) + ";\n"

with open(out_file, "w", encoding="utf-8") as f:
    f.write(js_text)

print(f"Successfully generated {len(MODULES)} study modules in {out_file} (Size: {os.path.getsize(out_file)/1024:.2f} KB)")
