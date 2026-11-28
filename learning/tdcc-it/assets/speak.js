/**
 * 臺灣集中保管結算所 (TDCC) 備考系統 - 雙語發音引擎 (Web Speech API TTS)
 * 支援中英文專有名詞、題幹、選項、解析與講義內容清晰語音朗讀
 */

(function () {
  'use strict';

  class TDCCSpeechManager {
    constructor() {
      this.synth = window.speechSynthesis || null;
      this.voices = [];
      this.rate = 1.0;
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
      const target = lang.toLowerCase();
      // 優先挑選自然或微軟語音
      let match = this.voices.find(v => 
        v.lang.toLowerCase().replace('_', '-').startsWith(target) &&
        (v.name.includes('HsiaoChen') || v.name.includes('Yating') || v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Hanhan'))
      );
      if (!match) {
        match = this.voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(target));
      }
      if (!match && target.startsWith('en')) {
        match = this.voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith('en'));
      }
      return match || this.voices[0] || null;
    }

    cleanText(raw) {
      if (!raw) return '';
      let t = raw;
      // 移除 markdown 符號
      t = t.replace(/#{1,6}\s+/g, '');
      t = t.replace(/\*\*([^*]+)\*\*/g, '$1');
      t = t.replace(/\*([^*]+)\*/g, '$1');
      t = t.replace(/`([^`]+)`/g, '$1');
      t = t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
      t = t.replace(/```[\s\S]*?```/g, ' 程式碼區塊 ');
      // 處理換行與多餘空白
      t = t.replace(/\n+/g, '，');
      t = t.replace(/\s+/g, ' ').trim();
      return t;
    }

    speak(text, triggerButton = null, lang = 'zh-TW') {
      if (!this.synth) {
        alert('您的瀏覽器不支援語音合成功能 (Web Speech API)。');
        return;
      }

      const clean = this.cleanText(text);
      if (!clean) return;

      // 若正在播放同一個按鈕，則停止播放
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
      utterance.lang = lang;
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;

      if (triggerButton) {
        this.currentBtn = triggerButton;
        triggerButton.classList.add('speaking-active');
        const icon = triggerButton.querySelector('i');
        if (icon) {
          icon.dataset.prevClass = icon.className;
          icon.className = 'fas fa-volume-up fa-beat';
        }
      }

      this.isSpeaking = true;

      utterance.onend = () => {
        this.cleanupState();
      };

      utterance.onerror = (e) => {
        console.warn('TTS 播放異常或中止:', e);
        this.cleanupState();
      };

      this.synth.speak(utterance);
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
        this.currentBtn.classList.remove('speaking-active');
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
  }

  // 掛載至全域
  window.tdccTts = new TDCCSpeechManager();
  window.speakText = (text, btn, lang = 'zh-TW') => {
    window.tdccTts.speak(text, btn, lang);
  };
})();
