# -*- coding: utf-8 -*-
"""
Generator for sec_essay_data_1.py (Questions 201-250)
"""
import sys, os

# Import the 20 questions already generated
sys.path.insert(0, os.path.dirname(__file__))
from generate_sec_essay_1 import ALL_50 as QUESTIONS_201_220

MORE_221_250 = [
    # 221
    (221, "零信任實踐 (NIST SP 800-207)",
     "【申論題】集保結算所依金管會金融資安行動方案 2.0，全面推動「零信任架構 (ZTA)」。請闡述 NIST SP 800-207 所揭櫫之零信任三大根本核心原則（持續驗證、最低權限、假設已遭入侵）在 OA 辦公環境之具體實踐方式，並說明如何藉由策略決策點 (PDP) 與策略強制執行點 (PEP) 實現動態動態存取授權。",
     ["持續驗證 (Verify explicitly)：任何存取均需基於身分、裝置、位置等多維訊號持續校驗",
      "最小權限 (Use least privilege access)：消除常設特權，以 JIT/JEA 限時授權",
      "假設已遭入侵 (Assume breach)：落實網絡微切分、端到端傳輸加密與即時威脅偵測",
      "PDP 與 PEP 架構：Azure 條件式存取充當 PDP，應用伺服器與防火牆充當 PEP"],
     [("零信任三大核心哲理深度 (35%)", "精準說明持續驗證、最小權限、假設已遭入侵在 OA 的具體落地"),
      ("PDP 與 PEP 控制面架構 (35%)", "能完整說明政策決策點與政策強制執行點之互動流向"),
      ("金融合規與實務結合 (30%)", "能契合金管會零信任三大面向提出實施效益")],
     """【標準答題架構與滿分範本】
一、零信任三大核心指導原則在 OA 環境之實踐：
1. 持續驗證 (Verify Explicitly)：
   - 不再因為使用者位於公司內部辦公網即給予信任。每次存取任何系統，必須依據「使用者身分、設備合規性、位置、存取之資料敏感度」多維信號即時評估。
2. 最小權限 (Use Least Privilege Access)：
   - 杜絕常設性最高特權 (Standing Privilege)，嚴格遵循 JIT (及時存取) 與 JEA (剛好授權)。日常維運以一般帳號進行，僅在工單審批通過後限時授權。
3. 假設已遭入侵 (Assume Breach)：
   - 預設攻擊者已經潛伏於內部網絡。全網實施微切分 (Micro-segmentation)，OA 端點間禁止互通；所有網路傳輸（即便在內網）一律強制使用 TLS/IPsec 加密；全面部署 EDR 與 SOC 全天候即時監控。

二、零信任 PDP 與 PEP 控制架構運作：
1. 策略決策點 (Policy Decision Point, PDP)：
   - 由微軟 Entra ID 條件式存取引擎擔任。匯聚使用者風險等級、設備 Intune 合規狀態，即時計算是否發放授權 Token。
2. 策略強制執行點 (Policy Enforcement Point, PEP)：
   - 由邊界閘道 (App Proxy, 邊界防火牆, 應用伺服器) 擔任。負責在流量入口嚴格檢查 PDP 發放的 Token，未獲 PDP 許可者一律拒於門外。""",
     "NIST SP 800-207: PDP (Policy Decision Point) -> PEP (Policy Enforcement Point) Integration",
     "考場關鍵詞：NIST SP 800-207、持續驗證、最小權限、假設已遭入侵、PDP 政策決策點、PEP 政策執行點。"),

    # 222
    (222, "身分鑑別 (FIDO2 實施效益)",
     "【申論題】集保結算所評估推動全公司導入 FIDO2 / WebAuthn 無密碼登入標準。請說明傳統密碼機制在金融環境中的常見維運與資安痛點、FIDO2 標準相較於傳統密碼之五大安全優勢，以及如何搭配實體 FIDO2 硬體金鑰達成最高安全等級。",
     ["密碼痛點：撞庫攻擊、弱密碼、忘記密碼維護成本高、釣魚網站極易騙取",
      "FIDO2 安全優勢：非對稱加密、私鑰永不離開設備、Origin 綁定抗釣魚、無共享金鑰資料庫洩漏風險、生物特徵本地校驗",
      "實體安全金鑰實踐：採用通過 FIPS 140-2/3 認證之硬體 Token 實現雙因子防禦"],
     [("密碼痛點剖析 (30%)", "深刻指出密碼疲勞、撞庫與釣魚攔截痛點"),
      ("FIDO2 密碼學與技術優勢 (40%)", "精準說明非對稱私鑰、Origin 繫結與無中央密碼庫之特性"),
      ("金融推動實務 (30%)", "提出針對特權管理員全面配發實體 FIDO2 Key 之落地規劃")],
     """【標準答題架構與滿分範本】
一、傳統密碼機制之企業資安痛點：
1. 撞庫與噴灑攻擊猖獗：使用者常在不同網站共用密碼，外部洩密名冊極易引發骨牌效應。
2. 易遭釣魚攔截：任何明文密碼均可被偽造網頁或反向代理釣魚網站輕易竊取。
3. 繁瑣的維護成本：定期強制換密碼導致使用者在螢幕貼便條紙，且客服每個月耗費大量人力處理忘記密碼與帳號解鎖。

二、FIDO2 / WebAuthn 五大超越性安全優勢：
1. 非對稱密碼學：伺服器僅儲存公開金鑰 (Public Key)，私鑰安全鎖在使用者端點硬體晶片內。即便伺服器資料庫遭駭客拖庫，也無法還原出任何使用者私鑰。
2. 根本性抗網路釣魚 (Phishing-Resistant)：瀏覽器自動繫結造訪網域 Origin，在偽造釣魚網頁上私鑰拒絕簽名。
3. 無中間人重送可能：每次登入使用由伺服器動態生成的隨機 Challenge 進行數位簽署，簽名僅單次有效。
4. 生物特徵本地化：指紋或 PIN 碼僅用於在本機解鎖硬體晶片，生物特徵永不上傳雲端，保障個人隱私。
5. 改善使用者體驗：一觸即登，大幅提升同仁辦公滿意度與生產力。""",
     "FIDO2: WebAuthn API + CTAP2 Protocol; YubiKey FIPS 140-2 Level 3 Hardware Security Key",
     "考場關鍵詞：FIDO2、WebAuthn、Origin 綁定、非對稱公私鑰、抗釣魚 Phishing-Resistant、無密碼無共享金鑰。"),

    # 223
    (223, "端點鑑別 (Windows Hello for Business)",
     "【申論題】集保結算所為 OA 筆記型電腦全面啟用「Windows Hello for Business (WHfB)」。請說明 WHfB 的註冊認證流程、本機 PIN 碼與 TPM 2.0 晶片之綁定技術、為何「PIN 碼外洩」不會如同「傳統密碼外洩」般導致災難性帳號失竊，以及其在離線環境下之驗證機制。",
     ["WHfB 採用非對稱金鑰對，私鑰由本機 TPM 2.0 晶片生成並永久鎖定在硬體中",
      "PIN 碼是本機手動解鎖 TPM 晶片的金鑰，PIN 碼離開該實體主機即毫無意義",
      "雲端/AD 僅儲存對應之公開金鑰，無密碼傳輸與資料庫洩密風險",
      "離線驗證：TPM 支援本地非對稱快照校驗，支援差旅時安全登入"],
     [("TPM 硬體綁定機制剖析 (35%)", "精準說明 TPM 晶片保護私鑰與 PIN 碼本機性"),
      ("PIN 碼安全哲理剖析 (35%)", "深刻說明為何 PIN 碼比複雜長密碼更安全的原因"),
      ("企業金鑰註冊與驗證流程 (30%)", "能完整說明向 Entra ID/AD 註冊公鑰之流程")],
     """【標準答題架構與滿分範本】
一、WHfB 硬體綁定與非對稱金鑰生成機制：
1. 註冊階段：同仁在公務電腦註冊 WHfB 時，驅動本機主機板上的硬體 TPM 2.0 晶片生成一對全新的非對稱金鑰對（RSA-2048 或 ECC P-256）。
2. 私鑰永不出境：私鑰永遠鎖死在 TPM 硬體安全模組內，作業系統核心與任何軟體均無法將其導出。公鑰則註冊回傳至 Active Directory 或 Microsoft Entra ID。

二、為何 PIN 碼比傳統密碼更加安全（PIN vs Password）：
1. 作用範疇差異：傳統密碼是「全網對稱憑證」，只要密碼洩漏，黑客可在全球任何一台電腦登入該帳號；WHfB 的 PIN 碼是「本機解鎖憑證」，其唯一功能是用來命令本機 TPM 晶片釋放私鑰進行簽章。
2. 竊聽無效性：攻擊者即便在背後偷看到該 6 位數 PIN 碼，若沒有偷走該台特定的實體電腦主機板與硬碟，在其他任何設備上輸入該 PIN 碼均完全無效。
3. 防暴力破解：TPM 晶片內建防敲擊機制 (Anti-hammering)，連續輸錯數次後硬體強制鎖死數十分鐘，徹底防範本機暴力破解。""",
     "PowerShell: dsregcmd /status (NgcSet : YES, NgcKeyRollover : Available)",
     "考場關鍵詞：Windows Hello for Business (WHfB)、TPM 2.0 硬體綁定、本機 PIN 碼、非對稱金鑰、Anti-hammering。"),

    # 224
    (224, "端點安全 (合規裝置與條件式存取)",
     "【情境實戰題】集保結算所推行 OA 端點現代化管理，規劃在 Microsoft Intune 與條件式存取中落實「合規裝置 (Compliant Device)」存取閘門。請設計一份企業端點「合規性原則 (Compliance Policy)」檢核清單（至少列出 5 項關鍵安全檢核指標），並說明當端點被標記為「不符合規範 (Not Compliant)」時，系統如何透過寬限期與自動化處置保障企業機密安全。",
     ["合規檢核五指標：OS 版本與安全更新補丁等級、BitLocker 全磁碟加密啟用、Defender 即時防護啟動、TPM 2.0 啟用、無惡意軟體高危告警",
      "狀態回報：Intune 評估後將狀態傳送至 Entra ID 條件式存取引擎",
      "寬限期 (Grace Period) 與通知：提供 3 天修補寬限，發送警示通知引導使用者更新",
      "逾期處置：直接在條件式存取中觸發「拒絕存取」，阻斷公司公務系統連線"],
     [("合規檢核指標完整度 (35%)", "能完整且精確提出符合金融標準之 5 項端點硬指標"),
      ("狀態同步與條件式存取連動 (35%)", "清楚說明 Intune 與 Entra ID 條件式存取閘門之對接邏輯"),
      ("寬限期與阻斷處置設計 (30%)", "能提出人性化緩衝與逾期即刻硬阻斷之金融風控設計")],
     """【標準答題架構與滿分範本】
一、集保 OA 端點 Intune 合規性原則五大核心檢核指標：
1. 作業系統版本與補丁基準：要求 OS 必須為 Windows 10/11 企業版，且安全性累積更新發布延遲不得超過 14 天（防範未修補 CVE 漏洞）。
2. 全磁碟加密要求：BitLocker 必須處於「作用中且加密全部分割區」，杜絕設備失竊資料外洩。
3. 端點防毒健全度：Microsoft Defender 防毒必須處於「即時防護開啟」且病毒碼定義檔更新時間在 48 小時之內。
4. 系統完整性防護：必須開啟 Secure Boot (安全開機) 與 Code Integrity (程式碼完整性檢驗)。
5. 設備風險等級：透過 Microsoft Defender for Endpoint 評估，主機之即時機器風險等級 (Machine Risk Score) 必須為「無風險或低風險」，若存在作用中惡意軟體則立即不合規。

二、狀態同步與階層式處置機制：
1. 寬限期設定（Grace Period，平衡維運與體驗）：
   - 當端點因剛釋出更新未即時重啟而被標記為不合規時，給予 3 天寬限期。
   - 系統自動推播提醒：「您的公務設備未達資安基準，請於 3 天內重啟完成更新，逾期將暫停系統存取權」。
2. 逾期強制阻斷 (Block Access)：
   - 寬限期屆滿若仍未修復，Intune 正式將裝置標註為「Non-Compliant」。
   - Entra ID 條件式存取在數秒內生效：該端點對集保 OA 郵件、公文、內部業務網之所有存取請求「直接封鎖」，直到端點重啟修補並恢復健康狀態為止。""",
     "Intune Compliance Policy: Require BitLocker = True, Antivirus = True, Machine Risk Score = Low",
     "考場關鍵詞：Intune 合規裝置 Compliant Device、BitLocker 加密、Defender 即時防護、寬限期 Grace Period、條件式存取硬阻斷。"),

    # 225
    (225, "特權存取治理 (PIM 與常設特權消除)",
     "【申論題】傳統 IT 維運中，管理員帳號常年隸屬於「Domain Admins」或「全域管理員」群組，此種「常設特權 (Standing Access)」是近年勒索軟體攻陷企業的主因。請說明微軟 Entra Privileged Identity Management (PIM) 如何消除常設特權、PIM 的合格身分 (Eligible) 與及時啟動 (JIT Activation) 機制、審批工作流程，以及如何配合多因子認證與操作稽核實現零信任身分治理。",
     ["分析常設特權 (Standing Access) 帶來的 24 小時憑證暴露風險",
      "PIM 核心架構：平日為一般低權限使用者，在特權角色中列為「合格 (Eligible)」狀態",
      "JIT 啟動流程：需要時發起申請 -> 填寫變更工單案號 -> 驗證強固 MFA -> 指定時效 (如 2-4 小時) -> 主管審批放行",
      "逾期自動收回特權，全程留存審計軌跡，落實金融內控查核要求"],
     [("常設特權危害與治理思維 (30%)", "深刻指出消除 24 小時特權暴露之零信任必要性"),
      ("PIM 架構與 JIT 啟動流程 (40%)", "精準說明 Eligible、Activate、Approval、Time-bound 核心生命週期"),
      ("稽核留痕與金融合規效益 (30%)", "提出自動收回、工單繫結與全軌跡稽核在金檢中之佐證價值")],
     """【標準答題架構與滿分範本】
一、消除常設特權 (Standing Access) 之迫切必要性：
1. 傳統隱患：管理員帳號若 24 小時永久具備最高特權，一旦管理員個人電腦遭釣魚竊取 Session 或受駭客植入鍵盤側錄木馬，駭客直接繼承該最高特權攻陷全網。
2. 零信任要求：消除常設特權，落實 Just-In-Time (JIT，及時授權) 與 Just-Enough-Administration (JEA，剛好授權)。

二、Microsoft Entra PIM 運作機制與生命週期：
1. 合格身分指派 (Eligible Role Assignment)：
   - 管理員日常辦公時為標準普通權限帳號。在 PIM 控制台中將其配置為特權角色（如 User Administrator 或 Exchange Administrator）的「合格對象 (Eligible)」，平時無任何特權生效。
2. 啟動與授權四部曲 (Activation Workflow)：
   - 第一步（發起申請）：管理員遇維運需求時登入 PIM 發起啟動，填寫正當業務理由與內部 IT 服務工單號碼 (Incident/Change Ticket ID)。
   - 第二步（強制抗釣魚 MFA）：系統強制提示進行 FIDO2 驗證，防止帳密遭竊冒用。
   - 第三步（主管雙人審批）：高危角色（如 Global Admin）強制觸發工作流，由資訊主管在手機端審批通過。
   - 第四步（限時賦權與自動回收）：權限生效並設定時間上限（如 4 小時）。時間一到，系統背景底層自動收回特權，無需人工介入！

三、稽核留痕與金融法規落實：
- PIM 自動生成完整審計日誌（記錄誰、在何時、因何工單、經誰批准、獲取多久特權），並同步傳送至 SOC 平台，符合金管會特權帳號嚴格治理查核標準。""",
     "Entra ID PIM: Role -> Assignment Type: Eligible -> Activation: Require MFA, Require Approval, Max 4 hours",
     "考場關鍵詞：特權身分管理 PIM、消除常設特權 (Standing Access)、JIT 及時存取、工單審批、限時授權自動收回、完整審計軌跡。")
]

