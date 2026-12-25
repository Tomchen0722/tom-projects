# 臺灣集中保管結算所 (TDCC) - OA 及端點資安管理人員 全方位備考與模擬實戰平台

> 本專案依據 **臺灣集中保管結算所 (Taiwan Depository & Clearing Corporation, TDCC)** 最新徵才簡章量身打造，針對 **「OA 及端點資安管理人員（7職等 初級專員）」** 之筆試專業科目進行深度研訓與實戰模擬。

---

## 📋 職缺考情與評分標準剖析

### 一、職位定位與資格條件
- **機構名稱**：臺灣集中保管結算所 (TDCC)
- **職缺名稱**：OA 及端點資安管理人員 (7 職等 初級專員)
- **需用名額**：3 人
- **必備學歷及資格**：教育部認可之大學(含)以上畢業。
- **加分優選條件**：
  1. 具微軟相關專業證照（如 AZ-800, AZ-801, MS-500, SC-200, SC-300 等）。
  2. 具 Windows 伺服器 (Windows Server 2019/2022) 或 VMware (vSphere/ESXi) 管理等相關工作經驗。

### 二、筆試科目配比與命題核心
1. **第一節**：職務適性評量
2. **第二節**：**專業科目（選擇題 50%、問答題 50%）**
   - **(1) 資訊安全概論 (50%)**：
     - 端點防禦安全 (EDR / XDR / 記憶體防護 / AMSI / PPL)
     - 勒索軟體與無檔案惡意程式 (Living Off the Land / Cobalt Strike 信標)
     - 社交工程防範、零信任架構 (ZTA) 與 FIDO2 / MFA 身分鑑別
     - 資安事件應變 (IR SOP)、鑑識採集 (Memory & Disk Artifacts)
     - 金管會金融資安行動方案 2.0、資通安全管理法 A 級基準、ISO/IEC 27001:2022
   - **(2) Windows 系統管理概論 (50%)**：
     - Windows Server 2019/2022 伺服器建置與維運
     - Active Directory 樹系與網域架構、FSMO 五大角色調度與災難抓取 (Seize)
     - Kerberos v5 驗證協定 (AS/TGS/AP 交互) 與時鐘偏差 (Clock Skew) 排錯
     - GPO 群組原則管理、LSDOU 繼承原則、Block Inheritance 與 Enforced 衝突排解
     - PowerShell 自動化維運與日誌鑑識 (Event 4625, 4688, 4104)
     - VMware vSphere 8.x / ESXi 虛擬化平台管理、vMotion 零停機熱遷移、DRS 與 HA 高可用叢集

---

## 🌟 系統五大核心特色

```
tdcc-it/
├── index.html                   # 單頁應用主程式 (支援深淺色主題、計時考場、錯題本、收藏夾)
├── README.md                    # 專案詳細說明與考情指南
├── assets/
│   ├── style.css                # 現代金融科技風格響應式樣式表
│   ├── quiz-data.js             # 400 題 100% 獨立不重複題庫 (200 選擇 + 200 問答)
│   ├── notes-data.js            # 8 大模組核心講義 (32 個深入實務小節)
│   ├── sim-data.js              # 四大實務操作實驗室資料庫與互動邏輯
│   └── speak.js                 # Web Speech API 全頁自動英文發音 (🔊)＋雙語朗讀＋劃詞發音引擎
└── scripts/
    ├── verify_tdcc.py           # 系統自動化完整性與 SHA-256 不重複檢核腳本
    └── build_notes.py           # 講義編譯腳本
```

### 1. 📝 400 題 100% 獨立不重複全真題庫 (`quiz-data.js`)
- **嚴格驗證**：全部 400 題經 SHA-256 題幹雜湊排查，保證 **0 題重複、0 題文不對題**！
- **四大考科類別均衡分佈**：
  1. `sec-mcq`：資訊安全概論 - 單選題 (100 題，ID 1 ~ 100)
  2. `win-mcq`：Windows 系統管理與 VMware - 單選題 (100 題，ID 101 ~ 200)
  3. `sec-essay`：資訊安全概論 - 問答/實務情境題 (100 題，ID 201 ~ 300)
  4. `win-essay`：Windows 系統管理與 VMware - 問答/實務情境題 (100 題，ID 301 ~ 400)
- **詳盡解析**：
  - 單選題均附「精華結論」、「觀念剖析」、「選項辨析」與「集保實務連結」。
  - 問答題均具備「核心考點」、「評分規準 (Rubric 40%/30%/30%)」、「標竿滿分範本」、「實務維運指令」與「考場提點」。

### 2. 💻 四大實務操作模擬實驗室 (`assets/sim-data.js`)
- **實驗室 1：PowerShell 互動終端機 (PowerShell Terminal)**
  - 仿真命令提示字元 `PS C:\Users\it_specialist>`，支援指令歷史鍵 (上下方向鍵)、多行輸出。
  - 支援指令：`w32tm /query /status`, `w32tm /resync /force`, `Get-Process`, `Get-WinEvent`, `Get-ADUser`, `Test-NetConnection`, `gpupdate /force`, `nltest` 等。
  - 任務導向挑戰：網域校時偏差修復、端點惡意進程排查、暴力破解鑑識等。
