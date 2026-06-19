// Simple sound effect player with Web Audio API
// Generates retro beeps, clicks, and typewriter sounds

class SoundEffects {
  constructor() {
    this.audioContext = null;
    this.masterVolume = 0.15; // Subtle volume
    // Persisted user preference — defaults to ON, remembers OFF across visits.
    this.muted =
      typeof localStorage !== "undefined" &&
      localStorage.getItem("sfx-muted") === "1";
    this.initAudioContext();
  }

  setMuted(muted) {
    this.muted = muted;
    try {
      localStorage.setItem("sfx-muted", muted ? "1" : "0");
    } catch {
      /* storage unavailable — keep in-memory only */
    }
  }

  toggleMuted() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  initAudioContext() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
      this.armAutoUnlock();
    } catch (e) {
      console.log("Web Audio API not supported");
    }
  }

  // Resume the context on the very first user gesture, then stop listening.
  // Browsers keep AudioContext suspended until the user interacts with the
  // page, so we unlock once and audio stays available for the whole session.
  armAutoUnlock() {
    if (typeof window === "undefined") return;
    const unlock = () => {
      this.resumeAudioContext();
      ["pointerdown", "keydown", "touchstart"].forEach((evt) =>
        window.removeEventListener(evt, unlock)
      );
    };
    ["pointerdown", "keydown", "touchstart"].forEach((evt) =>
      window.addEventListener(evt, unlock, { once: true, passive: true })
    );
  }

  // Ensure audio context is running (needed for some browsers)
  resumeAudioContext() {
    if (this.audioContext && this.audioContext.state === "suspended") {
      this.audioContext.resume();
    }
  }

  // Retro beep sound (navigation click)
  beep(frequency = 800, duration = 80) {
    if (!this.audioContext || this.muted) return;
    this.resumeAudioContext();

    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.frequency.value = frequency;
    osc.type = "sine";

    gain.gain.setValueAtTime(this.masterVolume, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);

    osc.start(now);
    osc.stop(now + duration / 1000);
  }

  // Subtle hover sound (whoosh)
  hover(frequency = 600, duration = 60) {
    if (!this.audioContext || this.muted) return;
    this.resumeAudioContext();

    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.frequency.setValueAtTime(frequency, now);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.7, now + duration / 1000);
    osc.type = "triangle";

    gain.gain.setValueAtTime(this.masterVolume * 0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);

    osc.start(now);
    osc.stop(now + duration / 1000);
  }

  // Success sound (loader finish, section transition)
  success(duration = 150) {
    if (!this.audioContext || this.muted) return;
    this.resumeAudioContext();

    const now = this.audioContext.currentTime;
    const notes = [800, 1000, 1200]; // Rising pitch

    notes.forEach((freq, i) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.frequency.value = freq;
      osc.type = "sine";

      const startTime = now + (i * duration) / (notes.length * 1000);
      const endTime = startTime + duration / (notes.length * 1000);

      gain.gain.setValueAtTime(this.masterVolume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, endTime);

      osc.start(startTime);
      osc.stop(endTime);
    });
  }

  // Typewriter/keyboard effect
  keystroke(frequency = 750, duration = 40) {
    if (!this.audioContext || this.muted) return;
    this.resumeAudioContext();

    const now = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.frequency.value = frequency;
    osc.type = "square";

    gain.gain.setValueAtTime(this.masterVolume * 0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000);

    osc.start(now);
    osc.stop(now + duration / 1000);
  }

  // Easter egg sound (fun, longer beep)
  easteregg() {
    if (!this.audioContext || this.muted) return;
    this.resumeAudioContext();

    const now = this.audioContext.currentTime;
    const sequence = [
      { freq: 600, duration: 100 },
      { freq: 800, duration: 100 },
      { freq: 600, duration: 100 },
      { freq: 1000, duration: 150 },
    ];

    let time = 0;
    sequence.forEach(({ freq, duration }) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.frequency.value = freq;
      osc.type = "sine";

      const start = now + time / 1000;
      const end = start + duration / 1000;

      gain.gain.setValueAtTime(this.masterVolume, start);
      gain.gain.exponentialRampToValueAtTime(0.01, end);

      osc.start(start);
      osc.stop(end);

      time += duration;
    });
  }
}

export const sfx = new SoundEffects();
