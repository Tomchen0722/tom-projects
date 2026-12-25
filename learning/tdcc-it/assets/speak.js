/**
 * 臺灣集中保管結算所 (TDCC) 備考系統 - 全自動英文發音 ＋ 雙語朗讀引擎 (Web Speech API TTS)
 * 特色：
 * 1. 相容保留 window.tdccTts / window.speakText(text, btn, lang)，支援單節講義與題庫整題朗讀。
 * 2. 全頁自動偵測英文並注入「🔊」發音按鈕（涵蓋 8 大模組、400 題題庫、模擬考場、4 大實驗室與秘笈）：
 *    - 透過 MutationObserver 即時掃描所有新渲染內容。
 *    - 智慧處理按鈕內 / 選項內文字，點「🔊」立即發音且不誤觸發作答或分頁切換。
 * 3. 集保資安暨 Windows/VMware 專有名詞發音字典優化（TDCC, OA, FSMO, KDC, WDAC, vMotion, FIDO2, LOLBins 等）。
 * 4. 滑鼠反白選取英文自動浮現「🔊 朗讀所選英文」氣泡，支援 Header 語速切換 (0.88x / 1.0x) 與一鍵停止。
 */

(function () {
  'use strict';

  // 1. 動態注入全站英文發音按鈕與氣泡樣式
  const styleEl = document.createElement('style');
  styleEl.id = 'tdcc-tts-styles';
  styleEl.textContent = `
    .en-speak-wrap {
      display: inline;
    }
    .en-term-txt {
      border-bottom: 1.5px dotted rgba(0, 168, 150, 0.55);
      cursor: pointer;
      transition: background-color 0.15s ease;
      border-radius: 3px;
      padding: 0 2px;
    }
    .en-term-txt:hover {
      background: rgba(0, 168, 150, 0.14);
    }
    .spk-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin: 0 3px 0 2px;
      padding: 0 5px;
      height: 1.35em;
      font-size: 0.78em;
      line-height: 1;
      color: #0369a1;
      background: #e0f2fe;
      border: 1px solid rgba(2, 132, 199, 0.35);
      border-radius: 4px;
      cursor: pointer;
      user-select: none;
      vertical-align: baseline;
      transition: all 0.18s ease;
    }
    [data-theme="dark"] .spk-btn {
      color: #7dd3fc;
      background: rgba(2, 132, 199, 0.22);
      border-color: rgba(56, 189, 248, 0.45);
    }
    .spk-btn:hover {
      background: #0284c7;
      color: #ffffff;
      border-color: #0284c7;
      transform: scale(1.08);
    }
    .spk-btn.spk-playing,
    .en-term-txt.spk-playing,
    .spk-btn.speaking-active {
      background: #d97706 !important;
      color: #ffffff !important;
      border-color: #b45309 !important;
      animation: tdcc-spk-pulse 1s infinite alternate;
    }
    @keyframes tdcc-spk-pulse {
      from { box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.55); }
      to { box-shadow: 0 0 0 5px rgba(217, 119, 6, 0); }
    }
    #tdcc-selection-bubble {
      position: absolute;
      display: none;
      background: linear-gradient(135deg, #0a2540, #007f70);
      color: #ffffff;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 22px rgba(15, 23, 42, 0.38);
      border: 1px solid #38bdf8;
      z-index: 99999;
      user-select: none;
      white-space: nowrap;
    }
    #tdcc-selection-bubble:hover {
      background: #0284c7;
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Web Speech API 管理核心
  class TDCCSpeechManager {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.rate = 0.88;
      this.pitch = 1.0;
      this.isSpeaking = false;
      this.currentBtn = null;

      if (this.synth) {
        this.initVoices();
        if (typeof speechSynthesis.onvoiceschanged !== 'undefined') {
          speechSynthesis.onvoiceschanged = () => this.initVoices();
        }
      }
    }

    initVoices() {
      if (!this.synth) return;
      this.voices = this.synth.getVoices();
    }

    getVoice(lang = 'zh-TW') {
      if (!this.voices.length) this.initVoices();
      const target = lang.toLowerCase().replace('_', '-');

      if (target.startsWith('en')) {
        let enMatch = this.voices.find(v =>
          v.lang.toLowerCase().replace('_', '-').startsWith('en-us') &&
          (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Aria') || v.name.includes('Jenny') || v.name.includes('Guy') || v.name.includes('Samantha'))
        );
        if (!enMatch) {
          enMatch = this.voices.find(v => v.lang.toLowerCase().startsWith('en'));
        }
        return enMatch || this.voices[0] || null;
      }

      let match = this.voices.find(v =>
        v.lang.toLowerCase().replace('_', '-').startsWith(target) &&
        (v.name.includes('HsiaoChen') || v.name.includes('Yating') || v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Hanhan'))
      );
      if (!match) {
        match = this.voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(target));
      }
      return match || this.voices[0] || null;
    }

    normalizeEnglish(raw) {
      if (!raw) return '';
      let t = String(raw).trim();
      const map = [
        [/\bTDCC\b/g, 'T D C C'],
        [/\bF-ISAC\b/gi, 'F I S A C'],
        [/\bF-SOC\b/gi, 'F S O C'],
        [/\bF-CERT\b/gi, 'F C E R T'],
        [/\bCISO\b/g, 'C I S O'],
        [/\bCSIRT\b/g, 'C S I R T'],
        [/\bFSMO\b/g, 'F S M O'],
        [/\bKRBTGT\b/gi, 'K R B T G T'],
        [/\bKDC\b/g, 'K D C'],
        [/\bTGT\b/g, 'T G T'],
        [/\bTGS\b/g, 'T G S'],
        [/\bAS-REQ\b/gi, 'A S request'],
        [/\bAS-REP\b/gi, 'A S reply'],
        [/\bTGS-REQ\b/gi, 'T G S request'],
        [/\bTGS-REP\b/gi, 'T G S reply'],
        [/\bAP-REQ\b/gi, 'A P request'],
        [/\bAP-REP\b/gi, 'A P reply'],
        [/\bPAW\b/g, 'P A W'],
        [/\bLAPS\b/g, 'L A P S'],
        [/\bRSOP\b/g, 'R S O P'],
        [/\bLSDOU\b/g, 'L S D O U'],
        [/\bGPMC\b/g, 'G P M C'],
        [/\bGPO\b/g, 'G P O'],
        [/\bWDAC\b/g, 'W D A C'],
        [/\bVBS\b/g, 'V B S'],
        [/\bHVCI\b/g, 'H V C I'],
        [/\bWMI\b/g, 'W M I'],
        [/\bWQL\b/g, 'W Q L'],
        [/\bCLM\b/g, 'C L M'],
        [/\bJEA\b/g, 'J E A'],
        [/\bWinRM\b/gi, 'Win R M'],
        [/\bWSUS\b/gi, 'W S U S'],
        [/\bLDAPS\b/gi, 'L D A P S'],
        [/\bLDAP\b/gi, 'L D A P'],
        [/\bNTLM\b/gi, 'N T L M'],
        [/\bSMBv1\b/gi, 'S M B version 1'],
        [/\bSMB\b/gi, 'S M B'],
        [/\bRDP\b/gi, 'R D P'],
        [/\bNTP\b/gi, 'N T P'],
        [/\bDNS\b/gi, 'D N S'],
        [/\bRPC\b/gi, 'R P C'],
        [/\bDCUI\b/gi, 'D C U I'],
        [/\bGARP\b/gi, 'G A R P'],
        [/\bESXi\b/gi, 'E S X i'],
        [/\bvMotion\b/gi, 'V Motion'],
        [/\bvCenter\b/gi, 'V Center'],
        [/\bvSphere\b/gi, 'V Sphere'],
        [/\bvTPM\b/gi, 'V T P M'],
        [/\bDRS\b/g, 'D R S'],
        [/\bFDM\b/g, 'F D M'],
        [/\bRTO\b/g, 'R T O'],
        [/\bRPO\b/g, 'R P O'],
        [/\bBCP\b/g, 'B C P'],
        [/\bWORM\b/g, 'W O R M'],
        [/\bAMSI\b/g, 'A M S I'],
        [/\bPPL\b/g, 'P P L'],
        [/\bLSASS\b/gi, 'L S A S S'],
        [/\bLOLBins\b/gi, 'L O L Bins'],
        [/\bEDR\b/g, 'E D R'],
        [/\bXDR\b/g, 'X D R'],
        [/\bMDE\b/g, 'M D E'],
        [/\bKQL\b/g, 'K Q L'],
        [/\bSIEM\b/g, 'S I E M'],
        [/\bSOAR\b/g, 'S O A R'],
        [/\bSOC\b/g, 'S O C'],
        [/\bIOC\b/g, 'I O C'],
        [/\bDLP\b/g, 'D L P'],
        [/\bFIDO2\b/gi, 'Fido 2'],
        [/\bMFA\b/g, 'M F A'],
        [/\bWHfB\b/gi, 'Windows Hello for Business'],
        [/\bAitM\b/gi, 'adversary in the middle'],
        [/\bBYOD\b/g, 'B Y O D'],
        [/\bPAM\b/g, 'P A M'],
        [/\bJIT\b/g, 'J I T'],
        [/\bZTA\b/g, 'Z T A'],
        [/\bOA\b/g, 'O A'],
        [/\bAD\b/g, 'A D'],
        [/\bOU\b/g, 'O U'],
        [/\bDC\b/g, 'D C'],
        [/\bPDC\b/g, 'P D C'],
        [/\bRID\b/g, 'R I D'],
        [/\bSID\b/g, 'S I D'],
        [/\bGUID\b/g, 'G U I D'],
        [/\bVLAN\b/gi, 'V LAN'],
        [/\bDMZ\b/g, 'D M Z'],
        [/\bPKI\b/g, 'P K I'],
        [/\bRCA\b/g, 'R C A'],
        [/\bSSDLC\b/gi, 'S S D L C'],
        [/\bDSRM\b/gi, 'D S R M'],
        [/\bePASSBOOK\b/gi, 'e passbook'],
        [/\bFundClear\b/gi, 'Fund Clear'],
        [/\bGet-WinEvent\b/gi, 'Get Win Event'],
        [/\bGet-ADUser\b/gi, 'Get A D User'],
        [/\bTest-NetConnection\b/gi, 'Test Net Connection'],
        [/\bInvoke-Command\b/gi, 'Invoke Command'],
        [/\bEnter-PSSession\b/gi, 'Enter P S Session']
      ];
      map.forEach(([re, rep]) => {
        t = t.replace(re, rep);
      });
      t = t.replace(/[\/|_\\:]+/g, ' ').replace(/\s+/g, ' ').trim();
      return t;
    }

    cleanText(raw) {
      if (!raw) return '';
      let t = String(raw);
      t = t.replace(/#{1,6}\s+/g, '');
      t = t.replace(/\*\*([^*]+)\*\*/g, '$1');
      t = t.replace(/\*([^*]+)\*/g, '$1');
      t = t.replace(/`([^`]+)`/g, '$1');
      t = t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
      t = t.replace(/```[\s\S]*?```/g, ' 程式碼區塊 ');
      t = t.replace(/\n+/g, '，');
      t = t.replace(/\s+/g, ' ').trim();
      return t;
    }

    speak(text, triggerButton = null, lang = 'zh-TW') {
      if (!this.synth) {
        alert('您的瀏覽器不支援語音合成功能 (Web Speech API)。');
        return;
      }

      const clean = lang.toLowerCase().startsWith('en')
        ? this.normalizeEnglish(text)
        : this.cleanText(text);
      if (!clean) return;

      if (this.isSpeaking && this.currentBtn === triggerButton) {
        this.stop();
        return;
      }

      this.stop();

      const utterance = new SpeechSynthesisUtterance(clean);
      const voice = this.getVoice(lang);
      if (voice) {
        utterance.voice = voice;
      }
      utterance.lang = lang.toLowerCase().startsWith('en') ? 'en-US' : lang;
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;

      if (triggerButton) {
        this.currentBtn = triggerButton;
        triggerButton.classList.add('speaking-active', 'spk-playing');
        const icon = triggerButton.querySelector('i');
        if (icon) {
          icon.dataset.prevClass = icon.className;
          icon.className = 'fas fa-volume-up fa-beat';
        }
      }

      this.isSpeaking = true;
      utterance.onend = () => this.cleanupState();
      utterance.onerror = () => this.cleanupState();
      this.synth.speak(utterance);
    }

    speakEn(text, triggerEl = null) {
      this.speak(text, triggerEl, 'en-US');
    }

    stop() {
      if (this.synth) {
        this.synth.cancel();
      }
      this.cleanupState();
    }

    cleanupState() {
      this.isSpeaking = false;
      if (this.currentBtn) {
        this.currentBtn.classList.remove('speaking-active', 'spk-playing');
        const icon = this.currentBtn.querySelector('i');
        if (icon && icon.dataset.prevClass) {
          icon.className = icon.dataset.prevClass;
        }
        this.currentBtn = null;
      }
    }

    setRate(r) {
      this.rate = Math.max(0.5, Math.min(2.0, r));
    }

    toggleRate() {
      this.rate = this.rate < 0.95 ? 1.0 : 0.88;
      return this.rate;
    }
  }

  const manager = new TDCCSpeechManager();
  window.tdccTts = manager;
  window.speakText = (text, btn, lang = 'zh-TW') => {
    manager.speak(text, btn, lang);
  };
  window.speakEn = (text, el) => {
    manager.speakEn(text, el);
  };

  // 3. 自動掃描全頁 DOM 文字節點：任何出現英文的位置自動附加發音功能
  const ENG_REGEX = /([A-Za-z][A-Za-z0-9\-\.\'\/]*(?:\s+[A-Za-z0-9\-\.\'\/]+)*)/g;
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'PRE', 'IMG', 'SVG', 'I']);

  function hasEnoughLetters(str) {
    const letters = (str.match(/[A-Za-z]/g) || []).length;
    return letters >= 2;
  }

  function processTextNode(textNode) {
    const text = textNode.nodeValue;
    if (!text || !/[A-Za-z]{2,}/.test(text)) return;

    ENG_REGEX.lastIndex = 0;
    let match;
    let lastIdx = 0;
    let hasMatch = false;
    const frag = document.createDocumentFragment();

    while ((match = ENG_REGEX.exec(text)) !== null) {
      const term = match[1];
      const trimmed = term.replace(/[\s\.\-\/']+$/, '');
      if (!trimmed || !hasEnoughLetters(trimmed)) continue;

      hasMatch = true;
      const start = match.index;
      const end = start + trimmed.length;

      if (start > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, start)));
      }

      const wrap = document.createElement('span');
      wrap.className = 'en-speak-wrap';

      const wordSpan = document.createElement('span');
      wordSpan.className = 'en-term-txt';
      wordSpan.textContent = trimmed;
      wordSpan.title = `點擊聽英文發音：${trimmed}`;
      wordSpan.dataset.speak = trimmed;

      const spkBtn = document.createElement('span');
      spkBtn.className = 'spk-btn';
      spkBtn.setAttribute('role', 'button');
      spkBtn.setAttribute('tabindex', '0');
      spkBtn.setAttribute('aria-label', `朗讀 ${trimmed}`);
      spkBtn.title = `英文發音：${trimmed}`;
      spkBtn.dataset.speak = trimmed;
      spkBtn.textContent = '🔊';

      wrap.appendChild(wordSpan);
      wrap.appendChild(spkBtn);
      frag.appendChild(wrap);

      lastIdx = end;
      ENG_REGEX.lastIndex = end;
    }

    if (!hasMatch) return;
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
    if (textNode.parentNode) {
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }

  function scanRoot(rootEl) {
    if (!rootEl) return;
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
        if (p.closest('.en-speak-wrap, .spk-btn, .en-term-txt, .no-tts, #tdcc-selection-bubble, #term-body, .term-title, .term-prompt')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) {
      nodes.push(cur);
    }
    nodes.forEach(processTextNode);
  }

  // 全域事件委派：點擊 🔊 或獨立英文文字即播放英文發音
  document.addEventListener('click', function (e) {
    const spk = e.target.closest('.spk-btn');
    if (spk) {
      e.preventDefault();
      e.stopPropagation();
      manager.speakEn(spk.dataset.speak || '', spk);
      return;
    }

    const word = e.target.closest('.en-term-txt');
    if (word) {
      if (word.closest('button, .option-item, .lab-nav-item, .tree-node, a')) {
        // 按鈕或測驗選項內文字保留原本互動行為，點右方 🔊 按鈕發音
        return;
      }
      e.stopPropagation();
      manager.speakEn(word.dataset.speak || '', word);
    }
  }, true);

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('spk-btn')) {
      e.preventDefault();
      e.stopPropagation();
      manager.speakEn(e.target.dataset.speak || '', e.target);
    }
  });

  // 4. 滑鼠劃詞選取英文即顯示浮動發音氣泡
  function initSelectionBubble() {
    let bubble = document.getElementById('tdcc-selection-bubble');
    if (!bubble) {
      bubble = document.createElement('div');
      bubble.id = 'tdcc-selection-bubble';
      bubble.textContent = '🔊 朗讀所選英文';
      document.body.appendChild(bubble);
    }
    let selectedTxt = '';

    document.addEventListener('mouseup', () => {
      setTimeout(() => {
        const sel = window.getSelection();
        const txt = sel ? sel.toString().trim() : '';
        if (txt && hasEnoughLetters(txt) && sel.rangeCount > 0) {
          selectedTxt = txt;
          const rect = sel.getRangeAt(0).getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            bubble.style.top = Math.max(8, rect.top + window.scrollY - 38) + 'px';
            bubble.style.left = Math.max(8, rect.left + window.scrollX + rect.width / 2 - 55) + 'px';
            bubble.style.display = 'block';
            return;
          }
        }
        bubble.style.display = 'none';
      }, 25);
    });

    bubble.addEventListener('mousedown', e => e.preventDefault());
    bubble.addEventListener('click', e => {
      e.stopPropagation();
      manager.speakEn(selectedTxt, bubble);
    });
  }

  // 5. MutationObserver：任何分頁、題目、解析、模擬器動態渲染後自動補掃
  let scanTimer = null;
  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      scanRoot(document.querySelector('.header'));
      scanRoot(document.querySelector('.nav-tabs'));
      scanRoot(document.querySelector('.main-content'));
      scanRoot(document.querySelector('.footer'));
    }, 35);
  }

  function init() {
    initSelectionBubble();
    scheduleScan();

    const mainContent = document.querySelector('.main-content');
    if (mainContent && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        scheduleScan();
      });
      obs.observe(mainContent, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
