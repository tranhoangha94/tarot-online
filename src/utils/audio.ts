// Synthesized Web Audio API harmonic soundscape & tarot chimes

class MysticAudioEngine {
  private ctx: AudioContext | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleAmbient(enable?: boolean): boolean {
    const target = enable ?? !this.isPlaying;
    if (target) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    return this.isPlaying;
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, ctx.currentTime);

    // 432 Hz & 648 Hz fifth harmonic pad
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(216, ctx.currentTime);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(324, ctx.currentTime);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.25, ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start();
    osc2.start();

    this.droneOsc1 = osc1;
    this.droneOsc2 = osc2;
    this.droneGain = masterGain;
    this.isPlaying = true;
  }

  public stopAmbient(): void {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    if (this.droneGain) {
      this.droneGain.gain.cancelScheduledValues(now);
      this.droneGain.gain.setValueAtTime(Math.max(this.droneGain.gain.value, 0.001), now);
      this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
    const o1 = this.droneOsc1;
    const o2 = this.droneOsc2;
    setTimeout(() => {
      try {
        o1?.stop();
        o2?.stop();
      } catch {
        // already stopped
      }
    }, 550);
    this.droneOsc1 = null;
    this.droneOsc2 = null;
    this.droneGain = null;
    this.isPlaying = false;
  }

  public playFlipChime(slotIndex = 0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const baseFreqs = [528, 660, 792];
    const freq = baseFreqs[slotIndex % baseFreqs.length];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.35);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.7);
  }

  public playShuffleSweep(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [396, 440, 528, 660];
    notes.forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.04, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.35);
    });
  }
}

export const mysticAudio = new MysticAudioEngine();
