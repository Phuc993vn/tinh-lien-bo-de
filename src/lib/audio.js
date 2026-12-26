// Âm thanh Web Audio: tiếng mõ dùng mẫu thật (public/audio/mo.mp3 – CC0 freesound #607215 "Mokugyo.wav"),
// chuông/mưa/suối tổng hợp bằng API; các bài nhạc thiền dài phát từ file trong public/audio (xem AMBIENCE_FILES).
let ctx = null;
let master = null;
let noiseBuf = null;

// ---------- Mẫu âm thật: fetch → decodeAudioData → cache ----------
const sampleCache = new Map();
const sampleLoads = new Map();

/** Nạp và giải mã mẫu `public/audio/<name>`; cache theo tên, các lời gọi cùng lúc dùng chung một promise. */
export function ensureSample(name) {
  if (sampleCache.has(name)) return Promise.resolve(sampleCache.get(name));
  if (sampleLoads.has(name)) return sampleLoads.get(name);
  const p = fetch(`${import.meta.env.BASE_URL}audio/${name}`)
    .then((r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return r.arrayBuffer();
    })
    .then((ab) => {
      const c = audioCtx();
      if (!c) throw new Error('no audio context');
      return c.decodeAudioData(ab);
    })
    .then((buf) => {
      sampleCache.set(name, buf);
      sampleLoads.delete(name);
      return buf;
    })
    .catch((e) => {
      sampleLoads.delete(name);
      throw e;
    });
  sampleLoads.set(name, p);
  return p;
}

/** Phát một mẫu đã decode đúng một lần. */
function playSample(buf, vol = 1) {
  const c = audioCtx();
  if (!c) return;
  const s = c.createBufferSource();
  s.buffer = buf;
  const g = c.createGain();
  g.gain.value = vol;
  s.connect(g);
  g.connect(master);
  s.start();
}

export function audioCtx() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    // nạp sẵn mẫu mõ để lần gõ đầu tiên phát tức thì (file 17KB nên không ảnh hưởng khởi động)
    ensureSample('mo.mp3').catch(() => {});
    // Trình duyệt chỉ cho phát âm sau thao tác chạm đầu tiên
    window.addEventListener(
      'pointerdown',
      () => {
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      },
      { passive: true }
    );
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** Tiếng mõ gỗ "cọc" – mẫu thật (CC0 freesound #607215); nếu không nạp được file thì tổng hợp như cũ. */
export function playMokugyo(vol = 1) {
  const c = audioCtx();
  if (!c) return;
  ensureSample('mo.mp3')
    .then((buf) => playSample(buf, 0.9 * vol))
    .catch(() => playMokugyoSynth(vol));
}

/** Bản tổng hợp thay thế khi file mẫu chưa tải/xài được. */
function playMokugyoSynth(vol = 1) {
  const c = audioCtx();
  if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(780, t);
  o.frequency.exponentialRampToValueAtTime(300, t + 0.07);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.75 * vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + 0.2);

  const o2 = c.createOscillator();
  o2.type = 'triangle';
  o2.frequency.setValueAtTime(1900, t);
  o2.frequency.exponentialRampToValueAtTime(680, t + 0.022);
  const g2 = c.createGain();
  g2.gain.setValueAtTime(0.2 * vol, t);
  g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
  o2.connect(g2).connect(master);
  o2.start(t);
  o2.stop(t + 0.05);
}

/** Tiếng chuông chùa/bát âm: dãy bậc hài không điều hòa, vang dài. */
export function playBell(vol = 0.6, base = 440) {
  const c = audioCtx();
  if (!c) return;
  const t = c.currentTime;
  const partials = [
    [1, 1, 6.5],
    [2.01, 0.5, 4.4],
    [2.62, 0.26, 3.3],
    [3.42, 0.16, 2.6],
    [4.91, 0.09, 2.0],
  ];
  partials.forEach(([ratio, g0, decay], i) => {
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.value = base * ratio * (1 + (i % 2 ? 0.0016 : -0.0016));
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(g0 * vol, 0.0002), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + decay + 0.05);
  });
}

