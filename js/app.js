(() => {
  'use strict';

  /* ========================================================================
     1. Atmosphere: Continuous Floating Pastel Hearts & Soft Sparkles
     ======================================================================== */
  const atmosphereLayer = document.getElementById('atmosphere-layer');
  const HEART_SYMBOLS = ['💗', '💖', '💕', '🩷', '💜', '🤍'];

  function spawnFloatingHeart() {
    if (!atmosphereLayer) return;
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent =
      HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];

    const size = 14 + Math.random() * 18;
    const left = Math.random() * 100;
    const duration = 7.5 + Math.random() * 6.5;
    const driftX = (Math.random() - 0.5) * 80;
    const spinDeg = (Math.random() - 0.5) * 40;
    const opacity = 0.35 + Math.random() * 0.4;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.setProperty('--drift-x', `${driftX}px`);
    heart.style.setProperty('--spin-deg', `${spinDeg}deg`);
    heart.style.setProperty('--heart-opacity', opacity.toFixed(2));

    atmosphereLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  function spawnSparkle() {
    if (!atmosphereLayer) return;
    const sparkle = document.createElement('span');
    sparkle.className = 'soft-sparkle';

    const size = 6 + Math.random() * 10;
    const duration = 2.4 + Math.random() * 2.4;

    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDuration = `${duration}s`;

    atmosphereLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), duration * 1000 + 150);
  }

  function initAtmosphere() {
    for (let i = 0; i < 8; i += 1) {
      setTimeout(spawnFloatingHeart, i * 320);
    }
    for (let i = 0; i < 10; i += 1) {
      setTimeout(spawnSparkle, i * 250);
    }

    setInterval(spawnFloatingHeart, 750);
    setInterval(spawnSparkle, 550);
  }

  /* ========================================================================
     2. Soft Web Audio API Ambient Chimes
     ======================================================================== */
  class AmbientChimePlayer {
    constructor(toggleBtn, iconEl, labelEl) {
      this.toggleBtn = toggleBtn;
      this.iconEl = iconEl;
      this.labelEl = labelEl;
      this.ctx = null;
      this.masterGain = null;
      this.isPlaying = false;
      this.timerId = null;
      this.noteIndex = 0;

      // Gentle romantic major-7th / pentatonic chime notes (Hz)
      this.melody = [
        523.25, // C5
        659.25, // E5
        783.99, // G5
        987.77, // B5
        880.0,  // A5
        783.99, // G5
        659.25, // E5
        587.33, // D5
      ];

      this.toggleBtn?.addEventListener('click', () => this.toggle());
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.14;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return true;
    }

    playTone(freq, duration = 1.9, peak = 0.28) {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.08, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
    }

    playSparkleChord() {
      if (!this.isPlaying) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => {
          if (this.isPlaying) this.playTone(freq, 1.4, 0.18);
        }, idx * 90);
      });
    }

    start() {
      if (!this.ensureContext()) return;
      this.isPlaying = true;
      this.updateUI();

      const tick = () => {
        if (!this.isPlaying) return;
        const freq = this.melody[this.noteIndex % this.melody.length];
        this.playTone(freq);
        this.noteIndex += 1;
      };

      tick();
      this.timerId = setInterval(tick, 1350);
    }

    stop() {
      this.isPlaying = false;
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
      this.updateUI();
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
    }

    updateUI() {
      if (!this.toggleBtn || !this.iconEl || !this.labelEl) return;
      this.toggleBtn.setAttribute('aria-pressed', String(this.isPlaying));
      this.iconEl.textContent = this.isPlaying ? '🎵' : '🔇';
      this.labelEl.textContent = this.isPlaying ? 'Isai On' : 'Isai Off';
    }
  }

  /* ========================================================================
     3. Stage Navigation & Progress Tracker (1/7 - 7/7)
     ======================================================================== */
  const TOTAL_STAGES = 7;
  let currentStage = 1;
  let isTransitioning = false;

  const progressCountEl = document.getElementById('progress-count');
  const heartDots = Array.from(
    document.querySelectorAll('#progress-hearts .heart-dot')
  );

  function updateProgressTracker(stageNum) {
    if (progressCountEl) {
      progressCountEl.textContent = `${stageNum} / ${TOTAL_STAGES}`;
    }

    heartDots.forEach((dot) => {
      const step = Number(dot.dataset.step);
      dot.classList.remove('is-active', 'is-completed');

      if (step < stageNum) {
        dot.classList.add('is-completed');
        dot.textContent = '💖';
      } else if (step === stageNum) {
        dot.classList.add('is-active');
        dot.textContent = '💗';
      } else {
        dot.textContent = '🤍';
      }
    });
  }

  function goToStage(targetStage, chimePlayer) {
    if (isTransitioning || targetStage === currentStage) return;
    const currentEl = document.getElementById(`stage-${currentStage}`);
    const nextEl = document.getElementById(`stage-${targetStage}`);
    if (!currentEl || !nextEl) return;

    isTransitioning = true;
    currentEl.classList.add('is-leaving');
    currentEl.classList.remove('is-active');

    setTimeout(() => {
      currentEl.hidden = true;
      currentEl.classList.remove('is-leaving');

      nextEl.hidden = false;
      // Force reflow so fade-and-scale transition plays cleanly
      void nextEl.offsetWidth;
      nextEl.classList.add('is-active');

      currentStage = targetStage;
      updateProgressTracker(targetStage);
      chimePlayer?.playSparkleChord();
      isTransitioning = false;
    }, 420);
  }

  /* ========================================================================
     4. Stage 1: Envelope Interaction & Cat GIF Fallback
     ======================================================================== */
  function setupStage1(chimePlayer) {
    const envelopeBtn = document.getElementById('love-envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const letterCard = document.getElementById('letter-card');
    const nextBtn = document.getElementById('stage-1-next');
    const apologyGif = document.getElementById('apology-gif');
    const svgFallback = document.getElementById('apology-svg-fallback');

    function showSvgFallback() {
      if (apologyGif) apologyGif.classList.add('is-hidden');
      if (svgFallback) {
        svgFallback.classList.remove('is-hidden');
        svgFallback.removeAttribute('aria-hidden');
      }
    }

    if (apologyGif) {
      apologyGif.addEventListener('error', showSvgFallback);
      if (apologyGif.complete && apologyGif.naturalWidth === 0) {
        showSvgFallback();
      }
    }

    let envelopeOpened = false;
    envelopeBtn?.addEventListener('click', () => {
      if (envelopeOpened) return;
      envelopeOpened = true;

      envelopeBtn.classList.add('is-opening');
      envelopeBtn.setAttribute('aria-expanded', 'true');
      chimePlayer?.playSparkleChord();

      setTimeout(() => {
        envelopeWrapper?.classList.add('is-fade-out');
      }, 480);

      setTimeout(() => {
        envelopeWrapper?.classList.add('is-hidden');
        if (letterCard) {
          letterCard.classList.remove('is-hidden');
          letterCard.setAttribute('aria-hidden', 'false');
          requestAnimationFrame(() => {
            letterCard.classList.add('is-revealed');
          });
        }
      }, 860);
    });

    nextBtn?.addEventListener('click', () => {
      goToStage(2, chimePlayer);
    });

    document.querySelectorAll('[data-goto-stage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.getAttribute('data-goto-stage'));
        if (target >= 1 && target <= TOTAL_STAGES) {
          goToStage(target, chimePlayer);
        }
      });
    });
  }

  /* ========================================================================
     5. Bootstrap
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initAtmosphere();
    updateProgressTracker(1);

    const chimePlayer = new AmbientChimePlayer(
      document.getElementById('audio-toggle'),
      document.getElementById('audio-icon'),
      document.getElementById('audio-label')
    );

    setupStage1(chimePlayer);
  });
})();
