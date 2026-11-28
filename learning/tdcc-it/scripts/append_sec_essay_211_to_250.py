# -*- coding: utf-8 -*-
"""
Helper to append questions 211-250 to sec_essay_data_1.py
"""

PART_211_TO_250 = [
    # 211-220: 郵件防護、BEC、巨集、記憶體注入、雙重勒索
    (211, "電子郵件安全 (SPF/DKIM/DMARC)",
     "【情境實戰題】近期有外部不法人士假冒集保結算所官方郵件伺服器名義，向投資人寄發詐騙釣魚通知。請詳細說明企業對外網域如何透過 DNS 設定 SPF、DKIM 與 DMARC 三大技術建立防偽體系，說明 DMARC 政策由 p=none 推進至 p=reject 的步驟，以及如何藉此防止集保網域遭冒用發信。",
     ["SPF (寄件者政策架構) 定義合法寄件 IP 範圍",
      "DKIM (網域金鑰辨識郵件) 利用非對稱公私鑰對郵件標頭與內文進行數位簽章",
      "DMARC 整合 SPF 與 DKIM 驗證，並指定驗證失敗時的處置原則 (p=none -> p=quarantine -> p=reject)",
      "分析 DMARC 匯總報告 (rua) 梳理合法外部代發服務以防誤殺正常公務郵件"],
     [("三大郵件協定原理掌握 (40%)", "能清楚論述 SPF TXT 格式、DKIM 密鑰對簽名與 DMARC Alignment 對齊機制"),
      ("政策推進路徑 (30%)", "精準說明由監控模式 (none) 逐步過渡至嚴格拒收 (reject) 的實踐流程"),
      ("金融實務與風險控制 (30%)", "提出分析 rua 報告避免誤擋合法電子公文或股務發信平台之具體措施")],
     """【標準答題架構與滿分範本】
一、SPF、DKIM 與 DMARC 核心防偽原理：
1. SPF (Sender Policy Framework, RFC 7208)：
   - 在網域的公共 DNS 中宣告 TXT 紀錄，明確列出允許代表 `@tdcc.com.tw` 發送郵件之合法郵件主機 IP 位址（如 `v=spf1 ip4:210.x.x.x include:spf.protection.outlook.com -all`）。
   - 收件伺服器比對發信來源 IP，若不在清單內且為 `-all`，判定為驗證失敗 (Fail)。
2. DKIM (DomainKeys Identified Mail, RFC 6376)：
   - 寄信伺服器在郵件發出時，使用企業專屬的「私鑰」對郵件標頭 (Headers) 與內文進行雜湊加密產生數位簽章，附於 `DKIM-Signature` 標頭中。
   - 接收端向該網域 DNS 查詢公開「公鑰」，校驗簽章是否吻合，確保郵件在傳輸過程中未遭竄改且確由該網域發出。
3. DMARC (RFC 7489) 終極治理：
   - 整合 SPF 與 DKIM。要求寄信者「發信人標頭 (From:)」必須與 SPF 網域或 DKIM 網域達到嚴格的「識別碼對齊 (Identifier Alignment)」。
   - 由網域所有者主動宣告收件端若收到偽冒信件時該如何處置。

二、DMARC 政策推進落地三部曲（以集保實務為例）：
1. 第一階段：監控與分析模式 (`p=none`)：
   - DNS 宣告：`v=DMARC1; p=none; rua=mailto:dmarc-rua@tdcc.com.tw; pct=100;`
   - 作用：不阻擋任何郵件，僅要求全球收件端將每日驗證報告 (RUA) 回傳。分析師解析報告，盤點集保內部是否有委外股務代發、電子通知廠商等合法系統，將其納入 SPF/DKIM 白名單中，避免誤殺。
2. 第二階段：隔離測試模式 (`p=quarantine`)：
   - 宣告：`p=quarantine; pct=50;` -> 逐步提升至 `pct=100;`
   - 作用：偽造信件將被收件端直接丟入垃圾郵件匣 (Spam folder)，觀察業務是否受衝擊。
3. 第三階段：全面強制拒收模式 (`p=reject`)：
   - 宣告：`v=DMARC1; p=reject; rua=mailto:dmarc-rua@tdcc.com.tw; aspf=r; adkim=r;`
   - 作用：全球收信伺服器一旦收到任何未經授權的偽造集保信件，直接於 SMTP 階段拒絕連線退信，偽造信件完全不會進入收件人信箱，徹底杜絕網域遭冒用發動社交工程。""",
     "DNS TXT: v=DMARC1; p=reject; rua=mailto:dmarc_reports@tdcc.com.tw; pct=100; aspf=r; adkim=r",
     "考場關鍵詞：SPF 來源 IP 清單、DKIM 非對稱數位簽章、DMARC Identifier Alignment、rua 匯總報告、p=reject 強制拒收。"),

    (212, "社交工程防禦 (BEC 變臉詐騙)",
     "【情境實戰題】集保結算所某業務主管收到一封來自「長期合作之跨國系統維護供應商」的緊急郵件，稱該廠商原受款銀行帳號遭金融監管凍結，要求集保將本月即將支付的數千萬元維護款項改匯至另一家境外新開立的銀行帳戶，信中措辭嚴厲並附有蓋印公文。身為 OA 資安專員，請說明這起事件具備何種典型的「商業電子郵件詐騙 (BEC)」特徵、您應如何介入調查，以及企業應建立何種制度性「雙軌照會與覆核」防線。",
     ["辨識 BEC 核心特徵：急迫性催促、變更受款帳號、利用高層權威施壓或供應商偽冒",
      "技術層面調查：分析郵件原始標頭 (Headers)、檢查 Received 路由 IP、比對 Message-ID 與發信網域是否為同形異義字 (Typosquatting)",
      "線下查證流程：嚴禁直接回覆該郵件，必須透過原本在合約正式登記的電話進行「雙向線下照會」",
      "內部控制機制：大額匯款變更帳號強制多道主管覆核與印鑑法遵審查制度"],
     [("BEC 攻擊手法研判與特徵辨識 (35%)", "能精準辨識變更受款帳號與急迫性施壓之標準 BEC 劇本"),
      ("郵件標頭深度技術調查 (35%)", "具體說明檢查 Reply-To 漂移、發信 IP 與 SPF/DKIM 驗證狀態"),
      ("內控雙軌照會機制完整度 (30%)", "能提出避免純線上通訊盲點、落實線下電話照會之金融內控措施")],
     """【標準答題架構與滿分範本】
一、BEC (商業電子郵件詐騙) 典型攻擊特徵研判：
1. 急迫性與權威施壓：信件常強調「合約違約罰款」、「監管緊急凍結」、「請立即處理以免影響服務」，製造時間緊迫感誘使經辦人員慌亂行事。
2. 變更金流核心要素：變更收款帳戶是 BEC 的核心目的，通常伴隨偽造之官方印鑑公文或主管簽名掃描檔。
3. 偽冒途徑分析：
   - 途徑 A（網域偽冒）：攻擊者註冊外觀極為相似的網域名稱（如將 `supplier.com` 竄改為 `supp1ier.com` 或 `supplier-service.com`）。
   - 途徑 B（供應商信箱真遭滲透）：黑客已攻破廠商信箱，暗中潛伏數月讀取歷史合約，並挑選付款節點插入對話。

二、資安人員技術調查步驟（郵件標頭與路由鑑識）：
1. 提取郵件原始標頭（Internet Headers）：
   - 檢查 `From:` 與 `Reply-To:` 是否一致：攻擊者常設定將回信導向另一個免洗信箱。
   - 檢查 `Received: from` 路由鏈：找出真實發信主機 IP，透過 IP 查詢其地理位置是否來自非預期的高危境外國家。
   - 檢查 SPF/DKIM/DMARC 驗證結果：若顯示 `Authentication-Results: spf=fail` 或 `dmarc=fail`，證實發信端未經授權。
2. 檢查郵件客戶端與規則：
   - 若為廠商真實信箱發出，需提醒廠商可能遭黑客入侵並設定了「自動轉寄與刪除」隱蔽規則。

三、制度性「雙軌照會與金融內控」防護閉環：
1. 嚴禁線上純郵件確認（脫機照會原則）：
   - 嚴格禁止直接點擊該郵件內的任何聯絡電話或「直接回信」確認！
   - 經辦同仁必須翻閱原始簽署之實體紙本合約，找出合約上原廠登記之官方總機或指定業務窗口，透過「第二獨立管道（線下專線電話）」進行實質語音照會。
2. 變更帳戶四道覆核關卡：
   - 金融內控規定：凡涉及變更供應商受款帳號者，必須提交「受款帳號變更申請單」，檢附原廠正式蓋用公司登記印鑑章之紙本公文。
   - 經單位主管、會計主管、法遵與資安專員會辦雙重覆核後，始得在 ERP 系統變更銀行帳號，徹底斬斷 BEC 詐騙鏈。""",
     "Exchange Message Trace: Get-MessageTrace -MessageId <id>; Extract Headers: Return-Path, Reply-To, Received-SPF",
     "考場關鍵詞：商業電子郵件詐騙 BEC、Reply-To 竄改、線下專線照會、嚴禁直接回信、受款帳號變更四道覆核。"),

    (213, "端點安全 (Office 巨集與 MOTW)",
     "【申論題】傳統 Office 巨集病毒（VBA Macro）曾為企業端點主要感染源之一。微軟近期在 Windows 環境中全面落實「Mark of the Web (MOTW)」標記以封鎖外部巨集。請深入探討 MOTW 的底層實現機制（NTFS Alternate Data Streams, ADS）、攻擊者曾使用的 MOTW 繞過手法（如 ISO/VHD 虛擬磁碟映像檔封裝），以及企業管理員應如何透過 GPO 徹底消除巨集威脅。",
     ["解析 MOTW 底層機制：檔案自網路下載時自動寫入 `Zone.Identifier:3` NTFS 替代資料串流 (ADS)",
      "剖析攻擊者利用容器封裝（ISO, VHD, 7z）繞過 MOTW 之技術原理（舊版 Windows 解壓縮未繼承 ADS）",
      "微軟 Windows 11 現代安全更新修補與安全防護升級",
      "GPO 終極封鎖策略：在全網 Office 原則強制啟用「封鎖來自網際網路的 Office 檔案中的巨集執行」"],
     [("MOTW 與 NTFS ADS 底層原理 (35%)", "精確說明 Zone.Identifier:3 與 NTFS ADS 運作機制"),
      ("繞過手法與攻擊演進剖析 (35%)", "深入論述 ISO/VHD/LNK 封裝逃避 MOTW 之技術細節"),
      ("GPO 企業級加固策略完整度 (30%)", "明確寫出 Office 系統管理範本中禁止巨集的具體原則路徑")],
     """【標準答題架構與滿分範本】
一、Mark of the Web (MOTW) 底層機制深入剖析：
1. NTFS 替代資料串流 (Alternate Data Streams, ADS)：
   - 當使用者透過瀏覽器、郵件客戶端或聊天軟體自網際網路下載檔案時，作業系統會在該檔案的 NTFS 元件中自動附加一個名為 `Zone.Identifier` 的隱藏替代資料串流。
2. 區域標記值解析：
   - 透過指令 `Get-Content malicious.doc:Zone.Identifier` 可讀取內容：
     ```ini
     [ZoneTransfer]
     ZoneId=3
     ```
   - 區域對照：Zone 0 = 本機電腦；Zone 1 = 內部近端網路；Zone 2 = 受信任網站；Zone 3 = 網際網路 (Internet Zone)；Zone 4 = 受限制網站。
   - 微軟 Office 應用程式在開啟檔案瞬間檢查該 ADS，若為 ZoneId=3，直接在畫面上方跳出深紅色警告欄並強制封鎖 VBA 巨集執行。

二、攻擊者逃避與繞過 MOTW 的手法演進：
1. 容器與映像檔封裝逃避 (ISO / VHD 封裝)：
   - 傳統漏洞：舊版 Windows 在使用者雙擊掛載 ISO 或 VHD 虛擬磁碟檔案時，作業系統為 ISO 自身打了 ZoneId=3 標記，但掛載後的內部虛擬磁區檔案卻未繼承該標記！
   - 攻擊鏈：黑客將包含惡意巨集或 LNK 捷徑檔打包入 `.iso` 或 `.vhd` 檔案寄送。同仁開啟 ISO 後，點擊內部檔案時因無 MOTW 標記而順利繞過防護。
2. 現代防護修補：
   - 微軟在 Windows 10/11 最新累積更新中已全面修補此邏輯漏洞，強制掛載之 ISO/VHD 內層檔案自動繼承 MOTW 標籤。

三、企業管理員透過 GPO 徹底消除巨集威脅之配置：
單純依賴使用者個人判斷是不可靠的，資訊處應在 Active Directory 部署強制性 GPO：
1. 安裝 Microsoft 365 / Office 系統管理範本 (ADMX)：
   - 導航路徑：【使用者設定】->【系統管理範本】->【Microsoft Word/Excel 2016】->【Word/Excel 選項】->【安全性】->【信任中心】。
2. 強制啟用關鍵策略：
   - 啟用原則：`封鎖來自網際網路的 Office 檔案中的巨集執行 (Block macros from running in Office files from the Internet)`。此原則一經啟用，使用者連手動點擊「啟用內容」的按鈕都會被隱藏，徹底剝奪執行權利。
   - 啟用原則：`VBA 巨集通知設定 -> 停用所有巨集，並且不顯示通知`（全域禁用，除經內部企業 PKI 簽章核可之受信任發行者巨集外）。
3. 搭配 ASR 攻擊表面縮小規則：
   - 在 Defender 啟用 ASR 規則：`封鎖所有 Office 應用程式建立子進程` 與 `封鎖 Office 建立可執行內容`，達成多重縱深防禦。""",
     "PowerShell: Get-Item file.docx -Stream *; GPO: Block macros from running in Office files from the Internet",
     "考場關鍵詞：Mark of the Web (MOTW)、NTFS 替代資料串流 (ADS)、Zone.Identifier:3、ISO/VHD 封裝逃避、GPO 強制封鎖網際網路巨集、ASR 規則。"),

    (214, "端點鑑識 (記憶體注入攻擊)",
     "【申論題】進階惡意程式常採用「行程注入（Process Injection）」技術（如 DLL Injection、Process Hollowing 或 Process Doppelgänging）將惡意代碼注入合法系統行程（如 `svchost.exe`, `explorer.exe`），以實現身分隱匿並繞過基於檔案路徑的白名單。請說明行程挖空（Process Hollowing）的攻擊執行步驟、資安人員如何利用工具或 EDR 發現行程記憶體中的異常（如 PAGE_EXECUTE_READWRITE 屬性），以及如何應對處置。",
     ["闡述 Process Hollowing 攻擊四大步驟：建立掛起合法進程 -> 卸載原始代碼 -> 寫入惡意代碼 -> 恢復執行緒",
      "記憶體屬性鑑識核心：尋找私有且具備可執行寫入權限 (PAGE_EXECUTE_READWRITE / RWX) 的異常記憶體分頁",
      "鑑識工具實務：使用 Volatility (malfind 外掛) 或 Process Hacker / Process Explorer 檢視 Memory Regions",
      "EDR 處置：終止父子進程、傾印記憶體代碼萃取 C2 配置並全網隔離受害端點"],
     [("Process Hollowing 攻擊步驟精準度 (35%)", "能完整且精確寫出 CreateProcess(CREATE_SUSPENDED)、NtUnmapViewOfSection 等核心 API"),
      ("記憶體屬性與鑑識指標掌握 (35%)", "深刻指出 RWX 權限分頁與缺乏硬碟映對檔案 (Unmapped Memory) 之特徵"),
      ("工具操作與 EDR 應變能力 (30%)", "具體說明 malfind 語法與 EDR 記憶體掃描機制")],
     """【標準答題架構與滿分範本】
一、行程挖空（Process Hollowing）攻擊技術四步驟：
攻擊者為了讓惡意代碼看似在正常的微軟系統程式下執行，採用掏空合法進程代碼的經典技術：
1. 建立掛起行程 (Create Suspended Process)：
   - 呼叫 `CreateProcess` API 啟動一個合法的系統二進位檔（如 `svchost.exe`），但帶入參數 `CREATE_SUSPENDED` (0x4)。此時系統為其建立進程結構與虛擬位址空間，但主執行緒處於暫停狀態。
2. 挖空原始記憶體 (Hollowing / Unmapping)：
   - 調用未公開底層 API `NtUnmapViewOfSection` 或 `ZwUnmapViewOfSection`，將目標進程記憶體中原本合法的可執行映像檔 (Image Section) 強制卸載掏空。
3. 注入惡意代碼 (Allocation & Writing)：
   - 調用 `VirtualAllocEx` 在該被掏空的進程空間內重新配置記憶體，並賦予可讀寫可執行權限；接著調用 `WriteProcessMemory` 將攻擊者的惡意二進位代碼（Payload）寫入該記憶體空間。
4. 重定向入口點並恢復執行 (Resume Thread)：
   - 調用 `SetThreadContext` 修改主執行緒的指令指標暫存器 (EIP/RIP)，使其指向惡意代碼的入口點位址；最後調用 `ResumeThread` 喚醒執行緒，惡意程式在合法進程外衣偽裝下開始狂暴運作。

二、記憶體鑑識技術指標與異常辨識：
資安人員排查隱蔽進程時，尋找以下三大鐵證指標：
1. 異常記憶體保護屬性 (PAGE_EXECUTE_READWRITE / RWX)：
   - 正常軟體的代碼段為唯讀且可執行 (RX)，數據段為可讀寫 (RW)。若進程內部出現同時具備「可寫入且可執行 (RWX)」的記憶體分頁，99% 為 Shellcode 注入痕跡。
2. 缺乏對應實體硬碟檔案 (Unmapped / Private Memory)：
   - 正常的 DLL 或 EXE 載入記憶體時，記憶體型態標註為 `MEM_IMAGE` 且對應實體硬碟路徑。若可執行代碼位於 `MEM_PRIVATE` (私有堆疊) 且無對應硬碟檔案，即為無檔案注入典型特徵。
3. 鑑識工具實戰：
   - 使用 Process Explorer：開啟可疑進程 -> 點選【Threads】檢視起始位址是否指向無模組名稱的空白記憶體區塊；或在【Memory】索引標籤過濾 Protection 為 RWX 的區段。
   - 使用 Volatility 記憶體鑑識框架：下達 `python vol.py -f mem.raw windows.malfind`，該外掛會自動掃描全系統具備 RWX 屬性且包含 PE 標頭 (MZ 標誌) 的可疑注入分頁並傾印出 Hex 代碼。

三、EDR 即時處置與防堵方案：
1. 啟用 MDE 端點記憶體保護與 Exploit Guard：
   - 開啟 Arbitrary Code Guard (ACG)：在核心層禁止進程動態生成或修改可執行代碼，直接封殺 VirtualAllocEx 賦予 RWX 的途徑。
2. 終止與隔離：
   - EDR 在偵測到跨進程寫入記憶體時即刻終止目標 PID，並自動對受害主機執行 EDR 網路隔離，防止後門連向境外 C2 控制站。""",
     "Volatility: vol.py -f dump.raw windows.malfind; Process Explorer: Properties -> Threads -> Start Address",
     "考場關鍵詞：Process Hollowing、CREATE_SUSPENDED、NtUnmapViewOfSection、PAGE_EXECUTE_READWRITE (RWX)、Volatility malfind、ACG 保護。"),

    (215, "勒索軟體防護 (雙重勒索與外洩預防)",
     "【申論題】現代勒索軟體集團（如 LockBit, BlackCat）全面演化為「雙重勒索（Double Extortion）」甚至「三重勒索（Triple Extortion）」，傳統僅依賴離線備份的防護架構已無法全面抵禦資料公開與外洩威脅。請詳細說明雙重勒索的攻擊作戰流程、分析攻擊者在加密前如何進行「資料探勘與滲出（Data Exfiltration）」，以及集保結算所應如何建構包含「端點 DLP、網路出境流量過濾與微切分」的立體防外洩機制。",
     ["分析雙重勒索（加密 + 外洩曝光脅迫）與三重勒索（+ 癱瘓性 DDoS 施壓）之戰術威脅",
      "剖析攻擊者在端點使用之資料探勘工具（如 AdFind, Advanced IP Scanner）與傳輸工具（rclone, Mega, MEGAcmd）",
      "建構端點 DLP 內容識別與周邊防護",
      "出境流量深層檢視 (Egress Filtering)：封鎖公有免費網盤連線、偵測異常高流量上傳與 DNS 通道"],
     [("現代勒索軟體演進趨勢掌握 (35%)", "精準論述雙重與三重勒索帶給金融機構商譽與個資法規之毀滅性衝擊"),
      ("攻擊者竊密手法與工具鏈剖析 (35%)", "具體指出 rclone、MEGA 濫用手法與高熵值流量特徵"),
      ("立體防外洩架構之完整性 (30%)", "涵蓋端點 DLP、出境管制、微切分與不可篡改備份")],
     """【標準答題架構與滿分範本】
一、雙重勒索與三重勒索戰術演化威脅：
1. 傳統勒索 vs 現代雙重勒索：
   - 過去勒索病毒僅破壞系統可用性（Availability），企業可憑藉離線備份還原拒付贖金。
   - 現代黑客集團（RaaS）發動「雙重勒索」：在啟動破壞性加密之前，先潛伏內部數週至數月，探勘並竊取數十 GB 甚至 TB 級的機敏客戶個資、交易記錄與財務底稿。即便企業還原系統，黑客威脅在暗網「外洩專區 (DLS, Data Leak Site)」公開資料，迫使企業面臨天價法規個資罰款與商譽全毀。
2. 三重勒索 (Triple Extortion)：
   - 黑客更進一步：向受害企業之上下游客戶或投資人直接寄信恐嚇施壓，並發動大規模 DDoS 癱瘓其對外官網，進行全方位極限極限施壓。

二、黑客資料探勘與滲出（Data Exfiltration）之手法與工具鏈：
1. 內部資料搜尋與打包：
   - 攻擊者入侵 OA 端點後，利用腳本搜尋檔名包含 `password`, `confidential`, `財務`, `集保戶` 之 Office/PDF 檔案。
   - 使用 WinRAR 或 7-Zip，並帶入密碼加密壓縮成數個分卷（如 `data.part01.rar`），藉以躲避防火牆傳統內容檢查。
2. 外部滲出通道 (Exfiltration Channels)：
   - 濫用合法雲端同步工具：利用開源同步工具 `rclone` 或 `MEGAcmd`，將加密壓縮包直接推送至攻擊者租用的 Mega、Dropbox、OneDrive 等合法公共雲端儲存，逃避 IP 黑名單。
   - 隱蔽通道：利用 DNS Tunneling 或 HTTPS 加密反向代理慢慢滲出數據。

三、集保結算所立體防外洩機制建構：
針對雙重勒索「先竊密、後加密」之特徵，資安防禦重心必須前移至「防竊密」：
1. 端點層級防護 (Endpoint DLP & Device Control)：
   - 部署 Microsoft Purview Endpoint DLP：針對機敏個資（身分證號、證券帳號）設定關鍵字與正則標籤，一旦發現使用者試圖拷貝至外接硬碟、未列管網頁或列印，即刻予以阻斷。
   - 封鎖未授權備份與同步工具：利用 WDAC 原則全面封鎖 rclone.exe、7z.exe 等未經簽章認可之壓縮與同步二進位工具。
2. 網路邊界出境流量管制 (Egress Filtering & Proxy Inspection)：
   - 預設拒絕出境流量：伺服器網段嚴格禁止任意連線網際網路 (Default Deny Outbound)。
   - 次世代防火牆與 Web Proxy 深度檢驗：啟用 SSL 封包解密 (SSL Inspection)，並在 URL 過濾規則中徹底封鎖所有「個人檔案儲存與分享 (File Sharing / Cloud Storage)」類別網站（如 Mega, MediaFire, WeTransfer）。
   - 異常大流量出境告警：SIEM 建立基線模型，當單一端點在短時間內向外部上傳超過 500MB 資料時，觸發高危告警並自動調用 SOAR 劇本實施連線阻斷。
3. 內網微切分 (Micro-segmentation)：
   - 落實零信任網絡劃分，OA 辦公端點網段與核心結算資料庫網段實施實體與虛擬防火牆嚴格隔離，禁止端點直接與資料庫直通，阻斷黑客內部探勘路徑。""",
     "Firewall Policy: Block URL Category 'Personal Network Storage'; WDAC: Block rclone.exe; SIEM: Outbound Traffic > Threshold Alert",
     "考場關鍵詞：雙重勒索、暗網外洩站 DLS、rclone 竊密、Egress Filtering 邊界出境管制、SSL Inspection、微切分、端點 DLP。")
]

# We will append the next 30 questions to complete 50 questions
print(f"Loaded {len(PART_211_TO_250)} items in PART_211_TO_250.")
