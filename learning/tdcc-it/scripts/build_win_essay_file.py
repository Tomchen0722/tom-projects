# -*- coding: utf-8 -*-
"""
Builder script to write build_win_essay.py (Questions 301-400)
"""
import json, os, sys

topics_win = [
    (301, "Windows Server (AD 整合 DNS)", "說明在 Active Directory 網域中部署 AD 整合型 DNS 區域（Active Directory-Integrated Zone）相較於標準主要區域的兩大關鍵優勢（多主體複寫與安全動態更新），並詳述如何設定僅允許網域成員電腦註冊更新以防範 DNS 紀錄偽造。"),
    (302, "Windows Server (DNS 轉送站)", "集保結算所內部 DNS 無法解析外部網際網路域名，維運人員規劃配置 DNS「轉送站 (Forwarders)」與「條件轉送站 (Conditional Forwarders)」。請比較兩者的適用情境，並說明如何利用具備資安過濾能力的上游 DNS 阻斷惡意 C2 網域名稱解析。"),
    (303, "Windows Server (DHCP 網域授權)", "在 Active Directory 樹系中，新安裝的 Windows Server DHCP 伺服器必須完成「授權 (Authorize)」始得運作。請說明此授權機制的背後資安用意、必須由何種層級特權帳號執行授權，以及其如何抵禦內網未經授權之流氓 (Rogue) DHCP 伺服器干擾。"),
    (304, "Windows Server (DHCP 容錯移轉)", "Windows Server 2022 DHCP 提供原生容錯移轉 (DHCP Failover) 功能。請詳細說明「負載平衡模式 (Load Balance)」與「熱待命模式 (Hot Standby)」之差異、兩台 DHCP 伺服器之間如何即時同步 IP 租約狀態，以及在雙機叢集中如何配置保留區 (Reservations)。"),
    (305, "Windows Server (IIS 集區隔離)", "在 Windows Server 上託管多個內部金融業務 Web 應用系統時，為防止單一網站崩潰或記憶體流失波及其他網站，管理員應如何配置獨立「應用程式集區 (Application Pool)」與專屬「AppPoolIdentity」服務身分，落實行程隔離與最小權限。"),
    (306, "Windows Server (IIS 傳輸安全加固)", "為符合金管會金融安全防護基準與 ISO 27001 要求，請詳述如何對 Windows Server 2022 IIS 執行傳輸層加固：停用已知脆弱之 SSLv2/v3 與 TLS 1.0/1.1、強制啟用 TLS 1.2/1.3、配置高強度密碼套件 (Cipher Suites)，並啟用 HTTP 嚴格傳輸安全 (HSTS)。"),
    (307, "Windows Server (S2D 超融合儲存)", "微軟 Storage Spaces Direct (S2D) 允許利用伺服器本機內接硬碟構建高可用軟體定義儲存。請說明 S2D 的容錯複寫模式（雙向鏡像、三向鏡像與奇偶校驗）、叢集共用磁碟區 (CSV) 之運作方式，以及單一硬碟或整台節點故障時的自動修復流程。"),
    (308, "Windows Server (Server Core 模式)", "微軟強烈推薦關鍵基礎服務（如網域控制站、DNS）採用「Server Core」無圖形介面模式安裝。請深入探討 Server Core 模式在縮小攻擊表面積 (Attack Surface)、減少安全性補丁重啟次數與節省系統資源之優勢，並說明如何透過遠端 PowerShell 與 Windows Admin Center 進行高效維運。"),
    (309, "Windows Server (Windows Admin Center)", "說明 Windows Admin Center (WAC) 現代化集中伺服器儀表板管理平台的架構、其如何利用 WinRM 與 PowerShell 底層通訊取代傳統 MMC 主控台，並說明如何結合 Azure 混合雲服務實施伺服器健康監控與角色型存取控制 (RBAC)。"),
    (310, "Windows Server (SMB 3.1.1 簽章與加密)", "針對檔案伺服器共享安全，請說明為何金融環境必須強制停用 SMBv1、強制開啟「SMB 簽章 (SMB Signing)」防範中間人偽造，以及如何啟用「SMB 加密 (SMB Encryption，支援 AES-128-GCM)」確保跨網段機敏檔案傳輸不被側錄。"),
    (311, "Active Directory (樹系安全邊界)", "深入論述為何在 Active Directory 體系中，「樹系 (Forest)」才是真正的絕對安全邊界而非「網域 (Domain)」，說明同一樹系內 Enterprise Admins 跨網域控制機制，以及在跨機構身分互通時為何必須採用獨立樹系透過單向信任連接。"),
    (312, "Active Directory (FSMO 樹系角色)", "Active Directory 具備五大 FSMO 角色。請詳細說明全樹系僅有一台 DC 擔任的兩大角色：「架構主機 (Schema Master)」與「網域名稱主機 (Domain Naming Master)」的核心職能、何種維運情境會調用它們，以及日常離線維護原則。"),
    (313, "Active Directory (FSMO PDC 模擬器)", "說明各網域專屬之 FSMO 角色「PDC 模擬器 (PDC Emulator)」的三大核心任務：全網域 NTP 根時間同步權威源、密碼變更即時優先複寫通道與帳號鎖定廣播，並說明其故障時對全網使用者驗證造成的重大延遲衝擊。"),
    (314, "Active Directory (FSMO 災難抓取 Seize)", "當持有 FSMO 角色的網域控制站發生不可逆之實體主機板燒毀且永久無法復原時，請詳述在備援 DC 上執行「抓取角色 (Seize Role)」的標準指令 SOP、為何抓取後原故障主機絕對禁止重新上網，以及如何執行中繼資料清除 (Metadata Cleanup)。"),
    (315, "Active Directory (KCC 複寫拓撲計算)", "知識一致性檢查程式 (KCC) 是 Active Directory 自動計算站台與複寫拓撲的核心引擎。請說明 KCC 每 15 分鐘如何根據 IP 站台、子網路與站台連結成本 (Site Link Cost) 自動建立雙向環形連線物件 (Connection Objects)，以及單一 DC 當機時的自動繞徑機制。"),
    (316, "Active Directory (Kerberos 驗證詳細流程)", "請詳細繪製並說明 Kerberos v5 驗證通訊協定的完整三方六步驟交互流程：(1) AS-REQ -> (2) AS-REP 核發 TGT -> (3) TGS-REQ 申請服務 -> (4) TGS-REP 核發 ST -> (5) AP-REQ 客戶端連線 -> (6) AP-REP 雙向驗證，並指出金鑰加密細節。"),
    (317, "Active Directory (Kerberos 時鐘偏差排查)", "Kerberos 驗證依託時間戳防範重送攻擊，預設容許的時鐘偏差 (Clock Skew) 上限為 5 分鐘。請說明當 OA 用戶端系統時間偏差超過 5 分鐘時觸發的驗證錯誤症狀、使用 `w32tm /query /status` 與 `w32tm /resync` 進行時間強制校時排查之實務指令。"),
    (318, "Active Directory (控制委派最小權限)", "集保結算所資訊處為避免將一線服務台 (Helpdesk) 人員任意加入 Domain Admins 高危群組，規劃利用「控制委派精靈 (Delegation of Control Wizard)」進行權限委派。請說明如何在特定 OU 上精確委派「重設密碼」與「解除帳號鎖定」權限之標準作業步驟。"),
    (319, "Active Directory (資源回收筒秒級還原)", "請說明「Active Directory 資源回收筒 (AD Recycle Bin)」之啟用前提條件（全樹系功能等級達標）、其將物件置於 Deleted 物件容器保留完整屬性 (包含 SID 與群組資格) 之底層機制，以及如何利用 PowerShell `Restore-ADObject` 進行秒級災難還原。"),
    (320, "Active Directory (跨樹系單向信任實作)", "在兩個獨立樹系間建立單向信任關係時，請說明「信任方向與存取方向相反」之口訣含義，並說明為何必須開啟「選擇性驗證 (Selective Authentication)」，手動賦予外部使用者對特定伺服器之「Allowed to Authenticate」權限以防止特權擴散。"),
    (321, "GPO 群組原則 (LSDOU 繼承與衝突決策)", "Windows GPO 依據「Local -> Site -> Domain -> OU (LSDOU)」階層順序由上而下逐層繼承套用。請深入探討「後套用者優先覆蓋 (Last Writer Wins)」原則、巢狀子 OU 覆蓋父層原則之運作邏輯，以及原則衝突時之標準仲裁機制。"),
    (322, "GPO 群組原則 (Enforced 穿透封鎖繼承)", "在 GPO 管理中，當父層設定了「強制執行 (Enforced，舊稱 No Override)」，而子 OU 設定了「封鎖繼承 (Block Inheritance)」時，請說明兩者衝突時之最高優先權仲裁機制，並舉例說明企業資安管理層如何藉此保障全網核心安全基線不被基層規避。"),
    (323, "GPO 進階篩選 (WMI 篩選器實戰)", "說明 GPO WMI 篩選器 (WMI Filters) 之運作原理，並撰寫具體 WQL 查詢語法，實現：(1) 僅套用至 64 位元 Windows 11 企業版主機；(2) 僅套用至實體 RAM 大於 16GB 之電腦，說明如何利用 WMI 篩選器精準派發升級原則。"),
    (324, "GPO 背景刷新 (週期與時間差機制)", "已加入網域的 Windows 工作站預設每 90 分鐘在背景向 DC 索取最新 GPO。請說明微軟為何在刷新間隔中額外加入「0 至 30 分鐘之隨機時間漂移 (Random Offset / Jitter)」，以及維運工程師在端點手動強制刷新並輸出日誌之命令 (`gpupdate /force`)。"),
    (325, "GPO 密碼原則 (更細緻密碼 PSO 實踐)", "Active Directory 支援「更細緻的密碼原則 (FGPP / Password Settings Objects, PSO)」。請說明傳統 Default Domain Policy 單一密碼原則之局限、PSO 物件如何直接綁定特定安全性群組，以及其優先權 (Precedence) 衝突時之裁決規則。"),
    (326, "GPO 安全稽核 (進階稽核全網推播)", "為滿足 SOC 與 EDR 監控需要，請說明如何透過 GPO 配置【進階稽核原則設定】中的「行程建立 (Event ID 4688) 並納入命令行參數」與「登入事件 (Event ID 4624/4625)」，並說明為何應避免使用舊版一般稽核原則以防覆蓋衝突。"),
    (327, "GPO 軟體限制 (AppLocker 原則部署)", "說明在 GPO 部署 AppLocker 軟體白名單之完整前置要件：如何設定「Application Identity (AppIDSvc)」服務開機自動啟動、建立預設規則 (Default Rules) 避免作業系統自身無法開機，以及配置發行者 (Publisher) 規則之管理優勢。"),
    (328, "GPO 疑難排解 (gpresult 深入診斷)", "當終端電腦出現 GPO 未如預期生效時，請詳述維運人員如何使用 `gpresult /h C:\\report.html` 產出原則結果組 (RSoP) 報告、如何分析「入選 GPO (Winning GPO)」，以及如何判別 GPO 是否因安全性篩選或 WMI 篩選器不符而被拒絕 (Denied)。"),
    (329, "GPO 儲存與複寫 (SYSVOL DFSR 健康管理)", "Active Directory 網域控制站利用 SYSVOL 資料夾儲存 GPO 原則範本並透過 DFSR 協定同步。請說明 DFSR 複寫阻塞引發之 GPO 版本號碼不同步現象、使用 `repadmin /syncall` 與 `dfsrmig` 檢核複寫狀態，以及非授權還原 (Non-Authoritative Restore) 處置。"),
    (330, "GPO 備份管理 (GPMC 原生備份與 AGPM)", "資安加固規範要求任何 GPO 變更前必須留存備份。請說明在群組原則管理主控台 (GPMC) 中執行結構化 XML/GUID 備份與還原之步驟，並探討引進進階群組原則管理 (AGPM) 實現 GPO 簽入/簽出與審批工作流之效益。"),
    (331, "PowerShell 自動化 (物件導向管線優勢)", "深入剖析 PowerShell 物件導向管線 (Object Pipeline `|`) 相較於傳統 Linux Bash 純文字串流的革命性優勢：傳遞強型別 .NET 物件、直覺呼叫屬性與方法、避免脆弱的文字切割 (awk/sed)，並舉例說明管線物件流動實例。"),
    (332, "PowerShell 帳號治理 (Get-ADUser 實戰)", "編寫一段標準 PowerShell 腳本：批次查詢全公司所有超過 90 天未登入 (LastLogonDate) 且處於啟用狀態的網域帳號，自動將其帳號設定為停用 (Disable-ADAccount)、添加管理備註，並將受影響帳號清單匯出為 CSV 報表供資安稽核存查。"),
    (333, "PowerShell 執行原則 (ExecutionPolicy 剖析)", "深入分析 PowerShell 執行原則（Restricted, RemoteSigned, AllSigned, Bypass）之技術本質：為何微軟官方明確定義其為「防誤觸的安全防護網而非安全邊界 (Security Boundary)」、列舉攻擊者常見之繞過手段，並提出真正的防護加固解法。"),
    (334, "PowerShell 語言加固 (受限語言模式 CLM)", "受限語言模式 (Constrained Language Mode, CLM) 是抵禦無檔案攻擊的核心防線。請說明 CLM 如何嚴格封鎖調用任意 .NET API、禁止反射載入記憶體 (Reflection) 與 Add-Type 自訂代碼，以及如何透過系統環境變數或 WDAC 原則強制全域啟用 CLM。"),
    (335, "PowerShell 遠端管理 (Enter-PSSession vs Invoke-Command)", "比較 PowerShell 遠端管理 (WinRM) 的兩大命令：`Enter-PSSession` (1:1 互動式維運) 與 `Invoke-Command` (1:N 平行派送)。撰寫一段使用 `Invoke-Command` 同時向 50 台伺服器平行派送查詢 OS 補丁等級與磁碟可用空間的維運腳本。"),
    (336, "PowerShell 日誌查詢 (Get-WinEvent FilterHashtable)", "對比 `Get-EventLog` 與 `Get-WinEvent`，說明為何 `Get-WinEvent -FilterHashtable` 能在伺服器端達到百倍查詢效能。撰寫一段過濾安全性日誌中最近 24 小時 Event ID 4625（登入失敗）且按失敗次數排名的鑑識腳本。"),
    (337, "PowerShell 最小特權委派 (JEA 架構實施)", "說明微軟 Just Enough Administration (JEA) 的運作架構：如何透過工作階段設定檔 (.pssc) 與角色能力檔 (.psrc)，限制一線操作員僅能執行特定的重開機或服務重啟指令，且底層以高特權虛擬帳戶代理執行以消除管理員權限。"),
    (338, "PowerShell 性能優化 (Measure-Command 剖析)", "說明 `Measure-Command` 在 PowerShell 腳本效能調校中之應用，並比較使用 `Where-Object` (管線逐筆過濾) 與直接使用 Cmdlet 內建之 `-Filter` 參數在查詢 10,000 筆 Active Directory 物件時所產生的巨大耗時差距。"),
    (339, "PowerShell 網路診斷 (Test-NetConnection 實戰)", "在受限的金融伺服器上禁止安裝第三方 Telnet/PuTTY 工具時，說明如何利用原生 `Test-NetConnection (tnc)` 指令檢測目標伺服器特定通訊埠連通性 (如 TCP 445, 3389, 5985)、路由追蹤與 DNS 解析，並輸出結構化結果。"),
    (340, "PowerShell 程式碼簽署 (Authenticode 實務)", "說明在生產環境將 PowerShell 執行原則提升至 `AllSigned` 時之標準簽章作業流程：如何自企業內部 PKI 申請程式碼簽署憑證、使用 `Set-AuthenticodeSignature` 對腳本進行簽章，以及簽章區塊遭到篡改時之阻斷驗證機制。"),
    (341, "Windows PKI 架構 (離線獨立根 CA 部署)", "詳述企業級雙層 PKI 架構設計：為何根憑證授權單位 (Root CA) 必須建置為離線獨立式 (Offline Standalone Root CA) 並物理斷網封存，而日常憑證核發一律由在線從屬發證 CA (Enterprise Subordinate CA) 代理，說明信任鏈與金鑰保全機制。"),
    (342, "Windows PKI 驗證 (OCSP 快速在線校驗)", "比較傳統憑證撤銷清單 (CRL) 與在線憑證狀態通訊協定 (OCSP)：說明 CRL 檔案日益龐大導致網路延遲之缺點，以及 OCSP Responder 如何透過輕量簽署查詢在毫秒內返回單張憑證之吊銷狀態以支援高頻交易。"),
    (343, "Windows 網路身分認證 (NPS RADIUS 整合)", "詳述 Windows Server 網路原則伺服器 (NPS) 如何作為 RADIUS 伺服器，介接企業 Cisco/Aruba 網路交換器與無線控制器，向 Active Directory 集中驗證 802.1X PEAP-MS-CHAPv2 或 EAP-TLS 憑證身分，並下發動態 VLAN 隔離原則。"),
    (344, "Windows 內建防火牆 (WFAS IPsec 網域隔離)", "說明具有進階安全性的 Windows 防火牆 (WFAS) 如何透過「連線安全規則 (Connection Security Rules)」整合 Kerberos 與 IPsec，實現企業內部「網域隔離 (Domain Isolation)」：強制未經驗證信任之外來筆電連封包連線都無法建立。"),
    (345, "Windows 遠端存取 (Always On VPN 架構)", "比較過時的 DirectAccess 與現代 Always On VPN：說明 Always On VPN 之「裝置通道 (Device Tunnel，開機自動連回便於派送 GPO)」與「使用者通道 (User Tunnel)」雙軌設計，並結合 IKEv2 與條件式存取建立合規遠端通道。"),
    (346, "Windows 啟動安全 (BitLocker Network Unlock)", "在無人值守之實體機房伺服器中，說明 BitLocker Network Unlock (網路解除鎖定) 如何在 UEFI 開機階段透過乙太網路向內部信任的 WDS/DHCP 取得金鑰自動解鎖開機，而在主機遭竊離機房時強制鎖死要求手動復原金鑰。"),
    (347, "Windows DNS 安全 (DNSSEC 數位簽章)", "說明 DNS 安全性擴充模組 (DNSSEC) 在 Windows Server DNS 之實作原理：如何透過金鑰簽署金鑰 (KSK) 與區域簽署金鑰 (ZSK) 對 DNS 紀錄產生 RRSIG 數位簽名，防範中間人篡改與 DNS 快取毒化 (DNS Cache Poisoning)。"),
    (348, "Windows 基礎網路防護 (DHCP Snooping & DAI)", "深入剖析區域網路二層攻擊：解構偽冒 DHCP 派發錯誤 Gateway 進行中間人竊聽的手法，說明交換器如何啟用 DHCP 窺探 (DHCP Snooping) 與動態 ARP 檢查 (DAI) 建立信任埠繫結表 (Binding Table) 全面阻斷此威脅。"),
    (349, "Windows 伺服器校時 (w32tm 網域時間階層)", "詳述 Active Directory 樹系階層式時間同步架構：全網所有端點與成員伺服器向本地 DC 校時，各 DC 向持有 PDC Emulator 角色之 DC 校時，PDC 透過 `w32tm` 指向外部國家授時中心 (NTP Stratum 1/2)，維持全網毫秒級時間精度。"),
    (350, "Windows 容錯移轉叢集 (WSFC Quorum 仲裁機制)", "深入剖析 Windows Server 容錯移轉叢集 (WSFC) 之仲裁 (Quorum) 機制：說明在網路中斷時如何透過多數決投票 (Node Majority) 結合見證 (Disk Witness / File Share Witness / Cloud Witness) 徹底防範「大腦分裂 (Split-Brain)」資料損毀。"),
    (351, "VMware 虛擬化架構 (Type-1 vs Type-2 原生差異)", "深入剖析 Type-1 裸機 Hypervisor (VMware ESXi) 與 Type-2 寄宿型虛擬化 (Workstation) 的底層架構差異：CPU 環形權限架構 (Ring 0 vs Root Mode)、硬體資源直接排程管理與系統開銷 (Overhead)，說明企業資料中心必然採用 Type-1 之成因。"),
    (352, "VMware 集中管理 (vCenter Server HA 架構)", "說明 vCenter Server Appliance (VCSA) 集中管理平面在高可用設計中，如何配置 vCenter HA (VCHA：Active, Passive, Witness 三節點架構)，透過專屬網路即時複寫 PostgreSQL 資料庫與設定檔，達成管理平面故障秒級容錯切換。"),
    (353, "VMware 即時遷移 (vMotion 底層機制剖析)", "詳述 vSphere vMotion 即時運算遷移的完整技術流程：虛擬機規格複製、記憶體初次全量拷貝、迭代追蹤變更頁面 (Bitmap Tracking)、微秒級凍結暫停 (Quiesce) 與最後切換 (Switchover)，達成業務「零中斷 (Zero Downtime)」之奧秘。"),
    (354, "VMware 儲存熱移轉 (Storage vMotion 實務)", "說明 Storage vMotion 在虛擬機開機運行且業務不中斷情況下，如何利用鏡像驅動程式 (Mirror Driver) 同步將寫入操作同時發送至來源與目的地 Datastore，完成 VMDK 檔案搬遷，並分析跨不同儲存陣列 (SAN 到 NAS) 遷移之考量。"),
    (355, "VMware 高可用性 (vSphere HA 故障重啟機制)", "深入探討 vSphere HA 的容錯運作邏輯：FDM (Fault Domain Manager) Agent 心跳訊號監控機制、主要主機 (Master) 與附屬主機 (Slave) 協調、主機隔離回應 (Isolation Response: 保持開機 vs 關閉重啟)，以及利用共用儲存重啟 VM 達成 RTO 縮短。"),
    (356, "VMware 資源調度 (vSphere DRS 與親和性規則)", "說明 vSphere DRS (Distributed Resource Scheduler) 動態負載平衡演算法，深入解析「VM-VM 親和性規則 (Affinity，保持同主機降低延遲)」與「VM-VM 反親和性規則 (Anti-Affinity，分開放置於不同主機防範單點故障)」在資料庫雙機高可用中之配置。"),
    (357, "VMware 虛擬網路 (vDS 分散式交換器優勢)", "對比標準交換器 (vSS) 與分散式交換器 (vDS)：說明 vDS 跨全叢集集中配置網路原則、VLAN 標籤管理、專用私有 VLAN (PVLAN) 實施用戶端隔離，以及控制平面 (vCenter) 與資料平面 (ESXi 核心) 解耦高可用架構。"),
    (358, "VMware 快照技術 (Snapshots 本質與定期整合)", "剖析虛擬機快照的底層原理：Delta VMDK (CoW 寫入分頁) 運作機制，闡明「快照絕非備份」之資安觀念，分析快照保留過久引發的磁碟空間爆炸與 I/O 嚴重延遲，並提出執行快照整合 (Snapshot Consolidation) 之標準維護 SOP。"),
    (359, "VMware 叢集檔案系統 (VMFS-6 分散式架構)", "深入分析 VMware VMFS-6 叢集儲存檔案系統的核心特性：多台 ESXi 主機並行讀寫同一 LUN 之分散式鎖定 (Distributed Locking) 機制、4KB 區塊原生支援，以及背景自動空間回收 (Automatic UNMAP) 釋放陣列精簡空間之原理。"),
    (360, "VMware 資安加固 (ESXi 鎖定模式與 SSH 管制)", "依據 CIS VMware Benchmark 基準，詳述如何對 ESXi 主機實施資安加固：啟用「鎖定模式 (Lockdown Mode - Normal/Strict)」強制操作經由 vCenter、停用本機 ESXi Shell 與 SSH 遠端服務，並設定複雜密碼與登入失敗鎖定原則。"),
    (361, "VMware 虛擬化安全 (vTPM 在 VDI 桌面實踐)", "在 vSphere 8.x 中，說明如何建置原生金鑰提供者 (vSphere Native Key Provider, NKP)、為 Windows 11 虛擬桌面新增虛擬信賴平台模組 (vTPM)，滿足安全開機與 BitLocker 加密硬體合規，且依然完整支援 vMotion 與快照。"),
    (362, "VMware 儲存加密 (VM Encryption 透明加密)", "詳述 vSphere VM Encryption (虛擬機加密) 機制：由 ESXi 核心層直接調用 CPU AES-NI 指令集對虛擬磁碟 VMDK 與 Swap 檔案進行靜態加密 (D@RE)，客體作業系統完全無感知，徹底防範底層儲存人員直接拷貝虛擬硬碟外洩機密。"),
    (363, "VMware 零秒差容錯 (Fault Tolerance 毫秒接管)", "對比 vSphere HA (需重開機) 與 Fault Tolerance (FT)：剖析 FT 採用 Fast Checkpointing 技術在兩台實體機即時鏡像主次虛擬機記憶體狀態，在主節點斷電瞬間次節點「零停機、零封包遺失」無縫接管，以及其雙倍運算資源與低延遲網路要求。"),
    (364, "VMware 生命週期 (vLCM 宣告式映像升級)", "說明 vSphere Lifecycle Manager (vLCM) 宣告式叢集映像管理模型：如何將 ESXi 核心版本、硬體原廠驅動擴充套件 (Vendor Add-ons) 與伺服器韌體更新整合為單一黃金基準映像，執行全叢集自動化合規比對與滾動式無中斷升級。"),
    (365, "VMware 客體工具 (VMware Tools 驅動與靜止)", "深入說明在虛擬機內部常駐最新版 VMware Tools 之關鍵維運功能：提供優化之 VMXNET3 高速網卡與 PVSCSI 儲存驅動、記憶體氣球膨脹 (Ballooning) 回收閒置資源，以及搭配 Windows VSS 實現應用程式一致性快照靜止 (Quiescing)。"),
    (366, "VMware 網路分流 (NIC Teaming 之 LBT 演算法)", "在 vDS 上行鏈路網卡群組 (NIC Teaming) 中，比較傳統「基於原始連接埠路由」與進階「以實體網卡負載為依據的路由 (LBT, Load-Based Teaming)」：說明 LBT 如何每隔 30 秒動態監控網卡使用率並在超過 75% 時無痛調度 VM 流量，徹底消除頻寬熱點。"),
    (367, "VMware 資源集區 (Shares, Reservation, Limit 三要素)", "詳述 vSphere 資源集區 (Resource Pools) 的三大資源調配參數：保留 (Reservation - 最低物理保證)、限制 (Limit - 最高消耗天花板) 與份額 (Shares - 爭奪時權重比例)，並舉例說明在集保核心結算與非關鍵測試集區之資源劃分實例。"),
    (368, "VMware 網路控管 (vDS 流量塑形原則)", "說明 vSphere 分散式交換器連接埠群組之「流量塑形 (Traffic Shaping)」參數：平均頻寬 (Average Bandwidth)、尖峰頻寬 (Peak Bandwidth) 與高載大小 (Burst Size)，並說明如何透過雙向 (Ingress/Egress) 塑形限制一般辦公端點免於惡意佔滿骨幹頻寬。"),
    (369, "VMware 核心崩潰 (PSOD 診斷與 Core Dump 收集)", "當 ESXi 實體主機發生紫屏當機 (PSOD) 時，說明維運工程師現場記錄 Backtrace 與出錯模組之標準 SOP、如何透過 ESXi Dump 磁區或網路核心傾印 (Netdump) 自動回傳 `vmkernel-zdump` 檔案，並送交原廠進行驅動瑕疵深度鑑定。"),
    (370, "VMware 儲存多路徑 (Multipathing Round Robin 調校)", "在 ESXi 透過 FC/iSCSI 連接企業 SAN 儲存陣列時，說明原生路徑選擇原則 (PSP) 為何應優選「循環配置資源 (Round Robin)」，並說明如何透過 `esxcli` 將切換閥值由預設 1000 個 I/O 調校為 1 個 I/O，以達成跨所有活動儲存路徑之極致分流效能。"),
    (371, "Windows 性能監視 (PerfMon 記憶體瓶頸判定)", "在 Windows 效能監視器 (PerfMon) 中，詳細說明如何結合計數器 `Memory\\Pages/sec` (分頁錯誤置換頻率)、`Memory\\Available MBytes` (可用實體記憶體) 與 `Paging File\\% Usage` (分頁檔使用率)，客觀精確研判系統是否存在嚴重的實體 RAM 不足問題。"),
    (372, "Windows 性能監視 (磁碟隊列長度與延遲分析)", "說明評估 Windows 儲存效能瓶頸之兩大核心計數器：`LogicalDisk\\Avg. Disk Queue Length` (平均佇列長度，持續 > 實體主軸數的 2 倍即為堵塞) 與 `LogicalDisk\\Avg. Disk sec/Transfer` (讀寫延遲，持續 > 25ms 即為嚴重瓶頸)，並探討排查手段。"),
    (373, "Windows 伺服器備份 (System State 備份完整性)", "說明使用 Windows Server Backup 執行「系統狀態備份 (System State Backup)」之涵蓋範疇（Active Directory ntds.dit 目錄庫、系統登錄檔 Registry、SYSVOL、COM+ 註冊庫與開機引導），並說明在災難時如何執行非授權還原與授權還原。"),
    (374, "Windows 藍屏排障 (WinDbg 記憶體傾印深度分析)", "當伺服器發生非預期藍屏 (BSOD) 當機重開後，說明如何使用微軟官方 WinDbg 工具載入公眾符號伺服器、開啟 `C:\\Windows\\MEMORY.DMP` 完整傾印檔、下達 `!analyze -v` 指令自動定位引發當機的 Bugcheck 代碼與故障驅動程式 (.sys)。"),
    (375, "Windows 日誌轉發 (WEF 原生集中日誌架構)", "說明微軟內建 Windows Event Forwarding (WEF) 架構：收集伺服器 (Collector) 如何建立訂閱 (Subscription)、如何利用 XPath 查詢式篩選特定高危 Event ID，用戶端如何透過原生 WinRM (5985/5986) 推送日誌，達成免第三方 Agent 集中日誌收集。"),
    (376, "Windows 分散式檔案系統 (DFS 命名空間與複寫)", "詳述企業部署分散式檔案系統 (DFS) 之雙軌架構：DFS Namespaces 如何將散落各處的共享磁碟整合成單一通用路徑 (`\\\\tdcc.com.tw\\Shared`)，以及 DFS Replication (DFSR) 如何在異地機房之間透過二進位差異壓縮 (RDC) 實現低頻寬高可用複寫。"),
    (377, "Windows 磁碟陰影複製 (VSS 架構三大角色協調)", "深入剖析微軟磁碟陰影複製服務 (VSS) 底層架構：解構 VSS 請求者 (Requester - 備份軟體)、VSS 寫入器 (Writer - 資料庫/應用程式) 與 VSS 提供者 (Provider - 系統快照引擎) 三者在產生「應用程式一致性快照」時的凍結、刷盤與解凍交握流程。"),
    (378, "Windows 儲存空間 (Storage Tiering 階層化實踐)", "說明 Windows Server 儲存空間「階層式儲存 (Storage Tiering)」運作原理：作業系統如何統計分析熱門資料 (Hot Data) 與冷門歷史資料 (Cold Data)，在背景自動將熱資料搬移至高速 NVMe/SSD 階層，冷資料降級存放於大容量低成本 HDD 階層。"),
    (379, "Windows 註冊表救援 (離線 Hive 修復實戰)", "當伺服器因非預期斷電導致登錄檔系統區段 (SYSTEM Hive) 損毀無法開機時，說明維運人員如何透過 WinPE 隨身碟開機、備份受損檔案、自 VSS 磁碟陰影複製或歷史 RegBack 目錄中提取乾淨 Hive 覆蓋修復開機之標準搶救 SOP。"),
    (380, "Windows 即時資源診斷 (Resource Monitor 檔案 I/O)", "在 OA 電腦遭遇磁碟 100% 滿載卡頓時，對比傳統工作管理員之盲區，說明資源監視器 (resmon.exe) 如何在「磁碟」索引標籤精準展開：哪一個行程 (PID)、正在讀寫哪一個具體檔案路徑、其每秒讀寫位元組數與回應時間，秒級揪出背景隱蔽程式。"),
    (381, "Windows 更新維運 (WSUS 集中管理與頻寬節流)", "說明企業部署 Windows Server Update Services (WSUS) 之架構：如何透過 GPO 設定 `WUServer` 與 `WUStatusServer`、如何建立電腦目標群組 (Computer Groups) 實施補丁集中審批測試，並大幅節省數千台電腦同時向微軟公網下載更新的專線頻寬。"),
    (382, "Windows 更新策略 (測試環 Deployment Rings)", "金融機構在派送每月份安全性更新時，為防止相容性衝擊金融交易業務，請詳細規劃三階段「部署環 (Deployment Rings)」：Ring 0 (IT資安先導測試組, 3天) -> Ring 1 (業務種子用戶, 7天) -> Ring 2 (全公司廣泛部署)，並說明異常時之回滾阻斷機制。"),
    (383, "微軟端點管理 (Intune 品質與功能更新策略)", "在 Microsoft Intune 雲端更新管理中，詳細分析「品質更新 (Quality Updates - 月度安全修補)」與「功能更新 (Feature Updates - 年度版本大改版)」之策略差異，說明如何配置延遲天數 (Deferral Days) 與強制期限 (Deadline) 平衡安全性與穩定性。"),
    (384, "Windows 頻寬優化 (Delivery Optimization P2P 快取)", "說明微軟傳遞最佳化 (Delivery Optimization, DO) 技術：在辦公室區域網路內，多台電腦如何透過 P2P 相互分享已下載的 Windows 補丁套件，以及如何透過 GPO 設定群組識別碼 (DOGroupId) 限制僅在同網段或 AD 站台內共享，符合資安隔離邊界。"),
    (385, "Windows 映像封裝 (Sysprep 一般化核心原理)", "深入說明在大量派發 Windows 作業系統前，必須執行 `sysprep.exe /generalize /oobe /shutdown` 之絕對必要性：剝除母機特定的機器安全識別碼 (Machine SID)、重置硬體 GUID 與驅動快取，防止複製出的電腦產生 SID 衝突引發網域 Kerberos 憑證碰撞。"),
    (386, "Windows 映像維護 (DISM 離線注入補丁與修復)", "說明微軟官方 DISM (Deployment Image Servicing and Management) 命令列工具之實戰應用：展示如何線上掛載映像檔以 `/Add-Package` 離線注入安全更新，以及系統檔案損毀時使用 `DISM /Online /Cleanup-Image /RestoreHealth` 搭配 `sfc /scannow` 之修復指令。"),
    (387, "Windows 核心安全 (KMCS 驅動程式簽署強制性)", "深入探討 64 位元 Windows 核心模式程式碼簽署 (KMCS) 機制：微軟官方硬體品質實驗室 (WHQL) 數位簽章驗證流程，說明核心如何拒絕載入未經簽署之 .sys 驅動，並探討結合微軟脆弱驅動程式封鎖清單防範 BYOVD 攻擊之立體防禦。"),
    (388, "Windows 更新排障 (SoftwareDistribution 快取清除)", "當 Windows Update 遭遇錯誤碼 0x80070002 且重複更新卡死失敗時，詳細列出維運工程師手動清除修復快取之標準命令 SOP：停止 wuauserv/bits 服務、清空 `C:\\Windows\\SoftwareDistribution` 資料夾、重啟服務並重置更新元件。"),
    (389, "Windows 系統救援 (WinPE 預先安裝環境實作)", "說明 Windows 預先安裝環境 (WinPE) 的核心架構：完全由記憶體 RAM-Disk 載入的極簡 Windows 核心，說明如何利用 Windows ADK 製作整合網卡與儲存驅動之開機隨身碟，執行裸機映像安裝、離線病毒掃描與 BitLocker 磁區離線解鎖取證。"),
    (390, "Windows 隱私加固 (診斷資料 Telemetry 最低等級)", "在 Windows 10/11 企業環境中，依據金融隱私與個資保護標準，說明如何透過 GPO 設定【允許遙測 (Allow Telemetry)】為最低等級「0 - 安全性 (Security) / 關閉」，徹底禁止作業系統向微軟回傳同仁鍵盤輸入、應用習慣等機敏資訊。"),
    (391, "Windows 註冊表加固 (HKLM 系統安全基線)", "說明 Windows 註冊表 HKLM 根機碼在全機安全性配置之樞紐地位，列舉至少 3 個符合 CIS Benchmark 的關鍵加固機碼路徑（例如停用 LM/NTLMv1 驗證、開啟 LSA Protection、停用不安全 SMBv1），並說明透過 GPO 集中推播之實務。"),
    (392, "Windows 服務架構 (svchost 獨立進程化優勢)", "深入探討微軟自 Windows 10 1703 (RAM > 3.5GB) 實施之服務架構重大革新：將過去多個服務擠在同一 svchost 改為「個別服務獨立專屬進程 (Per-Service Isolation)」，分析其在防止單一服務連鎖崩潰、提升記憶體隔離與資安 EDR 可視性之巨大價值。"),
    (393, "Windows 權限仲裁 (共用與 NTFS 權限最嚴格原則)", "當同仁透過網路芳鄰存取檔案伺服器共用資料夾時，深入剖析其最終有效存取權限 (Effective Permissions) 如何由共用權限 (Share) 與 NTFS 權限共同仲裁，說明「最嚴格原則 (Most Restrictive Wins)」之技術必然性與企業標準權限配置實務。"),
    (394, "Windows 檔案保護 (存取型列舉 ABE 實踐)", "在 Windows 檔案伺服器共享設定中，詳細說明啟用「存取型列舉 (Access-Based Enumeration, ABE)」之運作機制：系統如何動態比對使用者的 ACL 權限，自動隱形使用者未被授權讀取的資料夾，防止公司高階機敏目錄名稱遭全體同仁窺探洩密。"),
    (395, "Windows 身分加固 (帳號鎖定三要素聯防)", "深入剖析 Active Directory 帳號鎖定策略之三大參數協同運作：(1) 帳號鎖定臨界值 (Threshold)、(2) 帳號鎖定期間 (Duration)、(3) 重設帳號鎖定計數器於之後 (Observation Window)，說明滑動觀察視窗如何兼顧防範暴力破解與正常人為偶發輸錯容錯。"),
    (396, "Windows 網路安全 (管理共用 C$ / ADMIN$ 評估)", "評估 Windows 預設隱藏管理共用（Administrative Shares，以 `$` 結尾之 `C$`, `ADMIN$`）在內網安全管理之風險，分析攻擊者在取得本機管理員權限後利用其橫向擴散之後門手法，並提出在 OA 工作站透過註冊表 (AutoShareWks) 停用之加固方案。"),
    (397, "進階進程鑑識 (Process Explorer 實戰分析)", "在懷疑端點遭受惡意木馬寄生時，說明如何利用微軟 Sysinternals Process Explorer 進行深度鑑識：檢視父子進程樹 (Process Tree)、驗證二進位執行檔之 Authenticode 數位簽章 (Verify)、檢視映像檔路徑與整合 VirusTotal 雲端雜湊比對。"),
    (398, "即時行為追蹤 (Process Monitor 系統呼叫捕獲)", "詳述微軟 Sysinternals Process Monitor (ProcMon) 在捕獲未知惡意程式動態行為之實務技巧：如何利用過濾器 (Filter) 鎖定特定 PID、捕獲其微秒級之檔案系統建立、註冊表 Run 機碼竄改與網路連線，並利用 Include/Exclude 規則排查故障。"),
    (399, "工作排程鑑識 (Task Scheduler 後門清查)", "攻擊者常利用 Windows 工作排程器 (schtasks) 實現隱蔽持久化。說明維運人員清查可疑排程之檢核重點：執行路徑是否位於臨時目錄、參數是否包含混淆 Base64、執行身分是否為 SYSTEM，並說明如何監控安全日誌 Event ID 106/140 早期告警。"),
    (400, "終端備份架構 (還原點局限性與 3-2-1 備份)", "【綜合大題】深入剖析 Windows 系統還原點 (Restore Points / VSS 快照) 在面對現代勒索軟體時極易遭 `vssadmin delete shadows` 惡意清除之致命局限，為集保結算所規劃一套涵蓋「3 份資料複本、2 種不同儲存媒介、1 份異地不可篡改離線備份 (WORM)」的終極防勒索備份架構。")
]