- **實驗室 2：Active Directory & GPO 階層加固模擬器 (GPO Lab)**
  - 視覺化 OU 階層樹（樹系根網域 -> 集保總部 -> Tier 0/1/2 -> VIP 專區）。
  - 動態驗證 `LSDOU` 繼承、`Block Inheritance` 與 `Enforced` 優先級衝突，並即時運算 RSOP。
- **實驗室 3：EDR 端點資安應變與攻擊鏈溯源沙盒 (EDR Sandbox)**
  - 重大事件 `INC-2026-TDCC-0091` 實戰排查。
  - 視覺化行程樹：`OUTLOOK.EXE` -> `WINWORD.EXE` -> `cmd.exe` -> `powershell.exe` -> C2 信標。
  - 嚴格 SOP 操作先後順序驗證：[隔離主機] -> [終止行程樹] -> [採集跡證] -> [全網 IOC 搜捕]。
- **實驗室 4：VMware vSphere 8 虛擬化平台維運與 vMotion 熱遷移模擬**
  - ESXi 雙節點叢集資源動態儀表（CPU/RAM 負載條與告警）。
  - 完整展示 vMotion 四階段核心運作機制（Pre-copy、Dirty page sync、Quiesce switchover、GARP 廣播），業務 0 秒中斷！

### 3. 📚 八大核心考點講義 (`assets/notes-data.js`)
- **模組一**：Active Directory 企業網域服務與權限安全架構 (樹系邊界、FSMO、Kerberos、Tier 0/1/2)
- **模組二**：GPO 群組原則管理、加固原則與安全基線 (LSDOU、WDAC/AppLocker、WMI 篩選器、進階稽核)
- **模組三**：PowerShell 自動化維運與端點鑑識技術 (Get-WinEvent、CLM 受限語言、JEA 充要管理)
- **模組四**：VMware vSphere 8.x / ESXi 虛擬化平台管理 (vMotion、DRS、HA 心跳、快照鏈原理解析)
- **模組五**：OA 端點資安防禦 (EDR/XDR、KQL 威脅搜捕、LOLBins 防禦、端點 DLP)
- **模組六**：零信任架構、身分治理與金融資安法規 (金管會行動方案 2.0、資安法 A 級、30 分鐘通報、ISO 27001:2022)
- **模組七**：Windows Server 核心通訊埠 (Ports)、14 大 Event ID 鑑識矩陣、LSASS PPL / Credential Guard 與 AD CS 加固
- **模組八**：臺灣集保結算所核心業務全景 (ePASSBOOK / eVoting / FundClear / AML)、`3-2-1-1-0` WORM 不可變備份、BCP/DR 雙活架構與面試追問指南

### 4. 🔊 全頁英文自動點擊發音與劃詞朗讀 (`assets/speak.js`)
- **全域自動掃描注入**：透過 `MutationObserver` 即時偵測講義、題庫、實驗室與秘笈中的英文詞組與專有名詞，自動掛載 `🔊` 發音按鈕，點英文單字或 `🔊` 即可收聽美式英語標準發音。
- **工程與資安縮寫字典**：內建 TDCC, FSMO, KDC, WDAC, LSASS, LOLBins, vMotion, FIDO2, WORM, DSRM 等專用詞發音優化。
- **劃詞朗讀＋語速控制**：滑鼠反白選取英文自動跳出「🔊 朗讀所選英文」氣泡，支援頂部 `0.88x / 1.0x` 語速切換與一鍵靜音停止。

### 5. ⏱️ 模擬筆試考場 (Mock Exam)
- 嚴格依照簡章比例：選擇題 50% (25 題，每題 2 分) + 問答題 50% (2 題，每題 25 分)。
- 滿分 100 分，倒數計時 60 分鐘，動態抽題，交卷即時評分產出成績單與雷達診斷報告。

### 6. 🎯 考前衝刺秘笈 (Cheat Sheets)
- **80% 高分問答三部曲答題骨幹**（核心原理 40% + 實務配置與指令 30% + 高可用與合規 30%）。
- **金融資安法規與 OA 端點基線對照表** ＋ **關鍵通訊埠 (Ports) 與 Event ID 搶分對照表** ＋ **集保核心平台與 3-2-1-1-0 備份表**。
- **考場必備 36 個高頻核心英文縮寫速記庫**（點擊即聽英文發音）。

---

## 🚀 快速啟動與驗證

1. **直接於瀏覽器開啟**：
   雙擊或以網頁伺服器開啟 `learning/tdcc-it/index.html`。
2. **執行全系統自動化檢核**：
   ```powershell
   python learning/tdcc-it/scripts/verify_tdcc.py
   ```
   可自動檢核題庫 400 題資料結構、無重複雜湊、檔案引用與實務模擬器之完整性。

---
*專案由 TDCC 備考小組精心建構，祝各位考生金榜題名，順利錄取臺灣集中保管結算所！*