function getNoise(c) {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  return s;
}

/** Tiếng chổi quét nhẹ qua nền gạch. */
export function playSwish(vol = 1) {
  const c = audioCtx();
  if (!c) return;
  if (!noiseBuf) getNoise(c);
  const t = c.currentTime;
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(700, t);
  bp.frequency.exponentialRampToValueAtTime(2400, t + 0.1);
  bp.Q.value = 0.8;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.07 * vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  s.connect(bp);
  bp.connect(g);
  g.connect(master);
  s.start(t, Math.random());
  s.stop(t + 0.18);
}

// ---------- Các nền âm ----------
function makeRain(c, out) {
  const n = getNoise(c);
  const hp = c.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 520;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 3000;
  const g = c.createGain();
  g.gain.value = 0.085;
  n.connect(hp);
  hp.connect(lp);
  lp.connect(g);
  g.connect(out);
  n.start();

  const rumble = getNoise(c);
  const rlp = c.createBiquadFilter();
  rlp.type = 'lowpass';
  rlp.frequency.value = 260;
  const rg = c.createGain();
  rg.gain.value = 0.05;
  rumble.connect(rlp);
  rlp.connect(rg);
  rg.connect(out);
  rumble.start();

  const droplet = () => {
    const t = c.currentTime;
    const s = c.createBufferSource();
    s.buffer = noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1800 + Math.random() * 3600;
    bp.Q.value = 16;
    const dg = c.createGain();
    dg.gain.setValueAtTime(0.085, t);
    dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    s.connect(bp);
    bp.connect(dg);
    dg.connect(out);
    s.start(t, Math.random());
    s.stop(t + 0.07);
  };
  const timer = setInterval(() => {
    if (Math.random() < 0.75) droplet();
  }, 130);
  return () => {
    clearInterval(timer);
    n.stop();
    rumble.stop();
  };
}

function makeStream(c, out) {
  const n = getNoise(c);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1100;
  bp.Q.value = 0.9;
  const pk = c.createBiquadFilter();
  pk.type = 'peaking';
  pk.frequency.value = 2600;
  pk.Q.value = 2;
  pk.gain.value = 7;
  const g = c.createGain();
  g.gain.value = 0.13;
  n.connect(bp);
  bp.connect(pk);
  pk.connect(g);
  g.connect(out);
  n.start();

  const lfos = [];
  [
    [0.21, 420],
    [0.57, 240],
  ].forEach(([f, depth]) => {
    const o = c.createOscillator();
    o.frequency.value = f;
    const lg = c.createGain();
    lg.gain.value = depth;
    o.connect(lg);
    lg.connect(bp.frequency);
    o.start();
    lfos.push(o);
  });

  const bubble = () => {
    const t = c.currentTime;
    const f = 700 + Math.random() * 1100;
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.045);
    const bg = c.createGain();
    bg.gain.setValueAtTime(0.03, t);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    o.connect(bg);
    bg.connect(out);
    o.start(t);
    o.stop(t + 0.09);
  };
  const timer = setInterval(() => {
    if (Math.random() < 0.4) bubble();
  }, 250);
  return () => {
    clearInterval(timer);
    lfos.forEach((o) => o.stop());
    n.stop();
  };
}

const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

/** Chuông thiền thưa: một tiếng chuông mềm mỗi 7–11 giây. */
function makeBells(c, out) {
  let alive = true;
  let handle = 0;
  const loop = () => {
    if (!alive) return;
    const f = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    playInto(c, out, f, 0.2);
    handle = setTimeout(loop, 7000 + Math.random() * 4000);
  };
  handle = setTimeout(loop, 500);
  return () => {
    alive = false;
    clearTimeout(handle);
  };
}

function playInto(c, dest, base, vol, decayScale = 1) {
  const t = c.currentTime;
  [
    [1, 1, 6.5],
    [2.01, 0.5, 4.4],
    [2.62, 0.26, 3.3],
    [3.42, 0.16, 2.6],
  ].forEach(([ratio, g0, decay], i) => {
    const o = c.createOscillator();
    o.type = 'sine';
    o.frequency.value = base * ratio * (1 + (i % 2 ? 0.0016 : -0.0016));
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(g0 * vol, 0.0002), t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay * decayScale);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + decay * decayScale + 0.05);
  });
}