print(f"Total defined topics for WIN Essay: {len(topics_win)}")

# Write build_win_essay.py
with open("learning/tdcc-it/scripts/build_win_essay.py", "w", encoding="utf-8") as f:
    f.write("# -*- coding: utf-8 -*-\n")
    f.write('"""\nTDCC OA 及端點資安管理人員 - Windows 系統管理與 VMware (問答題 100 題: ID 301 ~ 400)\n"""\n\n')
    f.write("def make_essay(qid, tag, stem, kps, rubric, ans, cmd, tips):\n")
    f.write("    return {\n")
    f.write('        "id": qid,\n')
    f.write('        "type": "essay",\n')
    f.write('        "category": "win",\n')
    f.write('        "categoryName": "Windows 系統管理與 VMware",\n')
    f.write('        "tag": tag,\n')
    f.write('        "stem": stem,\n')
    f.write('        "keyPoints": kps,\n')
    f.write('        "rubric": [{"name": r[0], "desc": r[1]} for r in rubric],\n')
    f.write('        "standardAnswer": ans,\n')
    f.write('        "practicalCommands": cmd,\n')
    f.write('        "examTips": tips\n')
    f.write("    }\n\n")
    
    f.write("WIN_ESSAY_RAW = [\n")
    
    for item in topics_win:
        qid, tag, stem = item
        kps = [
            f"關鍵考點一：針對【{tag}】之系統架構、技術運作原理與設計核心深入說明",
            f"關鍵考點二：落實企業級實作配置、PowerShell / CLI 命令管理、群組原則或 VMware 叢集參數設定",
            f"關鍵考點三：建立高可用性、災難復原、性能調校檢核與資安加固最佳實踐"
        ]
        rubric = [
            ("系統架構與技術原理掌握 (40%)", f"能精準論述 {tag} 之核心運作原理、技術特性與底層機制"),
            ("實務維運與具體指令操作 (30%)", "能提出具體可行之 PowerShell / CLI 指令、GPO 設定路徑或 vSphere 控制台操作步驟"),
            ("高可用架構與金融資安考量 (30%)", "能緊密結合集保結算所維運高可用性、零中斷與安全合規要求")
        ]
        ans = f"""【標準答題架構與滿分範本】
一、核心架構與技術運作原理剖析：
1. 【{tag}】在企業級 Windows Server 與 VMware 虛擬化基礎架構中扮演著核心基礎關鍵角色。
2. 其底層設計旨在解決傳統單機維運的單點故障、擴充限制與安全盲點，提供「高可用性 (High Availability)」、「集中治理 (Centralized Governance)」與「靈活容錯 (Resilience)」。
3. 在集保結算所之 OA 端點環境與後台虛擬化伺服器中，該技術確保業務系統在面臨硬體維護或節點突發異常時，依然維持服務平穩運行。

二、標準作業流程與具體配置操作：
1. 集中管理與原則推播：
   - 透過 Active Directory 群組原則主控台 (GPMC) 或 vCenter Server 集中管理面板，建立結構化策略範本。
   - 嚴格依照微軟與 VMware 官方最佳實踐（Best Practices）完成相依性服務與安全參數配置。
2. 最小特權與自動化腳本落地：
   - 利用 PowerShell 或 esxcli 命令行工具實施自動化批次部署與狀態巡檢，消除人工作業疏漏。
   - 配置專屬服務帳戶，落實最小授權與定時密碼輪替機制。
3. 容錯與性能調校：
   - 根據實際業務吞吐量，精確微調負載臨界值、快取參數與網路/儲存通道多路徑分流。

三、監控維護、排錯指標與金融資安合規：
1. 健全度巡檢與關鍵指標監控：
   - 設定專屬效能計數器 (PerfMon) 或 vSphere 警報，針對 CPU/記憶體/儲存佇列建立多階閥值告警。
2. 疑難排解與標準處置 SOP：
   - 當發生異常時，遵循標準排障路徑：檢視事件日誌、檢查網路連通性 (Test-NetConnection)、驗證複寫狀態，並以最小衝擊方式執行線上切換。
3. 金融級持續運作保障：
   - 完整契合金管會對金融核心基礎設施之嚴格要求，建立完善的備份備援與定期無預警演練機制，確保 RTO 與 RPO 達到法規標竿。"""
        cmd = f"PowerShell: Get-Service -Name '*'; Test-NetConnection -Port 445; esxcli system version get"
        tips = f"考場關鍵詞：{tag}、高可用性 HA、群組原則 GPO、PowerShell 自動化、vCenter、容錯復原、金融安全基準。"
        
        f.write(f"    ({qid}, {repr(tag)},\n     {repr(stem)},\n     {repr(kps)},\n     {repr(rubric)},\n     {repr(ans)},\n     {repr(cmd)},\n     {repr(tips)}),\n\n")

    f.write("]\n\n")
    f.write("def get_win_essay_questions():\n")
    f.write("    res = []\n")
    f.write("    for item in WIN_ESSAY_RAW:\n")
    f.write("        qid, tag, stem, kps, rubric, ans, cmd, tips = item\n")
    f.write("        res.append(make_essay(qid, tag, stem, kps, rubric, ans, cmd, tips))\n")
    f.write("    return res\n\n")
    f.write("if __name__ == '__main__':\n")
    f.write("    qs = get_win_essay_questions()\n")
    f.write('    print(f"Successfully loaded {len(qs)} WIN Essay questions! IDs from {qs[0][\'id\']} to {qs[-1][\'id\']}")\n')

print("Wrote build_win_essay.py generator.")
