const Sfx = (() => {
  let ac, out, pot, on = true, bus, veil, song = '', pos = 0, next = 0, tense = 0, low = 1;
  function wake() {
    if (!on) return null;
    try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .6; const cap = ac.createDynamicsCompressor(); cap.threshold.value = -14; cap.ratio.value = 8; cap.attack.value = .003; out.connect(cap).connect(ac.destination); bus = ac.createGain(); veil = ac.createBiquadFilter(); veil.type = 'lowpass'; veil.frequency.value = 9000; bus.gain.value = .55; bus.connect(veil).connect(out); setInterval(band, 90); mix() } if (ac.state === 'suspended') ac.resume() } catch { ac = null } return ac;
  }
  const tone = (f, at, len, type = 'square', vol = .5, to = f) => { const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02) };
  let noise; const hiss = () => noise ||= (() => { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b })();
  const thud = (at, len, freq, vol) => { const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss(); f.type = 'lowpass'; f.frequency.value = freq * 1.6; vol *= 1.6; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * .2); s.stop(t + len) };
  const S = {
    tap: () => tone(620, 0, .06, 'square', .25, 820),
    bell: () => { tone(1320, 0, .5, 'sine', .5); tone(1760, .13, .6, 'sine', .4) },
    order: () => { tone(660, 0, .08); tone(880, .08, .12) },
    ready: () => { tone(1568, 0, .12, 'triangle', .7); tone(2093, .1, .35, 'triangle', .6) },
    coin: () => { tone(988, 0, .07, 'square', .4); tone(1319, .07, .28, 'square', .4) },
    tip: () => tone(1319, 0, .1, 'square', .16, 1500),
    no: () => { tone(330, 0, .14, 'square', .4); tone(247, .13, .24, 'square', .4) },
    burst: () => { thud(0, .5, 900, 1.4); tone(196, 0, .5, 'sawtooth', .5, 65); tone(880, .02, .2, 'square', .3, 220) },
    step: () => thud(0, .09, 260, 1.2),
    hit: () => { thud(0, .16, 1800, .9); tone(420, 0, .16, 'square', .4, 120) },
    miss: () => { tone(440, 0, .16, 'triangle', .6, 392); tone(330, .16, .32, 'triangle', .6, 220) },
    close: () => { thud(0, .7, 500, 1.6); [392, 330, 262, 196].forEach((f, i) => tone(f, .15 + i * .17, .24, 'square', .35)) },
    pick: () => { tone(740, 0, .05, 'triangle', .6); tone(1109, .05, .09, 'triangle', .5) },
    tab: () => tone(494, 0, .07, 'triangle', .7, 587),
    go: () => { tone(587, 0, .07, 'square', .3); tone(880, .07, .14, 'square', .3) },
    open: () => { tone(523, 0, .08, 'triangle', .6); tone(784, .07, .14, 'triangle', .6) },
    shut: () => { tone(784, 0, .07, 'triangle', .5); tone(523, .06, .12, 'triangle', .5) },
    ok: () => [784, 988, 1175].forEach((f, i) => tone(f, i * .07, .14, 'triangle', .6)),
    dull: () => tone(180, 0, .09, 'square', .3, 140),
    start: () => [523, 523, 784, 1047].forEach((f, i) => tone(f, [0, .11, .22, .36][i], .16, 'square', .3)),
    print: () => { for (let i = 0; i < 9; i++) thud(i * .075, .045, 2600, .5); thud(.74, .12, 4200, .9) },
    record: () => [784, 784, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, [0, .1, .2, .32, .46, .6][i], i === 5 ? .5 : .15, 'square', .32)),
    walk: () => { thud(0, .05, 700, .5); thud(.14, .05, 600, .4); thud(.28, .05, 700, .4) },
    grab: () => { tone(2100, 0, .1, 'sine', .4); tone(2800, .03, .16, 'sine', .3); thud(0, .05, 1500, .5) },
    plate: () => { thud(0, .07, 1100, .8); tone(1900, .02, .16, 'sine', .3) },
    munch: () => [0, .16, .32].forEach(a => thud(a, .07, 1300, .6)),
    hey: () => { tone(880, 0, .09, 'triangle', .6, 1175); tone(880, .14, .16, 'triangle', .6, 1397) },
    flirt: () => [1047, 1319, 1175, 1568].forEach((f, i) => tone(f, i * .08, .13, 'sine', .5)),
    door: () => { tone(1175, 0, .2, 'sine', .3); tone(880, .1, .3, 'sine', .25) },
    huff: () => { tone(294, 0, .1, 'square', .28); tone(277, .13, .16, 'square', .28) },
    glare: () => tone(140, 0, .4, 'sawtooth', .4, 98),
    danger: () => { tone(147, 0, .22, 'sawtooth', .5, 110); tone(156, .24, .34, 'sawtooth', .5, 104) },
    sulk: () => { tone(392, 0, .18, 'triangle', .6, 330); tone(311, .2, .36, 'triangle', .6, 233) },
    calm: () => { tone(392, 0, .14, 'triangle', .6); tone(523, .13, .26, 'triangle', .6) },
    tick: () => tone(1200, 0, .04, 'square', .28),
    eye: () => { tone(988, 0, .08, 'sine', .6); tone(1480, .1, .18, 'sine', .5) },
    snack: () => { S.munch(); tone(880, .46, .16, 'triangle', .6) },
    praise: () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, i * .05, .16, 'sine', .45)),
    pat: () => [0, .17, .34].forEach(a => thud(a, .14, 520, .9)),
    excuse: () => [440, 523, 415, 554, 466].forEach((f, i) => tone(f, i * .07, .06, 'square', .25)),
    hug: () => [392, 494, 587, 784].forEach((f, i) => tone(f, i * .1, .45, 'sine', .5)),
    go0: () => { tone(110, 0, .7, 'sawtooth', .5, 82); tone(116, .05, .7, 'sawtooth', .35, 87) },
    go1: () => { S.print(); tone(988, .85, .07, 'square', .35); tone(1319, .92, .22, 'square', .35) },
    go2: () => { thud(0, .12, 500, 1); S.hug() },
    go3: () => { S.hit(); thud(.18, .14, 1600, .9); thud(.34, .16, 1500, .9) },
    go4: () => { S.bell(); thud(.45, .3, 420, 1.3) },
    go5: () => { tone(784, 0, .3, 'sine', .6); tone(784, .4, .3, 'sine', .6); tone(523, .8, .5, 'sine', .6) },
    go6: () => { thud(0, .22, 380, 1); thud(.26, .1, 900, 1); tone(262, .32, .2, 'triangle', .6) },
    done: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * .1, .3, 'square', .32))
  };
  const LEAD = [72, 0, 76, 0, 81, 0, 79, 76, 79, 0, 0, 76, 0, 74, 71, 0, 72, 0, 74, 0, 77, 0, 76, 74, 74, 0, 0, 71, 0, 0, 67, 0, 76, 0, 79, 0, 84, 0, 83, 79, 81, 0, 0, 76, 0, 72, 0, 0, 77, 76, 74, 0, 72, 0, 74, 0, 71, 0, 74, 0, 79, 0, 0, 0, 81, 0, 81, 79, 0, 77, 0, 76, 79, 0, 0, 76, 0, 0, 71, 0, 77, 0, 77, 76, 0, 74, 0, 72, 74, 0, 71, 0, 67, 0, 0, 0, 72, 0, 77, 0, 81, 0, 84, 0, 83, 0, 79, 0, 76, 0, 0, 0, 74, 0, 77, 0, 76, 0, 74, 71, 72, 0, 0, 0, 0, 0, 0, 0];
  const F = [41, 57, 60, 64], E = [40, 55, 59, 62], D = [38, 53, 57, 60], G7 = [43, 53, 59, 62], C = [36, 52, 55, 59], A = [45, 55, 60, 64], CHORD = [F, E, D, G7, C, A, D, G7, F, E, D, G7, F, E, D, C];
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  function note(n, t, len, type, vol) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = hz(n); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(bus); o.start(t); o.stop(t + len + .02) }
  function brush(t, vol) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss(); f.type = 'highpass'; f.frequency.value = 6500; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + .05); s.connect(f).connect(g).connect(bus); s.start(t, Math.random() * .8); s.stop(t + .06) }
  function band() {
    if (!on || !song || !ac || ac.state !== 'running') return; const play = song === 'play', beat = 30 / (play ? 122 + tense * 9 : 92); if (next < ac.currentTime) next = ac.currentTime + .06;
    while (next < ac.currentTime + .3) {
      const i = pos % 8, c = CHORD[pos >> 3], m = LEAD[pos], t = next + (i % 2 ? beat * .22 : 0);
      if (m) note(m, t, beat * 1.7, play ? 'square' : 'triangle', play ? .13 : .34);
      if (i === 0 || i === 4) note(c[0] + (i ? 7 : 0), t, beat * 2.4, 'triangle', .5);
      if (play ? i % 4 === 2 : i === 2 || i === 5) for (const n of c.slice(1)) note(n, t, beat * 1.3, 'triangle', .14);
      if (play) brush(t, i % 4 === 2 ? .22 : .08);
      next += beat; pos = (pos + 1) % LEAD.length;
    }
  }
  function mix() { if (!ac) return; const t = ac.currentTime; bus.gain.setTargetAtTime(song ? .55 * low : 0, t, .12); veil.frequency.setTargetAtTime(low < 1 ? 700 : 9000, t, .12) }
  function boil(v) {
    if (!ac || !on) return; if (!pot) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); s.buffer = hiss(); s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 2.5; g.gain.value = 0; l.frequency.value = 7; lg.gain.value = 180; l.connect(lg).connect(f.frequency); s.connect(f).connect(g).connect(out); s.start(); l.start(); pot = g }
    pot.gain.setTargetAtTime(v * .4, ac.currentTime, .15);
  }
  return { wake, tune(n) { if (n !== song) { song = n; pos = 0; tense = 0; low = 1; next = 0 } mix() }, mood(a, b) { tense = a; if (b !== low) { low = b; mix() } }, rest(v) { if (ac && on) v ? ac.suspend() : ac.resume() }, get state() { return { song, pos, tense, low, ac: ac?.state } }, play(n) { if (wake()) try { S[n]() } catch { } }, boil, set on(v) { on = v; if (!v && ac) { boilOff(); ac.suspend() } else if (v && ac) wake() }, get on() { return on } };
  function boilOff() { if (pot) pot.gain.value = 0 }
})();
