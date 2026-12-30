{
  const $ = i => document.getElementById(i), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion:reduce)'), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t), press = (b, on) => b.setAttribute('aria-pressed', on), G = window.Station;
  const smooth = () => still.matches ? 'auto' : 'smooth';

  // 集章
  const MARK = [['game', '站', '戴上頭盔', 'stage'], ['env', '環', '轉動手機', 'room'], ['kit', '材', '切換圖層', 'kit'], ['pad', '操', '操作手把', 'pad'], ['build', '組', '組裝手把', 'build'], ['bug', '修', '排除問題', 'bugs']], KEY = 'vr-ticket';
  let got = {}, holder = ''; try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); got = o.got || {}; holder = String(o.name || '').slice(0, 10); } catch (_) { }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ got, name: holder })); } catch (_) { } }; let passT = 0;
  const stamp = window.stamp = id => { if (got[id]) return; got[id] = 1; keep(); ticket(); const m = MARK.find(x => x[0] === id), n = Object.keys(got).length; $('passMsg').textContent = n === MARK.length ? '集滿了，去領車票' : `蓋章：${m[2]}`; $('pass').classList.add('pop'); clearTimeout(passT); passT = setTimeout(() => { $('pass').classList.remove('pop'); $('passMsg').textContent = '我的車票'; }, 2600); };
  function ticket() {
    const n = MARK.filter(m => got[m[0]]).length; $('passN').textContent = `${n}/${MARK.length}`;
    const miss = MARK.filter(m => !got[m[0]]); $('miss').innerHTML = miss.length ? '<span>還沒蓋的章，點了就帶你過去：</span>' + miss.map(m => `<button data-go="${m[3]}">${m[2]}</button>`).join('') : '<span>六個章都集滿了。長按車票圖片就能存下來。</span>';
    const c = document.createElement('canvas'); c.width = 1200; c.height = 560; const g = c.getContext('2d'), F = '"Noto Serif TC","Noto Serif CJK TC",serif', S = '"Noto Sans TC","Noto Sans CJK TC",sans-serif';
    g.fillStyle = '#ffe100'; g.fillRect(0, 0, 1200, 560); g.fillStyle = '#12a5d1'; g.fillRect(0, 0, 1200, 26); g.fillRect(0, 534, 1200, 26); g.globalCompositeOperation = 'destination-out'; for (const x of [0, 1200]) { g.beginPath(); g.arc(x, 280, 38, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#0c0c0e'; g.textBaseline = 'alphabetic'; g.font = `900 92px ${F}`; g.fillText('VR 實作', 80, 142); g.font = `900 40px ${F}`; g.fillText('地鐵站紀念車票', 80, 204); g.textAlign = 'right'; g.font = `500 26px ${S}`; g.fillText('乘客', 1120, 92); g.font = `900 56px ${F}`; g.fillText(holder || '＿＿＿', 1120, 158, 560); const d = new Date(); g.font = `500 26px ${S}`; g.fillText(`${d.getFullYear()} / ${d.getMonth() + 1} / ${d.getDate()}`, 1120, 204); g.textAlign = 'center';
    g.fillStyle = '#0c0c0e'; g.fillRect(140, 332, 920, 14); MARK.forEach((m, i) => { const x = 140 + i * 184, on = got[m[0]]; g.save(); g.translate(x, 339); g.beginPath(); g.arc(0, 0, 62, 0, 7); g.fillStyle = on ? '#fff' : '#ffe100'; g.fill(); g.lineWidth = on ? 9 : 5; g.strokeStyle = on ? '#d5201f' : '#0c0c0e'; if (!on) g.setLineDash([12, 9]); else g.rotate((i % 2 ? -1 : 1) * .16); g.stroke(); g.setLineDash([]); if (on) { g.beginPath(); g.arc(0, 0, 50, 0, 7); g.lineWidth = 3; g.stroke(); g.fillStyle = '#d5201f'; g.font = `900 58px ${F}`; g.fillText(m[1], 0, 21); } g.restore(); g.fillStyle = '#0c0c0e'; g.font = `700 25px ${S}`; g.fillText(m[2], x, 442); });
    g.font = `500 24px ${S}`; g.fillText('高二自主學習', 600, 502); const im = $('tkImg'); im.src = c.toDataURL('image/png'); im.alt = `VR 實作地鐵站紀念車票，已蓋 ${n} 個章`;
  }
  $('miss').addEventListener('click', e => { const id = e.target.dataset.go; if (!id) return; if (id === 'stage') toStop(0); else $(id).scrollIntoView({ behavior: smooth(), block: 'center' }); });
  $('tkName').value = holder; $('tkName').addEventListener('input', e => { holder = e.target.value.trim().slice(0, 10); keep(); ticket(); }); $('pass').onclick = () => $('trip').scrollIntoView({ behavior: smooth() });
  ticket(); document.fonts && document.fonts.ready.then(ticket);
  let inStage = true, inTrip = false; const passShow = () => $('pass').classList.toggle('on', !inStage && !inTrip); new IntersectionObserver(e => { inStage = e[0].isIntersecting; passShow(); }).observe($('stage')); new IntersectionObserver(e => { inTrip = e[0].isIntersecting; passShow(); }).observe($('trip'));

  // 組裝手把
  const tray = $$('#tray button'), said = t => { $('buildT').textContent = t; }; let done = 0;
  const NOTE = { esp: 'ESP32 就定位，它負責讀訊號和藍牙', btnA: '按鈕一：切換功能', btnB: '按鈕二：使用功能', joy: '雙軸搖桿：控制前後左右', wire: '電線接好了' };
  const fix = b => { const id = b.dataset.p; if (id === 'wire' && done < 4) { said('先把四個零件裝上去，再接電線'); b.style.transform = ''; return; } b.style.transform = ''; b.classList.add('used'); b.disabled = true; const s = document.querySelector(`[data-s="${id}"]`); s && s.classList.add('set'); done++; said(NOTE[id]); if (id === 'wire') { $('plate').classList.add('live'); setTimeout(() => said('通電，藍牙連線成功。你組好一支手把了'), 900); stamp('build'); } else if (done === 4) setTimeout(() => said('最後一步：接上電線'), 900); };
  tray.forEach(b => { let o = null, moved = false; b.addEventListener('pointerdown', e => { o = [e.clientX, e.clientY]; moved = false; try { b.setPointerCapture(e.pointerId); } catch (_) { } b.classList.add('hold'); });
    b.addEventListener('pointermove', e => { if (!o) return; const x = e.clientX - o[0], y = e.clientY - o[1]; if (Math.hypot(x, y) > 8) moved = true; b.style.transform = `translate(${x}px,${y}px) scale(1.1)`; });
    const end = e => { if (!o) return; o = null; b.classList.remove('hold'); if (e.type === 'pointercancel' || !moved) { b.style.transform = ''; return; } const id = b.dataset.p, r = (id === 'wire' ? $('plate') : document.querySelector(`[data-s="${id}"]`)).getBoundingClientRect(), pad = id === 'wire' ? 0 : 34; if (e.clientX > r.left - pad && e.clientX < r.right + pad && e.clientY > r.top - pad && e.clientY < r.bottom + pad) fix(b); else { b.style.transform = ''; said('放到形狀相同的虛線框裡'); } };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end); b.addEventListener('click', () => { if (moved) { moved = false; return; } fix(b); }); });
  $('again').onclick = () => { done = 0; tray.forEach(b => { b.disabled = false; b.classList.remove('used'); }); $$('#plate [data-s]').forEach(s => s.classList.remove('set')); $('plate').classList.remove('live'); said('把零件拖到底板上，點一下也可以'); };

  // 海報 → 地鐵站
  // 標題依欄寬縮放：有些裝置會放大文字，字會碰到頭盔
  const fitTitle = () => { const t = $('ttl'); t.style.fontSize = ''; for (let i = 0; i < 4 && t.scrollWidth > t.clientWidth + 1; i++) { const now = parseFloat(t.style.fontSize) || parseFloat(getComputedStyle(t).fontSize); t.style.fontSize = Math.floor(now * t.clientWidth / t.scrollWidth * .97) + 'px'; } };
  fitTitle(); addEventListener('resize', fitTitle);
  const stage = $('stage'), pin = $('pin'), world = $('world'), rim = $('rim'), head = $('head'), slot = $('slot'), dark = $('dark'), tale = $('tale'); let shown = -1;
  // 頭盔鏡片外形：圓角矩形加上鼻樑凹口
  const visor = (x, y, w, h, k) => { const r = Math.min(w, h) * .3 * k, n = w * .11 * k, d = h * .24 * k, c = x + w / 2, b = y + h, q = v => v.toFixed(1); return `path("M${q(x + r)} ${q(y)}H${q(x + w - r)}Q${q(x + w)} ${q(y)} ${q(x + w)} ${q(y + r)}V${q(b - r)}Q${q(x + w)} ${q(b)} ${q(x + w - r)} ${q(b)}H${q(c + n * 1.5)}Q${q(c + n * .7)} ${q(b)} ${q(c + n * .45)} ${q(b - d * .6)}Q${q(c)} ${q(b - d * 1.35)} ${q(c - n * .45)} ${q(b - d * .6)}Q${q(c - n * .7)} ${q(b)} ${q(c - n * 1.5)} ${q(b)}H${q(x + r)}Q${q(x)} ${q(b)} ${q(x)} ${q(b - r)}V${q(y + r)}Q${q(x)} ${q(y)} ${q(x + r)} ${q(y)}Z")`; };
  // 影片直接播放，說明跟著影片時間換：[開始秒數, 標題, 說明]
  const TALE = [[0, '停電的隧道', '沿著軌道往前走，羅盤會標出方向。黑暗裡，無人機正朝你飛來。'], [11, '掌心砲', '按住蓄力，放開發射。每一發都消耗能量，擊落無人機可以撿補給。'], [36, '通風管', '爬上樓梯，打開手電筒，從狹窄的管道鑽進下一區。'], [67, '重裝守衛', 'WARDEN II，血量 300。它會開火，也得換彈，換彈就是反擊的機會。'], [122, '搶下武器', '守衛倒下，撿走它的原型武裝，再到牆邊部署爆破物。'], [132, '守住 20 秒', '大量無人機湧進來。用搶來的武器撐到倒數結束。'], [152, '撤離成功', '牆被炸開，衝進光束區域離開。這一場的成績：', [['評價', 'A'], ['時間', '02:53'], ['擊落無人機', '25'], ['死亡', '0']]]];
  $('line').innerHTML = '<i></i>' + TALE.map(t => `<button aria-label="跳到：${t[1]}"></button>`).join(''); const fill = $('line').firstChild, dots = $$('button', $('line'));
  const LEAD = .7, vid = $('play'), snd = $('snd'); let stop = -1, onStage = true, on = false;
  const label = () => { snd.textContent = vid.muted ? '開聲音' : '關聲音'; };
  // 瀏覽器規定要先點過畫面才能出聲；被擋下來就先靜音播
  const play = () => { if (onStage && !document.hidden) vid.play().catch(() => { if (!vid.muted) { vid.muted = true; label(); vid.play().catch(() => { }); } }); };
  const sound = v => { vid.muted = !v; label(); play(); };
  vid.muted = true; if (!still.matches) play();
  world.onclick = snd.onclick = () => sound(vid.muted);
  function station() { const t = vid.currentTime; let i = TALE.length - 1; while (i && t < TALE[i][0]) i--; const a = TALE[i][0], b = i < TALE.length - 1 ? TALE[i + 1][0] : 1e9; fill.style.transform = `scaleX(${clamp((i + (t - a) / (b - a)) / (TALE.length - 1))})`; if (i === stop) return; stop = i; const [, h, p, d] = TALE[i]; $('taleT').innerHTML = `<h2>${h}</h2><p>${p}</p>` + (d ? '<dl>' + d.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('') + '</dl>' : ''); dots.forEach((x, n) => { x.className = n === i ? 'now' : n < i ? 'past' : ''; x.setAttribute('aria-current', n === i); }); }
  // 點節點跳到那一段；同一段再點一次就從頭看
  dots.forEach((b, n) => { b.onclick = () => { vid.currentTime = TALE[n][0] + .05; station(); play(); }; });
  ['timeupdate', 'seeking'].forEach(e => vid.addEventListener(e, station)); station();
  new IntersectionObserver(e => { onStage = e[0].intersectionRatio > .15; if (!onStage) vid.pause(); else if (!still.matches || !vid.muted) play(); }, { threshold: [0, .15, .2] }).observe(pin);
  document.addEventListener('visibilitychange', () => { if (document.hidden) vid.pause(); else if (!still.matches || !vid.muted) play(); });
  // 尺寸只在版面改變時量一次；捲動時只動 transform，平板才跟得上
  let M = null; function measure() {
    const H = $('home').clientHeight, W = pin.clientWidth, tall = W <= 820 || W <= H, G0 = Math.max(W * .05, 18), pad = Math.min(26, W * .035), P = pin.getBoundingClientRect(), s = slot.getBoundingClientRect(); stage.classList.toggle('tall', tall);
    const w = tall ? Math.min(W - G0 * 2, H * .54) : Math.min(W * .55, H * .86), h = Math.min(w * 1.02, H * (tall ? .54 : .88)), k0 = Math.min((s.width - pad * 2) / w, (s.height - pad * 2) / h);
    head.style.width = w + pad * 2 + 'px'; head.style.height = h + pad * 2 + 'px'; world.style.cssText = `left:${pad}px;top:${pad}px;width:${w}px;height:${h}px;clip-path:${visor(0, 0, w, h, .85)}`; rim.style.clipPath = visor(0, 0, w + pad * 2, h + pad * 2, .85); head.style.visibility = 'visible';
    const cx1 = tall ? W / 2 : W - G0 - w / 2, cy1 = tall ? G0 + h / 2 : H / 2; tale.style.cssText = tall ? `left:${G0}px;right:${G0}px;top:${cy1 + h / 2 + H * .03}px` : `left:${G0}px;width:${W - w - G0 * 3}px;top:${H / 2}px;transform:translateY(-50%)`;
    M = { H, top: stage.offsetTop, w: w + pad * 2, h: h + pad * 2, k0, cx0: s.left - P.left + s.width / 2, cy0: s.top - P.top + s.height / 2, cx1, cy1, R: Math.hypot(W, H) * 1.05 / 300 };
  }
  function poster(force) {
    if (force || !M) measure(); const y = (scrollY - M.top) / M.H; if (!force && y === shown) return; shown = y; if (!force && y > 3) return;
    const p = ease(clamp(y / LEAD)), cx = mix(M.cx0, M.cx1, p), cy = mix(M.cy0, M.cy1, p), k = mix(M.k0, 1, p); head.style.transform = `translate3d(${cx - M.w * k / 2}px,${cy - M.h * k / 2}px,0) scale(${k})`; dark.style.transform = `translate3d(${cx}px,${cy}px,0) scale(${p * M.R})`;
    $('go').style.pointerEvents = p > .3 ? 'none' : ''; const now = y > LEAD * .92; if (now !== on) { on = now; tale.classList.toggle('on', on); if (on) stamp('game'); }
  }
  document.fonts && document.fonts.ready.then(() => { fitTitle(); poster(true); });
  $('go').onclick = () => { vid.currentTime = 0; sound(true); scrollTo({ top: stage.offsetTop + M.H * (LEAD + .1), behavior: smooth() }); };
  $('top').onclick = () => scrollTo({ top: 0, behavior: smooth() });

  // 搖桿
  function joystick(el, cb) {
    const k = el.firstElementChild; let id = null; const set = (x, y) => { k.style.transform = `translate(${x * 34}%,${y * 34}%)`; cb(x, y); };
    const mv = e => { const r = el.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width * .38), y = (e.clientY - r.top - r.height / 2) / (r.height * .38); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } set(x, y); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); id = e.pointerId; try { el.setPointerCapture(id); } catch (_) { } mv(e); }); el.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => el.addEventListener(n, () => { if (id !== null) { id = null; set(0, 0); } }));
    const K = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }; el.addEventListener('keydown', e => { if (K[e.key]) { e.preventDefault(); set(...K[e.key]); } }); el.addEventListener('keyup', e => { if (K[e.key]) set(0, 0); }); el.addEventListener('blur', () => set(0, 0));
  }

  // 路線與列車
  const route = $('route'), r1 = $('r1'), nodes = $$('.node', route), cars = $('cars'); let len = 0, stops = [], pos = 0;
  cars.innerHTML = [0, 1, 2].map(i => `<svg viewBox="-23 -12 46 24"><rect x="-23" y="-12" width="46" height="24" rx="${i ? 5 : 9}" fill="#0c0c0e"/><rect x="-16" y="-6" width="32" height="12" rx="2" fill="#fff"/>${i ? '' : '<circle cx="19" cy="-6" r="2.5" fill="#fff"/><circle cx="19" cy="6" r="2.5" fill="#fff"/>'}</svg>`).join('');
  // 路線只在版面改變時計算，存成表；橫向路段也分到捲動距離，列車不會突然衝過去
  const GAP = 4; let tab = [], keys = [], top0 = 0, high = 0, seen = -1;
  function rail() {
    const b = route.getBoundingClientRect(), P = nodes.map(n => [n.offsetLeft + n.parentNode.offsetLeft + n.offsetWidth / 2, n.offsetTop + n.parentNode.offsetTop + n.offsetHeight / 2, n.parentNode.getBoundingClientRect().bottom - b.top]); let d = `M${P[0][0]} 0`; top0 = b.top + scrollY; high = b.height;
    P.forEach((p, i) => { const n = P[i + 1]; if (!n) { d += `V${b.height}`; return; } if (Math.abs(n[0] - p[0]) < 4) return; const y = p[2], s = Math.sign(n[0] - p[0]), R = 46; d += `V${y - R}Q${p[0]} ${y} ${p[0] + R * s} ${y}H${n[0] - R * s}Q${n[0]} ${y} ${n[0]} ${y + R}`; });
    r1.setAttribute('d', d); len = r1.getTotalLength(); tab = []; for (let l = 0; l <= len + GAP; l += GAP) { const q = r1.getPointAtLength(Math.min(l, len)); tab.push([q.x, q.y, 0]); } tab.forEach((q, i) => { const a = tab[Math.max(0, i - 1)], c = tab[Math.min(tab.length - 1, i + 1)]; q[2] = Math.atan2(c[1] - a[1], c[0] - a[0]) * 57.3; });
    stops = P.map(p => tab.findIndex(q => q[1] >= p[1]) * GAP); keys = [[0, 0], ...P.map((p, i) => [p[1], stops[i]]), [high, len]]; seen = -1; run(1);
  }
  function run(k) {
    if (!len) return; const y = clamp(innerHeight * .56 - top0 + scrollY, 0, high); let i = 1; while (i < keys.length - 1 && y > keys[i][0]) i++; const [y0, l0] = keys[i - 1], [y1, l1] = keys[i], want = mix(l0, l1, clamp((y - y0) / (y1 - y0 || 1)));
    pos = still.matches || Math.abs(want - pos) < .5 ? want : pos + (want - pos) * k; if (pos === seen) return; seen = pos;
    [...cars.children].forEach((c, n) => { const l = Math.max(0, pos - n * 50) / GAP, a = tab[Math.floor(l)], q = tab[Math.min(tab.length - 1, Math.floor(l) + 1)], f = l % 1; c.style.transform = `translate3d(${mix(a[0], q[0], f)}px,${mix(a[1], q[1], f)}px,0) rotate(${a[2]}deg)`; c.style.opacity = pos - n * 50 > 4 ? 1 : 0; }); nodes.forEach((n, m) => n.classList.toggle('hit', pos >= stops[m] - 6));
  }
  new ResizeObserver(rail).observe(route); document.fonts && document.fonts.ready.then(rail); addEventListener('resize', () => poster(true)); new ResizeObserver(() => { M && (M.top = stage.offsetTop); top0 = route.getBoundingClientRect().top + scrollY; }).observe(document.body);

  // 環境：雙眼方塊房間
  const seed = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), room = $('room'); let ra = 0, rb = 0, ta = -28, tb = 0, rd = null;
  { const wall = ['#8fd3e2', '#c9a4e0', '#a7dfe6', '#d8b8ec'], sq = []; for (let i = 0; i < 46; i++) sq.push([i % 4, seed() * 250 - 140, seed() * 170 - 40, 18 + seed() * 30, 12 + seed() * 44, seed()]);
    const h = [0, 1, 2, 3].map(w => `<div style="background:${wall[w]};transform:rotateY(${w * 90}deg) translateZ(-150px)"></div>`).join('') + `<div style="background:#e9f6f4;transform:rotateX(90deg) translateZ(-150px)"></div><div style="background:#f6fbfb;transform:rotateX(-90deg) translateZ(-150px)"></div>` + sq.map(([w, x, y, s, z, c]) => { const col = w % 2 ? ['#b03fd0', '#8d2bb0', '#d676ee'] : ['#1b9dc0', '#0f7a9c', '#59c8e0'], f = `position:absolute;width:${s}px;height:${s}px;left:0;top:0;`; const b = -150 + z; return `<s style="transform:rotateY(${w * 90}deg) translate3d(${x}px,${y}px,${b}px)"><s style="${f}background:${col[c * 3 | 0]}"></s><s style="${f}width:${z}px;background:${col[1]};transform-origin:0 0;transform:rotateY(90deg)"></s><s style="${f}width:${z}px;background:${col[1]};transform-origin:0 0;transform:translateX(${s}px) rotateY(90deg)"></s><s style="${f}height:${z}px;background:${col[2]};transform-origin:0 0;transform:rotateX(-90deg)"></s></s>`; }).join('');
    $$('.cube').forEach(c => { c.innerHTML = h; }); }
  room.addEventListener('pointerdown', e => { rd = [e.clientX, e.clientY]; }); addEventListener('pointerup', () => { rd = null; }); addEventListener('pointercancel', () => { rd = null; });
  room.addEventListener('pointermove', e => { if (!rd) return; stamp('env'); ta -= (e.clientX - rd[0]) * .45; tb = clamp(tb + (e.clientY - rd[1]) * .15, -22, 22); rd = [e.clientX, e.clientY]; });
  const eyes = $$('.cube'), phone = $('phone'); let roomOn = false, clock = 0, persp = 190;
  function roomTick(dt) { clock += dt; const ew = eyes[0].parentNode.clientWidth * .8; if (Math.abs(ew - persp) > 1) { persp = ew; eyes.forEach(c => { c.parentNode.style.perspective = ew + 'px'; }); } const idle = rd || still.matches ? 0 : Math.sin(clock * .7) * 16, a0 = ra; ra += (ta + idle - ra) * .12; rb += (tb - rb) * .12; eyes.forEach((c, i) => { c.style.transform = `translate3d(${i ? -4 : 4}px,0,${persp}px) rotateX(${-rb}deg) rotateY(${ra}deg)`; }); phone.style.transform = `rotateY(${clamp((ra - a0) * 14 + (idle || 0) * .7, -26, 26)}deg) rotateX(${rb * .4}deg)`; }

  // 素材
  let kit = null; const layers = $$('#layers button'); const layer = (b, on) => { press(b, on); kit && kit.set(b.dataset.l, on); };
  layers.forEach(b => { b.onclick = () => { auto = false; stamp('kit'); layer(b, b.getAttribute('aria-pressed') !== 'true'); }; }); let auto = true;
  if (!G) $('layers').style.display = 'none';
  new IntersectionObserver(e => { const on = e[0].isIntersecting; if (on && !kit && G) { try { kit = G.kit(); } catch (_) { } } kit && kit.active(on); if (!on && kit) layer(layers[3], false); }, { rootMargin: '100px' }).observe($('kit'));

  // 操縱
  const me = $('me'), shot = $('shot'), T = $('padT'); let mx = 0, my = 0, px = 31, py = 140, dir = 0, light = true, st = 0, stickMsg = 0;
  const send = (w, txt) => { const p = $(w); p.classList.remove('run'); void p.getBoundingClientRect(); p.classList.add('run'); T.textContent = txt; setTimeout(() => $('esp').classList.add('on'), 380); setTimeout(() => { $('bt').classList.remove('on'); void $('bt').getBoundingClientRect(); $('bt').classList.add('on'); }, 480); setTimeout(() => $('esp').classList.remove('on'), 800); };
  // 兩顆按鈕做三個功能：一切換、二使用；第一個功能再分短按（手電筒）和長按（掌心砲）
  const TOOL = ['手電筒／掌心砲', '雙手砲', '腕部終端'], b2 = $('b2'); let tool = 0, holdT = 0, charged = false;
  const term = v => $('term').classList.toggle('on', v), later = f => setTimeout(f, 700);
  $('b1').onclick = () => { stamp('pad'); const n = tool = (tool + 1) % 3; send('w1', `按鈕一，切換功能：現在是${TOOL[n]}`); later(() => { $('tool').textContent = TOOL[n]; term(false); }); };
  const use = long => {
    const n = tool; stamp('pad');
    if (n === 0 && long) { send('w2', '長按按鈕二再放開：發射掌心砲'); later(() => { st = 1; }); }
    else if (n === 0) { send('w2', `短按按鈕二：${light ? '關掉' : '打開'}手電筒`); later(() => { light = !light; $('cone').style.display = light ? '' : 'none'; }); }
    else if (n === 1) { send('w2', '按鈕二：發射雙手砲'); later(() => { $('beam').setAttribute('opacity', 1); later(() => $('beam').setAttribute('opacity', 0)); }); }
    else { const open = !$('term').classList.contains('on'); send('w2', `按鈕二：${open ? '打開' : '關閉'}腕部終端`); later(() => { if (tool === 2) term(open); }); }
  };
  b2.onpointerdown = () => { charged = fired = false; clearTimeout(holdT); if (tool === 0) holdT = setTimeout(() => { charged = true; b2.classList.add('dn'); T.textContent = '蓄力中，放開就發射'; }, 350); };
  b2.onpointerleave = b2.onpointercancel = () => { clearTimeout(holdT); b2.classList.remove('dn'); if (charged) T.textContent = '沒有發射，再按一次'; charged = false; };
  // 長按在放開的當下就發射；有些手機長按後不會送出 click
  let fired = false; b2.onpointerup = () => { clearTimeout(holdT); b2.classList.remove('dn'); if (charged) { charged = false; fired = true; use(true); } }; b2.oncontextmenu = e => e.preventDefault();
  b2.onclick = () => { if (fired) { fired = false; return; } use(false); };
  joystick($('demoStick'), (x, y) => { mx = x; my = y; if (x || y) stamp('pad'); if ((x || y) && performance.now() - stickMsg > 650) { stickMsg = performance.now(); send('w3', `雙軸搖桿讀到左右 ${x.toFixed(2)}、前後 ${(-y).toFixed(2)}：角色跟著移動`); } });
  const pil = [[18.5, 34.5], [44.5, 34.5], [18.5, 78.5], [44.5, 78.5], [18.5, 122.5], [44.5, 122.5]];
  function padTick(dt) { if (mx || my) { px = clamp(px + mx * 46 * dt, 6, 53); py = clamp(py + my * 46 * dt, 7, 153); pil.forEach(([a, b]) => { const dx = px - a, dy = py - b, r = Math.hypot(dx, dy); if (r < 10) { px = a + dx / (r || 1) * 10; py = b + dy / (r || 1) * 10; } }); dir = Math.atan2(mx, -my) * 57.3; } me.setAttribute('transform', `translate(${px} ${py}) rotate(${dir})`); if (st > 0) { st = Math.max(0, st - dt * 1.6); shot.setAttribute('cy', -(1 - st) * 70); shot.setAttribute('opacity', st > 0 ? 1 : 0); } }

  // 體驗
  const sb = $$('#steps button'), fit = $('fit'); let ft = []; const go = n => { fit.dataset.s = n; sb.forEach((b, i) => press(b, i === n)); }; sb.forEach((b, i) => { b.onclick = () => { ft.forEach(clearTimeout); go(i); }; });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); ft = [1, 2, 3].map(i => setTimeout(() => go(i), i * 1300)); } }, { threshold: .6 }).observe(fit);

  // 素材：進站時逐層亮起
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && kit) { o.disconnect(); layers.slice(0, 3).forEach((b, i) => { layer(b, false); setTimeout(() => auto && layer(b, true), 900 + i * 850); }); } }, { threshold: .55 }).observe($('kit'));

  // 碰撞器
  const wc = $('wall'), g = wc.getContext('2d'); let solid = false, bx = -.1, bt = 0, bump = 0, wallOn = false; $('col').onclick = e => { stamp('bug'); solid = !solid; press(e.currentTarget, solid); e.currentTarget.textContent = solid ? '碰撞器已啟用' : '啟用碰撞器'; bx = -.1; };
  function wallTick(dt) {
    const w = wc.clientWidth, h = wc.clientHeight, D = Math.min(devicePixelRatio, 2); if (!w) return; if (wc.width !== Math.round(w * D)) { wc.width = Math.round(w * D); wc.height = Math.round(h * D); } g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h); bt += dt; bump = Math.max(0, bump - dt * 3);
    const X = .56, hit = solid && bx > X - .085; if (hit) { bx = X - .085 - .09; bump = 1; } else bx += dt * .26; if (bx > 1.12) bx = -.1; const gy = h * .8, u = h * .0095, x = bx * w, inside = !solid && bx > X - .07 && bx < X + .2;
    g.fillStyle = '#26272d'; for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) g.fillRect(i * w / 12 + 1.5, j * gy / 6 + 1.5, w / 12 - 3, gy / 6 - 3); g.fillStyle = '#ffe100'; g.fillRect(0, gy, w, h * .025); g.fillStyle = '#3b3d45'; g.fillRect(0, gy + h * .025, w, h);
    const man = () => { const s = Math.sin(bt * 11) * 6 * u, by = gy - 17 * u; g.strokeStyle = '#0c0c0e'; g.lineCap = 'round'; g.lineWidth = 5.4 * u; g.beginPath(); g.moveTo(x, by); g.lineTo(x + s, gy - 2.6 * u); g.moveTo(x, by); g.lineTo(x - s, gy - 2.6 * u); g.stroke(); g.strokeStyle = '#12a5d1'; g.lineWidth = 11 * u; g.beginPath(); g.moveTo(x, by - 2 * u); g.lineTo(x + 1.5 * u, by - 15 * u); g.stroke(); g.lineWidth = 4 * u; g.beginPath(); g.moveTo(x + u, by - 14 * u); g.lineTo(x + 11 * u, by - 8 * u); g.stroke(); g.strokeStyle = '#ffe100'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(x - 3 * u, by - 1 * u); g.lineTo(x - 1.4 * u, by - 16 * u); g.stroke(); g.fillStyle = '#e7b491'; g.beginPath(); g.arc(x + 2 * u, by - 27 * u, 6.4 * u, 0, 7); g.fill(); g.fillStyle = '#17181c'; g.beginPath(); g.arc(x + u, by - 29.5 * u, 6.6 * u, 3, 6.3); g.fill(); g.fillStyle = '#4a4c57'; g.fillRect(x + 1 * u, by - 31 * u, 10.5 * u, 7 * u); g.fillStyle = '#ff5a3c'; g.fillRect(x + 4 * u, by - 30 * u, 1.8 * u, 5 * u); };
    if (!inside) man(); const wx = X * w, ww = w * .13; g.fillStyle = '#7d8798'; g.fillRect(wx, h * .1, ww, gy - h * .1); g.fillStyle = '#5c6575'; for (let j = 0; j < 9; j++) { g.fillRect(wx, h * .1 + j * (gy - h * .1) / 9, ww, 2); g.fillRect(wx + (j % 2 ? .35 : .7) * ww, h * .1 + j * (gy - h * .1) / 9, 2, (gy - h * .1) / 9); }
    if (inside) { g.save(); g.globalAlpha = .55; man(); g.restore(); } if (solid) { g.strokeStyle = '#5fe07a'; g.lineWidth = 3 + bump * 5; g.setLineDash([10, 6]); g.strokeRect(wx, h * .1, ww, gy - h * .1); g.setLineDash([]); }
    g.fillStyle = '#fff'; g.font = '700 15px "Noto Sans TC","Noto Sans CJK TC",sans-serif'; g.fillText(solid ? '碰到牆就停下來' : '沒有碰撞器，直接走進牆裡', 16, h - 16);
  }
  const see = (el, f) => new IntersectionObserver(e => f(e[0].isIntersecting)).observe(el); let padOn = false; see(wc, v => { wallOn = v; }); see($('pad'), v => { padOn = v; }); see(room, v => { roomOn = v; });

  // 光源與流暢度（示意）
  const pc = $('perf'), h2 = pc.getContext('2d'); let lamps = 9, shade = true, perfOn = false, pt = 0, acc = 0; $('lamps').oninput = e => { lamps = +e.target.value; $('lampN').textContent = lamps; stamp('bug'); perfSay(); }; $('shade').onclick = e => { shade = !shade; press(e.currentTarget, shade); e.currentTarget.textContent = shade ? '即時陰影：開' : '即時陰影：關'; stamp('bug'); perfSay(); };
  const gap = () => Math.max(0, lamps * (shade ? 1 : .35) - 3) * .034; const perfSay = () => { const v = gap(); $('perfT').textContent = v < .02 ? '很順，無人機飛得連續' : v < .12 ? '開始掉格，看得出停頓' : '很卡，轉頭會不舒服'; }; perfSay(); see(pc, v => { perfOn = v; });
  function perfTick(dt) {
    pt += dt; acc += dt; if (acc < gap()) return; acc = 0; const w = pc.clientWidth, h = pc.clientHeight, D = Math.min(devicePixelRatio, 2); if (!w) return; if (pc.width !== Math.round(w * D)) { pc.width = Math.round(w * D); pc.height = Math.round(h * D); } const g = h2; g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#101116'; g.fillRect(0, 0, w, h); const gy = h * .8; g.fillStyle = '#1f2128'; g.fillRect(0, gy, w, h);
    const X = w * (.5 + Math.sin(pt * 1.4) * .4), Y = h * (.42 + Math.sin(pt * 3.1) * .08), L = Array.from({ length: lamps }, (_, i) => w * (i + .5) / lamps);
    L.forEach((x, i) => { const r = g.createLinearGradient(0, h * .08, 0, gy), c = ['255,225,0', '18,165,209', '226,59,240'][i % 3]; r.addColorStop(0, `rgba(${c},.6)`); r.addColorStop(1, `rgba(${c},.1)`); g.fillStyle = r; const u = h * .2; g.beginPath(); g.moveTo(x - 6, h * .08); g.lineTo(x + 6, h * .08); g.lineTo(x + u, gy); g.lineTo(x - u, gy); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 9, h * .05, 18, 6); if (shade) { const sx = X + (X - x) * (gy - Y) / (Y - h * .06); g.fillStyle = 'rgba(0,0,0,.38)'; g.beginPath(); g.ellipse(sx, gy + h * .07, h * .1, h * .025, 0, 0, 7); g.fill(); } });
    const s = h * .075; g.fillStyle = '#c5d2de'; g.beginPath(); g.ellipse(X, Y, s * 1.15, s * .8, 0, 0, 7); g.fill(); g.strokeStyle = '#c5d2de'; g.lineWidth = s * .28; g.beginPath(); g.moveTo(X - s * 2, Y - s * .7); g.lineTo(X - s * .7, Y); g.moveTo(X + s * 2, Y - s * .7); g.lineTo(X + s * .7, Y); g.stroke(); g.fillStyle = '#8fdcff'; g.fillRect(X - s * 2.7, Y - s, s * 1.5, 3); g.fillRect(X + s * 1.2, Y - s, s * 1.5, 3); g.fillStyle = '#ff4a2b'; g.beginPath(); g.arc(X, Y, s * .36, 0, 7); g.fill();
  }

  // 頭盔牆
  const views = ['c1', 'c2', 'c3', 'c5'], F = $('faces'); F.innerHTML = Array.from({ length: 15 }, (_, i) => `<button aria-label="看第 ${i + 1} 位眼前的畫面"><img src="img/f${i + 17}.webp" alt="" loading="lazy"><img src="img/${views[(i * 3 + (i / 5 | 0)) % 4]}.webp" alt="" loading="lazy"></button>`).join('');
  const fb = [...F.children]; fb.forEach(b => { b.onclick = () => b.classList.toggle('in'); if (matchMedia('(hover:hover)').matches) { b.onpointerenter = () => b.classList.add('in'); b.onpointerleave = () => b.classList.remove('in'); } });
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !still.matches) { o.disconnect(); fb.forEach((b, i) => { const d = (i % 5 + (i / 5 | 0)) * 110; setTimeout(() => b.classList.add('in'), 400 + d); setTimeout(() => b.classList.remove('in'), 1500 + d); }); } }, { threshold: .4 }).observe(F);

  // 主迴圈
  let last = performance.now(); function tick(n) { const dt = Math.min(.05, (n - last) / 1000); last = n; poster(); if (scrollY + innerHeight > top0 && scrollY < top0 + high) run(1 - Math.exp(-dt * 10)); if (roomOn) roomTick(dt); if (padOn) padTick(dt); if (wallOn) wallTick(dt); if (perfOn) perfTick(dt); requestAnimationFrame(tick); }
  poster(true); requestAnimationFrame(tick);
}
