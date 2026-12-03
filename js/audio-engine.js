class AudioEngine {
  constructor() {
    this.ctx = null;
    this.active = new Set();
    this.muted = false;
    this.volume = .35;
    this.master = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : this.volume;
        this.master.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.master?.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);
    return this.muted;
  }

  tone(freq, type = "sine", duration = 0.16, vol = 0.14, delay = 0) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.master);
      this.active.add(osc);
      osc.onended=()=>{this.active.delete(osc);osc.disconnect();gain.disconnect();};
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {}
  }

  stopAll() {
    for(const osc of this.active){try{osc.stop();}catch{}}
    this.active.clear();
  }

  playTap(step) {
    const base = 240 + step * 95;
    this.tone(base, "triangle", 0.14, 0.16, 0);
    this.tone(base * 1.5, "sine", 0.1, 0.08, 0.03);
  }

  playMemeSound(soundKey) {
    if (this.muted) return;
    switch (soundKey) {
      case "rick": {
        // Never Gonna Give You Up chorus hook
        const notes = [
          [349.23, 0.14, 0.00], // F4
          [392.00, 0.14, 0.15], // G4
          [466.16, 0.14, 0.30], // Bb4
          [392.00, 0.14, 0.45], // G4
          [587.33, 0.28, 0.62], // D5
          [587.33, 0.28, 0.94], // D5
          [523.25, 0.45, 1.26]  // C5
        ];
        notes.forEach(([f, d, t]) => this.tone(f, "square", d, 0.11, t));
        break;
      }
      case "coffin": {
        // Astronomia drop hook
        const notes = [
          [349.23, 0.16, 0.00],
          [349.23, 0.16, 0.18],
          [523.25, 0.16, 0.36],
          [466.16, 0.18, 0.54],
          [415.30, 0.18, 0.74],
          [392.00, 0.18, 0.94],
          [392.00, 0.16, 1.14],
          [466.16, 0.22, 1.32]
        ];
        notes.forEach(([f, d, t]) => this.tone(f, "sawtooth", d, 0.11, t));
        break;
      }
      case "gigachad": {
        this.tone(82.41, "sawtooth", 0.6, 0.22, 0);
        this.tone(164.81, "triangle", 0.5, 0.18, 0.15);
        this.tone(246.94, "sawtooth", 0.55, 0.15, 0.3);
        break;
      }
      case "emotional": {
        this.tone(900, "sawtooth", 0.08, 0.22, 0);
        this.tone(140, "sine", 0.55, 0.28, 0.06);
        this.tone(65, "triangle", 0.65, 0.25, 0.1);
        break;
      }
      case "bonk": {
        this.tone(310, "sine", 0.09, 0.25, 0);
        this.tone(175, "triangle", 0.18, 0.26, 0.03);
        break;
      }
      case "xp": {
        this.tone(622.25, "sine", 0.28, 0.16, 0);
        this.tone(311.13, "triangle", 0.35, 0.18, 0.02);
        this.tone(466.16, "sine", 0.35, 0.14, 0.12);
        break;
      }
      case "nyan":
      case "maxwell": {
        const seq = [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 1046.5];
        seq.forEach((f, i) => this.tone(f, "square", 0.11, 0.09, i * 0.11));
        break;
      }
      case "weide":
      case "jojo": {
        const seq = [392.0, 493.88, 587.33, 523.25, 493.88, 440.0, 392.0];
        seq.forEach((f, i) => this.tone(f, "triangle", 0.15, 0.15, i * 0.14));
        break;
      }
      case "sad": {
        const seq = [440, 415.3, 392, 349.23];
        seq.forEach((f, i) => this.tone(f, "sine", 0.32, 0.13, i * 0.28));
        break;
      }
      case "boing": this.tone(130, "triangle", .4, .2); this.tone(460, "sine", .2, .1, .1); break;
      case "zap": this.tone(1600, "sawtooth", .07, .12); this.tone(160, "triangle", .2, .15, .06); break;
      case "cosmic": [220, 330, 440, 660].forEach((f,i) => this.tone(f, "sine", .7, .08, i*.14)); break;
      case "drama": [196, 233, 277].forEach(f => this.tone(f, "sawtooth", .6, .07)); break;
      case "sip": this.tone(1200, "sine", .06, .08); this.tone(900, "sine", .08, .07, .08); break;
      case "blip": this.tone(740, "square", .08, .08); break;
      case "pop": this.tone(420, "sine", .08, .2); break;
      case "tick": this.tone(1800, "triangle", .04, .1); break;
      default: {
        // Fanfare / Coin / Chime
        const seq = [523.25, 659.25, 783.99, 1046.5];
        seq.forEach((f, i) => this.tone(f, "triangle", 0.25, 0.15, i * 0.09));
      }
    }
  }
}

export const audio = new AudioEngine();