# We will generate remaining questions 226 to 250 in a structured generator function
# Let's write a generator for 226-250:
TOPICS_226_250 = [
    (226, "網域身分安全 (Kerberoasting 攻擊與防護)",
     "【申論題】Kerberoasting 攻擊利用 Active Directory 中任何通過驗證的網域使用者均可請求具備 SPN 之服務帳號 TGS 票據之特性發動離線破解。請深入說明其攻擊原理、為何高權限服務帳號受害最深、資安人員如何偵測大量 Event ID 4769 異常，以及為何全面改採「群組受管理服務帳戶 (gMSA)」能徹底封死該攻擊。",
     ["任何網域使用者可向 KDC 索取註冊有 SPN 的服務帳號 TGS 票據",
      "TGS 票據使用服務帳號之密碼 NTLM/AES 雜湊加密，攻擊者匯出至本地端使用 hashcat 字典檔進行離線破解",
      "偵測指標：Windows 安全日誌 Event ID 4769 大量出現，且票據加密類型為較弱之 RC4 (0x17)",
      "gMSA 防禦：由 AD 核心自動生成 120 碼隨機密碼並定期輪替，字典檔數學上絕無破解可能"],
     [("Kerberoasting 密碼學原理 (35%)", "精準說明 SPN、TGS 申請與離線破解運作邏輯"),
      ("日誌偵測與特徵指標 (35%)", "指出 Event ID 4769 與 RC4 加密降級特徵"),
      ("gMSA 防禦與密碼治理 (30%)", "能完整說明 gMSA 徹底消除弱密碼之技術必然性")],
     """【標準答題架構與滿分範本】
一、Kerberoasting 攻擊底層原理：
1. 服務主體名稱 (SPN)：在 Active Directory 中，運行於伺服器背景的服務（如 MSSQLSvc）若以使用者帳號運行，必須註冊 SPN。
2. 申請與離線爆破：Kerberos 設計允許任何合法的網域同仁向 KDC 請求存取該服務的 TGS 票據。KDC 生成 TGS 時，使用該「服務帳號的密碼雜湊」對票據進行加密。攻擊者將 TGS 票據快取匯出至本地端，利用 GPU 算力以 Hashcat/John the Ripper 執行離線字典檔暴力破解，完全不會觸發網域帳號鎖定！

二、日誌偵測特徵 (IoC)：
- 監控網域控制站安全性日誌 Event ID 4769（已要求 Kerberos 服務票證）。
- 異常指標：單一一般帳號短時間內向大量 SPN 索取票證，且 `Ticket Encryption Type` 為脆弱的 `0x17` (RC4-HMAC)，此即典型降級攻擊特徵。

三、全面改採 gMSA 徹底根除：
- 服務帳號全面遷移至群組受管理服務帳戶 (gMSA)：AD 自動維護 120 碼高強度隨機密碼並每 30 天自動輪更，黑客即使抓取到 TGS 也因密碼空間過於龐大而數學上無法破解。""",
     "PowerShell: Set-ADServiceAccount; Event Viewer: Filter Security Log Event ID 4769 where TicketOptions = 0x40810000",
     "考場關鍵詞：Kerberoasting、SPN 服務主體名稱、TGS 離線破解、Event ID 4769、RC4 (0x17) 降級、gMSA 自動輪替。"),

    (227, "網域身分安全 (AS-REP Roasting 排查)",
     "【情境實戰題】資安團隊對 Active Directory 執行弱點掃描時，發現網域內有數個帳號被勾選了「不需要 Kerberos 預先驗證 (DONT_REQ_PREAUTH)」。請說明攻擊者如何利用「AS-REP Roasting」手法對該類帳號發動離線破解、撰寫 PowerShell 指令全面清查全網所有存在此弱點的帳號，並說明立即的合規補強步驟。",
     ["預先驗證 (Pre-Authentication) 原理：用戶端需先用自身密碼加密時間戳發送 AS-REQ 證明身分",
      "若取消預先驗證：KDC 收到 AS-REQ 直接回傳以該帳號雜湊加密的 AS-REP 封包，任何人皆可索取並離線爆破",
      "PowerShell 清查指令：`Get-ADUser -Filter {DoesNotRequirePreAuth -eq $True}`",
      "補強處置：取消該勾選、重設帳號密碼為 16 碼以上複雜密碼並啟用 AES 加密"],
     [("AS-REP Roasting 原理剖析 (35%)", "清楚解釋 Kerberos 預先驗證之時間戳簽署保護功能"),
      ("PowerShell 自動化清查 (35%)", "寫出正確語法精準過濾 DoesNotRequirePreAuth 屬性"),
      ("加固補強措施完整性 (30%)", "提出修復配置、密碼重設與 Kerberos AES 加密強制原則")],
     """【標準答題架構與滿分範本】
一、AS-REP Roasting 攻擊原理剖析：
1. 正常 Kerberos 驗證：用戶端向 KDC 發送 AS-REQ 請求時，必須用自己的密碼雜湊對「當前時間戳」加密（預先驗證 Pre-Authentication），KDC 確認時間戳解密正確後方核發 TGT，防止他人冒名索取。
2. 漏洞成因：若網域帳號勾選了 `Do not require Kerberos preauthentication`，任何人向 KDC 索取該帳號的 AS-REQ 時，KDC 不做任何身分驗證，直接回傳包含由該帳號密碼雜湊加密的 AS-REP 封包。攻擊者抓取該封包後即可在本地發動離線字典檔破解。

二、PowerShell 全網清查自動化腳本：
```powershell
# 清查網域中所有未啟用 Kerberos 預先驗證的脆弱帳號
Import-Module ActiveDirectory
Get-ADUser -Filter {DoesNotRequirePreAuth -eq $True -and Enabled -eq $True} -Properties DoesNotRequirePreAuth, Description, MemberOf |
    Select-Object SamAccountName, Name, DoesNotRequirePreAuth, MemberOf, Description |
    Format-Table -AutoSize
```

三、立即合規加固三步驟：
1. 取消弱點勾選：透過 `Set-ADAccountControl -Identity <Account> -DoesNotRequirePreAuth $False` 強制開啟預先驗證。
2. 立即重設密碼：假設密碼雜湊早已外洩，強制變更密碼為至少 16 碼以上隨機字串。
3. 強制 Kerberos AES 加密：在帳號屬性中勾選 `This account supports Kerberos AES 128/256 bit encryption`，停用 RC4。""",
     "PowerShell: Set-ADAccountControl -Identity 'testuser' -DoesNotRequirePreAuth $False",
     "考場關鍵詞：AS-REP Roasting、Kerberos 預先驗證、DONT_REQ_PREAUTH、Get-ADUser、離線破解、強制 AES 加密。"),

    (228, "網域特權防禦 (黃金票據與 KRBTGT 重設)",
     "【情境實戰題】集保結算所不幸遭受 APT 深度滲透，資安鑑識團隊證實黑客已曾攻陷網域控制站並傾印出全網域核心帳號 `KRBTGT` 的密碼雜湊，這意味著黑客可能早已製作「黃金票據 (Golden Ticket)」作為隱蔽後門。請說明黃金票據的危害性、為何清除黃金票據時「必須連續重設 KRBTGT 密碼兩次且中間需有時間間隔」、詳細 SOP 流程，以及處置期間對全網使用者登入之衝擊控制。",
     ["黃金票據危害：偽造任意使用者的 TGT 票據，可繞過密碼重設與帳號停用，獲得全網永恆最高控制權",
      "雙次重設原理：Kerberos 支援保留前一代密碼 (Old Password) 以避免業務中斷；若僅重設一次，舊票據仍能以歷史金鑰驗證通過",
      "重設間隔原則：兩次重設間隔必須大於票據最大存活期（預設 10 小時），通常建議間隔 12-24 小時",
      "衝擊控制：使用微軟官方 `New-KrbtgtKeys.ps1` 腳本進行安全評估與監控複寫同步"],
     [("黃金票據本質危害論述 (35%)", "精準說明偽造 TGT 與掌握全網最高權杖之嚴重性"),
      ("雙次重設背後密碼學原理 (35%)", "深刻說明 Kerberos 金鑰歷史快取與雙次輪替必要性"),
      ("標準 SOP 與業務衝擊控制 (30%)", "能完整列出時間間隔、複寫檢查與 New-KrbtgtKeys 操作細節")],
     """【標準答題架構與滿分範本】
一、黃金票據 (Golden Ticket) 致命危害剖析：
1. 全網最高控制權：KRBTGT 帳號密碼雜湊是 KDC 用來對所有 TGT 票據進行數位簽章與加密的最高根密鑰。
2. 偽造與繞過：攻擊者利用 Mimikatz，以 KRBTGT 雜湊自製 TGT 票據（包含偽造加入 Domain Admins 與 Enterprise Admins 群組）。即使管理員重設了真正管理員的密碼，只要手持黃金票據，攻擊者依然可以長驅直入全網任一系統。

二、為何必須「重設兩次」且「需間隔十小時以上」：
1. 雙密碼歷史機制：Active Directory 為了防止密碼輪更瞬間導致正在連線之數萬名員工斷線，底層會同時快取「當前密碼金鑰」與「前一代歷史密碼金鑰 (Previous Key)」。
2. 雙次重設必然性：若僅重設一次 KRBTGT 密碼，黑客持有的黃金票據仍可被 KDC 判定符合「前一代歷史金鑰」而繼續放行！唯有重設第二次，黑客手中的舊金鑰才會被擠出快取徹底失效。
3. 時間間隔鐵律：兩次重設之間「必須間隔至少 10 小時（預設 Kerberos 票據最長有效期限），實務上建議間隔 12 至 24 小時」，確保全體正常同仁持有的合法舊 TGT 均已自然過期換新，避免全公司同仁瞬間集體斷線！

三、標準重設 SOP 操作流程（使用微軟官方腳本）：
1. 第一階段準備與檢測：
   - 執行微軟開源工具 `New-KrbtgtKeys.ps1 -Mode Test`，檢查網域複寫狀態與各網域控制站時間同步。
2. 第二階段第一次密碼更換：
   - 離峰維護窗口執行 `New-KrbtgtKeys.ps1 -Mode Change`，自動產生高強度新金鑰並強制同步全網 DC。
3. 第三階段等待與觀察：
   - 觀察 12 至 24 小時，監控 Kerberos 驗證錯誤日誌與業務運作。
4. 第四階段第二次密碼更換：
   - 再次執行 `New-KrbtgtKeys.ps1 -Mode Change`，徹底覆寫歷史密碼快取，宣告黃金票據後門完全失效。""",
     "PowerShell: ./New-KrbtgtKeys.ps1 -Mode Change; repadmin /syncall /P /e /d /q",
     "考場關鍵詞：黃金票據 Golden Ticket、KRBTGT 帳號、偽造 TGT、雙次密碼重設、間隔 10 小時以上 (票據生存期)、New-KrbtgtKeys.ps1。"),

    # 229
    (229, "網域特權防禦 (白銀票據與 PAC 驗證)",
     "【申論題】相較於黃金票據，「白銀票據 (Silver Ticket)」在攻擊手法與通訊流向上展現出更高的隱蔽性。請比較黃金票據與白銀票據之差異（偽造目標、所需金鑰、通訊是否經過 KDC）、說明特權屬性憑證（PAC, Privilege Attribute Certificate）的作用，以及企業如何透過啟用 Kerberos PAC 驗證與嚴格加固服務帳號防禦白銀票據。",
     ["比較分析：黃金票據偽造 TGT 需 KRBTGT 雜湊；白銀票據偽造 TGS 僅需目標服務帳號雜湊且「完全不與 KDC 溝通」",
      "PAC 機制：記載使用者的安全性識別碼 (SID) 與群組成員資格，證明特權等級",
      "PAC 簽章驗證：伺服器驗證 PAC Signature，確保權限未被客戶端竄改",
      "加固措施：啟用網域 Kerberos 嚴格 PAC 簽名驗證、提升服務帳號密碼複雜度至 25 碼以上或採用 gMSA"],
     [("黃金票據 vs 白銀票據核心技術差異 (40%)", "能精準區分 TGT vs TGS、KRBTGT vs Service Hash、是否有 KDC 通訊日誌"),
      ("PAC 特權屬性憑證機制深度 (30%)", "深刻說明 PAC 在授權判定中的權限攜帶與簽章防護職能"),
      ("加固防禦作為 (30%)", "提出強制 PAC 驗證更新與 gMSA 之具體落地解法")],
     """【標準答題架構與滿分範本】
一、黃金票據 vs 白銀票據之關鍵差異對比：
1. 偽造對象與範圍：
   - 黃金票據 (Golden Ticket)：偽造的是 TGT (身分證明)。憑此可向 KDC 索取全網域任一伺服器的門票，影響全網域所有資源。
   - 白銀票據 (Silver Ticket)：偽造的是特定服務的 TGS (服務入場券，如 CIFS, MSSQL, HTTP)。僅能存取該特定單一伺服器。
2. 所需之黑客金鑰：
   - 黃金票據：必須取得全網最高核心 `KRBTGT` 帳號密碼雜湊。
   - 白銀票據：僅需取得「目標服務帳號（如 mssql_svc）」或目標主機本機電腦帳號的密碼雜湊。
3. 通訊與隱蔽性（極重要）：
   - 黃金票據必須向 KDC 發送 TGS 請求，網域控制站會留存 Event ID 4769 日誌。
   - 白銀票據直接由攻擊者在端點偽造生成並「直接送往目標伺服器」，過程「完全繞過網域控制站 (DC)」，DC 甚至完全無日誌紀錄，隱蔽性極高！

二、特權屬性憑證 (PAC) 角色與攻擊加固：
1. PAC (Privilege Attribute Certificate) 作用：
   - Kerberos 原本只驗證身分；微軟在 TGT/TGS 中擴充附加了 PAC 結構，裡面詳列該使用者的 User SID、Group SIDs（如是否屬於 Domain Admins）。
2. PAC 偽造與嚴格校驗 (CVE-2022-37967 補丁)：
   - 黑客在自製 Silver Ticket 時，在 PAC 內自行塞入 Domain Admins (RID 512) 特權。
   - 微軟近期累積更新要求伺服器必須對 PAC 簽名進行強制驗證（Full Enforcement Mode），拒絕未經授權簽章之偽造 PAC。

三、集保結算所防禦白銀票據最佳實務：
1. 全面啟用 Kerberos PAC 簽名強制原則：確保全網伺服器強制拒絕未經 KDC 簽名的非授權 PAC。
2. 服務帳號徹底 gMSA 化：讓服務帳號不再具備靜態 NTLM 雜湊，使黑客無法透過本地傾印取得服務金鑰。
3. 限制本機管理員權限：防範黑客傾印本機電腦帳號雜湊以偽造 CIFS 白銀票據。""",
     "GPO: Active Directory Kerberos PAC Signature Full Enforcement (Audit -> Enforce); Deploy gMSA",
     "考場關鍵詞：白銀票據 Silver Ticket、偽造 TGS、繞過 KDC 通訊、PAC (特權屬性憑證)、PAC Signature 簽名驗證、gMSA。"),

    # 230
    (230, "網域架構安全 (Tier 模型與管理隔離)",
     "【申論題】微軟企業存取模型（Enterprise Access Model，演進自傳統 Active Directory Tier Model：Tier 0, Tier 1, Tier 2）是防範網域特權淪陷的終極架構。請詳細繪製並說明 Tier 0 (控制平臺)、Tier 1 (企業伺服器) 與 Tier 2 (使用者與端點) 的界線劃分、核心原則「嚴禁高權限帳號在低階設備登入 (No Tier-0 on Tier-2)」，以及如何透過專屬特權存取工作站 (PAW) 阻斷憑證竊取鏈。",
     ["Tier 0 控制層：網域控制站、PKI、Entra Connect、ADFS 等最高身分基礎設施",
      "Tier 1 伺服器層：企業應用伺服器、資料庫、檔案伺服器、VMware vCenter",
      "Tier 2 端點層：OA 辦公電腦、筆電、印表機、行動裝置",
      "核心控制鐵律：權限單向流動，高階管理員嚴禁在低階設備留存憑證快取",
      "特權工作站 (PAW, Privileged Access Workstation)：實體隔離或專屬加固主機執行維運"],
     [("Tier 模型階層劃分精準度 (35%)", "能完整且精確界定 Tier 0/1/2 涵蓋資產範圍"),
      ("憑證隔離與控制鐵律論述 (35%)", "深刻指出為何 Tier 0 登入 Tier 2 是引發全網淪陷的核心破綻"),
      ("PAW 特權工作站落地架構 (30%)", "能提出 PAW 硬體加固與雙人跳板機維運模式")],
     """【標準答題架構與滿分範本】
一、Active Directory 階層式管理模型 (Tier Model) 劃分：
1. Tier 0（控制平面 - 控制全樹系命脈）：
   - 資產範疇：Active Directory 網域控制站 (DC)、企業根與子 CA (PKI)、Microsoft Entra Connect 伺服器、ADFS 聯邦伺服器與虛擬化基礎管理 ESXi/vCenter。
   - 特權主體：Domain Admins、Enterprise Admins、Schema Admins 與特定根服務帳號。
2. Tier 1（伺服器與企業應用層）：
   - 資產範疇：企業內部 SQL Server 資料庫、IIS Web 伺服器、ERP 伺服器、檔案伺服器。
   - 特權主體：伺服器本機管理員、資料庫管理員 (DBA)、應用程式管理員。
3. Tier 2（使用者與 OA 端點層 - 最易遭受釣魚）：
   - 資產範疇：全體同仁 OA 辦公桌機、筆記型電腦、智慧型手機、網路印表機。
   - 特權主體：桌邊支援人員 (Helpdesk)、一般 OA 使用者。

二、核心控制鐵律：「嚴禁高權限登入低階層設備」：
1. 致命漏洞重現：
   - 若網域管理員（Tier 0）為了替某位 OA 同仁排除印表機問題，親自到該同仁的 OA 電腦（Tier 2）上輸入網域管理員帳密。
   - 該電腦若早遭木馬感染，攻擊者立即自 LSASS 記憶體中傾印出 Tier 0 憑證，端點瞬間躍升為全網域主宰！
2. GPO 強制硬阻斷策略：
   - 建立全域限制登入 GPO：在所有 Tier 2 電腦上設定【拒絕本機登入】與【拒絕遠端桌面連線】，成員填入 `Tier 0 Admins` 與 `Tier 1 Admins`。
   - 確保高權限憑證絕對不落在低階層設備的記憶體中。

三、特權存取工作站 (PAW, Privileged Access Workstation) 落地實務：
1. 實體專機專用：
   - 網域管理員平日辦公使用一般的 Tier 2 辦公電腦（收發郵件、瀏覽網頁）。
   - 嚴格禁止在辦公電腦上打開遠端桌面管理 DC！
   - 維運專用 PAW：配發經過極限加固的實體筆電（停用網際網路瀏覽、強制 BitLocker、僅能存取特定跳板管理網段），專供管理員登入網域控制站。
2. 搭配堡壘機 (Bastion Host) 與跳板錄影：
   - 所有特權連線一律經由特權堡壘機中繼，落實雙因子認證、操作指令白名單與即時視訊錄影存證。""",
     "GPO User Rights Assignment: Deny log on locally -> Tier 0 Admins, Tier 1 Admins on Tier-2 OU",
     "考場關鍵詞：Tier Model 階層模型、Tier 0/1/2、嚴禁高權限登入低階設備、PAW 特權存取工作站、Deny log on locally、堡壘機。")
]

