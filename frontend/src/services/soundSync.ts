class SoundSyncManager {
  private ctx: AudioContext | null = null;
  private isEnabled: boolean = false;

  constructor() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("neuraforge_sound_enabled");
      // Default to off so we do not autoplay abruptly, but let users opt-in
      this.isEnabled = stored === "true";
    }
  }

  toggleSound(enabled: boolean) {
    this.isEnabled = enabled;
    localStorage.setItem("neuraforge_sound_enabled", enabled ? "true" : "false");
    if (enabled) {
      // Play a clean feedback tone on toggle
      this.playBeep(523.25, "sine", 0.15, 0.05); // C5
      setTimeout(() => {
        this.playBeep(659.25, "sine", 0.2, 0.03); // E5
      }, 100);
    }
  }

  isSoundEnabled() {
    return this.isEnabled;
  }

  initContext() {
    if (!this.ctx && typeof window !== "undefined") {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playBeep(frequency: number, type: OscillatorType = "sine", duration: number = 0.1, gainValue: number = 0.05) {
    if (!this.isEnabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);

      gainNode.gain.setValueAtTime(gainValue, this.ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("AudioContext playback blocked or failed:", e);
    }
  }

  playSuccess() {
    if (!this.isEnabled) return;
    try {
      this.playBeep(523.25, "triangle", 0.15, 0.05); // C5
      setTimeout(() => {
        this.playBeep(659.25, "sine", 0.2, 0.03); // E5
        setTimeout(() => {
          this.playBeep(783.99, "sine", 0.3, 0.025); // G5
        }, 80);
      }, 100);
    } catch {}
  }

  playAgentTransition(index: number) {
    if (!this.isEnabled) return;
    const baseFreq = 300 + (index * 60); // increment frequency based on pipeline depth
    this.playBeep(baseFreq, "sine", 0.08, 0.03);
    setTimeout(() => {
      this.playBeep(baseFreq * 1.5, "sine", 0.04, 0.015);
    }, 45);
  }

  playError() {
    if (!this.isEnabled) return;
    this.playBeep(220, "sawtooth", 0.25, 0.04);
    setTimeout(() => {
      this.playBeep(180, "sawtooth", 0.3, 0.04);
    }, 150);
  }
}

export const soundSync = new SoundSyncManager();
