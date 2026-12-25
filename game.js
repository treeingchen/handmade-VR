// 地鐵站 3D 場景。main.js 透過 window.Station 控制。
window.Station = null;
if (window.THREE) try {
  const T = THREE, $ = i => document.getElementById(i);
  const lam = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: c }, o));
  const glowMat = c => new T.MeshBasicMaterial({ color: c });
  const mesh = (g, m, x, y, z, p) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
  const box = (w, h, d, m, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z, p);
  const tex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const halo = tex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#fff'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const glow = (c, s, x, y, z, p, op = 1) => { const o = new T.Sprite(new T.SpriteMaterial({ map: halo, color: c, blending: T.AdditiveBlending, depthWrite: false, transparent: true, opacity: op })); o.scale.set(s, s, 1); o.position.set(x, y, z); p.add(o); return o; };
  const sign = (txt, w, h, bg, fg, font) => tex(w, h, g => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 3); });
  const FONT = '"Noto Serif TC","Noto Serif CJK TC",serif';

  // ---- 可重複使用的物件（素材站也會用到） ----
  function vending() {
    const g = new T.Group(), body = lam(0x5b7f92), dark = lam(0x1a2229);
    box(1.3, 2.3, .85, body, 0, 1.15, 0, g); box(1.38, .1, .92, dark, 0, .05, 0, g); box(1.38, .12, .92, dark, 0, 2.3, 0, g);
    mesh(new T.PlaneGeometry(1.1, .3), new T.MeshBasicMaterial({ map: sign('自動販賣', 256, 72, '#0b2a36', '#5ff0ff', '900 46px ' + FONT) }), 0, 2.05, .432, g);
    const front = tex(256, 400, c => { c.fillStyle = '#0d5f74'; c.fillRect(0, 0, 256, 400); for (let r = 0; r < 5; r++) { c.fillStyle = '#7ff4ff'; c.fillRect(8, r * 80 + 6, 240, 66); for (let i = 0; i < 6; i++) { c.fillStyle = ['#e23bf0', '#ffe100', '#ff7a2b', '#0a6b8f', '#fff', '#12a5d1'][(i * 5 + r * 3) % 6]; c.fillRect(18 + i * 39, r * 80 + 20, 24, 50); } } });
    mesh(new T.PlaneGeometry(.78, 1.36), new T.MeshBasicMaterial({ map: front }), -.14, 1.18, .432, g);
    box(.18, .5, .04, dark, .46, 1.3, .43, g); box(.7, .2, .05, dark, -.14, .3, .43, g);
    box(.1, .06, .05, glowMat(0xffe100), .46, 1.42, .45, g);
    return g;
  }
  function lamp() {
    const g = new T.Group(), m = lam(0x4a6f82);
    mesh(new T.CylinderGeometry(.07, .1, 3, 8), m, 0, 1.5, 0, g); mesh(new T.CylinderGeometry(.22, .26, .2, 8), m, 0, .1, 0, g);
    box(.62, .62, .62, lam(0x3b8fae, { emissive: 0x1c6f92 }), 0, 3.2, 0, g); box(.7, .06, .7, m, 0, 3.54, 0, g); box(.7, .06, .7, m, 0, 2.86, 0, g);
    const L = new T.MeshBasicMaterial({ map: sign('L', 64, 64, '#2f9fc4', '#073445', '900 46px sans-serif') }); mesh(new T.PlaneGeometry(.5, .5), L, 0, 3.2, .315, g);
    return g;
  }
  function pallet() { const g = new T.Group(), m = lam(0x7a4a2c); for (let i = 0; i < 6; i++) box(.2, 1.7, .05, m, i * .29 - .72, .85, 0, g); box(1.75, .14, .09, m, 0, .3, -.06, g); box(1.75, .14, .09, m, 0, 1.4, -.06, g); return g; }
  function drone() {
    const g = new T.Group(), shell = new T.MeshPhongMaterial({ color: 0x8fa3b8, flatShading: true, shininess: 80 }), dk = lam(0x2b333d);
    const c = mesh(new T.IcosahedronGeometry(.36, 1), shell, 0, 0, 0, g); c.scale.set(1.1, .85, 1);
    mesh(new T.TorusGeometry(.4, .045, 6, 16), dk, 0, 0, 0, g).rotation.x = 1.57;
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + .785, p = new T.Group(); p.position.set(Math.cos(a) * .46, 0, Math.sin(a) * .46); g.add(p); box(.1, .3, .1, shell, 0, .06, 0, p).rotation.z = Math.cos(a) * .7; const w = mesh(new T.CylinderGeometry(.22, .22, .02, 12), new T.MeshBasicMaterial({ color: 0xbfe9ff, transparent: true, opacity: .25 }), 0, .24, 0, p); w.name = 'rotor'; const claw = mesh(new T.ConeGeometry(.05, .3, 5), dk, 0, -.24, 0, p); claw.rotation.x = 3.14; }
    g.eye = mesh(new T.SphereGeometry(.12, 12, 10), glowMat(0xff4a2b), 0, -.02, .33, g); glow(0xff4a2b, .8, 0, 0, .42, g, .8);
    return g;
  }
  function hand(side) {
    const g = new T.Group(), or = new T.MeshPhongMaterial({ color: 0xa8481c, shininess: 90, flatShading: true }), wh = new T.MeshPhongMaterial({ color: 0x74828e, shininess: 110, flatShading: true }), dk = new T.MeshPhongMaterial({ color: 0x33383f, flatShading: true });
    mesh(new T.CylinderGeometry(.075, .115, .42, 8), or, 0, -.34, 0, g); mesh(new T.CylinderGeometry(.09, .09, .05, 10), wh, 0, -.13, 0, g); mesh(new T.SphereGeometry(.065, 10, 8), dk, 0, -.09, 0, g);
    box(.2, .2, .075, wh, 0, .03, 0, g); box(.15, .13, .09, or, 0, .02, .005, g);
    for (let i = 0; i < 4; i++) { const f = new T.Group(); f.position.set((i - 1.5) * .052, .13, 0); f.rotation.z = -(i - 1.5) * .1; f.rotation.x = side < 0 ? -.12 : -.7; g.add(f); box(.04, .1, .045, wh, 0, .05, 0, f); mesh(new T.SphereGeometry(.024, 6, 6), dk, 0, .105, 0, f); const t = new T.Group(); t.position.y = .108; t.rotation.x = side < 0 ? -.25 : -.95; f.add(t); box(.034, .085, .038, wh, 0, .045, 0, t); }
    const th = new T.Group(); th.position.set(-side * .11, 0, 0); th.rotation.z = side * .85; g.add(th); box(.045, .11, .05, wh, 0, .055, 0, th); box(.038, .08, .042, wh, -side * -.012, .145, 0, th);
    return g;
  }

  // ---- 場景 ----
  const cv = $('gl'), R = new T.WebGLRenderer({ canvas: cv, antialias: devicePixelRatio < 2, powerPreference: 'high-performance' });
  const S = new T.Scene(); S.background = new T.Color(0x020206); S.fog = new T.FogExp2(0x030309, .042);
  const cam = new T.PerspectiveCamera(66, 1, .05, 90); cam.position.set(0, 1.62, 2); cam.rotation.order = 'YXZ'; S.add(cam);
  const tile = (a, b, rx, ry) => { const t = tex(256, 256, g => { g.fillStyle = b; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = (x * 7 + y * 13) % 5; g.globalAlpha = .82 + v * .045; g.fillStyle = a; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } g.globalAlpha = 1; }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  const Zc = -15, L = 46;
  const floorM = lam(0xffffff, { map: tile('#4c5568', '#1b1f29', 9, 46) }), wallM = lam(0xffffff, { map: tile('#6b7a8d', '#252b36', 30, 3) }), dark = lam(0x222630), conc = lam(0x596273);
  box(9, .3, L, floorM, -.5, -.15, Zc, S);                       // 月台
  box(5.6, .3, L, dark, 6.8, -1.35, Zc, S); box(.15, 1.2, L, conc, 4.05, -.75, Zc, S);
  box(.5, .02, L, lam(0xffe100, { emissive: 0x4a4000 }), 3.6, .012, Zc, S);
  [5.6, 7.6].forEach(x => box(.09, .14, L, lam(0xa9b4c2), x, -1.12, Zc, S));
  for (let i = 0; i < 24; i++) box(3, .08, .3, dark, 6.6, -1.17, 7 - i * 1.9, S);
  const wl = mesh(new T.PlaneGeometry(L, 4.6), wallM, -5, 2.3, Zc, S); wl.rotation.y = Math.PI / 2;
  const wr = mesh(new T.PlaneGeometry(L, 6), wallM, 9.5, 1.6, Zc, S); wr.rotation.y = -Math.PI / 2;
  mesh(new T.PlaneGeometry(15, 6), wallM, 2.2, 1.6, -36, S); box(15, .3, L, dark, 2.2, 4.4, Zc, S);
  const back = mesh(new T.PlaneGeometry(15, 6), wallM, 2.2, 1.6, 7, S); back.rotation.y = Math.PI;
  const cols = [];
  for (let z = -2; z > -34; z -= 7) for (const x of [-2.6, 2.4]) { box(.7, 4.4, .7, conc, x, 2.2, z, S); box(.78, .35, .78, dark, x, .17, z, S); box(.72, .16, .72, lam(0x12a5d1, { emissive: 0x06384a }), x, 2.5, z, S); cols.push([x, z]); }
  const tubes = []; for (let z = 2; z > -34; z -= 4.5) { const m = glowMat(0x15191f); box(.16, .07, 2.6, m, -.1, 4.18, z, S); tubes.push(m); box(.05, .05, 2.6, dark, -.1, 4.24, z, S); }
  const V = vending(); V.position.set(-4.35, 0, -6.4); V.rotation.y = 1.25; S.add(V); const V2 = vending(); V2.position.set(-4.4, 0, -21); V2.rotation.y = 1.3; S.add(V2);
  const la = lamp(); la.position.set(-4.2, 0, -9.4); la.rotation.y = .7; S.add(la);
  const pa = pallet(); pa.position.set(-4.6, 0, -3.3); pa.rotation.set(-.12, 1.45, 0); S.add(pa);
  // 站名與出口
  const nameT = tex(1024, 180, g => { g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, 1024, 180); g.fillStyle = '#ffe100'; g.fillRect(0, 0, 200, 180); g.fillStyle = '#0c0c0e'; g.font = '900 100px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('出口', 100, 96); g.fillStyle = '#fff'; g.font = '900 84px ' + FONT; g.fillText('實作站', 420, 96); g.fillStyle = '#12a5d1'; g.fillRect(600, 82, 370, 16); g.fillStyle = '#fff';[640, 740, 840, 940].forEach(x => { g.beginPath(); g.arc(x, 90, 18, 0, 7); g.fill(); }); });
  [-9.5, -24].forEach(z => { box(3.6, .66, .08, dark, -.1, 3.45, z, S); mesh(new T.PlaneGeometry(3.5, .61), new T.MeshBasicMaterial({ map: nameT, color: 0x9a9a9a }), -.1, 3.45, z + .05, S);[-1.6, 1.4].forEach(x => box(.04, .7, .04, dark, x, 4.05, z, S)); });
  // 樓梯與紫色門
  for (let i = 0; i < 9; i++) box(1.9, .24, .4, conc, -3.9, .12 + i * .24, -13.6 - i * .4, S);
  box(1.5, 2, .05, glowMat(0xffd9ff), -3.9, 3.3, -17.4, S); glow(0xe23bf0, 6, -3.9, 3.2, -16.8, S, .8);
  // 橘色警示燈
  [[4.6, .3, -11], [4.6, .3, -19], [-4.7, .35, -26]].forEach(p => { mesh(new T.CylinderGeometry(.42, .5, .28, 14), glowMat(0xff7a1c), ...p, S); glow(0xff6a10, 3.6, p[0], p[1] + .1, p[2] + .3, S, .7); });
  // 電閘
  const PB = new T.Vector3(1.0, 0, -17); const pb = new T.Group(); pb.position.copy(PB); S.add(pb);
  box(.95, 1.35, .35, lam(0xffe100, { emissive: 0x2a2500 }), 0, 1.25, 0, pb); box(.2, .6, .2, dark, 0, .3, 0, pb); box(.7, .9, .05, dark, 0, 1.3, .19, pb);
  const lever = new T.Group(); lever.position.set(0, 1.25, .24); lever.rotation.x = -.8; pb.add(lever); box(.08, .5, .08, lam(0xe0312d, { emissive: 0x500 }), 0, .25, 0, lever); mesh(new T.SphereGeometry(.09, 10, 8), lam(0xe0312d, { emissive: 0x700 }), 0, .52, 0, lever);
  const pbG = glow(0xffe100, 2.2, 0, 1.4, .4, pb, 0);
  // 列車
  const train = new T.Group(); const tm = lam(0x12a5d1), yl = lam(0xffe100, { emissive: 0x332c00 });
  for (let i = 0; i < 3; i++) { const z = -i * 10.6; box(2.7, 2.9, 10.2, tm, 0, .55, z, train); box(2.74, .3, 10.22, yl, 0, -.35, z, train); for (let k = 0; k < 5; k++) box(.06, .95, 1.35, glowMat(0xfff6d0), -1.35, 1, z - 4 + k * 2, train); }
  mesh(new T.PlaneGeometry(2.1, 1.1), glowMat(0xfff6d0), 0, 1.1, 5.12, train); [-.9, .9].forEach(x => glow(0xffffff, 1.6, x, -.35, 5.2, train));
  train.position.set(6.6, 0, -95); S.add(train);
  // 光
  const hemi = new T.HemisphereLight(0x8fb8ff, 0x241830, .55); S.add(hemi);
  const pt = (c, i, d, x, y, z) => { const l = new T.PointLight(c, i, d, 1.6); l.position.set(x, y, z); S.add(l); return l; };
  pt(0x35d6ff, 22, 12, -3.1, 1.7, -5.6); pt(0xe23bf0, 34, 14, -3.2, 3, -14.5); pt(0xff6a10, 20, 12, 4, 1, -11);
  const palmL = new T.PointLight(0xe23bf0, 0, 14, 1.6); cam.add(palmL); palmL.position.set(-.35, -.1, -1);
  const spot = new T.SpotLight(0xfff2dd, 90, 34, .46, .5, 1.5); spot.position.set(.1, -.05, -1.35); cam.add(spot); cam.add(spot.target); spot.target.position.set(0, -.05, -5);
  // 手
  const HL = hand(-1), HR = hand(1); cam.add(HL, HR); HL.position.set(-.42, -.3, -.85); HR.position.set(.46, -.4, -.8); HL.rotation.set(-.25, .25, .22); HR.rotation.set(-.5, -.3, -.3);
  const hl = new T.PointLight(0xdfe8ff, .9, 2.4, 1); hl.position.set(0, .3, -.3); cam.add(hl);
  const orb = mesh(new T.SphereGeometry(.12, 18, 14), glowMat(0xffffff), -.42, -.12, -1.02, cam), orbG = glow(0xe23bf0, .9, -.42, -.12, -1, cam);
  // 無人機與物件池
  const homes = [[.9, 2.1, -5.2], [-1, 2.4, -7.6]];
  const D = homes.map((h, i) => { const g = drone(); g.position.set(...h); S.add(g); return { g, h, hp: 1, t: i * 1.7, cd: 7 + i * 3 }; });
  const shots = [], foe = [], bits = [], fx = [];
  const add = (list, o) => { S.add(o.m); list.push(o); return o; }, kill = (list, i) => { S.remove(list[i].m); list.splice(i, 1); };
  const ball = (c, r) => { const g = new T.Group(); mesh(new T.SphereGeometry(r, 12, 10), glowMat(0xffffff), 0, 0, 0, g); glow(c, r * 7, 0, 0, 0, g); return g; };

  // ---- 狀態 ----
  let mode = 'hero', vis = true, duo = false, W = 1, H = 1, shift = [0, 0, 0], yaw = 0, pit = 0, ty = 0, tp = 0, q = 0, hold = false, hp = 100, en = 150, left = 2, power = 0, stage = 0, begun = false, recoil = 0, hurt = 0, torch = true, t = 0, mv = [0, 0];
  const keys = {}, reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const say = s => { $('say').textContent = s; };
  // 音效
  let ac = null, snd = false, hum = null;
  const audio = () => { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const beep = (f, f2, d, type = 'sine', v = .16, force) => { if (!snd && !force) return; const a = audio(), o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, a.currentTime); o.frequency.exponentialRampToValueAtTime(f2, a.currentTime + d); g.gain.setValueAtTime(v, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); };
  const humming = on => { if (on && !hum) { const a = audio(), o = a.createOscillator(), g = a.createGain(), lf = a.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 55; lf.type = 'lowpass'; lf.frequency.value = 220; g.gain.value = .07; o.connect(lf).connect(g).connect(a.destination); o.start(); hum = o; } else if (!on && hum) { hum.stop(); hum = null; } };

  const v3 = new T.Vector3(), fwd = new T.Vector3(), wp = new T.Vector3();
  const target = max => { cam.getWorldDirection(fwd); let b = null, ba = max; D.forEach(d => { if (d.hp <= 0) return; const a = v3.copy(d.g.position).sub(cam.position).normalize().angleTo(fwd); if (a < ba) { ba = a; b = d; } }); return b; };
  function fire(p) {
    orb.getWorldPosition(wp); const m = ball(0xe23bf0, .07 + p * .11); m.position.copy(wp); const b = target(matchMedia('(pointer:coarse)').matches ? .95 : .7);
    cam.getWorldDirection(fwd); const aimAt = b ? b.g.position.clone() : cam.position.clone().addScaledVector(fwd, 30);
    add(shots, { m, v: aimAt.sub(wp).normalize().multiplyScalar(19), b, life: 2.2, p }); recoil = 1; beep(900, 90, .35, 'square', .1);
  }
  function boom(p, c) { for (let i = 0; i < 16; i++) { const m = mesh(new T.TetrahedronGeometry(.05 + Math.random() * .09), i % 3 ? glowMat(c) : lam(0x9fb0c0), p.x, p.y, p.z, S); fx.push({ m, v: new T.Vector3(Math.random() - .5, Math.random() - .25, Math.random() - .5).multiplyScalar(7), life: 1 }); } const g = glow(c, 4, p.x, p.y, p.z, S); fx.push({ m: g, v: new T.Vector3(), life: .5, g: 1 }); }
  function down(d) {
    boom(d.g.position, 0xe23bf0); d.g.visible = false; left--; if ($('cnt')) $('cnt').textContent = left; beep(200, 40, .6, 'sawtooth', .2);
    const heal = left % 2 === 1; const m = ball(heal ? 0x5fe07a : 0x35d6ff, .13); m.position.copy(d.g.position); add(bits, { m, heal, t: 0 });
    if (left <= 0) { stage = 3; $('goal').textContent = '供電恢復，列車進站'; window.stamp && window.stamp('game'); say('過關！往下捲繼續'); beep(80, 900, 1.2, 'sawtooth', .12); foe.splice(0).forEach(f => S.remove(f.m)); } else say('打中了，還有一隻');
  }
  const begin = () => { if (mode === 'play') begun = true; };
  const press = () => { if (mode !== 'play' || hold) return; begin(); hold = true; if (snd) beep(140, 700, .9, 'sine', .07); };
  const release = () => { if (!hold) return; hold = false; q = Math.max(q, .45); en = Math.max(0, en - 5); fire(q); q = 0; };

  // ---- 操作 ----
  const mouse = matchMedia('(hover:hover) and (pointer:fine)'); let drag = null, tap = null, hx = 0;
  cv.addEventListener('pointerleave', () => { if (mode !== 'play') hx = 0; });
  cv.addEventListener('pointerdown', e => { if (mode !== 'play') { if (e.pointerType !== 'mouse') drag = [e.clientX, e.clientY, e.pointerId]; return; } begin(); if (e.pointerType === 'mouse') press(); else { drag = [e.clientX, e.clientY, e.pointerId]; tap = [e.clientX, e.clientY, performance.now()]; } });
  cv.addEventListener('pointermove', e => { if (mode !== 'play') { if (e.pointerType === 'mouse') hx = -(e.clientX / W - .5) * 1.5; else if (drag) { hx = Math.max(-1, Math.min(1, hx + (e.clientX - drag[0]) * .006)); drag[0] = e.clientX; } return; } if (e.pointerType === 'mouse') { ty = -(e.clientX / W - .5) * 3.6; tp = -(e.clientY / H - .5) * 1.1; } else if (drag && drag[2] === e.pointerId) { ty += (e.clientX - drag[0]) * .0058; tp = Math.max(-.5, Math.min(.6, tp + (e.clientY - drag[1]) * .003)); drag[0] = e.clientX; drag[1] = e.clientY; } });
  addEventListener('pointerup', e => { if (tap && drag && e.pointerId === drag[2] && mode === 'play' && Math.hypot(e.clientX - tap[0], e.clientY - tap[1]) < 12 && performance.now() - tap[2] < 400) { press(); release(); } tap = null; drag = null; if (e.target !== $('fire')) release(); }); addEventListener('pointercancel', () => { drag = null; release(); }); addEventListener('blur', () => { release(); for (const k in keys) keys[k] = 0; });
  const F = $('fire'); F.addEventListener('pointerdown', e => { e.preventDefault(); try { F.setPointerCapture(e.pointerId); } catch (_) { } press(); }); F.addEventListener('pointerup', release); F.addEventListener('contextmenu', e => e.preventDefault());
  F.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) press(); } }); F.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); release(); } });
  addEventListener('keydown', e => { if (mode === 'play' && !e.ctrlKey && !e.metaKey && !e.altKey) { const k = e.code; if (/^Key[WASD]$/.test(k)) { keys[k] = 1; begin(); } } }); addEventListener('keyup', e => { keys[e.code] = 0; });
  addEventListener('touchstart', () => document.documentElement.classList.add('touch'), { once: true, passive: true });


  function size() { const r = $('pin').getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); R.setPixelRatio(Math.min(devicePixelRatio, W < 820 ? 1.6 : 1.5)); R.setSize(W, H, false); cam.fov = W < H ? 78 : 64; }
  addEventListener('resize', size); size();

  function update(dt) {
    t += dt; const play = mode === 'play';
    if (!play) { ty = Math.sin(t * .35) * .1 + hx; if (!drag && !mouse.matches) hx *= .985; tp = .02 + Math.sin(t * .5) * .02; q = (Math.sin(t * 1.5) + 1) / 2 * .8; if (cam.position.z !== 2 && !begun) cam.position.set(0, 1.62, 2); }
    yaw += (ty - yaw) * Math.min(1, dt * 9); pit += (tp - pit) * Math.min(1, dt * 9);
    if (play) {
      if (hold) q = Math.min(1, q + dt * 1.25); else q = Math.max(0, q - dt * 3);
      en = Math.min(150, en + dt * 14);
      let mx = mv[0] + (keys.KeyD || 0) - (keys.KeyA || 0), mz = mv[1] + (keys.KeyS || 0) - (keys.KeyW || 0); const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
      const s = 6 * dt, c = Math.cos(yaw), n = Math.sin(yaw); let x = cam.position.x + (mx * c + mz * n) * s, z = cam.position.z + (mz * c - mx * n) * s;
      cols.concat([[PB.x, PB.z]]).forEach(([a, b]) => { const dx = x - a, dz = z - b, r = Math.hypot(dx, dz); if (r < .85) { x = a + dx / (r || 1) * .85; z = b + dz / (r || 1) * .85; } });
      cam.position.x = Math.max(-3.1, Math.min(3.5, x)); cam.position.z = Math.max(-33, Math.min(5, z)); cam.position.y = 1.62 + (l > .1 && !reduce.matches ? Math.sin(t * 10) * .035 : 0);
    }
    cam.rotation.set(pit, yaw, 0);
    D.forEach((d, i) => {
      if (d.hp <= 0) return; d.t += dt; const g = d.g; g.position.set(d.h[0] + Math.sin(d.t * .5) * .6, d.h[1] + Math.sin(d.t * 1.7) * .22, d.h[2] + Math.cos(d.t * .6) * .7); g.lookAt(cam.position); g.children.forEach(k => k.children.forEach(r => { if (r.name === 'rotor') r.rotation.y += dt * 30; }));
      if (play && begun && stage === 0) { d.cd -= dt; g.eye.scale.setScalar(d.cd < .6 ? 1.6 : 1); if (d.cd < 0) { d.cd = 9 + Math.random() * 4; const m = ball(0xff4a2b, .08); m.position.copy(g.position); add(foe, { m, v: cam.position.clone().sub(g.position).normalize().multiplyScalar(3.4), life: 6 }); beep(500, 250, .2, 'triangle', .08); } }
    });
    for (let i = shots.length - 1; i >= 0; i--) { const s = shots[i]; s.life -= dt; if (s.b && s.b.hp > 0) { v3.copy(s.b.g.position).sub(s.m.position).normalize().multiplyScalar(19); s.v.lerp(v3, Math.min(1, dt * 12)); } s.m.position.addScaledVector(s.v, dt); let gone = s.life < 0; D.forEach(d => { if (!gone && d.hp > 0 && d.g.position.distanceTo(s.m.position) < 1.1) { d.hp = 0; gone = true; if (d.hp <= 0) down(d);  } }); if (gone) kill(shots, i); }
    for (let i = foe.length - 1; i >= 0; i--) { const s = foe[i]; s.life -= dt; s.m.position.addScaledVector(s.v, dt); if (s.m.position.distanceTo(cam.position) < .55) { hp = Math.max(20, hp - 6); hurt = 1; beep(120, 50, .25, 'square', .14); kill(foe, i); } else if (s.life < 0) kill(foe, i); }
    for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; if (b.t > .7) { v3.copy(cam.position); v3.y -= .4; b.m.position.lerp(v3, Math.min(1, dt * 4)); if (b.m.position.distanceTo(v3) < .5) { if (b.heal) hp = Math.min(100, hp + 30); else en = 150; beep(600, 1200, .2); kill(bits, i); } } }
    for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.life -= dt * 1.2; f.v.y -= f.g ? 0 : dt * 6; f.m.position.addScaledVector(f.v, dt); if (f.g) f.m.material.opacity = Math.max(0, f.life * 2); else { f.m.rotation.x += dt * 9; f.m.scale.setScalar(Math.max(.01, f.life)); } if (f.life <= 0) { S.remove(f.m); fx.splice(i, 1); } }
    // 恢復供電
    if (stage === 3) { power = Math.min(1, power + dt * .45); lever.rotation.x = -.8 + 1.6 * Math.min(1, power * 4); pbG.material.opacity = 1 - power; train.position.z += (-2 - train.position.z) * Math.min(1, dt * 1.1); if (power >= 1) stage = 4; }
    if (stage === 4) train.position.z += (-2 - train.position.z) * Math.min(1, dt * 1.1);
    tubes.forEach((m, i) => { const on = power * tubes.length > i + (power < 1 ? Math.sin(t * 40 + i) * .5 : 0) && power > 0; m.color.setHex(on ? 0xfff4d8 : 0x15191f); }); hemi.intensity = .55 + power * 3; S.fog.density = .042 - power * .026;
    // 手與掌心砲
    recoil = Math.max(0, recoil - dt * 3.5); const up = play ? Math.max(hold ? 1 : 0, recoil) : 1; HL.position.y += ((up ? -.24 : -.34) - HL.position.y) * Math.min(1, dt * 10); HL.position.z = -.85 + recoil * .16; HR.position.y = -.4 + Math.sin(t * 1.6) * .008; HL.scale.setScalar(W < H ? .72 : 1); HR.scale.copy(HL.scale); HL.position.x = W < H ? -.24 : -.42; HR.position.x = W < H ? .28 : .46; orb.position.x = orbG.position.x = HL.position.x + .02; orb.position.y = orbG.position.y = HL.position.y + .1;
    const k = .15 + q * 1.05; orb.visible = orbG.visible = q > .02; orb.scale.setScalar(k * .8); orbG.scale.setScalar(k * 1.15 * (1 + Math.sin(t * 30) * .04)); palmL.intensity = q * 26 + recoil * 40; spot.intensity = torch ? 90 : 0;
    if (play) { $('hp').firstChild.style.transform = `scaleX(${hp / 100})`; $('en').firstChild.style.transform = `scaleX(${en / 150})`; $('hpT').textContent = `HP ${Math.round(hp)} / 100`; $('enT').textContent = `LIGHT / PALM ${Math.round(en)} / 150`; F.style.setProperty('--q', q); $('aim').className = target(matchMedia('(pointer:coarse)').matches ? .95 : .7) ? 'lock' : ''; hurt = Math.max(0, hurt - dt * 2); $('hurt').style.opacity = hurt; }
  }
  function draw() {
    if (duo && mode === 'play') { const w = W / 2; R.setScissorTest(true); cam.clearViewOffset(); cam.aspect = w / H; cam.updateProjectionMatrix(); const p = cam.position.clone(), rx = Math.cos(yaw) * .034, rz = -Math.sin(yaw) * .034;[-1, 1].forEach((e, i) => { R.setViewport(i * w, 0, w, H); R.setScissor(i * w, 0, w, H); cam.position.set(p.x + rx * e, p.y, p.z + rz * e); R.render(S, cam); }); cam.position.copy(p); R.setScissorTest(false); R.setViewport(0, 0, W, H); }
    else { cam.aspect = W / H; const z = shift[2] || 1; if (shift[2]) cam.setViewOffset(W * z, H * z, W * z / 2 - shift[0], H * z / 2 - shift[1], W, H); R.render(S, cam); }
  }
  let last = performance.now();
  function loop(n) { const dt = Math.min(.05, (n - last) / 1000); last = n; if (vis) { update(dt); draw(); } requestAnimationFrame(loop); }
  update(.016); draw(); $('world').classList.add('live'); requestAnimationFrame(loop);

  // ---- 素材站 ----
  function kit() {
    const c = $('gl2'), r = new T.WebGLRenderer({ canvas: c, antialias: true }), s = new T.Scene(), k = new T.PerspectiveCamera(38, 4 / 3, .1, 50); s.background = new T.Color(0x0c0c0e);
    const g = new T.Group(); s.add(g); mesh(new T.CylinderGeometry(2.5, 2.6, .18, 40), lam(0x4c5568, { map: tile('#6f7c93', '#20242e', 5, 5) }), 0, -.09, 0, g); box(4, 2.6, .12, lam(0x55637a), 0, 1.3, -1.35, g);
    const v = vending(); v.position.set(-.35, 0, -.55); g.add(v); const l = lamp(); l.position.set(1.15, 0, -.3); l.scale.setScalar(.86); g.add(l); const p = pallet(); p.position.set(-1.5, 0, -.7); p.rotation.set(-.16, .25, 0); p.scale.setScalar(.8); g.add(p); const d = drone(); d.scale.setScalar(.8); g.add(d);
    const am = new T.HemisphereLight(0xffffff, 0x445, 2.2), a = new T.PointLight(0x35d6ff, 14, 9, 1.4), b = new T.PointLight(0xe23bf0, 18, 9, 1.4), e = new T.PointLight(0xff8a30, 9, 8, 1.4); a.position.set(-.3, 1.4, 1.2); b.position.set(-2.4, 2.4, 1); e.position.set(2.4, .8, 1.4); s.add(am, a, b, e);
    const orig = [], wire = new T.MeshBasicMaterial({ color: 0x12a5d1, wireframe: true }), grey = new T.MeshLambertMaterial({ color: 0xa8adb8, flatShading: true }); g.traverse(o => { if (o.isMesh || o.isSprite) orig.push([o, o.material]); });
    const st = { mat: true, light: true, anim: true, snd: false }; let on = false, tt = 0, ang = -.35, lt = 0, dg = null;
    const apply = () => { orig.forEach(([o, m]) => { if (o.isSprite) o.visible = st.mat && st.light; else o.material = st.mat ? m : st.light ? grey : wire; }); am.intensity = st.light ? .7 : st.mat ? 2.4 : 2;[a, b, e].forEach(x => { x.visible = st.light; }); };
    const fit = () => { const w = c.clientWidth, h = c.clientHeight; if (w) { r.setPixelRatio(Math.min(devicePixelRatio, 1.6)); r.setSize(w, h, false); k.aspect = w / h; k.updateProjectionMatrix(); } }; new ResizeObserver(fit).observe(c); fit(); apply();
    c.addEventListener('pointerdown', x => { dg = x.clientX; }); addEventListener('pointerup', () => { dg = null; }); c.addEventListener('pointermove', x => { if (dg !== null) { ang += (x.clientX - dg) * .01; dg = x.clientX; } });
    const run = n => { if (!on) return; const dt = Math.min(.05, (n - lt) / 1000); lt = n; if (st.anim) { tt += dt; if (dg === null && !reduce.matches) ang += dt * .28; } g.rotation.y = Math.sin(ang) * .85; d.position.set(1.15 + Math.sin(tt * 1.3) * .5, 1.5 + Math.sin(tt * 2.1) * .2, 1 + Math.cos(tt * 1.3) * .3); d.rotation.y = Math.sin(tt) * .6; k.position.set(0, 2.6, 7.2); k.lookAt(0, 1.45, 0); if (st.light && st.anim) a.intensity = 14 * (Math.sin(tt * 17) > -.92 ? 1 : .3); r.render(s, k); requestAnimationFrame(run); };
    return { set(n, x) { st[n] = x; if (n === 'snd') humming(x); apply(); }, active(x) { if (x && !on) { on = true; lt = performance.now(); requestAnimationFrame(run); } else if (!x) on = false; } };
  }

  window.Station = { kit, setMode(m) { if (m === mode) return; mode = m; if (m === 'play') { q = 0; ty = tp = 0; if (snd) humming(true); } else { release(); humming(false); } }, visible(v) { vis = v; }, shift(x, y, s) { shift = [x, y, s]; }, move(x, y) { mv = [x, y]; if (x || y) begin(); }, debug: { D, down, cam, state: () => ({ stage, power, left, hp, en, mode }) } };
} catch (e) { console.warn('3D 無法啟動', e); window.Station = null; }
