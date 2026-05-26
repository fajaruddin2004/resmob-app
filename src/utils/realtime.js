// Real-time synchronization utility using BroadcastChannel and Web Audio API
// Perfect for high-fidelity frontend demonstrations without a backend server

const CHANNEL_NAME = "patron_sultra_realtime";
let channel = null;

// Initialize channel
export const getRealtimeChannel = () => {
  if (!channel && typeof window !== "undefined") {
    channel = new BroadcastChannel(CHANNEL_NAME);
  }
  return channel;
};

// Broadcast an event (e.g. New Report submitted by a Polres)
export const broadcastEvent = (type, payload) => {
  const ch = getRealtimeChannel();
  if (ch) {
    ch.postMessage({ type, payload, timestamp: Date.now() });
    console.log(`[Broadcast] Event sent: ${type}`, payload);
  }
};

// Tactical Synthesizer Sound Generator (Web Audio API)
// Generates a futuristic, high-tech alert signal that sounds like an intelligence room ping
export const playTacticalAlertSound = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();
    
    // Tone 1: High alert sweep (sawtooth filtered)
    const osc1 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain1 = audioCtx.createGain();
    
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(660, audioCtx.currentTime); // E5
    osc1.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.15); // E6
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, audioCtx.currentTime);
    filter.Q.setValueAtTime(8, audioCtx.currentTime);

    gain1.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
    
    osc1.connect(filter);
    filter.connect(gain1);
    gain1.connect(audioCtx.destination);
    
    osc1.start();
    osc1.stop(audioCtx.currentTime + 0.4);

    // Tone 2: Overlapping laser pitch pulse (occurs 120ms later)
    setTimeout(() => {
      if (audioCtx.state === 'closed') return;
      
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(880, audioCtx.currentTime); // A5
      osc2.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.2); // A4
      
      gain2.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      
      osc2.start();
      osc2.stop(audioCtx.currentTime + 0.35);
    }, 120);

  } catch (e) {
    console.warn("Audio Context blocked by browser autoplay policy or not supported", e);
  }
};
export const playSuccessBeep = () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime); // C6
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {}
};
