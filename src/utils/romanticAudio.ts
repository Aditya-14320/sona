/**
 * A gentle, dreamy synthesized piano / music-box engine using the Web Audio API.
 * Used seamlessly as a fallback when no custom MP3 is placed at
 * public/media/music/our-song.mp3 so the music controls always work beautifully.
 */

const CHORD_PROGRESSION = [
  // Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (warm, cinematic, tender)
  { bass: 174.61, notes: [261.63, 329.63, 392.0, 440.0, 523.25] },
  { bass: 164.81, notes: [246.94, 293.66, 392.0, 493.88, 587.33] },
  { bass: 146.83, notes: [220.0, 261.63, 349.23, 440.0, 523.25] },
  { bass: 130.81, notes: [196.0, 246.94, 329.63, 392.0, 493.88] },
];

export class RomanticSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private chordIndex = 0;
  private step = 0;
  private playing = false;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    return { ctx: this.ctx, master: this.masterGain! };
  }

  private playTone(freq: number, startOffset: number, duration: number, volume: number, type: OscillatorType = 'sine') {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + startOffset;

    const osc = this.ctx.createOscillator();
    const oscSoft = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle harmonic warmth
    oscSoft.type = 'triangle';
    oscSoft.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + duration);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.08;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(volume, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscSoft.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    oscSoft.start(now);
    osc.stop(now + duration + 0.08);
    oscSoft.stop(now + duration + 0.08);
  }

  private tick() {
    if (!this.playing) return;
    const chord = CHORD_PROGRESSION[this.chordIndex % CHORD_PROGRESSION.length];

    if (this.step === 0) {
      // Soft sustained bass pad note
      this.playTone(chord.bass, 0, 3.8, 0.22, 'sine');
      this.playTone(chord.bass * 1.5, 0.12, 3.2, 0.1, 'sine');
    }

    // Delicate arpeggiated music-box melody
    const pattern = [0, 1, 2, 4, 3, 2, 1, 2];
    const noteFreq = chord.notes[pattern[this.step % pattern.length]];
    const velocity = this.step % 4 === 0 ? 0.16 : 0.11;
    this.playTone(noteFreq, 0, 2.1, velocity, 'sine');

    // Occasional high sparkle note
    if (this.step === 3 || this.step === 6) {
      this.playTone(noteFreq * 2, 0.04, 1.8, 0.035, 'sine');
    }

    this.step += 1;
    if (this.step >= 8) {
      this.step = 0;
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
    }
  }

  public async start() {
    const { ctx, master } = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.playing) return;
    this.playing = true;

    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.001), ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.1);

    this.tick();
    this.timer = window.setInterval(() => this.tick(), 560);
  }

  public pause() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.4);
    }
  }

  public isPlaying() {
    return this.playing;
  }

  public destroy() {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
