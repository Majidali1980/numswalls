// Web Audio API Sound Generator & Synthesizer for NumsWalls Admin Notifications & Ambient Music

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a luxurious 4-note ascending bell chime for new orders or notifications
 */
export function playChimeSound(volume = 0.6) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Notes: C5 (523.25 Hz), E5 (659.25 Hz), G5 (783.99 Hz), C6 (1046.50 Hz)
  const notes = [523.25, 659.25, 783.99, 1046.50];

  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + index * 0.1);

    const startTime = now + index * 0.1;
    const duration = 0.8;

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume * 0.35, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);
  });
}

/**
 * Play a gentle crisp confirmation ding
 */
export function playSuccessDing(volume = 0.6) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(880, now); // A5
  osc.frequency.exponentialRampToValueAtTime(1760, now + 0.15); // A6

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume * 0.4, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.6);
}

/**
 * Play a resonant workshop notification gong
 */
export function playAlertGong(volume = 0.6) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freqs = [330, 440, 554.37]; // A major triad

  freqs.forEach((freq) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.2);
  });
}

/**
 * Generic notification player that respects chime style preference
 */
export function playNotificationSound(style: 'chime' | 'ding' | 'gong' = 'chime', volume = 0.6) {
  if (style === 'ding') {
    playSuccessDing(volume);
  } else if (style === 'gong') {
    playAlertGong(volume);
  } else {
    playChimeSound(volume);
  }
}

let ambientInterval: any = null;
let isAmbientPlaying = false;

export function isAmbientMusicActive(): boolean {
  return isAmbientPlaying;
}

export function toggleAmbientMusic(shouldPlay?: boolean, volume = 0.15): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;

  const play = shouldPlay !== undefined ? shouldPlay : !isAmbientPlaying;

  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }

  if (!play) {
    isAmbientPlaying = false;
    return false;
  }

  isAmbientPlaying = true;

  // Gentle meditative chords (F major 7, D minor 9, C major 7, G sus)
  const chordSets = [
    [349.23, 440.0, 523.25, 659.25], // Fmaj7
    [293.66, 349.23, 440.0, 523.25], // Dm7
    [261.63, 329.63, 392.0, 493.88], // Cmaj7
    [392.0, 440.0, 523.25, 587.33], // Gsus
  ];

  let chordIndex = 0;

  const playChord = () => {
    if (!isAmbientPlaying || !audioCtx) return;
    const now = audioCtx.currentTime;
    const chord = chordSets[chordIndex % chordSets.length];
    chordIndex++;

    chord.forEach((freq, idx) => {
      const osc = audioCtx!.createOscillator();
      const gain = audioCtx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      const startTime = now + idx * 0.15;
      const duration = 3.6;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(volume * 0.18, startTime + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx!.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  };

  playChord();
  ambientInterval = setInterval(playChord, 3800);

  return true;
}
