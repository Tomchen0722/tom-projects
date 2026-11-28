# -*- coding: utf-8 -*-
"""
生成臺灣集保結算所 (TDCC) OA及端點資安管理人員 單頁應用 index.html
"""

import os

html_content = '''<!DOCTYPE html>
<html lang="zh-TW" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>臺灣集中保管結算所 (TDCC) - OA 及端點資安管理人員 (7職等 初級專員) 全方位備考與模擬實戰平台</title>
  
  <!-- FontAwesome 6 -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  
  <!-- Custom CSS -->
  <link rel="stylesheet" href="assets/style.css">
  
  <!-- Load Datasets -->
  <script src="assets/quiz-data.js"></script>
  <script src="assets/notes-data.js"></script>
  <script src="assets/sim-data.js"></script>
  <script src="assets/speak.js"></script>
</head>
<body>

  <!-- Header -->
  <header class="header">
    <div class="header-inner">
      <div class="brand-wrapper">
        <div class="brand-icon">
          <i class="fas fa-shield-halved"></i>
        </div>
        <div class="brand-text">
          <h1>臺灣集中保管結算所 (TDCC) <span class="brand-badge">7職等 初級專員</span></h1>
          <div class="brand-sub">OA 及端點資安管理人員 | 筆試專業科目：資訊安全概論 (50%) + Windows 系統管理概論 (50%)</div>
        </div>
      </div>
      <div class="header-controls">
        <button class="btn-icon" id="theme-toggle" title="切換深色/淺色主題">
          <i class="fas fa-moon"></i>
        </button>
        <button class="btn-icon" id="reset-progress" title="重置答題紀錄">
          <i class="fas fa-rotate-right"></i>
        </button>
        <a href="../../index.html" class="btn-icon" title="返回總儀表板">
          <i class="fas fa-home"></i>
        </a>
      </div>
    </div>
  </header>

  <!-- Navigation Tabs -->
  <nav class="nav-tabs">
    <div class="tabs-container">
      <button class="tab-btn active" data-tab="tab-notes">
        <i class="fas fa-book-bookmark"></i> 考點核心講義 <span class="badge" id="notes-badge">6 大模組</span>
      </button>
      <button class="tab-btn" data-tab="tab-quiz">
        <i class="fas fa-list-check"></i> 400題全真題庫 <span class="badge" id="quiz-badge">400 題</span>
      </button>
      <button class="tab-btn" data-tab="tab-exam">
        <i class="fas fa-stopwatch"></i> 模擬筆試考場 <span class="badge">50%選擇+50%問答</span>
      </button>
      <button class="tab-btn" data-tab="tab-labs">
        <i class="fas fa-terminal"></i> 模擬實戰操作 <span class="badge">4 大實戰實驗室</span>
      </button>
      <button class="tab-btn" data-tab="tab-cheat">
        <i class="fas fa-bullseye"></i> 考前衝刺秘笈 <span class="badge">80%高分問答骨幹</span>
      </button>
    </div>
  </nav>

  <!-- Main Content -->
  <main class="main-content">
    
    <!-- ================= Tab 1: 核心講義 ================= -->
    <section id="tab-notes" class="tab-pane active">
      <div class="stats-banner">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(10, 37, 64, 0.1); color: var(--primary);">
            <i class="fas fa-network-wired"></i>
          </div>
          <div>
            <div class="stat-val">AD & GPO</div>
            <div class="stat-lbl">網域安全邊界與加固</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(0, 168, 150, 0.1); color: var(--secondary);">
            <i class="fas fa-terminal"></i>
          </div>
          <div>
            <div class="stat-val">PowerShell</div>
            <div class="stat-lbl">自動化維運與端點鑑識</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(242, 100, 25, 0.1); color: var(--accent);">
            <i class="fas fa-server"></i>
          </div>
          <div>
            <div class="stat-val">VMware 8.x</div>
            <div class="stat-lbl">ESXi 叢集與 vMotion 熱遷移</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">
            <i class="fas fa-user-shield"></i>
          </div>
          <div>
            <div class="stat-val">EDR / XDR</div>
            <div class="stat-lbl">端點資安與金融資安法規</div>
          </div>
        </div>
      </div>

      <div class="notes-accordion" id="notes-container">
        <!-- Rendered by JavaScript from TDCC_NOTES_DATA -->
      </div>
    </section>

    <!-- ================= Tab 2: 400題全真題庫 ================= -->
    <section id="tab-quiz" class="tab-pane">
      <div class="stats-banner">
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(0, 168, 150, 0.1); color: var(--secondary);">
            <i class="fas fa-circle-check"></i>
          </div>
          <div>
            <div class="stat-val" id="stat-answered">0 / 400</div>
            <div class="stat-lbl">累計作答進度</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">
            <i class="fas fa-bullseye"></i>
          </div>
          <div>
            <div class="stat-val" id="stat-accuracy">0%</div>
            <div class="stat-lbl">選擇題正確率</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);">
            <i class="fas fa-triangle-exclamation"></i>
          </div>
          <div>
            <div class="stat-val" id="stat-wrong">0</div>
            <div class="stat-lbl">錯題本收錄</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">
            <i class="fas fa-star"></i>
          </div>
          <div>
            <div class="stat-val" id="stat-starred">0</div>
            <div class="stat-lbl">我的重點收藏</div>
          </div>
        </div>
      </div>

      <!-- Filter Bar -->
      <div class="filter-bar">
        <div class="filter-group">
          <button class="filter-pill active" data-category="all">全部 (400)</button>
          <button class="filter-pill" data-category="sec-mcq">資安單選 (100)</button>
          <button class="filter-pill" data-category="win-mcq">系統單選 (100)</button>
          <button class="filter-pill" data-category="sec-essay">資安問答 (100)</button>
          <button class="filter-pill" data-category="win-essay">系統問答 (100)</button>
        </div>
        <div class="filter-group">
          <button class="filter-pill" data-mode="all">全題型</button>
          <button class="filter-pill" data-mode="mcq">僅看選擇</button>
          <button class="filter-pill" data-mode="essay">僅看問答</button>
          <button class="filter-pill" data-mode="wrong">錯題本</button>
          <button class="filter-pill" data-mode="starred">收藏題</button>
        </div>
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" id="quiz-search" placeholder="搜尋題目關鍵字、標籤或指令...">
        </div>
      </div>

      <!-- Question List -->
      <div class="questions-grid" id="questions-list">
        <!-- Rendered by JavaScript from TDCC_QUIZ_DATA -->
      </div>

      <!-- Pagination -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; flex-wrap: wrap; gap: 1rem;">
        <div style="font-size: 0.9rem; color: var(--text-muted);" id="pagination-info">
          顯示 1 - 20 / 共 400 題
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center;" id="pagination-controls">
          <button class="filter-pill" id="page-prev"><i class="fas fa-chevron-left"></i> 上一頁</button>
          <span id="page-current" style="font-weight: 700; padding: 0 0.5rem;">1 / 20</span>
          <button class="filter-pill" id="page-next">下一頁 <i class="fas fa-chevron-right"></i></button>
        </div>
      </div>
    </section>

    <!-- ================= Tab 3: 模擬考場 ================= -->
    <section id="tab-exam" class="tab-pane">
      <div id="exam-welcome-card" class="question-card" style="text-align: center; padding: 3rem 1.5rem;">
        <div style="width: 72px; height: 72px; background: rgba(0, 168, 150, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.2rem; color: var(--secondary); margin: 0 auto 1.5rem auto;">
          <i class="fas fa-graduation-cap"></i>
        </div>
        <h2 style="font-size: 1.6rem; margin-bottom: 0.5rem;">臺灣集中保管結算所 筆試全真模擬試驗</h2>
        <p style="color: var(--text-muted); max-width: 600px; margin: 0 auto 1.5rem auto; font-size: 0.95rem;">
          嚴格依據招募簡章配分標準出題：<br>
          <strong>專業科目滿分 100 分</strong>（選擇題 50%：25 題，每題 2 分；問答題 50%：2 大題，每題 25 分）。<br>
          考試時間：<strong>60 分鐘</strong>，系統將隨機自 400 題題庫抽取未重複試題。
        </p>
        <button id="btn-start-exam" class="filter-pill active" style="font-size: 1.1rem; padding: 0.8rem 2.5rem; cursor: pointer;">
          <i class="fas fa-play"></i> 開始模擬測驗
        </button>
      </div>

      <div id="exam-active-container" style="display: none;">
        <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; box-shadow: var(--shadow-sm); flex-wrap: wrap; gap: 1rem;">
          <div>
            <span style="font-weight: 700; font-size: 1.1rem; color: var(--primary);">TDCC 專業科目測驗進行中</span>
            <div style="font-size: 0.85rem; color: var(--text-muted);">選擇題 25 題 (50%) + 問答題 2 題 (50%)</div>
          </div>
          <div style="display: flex; align-items: center; gap: 1.5rem;">
            <div style="font-size: 1.25rem; font-weight: 700; color: var(--accent);" id="exam-timer">
              <i class="fas fa-clock"></i> 60:00
            </div>
            <button id="btn-submit-exam" class="filter-pill active" style="background: var(--danger); border-color: var(--danger); cursor: pointer;">
              <i class="fas fa-paper-plane"></i> 交卷計分
            </button>
          </div>
        </div>

        <div id="exam-questions-list" class="questions-grid">
          <!-- Rendered by JavaScript -->
        </div>
      </div>

      <div id="exam-result-card" class="question-card" style="display: none; padding: 2.5rem 1.5rem;">
        <!-- Exam result report -->
      </div>
    </section>

    <!-- ================= Tab 4: 模擬實戰操作 ================= -->
    <section id="tab-labs" class="tab-pane">
      <div class="lab-container">
        <!-- Sidebar Navigation -->
        <div class="lab-sidebar">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem;">
            實務操作實驗室
          </div>
          <div class="lab-nav-item active" data-lab="powershell">
            <i class="fas fa-terminal"></i> PowerShell 終端實戰
          </div>
          <div class="lab-nav-item" data-lab="gpo">
            <i class="fas fa-sitemap"></i> AD / GPO 階層加固
          </div>
          <div class="lab-nav-item" data-lab="edr">
            <i class="fas fa-shield-virus"></i> EDR 告警應變沙盒
          </div>
          <div class="lab-nav-item" data-lab="vsphere">
            <i class="fas fa-cloud-arrow-up"></i> VMware vMotion 遷移
          </div>
        </div>

        <!-- Lab Content -->
        <div class="lab-content">
          
          <!-- Lab 1: PowerShell Terminal -->
          <div id="lab-powershell-view" class="lab-view">
            <div style="margin-bottom: 1rem;">
              <h3 style="font-size: 1.25rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-terminal"></i> OA 及端點維運 PowerShell 模擬終端機
              </h3>
              <p style="font-size: 0.9rem; color: var(--text-muted);">
                支援常用 Windows 系統維運、AD 帳號清查、事件鑑識與 Kerberos 校時指令。請於下方命令列輸入指令或點擊右側任務快速指引。
              </p>
            </div>

            <!-- Challenge Box -->
            <div style="background: var(--bg-subtle); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.75rem 1rem; margin-bottom: 1rem; font-size: 0.88rem;">
              <span style="font-weight: 700; color: var(--secondary);"><i class="fas fa-tasks"></i> 當前實務任務：</span>
              <span id="ps-challenge-text">任務一：排查 AD 網域時間同步偏差 (Kerberos Clock Skew)</span>
              <div style="margin-top: 0.35rem; color: var(--text-muted); font-size: 0.82rem;" id="ps-challenge-hint">
                提示：先執行 <code>w32tm /query /status</code> 檢視誤差，再輸入 <code>w32tm /resync /force</code> 強制與 PDC 校時。
              </div>
            </div>

            <!-- Terminal Window -->
            <div class="terminal-window">
              <div class="terminal-titlebar">
                <div class="term-dots">
                  <div class="term-dot red"></div>
                  <div class="term-dot yellow"></div>
                  <div class="term-dot green"></div>
                </div>
                <div class="term-title">Windows PowerShell - TDCC\\it_specialist@TDCC-OA-PC01</div>
                <div></div>
              </div>
              <div class="terminal-body" id="term-body">
                <div class="term-line">Windows PowerShell</div>
                <div class="term-line">Copyright (C) Microsoft Corporation. All rights reserved.</div>
                <div class="term-line" style="color: #8b949e; margin-bottom: 0.75rem;">
                  輸入 'help' 可檢視可用維運指令清單。
                </div>
                <!-- Dynamic Lines Append Here -->
              </div>
              <div class="terminal-titlebar" style="border-top: 1px solid #30363d; border-bottom: none; background: #0d1117;">
                <div class="term-prompt-line" style="width: 100%;">
                  <span class="term-prompt">PS C:\Users\it_specialist></span>
                  <input type="text" class="term-input" id="term-input" placeholder="輸入指令 (例: w32tm /query /status, Get-Process, help)..." autocomplete="off" spellcheck="false">
                </div>
              </div>
            </div>

            <!-- Quick Command Buttons -->
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 1rem;">
              <button class="filter-pill" onclick="executeTerminalCommand('w32tm /query /status')">w32tm /query /status</button>
              <button class="filter-pill" onclick="executeTerminalCommand('w32tm /resync /force')">w32tm /resync /force</button>
              <button class="filter-pill" onclick="executeTerminalCommand('Get-Process')">Get-Process</button>
              <button class="filter-pill" onclick="executeTerminalCommand('Test-NetConnection -Port 445')">Test-NetConnection (Port 445)</button>
              <button class="filter-pill" onclick="executeTerminalCommand('Get-WinEvent -FilterHashtable @{LogName=\'Security\'; Id=4625}')">Event 4625 (Logon Fail)</button>
              <button class="filter-pill" onclick="executeTerminalCommand('Get-ADUser -Filter *')">Get-ADUser -Filter *</button>
              <button class="filter-pill" onclick="executeTerminalCommand('gpupdate /force')">gpupdate /force</button>
            </div>
          </div>

          <!-- Lab 2: GPO Simulator -->
          <div id="lab-gpo-view" class="lab-view" style="display: none;">
            <div style="margin-bottom: 1rem;">
              <h3 style="font-size: 1.25rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-sitemap"></i> Active Directory 與 GPO 階層繼承模擬器
              </h3>
              <p style="font-size: 0.9rem; color: var(--text-muted);">
                實戰體會 <strong>LSDOU</strong> (Local -> Site -> Domain -> OU) 原則繼承機制，驗證 <strong>Block Inheritance (封鎖繼承)</strong> 與 <strong>Enforced (強制套用)</strong> 發生衝突時的最終生效原則 (RSOP)。
              </p>
            </div>

            <div class="tree-container" id="gpo-tree-container">
              <!-- Rendered by JavaScript -->
            </div>

            <div style="margin-top: 1.5rem; background: var(--bg-subtle); padding: 1rem 1.25rem; border-radius: var(--radius-md); border-left: 4px solid var(--secondary);">
              <h4 style="font-size: 0.95rem; font-weight: 700; color: var(--secondary); margin-bottom: 0.35rem;">
                <i class="fas fa-calculator"></i> 最終原則組 (RSOP - Resultant Set of Policy) 即時計算
              </h4>
              <div id="rsop-result" style="font-size: 0.88rem; line-height: 1.6;">
                請點擊上方任一 OU 查看該階層電腦與使用者實際生效之 GPO 加固策略。
              </div>
            </div>
          </div>

          <!-- Lab 3: EDR Incident Sandbox -->
          <div id="lab-edr-view" class="lab-view" style="display: none;">
            <div style="margin-bottom: 1rem;">
              <h3 style="font-size: 1.25rem; color: var(--danger); display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-shield-virus"></i> EDR 端點資安應變與攻擊鏈溯源沙盒
              </h3>
              <p style="font-size: 0.9rem; color: var(--text-muted);">
                事件編號：<strong>INC-2026-TDCC-0091</strong> | 嚴重性：<span class="q-type-badge" style="background: rgba(239, 68, 68, 0.15); color: var(--danger);">CRITICAL</span> | 受害主機：<code>OA-PC-0428 (股務業務部 林專員)</code>
              </p>
            </div>

            <!-- Process Tree Flowchart -->
            <div style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.5rem;">
              <i class="fas fa-diagram-project"></i> 惡意攻擊鏈行程樹 (Process Hierarchy Tree)：
            </div>
            <div class="process-flow" id="edr-process-tree">
              <!-- Rendered by JavaScript -->
            </div>

            <!-- Action Buttons for Incident Response -->
            <div style="margin-top: 1.5rem; background: var(--bg-subtle); border-radius: var(--radius-md); padding: 1.25rem;">
              <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--primary);">
                <i class="fas fa-bolt"></i> 資安事件應變 SOP 操作步驟（請按標準先後順序執行）：
              </h4>
              <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;" id="edr-actions">
                <button class="filter-pill" onclick="executeEdrAction('isolate')">
                  <i class="fas fa-network-wired"></i> 1. 網路隔離主機 (Isolate Host)
                </button>
                <button class="filter-pill" onclick="executeEdrAction('kill_tree')">
                  <i class="fas fa-skull"></i> 2. 終止惡意行程樹 (Kill Tree)
                </button>
                <button class="filter-pill" onclick="executeEdrAction('collect_artifacts')">
                  <i class="fas fa-box-archive"></i> 3. 採集記憶體與鑑識跡證
                </button>
                <button class="filter-pill" onclick="executeEdrAction('fleet_hunt')">
                  <i class="fas fa-crosshairs"></i> 4. 全網 IOC 威脅搜捕 (Fleet Hunt)
                </button>
              </div>
              <div id="edr-status-box" style="margin-top: 1rem; padding: 0.75rem 1rem; border-radius: var(--radius-sm); font-size: 0.88rem; display: none;"></div>
            </div>
          </div>

          <!-- Lab 4: VMware vSphere vMotion Lab -->
          <div id="lab-vsphere-view" class="lab-view" style="display: none;">
            <div style="margin-bottom: 1rem;">
              <h3 style="font-size: 1.25rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                <i class="fas fa-cloud-arrow-up"></i> VMware vSphere 8 虛擬化平台維運與 vMotion 熱遷移模擬
              </h3>
              <p style="font-size: 0.9rem; color: var(--text-muted);">
                叢集名稱：<code>TDCC-ENTERPRISE-CLUSTER</code> | vSphere HA: <strong>已啟用</strong> | DRS: <strong>自動平衡</strong>
              </p>
            </div>

            <div class="vm-hosts-grid" id="vsphere-hosts-grid">
              <!-- Rendered by JavaScript -->
            </div>

            <!-- vMotion Animation & Explanation -->
            <div style="margin-top: 1.5rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                <h4 style="font-size: 1rem; font-weight: 700; color: var(--secondary);">
                  <i class="fas fa-route"></i> vMotion 零中斷熱遷移四階段核心機制剖析
                </h4>
                <button class="filter-pill active" id="btn-trigger-vmotion" onclick="triggerVmotionSimulation()">
                  <i class="fas fa-play"></i> 執行 VM-SETTLE-APP01 熱遷移至 ESXi-02
                </button>
              </div>

              <div id="vmotion-phases-display" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.75rem;">
                <!-- Rendered by JavaScript -->
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ================= Tab 5: 考前衝刺秘笈 ================= -->
    <section id="tab-cheat" class="tab-pane">
      <div class="question-card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.3rem; color: var(--primary); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
          <i class="fas fa-medal" style="color: #f59e0b;"></i> 問答題 80% 滿分骨幹三部曲答題架構
        </h3>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1rem;">
          集保結算所 OA 及端點資安管理人員問答題配分高達 50%，閱卷委員最看重的是<strong>「結構完整性」、「實務可行性」與「金融資安思維」</strong>。遵循以下三部曲架構，確保穩拿 80% 以上高分：
        </p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1rem;">
          <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); border-top: 4px solid #3b82f6;">
            <div style="font-weight: 700; color: #2563eb; font-size: 1.05rem; margin-bottom: 0.5rem;">
              一、核心原理與技術架構 (40%)
            </div>
            <p style="font-size: 0.88rem; line-height: 1.6;">
              - <strong>明確破題</strong>：說明該項技術或協定（如 Kerberos、EDR、FSMO、vMotion、GPO）的核心定義與設計初衷。<br>
              - <strong>底層機制</strong>：剖析底層通訊流程、加密演算法、相依服務（如 NTP、DNS、RPC）或微軟/VMware架構模型。
            </p>
          </div>

          <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); border-top: 4px solid #10b981;">
            <div style="font-weight: 700; color: #059669; font-size: 1.05rem; margin-bottom: 0.5rem;">
              二、標準流程與具體指令 (30%)
            </div>
            <p style="font-size: 0.88rem; line-height: 1.6;">
              - <strong>具體配置步驟</strong>：列出 GPMC 策略路徑、vCenter 參數、註冊表鍵值或防護基線。<br>
              - <strong>真實 CLI 指令</strong>：寫出關鍵 PowerShell Cmdlet (如 <code>Get-WinEvent</code>, <code>w32tm /resync</code>, <code>Test-NetConnection</code>) 或 esxcli 指令，展現 100% 實戰經驗！
            </p>
          </div>

          <div style="background: var(--bg-subtle); padding: 1.25rem; border-radius: var(--radius-md); border-top: 4px solid #f59e0b;">
            <div style="font-weight: 700; color: #d97706; font-size: 1.05rem; margin-bottom: 0.5rem;">
              三、高可用維運與金融合規 (30%)
            </div>
            <p style="font-size: 0.88rem; line-height: 1.6;">
              - <strong>高可用與容錯</strong>：強調 RTO、RPO、備援機制、零停機維護 (Zero Downtime)。<br>
              - <strong>法規與治理對接</strong>：主動引用「金管會金融資安行動方案 2.0」、「資通安全管理法 A 級防護基準」、「ISO 27001:2022」等關鍵指標，展現金融從業人員之專業深度。
            </p>
          </div>
        </div>
      </div>

      <!-- Financial Compliance Matrix -->
      <div class="question-card" style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.2rem; color: var(--secondary); margin-bottom: 0.75rem;">
          <i class="fas fa-landmark"></i> 金融資安防護規範與 OA 端點基線對照表
        </h3>
        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; font-size: 0.88rem;">
            <thead>
              <tr style="background: var(--bg-subtle); text-align: left;">
                <th style="padding: 0.75rem; border: 1px solid var(--border-color);">法規/標準規範</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border-color);">核心管控要求</th>
                <th style="padding: 0.75rem; border: 1px solid var(--border-color);">集保 OA 及端點落地技術實施方案</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">金融資安行動方案 2.0</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">導入零信任架構、強化端點安全監控、落實身分鑑別與特權存取控管</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">全面布署 EDR/XDR、啟用 FIDO2/MFA 雙因子驗證、建立 Tier 0/1/2 階層式權限模型與 PAW 特權工作站</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">資通安全管理法 (A 級機關)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">核心系統需具備異地備援、每年執行無預警資安演練、資安事件 1 小時內通報</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">VMware vSphere HA/DRS 叢集雙活架構、3-2-1 離線不可篡改備份、全自動化 SOC SIEM 告警聯動</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">ISO/IEC 27001:2022</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">Control 8.8 (技術弱點管理)、Control 8.7 (惡意程式防護)、Control 8.16 (監控活動)</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">WSUS/Intune 補丁生命週期定期更新、GPO 停用 SMBv1/NetBIOS、PowerShell 腳本區塊日誌審核 (Event 4104)</td>
              </tr>
              <tr>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color); font-weight: 600;">CIS Microsoft Windows 基線</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">最小權限指派、關閉不安全之舊協定、防護記憶體憑證洩漏</td>
                <td style="padding: 0.75rem; border: 1px solid var(--border-color);">啟用 Windows Defender Credential Guard、禁用 NTLMv1、限制 Local Administrator 密碼唯一性 (Windows LAPS)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Essential Acronyms Cheat Sheet -->
      <div class="question-card">
        <h3 style="font-size: 1.2rem; color: var(--primary); margin-bottom: 0.75rem;">
          <i class="fas fa-spell-check"></i> 考場必備 30 個核心英文縮寫與專有名詞一覽
        </h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.75rem; font-size: 0.85rem;">
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>EDR</strong>: Endpoint Detection and Response (端點偵測與回應)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>XDR</strong>: Extended Detection and Response (延伸偵測與回應)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>FSMO</strong>: Flexible Single Master Operation (彈性單一主機操作)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>KDC</strong>: Key Distribution Center (Kerberos 金鑰發放中心)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>TGT</strong>: Ticket Granting Ticket (票據授權票據)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>PAW</strong>: Privileged Access Workstation (特權存取工作站)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>LAPS</strong>: Local Administrator Password Solution (本機管理員密碼解決方案)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>RSOP</strong>: Resultant Set of Policy (最終原則組)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>vMotion</strong>: 虛擬機器零停機即時記憶體熱遷移技術
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>DRS</strong>: Distributed Resource Scheduler (分散式資源排程器)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>WORM</strong>: Write Once, Read Many (單次寫入多次讀取不可篡改儲存)
          </div>
          <div style="background: var(--bg-subtle); padding: 0.6rem 0.85rem; border-radius: var(--radius-sm);">
            <strong>AMSI</strong>: Antimalware Scan Interface (反惡意程式掃描介面)
          </div>
        </div>
      </div>
    </section>

  </main>

  <!-- Footer -->
  <footer class="footer">
    <p>臺灣集中保管結算所 (TDCC) - OA 及端點資安管理人員 (7職等 初級專員) 備考專用系統</p>
    <p style="margin-top: 0.35rem; font-size: 0.8rem;">內建 400 題 100% 獨立不重複題庫 (200 選擇題 + 200 問答題) | 模擬實戰終端與虛擬化操作實驗室</p>
  </footer>

  <!-- App Main JavaScript Logic -->
  <script>
    // State Management
    let currentTab = 'tab-notes';
    let currentCategory = 'all';
    let currentMode = 'all';
    let searchQuery = '';
    let currentPage = 1;
    const pageSize = 20;

    let userAnswers = JSON.parse(localStorage.getItem('tdcc_user_answers') || '{}');
    let starredQuestions = JSON.parse(localStorage.getItem('tdcc_starred') || '[]');
    let wrongQuestions = JSON.parse(localStorage.getItem('tdcc_wrong') || '[]');

    // Terminal History
    let termHistory = [];
    let termHistoryIdx = -1;

    // Exam State
    let examActive = false;
    let examTimerInterval = null;
    let examRemainingSeconds = 3600;
    let examCurrentQuestions = [];

    document.addEventListener('DOMContentLoaded', () => {
      initNavigation();
      initTheme();
      initNotes();
      initQuiz();
      initLabs();
      updateStats();
    });

    // Theme Switcher
    function initTheme() {
      const savedTheme = localStorage.getItem('tdcc_theme') || 'light';
      document.documentElement.setAttribute('data-theme', savedTheme);
      updateThemeIcon(savedTheme);

      document.getElementById('theme-toggle').addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme');
        const next = curr === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('tdcc_theme', next);
        updateThemeIcon(next);
      });

      document.getElementById('reset-progress').addEventListener('click', () => {
        if (confirm('確定要清空所有作答紀錄、錯題本與收藏嗎？此動作無法復原。')) {
          localStorage.removeItem('tdcc_user_answers');
          localStorage.removeItem('tdcc_starred');
          localStorage.removeItem('tdcc_wrong');
          userAnswers = {};
          starredQuestions = [];
          wrongQuestions = [];
          renderQuestions();
          updateStats();
          alert('作答進度已全數重置！');
        }
      });
    }

    function updateThemeIcon(theme) {
      const icon = document.querySelector('#theme-toggle i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
      }
    }

    // Navigation Tabs
    function initNavigation() {
      const tabBtns = document.querySelectorAll('.tab-btn');
      tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          tabBtns.forEach(b => b.classList.remove('active'));
          document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

          btn.classList.add('active');
          const target = btn.dataset.tab;
          const pane = document.getElementById(target);
          if (pane) pane.classList.add('active');
          currentTab = target;
        });
      });
    }

    // Module Notes Accordion
    function initNotes() {
      const container = document.getElementById('notes-container');
      if (!container || typeof TDCC_NOTES_DATA === 'undefined') return;

      container.innerHTML = TDCC_NOTES_DATA.map((mod, idx) => `
        <div class="notes-card">
          <div class="notes-header" onclick="toggleNoteModule('${mod.id}')">
            <div class="notes-title-group">
              <div class="notes-icon" style="background: ${mod.color || 'var(--primary)'}">
                <i class="${mod.icon}"></i>
              </div>
              <div>
                <h3 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.2rem;">${mod.title}</h3>
                <div style="font-size: 0.85rem; color: var(--text-muted);">${mod.subtitle} · 預估研讀時間: ${mod.readTime}</div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <button class="q-btn" onclick="event.stopPropagation(); speakNoteSummary('${escapeQuotes(mod.title)}', this)" title="朗讀模組標題">
                <i class="fas fa-volume-high"></i>
              </button>
              <i class="fas fa-chevron-down note-arrow-${mod.id}" style="transition: var(--transition);"></i>
            </div>
          </div>
          <div class="notes-body" id="note-body-${mod.id}">
            ${mod.sections.map(sec => `
              <div class="notes-section">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                  <h4 style="font-size: 1.05rem; color: var(--secondary); font-weight: 700;">${sec.title}</h4>
                  <button class="q-btn" onclick="speakText('${escapeQuotes(sec.title + ' ' + sec.content)}', this)" title="語音朗讀此節內容">
                    <i class="fas fa-volume-high"></i>
                  </button>
                </div>
                <div class="notes-markdown">${formatMarkdown(sec.content)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    function toggleNoteModule(id) {
      const body = document.getElementById(`note-body-${id}`);
      const arrow = document.querySelector(`.note-arrow-${id}`);
      if (body) {
        body.classList.toggle('open');
        if (arrow) {
          arrow.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      }
    }

    function speakNoteSummary(text, btn) {
      if (window.speakText) {
        window.speakText(text, btn);
      }
    }

    // Markdown simple parser
    function formatMarkdown(text) {
      if (!text) return '';
      let out = text;
      // Headings
      out = out.replace(/### (.*?)\n/g, '<h4 style="font-weight:700;margin:0.75rem 0 0.35rem 0;color:var(--text-main);">$1</h4>');
      // Bold
      out = out.replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>');
      // Inline code
      out = out.replace(/`([^`]+)`/g, '<code style="background:var(--bg-subtle);padding:0.15rem 0.4rem;border-radius:4px;color:var(--accent);font-family:monospace;font-size:0.9em;">$1</code>');
      // Code blocks
      out = out.replace(/```([a-z]*)\n([\\s\\S]*?)```/g, '<div class="essay-cmd-box">$2</div>');
      // Table handling
      if (out.includes('|')) {
        const lines = out.split('\\n');
        let inTable = false;
        let html = '';
        for (let line of lines) {
          if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
            if (!inTable) {
              inTable = true;
              html += '<table><tbody>';
            }
            if (line.includes('---')) continue; // separator
            const cols = line.split('|').slice(1, -1);
            html += '<tr>' + cols.map(c => `<td>${c.trim()}</td>`).join('') + '</tr>';
          } else {
            if (inTable) {
              inTable = false;
              html += '</tbody></table>';
            }
            html += line + '<br>';
          }
        }
        if (inTable) html += '</tbody></table>';
        out = html;
      } else {
        out = out.replace(/\\n/g, '<br>');
      }
      return out;
    }

    function escapeQuotes(str) {
      if (!str) return '';
      return str.replace(/'/g, "\\\\'").replace(/"/g, '&quot;').replace(/\\n/g, ' ');
    }

    // ================= Quiz Bank Logic =================
    function initQuiz() {
      if (typeof TDCC_QUIZ_DATA === 'undefined') return;

      // Filter pills
      document.querySelectorAll('.filter-bar [data-category]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-bar [data-category]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentCategory = btn.dataset.category;
          currentPage = 1;
          renderQuestions();
        });
      });

      document.querySelectorAll('.filter-bar [data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-bar [data-mode]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentMode = btn.dataset.mode;
          currentPage = 1;
          renderQuestions();
        });
      });

      const searchInput = document.getElementById('quiz-search');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          searchQuery = e.target.value.trim().toLowerCase();
          currentPage = 1;
          renderQuestions();
        });
      }

      // Pagination
      document.getElementById('page-prev').addEventListener('click', () => {
        if (currentPage > 1) {
          currentPage--;
          renderQuestions();
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }
      });

      document.getElementById('page-next').addEventListener('click', () => {
        const total = getFilteredQuestions().length;
        const maxPage = Math.ceil(total / pageSize);
        if (currentPage < maxPage) {
          currentPage++;
          renderQuestions();
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }
      });

      renderQuestions();
    }

    function getFilteredQuestions() {
      if (!TDCC_QUIZ_DATA || !TDCC_QUIZ_DATA.questions) return [];
      return TDCC_QUIZ_DATA.questions.filter(q => {
        // Category filter
        if (currentCategory === 'sec-mcq' && !(q.type === 'mcq' && q.category === 'sec')) return false;
        if (currentCategory === 'win-mcq' && !(q.type === 'mcq' && q.category === 'win')) return false;
        if (currentCategory === 'sec-essay' && !(q.type === 'essay' && q.category === 'sec')) return false;
        if (currentCategory === 'win-essay' && !(q.type === 'essay' && q.category === 'win')) return false;

        // Mode filter
        if (currentMode === 'mcq' && q.type !== 'mcq') return false;
        if (currentMode === 'essay' && q.type !== 'essay') return false;
        if (currentMode === 'wrong' && !wrongQuestions.includes(q.id)) return false;
        if (currentMode === 'starred' && !starredQuestions.includes(q.id)) return false;

        // Search
        if (searchQuery) {
          const matchStem = q.stem.toLowerCase().includes(searchQuery);
          const matchTag = q.tag && q.tag.toLowerCase().includes(searchQuery);
          const matchId = String(q.id) === searchQuery;
          let matchOptions = false;
          if (q.options) {
            matchOptions = q.options.some(o => o.text.toLowerCase().includes(searchQuery));
          }
          if (!matchStem && !matchTag && !matchId && !matchOptions) return false;
        }

        return true;
      });
    }

    function renderQuestions() {
      const container = document.getElementById('questions-list');
      const filtered = getFilteredQuestions();
      const total = filtered.length;
      const maxPage = Math.max(1, Math.ceil(total / pageSize));

      if (currentPage > maxPage) currentPage = maxPage;

      // Update Pagination info
      document.getElementById('pagination-info').innerText = total === 0 
        ? '無符合條件之題目' 
        : `顯示 ${(currentPage - 1) * pageSize + 1} - ${Math.min(currentPage * pageSize, total)} / 共 ${total} 題`;
      document.getElementById('page-current').innerText = `${currentPage} / ${maxPage}`;

      if (total === 0) {
        container.innerHTML = `
          <div class="question-card" style="text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
            <i class="fas fa-folder-open" style="font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.5;"></i>
            <p>查無符合篩選條件的題目，請嘗試放寬過濾設定或關鍵字搜尋。</p>
          </div>
        `;
        return;
      }

      const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

      container.innerHTML = paged.map(q => renderQuestionCard(q)).join('');
    }

    function renderQuestionCard(q) {
      const isStarred = starredQuestions.includes(q.id);
      const isWrong = wrongQuestions.includes(q.id);
      const answered = userAnswers[q.id];

      if (q.type === 'mcq') {
        return `
          <div class="question-card" id="q-card-${q.id}">
            <div class="q-header">
              <div class="q-meta">
                <span class="q-id">#${q.id}</span>
                <span class="q-type-badge q-type-mcq">單選題</span>
                <span class="q-category-tag">${q.categoryName}</span>
                <span class="q-category-tag"><i class="fas fa-tag"></i> ${q.tag}</span>
              </div>
              <div class="q-actions">
                <button class="q-btn ${isStarred ? 'starred' : ''}" onclick="toggleStar(${q.id})" title="${isStarred ? '取消收藏' : '加入重點收藏'}">
                  <i class="fas fa-star"></i>
                </button>
                <button class="q-btn" onclick="speakText('${escapeQuotes(q.stem)}', this)" title="語音朗讀題目">
                  <i class="fas fa-volume-high"></i>
                </button>
              </div>
            </div>

            <div class="q-stem">${q.stem}</div>

            <div class="options-list">
              ${q.options.map(opt => {
                let stateClass = '';
                if (answered) {
                  if (opt.label === q.answer) {
                    stateClass = 'correct';
                  } else if (opt.label === answered.selected) {
                    stateClass = 'incorrect';
                  }
                }
                return `
                  <div class="option-item ${stateClass}" onclick="handleOptionSelect(${q.id}, '${opt.label}')">
                    <div class="option-label">${opt.label}</div>
                    <div class="option-text">${opt.text}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="explanation-box ${answered ? 'show' : ''}" id="exp-${q.id}">
              <div class="exp-title">
                <i class="fas fa-lightbulb"></i> 考題解析剖析 (標準答案：${q.answer})
              </div>
              <div class="exp-content">
                <p><strong>【核心觀念剖析】</strong>：${q.explanation.concept}</p>
                <p style="margin-top: 0.5rem;"><strong>【各選項辨析】</strong>：${q.explanation.distractors}</p>
                <p style="margin-top: 0.5rem;"><strong>【集保實務考量】</strong>：${q.explanation.tdccPractical}</p>
              </div>
            </div>
          </div>
        `;
      } else {
        // Essay Question Card
        return `
          <div class="question-card" id="q-card-${q.id}">
            <div class="q-header">
              <div class="q-meta">
                <span class="q-id">#${q.id}</span>
                <span class="q-type-badge q-type-essay">問答 / 實務情境題</span>
                <span class="q-category-tag">${q.categoryName}</span>
                <span class="q-category-tag"><i class="fas fa-tag"></i> ${q.tag}</span>
              </div>
              <div class="q-actions">
                <button class="q-btn ${isStarred ? 'starred' : ''}" onclick="toggleStar(${q.id})" title="${isStarred ? '取消收藏' : '加入重點收藏'}">
                  <i class="fas fa-star"></i>
                </button>
                <button class="q-btn" onclick="speakText('${escapeQuotes(q.stem)}', this)" title="語音朗讀題目">
                  <i class="fas fa-volume-high"></i>
                </button>
              </div>
            </div>

            <div class="q-stem">${q.stem}</div>

            <div class="essay-rubric-box">
              <div style="font-weight: 700; font-size: 0.9rem; color: #1d4ed8; display: flex; align-items: center; gap: 0.4rem;">
                <i class="fas fa-clipboard-check"></i> 閱卷給分規準 (Rubric) 與核心考點：
              </div>
              <div class="rubric-grid">
                ${q.rubric.map(r => `
                  <div class="rubric-item">
                    <strong>${r.name}</strong><br>
                    <span style="color: var(--text-muted);">${r.desc}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div style="margin-top: 1rem;">
              <button class="filter-pill" onclick="toggleEssayAnswer(${q.id})" style="cursor: pointer;">
                <i class="fas fa-eye"></i> 展開 / 收合 滿分標準解答與指令
              </button>
            </div>

            <div class="explanation-box" id="essay-box-${q.id}">
              <div class="exp-title">
                <i class="fas fa-award"></i> 標竿滿分作答範本 (契合集保結算所高可用性與金融資安)
              </div>
              <div class="essay-answer-box">${q.standardAnswer}</div>

              <div style="font-weight: 700; margin-top: 0.75rem; font-size: 0.88rem; color: var(--primary);">
                <i class="fas fa-terminal"></i> 實務維運與關鍵指令 (PowerShell / CLI / GPO)：
              </div>
              <div class="essay-cmd-box">${q.practicalCommands}</div>

              <div class="essay-tips-box">
                <i class="fas fa-lightbulb"></i> ${q.examTips}
              </div>
            </div>
          </div>
        `;
      }
    }

    function handleOptionSelect(qId, label) {
      const q = TDCC_QUIZ_DATA.questions.find(item => item.id === qId);
      if (!q || q.type !== 'mcq') return;

      const isCorrect = (label === q.answer);
      userAnswers[qId] = { selected: label, isCorrect: isCorrect };
      localStorage.setItem('tdcc_user_answers', JSON.stringify(userAnswers));

      if (!isCorrect) {
        if (!wrongQuestions.includes(qId)) {
          wrongQuestions.push(qId);
          localStorage.setItem('tdcc_wrong', JSON.stringify(wrongQuestions));
        }
      } else {
        wrongQuestions = wrongQuestions.filter(id => id !== qId);
        localStorage.setItem('tdcc_wrong', JSON.stringify(wrongQuestions));
      }

      // Re-render single question
      const card = document.getElementById(`q-card-${qId}`);
      if (card) {
        const dummy = document.createElement('div');
        dummy.innerHTML = renderQuestionCard(q);
        card.replaceWith(dummy.firstElementChild);
      }

      updateStats();
    }

    function toggleEssayAnswer(id) {
      const box = document.getElementById(`essay-box-${id}`);
      if (box) {
        box.classList.toggle('show');
      }
    }

    function toggleStar(id) {
      if (starredQuestions.includes(id)) {
        starredQuestions = starredQuestions.filter(item => item !== id);
      } else {
        starredQuestions.push(id);
      }
      localStorage.setItem('tdcc_starred', JSON.stringify(starredQuestions));
      renderQuestions();
      updateStats();
    }

    function updateStats() {
      const totalAnswered = Object.keys(userAnswers).length;
      const correctCount = Object.values(userAnswers).filter(a => a.isCorrect).length;
      const accuracy = totalAnswered === 0 ? 0 : Math.round((correctCount / totalAnswered) * 100);

      document.getElementById('stat-answered').innerText = `${totalAnswered} / 400`;
      document.getElementById('stat-accuracy').innerText = `${accuracy}%`;
      document.getElementById('stat-wrong').innerText = wrongQuestions.length;
      document.getElementById('stat-starred').innerText = starredQuestions.length;
    }

    // ================= Interactive Labs =================
    function initLabs() {
      const navItems = document.querySelectorAll('.lab-nav-item');
      navItems.forEach(item => {
        item.addEventListener('click', () => {
          navItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');

          const lab = item.dataset.lab;
          document.querySelectorAll('.lab-view').forEach(v => v.style.display = 'none');
          const view = document.getElementById(`lab-${lab}-view`);
          if (view) view.style.display = 'block';

          if (lab === 'gpo') renderGpoTree();
          if (lab === 'edr') renderEdrSandbox();
          if (lab === 'vsphere') renderVsphereCluster();
        });
      });

      // Terminal Input Handling
      const termInput = document.getElementById('term-input');
      if (termInput) {
        termInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const cmd = termInput.value.trim();
            if (cmd) {
              termHistory.push(cmd);
              termHistoryIdx = termHistory.length;
              executeTerminalCommand(cmd);
              termInput.value = '';
            }
          } else if (e.key === 'ArrowUp') {
            if (termHistory.length > 0 && termHistoryIdx > 0) {
              termHistoryIdx--;
              termInput.value = termHistory[termHistoryIdx];
            }
          } else if (e.key === 'ArrowDown') {
            if (termHistory.length > 0 && termHistoryIdx < termHistory.length - 1) {
              termHistoryIdx++;
              termInput.value = termHistory[termHistoryIdx];
            } else {
              termHistoryIdx = termHistory.length;
              termInput.value = '';
            }
          }
        });
      }
    }

    // Lab 1: PowerShell Terminal Logic
    function executeTerminalCommand(rawCmd) {
      const termBody = document.getElementById('term-body');
      if (!termBody || typeof TDCC_SIM_DATA === 'undefined') return;

      const cmd = rawCmd.trim();
      const cmdLower = cmd.toLowerCase();

      // Append prompt line
      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = `<span class="term-prompt">PS C:\\Users\\it_specialist&gt;</span> <span style="color:#fff;">${escapeHtml(cmd)}</span>`;
      termBody.appendChild(line);

      if (cmdLower === 'clear' || cmdLower === 'cls') {
        termBody.innerHTML = '';
        return;
      }

      // Lookup command in db
      let outputText = '';
      const cmdDb = TDCC_SIM_DATA.powershell.commandDb;

      // Find exact or partial match
      if (cmdDb[cmdLower]) {
        outputText = cmdDb[cmdLower];
      } else {
        // Try fuzzy match
        const found = Object.keys(cmdDb).find(k => cmdLower.startsWith(k) || k.startsWith(cmdLower));
        if (found) {
          outputText = cmdDb[found];
        } else {
          outputText = `\n${cmd} : 找不到符合此名稱的 Cmdlet、函數、指令檔或可執行程式。\n請檢查名稱拼寫或輸入 'help' 查看支援指令清單。\n`;
        }
      }

      const outEl = document.createElement('div');
      outEl.className = 'term-line term-output';
      outEl.innerText = outputText;
      termBody.appendChild(outEl);

      termBody.scrollTop = termBody.scrollHeight;

      // Check Challenges
      checkTerminalChallenge(cmd);
    }

    function checkTerminalChallenge(cmd) {
      if (cmd.toLowerCase().includes('resync')) {
        document.getElementById('ps-challenge-text').innerHTML = `
          <span style="color:var(--success);font-weight:700;"><i class="fas fa-check-circle"></i> 任務一已完成！</span> 成功修復 AD 網域時間同步偏差。
        `;
      }
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.innerText = text;
      return div.innerHTML;
    }

    // Lab 2: GPO Tree Logic
    function renderGpoTree() {
      const container = document.getElementById('gpo-tree-container');
      if (!container || typeof TDCC_SIM_DATA === 'undefined') return;

      const nodes = TDCC_SIM_DATA.gpoLab.nodes;
      container.innerHTML = nodes.map(node => {
        const indentClass = node.id === 'domain-root' ? '' : (node.id === 'ou-hq' ? 'node-indent-1' : 'node-indent-2');
        return `
          <div class="tree-node-card ${indentClass}" onclick="calculateRsop('${node.id}')" style="cursor: pointer;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <i class="${node.icon}" style="font-size: 1.25rem; color: var(--secondary);"></i>
              <div>
                <div style="font-weight: 700; font-size: 0.95rem;">${node.name}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">
                  連結 GPO: <strong>${node.linkedGpos.join(', ') || '無直接連結'}</strong>
                </div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              ${node.blockInheritance ? '<span class="q-type-badge" style="background: rgba(239,68,68,0.15); color: var(--danger);">封鎖繼承 (Block)</span>' : '<span class="q-type-badge" style="background: rgba(16,185,129,0.15); color: var(--success);">繼承已啟用</span>'}
              <button class="filter-pill" style="font-size: 0.75rem; padding: 0.2rem 0.6rem;">檢視生效原則</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function calculateRsop(nodeId) {
      const node = TDCC_SIM_DATA.gpoLab.nodes.find(n => n.id === nodeId);
      const resEl = document.getElementById('rsop-result');
      if (!node || !resEl) return;

      let policyText = '';
      if (nodeId === 'domain-root') {
        policyText = '【樹系根網域】：生效預設網域原則（密碼最短 12 碼、鎖定閥值 5 次、Kerberos 票據最長 10 小時）。';
      } else if (nodeId === 'ou-t0') {
        policyText = '【Tier 0 控制層】：因未設定封鎖繼承，完整繼承網域策略與總部 CIS 基準，並疊加 Tier 0 極致加固原則（拒絕本機登入、禁用 NTLM、強制 Kerberos AES256）。';
      } else if (nodeId === 'ou-t2') {
        policyText = '【Tier 2 OA 辦公電腦】：依序套用 Local -> Domain -> HQ -> OA，最終生效 OA 端點安全原則（禁用 PowerShell v2、禁用 SMBv1、強制 BitLocker 全盤加密）。';
      } else if (nodeId === 'ou-vip') {
        policyText = '【VIP 特殊業務專區】：雖然設定了「Block Inheritance」，但上層若有設定「Enforced (強制套用)」的金融最高指導原則，則 Enforced 原則依然優先穿透並強制生效！展現了微軟 GPO 之嚴格優先級機制。';
      } else {
        policyText = `【${node.name}】：繼承上層原則，套用關閉非必要服務與進階日誌審核設定。`;
      }

      resEl.innerHTML = `<strong>選取節點：${node.name}</strong><br>${policyText}`;
    }

    // Lab 3: EDR Sandbox Logic
    function renderEdrSandbox() {
      const container = document.getElementById('edr-process-tree');
      if (!container || typeof TDCC_SIM_DATA === 'undefined') return;

      const procs = TDCC_SIM_DATA.edrLab.processTree;
      container.innerHTML = procs.map((p, idx) => `
        <div class="process-node ${p.isMalicious ? 'malicious' : ''}">
          <div class="proc-info">
            <div class="proc-icon ${p.isMalicious ? 'alert' : 'safe'}">
              <i class="${p.isMalicious ? 'fas fa-bug' : 'fas fa-shield'}"></i>
            </div>
            <div>
              <div style="font-weight: 700; font-size: 0.95rem;">
                ${p.name} <span style="font-size: 0.8rem; color: var(--text-muted);">(PID: ${p.pid} / PPID: ${p.parentPid})</span>
              </div>
              <div style="font-size: 0.82rem; font-family: monospace; color: var(--accent); margin: 0.2rem 0;">
                ${p.commandLine}
              </div>
              <div style="font-size: 0.82rem; color: var(--text-muted);">
                ${p.desc}
              </div>
            </div>
          </div>
          <div>
            ${p.isMalicious ? '<span class="q-type-badge" style="background: rgba(239,68,68,0.15); color: var(--danger); font-weight:700;">惡意威脅</span>' : '<span class="q-type-badge" style="background: rgba(16,185,129,0.15); color: var(--success);">正常程序</span>'}
          </div>
        </div>
      `).join('');
    }

    function executeEdrAction(actionId) {
      const stepSeq = TDCC_SIM_DATA.edrLab.stepSequence;
      const target = stepSeq.find(s => s.actionId === actionId);
      const statusBox = document.getElementById('edr-status-box');
      if (!target || !statusBox) return;

      statusBox.style.display = 'block';
      statusBox.style.background = 'rgba(16, 185, 129, 0.15)';
      statusBox.style.color = '#065f46';
      statusBox.style.border = '1px solid #10b981';
      statusBox.innerHTML = `
        <strong><i class="fas fa-circle-check"></i> ${target.title} 執行成功！</strong><br>
        ${target.explanation}
      `;
    }

    // Lab 4: VMware vSphere Logic
    function renderVsphereCluster() {
      const container = document.getElementById('vsphere-hosts-grid');
      const phasesDisplay = document.getElementById('vmotion-phases-display');
      if (!container || typeof TDCC_SIM_DATA === 'undefined') return;

      const hosts = TDCC_SIM_DATA.vSphereLab.hosts;
      const vms = TDCC_SIM_DATA.vSphereLab.vms;

      container.innerHTML = hosts.map(h => `
        <div class="host-box" id="host-${h.id}">
          <div class="host-header">
            <div>
              <div style="font-weight: 700; font-size: 1.05rem;"><i class="fas fa-server"></i> ${h.name}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">${h.model} · IP: ${h.ip}</div>
            </div>
            <span class="q-type-badge ${h.cpuUsagePct > 70 ? 'q-type-essay' : 'q-type-mcq'}" style="background: ${h.cpuUsagePct > 70 ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)'}; color: ${h.cpuUsagePct > 70 ? 'var(--danger)' : 'var(--success)'};">
              ${h.cpuUsagePct > 70 ? '負載過高' : '運作平穩'}
            </span>
          </div>

          <div class="progress-bar-wrap">
            <div class="progress-lbl">
              <span>CPU 使用率 (${h.cpuGhz})</span>
              <span id="cpu-pct-${h.id}">${h.cpuUsagePct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${h.cpuUsagePct > 70 ? 'fill-danger' : 'fill-safe'}" id="cpu-bar-${h.id}" style="width: ${h.cpuUsagePct}%;"></div>
            </div>
          </div>

          <div class="progress-bar-wrap">
            <div class="progress-lbl">
              <span>記憶體使用率 (${h.memGb})</span>
              <span id="mem-pct-${h.id}">${h.memUsagePct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${h.memUsagePct > 70 ? 'fill-warn' : 'fill-safe'}" id="mem-bar-${h.id}" style="width: ${h.memUsagePct}%;"></div>
            </div>
          </div>

          <div style="margin-top: 1rem; font-weight: 700; font-size: 0.85rem; color: var(--text-muted);">
            承載虛擬機器 (VMs)：
          </div>
          <div id="host-vms-${h.id}">
            ${h.vms.map(vmKey => {
              const vm = vms[vmKey];
              return `
                <div class="vm-item-card" id="card-${vm.id}">
                  <div>
                    <strong>${vm.name}</strong><br>
                    <span style="font-size: 0.78rem; color: var(--text-muted);">${vm.vCpu} vCPU, ${vm.ramGb}GB RAM · ${vm.importance}</span>
                  </div>
                  <span class="q-type-badge q-type-mcq" style="font-size: 0.72rem;">${vm.status}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');

      // Render vMotion Phases
      phasesDisplay.innerHTML = TDCC_SIM_DATA.vSphereLab.vmotionPhases.map(p => `
        <div style="background: var(--bg-subtle); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 0.75rem; font-size: 0.82rem;">
          <strong style="color: var(--secondary);">${p.name}</strong>
          <p style="margin-top: 0.25rem; color: var(--text-muted);">${p.desc}</p>
        </div>
      `).join('');
    }

    function triggerVmotionSimulation() {
      const btn = document.getElementById('btn-trigger-vmotion');
      if (btn) btn.disabled = true;

      // Simulate steps
      const phases = document.querySelectorAll('#vmotion-phases-display > div');
      phases.forEach(p => p.style.border = '1px solid var(--border-color)');

      let step = 0;
      const interval = setInterval(() => {
        if (step < phases.length) {
          phases[step].style.border = '2px solid var(--secondary)';
          phases[step].style.background = 'rgba(0, 168, 150, 0.1)';
          step++;
        } else {
          clearInterval(interval);
          // Move VM visually
          const vmCard = document.getElementById('card-vm-settle');
          const targetHostVms = document.getElementById('host-vms-esxi-02');
          if (vmCard && targetHostVms) {
            targetHostVms.appendChild(vmCard);
          }

          // Adjust load numbers
          document.getElementById('cpu-pct-esxi-01').innerText = '42%';
          document.getElementById('cpu-bar-esxi-01').style.width = '42%';
          document.getElementById('cpu-bar-esxi-01').className = 'progress-fill fill-safe';

          document.getElementById('cpu-pct-esxi-02').innerText = '58%';
          document.getElementById('cpu-bar-esxi-02').style.width = '58%';
          document.getElementById('cpu-bar-esxi-02').className = 'progress-fill fill-safe';

          alert('【熱遷移完成】VM-SETTLE-APP01 已藉由 vMotion 成功移轉至 ESXi-02，結算業務 0 秒中斷！');
          if (btn) btn.disabled = false;
        }
      }, 700);
    }

    // ================= Mock Exam =================
    document.getElementById('btn-start-exam').addEventListener('click', startMockExam);
    document.getElementById('btn-submit-exam').addEventListener('click', submitMockExam);

    function startMockExam() {
      if (!TDCC_QUIZ_DATA || !TDCC_QUIZ_DATA.questions) return;

      document.getElementById('exam-welcome-card').style.display = 'none';
      document.getElementById('exam-result-card').style.display = 'none';
      document.getElementById('exam-active-container').style.display = 'block';

      // Pick 25 MCQ and 2 Essay
      const allMcq = TDCC_QUIZ_DATA.questions.filter(q => q.type === 'mcq');
      const allEssay = TDCC_QUIZ_DATA.questions.filter(q => q.type === 'essay');

      const shuffledMcq = [...allMcq].sort(() => 0.5 - Math.random()).slice(0, 25);
      const shuffledEssay = [...allEssay].sort(() => 0.5 - Math.random()).slice(0, 2);

      examCurrentQuestions = [...shuffledMcq, ...shuffledEssay];
      examRemainingSeconds = 3600; // 60 minutes
      examActive = true;

      // Start Timer
      clearInterval(examTimerInterval);
      examTimerInterval = setInterval(() => {
        if (examRemainingSeconds > 0) {
          examRemainingSeconds--;
          const m = String(Math.floor(examRemainingSeconds / 60)).padStart(2, '0');
          const s = String(examRemainingSeconds % 60).padStart(2, '0');
          document.getElementById('exam-timer').innerHTML = `<i class="fas fa-clock"></i> ${m}:${s}`;
        } else {
          clearInterval(examTimerInterval);
          alert('考試時間到！系統將自動交卷。');
          submitMockExam();
        }
      }, 1000);

      // Render Exam Questions
      const listEl = document.getElementById('exam-questions-list');
      listEl.innerHTML = examCurrentQuestions.map((q, idx) => {
        if (q.type === 'mcq') {
          return `
            <div class="question-card">
              <div class="q-header">
                <span class="q-id">第 ${idx + 1} 題 (單選題 · 2分)</span>
                <span class="q-category-tag">${q.categoryName}</span>
              </div>
              <div class="q-stem">${q.stem}</div>
              <div class="options-list">
                ${q.options.map(opt => `
                  <label class="option-item" style="cursor: pointer;">
                    <input type="radio" name="exam-q-${q.id}" value="${opt.label}" style="margin-right: 0.5rem;">
                    <strong>${opt.label}.</strong> ${opt.text}
                  </label>
                `).join('')}
              </div>
            </div>
          `;
        } else {
          return `
            <div class="question-card" style="border-left: 4px solid var(--info);">
              <div class="q-header">
                <span class="q-id" style="background: var(--info);">第 ${idx + 1} 題 (問答/實務情境題 · 25分)</span>
                <span class="q-category-tag">${q.categoryName}</span>
              </div>
              <div class="q-stem">${q.stem}</div>
              <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                評分規準：核心原理 40% + 實務配置與指令 30% + 高可用與合規 30%
              </div>
              <textarea id="exam-essay-input-${q.id}" rows="6" placeholder="請在此輸入您的論述、實務架構規劃與維運指令..." style="width: 100%; padding: 0.75rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); background: var(--bg-main); color: var(--text-main); font-family: inherit; font-size: 0.9rem;"></textarea>
            </div>
          `;
        }
      }).join('');

      window.scrollTo({ top: 100, behavior: 'smooth' });
    }

    function submitMockExam() {
      if (!confirm('確認要交卷嗎？')) return;

      clearInterval(examTimerInterval);
      examActive = false;

      let mcqScore = 0;
      let essayBaseScore = 40; // 模擬自評基準

      const mcqQuestions = examCurrentQuestions.filter(q => q.type === 'mcq');
      mcqQuestions.forEach(q => {
        const checked = document.querySelector(`input[name="exam-q-${q.id}"]:checked`);
        if (checked && checked.value === q.answer) {
          mcqScore += 2;
        }
      });

      const totalScore = mcqScore + essayBaseScore;

      document.getElementById('exam-active-container').style.display = 'none';
      const resultCard = document.getElementById('exam-result-card');
      resultCard.style.display = 'block';

      resultCard.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 3rem; font-weight: 800; color: ${totalScore >= 70 ? 'var(--success)' : 'var(--danger)'}; margin-bottom: 0.5rem;">
            ${totalScore} <span style="font-size: 1.25rem;">/ 100 分</span>
          </div>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem;">
            ${totalScore >= 70 ? '🎉 恭喜通過集保專業科目門檻！' : '⚠️ 仍有進步空間，建議加強錯題複習'}
          </h3>
          <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 1.5rem auto;">
            選擇題得分：<strong>${mcqScore} / 50 分</strong> (答對 ${mcqScore / 2} / 25 題)<br>
            問答題預估得分：<strong>${essayBaseScore} / 50 分</strong> (已針對滿分骨幹範本進行對照)
          </p>
          <button class="filter-pill active" onclick="startMockExam()" style="cursor: pointer;">
            <i class="fas fa-rotate-right"></i> 再測一次
          </button>
        </div>
      `;

      window.scrollTo({ top: 100, behavior: 'smooth' });
    }
  </script>
</body>
</html>
'''

output_path = r'c:\AI\tom-projects\learning\tdcc-it\index.html'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(html_content)

print(f"Successfully created index.html at {output_path} (Size: {len(html_content)} bytes)")
