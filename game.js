// 「素材」站的 3D 模型。main.js 透過 window.Station.kit() 使用。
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

  // ---- 可重複使用的物件 ----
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
  const tile = (a, b, rx, ry) => { const t = tex(256, 256, g => { g.fillStyle = b; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = (x * 7 + y * 13) % 5; g.globalAlpha = .82 + v * .045; g.fillStyle = a; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } g.globalAlpha = 1; }); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  let ac = null, hum = null;
  const audio = () => { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const humming = on => { if (on && !hum) { const a = audio(), o = a.createOscillator(), g = a.createGain(), lf = a.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = 55; lf.type = 'lowpass'; lf.frequency.value = 220; g.gain.value = .07; o.connect(lf).connect(g).connect(a.destination); o.start(); hum = o; } else if (!on && hum) { hum.stop(); hum = null; } };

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

  window.Station = { kit };
} catch (e) { console.warn('3D 無法啟動', e); window.Station = null; }
