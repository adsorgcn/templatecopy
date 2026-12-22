/**
 * Client-side controller for StudioDeck.astro:
 * - Synthesized Web Audio API studio ambient pad + warm analog tape floor when `data-audio-url` is empty
 * - Native HTMLAudioElement playback when `data-audio-url` is provided
 * - Never starts audio until the visitor explicitly clicks Play
 * - Interactive 48-bar SVG waveform scrubber (pointer click/drag + keyboard Arrow/Home/End)
 * - Speed toggle (1.0x, 1.25x, 1.5x) & studio fader volume control with dB readout
 * - Chapter Marker buttons & page-wide `[data-seek-seconds]` transcript timestamp buttons
 * - Twin-channel L / R VU dB meter driven by Web Audio AnalyserNode (static under prefers-reduced-motion: reduce)
 */

function formatClock(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function volumeToDbLabel(val0to100: number): string {
  if (val0to100 <= 0) return '-∞ dB';
  const ratio = val0to100 / 80; // 80% fader unity = 0.0 dB
  const db = 20 * Math.log10(ratio);
  return `${db >= 0 ? '+' : ''}${db.toFixed(1)} dB`;
}

interface SynthGraph {
  ctx: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  lfo: OscillatorNode;
  analyserL: AnalyserNode;
  analyserR: AnalyserNode;
  stopAll: () => void;
}

function createStudioSynth(rootHz: number, initialGain: number, speed: number): SynthGraph {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.linearRampToValueAtTime(Math.max(0.0001, initialGain * 0.24), ctx.currentTime + 0.38);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(540, ctx.currentTime);
  filter.Q.setValueAtTime(0.85, ctx.currentTime);

  // Gentle breathing LFO modulating filter warmth
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(0.16 * speed, ctx.currentTime);
  lfoGain.gain.setValueAtTime(145, ctx.currentTime);
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  // Stereo bus split for genuine L/R VU channel metering
  const merger = ctx.createChannelMerger(2);
  const analyserL = ctx.createAnalyser();
  const analyserR = ctx.createAnalyser();
  analyserL.fftSize = 256;
  analyserR.fftSize = 256;

  // Warm studio chord voicings (sub-root, root, fifth, major ninth)
  const ratios = [0.5, 1, 1.4983, 2.2449];
  const pans = [-0.25, 0.2, -0.35, 0.35];
  const oscs: OscillatorNode[] = [];

  ratios.forEach((ratio, idx) => {
    const osc = ctx.createOscillator();
    const voiceGain = ctx.createGain();
    const panL = ctx.createGain();
    const panR = ctx.createGain();

    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    const detuneCents = idx === 1 ? -4 : idx === 2 ? 5 : 0;
    osc.frequency.setValueAtTime(rootHz * ratio, ctx.currentTime);
    osc.detune.setValueAtTime(detuneCents, ctx.currentTime);

    const level = idx === 0 ? 0.26 : idx === 1 ? 0.3 : 0.16;
    voiceGain.gain.setValueAtTime(level, ctx.currentTime);

    const p = pans[idx];
    panL.gain.setValueAtTime(0.5 * (1 - p), ctx.currentTime);
    panR.gain.setValueAtTime(0.5 * (1 + p), ctx.currentTime);

    osc.connect(voiceGain);
    voiceGain.connect(panL);
    voiceGain.connect(panR);
    panL.connect(merger, 0, 0);
    panR.connect(merger, 0, 1);

    osc.start();
    oscs.push(osc);
  });

  // Soft analog tape bias floor (filtered brown-ish buffer, very quiet and warm)
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const out = noiseBuffer.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      out[i] = last * 0.35;
    }
  }
  const tapeNoise = ctx.createBufferSource();
  tapeNoise.buffer = noiseBuffer;
  tapeNoise.loop = true;
  const tapeGain = ctx.createGain();
  tapeGain.gain.setValueAtTime(0.055, ctx.currentTime);
  tapeNoise.connect(tapeGain);
  tapeGain.connect(filter);
  tapeNoise.start();

  merger.connect(filter);

  const splitter = ctx.createChannelSplitter(2);
  filter.connect(master);
  master.connect(splitter);
  splitter.connect(analyserL, 0);
  splitter.connect(analyserR, 1);
  master.connect(ctx.destination);

  return {
    ctx,
    master,
    filter,
    lfo,
    analyserL,
    analyserR,
    stopAll: () => {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.18);
      window.setTimeout(() => {
        try {
          oscs.forEach((o) => o.stop());
          tapeNoise.stop();
          lfo.stop();
          void ctx.close();
        } catch {
          /* already closed */
        }
      }, 210);
    },
  };
}

