const Receipt = (() => {
  const W = 760, INK = '#5b1d42', FONT = 'Round, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
  const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src });
  const art = (g, s = 120) => load('data:image/svg+xml,' + encodeURIComponent(g.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" `)));
  async function make(d) {
    await Promise.race([document.fonts.load('30px Round', '오늘 매출').catch(() => { }), new Promise(ok => setTimeout(ok, 3000))]);
    const [logo, npc, fire, ...ic] = await Promise.all([load('img/logo.png'), load(d.npc), art(px(FIRE)), ...d.stats.map(s => art(s[2]))]);
    const c = document.createElement('canvas'), x = c.getContext('2d'), L = 46, w = W - L * 2, DIM = '#7a3a5f', GAP = 26;
    const box = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h) }, tile = (a, b, w, h, f = '#fff') => { box(a, b - 6, w, h + 12, INK); box(a - 6, b, w + 12, h, INK); box(a, b, w, h, f) };
    const wide = (t, size) => { x.font = `${size}px ${FONT}`; return x.measureText(t).width }, say = (t, a, b, size, color = INK, al = 'left') => { x.font = `${size}px ${FONT}`; x.fillStyle = color; x.textAlign = al; x.fillText(t, a, b); return x.measureText(t).width };
    const cut = (t, size, room) => { const out = ['']; for (const v of t.split(' ')) { const n = (out.at(-1) + ' ' + v).trim(); if (wide(n, size) <= room) { out[out.length - 1] = n; continue } if (out.at(-1)) out.push(''); for (const ch of v) { if (wide(out.at(-1) + ch, size) > room) out.push(''); out[out.length - 1] += ch } } return out };
    const fold = (t, size, room) => { if (!t) return []; let out = cut(t, size, room); const n = out.length; for (let r = room - 6; r > 90; r -= 6) { const o = cut(t, size, r); if (o.length > n) break; out = o } return out };
    const word = fold(d.word, 28, 268), deep = fold(d.inner, 23, 268);
    const dh = deep.length ? 63 + deep.length * 32 : 6, lh = logo ? logo.height / logo.width * 270 : 0, qh = 55 + word.length * 38 + dh, bh = Math.max(290, qh + 60), top = lh + 58, H = top + bh + GAP + 150 + GAP + 322 + GAP + 128 + 50;
    c.width = W * 2; c.height = Math.round(H * 2); x.scale(2, 2); box(0, 0, W, H, '#ffe3ed'); for (let i = 0; i < W; i += 80) box(i, 0, 40, H, '#ffd0e0'); for (let i = 0; i < H; i += 80) box(0, i, W, 40, '#ffbdd455');
    if (logo) x.drawImage(logo, W / 2 - 135, 26, 270, lh); let y = top; tile(L, y, w, bh, d.tint);
    const nh = 270, nw = npc ? npc.width / npc.height * nh : 0; if (npc) x.drawImage(npc, L + 6, y + bh - nh, nw, nh);
    const qw = Math.max(230, ...word.map(s => wide(s, 28)), ...deep.map(s => wide(s, 23))) + 56, qx = L + nw + 40 + Math.max(0, w - nw - 64 - qw) / 2, qy = y + (bh - qh) / 2 + 8, my = qy + qh / 2, tag = wide('오늘의 한마디', 22) + 40, pill = (a, b, w, h, r, f) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fillStyle = f; x.fill(); x.strokeStyle = INK; x.lineWidth = 5; x.lineJoin = x.lineCap = 'round'; x.stroke() };
    pill(qx, qy, qw, qh, 34, '#fff'); x.beginPath(); x.moveTo(qx + 5, my - 20); x.lineTo(qx, my - 20); x.quadraticCurveTo(qx - 6, my - 6, qx - 28, my); x.quadraticCurveTo(qx - 16, my + 15, qx, my + 20); x.lineTo(qx + 5, my + 20); x.fillStyle = '#fff'; x.fill(); x.beginPath(); x.moveTo(qx, my - 20); x.quadraticCurveTo(qx - 6, my - 6, qx - 28, my); x.quadraticCurveTo(qx - 16, my + 15, qx, my + 20); x.stroke();
    pill(qx + (qw - tag) / 2, qy - 21, tag, 40, 20, '#c21e6e'); say('오늘의 한마디', qx + qw / 2, qy + 7, 22, '#fff', 'center'); word.forEach((s, i) => say(s, qx + qw / 2, qy + 67 + i * 38, 28, INK, 'center')); if (deep.length) { const dy = qy + 55 + word.length * 38; box(qx + 28, dy, qw - 56, 2, '#f3c6d8'); say('속마음', qx + qw / 2, dy + 36, 20, '#c21e6e', 'center'); deep.forEach((s, i) => say(s, qx + qw / 2, dy + 70 + i * 32, 23, DIM, 'center')) } y += bh + GAP;
    const sh = 150; tile(L, y, w, sh, '#c21e6e'); const mid = (t, a, size, color, al) => { x.font = `${size}px ${FONT}`; const m = x.measureText('매출기록'); return say(t, a, y + 36 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, size, color, al) }, tw = mid('오늘 매출', L + 28, 26, '#fff'); if (d.fresh) { x.beginPath(); x.roundRect(L + tw + 40, y + 23, 82, 26, 5); x.fillStyle = '#ffd34d'; x.fill(); mid('최고 기록', L + tw + 81, 17, INK, 'center') } const sw = say(d.sum, L + 26, y + 122, 70, '#fff'); say('코인', L + sw + 38, y + 106, 28, '#fff'); if (d.gap) mid(d.gap.replace(/<[^>]*>/g, ''), L + w - 28, 23, '#fff', 'right'); y += sh + GAP;
    tile(L, y, w, 322); say(d.boom, L + 28, y + 48, 32); say(`최고 분노 ${d.peak}%`, L + w - 28, y + 46, 24, DIM, 'right'); const a = L + 28, gw = w - 56, gt = y + 104, gh = 160, P = d.flow.map((v, i) => [a + i / (d.flow.length - 1) * gw, gt + gh * (1 - v / 100)]), hot = x.createLinearGradient(0, gt, 0, gt + gh); hot.addColorStop(0, '#f0214c'); hot.addColorStop(.5, '#ff8a3a'); hot.addColorStop(1, '#ffd98a');
    box(a, gt, gw, 1, '#f3c6d8'); box(a, gt + gh / 2, gw, 1, '#f3c6d8'); x.beginPath(); x.moveTo(a, gt + gh); P.forEach(p => x.lineTo(...p)); x.lineTo(a + gw, gt + gh); x.fillStyle = hot; x.fill(); x.beginPath(); P.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.strokeStyle = INK; x.lineWidth = 3; x.lineJoin = 'round'; x.stroke(); box(a, gt + gh, gw, 3, INK);
    if (fire) d.marks.forEach(m => x.drawImage(fire, Math.max(a - 6, Math.min(a + gw - 32, a + m / 100 * gw - 19)), gt - 40, 38, 38)); say('오픈', a, gt + gh + 34, 23, DIM); say(d.shut, a + gw, gt + gh + 34, 23, DIM, 'right'); y += 322 + GAP;
    d.stats.forEach(([n, k], i) => { const tw = (w - GAP * 2) / 3, a = L + i * (tw + GAP); tile(a, y, tw, 122); if (ic[i]) x.drawImage(ic[i], a + 14, y + 30, 62, 62); say(String(n), a + 88, y + 62, 50, i > 1 && n ? '#d6214f' : INK); say(k, a + 88, y + 98, 23, DIM) }); return c;
  }
  async function talk(d) {
    await Promise.race([document.fonts.load('30px Round', '오늘 매출').catch(() => { }), new Promise(ok => setTimeout(ok, 3000))]);
    const c = document.createElement('canvas'), x = c.getContext('2d'), WW = 1160, L = 46, P = 34, G = 40, l = L + P, w = (WW - l * 2 - G) / 2, logo = await load('img/logo.png');
    const wrap = (t, size, room) => { x.font = `${size}px ${FONT}`; const out = ['']; for (const word of t.split(' ')) { const next = (out.at(-1) + ' ' + word).trim(); if (x.measureText(next).width <= room) { out[out.length - 1] = next; continue } if (out.at(-1)) out.push(''); for (const ch of word) { if (x.measureText(out.at(-1) + ch).width > room) out.push(''); out[out.length - 1] += ch } } return out };
    const col = [[], []], tall = [0, 0], B = d.talks.map(([n, T], i) => T.map((t, j) => { const a = wrap(t.a, 28, w), g = t.tag || '속마음', gw = g.length * 18 + 22, b = t.b ? wrap(t.b, 23, w - 16 - gw) : []; return { n, i, g, gw, c: T.length, a, b, first: !j, h: a.length * 38 + b.length * 34 + (b.length ? 44 : 34) } })).flat(), all = B.reduce((s, b) => s + b.h + (b.first ? 84 : 0), 0);
    let k = 0; for (const b of B) { const top = b.first || !col[k].length; if (!k && tall[0] + (top ? 84 : 0) + b.h / 2 > all / 2 + 46) k = 1; const head = b.first || !col[k].length; col[k].push({ ...b, head }); tall[k] += b.h + (head ? 84 : 0) }
    const lh = logo ? logo.height / logo.width * 280 : 0, top = lh + 64, H = top + 92 + Math.max(...tall) + 24, HH = H + 40;
    c.width = WW * 1.5; c.height = HH * 1.5; x.scale(1.5, 1.5); const box = (a, b, w, h, f) => { x.fillStyle = f; x.fillRect(a, b, w, h) }, say = (t, a, b, size, color = INK, al = 'left') => { x.font = `${size}px ${FONT}`; x.fillStyle = color; x.textAlign = al; x.fillText(t, a, b) };
    box(0, 0, WW, HH, '#ffe3ed'); for (let i = 0; i < WW; i += 80) box(i, 0, 40, HH, '#ffd0e0'); for (let i = 0; i < HH; i += 80) box(0, i, WW, 40, '#ffbdd455');
    if (logo) x.drawImage(logo, WW / 2 - 140, 28, 280, lh); box(L, top - 6, WW - L * 2, H - top + 12, INK); box(L - 6, top, WW - L * 2 + 12, H - top, INK); box(L, top, WW - L * 2, H - top, '#fff'); say('오늘 한 말', l, top + 60, 36, '#c21e6e'); say(`${d.count}개`, WW - l, top + 58, 26, '#7a3a5f', 'right');
    col.forEach((C, k) => { const a = l + k * (w + G); let y = top + 88; for (const b of C) {
      if (b.head) { say(b.n, a, y + 52, 30, '#c21e6e'); const n = x.measureText(b.n).width; say(`${b.c}개`, a + n + 12, y + 51, 22, '#7a3a5f'); box(a, y + 68, w, 3, '#f65597'); y += 84 } else box(a, y, w, 1, '#f3c6d8');
      let q = y + 15; for (const s of b.a) say(s, a, (q += 38) - 9, 28); q += 8; b.b.forEach((s, i) => { q += 34; if (!i) { x.beginPath(); x.roundRect(a, q - 32, b.gw, 32, 16); x.fillStyle = b.g === '속마음' ? '#ffdce9' : '#ffe9a8'; x.fill(); say(b.g, a + b.gw / 2, q - 9.5, 18, b.g === '속마음' ? '#a3134f' : '#6b4300', 'center') } say(s, a + 14 + b.gw, q - 8, 23, '#7a3a5f') }); y += b.h } });
    return c;
  }
  async function save(d, all) {
    const c = await (all ? talk : make)(d), blob = await new Promise(ok => c.toBlob(ok, 'image/png')); if (!blob) throw 0; const file = new File([blob], all ? 'jealous-cafe-lines.png' : 'jealous-cafe.png', { type: 'image/png' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file] }); return 'share' } catch (e) { if (e.name === 'AbortError') return 'stop' }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); return 'down';
  }
  return { make, talk, save };
})();
