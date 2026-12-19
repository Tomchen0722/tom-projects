/**
 * 廣億科技 (KUANG YI) 技術百科 - 全自動英文發音引擎 (Web Speech API TTS)
 * 特色：
 * 1. 全頁自動偵測：只要畫面出現英文單字、品牌名稱或專業縮寫（含動態切換的標籤頁、測驗題庫），
 *    自動在英文後方掛載「🔊」發音按鈕，並為英文加註可點擊發音樣式。
 * 2. 智慧工程縮寫發音優化：針對 IGBT、CDA、PLC、ABZO、αSTEP、D.D.、RS-485 等工程術語優化讀音。
 * 3. 劃詞選取即讀：滑鼠反白選取任何英文句子，自動浮現「🔊 朗讀英文」氣泡按鈕。
 * 4. 支援切換語速 (0.85x / 1.0x) 與一鍵靜音停止。
 */

(function () {
  'use strict';

  // 1. 動態注入發音按鈕與劃詞氣泡 CSS
  const styleEl = document.createElement('style');
  styleEl.id = 'ky-tts-styles';
  styleEl.textContent = `
    .en-speak-wrap {
      display: inline;
    }
    .en-term-txt {
      border-bottom: 1.5px dotted rgba(2, 132, 199, 0.55);
      cursor: pointer;
      transition: background-color 0.15s ease;
      border-radius: 3px;
      padding: 0 2px;
    }
    .en-term-txt:hover {
      background: rgba(2, 132, 199, 0.12);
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
      background: rgba(2, 132, 199, 0.2);
      border-color: rgba(56, 189, 248, 0.45);
    }
    .spk-btn:hover {
      background: #0284c7;
      color: #ffffff;
      border-color: #0284c7;
      transform: scale(1.08);
    }
    .spk-btn.spk-playing,
    .en-term-txt.spk-playing {
      background: #d97706 !important;
      color: #ffffff !important;
      border-color: #b45309 !important;
      animation: ky-spk-pulse 1s infinite alternate;
    }
    @keyframes ky-spk-pulse {
      from { box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.55); }
      to { box-shadow: 0 0 0 5px rgba(217, 119, 6, 0); }
    }

    #ky-selection-bubble {
      position: absolute;
      display: none;
      background: linear-gradient(135deg, #0b192c, #1e3a5f);
      color: #ffffff;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 22px rgba(15, 23, 42, 0.35);
      border: 1px solid #38bdf8;
      z-index: 99999;
      user-select: none;
      white-space: nowrap;
    }
    #ky-selection-bubble:hover {
      background: #0284c7;
    }
  `;
  document.head.appendChild(styleEl);

  // 2. Web Speech API 管理核心
  class EnglishSpeechEngine {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.rate = 0.88;
      this.activeEl = null;

      if (this.synth) {
        this.loadVoices();
        if (typeof this.synth.onvoiceschanged !== 'undefined') {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }
    }

    loadVoices() {
      if (!this.synth) return;
      this.voices = this.synth.getVoices();
    }

    pickVoice() {
      if (!this.voices.length) this.loadVoices();
      let v = this.voices.find(item =>
        item.lang.toLowerCase().replace('_', '-').startsWith('en-us') &&
        (item.name.includes('Natural') || item.name.includes('Google') || item.name.includes('Jenny') || item.name.includes('Aria') || item.name.includes('Samantha'))
      );
      if (!v) {
        v = this.voices.find(item => item.lang.toLowerCase().startsWith('en'));
      }
      return v || null;
    }

    normalizeText(raw) {
      if (!raw) return '';
      let t = String(raw).trim();
      // 常見工業/品牌縮寫與連字優化讀音
      const map = [
        [/αSTEP/g, 'Alpha Step'],
        [/\bD\.D\./g, 'D D'],
        [/\bABZO\b/g, 'A B Z O'],
        [/\bIGBT\b/g, 'I G B T'],
        [/\bCDA\b/g, 'C D A'],
        [/\bPLC\b/g, 'P L C'],
        [/\bEMI\b/g, 'E M I'],
        [/\bEMC\b/g, 'E M C'],
        [/\bFAE\b/g, 'F A E'],
        [/\bLCR\b/g, 'L C R'],
        [/\bPZT\b/g, 'P Z T'],
        [/\bELCB\b/g, 'E L C B'],
        [/\bBNC\b/g, 'B N C'],
        [/\bNSK\b/g, 'N S K'],
        [/\bTHK\b/g, 'T H K'],
        [/\bABB\b/g, 'A B B'],
        [/\bRH\b/g, 'R H'],
        [/\bmVp-p\b/gi, 'millivolts peak to peak'],
        [/\b4-20mA\b/gi, '4 to 20 milliamp'],
        [/\bRS-485\b/gi, 'R S 4 8 5'],
        [/\bTOYO NANO\b/gi, 'Toyo Nano'],
        [/\bSURUGA SEIKI\b/gi, 'Suruga Seiki'],
        [/\bKURASHIKI KAKO\b/gi, 'Kurashiki Kako'],
        [/\bKUANG YI\b/gi, 'Kuang Yi'],
        [/\bCOSEL\b/gi, 'Cosel']
      ];
      map.forEach(([re, rep]) => {
        t = t.replace(re, rep);
      });
      t = t.replace(/[\/|_]+/g, ' ').replace(/\s+/g, ' ').trim();
      return t;
    }

    speak(rawText, triggerEl = null) {
      if (!this.synth) {
        alert('您的瀏覽器尚未支援 Web Speech API 英文語音朗讀功能。');
        return;
      }
      const clean = this.normalizeText(rawText);
      if (!clean) return;

      if (this.synth.speaking && this.activeEl === triggerEl) {
        this.stop();
        return;
      }
      this.stop();

      const utt = new SpeechSynthesisUtterance(clean);
      const voice = this.pickVoice();
      if (voice) utt.voice = voice;
      utt.lang = 'en-US';
      utt.rate = this.rate;
      utt.pitch = 1.0;

      if (triggerEl) {
        this.activeEl = triggerEl;
        triggerEl.classList.add('spk-playing');
      }

      utt.onend = () => this.clearActive();
      utt.onerror = () => this.clearActive();
      this.synth.speak(utt);
    }

    stop() {
      if (this.synth) this.synth.cancel();
      this.clearActive();
    }

    clearActive() {
      if (this.activeEl) {
        this.activeEl.classList.remove('spk-playing');
        this.activeEl = null;
      }
    }

    toggleRate() {
      this.rate = this.rate < 0.95 ? 1.0 : 0.85;
      return this.rate;
    }
  }

  const engine = new EnglishSpeechEngine();
  window.kyTts = engine;
  window.speakEn = (txt, el) => engine.speak(txt, el);

  // 3. 自動掃描 DOM 文字節點：任何出現英文的位置自動附加發音功能
  // 匹配至少含 2 個英文字母的英文詞組（可含空格、連字號、點、斜線與數字如 RS-485, αSTEP AZ, Air Bearing Crash）
  const ENG_REGEX = /((?:αSTEP(?:\s+[A-Za-z0-9]+)?)|(?:[A-Za-z][A-Za-z0-9\-\.\'\/]*(?:\s+[A-Za-z0-9\-\.\'\/]+)*))/g;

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
      let term = match[1];
      // 去掉結尾多餘標點或空白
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
      wordSpan.title = `點擊朗讀英文：${trimmed}`;
      wordSpan.dataset.speak = trimmed;

      const spkBtn = document.createElement('span');
      spkBtn.className = 'spk-btn';
      spkBtn.setAttribute('role', 'button');
      spkBtn.setAttribute('tabindex', '0');
      spkBtn.setAttribute('aria-label', `朗讀 ${trimmed}`);
      spkBtn.title = `發音：${trimmed}`;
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
        if (p.closest('.en-speak-wrap, .spk-btn, .en-term-txt, .no-tts, #ky-selection-bubble')) {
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

  // 點擊委派：點擊 🔊 或底線英文單字即刻發音
  document.addEventListener('click', function (e) {
    const spk = e.target.closest('.spk-btn');
    if (spk) {
      e.preventDefault();
      e.stopPropagation();
      engine.speak(spk.dataset.speak || '', spk);
      return;
    }

    const word = e.target.closest('.en-term-txt');
    if (word) {
      // 若英文文字本身被包在可點擊按鈕/測驗選項內，讓使用者點文字也能發音且不誤觸發選項跳頁
      if (word.closest('button, .opt-row, .diag-btn, .brand-nav-btn, a')) {
        // 允許點 🔊 發音；點按鈕本身仍保留切換分頁/作答功能，或僅針對獨立內文的英文文字點擊發音
        if (!word.closest('.opt-row') && !word.closest('button') && !word.closest('a')) {
          e.stopPropagation();
          engine.speak(word.dataset.speak || '', word);
        }
      } else {
        e.stopPropagation();
        engine.speak(word.dataset.speak || '', word);
      }
    }
  }, true);

  // 鍵盤無障礙支持
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('spk-btn')) {
      e.preventDefault();
      e.stopPropagation();
      engine.speak(e.target.dataset.speak || '', e.target);
    }
  });

  // 4. 劃詞選取氣泡
  function initSelectionBubble() {
    let bubble = document.getElementById('ky-selection-bubble');
    if (!bubble) {
      bubble = document.createElement('div');
      bubble.id = 'ky-selection-bubble';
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
      engine.speak(selectedTxt, bubble);
    });
  }

  // 5. MutationObserver：任何分頁/品牌/測驗卡片重新渲染後自動補掃
  let scanTimer = null;
  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      scanRoot(document.querySelector('.top-header'));
      scanRoot(document.querySelector('.nav-bar'));
      scanRoot(document.querySelector('.main-wrap'));
    }, 30);
  }

  function init() {
    initSelectionBubble();
    scheduleScan();

    const mainWrap = document.querySelector('.main-wrap');
    if (mainWrap && typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver(() => {
        scheduleScan();
      });
      obs.observe(mainWrap, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