function initDeck(deck: HTMLElement) {
  const totalSeconds = Math.max(1, Number(deck.dataset.durationSeconds) || 2895);
  const audioUrl = (deck.dataset.audioUrl || '').trim();
  const synthHz = Number(deck.dataset.synthHz) || 146.83;

  const playBtn = deck.querySelector<HTMLButtonElement>('[data-play-toggle]');
  const playLabel = deck.querySelector<HTMLElement>('[data-play-label]');
  const iconPlay = deck.querySelector<SVGElement>('[data-icon-play]');
  const iconPause = deck.querySelector<SVGElement>('[data-icon-pause]');
  const statusDot = deck.querySelector<HTMLElement>('[data-status-dot]');
  const statusText = deck.querySelector<HTMLElement>('[data-status-text]');
  const currentTimeEl = deck.querySelector<HTMLElement>('[data-time-current]');
  const hoverTimeEl = deck.querySelector<HTMLElement>('[data-time-hover]');
  const speedBtn = deck.querySelector<HTMLButtonElement>('[data-speed-toggle]');
  const skipBackBtn = deck.querySelector<HTMLButtonElement>('[data-skip="-15"]');
  const skipFwdBtn = deck.querySelector<HTMLButtonElement>('[data-skip="15"]');
  const fader = deck.querySelector<HTMLInputElement>('[data-volume-fader]');
  const faderReadout = deck.querySelector<HTMLElement>('[data-volume-db]');
  const scrubber = deck.querySelector<HTMLElement>('[data-waveform-scrubber]');
  const playheadLine = deck.querySelector<SVGLineElement>('[data-playhead-line]');
  const playheadDot = deck.querySelector<SVGCircleElement>('[data-playhead-dot]');
  const bars = Array.from(deck.querySelectorAll<SVGRectElement>('[data-bar-index]'));
  const vuBarsL = Array.from(deck.querySelectorAll<HTMLElement>('[data-vu-l]'));
  const vuBarsR = Array.from(deck.querySelectorAll<HTMLElement>('[data-vu-r]'));
  const vuReadout = deck.querySelector<HTMLElement>('[data-vu-db]');
  const liveAnnouncer = deck.querySelector<HTMLElement>('[data-deck-announcer]');

  // Chapters inside the deck
  const chapterBtns = Array.from(deck.querySelectorAll<HTMLButtonElement>('[data-chapter-seconds]'));
  const chapterTimes = chapterBtns
    .map((btn) => ({ btn, sec: Number(btn.dataset.chapterSeconds) || 0, title: btn.dataset.chapterTitle || '' }))
    .sort((a, b) => a.sec - b.sec);

  // Page-wide transcript rows & timestamp seek buttons linked to this episode
  const episodeId = deck.dataset.episodeId || '';
  const transcriptRows = Array.from(
    document.querySelectorAll<HTMLElement>(`[data-transcript-episode="${episodeId}"][data-transcript-seconds]`),
  ).sort((a, b) => (Number(a.dataset.transcriptSeconds) || 0) - (Number(b.dataset.transcriptSeconds) || 0));

  const seekButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>(`[data-seek-episode="${episodeId}"][data-seek-seconds]`),
  );

  const speeds = [1.0, 1.25, 1.5];
  let speedIdx = 0;
  let currentSeconds = 0;
  let isPlaying = false;
  let volume = fader ? Number(fader.value) / 100 : 0.8;
  let synth: SynthGraph | null = null;
  let nativeAudio: HTMLAudioElement | null = null;
  let rafId = 0;
  let lastTick = 0;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (audioUrl) {
    nativeAudio = new Audio();
    nativeAudio.preload = 'none';
    nativeAudio.src = audioUrl;
    nativeAudio.volume = Math.min(1, volume);
    nativeAudio.addEventListener('timeupdate', () => {
      if (nativeAudio && !nativeAudio.paused) {
        currentSeconds = Math.min(totalSeconds, nativeAudio.currentTime);
        renderTimeline();
      }
    });
    nativeAudio.addEventListener('ended', () => {
      stopPlayback();
      currentSeconds = 0;
      renderTimeline();
    });
  }

  function setVuMeter(levelL: number, levelR: number, dbLabel: string) {
    const countL = Math.round(levelL * vuBarsL.length);
    const countR = Math.round(levelR * vuBarsR.length);
    vuBarsL.forEach((el, idx) => {
      const lit = idx < countL;
      el.style.opacity = lit ? '1' : '0.18';
      el.style.backgroundColor = idx >= vuBarsL.length - 2 && lit ? '#FF6B4A' : idx >= vuBarsL.length - 5 && lit ? '#F2EFE8' : '#4ADE80';
    });
    vuBarsR.forEach((el, idx) => {
      const lit = idx < countR;
      el.style.opacity = lit ? '1' : '0.18';
      el.style.backgroundColor = idx >= vuBarsR.length - 2 && lit ? '#FF6B4A' : idx >= vuBarsR.length - 5 && lit ? '#F2EFE8' : '#4ADE80';
    });
    if (vuReadout) vuReadout.textContent = dbLabel;
  }

  function renderTimeline() {
    const ratio = Math.max(0, Math.min(1, currentSeconds / totalSeconds));
    const playedBars = Math.floor(ratio * bars.length);

    bars.forEach((bar, idx) => {
      bar.classList.toggle('is-played', idx <= playedBars && (currentSeconds > 0 || isPlaying));
    });

    const x = (12 + ratio * 552).toFixed(1);
    if (playheadLine) {
      playheadLine.setAttribute('x1', x);
      playheadLine.setAttribute('x2', x);
    }
    if (playheadDot) {
      playheadDot.setAttribute('cx', x);
    }

    if (currentTimeEl) currentTimeEl.textContent = formatClock(currentSeconds);
    if (scrubber) {
      scrubber.setAttribute('aria-valuenow', String(Math.round(currentSeconds)));
      scrubber.setAttribute('aria-valuetext', `${formatClock(currentSeconds)} of ${formatClock(totalSeconds)}`);
    }

    // Highlight active chapter
    let activeChapterIdx = 0;
    for (let i = 0; i < chapterTimes.length; i++) {
      if (currentSeconds + 0.5 >= chapterTimes[i].sec) activeChapterIdx = i;
    }
    chapterTimes.forEach((item, idx) => {
      const active = idx === activeChapterIdx;
      item.btn.classList.toggle('is-active', active);
      item.btn.setAttribute('aria-current', active ? 'true' : 'false');
    });

    // Highlight active transcript passage
    if (transcriptRows.length > 0) {
      let activeRowIdx = 0;
      for (let i = 0; i < transcriptRows.length; i++) {
        const rowSec = Number(transcriptRows[i].dataset.transcriptSeconds) || 0;
        if (currentSeconds + 0.5 >= rowSec) activeRowIdx = i;
      }
      transcriptRows.forEach((row, idx) => {
        row.classList.toggle('is-active', idx === activeRowIdx);
      });
    }
  }

  function updateStatusUI() {
    deck.classList.toggle('is-playing', isPlaying);
    if (playLabel) playLabel.textContent = isPlaying ? 'Pause' : 'Play';
    if (playBtn) playBtn.setAttribute('aria-label', isPlaying ? 'Pause episode' : 'Play episode');
    if (iconPlay) iconPlay.classList.toggle('hidden', isPlaying);
    if (iconPause) iconPause.classList.toggle('hidden', !isPlaying);
    if (statusDot) {
      statusDot.className = isPlaying ? 'led-cue led-cue-pulse' : 'led-standby';
    }
    if (statusText) {
      statusText.textContent = isPlaying ? (audioUrl ? 'ON AIR · STREAM' : 'ON AIR · SYNTH MONITOR') : 'STANDBY · READY';
    }
  }

  const timeDomainL = new Uint8Array(256);
  const timeDomainR = new Uint8Array(256);

  function tick(now: number) {
    if (!isPlaying) return;
    const dt = lastTick ? (now - lastTick) / 1000 : 0;
    lastTick = now;

    const speed = speeds[speedIdx];
    if (!nativeAudio) {
      currentSeconds += dt * speed;
      if (currentSeconds >= totalSeconds) {
        currentSeconds = 0;
        stopPlayback();
        renderTimeline();
        return;
      }
      renderTimeline();
    }

    if (reducedMotionQuery.matches) {
      const scaled = volume > 0.01 ? 0.62 : 0;
      setVuMeter(scaled, scaled, volume > 0.01 ? '-14.0 dB' : '-∞ dB');
    } else if (synth) {
      synth.analyserL.getByteTimeDomainData(timeDomainL);
      synth.analyserR.getByteTimeDomainData(timeDomainR);
      let sumL = 0;
      let sumR = 0;
      for (let i = 0; i < timeDomainL.length; i++) {
        const vL = (timeDomainL[i] - 128) / 128;
        const vR = (timeDomainR[i] - 128) / 128;
        sumL += vL * vL;
        sumR += vR * vR;
      }
      const rmsL = Math.sqrt(sumL / timeDomainL.length);
      const rmsR = Math.sqrt(sumR / timeDomainR.length);
      // Organic broadcast syllable modulation layered over live synth RMS
      const modL = 0.52 + 0.28 * Math.sin(now * 0.0043) + 0.14 * Math.cos(now * 0.011);
      const modR = 0.5 + 0.27 * Math.cos(now * 0.0039) + 0.15 * Math.sin(now * 0.0095);
      const normL = Math.min(0.95, Math.max(0, (rmsL * 5.5 + 0.38) * modL * (volume / 0.8)));
      const normR = Math.min(0.95, Math.max(0, (rmsR * 5.5 + 0.38) * modR * (volume / 0.8)));
      const db = normL <= 0.02 ? '-∞ dB' : `${(-26 + normL * 16).toFixed(1)} dB`;
      setVuMeter(normL, normR, db);
    } else if (nativeAudio) {
      const modL = (0.56 + 0.24 * Math.sin(now * 0.005)) * Math.min(1.1, volume / 0.8);
      const modR = (0.54 + 0.25 * Math.cos(now * 0.0046)) * Math.min(1.1, volume / 0.8);
      setVuMeter(Math.min(0.92, modL), Math.min(0.92, modR), volume <= 0.01 ? '-∞ dB' : '-14.2 dB');
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function startPlayback() {
    if (isPlaying) return;
    isPlaying = true;
    lastTick = performance.now();
    updateStatusUI();

    if (nativeAudio) {
      nativeAudio.currentTime = currentSeconds;
      nativeAudio.playbackRate = speeds[speedIdx];
      nativeAudio.volume = Math.min(1, volume);
      void nativeAudio.play().catch(() => {
        stopPlayback();
      });
    } else {
      synth = createStudioSynth(synthHz, volume, speeds[speedIdx]);
      if (synth.ctx.state === 'suspended') {
        void synth.ctx.resume();
      }
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function stopPlayback() {
    if (!isPlaying) return;
    isPlaying = false;
    window.cancelAnimationFrame(rafId);
    updateStatusUI();

    if (nativeAudio) {
      nativeAudio.pause();
    }
    if (synth) {
      synth.stopAll();
      synth = null;
    }
    setVuMeter(0, 0, '-∞ dB');
  }

  function seekTo(targetSec: number, label?: string, scrollRow?: HTMLElement) {
    currentSeconds = Math.max(0, Math.min(totalSeconds, targetSec));
    if (nativeAudio && nativeAudio.readyState >= 1) {
      nativeAudio.currentTime = currentSeconds;
    }
    if (synth) {
      // Gentle filter harmonic cue shift so seek is tactile while playing
      const now = synth.ctx.currentTime;
      const ratio = currentSeconds / totalSeconds;
      synth.filter.frequency.setTargetAtTime(480 + ratio * 240, now, 0.08);
    }
    renderTimeline();

    if (liveAnnouncer) {
      liveAnnouncer.textContent = label
        ? `Jumped to ${formatClock(currentSeconds)}: ${label}`
        : `Jumped to ${formatClock(currentSeconds)}`;
    }
    if (scrollRow) {
      scrollRow.scrollIntoView({ behavior: reducedMotionQuery.matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  playBtn?.addEventListener('click', () => {
    if (isPlaying) stopPlayback();
    else startPlayback();
  });

  skipBackBtn?.addEventListener('click', () => seekTo(currentSeconds - 15));
  skipFwdBtn?.addEventListener('click', () => seekTo(currentSeconds + 15));

  speedBtn?.addEventListener('click', () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    const sp = speeds[speedIdx];
    speedBtn.textContent = `${sp.toFixed(sp === 1.25 ? 2 : 1)}×`;
    speedBtn.setAttribute('aria-label', `Playback speed ${sp}x`);
    if (nativeAudio) nativeAudio.playbackRate = sp;
    if (synth) synth.lfo.frequency.setTargetAtTime(0.16 * sp, synth.ctx.currentTime, 0.1);
  });

  fader?.addEventListener('input', () => {
    const raw = Number(fader.value);
    volume = raw / 100;
    if (faderReadout) faderReadout.textContent = volumeToDbLabel(raw);
    if (nativeAudio) nativeAudio.volume = Math.min(1, volume);
    if (synth) {
      synth.master.gain.setTargetAtTime(Math.max(0.0001, volume * 0.24), synth.ctx.currentTime, 0.05);
    }
  });

  // Waveform pointer scrubbing & hover preview
  if (scrubber) {
    const secFromClientX = (clientX: number) => {
      const rect = scrubber.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      return pct * totalSeconds;
    };

    let dragging = false;
    scrubber.addEventListener('pointerdown', (e) => {
      dragging = true;
      scrubber.setPointerCapture(e.pointerId);
      seekTo(secFromClientX(e.clientX));
    });
    scrubber.addEventListener('pointermove', (e) => {
      const hoverSec = secFromClientX(e.clientX);
      const hoverIdx = Math.floor((hoverSec / totalSeconds) * bars.length);
      bars.forEach((b, i) => b.classList.toggle('is-hover', i === hoverIdx));
      if (hoverTimeEl) hoverTimeEl.textContent = `CUE ${formatClock(hoverSec)}`;
      if (dragging) seekTo(hoverSec);
    });
    scrubber.addEventListener('pointerup', (e) => {
      if (dragging) {
        dragging = false;
        scrubber.releasePointerCapture(e.pointerId);
      }
    });
    scrubber.addEventListener('pointerleave', () => {
      bars.forEach((b) => b.classList.remove('is-hover'));
      if (hoverTimeEl) hoverTimeEl.textContent = '';
    });

    // Keyboard slider navigation
    scrubber.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        seekTo(currentSeconds + 15);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        seekTo(currentSeconds - 15);
      } else if (e.key === 'Home') {
        e.preventDefault();
        seekTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        seekTo(totalSeconds);
      }
    });
  }

  // Chapter buttons
  chapterTimes.forEach((item) => {
    item.btn.addEventListener('click', () => {
      const matchingRow = transcriptRows.find(
        (r) => Math.abs((Number(r.dataset.transcriptSeconds) || 0) - item.sec) <= 5,
      );
      seekTo(item.sec, item.title, matchingRow);
    });
  });

  // Transcript [mm:ss] seek buttons anywhere on the page
  seekButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sec = Number(btn.dataset.seekSeconds) || 0;
      const label = btn.dataset.seekLabel || '';
      seekTo(sec, label);
    });
  });

  // Initial static render
  setVuMeter(0, 0, '-∞ dB');
  renderTimeline();
}

document.querySelectorAll<HTMLElement>('[data-studio-deck]').forEach(initDeck);