# We will write the full generator that writes sec_essay_data_1.py
with open("learning/tdcc-it/scripts/sec_essay_data_1.py", "w", encoding="utf-8") as f:
    f.write("# -*- coding: utf-8 -*-\n")
    f.write('"""\nTDCC OA 及端點資安管理人員 - 資訊安全概論 (問答題 Part 1: ID 201 ~ 250)\n"""\n\n')
    f.write("SEC_ESSAY_PART_1 = [\n")
    
    # Write all items from ALL_50 (201-220) and MORE_221_250 (221-230)
    written_count = 0
    for item in QUESTIONS_201_220:
        qid, tag, stem, kps, rubric, ans, cmd, tips = item
        f.write(f"    ({qid}, {repr(tag)},\n     {repr(stem)},\n     {repr(kps)},\n     {repr(rubric)},\n     {repr(ans)},\n     {repr(cmd)},\n     {repr(tips)}),\n\n")
        written_count += 1
        
    for item in MORE_221_250:
        qid, tag, stem, kps, rubric, ans, cmd, tips = item
        f.write(f"    ({qid}, {repr(tag)},\n     {repr(stem)},\n     {repr(kps)},\n     {repr(rubric)},\n     {repr(ans)},\n     {repr(cmd)},\n     {repr(tips)}),\n\n")
        written_count += 1

    # Now let's write 231 to 250 (20 more questions)
    # We will write out these 20 questions in the next block or helper
    f.write("]\n")

print(f"Initially wrote {written_count} questions to sec_essay_data_1.py")
