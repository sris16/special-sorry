(() => {
  'use strict';

  /* ========================================================================
     0. Stage BGM Configuration (Set startTime in seconds for stanza cues)
     ======================================================================== */
  const MANNIPAAYA_TRACK = {
    id: 'mannipaaya',
    src: 'assets/audio/1-mannipaaya.mp3',
    title: 'Mannipaaya - VTV 💌',
    startTime: 0,
    loop: true,
  };

  const MUNBE_VAA_TRACK = {
    id: 'munbe-vaa',
    src: 'assets/audio/4-munbe-vaa.mp3',
    title: 'Munbe Vaa En Anbe Vaa 🌹',
    startTime: 0,
    loop: true,
  };

  const STAGE_BGM_CONFIG = {
    1: MANNIPAAYA_TRACK,
    2: MANNIPAAYA_TRACK,
    3: {
      id: 'thangamey',
      src: 'assets/audio/2-thangamey.mp3',
      title: 'Thangamey Unnathaan 👑',
      startTime: 0,
      loop: true,
    },
    4: {
      id: 'kannaana',
      src: 'assets/audio/3-kannaana-kanne.mp3',
      title: 'Kannaana Kanne 💜',
      startTime: 0,
      loop: true,
    },
    5: {
      id: 'padapadakkum',
      src: 'assets/audio/6-padapadakkum.mp3',
      title: 'Padapadakkum Kannaala 💖',
      startTime: 0,
      loop: true,
    },
    6: MUNBE_VAA_TRACK,
    7: MUNBE_VAA_TRACK,
    8: {
      id: 'anal-mele',
      src: 'assets/audio/5-anal-mele.mp3',
      title: 'Anal Mele Pani Thuli 💍',
      startTime: 0,
      loop: true,
    },
  };

  /* ========================================================================
     1. Atmosphere: Continuous Floating Pastel Hearts & Soft Sparkles
     ======================================================================== */
  const atmosphereLayer = document.getElementById('atmosphere-layer');
  const butterflyLayer = document.getElementById('butterfly-layer');
  const HEART_SYMBOLS = ['💗', '💖', '💕', '🩷', '💜', '🤍'];

  const BUTTERFLY_PRESETS = [
    { x0: '8vw', x1: '26vw', x2: '18vw', x3: '42vw', size: 28, duration: 15, delay: 0, flap: 0.42, wing: '#FFB3C6', accent: '#FF85A1', opacity: 0.76 },
    { x0: '76vw', x1: '58vw', x2: '68vw', x3: '46vw', size: 25, duration: 17, delay: 1.8, flap: 0.48, wing: '#D8BFD8', accent: '#B39EB5', opacity: 0.74 },
    { x0: '22vw', x1: '40vw', x2: '34vw', x3: '60vw', size: 30, duration: 18, delay: 3.4, flap: 0.45, wing: '#FFD1DC', accent: '#FF85A1', opacity: 0.78 },
    { x0: '86vw', x1: '70vw', x2: '78vw', x3: '58vw', size: 24, duration: 14, delay: 5.1, flap: 0.39, wing: '#E6E6FA', accent: '#B39EB5', opacity: 0.72 },
    { x0: '14vw', x1: '32vw', x2: '48vw', x3: '72vw', size: 26, duration: 19, delay: 6.7, flap: 0.46, wing: '#FFC2D4', accent: '#FF5D8F', opacity: 0.72 },
    { x0: '64vw', x1: '48vw', x2: '36vw', x3: '18vw', size: 29, duration: 16, delay: 8.5, flap: 0.44, wing: '#E6CCF5', accent: '#9D7BB0', opacity: 0.75 },
    { x0: '42vw', x1: '58vw', x2: '50vw', x3: '76vw', size: 23, duration: 15, delay: 10.2, flap: 0.41, wing: '#FFD1DC', accent: '#FF85A1', opacity: 0.7 },
    { x0: '52vw', x1: '36vw', x2: '44vw', x3: '24vw', size: 27, duration: 17.5, delay: 12.0, flap: 0.47, wing: '#D8BFD8', accent: '#B39EB5', opacity: 0.74 },
  ];

  function createButterflyElement(preset) {
    const wrapper = document.createElement('span');
    wrapper.className = 'flying-butterfly';
    wrapper.style.setProperty('--bf-x0', preset.x0);
    wrapper.style.setProperty('--bf-x1', preset.x1);
    wrapper.style.setProperty('--bf-x2', preset.x2);
    wrapper.style.setProperty('--bf-x3', preset.x3);
    wrapper.style.setProperty('--bf-size', `${preset.size}px`);
    wrapper.style.setProperty('--bf-duration', `${preset.duration}s`);
    wrapper.style.setProperty('--bf-delay', `${preset.delay}s`);
    wrapper.style.setProperty('--bf-flap', `${preset.flap}s`);
    wrapper.style.setProperty('--bf-opacity', String(preset.opacity));

    wrapper.innerHTML = `
      <svg class="butterfly-svg" viewBox="0 0 40 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g class="bf-wing-left">
          <path d="M19 18 C14 5, 3 5, 4 15 C4 20, 12 22, 19 19 Z" fill="${preset.wing}" stroke="${preset.accent}" stroke-width="1.4" />
          <path d="M19 20 C12 21, 6 27, 10 31 C14 34, 18 28, 19 22 Z" fill="${preset.wing}" stroke="${preset.accent}" stroke-width="1.3" opacity="0.92" />
          <circle cx="11" cy="14" r="2.1" fill="#FFF9FB" opacity="0.85" />
        </g>
        <g class="bf-wing-right">
          <path d="M21 18 C26 5, 37 5, 36 15 C36 20, 28 22, 21 19 Z" fill="${preset.wing}" stroke="${preset.accent}" stroke-width="1.4" />
          <path d="M21 20 C28 21, 34 27, 30 31 C26 34, 22 28, 21 22 Z" fill="${preset.wing}" stroke="${preset.accent}" stroke-width="1.3" opacity="0.92" />
          <circle cx="29" cy="14" r="2.1" fill="#FFF9FB" opacity="0.85" />
        </g>
        <ellipse cx="20" cy="20" rx="1.6" ry="7.5" fill="#4A2545" />
        <path d="M19 13 Q16 8 14 9" fill="none" stroke="#4A2545" stroke-width="1.2" stroke-linecap="round" />
        <path d="M21 13 Q24 8 26 9" fill="none" stroke="#4A2545" stroke-width="1.2" stroke-linecap="round" />
      </svg>
    `;
    return wrapper;
  }

  function initButterflies() {
    if (!butterflyLayer) return;
    butterflyLayer.innerHTML = '';
    BUTTERFLY_PRESETS.forEach((preset) => {
      butterflyLayer.appendChild(createButterflyElement(preset));
    });
  }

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
    initButterflies();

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
     2. Soft Web Audio API Ambient Chimes + Stage BGM Crossfade Controller
     ======================================================================== */
  class AmbientChimePlayer {
    constructor() {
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
    }

    ensureContext() {
      try {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return false;
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = 0.14;
          this.masterGain.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return true;
      } catch {
        return false;
      }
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

    playSparkleChord(isAudioEnabled = true, softMode = false) {
      if (!isAudioEnabled || !this.ensureContext()) return;
      const peak = softMode ? 0.09 : 0.18;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        setTimeout(() => {
          if (isAudioEnabled) this.playTone(freq, 1.3, peak);
        }, idx * 90);
      });
    }

    start() {
      if (this.isPlaying) return;
      if (!this.ensureContext()) return;
      this.isPlaying = true;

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
    }
  }

  class StageMusicController {
    constructor({
      chimePlayer,
      toggleBtn,
      iconEl,
      labelEl,
      nowPlayingPill,
      nowPlayingTitle,
    }) {
      this.chimePlayer = chimePlayer;
      this.toggleBtn = toggleBtn;
      this.iconEl = iconEl;
      this.labelEl = labelEl;
      this.nowPlayingPill = nowPlayingPill;
      this.nowPlayingTitle = nowPlayingTitle;

      this.isEnabled = false;
      this.userMuted = false;
      this.currentStage = 1;
      this.currentTrackId = null;
      this.activeAudio = null;
      this.targetVolume = 0.65;
      this.fadeDurationMs = 600;
      this.loadRequestId = 0;
      this.fadeCancels = new WeakMap();
      this.failedTrackIds = new Set();

      this.toggleBtn?.addEventListener('click', () => this.toggle());
      this.updateUI();
    }

    cancelFade(audio) {
      const cancel = this.fadeCancels.get(audio);
      if (cancel) {
        cancel();
        this.fadeCancels.delete(audio);
      }
    }

    fadeAudio(audio, fromVol, toVol, durationMs, onComplete) {
      if (!audio) {
        onComplete?.();
        return;
      }
      this.cancelFade(audio);

      let cancelled = false;
      let rafId = 0;
      const startTime = performance.now();

      try {
        audio.volume = Math.max(0, Math.min(1, fromVol));
      } catch {
        // Ignore volume assignment issues on restricted platforms
      }

      const step = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const t = durationMs > 0 ? Math.min(1, elapsed / durationMs) : 1;
        const nextVol = fromVol + (toVol - fromVol) * t;

        try {
          audio.volume = Math.max(0, Math.min(1, nextVol));
        } catch {
          // Ignore
        }

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          this.fadeCancels.delete(audio);
          onComplete?.();
        }
      };

      this.fadeCancels.set(audio, () => {
        cancelled = true;
        if (rafId) cancelAnimationFrame(rafId);
      });

      rafId = requestAnimationFrame(step);
    }

    fadeOutAndDispose(audio) {
      if (!audio) return;
      const startVol = typeof audio.volume === 'number' ? audio.volume : this.targetVolume;
      this.fadeAudio(audio, startVol, 0, this.fadeDurationMs, () => {
        try {
          audio.pause();
          audio.removeAttribute('src');
          audio.load();
        } catch {
          // Ignore cleanup errors
        }
      });
    }

    startFallbackChime(trackTitle) {
      this.currentTrackId = null;
      if (!this.isEnabled) return;
      this.chimePlayer.start();
      this.updateNowPlaying(trackTitle ? `Soft Chimes ✨` : 'Soft Chimes ✨');
    }

    loadAndPlayTrack(track) {
      if (!track || !this.isEnabled) return;

      if (this.failedTrackIds.has(track.id)) {
        this.fadeOutAndDispose(this.activeAudio);
        this.activeAudio = null;
        this.startFallbackChime(track.title);
        return;
      }

      const requestId = ++this.loadRequestId;
      const outgoingAudio = this.activeAudio;

      const audio = new Audio();
      audio.preload = 'auto';
      audio.loop = track.loop !== false;
      audio.volume = 0;

      let settled = false;

      const handleFailure = (isMediaError = false) => {
        if (settled) return;
        settled = true;
        if (isMediaError) {
          this.failedTrackIds.add(track.id);
        }
        try {
          audio.pause();
          audio.removeAttribute('src');
        } catch {
          // Ignore
        }
        if (requestId === this.loadRequestId && this.isEnabled) {
          if (outgoingAudio) {
            this.fadeOutAndDispose(outgoingAudio);
            this.activeAudio = null;
          }
          this.startFallbackChime(track.title);
        }
      };

      let hasSeeked = false;
      const seekToStartTime = () => {
        if (hasSeeked || track.startTime <= 0 || audio.readyState < 1) return;
        try {
          const maxSeek =
            Number.isFinite(audio.duration) && audio.duration > 0.5
              ? audio.duration - 0.5
              : track.startTime;
          audio.currentTime = Math.max(0, Math.min(track.startTime, maxSeek));
          hasSeeked = true;
        } catch {
          // Ignore seek failure if stream isn't seekable yet
        }
      };

      audio.addEventListener('error', () => handleFailure(true), { once: true });
      audio.addEventListener('loadedmetadata', seekToStartTime, { once: true });
      audio.addEventListener('playing', seekToStartTime, { once: true });
      audio.src = track.src;

      if (audio.readyState >= 1) {
        seekToStartTime();
      }

      try {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (settled || requestId !== this.loadRequestId || !this.isEnabled) {
                try {
                  audio.pause();
                } catch {
                  // Ignore
                }
                return;
              }
              settled = true;
              this.chimePlayer.stop();
              if (outgoingAudio && outgoingAudio !== audio) {
                this.fadeOutAndDispose(outgoingAudio);
              }
              this.activeAudio = audio;
              this.currentTrackId = track.id;
              this.fadeAudio(audio, 0, this.targetVolume, this.fadeDurationMs);
              this.updateNowPlaying(track.title);
            })
            .catch((err) => {
              const isMediaErr = err && err.name !== 'NotAllowedError' && err.name !== 'AbortError';
              handleFailure(isMediaErr);
            });
        }
      } catch {
        handleFailure(false);
      }
    }

    setStage(stageNum) {
      this.currentStage = stageNum;
      const track = STAGE_BGM_CONFIG[stageNum];
      if (!track || !this.isEnabled) return;

      // Keep playing seamlessly when adjacent stages share the same track id
      if (
        this.activeAudio &&
        this.currentTrackId === track.id &&
        !this.activeAudio.paused
      ) {
        this.updateNowPlaying(track.title);
        return;
      }

      this.loadAndPlayTrack(track);
    }

    unlockAndStartOnEnvelope() {
      if (this.userMuted) return;
      if (!this.isEnabled) {
        this.isEnabled = true;
        this.updateUI();
        this.setStage(this.currentStage);
      }
    }

    enable() {
      this.userMuted = false;
      this.isEnabled = true;
      this.updateUI();
      this.setStage(this.currentStage);
    }

    disable() {
      this.userMuted = true;
      this.isEnabled = false;
      this.loadRequestId += 1;
      this.chimePlayer.stop();

      if (this.activeAudio) {
        const outgoing = this.activeAudio;
        this.activeAudio = null;
        this.currentTrackId = null;
        this.fadeOutAndDispose(outgoing);
      }

      this.updateUI();
    }

    toggle() {
      if (this.isEnabled) {
        this.disable();
      } else {
        this.enable();
      }
    }

    playSparkleChord() {
      const hasMp3Playing = Boolean(this.activeAudio && !this.activeAudio.paused);
      this.chimePlayer.playSparkleChord(this.isEnabled, hasMp3Playing);
    }

    updateNowPlaying(titleText) {
      if (!this.nowPlayingPill || !this.nowPlayingTitle) return;
      if (!this.isEnabled || !titleText) {
        this.nowPlayingPill.classList.add('is-hidden');
        return;
      }
      this.nowPlayingTitle.textContent = titleText;
      this.nowPlayingPill.classList.remove('is-hidden');
    }

    updateUI() {
      if (this.toggleBtn && this.iconEl && this.labelEl) {
        this.toggleBtn.setAttribute('aria-pressed', String(this.isEnabled));
        this.iconEl.textContent = this.isEnabled ? '🎵' : '🔇';
        this.labelEl.textContent = this.isEnabled ? 'Isai On' : 'Isai Off';
      }
      if (!this.isEnabled) {
        this.updateNowPlaying(null);
      }
    }
  }

  /* ========================================================================
     3. Stage Navigation & Progress Tracker (1/8 - 8/8)
     ======================================================================== */
  const TOTAL_STAGES = 8;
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
      document.body.setAttribute('data-theme', `stage-${targetStage}`);
      updateProgressTracker(targetStage);
      chimePlayer?.setStage?.(targetStage);
      chimePlayer?.playSparkleChord();
      isTransitioning = false;
    }, 420);
  }

  /* ========================================================================
     3b. Shared Image Fallback & Heart Burst Helpers
     ======================================================================== */
  function bindImageFallback(imgEl, fallbackId) {
    if (!imgEl) return;
    const targetId = fallbackId || imgEl.dataset.fallbackId;
    const svgFallback = targetId ? document.getElementById(targetId) : null;
    let loadTimer = null;

    const clearTimer = () => {
      if (loadTimer) {
        clearTimeout(loadTimer);
        loadTimer = null;
      }
    };

    const showFallback = () => {
      clearTimer();
      imgEl.classList.add('is-hidden');
      imgEl.style.display = 'none';
      if (svgFallback) {
        svgFallback.classList.remove('is-hidden');
        svgFallback.style.display = 'flex';
        svgFallback.removeAttribute('aria-hidden');
      }
    };

    const hasValidImage = () =>
      imgEl.complete && imgEl.naturalWidth > 16 && imgEl.naturalHeight > 16;

    const evaluateImage = () => {
      clearTimer();
      if (hasValidImage()) {
        imgEl.classList.remove('is-hidden');
        imgEl.style.display = '';
        if (svgFallback) {
          svgFallback.classList.add('is-hidden');
          svgFallback.style.display = '';
          svgFallback.setAttribute('aria-hidden', 'true');
        }
      } else {
        showFallback();
      }
    };

    const armTimeout = () => {
      clearTimer();
      if (imgEl.complete) {
        evaluateImage();
        return;
      }
      loadTimer = setTimeout(() => {
        if (!hasValidImage()) {
          showFallback();
        }
      }, 2500);
    };

    imgEl.addEventListener('error', showFallback);
    imgEl.addEventListener('load', evaluateImage);
    imgEl._rearmFallback = armTimeout;

    armTimeout();
  }

  function triggerHeartBurst(originEl, symbols = ['💖', '💗', '✨', '💕']) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 10; i += 1) {
      const particle = document.createElement('span');
      particle.className = 'burst-heart';
      particle.textContent = symbols[i % symbols.length];

      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 48 + Math.random() * 68;
      particle.style.left = `${cx}px`;
      particle.style.top = `${cy}px`;
      particle.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
      particle.style.setProperty('--by', `${Math.sin(angle) * dist - 20}px`);

      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 980);
    }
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

    const secretModal = document.getElementById('secret-code-modal');
    const secretCloseBtn = document.getElementById('secret-modal-close');
    const pinInput = document.getElementById('secret-pin-input');
    const pinBoxesEl = document.getElementById('pin-boxes');
    const pinBoxes = Array.from(document.querySelectorAll('[data-pin-box]'));
    const secretFeedback = document.getElementById('secret-code-feedback');
    const keypadBtns = Array.from(document.querySelectorAll('[data-key]'));
    const unlockBtn = document.getElementById('secret-unlock-btn');

    const SECRET_CODE = '1816';
    const DEFAULT_PIN_HINT = '4 digits type pannu illa keele tap pannu Chella Kutty 🦋';
    let enteredPin = '';
    let isValidatingPin = false;

    bindImageFallback(apologyGif, 'apology-svg-fallback');

    let envelopeOpened = false;

    function renderPinBoxes() {
      pinBoxes.forEach((box, idx) => {
        const ch = enteredPin[idx] || '';
        box.textContent = ch;
        box.classList.toggle('is-filled', Boolean(ch));
        box.classList.toggle('is-active', !ch && idx === enteredPin.length);
      });
      if (pinInput && pinInput.value !== enteredPin) {
        pinInput.value = enteredPin;
      }
    }

    function openSecretModal() {
      enteredPin = '';
      isValidatingPin = false;
      pinBoxesEl?.classList.remove('is-shake');
      if (secretFeedback) {
        secretFeedback.textContent = DEFAULT_PIN_HINT;
        secretFeedback.classList.remove('is-error');
      }
      renderPinBoxes();
      secretModal?.classList.remove('is-hidden');
      setTimeout(() => {
        pinInput?.focus({ preventScroll: true });
      }, 80);
    }

    function closeSecretModal() {
      secretModal?.classList.add('is-hidden');
    }

    function openEnvelopeReveal() {
      if (envelopeOpened) return;
      envelopeOpened = true;

      envelopeBtn?.classList.add('is-opening');
      envelopeBtn?.setAttribute('aria-expanded', 'true');
      chimePlayer?.unlockAndStartOnEnvelope?.();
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
    }

    function triggerWrongPin() {
      isValidatingPin = true;
      pinBoxesEl?.classList.remove('is-shake');
      void pinBoxesEl?.offsetWidth;
      pinBoxesEl?.classList.add('is-shake');

      if (secretFeedback) {
        secretFeedback.textContent =
          'Ayyo thappu Pattu! Namma special number yosichu podu di 🥺💭';
        secretFeedback.classList.add('is-error');
      }

      setTimeout(() => {
        enteredPin = '';
        renderPinBoxes();
        pinBoxesEl?.classList.remove('is-shake');
        isValidatingPin = false;
      }, 520);
    }

    function validateEnteredPin() {
      if (isValidatingPin) return;
      if (enteredPin === SECRET_CODE) {
        isValidatingPin = true;
        triggerHeartBurst(pinBoxesEl, ['✨', '💖', '🔐', '💜', '🦋']);
        if (secretFeedback) {
          secretFeedback.textContent = 'Yayyy! Secret unlock aayiduchu En Uyir 💖✨';
          secretFeedback.classList.remove('is-error');
        }
        // Preserve user gesture synchronously for mobile audio unlock
        chimePlayer?.unlockAndStartOnEnvelope?.();
        setTimeout(() => {
          closeSecretModal();
          openEnvelopeReveal();
          isValidatingPin = false;
        }, 220);
      } else {
        triggerWrongPin();
      }
    }

    function updatePinValue(nextPin) {
      if (isValidatingPin) return;
      const sanitized = String(nextPin).replace(/\D/g, '').slice(0, 4);
      enteredPin = sanitized;
      if (secretFeedback && secretFeedback.classList.contains('is-error')) {
        secretFeedback.textContent = DEFAULT_PIN_HINT;
        secretFeedback.classList.remove('is-error');
      }
      renderPinBoxes();

      if (enteredPin.length === 4) {
        setTimeout(() => {
          if (enteredPin.length === 4) {
            validateEnteredPin();
          }
        }, 120);
      }
    }

    pinBoxesEl?.addEventListener('click', () => {
      pinInput?.focus({ preventScroll: true });
    });

    pinInput?.addEventListener('input', () => {
      updatePinValue(pinInput.value);
    });

    pinInput?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        validateEnteredPin();
      }
    });

    keypadBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isValidatingPin) return;
        const key = btn.dataset.key;
        if (key === 'clear') {
          updatePinValue('');
        } else if (key === 'back') {
          updatePinValue(enteredPin.slice(0, -1));
        } else if (enteredPin.length < 4) {
          updatePinValue(enteredPin + key);
        }
      });
    });

    unlockBtn?.addEventListener('click', validateEnteredPin);
    secretCloseBtn?.addEventListener('click', closeSecretModal);

    envelopeBtn?.addEventListener('click', () => {
      if (envelopeOpened) return;
      openSecretModal();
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

    return () => {
      envelopeOpened = false;
      enteredPin = '';
      isValidatingPin = false;
      closeSecretModal();
      renderPinBoxes();
      envelopeBtn?.classList.remove('is-opening');
      envelopeBtn?.setAttribute('aria-expanded', 'false');
      envelopeWrapper?.classList.remove('is-hidden', 'is-fade-out');
      if (letterCard) {
        letterCard.classList.remove('is-revealed');
        letterCard.classList.add('is-hidden');
        letterCard.setAttribute('aria-hidden', 'true');
      }
    };
  }

  /* ========================================================================
     5. Stage 2: Convincing Her (Kovam Meter)
     ======================================================================== */
  function setupStage2(chimePlayer) {
    const stage2Gif = document.getElementById('stage2-gif');
    const svgMouth = document.getElementById('stage2-svg-mouth');
    const svgBrowL = document.getElementById('stage2-svg-brow-l');
    const svgBrowR = document.getElementById('stage2-svg-brow-r');
    const svgPuff = document.getElementById('stage2-svg-puff');
    const kovamValueEl = document.getElementById('kovam-value');
    const kovamFillEl = document.getElementById('kovam-fill');
    const kovamBarEl = document.getElementById('kovam-progressbar');
    const reactionEl = document.getElementById('kovam-reaction');
    const actionBtns = Array.from(document.querySelectorAll('[data-kovam-btn]'));
    const nextBtn = document.getElementById('stage-2-next');

    bindImageFallback(stage2Gif);

    let anger = 100;
    const moodByAnger = {
      100: {
        emoji: '😤',
        gif: 'https://media.tenor.com/wWerB2KmHSMAAAAM/angry-bubu.gif',
        mouth: 'M135 102 Q143 96 151 102',
        browL: 'M123 73 L137 78',
        browR: 'M163 73 L149 78',
        puff: '💢',
      },
      75: {
        emoji: '😒',
        gif: 'https://media.tenor.com/GAnWQh5LnF0AAAAM/love.gif',
        mouth: 'M135 101 Q143 99 151 101',
        browL: 'M124 75 L137 77',
        browR: 'M162 75 L149 77',
        puff: '😒',
      },
      50: {
        emoji: '🥺',
        gif: 'https://media.tenor.com/d2bfKgblQcsAAAAj/dudu-sorry-bubu-dudu-for-give.gif',
        mouth: 'M135 100 Q143 102 151 100',
        browL: 'M124 76 Q131 72 137 75',
        browR: 'M162 76 Q155 72 149 75',
        puff: '🥺',
      },
      25: {
        emoji: '🥹',
        gif: 'https://media.tenor.com/GFhBJFNlUD4AAAAM/dudu-hug-bubu-dudu-hug.gif',
        mouth: 'M134 99 Q143 106 152 99',
        browL: 'M124 74 Q131 70 137 73',
        browR: 'M162 74 Q155 70 149 73',
        puff: '✨',
      },
      0: {
        emoji: '🥰',
        gif: 'https://media.tenor.com/-aXTLM7y1oAAAAAM/bubu-dudu-bears.gif',
        mouth: 'M133 98 Q143 109 153 98',
        browL: 'M124 73 Q131 69 137 72',
        browR: 'M162 73 Q155 69 149 72',
        puff: '💖',
      },
    };

    function updateMood(level) {
      const mood = moodByAnger[level] || moodByAnger[0];
      if (kovamValueEl) kovamValueEl.textContent = `${level}% ${mood.emoji}`;
      if (kovamFillEl) {
        kovamFillEl.style.width = `${level}%`;
        kovamFillEl.classList.toggle('is-happy', level <= 25);
      }
      if (kovamBarEl) kovamBarEl.setAttribute('aria-valuenow', String(level));
      if (svgMouth) svgMouth.setAttribute('d', mood.mouth);
      if (svgBrowL) svgBrowL.setAttribute('d', mood.browL);
      if (svgBrowR) svgBrowR.setAttribute('d', mood.browR);
      if (svgPuff) svgPuff.textContent = mood.puff;
      if (stage2Gif && !stage2Gif.classList.contains('is-hidden')) {
        stage2Gif.src = mood.gif;
        stage2Gif._rearmFallback?.();
      }
    }

    actionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.classList.add('is-done');

        anger = Math.max(0, anger - 25);
        updateMood(anger);
        triggerHeartBurst(btn);
        chimePlayer?.playSparkleChord();

        if (reactionEl) {
          reactionEl.textContent = btn.dataset.reaction || '';
        }

        if (anger === 0) {
          if (reactionEl) {
            reactionEl.innerHTML =
              'Yayyy! Kovam 0% aayiduchu 🥰 En <strong>Pattu</strong> sirichuta! Vaa next surprise paakalam 💖';
          }
          setTimeout(() => {
            triggerHeartBurst(kovamBarEl, ['💖', '🥰', '🎉', '✨', '💕']);
            nextBtn?.classList.remove('is-hidden');
          }, 350);
        }
      });
    });

    nextBtn?.addEventListener('click', () => {
      goToStage(3, chimePlayer);
    });

    return () => {
      anger = 100;
      updateMood(100);
      actionBtns.forEach((btn) => {
        btn.disabled = false;
        btn.classList.remove('is-done');
      });
      if (reactionEl) {
        reactionEl.innerHTML =
          'Konjam kooda sirikkave maatiya <strong>Pattu</strong>? Try panni paaru di 🥺';
      }
      nextBtn?.classList.add('is-hidden');
    };
  }

  /* ========================================================================
     6. Stage 3: Pampering Her (Queen Treatment Coupons)
     ======================================================================== */
  function setupStage3(chimePlayer) {
    const stage3Gif = document.getElementById('stage3-gif');
    const couponBtns = Array.from(document.querySelectorAll('[data-coupon]'));
    const feedbackEl = document.getElementById('coupon-feedback');
    const nextBtn = document.getElementById('stage-3-next');

    bindImageFallback(stage3Gif);

    let claimedCount = 0;

    couponBtns.forEach((coupon) => {
      coupon.addEventListener('click', () => {
        if (coupon.classList.contains('is-claimed')) return;
        coupon.classList.add('is-claimed');
        coupon.setAttribute('aria-pressed', 'true');
        claimedCount += 1;

        triggerHeartBurst(coupon, ['✨', '👑', '💖', '💝']);
        chimePlayer?.playSparkleChord();

        const note = coupon.dataset.note || '';
        if (feedbackEl) {
          if (claimedCount < couponBtns.length) {
            feedbackEl.textContent = `${note} (Innum ${couponBtns.length - claimedCount} coupon iruku, ellame claim pannu Pattu! 👑)`;
          } else {
            feedbackEl.textContent = `${note} — Superrr Chella Kutty! Ellaa 4 Queen coupons-um unakaga locked ✅💖`;
          }
        }

        if (claimedCount >= 1) {
          nextBtn?.classList.remove('is-hidden');
        }
      });
    });

    nextBtn?.addEventListener('click', () => {
      goToStage(4, chimePlayer);
    });

    return () => {
      claimedCount = 0;
      couponBtns.forEach((coupon) => {
        coupon.classList.remove('is-claimed');
        coupon.removeAttribute('aria-pressed');
      });
      if (feedbackEl) {
        feedbackEl.innerHTML =
          'Ovvoru coupon-ayum tap panni claim pannu <strong>Chella Kutty</strong> 👑✨';
      }
      nextBtn?.classList.add('is-hidden');
    };
  }

  /* ========================================================================
     7. Stage 4: Romanticizing Her (Heart Flip Cards)
     ======================================================================== */
  function setupStage4(chimePlayer) {
    const stage4Gif = document.getElementById('stage4-gif');
    const cards = Array.from(document.querySelectorAll('[data-heart-card]'));
    const nextBtn = document.getElementById('stage-4-next');

    bindImageFallback(stage4Gif);

    let flippedCount = 0;

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        if (card.classList.contains('is-flipped')) return;
        card.classList.add('is-flipped');
        card.setAttribute('aria-pressed', 'true');
        flippedCount += 1;

        triggerHeartBurst(card, ['💜', '✨', '💖', '🌸']);
        chimePlayer?.playSparkleChord();

        if (flippedCount === cards.length) {
          setTimeout(() => {
            nextBtn?.classList.remove('is-hidden');
          }, 300);
        }
      });
    });

    nextBtn?.addEventListener('click', () => {
      goToStage(5, chimePlayer);
    });

    return () => {
      flippedCount = 0;
      cards.forEach((card) => {
        card.classList.remove('is-flipped');
        card.setAttribute('aria-pressed', 'false');
      });
      nextBtn?.classList.add('is-hidden');
    };
  }

  /* ========================================================================
     7b. Stage 5: Exam Time Care & Aaruthal (3 Care Promises)
     ======================================================================== */
  function setupStage5(chimePlayer) {
    const stage5Gif = document.getElementById('stage5-gif');
    const promiseCards = Array.from(document.querySelectorAll('[data-care-promise]'));
    const feedbackEl = document.getElementById('care-promise-feedback');
    const nextBtn = document.getElementById('stage-5-next');

    bindImageFallback(stage5Gif);

    let acceptedCount = 0;

    promiseCards.forEach((card) => {
      card.addEventListener('click', () => {
        if (card.disabled) return;
        card.disabled = true;
        card.classList.add('is-accepted');
        card.setAttribute('aria-pressed', 'true');
        acceptedCount += 1;

        triggerHeartBurst(card, ['💖', '🍲', '📚', '✨']);
        chimePlayer?.playSparkleChord();

        const reaction = card.dataset.reaction || '';
        if (feedbackEl) {
          if (acceptedCount < promiseCards.length) {
            feedbackEl.textContent = `${reaction} (Innum ${promiseCards.length - acceptedCount} promise iruku Pattu 💕)`;
          } else {
            feedbackEl.innerHTML =
              `${reaction} — Ella 3 promises-um locked <strong>Chella Kutty</strong>! Ippo next polama? 🤗💖`;
          }
        }

        if (acceptedCount === promiseCards.length) {
          setTimeout(() => {
            nextBtn?.classList.remove('is-hidden');
          }, 300);
        }
      });
    });

    nextBtn?.addEventListener('click', () => {
      goToStage(6, chimePlayer);
    });

    return () => {
      acceptedCount = 0;
      promiseCards.forEach((card) => {
        card.disabled = false;
        card.classList.remove('is-accepted');
        card.removeAttribute('aria-pressed');
      });
      if (feedbackEl) {
        feedbackEl.innerHTML =
          'Indha 3 care promises-ayum tap panni accept pannu <strong>Thangoo</strong> 🥺💗';
      }
      nextBtn?.classList.add('is-hidden');
    };
  }

  /* ========================================================================
     8. Stages 6, 7, 8: Escaping No Button, Sad Modal & Celebration Finale
     ======================================================================== */
  function setupProposalStages(chimePlayer, resetPreviousStages) {
    const stageGifs = [
      'stage6-gif',
      'stage7-gif',
      'stage8-gif',
      'sad-bubu-gif',
      'sad-dudu-gif',
      'celebration-couple-gif',
      'celebration-dudu-gif',
    ];
    stageGifs.forEach((id) => bindImageFallback(document.getElementById(id)));

    const sadModal = document.getElementById('sad-pleading-modal');
    const sadModalClose = document.getElementById('sad-modal-close');

    const celebrationOverlay = document.getElementById('celebration-overlay');
    const celebrationParticles = document.getElementById('celebration-particles');
    const celebrationRibbon = document.getElementById('celebration-ribbon');
    const celebrationBanner = document.getElementById('celebration-banner');
    const celebrationMessage = document.getElementById('celebration-message');
    const celebrationActions = document.getElementById('celebration-actions');

    const PLEADING_LINES = [
      'Ayyo Thangoo, No click pannatha 🥺',
      'Pattu please yosi di 😭',
      'Bujji Kutty manasu irangatha? 🐱💔',
      'No button kooda unna Yes solla solluthu paaru 😂',
      'Chella Kutty pleaseee di 💕',
      'Un Thangoo romba pavam la Pattu? 🥹💗',
      'Kovam ellam vittudu Bujji Kutty, YES thaan cute-a irukum 🌸',
      'Indha No button-eh oduthu paaru Chella Kutty! 🏃‍♂️💨',
      'Oru chinna YES click panna en ulagame sirikkum Thangoo ✨💖',
      'Seri last try... innum konjam neram dhaan escape aagum Pattu 👀💘',
    ];

    const INITIAL_PLEAD_MSG = {
      6: 'Manasara kekuren <strong>Bujji Kutty</strong>... oru chinna YES podhume 🥺💗',
      7: 'Un kai pidichitu naan nadakkanum <strong>Chella Kutty</strong>... YES sollu di 🌹💕',
      8: 'Indha kelvi-ku en uyire kaathutu iruku <strong>Bujji Kutty</strong>... YES mattum sollidu 💍✨',
    };

    const noAttempts = { 6: 0, 7: 0, 8: 0 };
    let celebrationTimer = null;
    let fireworkTimer = null;

    function openSadModal() {
      sadModal?.classList.remove('is-hidden');
      chimePlayer?.playSparkleChord();
    }

    function closeSadModal() {
      sadModal?.classList.add('is-hidden');
    }

    sadModalClose?.addEventListener('click', closeSadModal);

    function spawnFallingCelebrationItem() {
      if (!celebrationParticles) return;
      const isConfetti = Math.random() > 0.48;
      const el = document.createElement('span');

      if (isConfetti) {
        const colors = ['#FF85A1', '#FFD1DC', '#D8BFD8', '#B39EB5', '#FFD166', '#FFF9FB'];
        el.className = 'confetti-piece';
        el.style.background = colors[Math.floor(Math.random() * colors.length)];
      } else {
        const hearts = ['💖', '💗', '💜', '💕', '🌸', '✨'];
        el.className = 'fall-heart';
        el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        el.style.fontSize = `${16 + Math.random() * 18}px`;
      }

      const duration = 3.2 + Math.random() * 2.8;
      el.style.left = `${Math.random() * 100}%`;
      el.style.animationDuration = `${duration}s`;
      el.style.setProperty('--fx-drift', `${(Math.random() - 0.5) * 90}px`);
      el.style.setProperty('--fx-rot', `${(Math.random() - 0.5) * 360}deg`);

      celebrationParticles.appendChild(el);
      setTimeout(() => el.remove(), duration * 1000 + 200);
    }

    function spawnFirework() {
      if (!celebrationParticles) return;
      const cx = 15 + Math.random() * 70;
      const cy = 15 + Math.random() * 55;
      const sparks = ['💖', '✨', '🌸', '💜', '💍', '🎉'];

      for (let i = 0; i < 10; i += 1) {
        const spark = document.createElement('span');
        spark.className = 'firework-spark';
        spark.textContent = sparks[i % sparks.length];
        const angle = (Math.PI * 2 * i) / 10;
        const dist = 50 + Math.random() * 70;
        spark.style.left = `${cx}vw`;
        spark.style.top = `${cy}vh`;
        spark.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
        spark.style.setProperty('--by', `${Math.sin(angle) * dist}px`);
        celebrationParticles.appendChild(spark);
        setTimeout(() => spark.remove(), 1150);
      }
    }

    function stopCelebrationEffects() {
      if (celebrationTimer) {
        clearInterval(celebrationTimer);
        celebrationTimer = null;
      }
      if (fireworkTimer) {
        clearInterval(fireworkTimer);
        fireworkTimer = null;
      }
      if (celebrationParticles) {
        celebrationParticles.innerHTML = '';
      }
    }

    function closeCelebration() {
      stopCelebrationEffects();
      celebrationOverlay?.classList.add('is-hidden');
    }

    function resetAllStages() {
      closeCelebration();
      closeSadModal();
      resetPreviousStages();

      [6, 7, 8].forEach((stageNum) => {
        noAttempts[stageNum] = 0;
        const yesBtn = document.querySelector(`[data-yes-btn="${stageNum}"]`);
        const noBtn = document.querySelector(`[data-no-btn="${stageNum}"]`);
        const pleadMsg = document.querySelector(`[data-plead-msg="${stageNum}"]`);

        if (yesBtn) yesBtn.style.transform = 'scale(1)';
        if (noBtn) {
          noBtn.classList.remove('is-escaping', 'is-caught');
          noBtn.style.left = '';
          noBtn.style.top = '';
        }
        if (pleadMsg) pleadMsg.innerHTML = INITIAL_PLEAD_MSG[stageNum];
      });

      goToStage(1, chimePlayer);
    }

    function openCelebrationForStage(stageNum) {
      if (!celebrationOverlay || !celebrationActions) return;
      stopCelebrationEffects();

      for (let i = 0; i < 24; i += 1) {
        setTimeout(spawnFallingCelebrationItem, i * 65);
      }
      celebrationTimer = setInterval(spawnFallingCelebrationItem, 160);

      if (stageNum === 6) {
        if (celebrationRibbon) celebrationRibbon.textContent = '🥺➡️🥰 Mannippu Kedachiduchu!';
        if (celebrationBanner) celebrationBanner.textContent = 'Thank You En Thangoo! 💖🎉';
        if (celebrationMessage) {
          celebrationMessage.innerHTML =
            'Enna mannichadhuku romba thanks <strong>Pattu</strong>! Un sirippa paathadhum en manase lesaayiduchu di <strong>Chella Kutty</strong> 💕';
        }
        celebrationActions.innerHTML = '';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'cta-button pulse-button';
        nextBtn.textContent = 'Next: Innoru Mukkiyamana Kelvi Pattu 🌹 ➡️';
        nextBtn.addEventListener('click', () => {
          closeCelebration();
          goToStage(7, chimePlayer);
        });
        celebrationActions.appendChild(nextBtn);
      } else if (stageNum === 7) {
        if (celebrationRibbon) celebrationRibbon.textContent = '🌹 Forever Love Locked 💍';
        if (celebrationBanner) celebrationBanner.textContent = 'I Love You Too En Bujji Kutty! 🌹💖';
        if (celebrationMessage) {
          celebrationMessage.innerHTML =
            'Indha ulagathulaye romba lucky aal naan thaan <strong>Thangoo</strong>! Eppovume un kaiya vida maaten di <strong>Pattu</strong> 💞✨';
        }
        celebrationActions.innerHTML = '';
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'cta-button pulse-button';
        nextBtn.textContent = 'Next: Last & Final Question Thangoo 👰‍♀️🤵‍♂️ ➡️';
        nextBtn.addEventListener('click', () => {
          closeCelebration();
          goToStage(8, chimePlayer);
        });
        celebrationActions.appendChild(nextBtn);
      } else if (stageNum === 8) {
        spawnFirework();
        fireworkTimer = setInterval(spawnFirework, 950);

        if (celebrationRibbon) celebrationRibbon.textContent = '👰‍♀️🤵‍♂️ Grand Finale — Forever Yours 💍✨';
        if (celebrationBanner) celebrationBanner.textContent = 'She Said YESSS! En Pondatti! 💍🎉💖';
        if (celebrationMessage) {
          celebrationMessage.innerHTML =
            'En <strong>Rithika</strong> — En <strong>Pattu</strong>, En <strong>Thangoo</strong>, En <strong>Bujji Kutty</strong>, En <strong>Chella Kutty</strong>... Indha uyir irukura varaikum unna oru rani maari paathupen di. Un kanneer thudaika, un sirippu kooda sirika, ella naalum un koodave nadapen. I Love You Forever &amp; Always! 👰‍♀️🤵‍♂️💕✨';
        }
        celebrationActions.innerHTML = '';
        const replayBtn = document.createElement('button');
        replayBtn.type = 'button';
        replayBtn.className = 'cta-button pulse-button';
        replayBtn.textContent = 'Replay Our Love Story 🔄';
        replayBtn.addEventListener('click', resetAllStages);
        celebrationActions.appendChild(replayBtn);
      }

      celebrationOverlay.classList.remove('is-hidden');
      chimePlayer?.playSparkleChord();
    }

    function moveNoButtonSafely(stageNum, arena, yesBtn, noBtn) {
      const arenaRect = arena.getBoundingClientRect();
      const yesRect = yesBtn.getBoundingClientRect();
      const btnWidth = noBtn.offsetWidth || 96;
      const btnHeight = noBtn.offsetHeight || 44;

      const viewportW = document.documentElement.clientWidth || window.innerWidth;
      const viewportH = document.documentElement.clientHeight || window.innerHeight;
      const arenaLeftInner = arenaRect.left + arena.clientLeft;
      const arenaTopInner = arenaRect.top + arena.clientTop;

      const pad = 10;
      const rawMinX = Math.max(pad, pad - arenaLeftInner);
      const rawMaxX = Math.min(
        arena.clientWidth - btnWidth - pad,
        viewportW - arenaLeftInner - btnWidth - pad
      );
      const rawMinY = Math.max(pad, pad - arenaTopInner);
      const rawMaxY = Math.min(
        arena.clientHeight - btnHeight - pad,
        viewportH - arenaTopInner - btnHeight - pad
      );

      const hardMaxX = Math.max(0, arena.clientWidth - btnWidth);
      const hardMaxY = Math.max(0, arena.clientHeight - btnHeight);
      const minX = Math.min(rawMinX, hardMaxX);
      const maxX = Math.max(minX, Math.min(rawMaxX, hardMaxX));
      const minY = Math.min(rawMinY, hardMaxY);
      const maxY = Math.max(minY, Math.min(rawMaxY, hardMaxY));

      let chosenX = minX;
      let chosenY = minY;

      for (let attempt = 0; attempt < 22; attempt += 1) {
        const candidateX = minX + Math.random() * (maxX - minX);
        const candidateY = minY + Math.random() * (maxY - minY);

        const candScreenLeft = arenaLeftInner + candidateX;
        const candScreenTop = arenaTopInner + candidateY;
        const overlapsYes =
          candScreenLeft < yesRect.right + 10 &&
          candScreenLeft + btnWidth > yesRect.left - 10 &&
          candScreenTop < yesRect.bottom + 10 &&
          candScreenTop + btnHeight > yesRect.top - 10;

        chosenX = candidateX;
        chosenY = candidateY;
        if (!overlapsYes) break;
      }

      noBtn.classList.add('is-escaping');
      noBtn.style.left = `${Math.round(chosenX)}px`;
      noBtn.style.top = `${Math.round(chosenY)}px`;
    }

    [6, 7, 8].forEach((stageNum) => {
      const arena = document.querySelector(`[data-arena="${stageNum}"]`);
      const yesBtn = document.querySelector(`[data-yes-btn="${stageNum}"]`);
      const noBtn = document.querySelector(`[data-no-btn="${stageNum}"]`);
      const pleadMsg = document.querySelector(`[data-plead-msg="${stageNum}"]`);

      if (!arena || !yesBtn || !noBtn) return;

      let lastEscapeAt = 0;
      let lastTouchAt = 0;
      let lastEscapeTouchAt = 0;

      const runEscapeAttempt = () => {
        if (noAttempts[stageNum] >= 10) return false;

        const now = Date.now();
        if (now - lastEscapeAt < 140) return false;
        lastEscapeAt = now;

        noAttempts[stageNum] += 1;
        const count = noAttempts[stageNum];

        // Scale YES button smoothly from 1.04 (attempt 1) to 1.35 (attempt 10)
        const yesScale = 1.04 + ((count - 1) / 9) * 0.31;
        yesBtn.style.transform = `scale(${yesScale.toFixed(3)})`;

        if (pleadMsg) {
          pleadMsg.textContent = PLEADING_LINES[(count - 1) % PLEADING_LINES.length];
        }

        if (count >= 10) {
          noBtn.classList.add('is-caught');
        }
        moveNoButtonSafely(stageNum, arena, yesBtn, noBtn);
        return true;
      };

      noBtn.addEventListener('mouseenter', () => {
        if (Date.now() - lastTouchAt < 500) return;
        runEscapeAttempt();
      });

      noBtn.addEventListener(
        'touchstart',
        (event) => {
          lastTouchAt = Date.now();
          if (noAttempts[stageNum] < 10) {
            event.preventDefault();
            lastEscapeTouchAt = Date.now();
            runEscapeAttempt();
          }
        },
        { passive: false }
      );

      noBtn.addEventListener('click', (event) => {
        if (Date.now() - lastEscapeTouchAt < 500) {
          event.preventDefault();
          return;
        }
        if (noAttempts[stageNum] < 10) {
          event.preventDefault();
          runEscapeAttempt();
          return;
        }
        openSadModal();
      });

      yesBtn.addEventListener('click', () => {
        triggerHeartBurst(yesBtn, ['💖', '💗', '✨', '🌹', '💍']);
        openCelebrationForStage(stageNum);
      });
    });
  }

  /* ========================================================================
     9. Bootstrap
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initAtmosphere();
    updateProgressTracker(1);

    const chimePlayer = new AmbientChimePlayer();
    const musicController = new StageMusicController({
      chimePlayer,
      toggleBtn: document.getElementById('audio-toggle'),
      iconEl: document.getElementById('audio-icon'),
      labelEl: document.getElementById('audio-label'),
      nowPlayingPill: document.getElementById('now-playing-pill'),
      nowPlayingTitle: document.getElementById('now-playing-title'),
    });

    const resetStage1 = setupStage1(musicController);
    const resetStage2 = setupStage2(musicController);
    const resetStage3 = setupStage3(musicController);
    const resetStage4 = setupStage4(musicController);
    const resetStage5 = setupStage5(musicController);

    setupProposalStages(musicController, () => {
      resetStage1();
      resetStage2();
      resetStage3();
      resetStage4();
      resetStage5();
    });
  });
})();
