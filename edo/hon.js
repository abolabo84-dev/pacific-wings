// 📖 本（hon.js）— 12/16 監督 06:48〜06:50「本を書ける／本の種類…／本屋さんを作って／本を買える／家具に机を作って机で本を読んだり描いたり出来る」
// 12/16 パパ「OKそれでいこう」：机で書く → 日記（暮らし物）は 引き出しに しまう／ほかの 本は 版元に 持ちこめる（つくる 順番の 2）／本屋・貸本屋（順番の 3）
// この ファイルは 順番の 1：机で 書く・描く・引き出しで 読む。原典： ../../原本/1216_監督のSMS/書きおこし.md ／ 江戸の 出版の 下調べ：~/.claude/research/edo-shuppan.md
// ⚠ 本の 種類の 名前は 監督の ことば そのまま。12/16 17:21 監督「そう軍記物」→ パパ「軍記物と軍記俳句物に変えて」（もとは 兵記物・兵記俳句物。k は 保存に 入って いるので 変えない）
// ⚠ 中身の よしあしは 読めない（AIなし）。だから 書いた 物に 点数や ほめことばを 付けない。書いた 文を そのまま 大事に しまう だけ
// ⚠ 電話の 入れものは 前に いっぱいに なって セーブが 消えた（11/25）。絵は 小さく（200×200）・数に 上限
(function () {
  const H = window.HON = {
    KINDS: [
      { k: 'heiki', n: '軍記物', e: '⚔', d: '合戦の 物語' },
      { k: 'renai', n: '恋愛物', e: '🌸', d: '恋の 話' },
      { k: 'kurashi', n: '暮らし物', e: '🏠', d: '日々の 日記' },
      { k: 'heikiku', n: '軍記俳句物', e: '🏹', d: '戦を 俳句に 表す', ku: 1 },
      { k: 'renaiku', n: '恋愛俳句物', e: '🎐', d: '恋を 俳句に 表す', ku: 1 } ],
    BOOK_MAX: 30, E_MAX: 12, LEN: 800, TITLE: 20, PX: 200 };   // ⚠ 数は こちらの 決め（入れものを いっぱいに しない ため）
  const KD = k => H.KINDS.find(q => q.k === k) || H.KINDS[0];
  const st = () => { if (!S.hon) S.hon = { books: [], e: [] }; return S.hon; };
  const ymd = day => { const c = calOf(day || 1); return `${c.m}月${c.d}日`; };
  const br = s => esc(s).replace(/\n/g, '<br>');
  let W = null;   // 書きかけ

  // ---- 机 ----
  H.desk = () => { const h = st(); logEvent('hon_desk', { books: h.books.length, e: h.e.length });
    sheet(`<h2>📖 机</h2><p class="hint say">墨を すって、紙を ひろげた。</p><div class="row">` +
      `<button onclick="HON.write()">✍ 本を 書く</button><button onclick="HON.draw()">🖌 絵を 描く</button>` +
      `<button ${h.books.length || h.e.length ? '' : 'disabled'} onclick="HON.drawer()">🗄 引き出しを あける${h.books.length || h.e.length ? '' : '（まだ 何も ない）'}</button></div>${okBtn2}`); };

  // ---- 書く：種類 → 題と 中身 ----
  H.write = () => { const h = st();
    if (h.books.length >= H.BOOK_MAX) return sheet(`<h2>✍ 本を 書く</h2><p class="hint">引き出しが いっぱいだ。読みかえして、いらない 本を 捨てると 書ける</p><div class="row"><button onclick="HON.drawer()">🗄 引き出しを あける</button><button onclick="HON.desk()">もどる</button></div>`);
    sheet(`<h2>✍ どんな 本を 書く？</h2><div class="row">` + H.KINDS.map(q => `<button onclick="HON.pen('${q.k}')">${q.e} ${q.n}（${q.d}）</button>`).join('') + `<button onclick="HON.desk()">もどる</button></div>`); };
  H.pen = k => { const q = KD(k); W = { k, t: q.k === 'kurashi' ? `${ymd(S.day)}の 日記` : '', b: '', e: null };
    logEvent('hon_pen', { kind: k }); H.penDraw(); };
  H.penDraw = () => { const q = KD(W.k), h = st(), ku = q.ku && (S.ku || []).length;
    const pics = h.e.length ? `<p class="hint">絵を 入れる：</p><div class="row">` + h.e.map((p, i) => `<button onclick="HON.pick(${i})" style="padding:4px;${W.e === p.id ? 'outline:3px solid #b8892e' : ''}"><img src="${p.src}" alt="絵" style="width:64px;height:64px;display:block"></button>`).join('') + (W.e != null ? '<button onclick="HON.pick(-1)">絵を 入れない</button>' : '') + '</div>' : '';
    sheet(`<h2>${q.e} ${q.n}を 書く</h2>` +
      `<input type="text" id="honT" maxlength="${H.TITLE}" placeholder="題（だい）" value="${esc(W.t)}">` +
      `<textarea id="honB" maxlength="${H.LEN}" rows="8" placeholder="${q.ku ? '五・七・五で 一句ずつ 行を かえて 書こう' : q.k === 'kurashi' ? 'きょう あった こと' : 'ここに 書く'}">${esc(W.b)}</textarea>` + pics +
      `<div class="row">${ku ? '<button onclick="HON.keep(); HON.kuPick()">📜 句帳から 写す</button>' : ''}<button onclick="HON.done()">✅ 書きあげる</button><button onclick="HON.keep(); HON.write()">もどる</button></div>`); };
  H.keep = () => { const t = document.getElementById('honT'), b = document.getElementById('honB'); if (W && t) W.t = t.value; if (W && b) W.b = b.value; };
  H.pick = i => { H.keep(); W.e = i < 0 ? null : st().e[i].id; H.penDraw(); };
  H.kuPick = () => { const L = (S.ku || []).slice(0, 20);
    sheet(`<h2>📜 句帳から 写す</h2><div class="row">` + L.map((x, i) => `<button onclick="HON.kuAdd(${i})" class="say">${esc(x.text || (x.lines || []).join('　'))}</button>`).join('') + `<button onclick="HON.penDraw()">もどる</button></div>`); };
  H.kuAdd = i => { const x = (S.ku || [])[i]; if (x) { const s = x.text || (x.lines || []).join('　'); W.b = (W.b ? W.b.replace(/\n*$/, '\n') : '') + s; logEvent('hon_ku', { kind: W.k }); } H.penDraw(); };
  H.done = () => { H.keep(); const t = W.t.trim().slice(0, H.TITLE), b = W.b.trim().slice(0, H.LEN);
    if (!b) { const e = document.getElementById('honB'); if (e) { e.placeholder = 'まだ 何も 書いて いない'; e.focus(); } return; }
    const q = KD(W.k), bk = { id: Date.now(), k: W.k, t: t || `${q.n}（${ymd(S.day)}）`, b, e: W.e, day: S.day, by: S.name };
    st().books.unshift(bk); logEvent('hon_write', { kind: bk.k, title: bk.t, text: b, len: b.length, e: bk.e != null, n: st().books.length });
    W = null; save(); if (window.uchiRedraw) uchiRedraw();
    sheet(`<h2>${q.e} 書きあげた</h2><p class="hint say">「${esc(bk.t)}」を 机の 引き出しに しまった。</p><div class="row"><button onclick="HON.read(${bk.id})">📖 読みかえす</button><button onclick="HON.desk()">机に もどる</button></div>${okBtn2}`); };

  // ---- 引き出し：本と 絵 ----
  H.drawer = () => { const h = st(); logEvent('hon_drawer', { books: h.books.length, e: h.e.length });
    sheet(`<h2>🗄 引き出し</h2><div class="row">` +
      h.books.map(bk => `<button onclick="HON.read(${bk.id})">${KD(bk.k).e} ${esc(bk.t)}</button>`).join('') +
      h.e.map(p => `<button onclick="HON.look(${p.id})" style="padding:4px"><img src="${p.src}" alt="絵" style="width:64px;height:64px;display:block"></button>`).join('') +
      `<button onclick="HON.desk()">机に もどる</button></div>`); };
  H.read = id => { const bk = st().books.find(q => q.id === id); if (!bk) return H.drawer(); const q = KD(bk.k), p = bk.e != null && st().e.find(x => x.id === bk.e);
    logEvent('hon_read', { kind: bk.k, mine: 1 });
    sheet(`<h2>${q.e} ${esc(bk.t)}</h2><p class="hint">${q.n}・${ymd(bk.day)}・${esc(bk.by || '')} 作</p>` + (p ? `<img src="${p.src}" alt="絵" style="width:160px;height:160px;display:block;margin:6px auto;border:1px solid #c9a86a">` : '') +
      `<p class="hint say" style="${q.ku ? 'text-align:center' : ''}">${br(bk.b)}</p><div class="row"><button onclick="HON.drawer()">引き出しに もどす</button><button onclick="HON.tear(${bk.id})">🗑 やぶって 捨てる</button></div>`); };
  H.look = id => { const p = st().e.find(x => x.id === id); if (!p) return H.drawer(); logEvent('hon_look', {});
    sheet(`<h2>🖼 絵</h2><img src="${p.src}" alt="絵" style="width:200px;height:200px;display:block;margin:6px auto;border:1px solid #c9a86a"><p class="hint">${ymd(p.day)}に 描いた</p><div class="row"><button onclick="HON.drawer()">引き出しに もどす</button><button onclick="HON.tear(${p.id}, 1)">🗑 やぶって 捨てる</button></div>`); };
  // 捨てるのは もう一度 聞いてから（書いた 物は 取りもどせない）
  H.tear = (id, pic) => sheet(`<h2>🗑 ほんとうに 捨てる？</h2><p class="hint">捨てた ものは もどって こない</p><div class="row two"><button onclick="HON.tear2(${id}, ${pic ? 1 : 0})">捨てる</button><button onclick="HON.${pic ? 'look' : 'read'}(${id})">やめる</button></div>`);
  H.tear2 = (id, pic) => { const h = st();
    if (pic) { h.e = h.e.filter(x => x.id !== id); h.books.forEach(bk => { if (bk.e === id) bk.e = null; }); } else h.books = h.books.filter(x => x.id !== id);
    logEvent('hon_tear', { pic: !!pic }); save(); if (window.uchiRedraw) uchiRedraw(); H.drawer(); };

  // ---- 描く：墨と 筆（指でも マウスでも）----
  let D = null;
  H.draw = () => { const h = st();
    if (h.e.length >= H.E_MAX) return sheet(`<h2>🖌 絵を 描く</h2><p class="hint">引き出しが 絵で いっぱいだ。いらない 絵を 捨てると 描ける</p><div class="row"><button onclick="HON.drawer()">🗄 引き出しを あける</button><button onclick="HON.desk()">もどる</button></div>`);
    sheet(`<h2>🖌 絵を 描く</h2><canvas id="honC" width="${H.PX}" height="${H.PX}" style="width:min(78vw,300px);height:min(78vw,300px);display:block;margin:4px auto;background:#f2ecdc;border:2px solid #c9a86a;border-radius:4px;touch-action:none"></canvas>` +
      `<div class="row"><button id="honF" onclick="HON.fude()">筆：ほそい</button><button onclick="HON.wipe()">まっさらに する</button><button onclick="HON.drawDone()">✅ 描きあげる</button><button onclick="HON.desk()">やめる</button></div>`);
    const c = document.getElementById('honC'), x = c.getContext('2d'); x.fillStyle = '#f2ecdc'; x.fillRect(0, 0, c.width, c.height); x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#1a1410';
    D = { c, x, w: 2.5, n: 0, last: null };
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
    c.onpointerdown = e => { e.preventDefault(); c.setPointerCapture(e.pointerId); D.last = at(e); D.n++; x.lineWidth = D.w; x.beginPath(); x.arc(D.last[0], D.last[1], D.w / 2, 0, 7); x.fillStyle = '#1a1410'; x.fill(); };
    c.onpointermove = e => { if (!D.last) return; const p = at(e); x.lineWidth = D.w; x.beginPath(); x.moveTo(D.last[0], D.last[1]); x.lineTo(p[0], p[1]); x.stroke(); D.last = p; };
    c.onpointerup = c.onpointercancel = () => { D.last = null; };
    logEvent('hon_draw_open', {}); };
  H.fude = () => { if (!D) return; D.w = D.w < 4 ? 6 : 2.5; const b = document.getElementById('honF'); if (b) b.textContent = D.w < 4 ? '筆：ほそい' : '筆：ふとい'; };
  H.wipe = () => { if (!D) return; D.x.fillStyle = '#f2ecdc'; D.x.fillRect(0, 0, D.c.width, D.c.height); D.n = 0; };
  H.drawDone = () => { if (!D) return; if (!D.n) return; const src = D.c.toDataURL('image/png'), p = { id: Date.now(), src, day: S.day };
    st().e.unshift(p); logEvent('hon_draw', { strokes: D.n, bytes: src.length, n: st().e.length }); D = null; save();
    sheet(`<h2>🖌 描きあげた</h2><img src="${src}" alt="絵" style="width:160px;height:160px;display:block;margin:6px auto;border:1px solid #c9a86a"><p class="hint say">引き出しに しまった。本を 書く ときに 入れられる。</p><div class="row"><button onclick="HON.desk()">机に もどる</button></div>${okBtn2}`); };
  H.has = () => !!(S && S.hon && S.hon.books.length);   // 机の 上に 本を 置くか（3Dの 見た目）
})();
