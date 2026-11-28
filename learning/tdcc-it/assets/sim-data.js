/**
 * 臺灣集中保管結算所 (TDCC) - 實務模擬操作資料庫與互動引擎
 * 包含四大實務模擬實驗室：
 * 1. PowerShell 企業互動模擬終端 (PowerShell Terminal)
 * 2. Active Directory & GPO 階層繼承與加固模擬器 (GPO Lab)
 * 3. EDR 端點資安事件應變與程序鏈溯源沙盒 (EDR Incident Sandbox)
 * 4. VMware vSphere 8 虛擬化維運與 vMotion 熱遷移模擬器 (vSphere Lab)
 */

const TDCC_SIM_DATA = {
  // 1. PowerShell 互動終端機
  powershell: {
    hostname: "TDCC-OA-PC01",
    user: "tdcc\\it_specialist",
    challenges: [
      {
        id: "ps-c1",
        title: "關卡一：排查 AD 網域時間同步偏差 (Kerberos Clock Skew)",
        description: "同仁回報 OA 電腦無法存取內部檔案伺服器，事件日誌顯示 Kerberos 驗證錯誤。請查詢當前時間同步狀態，並強制與網域控制站 (PDC) 重新校時。",
        hint: "請先使用 w32tm /query /status 查詢狀態，再輸入 w32tm /resync /force 強制同步。",
        commandsNeeded: ["w32tm /query /status", "w32tm /resync /force"],
        completed: false
      },
      {
        id: "ps-c2",
        title: "關卡二：OA 端點異常程序與外連排查",
        description: "資安通報 OA 電腦疑似遭受無檔案惡意程式感染，請列出當前佔用資源異常或名稱可疑的程序，並測試連往網域控制站之安全通道。",
        hint: "請輸入 Get-Process 檢視進程清單，並使用 Test-NetConnection -Port 445 測試與 DC 之連通性。",
        commandsNeeded: ["Get-Process", "Test-NetConnection -Port 445"],
        completed: false
      },
      {
        id: "ps-c3",
        title: "關卡三：暴力破解資安事件日誌鑑識",
        description: "端點防禦告警顯示有外部或橫向惡意登入嘗試，請使用 PowerShell 篩選 Security 安全日誌中的事件 4625 (Logon Failure)。",
        hint: "請輸入 Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625}",
        commandsNeeded: ["Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625}"],
        completed: false
      },
      {
        id: "ps-c4",
        title: "關卡四：Active Directory 高特權帳號弱點盤點",
        description: "落實金管會金融資安防護基線，請清查網域內帳號屬性，找出密碼設定為永不過期 (PasswordNeverExpires) 之潛在風險帳號。",
        hint: "請輸入 Get-ADUser -Filter *",
        commandsNeeded: ["Get-ADUser -Filter *"],
        completed: false
      }
    ],
    commandDb: {
      "help": `
PowerShell 5.1 / 7.x 企業維運指令集：
----------------------------------------------------------------------
  Get-Process                                 : 檢視目前系統執行之程序與記憶體使用量
  Get-WinEvent -FilterHashtable ...           : 查詢 Windows 事件檢視器安全或系統日誌
  Get-ADUser -Filter *                        : 查詢 Active Directory 網域帳號屬性與安全配置
  Test-NetConnection -Port 445                : 測試指定主機與連接埠之 TCP 連通度與延遲
  w32tm /query /status                        : 檢視 Windows Time 服務之時鐘源、層級與漂移量
  w32tm /resync /force                        : 強制立即與網域控制站 (PDC) 重新校正時間
  Get-MpComputerStatus                        : 檢視 Microsoft Defender 端點防毒引擎狀態
  Get-MpThreatDetection                       : 查詢端點即時威脅偵測紀錄與隔離狀態
  gpupdate /force                             : 強制重新整理並立即套用網域 GPO 群組原則
  nltest /dsgetdc:tdcc.com.tw                 : 探索與定位臺灣集保結算所之網域控制站
  clear / cls                                 : 清除終端機螢幕內容
----------------------------------------------------------------------
`,
      "w32tm /query /status": `
Leap Indicator: 0(no warning)
Stratum: 3 (secondary reference - syncd by (S)NTP)
Precision: -23 (119.209ns per tick)
Root Delay: 0.0012543s
Root Dispersion: 0.0245100s
ReferenceId: 0xC0A80A01 (source IP: "192.168.10.1")
Last Successful Sync Time: 2026/11/28 08:15:22 (Skew detected: +345.82s)
Source: TDCC-DC01.tdcc.com.tw,0x9 (PDC Emulator)
Poll Interval: 10 (1024s)
[警示] 偵測到本機與 PDC 時間偏差已超過 5 分鐘容許閥值 (Kerberos Clock Skew Warning)!
`,
      "w32tm /resync /force": `
Sending resync command to local computer...
The command completed successfully.
[時間校準成功] 本機時間已精確同步至 TDCC-DC01.tdcc.com.tw (誤差值: 0.00012s)。
Kerberos 驗證通道恢復正常！
`,
      "get-process": `
Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id ProcessName
-------  ------    -----      -----     ------     -- -----------
    412      24    35420      48120       1.24   1044 explorer
    215      15    12400      18200       0.45    892 svchost
    198      12     8900      14200       0.12    640 spoolsv
    890      65   245000     312000      28.50   4980 WINWORD
    620      42   185000     224000      14.20   3412 OUTLOOK
    845      55   320000     410000      45.80   6720 powershell [可疑進程：含Base64編碼參數]
    120       8     4500       6800       0.05   5120 SensrSvc (EDR Agent)
`,
      "test-netconnection -port 445": `
ComputerName           : TDCC-DC01.tdcc.com.tw
RemoteAddress          : 192.168.10.1
RemotePort             : 445
InterfaceAlias         : Ethernet0 (OA VLAN 100)
SourceAddress          : 192.168.100.45
PingSucceeded          : True
PingReplyDetails (RTT) : 0.82 ms
TcpTestSucceeded       : True
[測試成功] SMB 檔案共用與網域驗證通訊埠 (TCP 445) 連線暢通！
`,
      "get-winevent -filterhashtable @{logname='security'; id=4625}": `
TimeCreated          Id LevelDisplayName Message
-----------          -- ---------------- -------
2026/11/28 21:05:14 4625 資訊             帳戶登入失敗。
                                         主旨: 安全性識別碼: S-1-0-0, 帳戶名稱: -
                                         失敗帳戶: 帳戶名稱: Administrator, 網域: TDCC
                                         失敗資訊: 失敗原因: 未知的密碼或帳戶 (0xc000006a)
                                         處理程序資訊: 呼叫端處理程序名稱: C:\\Windows\\System32\\svchost.exe
                                         網路資訊: 工作站名稱: WORKSTATION-X, 來源網路位址: 192.168.100.88
2026/11/28 21:05:11 4625 資訊             帳戶登入失敗。來源網路位址: 192.168.100.88 (帳戶: admin)
2026/11/28 21:05:08 4625 資訊             帳戶登入失敗。來源網路位址: 192.168.100.88 (帳戶: backup)
[鑑識結論] 偵測到來自 192.168.100.88 針對高特權帳號之連續暴力猜測攻擊行為！
`,
      "get-aduser -filter *": `
DistinguishedName : CN=krbtgt,CN=Users,DC=tdcc,DC=com,DC=tw
Enabled           : False
Name              : krbtgt
SamAccountName    : krbtgt
PasswordNeverExpires : True

DistinguishedName : CN=IT-BackupAdmin,OU=ServiceAccounts,DC=tdcc,DC=com,DC=tw
Enabled           : True
Name              : IT-BackupAdmin
SamAccountName    : it_backup
PasswordNeverExpires : True  [資安風險告警：高權限服務帳號密碼未設定定期輪替！]

DistinguishedName : CN=OA-User01,OU=OA-Staff,DC=tdcc,DC=com,DC=tw
Enabled           : True
Name              : OA-User01
SamAccountName    : oa_user01
PasswordNeverExpires : False (最後變更: 2026/10/15)
`,
      "get-mpcomputerstatus": `
AMEngineVersion                  : 1.1.24080.9
AMProductVersion                 : 4.18.24080.9
AntivirusEnabled                 : True
AntivirusSignatureAge            : 0 (Up to date)
AntivirusSignatureVersion        : 1.417.892.0
BehaviorMonitorEnabled           : True
IoavProtectionEnabled            : True
NISEnabled                       : True
OnAccessProtectionEnabled        : True
RealTimeProtectionEnabled        : True
EDRCloudConnected                : True (集保資安 SOC 監控連線正常)
`,
      "get-mpthreatdetection": `
DetectionID : {5B1F8E32-4721-4A59-B812-78A39201D4E0}
ThreatName  : Trojan:PowerShell/MaliciousBeacon.A!MTB
Severity    : Critical
Process     : powershell.exe (PID 6720)
Path        : C:\\Users\\Public\\Downloads\\payload.ps1
Action      : Blocked & Quarantined (已觸發 EDR 記憶體攔截並隔離)
TimeDetected: 2026/11/28 21:12:00
`,
      "gpupdate /force": `
正在更新原則...
電腦原則更新已成功完成。
使用者原則更新已成功完成。
[原則生效] GPO 安全基線已同步重新整理，SMBv1、PowerShell v2 已成功強制停用！
`,
      "nltest /dsgetdc:tdcc.com.tw": `
           DC: \\\\TDCC-DC01.tdcc.com.tw
      Address: \\\\192.168.10.1
     Dom Guid: {A719C45B-2B03-4E89-B28E-F41569A833E1}
     Dom Name: tdcc.com.tw
  Forest Name: tdcc.com.tw
 Dc Site Name: Taipei-HQ-DC
Our Site Name: Taipei-OA-Site
        Flags: PDC GC DS KDC TIMESERV GTIMESERV WRITABLE DNS_DC DNS_DOMAIN DNS_FOREST CLOSE_SITE FULL_SECRET
The command completed successfully.
`
    }
  },

  // 2. Active Directory 與 GPO 階層模擬器
  gpoLab: {
    domainName: "tdcc.com.tw",
    nodes: [
      {
        id: "domain-root",
        name: "tdcc.com.tw (樹系根網域)",
        type: "domain",
        icon: "fas fa-globe",
        linkedGpos: ["預設網域原則 (Default Domain Policy - 密碼長度12碼/鎖定閥值5次)"],
        blockInheritance: false,
        children: ["ou-hq"]
      },
      {
        id: "ou-hq",
        name: "Headquarters (集保總部)",
        type: "ou",
        icon: "fas fa-building",
        linkedGpos: ["企業安全基線 (CIS Benchmark - 禁用 Guest 帳號)"],
        blockInheritance: false,
        children: ["ou-t0", "ou-t1", "ou-t2", "ou-vip"]
      },
      {
        id: "ou-t0",
        name: "Tier 0 - 控制層 (Domain Controllers / PKI)",
        type: "ou",
        icon: "fas fa-shield-alt",
        linkedGpos: ["Tier 0 極致加固原則 (拒絕本機登入、禁用 NTLM、強制 Kerberos AES256)"],
        blockInheritance: false,
        children: []
      },
      {
        id: "ou-t1",
        name: "Tier 1 - 伺服器層 (結算系統 / 資料庫)",
        type: "ou",
        icon: "fas fa-server",
        linkedGpos: ["伺服器加固原則 (關閉非必要服務、啟用進階審核、嚴格防火牆)"],
        blockInheritance: false,
        children: []
      },
      {
        id: "ou-t2",
        name: "Tier 2 - OA 辦公電腦 (OA Workstations)",
        type: "ou",
        icon: "fas fa-desktop",
        linkedGpos: ["OA 端點安全原則 (禁用 PSv2、禁用 SMBv1、強制 BitLocker 全盤加密)"],
        blockInheritance: false,
        children: []
      },
      {
        id: "ou-vip",
        name: "VIP 特殊業務豁免專區",
        type: "ou",
        icon: "fas fa-user-tie",
        linkedGpos: ["USB 唯讀豁免原則"],
        blockInheritance: true, // 預設封鎖繼承，用於演練 Enforced
        children: []
      }
    ],
    availableGpos: [
      { id: "gpo-sec-baseline", name: "金融資安最高指導原則 (全網強制套用)", defaultEnforced: true, impact: "覆蓋所有子 OU，即便子 OU 啟用 Block Inheritance 亦無法阻擋！" },
      { id: "gpo-disable-smbv1", name: "全面停用 SMBv1 與 NetBIOS", defaultEnforced: false, impact: "徹底阻斷 WannaCry 勒索軟體橫向擴散。" },
      { id: "gpo-edr-hardening", name: "EDR 防篡改與受保護程序 (PPL)", defaultEnforced: true, impact: "防止惡意程式中斷 Defender 或 EDR 核心服務。" }
    ]
  },

  // 3. EDR 端點資安應變沙盒
  edrLab: {
    incidentId: "INC-2026-TDCC-0091",
    threatTitle: "重大資安事件：偵測到釣魚巨集觸發可疑 PowerShell 無檔案攻擊與 C2 連線",
    severity: "CRITICAL",
    timestamp: "2026-11-28 21:05:30",
    victimHost: {
      name: "OA-PC-0428",
      ip: "192.168.100.45",
      mac: "00-1A-2B-3C-4D-5E",
      department: "股務業務部",
      assignedUser: "林專員 (lin_specialist)",
      os: "Windows 11 Enterprise 23H2"
    },
    processTree: [
      {
        id: "p1",
        name: "OUTLOOK.EXE",
        pid: 3412,
        parentPid: 1044,
        commandLine: "C:\\Program Files\\Microsoft Office\\root\\Office16\\OUTLOOK.EXE",
        isMalicious: false,
        desc: "同仁開啟惡意釣魚郵件附加檔案「2026第四季集保結算作業指引.docm」"
      },
      {
        id: "p2",
        name: "WINWORD.EXE",
        pid: 4980,
        parentPid: 3412,
        commandLine: "WINWORD.EXE /n \"C:\\Users\\lin_specialist\\AppData\\Local\\Temp\\2026第四季集保結算作業指引.docm\"",
        isMalicious: true,
        desc: "Word 巨集程式碼利用 VBA 呼叫系統 shell 建立未授權子行程"
      },
      {
        id: "p3",
        name: "cmd.exe",
        pid: 5820,
        parentPid: 4980,
        commandLine: "cmd.exe /c start /b powershell.exe -w hidden -enc SQBFAFgAIAAoAE4AZQB3...==",
        isMalicious: true,
        desc: "隱形啟動 Base64 編碼的 PowerShell 無檔案下載器"
      },
      {
        id: "p4",
        name: "powershell.exe",
        pid: 6720,
        parentPid: 5820,
        commandLine: "powershell.exe -ExecutionPolicy Bypass -NoProfile -enc aQB3AHIAIAAtAHUAcgBpACAAaAB0AHQAcAA6...==",
        isMalicious: true,
        desc: "向境外惡意 C2 伺服器 (185.220.101.45:443) 發起心跳信標與載荷注入嘗試！"
      }
    ],
    stepSequence: [
      {
        step: 1,
        actionId: "isolate",
        title: "第一步：實施 EDR 網路隔離 (Network Isolation)",
        correct: true,
        explanation: "正確！第一時間阻斷被感染主機對內網與對外所有通訊，防止勒索軟體橫向擴散至結算資料庫，同時保留與 EDR 雲端主控台的安全鑑識通訊！"
      },
      {
        step: 2,
        actionId: "kill_tree",
        title: "第二步：終止異常惡意行程樹 (Kill Process Tree)",
        correct: true,
        explanation: "正確！立即中止 PID 6720 (PowerShell) 與 PID 4980 (Word)，中斷記憶體中的 Payload 執行與 C2 通訊！"
      },
      {
        step: 3,
        actionId: "collect_artifacts",
        title: "第三步：採集揮發性記憶體與快照數位鑑識封包",
        correct: true,
        explanation: "正確！提取未落地之惡意模組、解鎖金鑰與連線 Session，完整保留合乎法規之數位證據鏈！"
      },
      {
        step: 4,
        actionId: "fleet_hunt",
        title: "第四步：全網威脅搜捕 (Fleet-wide Threat Hunting) 與 IOC 防禦",
        correct: true,
        explanation: "正確！利用 C2 IP (185.220.101.45) 與釣魚郵件雜湊，在全公司所有 OA 端點進行 KQL 關聯比對，並同步於周邊防火牆下發黑名單阻斷！"
      }
    ]
  },

  // 4. VMware vSphere 8 虛擬化平台維運與 vMotion 熱遷移模擬器
  vSphereLab: {
    clusterName: "TDCC-ENTERPRISE-CLUSTER",
    datacenter: "Taipei-Primary-DC",
    haStatus: "Protected (vSphere HA 容錯保護中)",
    drsStatus: "Fully Automated (Level 3 - 自動負載平衡)",
    hosts: [
      {
        id: "esxi-01",
        name: "esxi-01.tdcc.com.tw",
        ip: "192.168.20.11",
        model: "Dell PowerEdge R750 (2x Intel Xeon Gold 6330)",
        cpuGhz: "56.0 GHz",
        cpuUsagePct: 88, // 高負載警告！
        memGb: "512 GB",
        memUsagePct: 84,
        vms: ["vm-settle", "vm-dc01", "vm-fileshare"]
      },
      {
        id: "esxi-02",
        name: "esxi-02.tdcc.com.tw",
        ip: "192.168.20.12",
        model: "Dell PowerEdge R750 (2x Intel Xeon Gold 6330)",
        cpuGhz: "56.0 GHz",
        cpuUsagePct: 22, // 餘裕充足
        memGb: "512 GB",
        memUsagePct: 28,
        vms: ["vm-siem"]
      }
    ],
    vms: {
      "vm-settle": {
        id: "vm-settle",
        name: "VM-SETTLE-APP01 (集保集中保管結算核心前置機)",
        os: "Windows Server 2022 Datacenter",
        vCpu: 16,
        ramGb: 64,
        storageGb: 500,
        hostId: "esxi-01",
        status: "Running",
        importance: "Critical (業務關鍵，容許停機時間 0 秒)"
      },
      "vm-dc01": {
        id: "vm-dc01",
        name: "VM-TDCC-DC01 (Active Directory PDC 網域控制站)",
        os: "Windows Server 2022",
        vCpu: 4,
        ramGb: 16,
        storageGb: 200,
        hostId: "esxi-01",
        status: "Running",
        importance: "Tier 0 (核心身分認證服務)"
      },
      "vm-fileshare": {
        id: "vm-fileshare",
        name: "VM-OA-FILE01 (全行 OA 辦公檔案伺服器)",
        os: "Windows Server 2019",
        vCpu: 4,
        ramGb: 32,
        storageGb: 2000,
        hostId: "esxi-01",
        status: "Running",
        importance: "Normal (辦公文件分享)"
      },
      "vm-siem": {
        id: "vm-siem",
        name: "VM-SOC-COLLECTOR (資安 SOC 事件日誌轉發器)",
        os: "Red Hat Enterprise Linux 9",
        vCpu: 4,
        ramGb: 16,
        storageGb: 400,
        hostId: "esxi-02",
        status: "Running",
        importance: "High (資安審核與日誌收集)"
      }
    },
    vmotionPhases: [
      { phase: 1, name: "Phase 1: 記憶體全量預先複製 (Pre-copy)", desc: "將 VM 的 64GB 記憶體頁面透過專屬 25GbE vMotion 網路高速複製至目標 ESXi-02，VM 在 ESXi-01 持續提供服務。" },
      { phase: 2, name: "Phase 2: 髒頁迭代同步 (Iterative Dirty Page Sync)", desc: "監控並捕捉複製期間 VM 產生的記憶體變更頁面 (Dirty Pages)，持續多輪微量傳輸，直到剩餘差異小於切換閾值。" },
      { phase: 3, name: "Phase 3: 瞬間凍結與狀態切換 (Quiesce & Switchover)", desc: "瞬間凍結來源 VM (微秒級，使用者毫無感知)，將最後暫存器狀態移轉至目標主機，並在目標 ESXi-02 恢復執行。" },
      { phase: 4, name: "Phase 4: 發送反向 ARP (Gratuitous ARP)", desc: "ESXi-02 向實體核心交換器廣播 GARP 封包，通知網路層立即將 VM IP/MAC 對應更新至新實體連接埠，業務零中斷！" }
    ]
  }
};