const CHORDS = [
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 392.0], // G
  [164.81, 196.0, 246.94, 329.63], // Em7
];

/** Nhạc thiền: hợp âm đệm mềm chuyển chậm, thỉnh thoảng một tiếng chuông. */
function makeZen(c, out, opts = {}) {
  let alive = true;
  let idx = 0;
  let handle = 0;
  const period = opts.period ?? 10000;
  const chord = () => {
    if (!alive) return;
    const notes = CHORDS[idx % CHORDS.length];
    idx++;
    const t = c.currentTime;
    notes.forEach((f, i) => {
      [-4, 4].forEach((det) => {
        const o = c.createOscillator();
        o.type = i === 0 ? 'triangle' : 'sine';
        o.frequency.value = f;
        o.detune.value = det;
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1300;
        const g = c.createGain();
        const peak = i === 0 ? 0.05 : 0.034;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + period * 0.45);
        g.gain.linearRampToValueAtTime(0.0001, t + period * 1.05);
        o.connect(lp);
        lp.connect(g);
        g.connect(out);
        o.start(t);
        o.stop(t + period * 1.1);
      });
    });
    playInto(c, out, PENTATONIC[(idx * 2) % PENTATONIC.length] * 2, 0.08, 1.4);
    handle = setTimeout(chord, period);
  };
  chord();
  return () => {
    alive = false;
    clearTimeout(handle);
  };
}

const BUILDERS = { rain: makeRain, stream: makeStream, bell: makeBells, zen: makeZen };
const active = new Map();

// ---------- Nhạc thiền phát từ file ----------
/** id trùng SOUND_LIBRARY (n2/data.js) → { file, gain }: tên file trong public/audio và âm lượng nền. */
export const AMBIENCE_FILES = {};

/** Bài nhạc dài: decode rồi lặp vô hạn; fade vào/ra đã do setAmbience xử qua gain ngoài. */
function makeFile(c, out, opts = {}) {
  let src = null;
  let dead = false;
  ensureSample(opts.file)
    .then((buf) => {
      if (dead) return;
      src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = c.createGain();
      g.gain.value = opts.gain ?? 0.8;
      src.connect(g);
      g.connect(out);
      src.start();
    })
    .catch(() => {
      /* thiếu file → im lặng, phiên thiền vẫn chạy */
    });
  return () => {
    dead = true;
    if (src) {
      try {
        src.stop();
      } catch {
        /* đã dừng */
      }
    }
  };
}

function builderOf(type) {
  if (BUILDERS[type]) return BUILDERS[type];
  const f = AMBIENCE_FILES[type];
  return f ? (c, out) => makeFile(c, out, f) : null;
}

/**
 * Đặt danh sách nền âm đang phát, ví dụ setAmbience(['rain','bell']) hoặc ['zen'].
 * type: 'bell' | 'stream' | 'rain' | 'zen' | id bài nhạc trong AMBIENCE_FILES
 */
export function setAmbience(types, opts = {}) {
  const c = audioCtx();
  if (!c) return;
  for (const [type, h] of active) {
    if (!types.includes(type)) {
      active.delete(type);
      const t = c.currentTime;
      h.gain.gain.cancelScheduledValues(t);
      h.gain.gain.setValueAtTime(h.gain.gain.value, t);
      h.gain.gain.linearRampToValueAtTime(0.0001, t + 0.8);
      setTimeout(() => h.stop(), 900);
    }
  }
  for (const type of types) {
    if (active.has(type)) continue;
    const b = builderOf(type);
    if (!b) continue;
    const gain = c.createGain();
    gain.gain.value = 0.0001;
    gain.connect(master);
    const t = c.currentTime;
    gain.gain.linearRampToValueAtTime(1, t + 1.6);
    const stop = b(c, gain, type === 'zen' ? opts : {});
    active.set(type, { gain, stop });
  }
}
