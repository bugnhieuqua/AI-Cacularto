export class SoundService {
  private ctx: AudioContext | null = null;
  private thinkingInterval: number | null = null;
  private sirenOscillator: OscillatorNode | null = null;
  private sirenLfo: OscillatorNode | null = null;
  private sirenGain: GainNode | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playClick() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playPop() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  startThinking() {
    this.init();
    if (!this.ctx) return;
    this.stopThinking();
    this.thinkingInterval = window.setInterval(() => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(Math.random() * 800 + 200, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    }, 150);
  }

  stopThinking() {
    if (this.thinkingInterval) {
      clearInterval(this.thinkingInterval);
      this.thinkingInterval = null;
    }
  }

  playTada() {
    this.init();
    if (!this.ctx) return;
    const freqs = [400, 500, 600]; // C, E, G roughly
    freqs.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + i * 0.1);
      gain.gain.setValueAtTime(0, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + i * 0.1 + 1.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.1);
      osc.stop(this.ctx.currentTime + i * 0.1 + 1.5);
    });
  }

  playError() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(80, this.ctx.currentTime + 0.5);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  startSiren() {
    this.init();
    if (!this.ctx) return;
    this.stopSiren();
    
    this.sirenOscillator = this.ctx.createOscillator();
    this.sirenGain = this.ctx.createGain();
    this.sirenLfo = this.ctx.createOscillator();
    
    this.sirenOscillator.type = 'square';
    
    // Modulate frequency for siren effect
    this.sirenLfo.type = 'sine';
    this.sirenLfo.frequency.value = 3; // 3 Hz
    
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 300; // Frequency variation
    
    this.sirenOscillator.frequency.value = 700; // Base frequency
    
    this.sirenLfo.connect(lfoGain);
    lfoGain.connect(this.sirenOscillator.frequency);
    
    this.sirenGain.gain.value = 0.05; // Keep it somewhat quiet so it's not too annoying
    
    this.sirenOscillator.connect(this.sirenGain);
    this.sirenGain.connect(this.ctx.destination);
    
    this.sirenOscillator.start();
    this.sirenLfo.start();
  }

  stopSiren() {
    if (this.sirenOscillator) {
      try {
        this.sirenOscillator.stop();
      } catch (e) {}
      this.sirenOscillator = null;
    }
    if (this.sirenLfo) {
      try {
        this.sirenLfo.stop();
      } catch (e) {}
      this.sirenLfo = null;
    }
  }
}

export const soundService = new SoundService();
