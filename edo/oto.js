// 🔔 まわりの 音（12/20 パパ「きみのおすすめで」→ 6 まわりの 音・耳確認で 調整）
//   鳴らすもの：雨（外＝ざあざあ・家の 中＝屋根ごしに こもる）／大風（外・強弱が ゆれる）／セミの 声（12/25 パパ「一言に 虫に しないで」→ 見本 A〜D「おｋ」。時期の 表は 下の semi()。秋の 夜の 虫は 12/25 パパ「どの音もいい・組み合わせは おすすめで」→ 下の aki()。録音の 出どころは 📜 この 町の 地図に ついて）／
//   風鈴（じぶんが 蕎麦の 屋台を かついで いる 夜だけ＝舌の 衝撃音＋うなり倍音の 物理合成）／水の 音（舟に 乗って いる あいだ＝波打ち＋低域）。雪の 日は 何も 足さない（静けさ）
//   調べた：「江戸夜蕎麦ウリノ屋体ニハ必ズ一ツ風鈴ヲ釣ル」守貞謾稿 巻6 #40（~/.claude/research/edo-kanban.md）→ 風鈴は 蕎麦の 屋台だけ
//   ⚠ こちらの 決め：音の 大きさ・虫の 時期と 時刻・風鈴の 間・音色。寄席と 芝居小屋の 中は 何も 鳴らさない（噺と 芝居の じゃまを しない）
//   ⚠ 夜回りの 拍子木は 資料が「と 言われる」どまり（edo-shoku.md）→ 入れない
//   音の 大きさは BGM の つまみ（BGM.vol）と「音楽を けす」に したがう（同じ 出口に つなぐ）
(() => {
  const O = { ctx: null, out: null, noise: null, L: {}, last: '', bellT: 0 };
  const has = n => { try { return typeof eval(n) !== 'undefined'; } catch (e) { return false; } };   // ⚠ ほかの script の const（S・BGM・N）は window に 出ない → 名前で 見る
  const G = n => { try { return eval(n); } catch (e) { return undefined; } };
  const log = (t, d) => { try { logEvent(t, d); } catch (e) {} };
  function noiseBuf(c) { const n = c.sampleRate * 3, b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0), xf = Math.min(Math.floor(c.sampleRate * 0.05), n >> 2); let p = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; p = 0.97 * p + 0.03 * w; a[i] = w * 0.5 + p * 3; }   // 白と 茶色の まぜ（ざらつきを へらす）
    for (let i = 0; i < xf; i++) { const t = i / xf; a[n - xf + i] = a[n - xf + i] * (1 - t) + a[i] * t; }   // つなぎ目の ぷつ音を ふせぐ
    return b; }
  // 音の 層：ノイズ → フィルタ → 大きさ。g の 目標へ ゆっくり 寄せる
  function layer(k, f1, f2, q) { const c = O.ctx, s = c.createBufferSource(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), g = c.createGain();
    s.buffer = O.noise; s.loop = true; a.type = 'highpass'; a.frequency.value = f1; b.type = q ? 'bandpass' : 'lowpass'; b.frequency.value = f2; if (q) b.Q.value = q;
    g.gain.value = 0; s.connect(a); a.connect(b); b.connect(g); g.connect(O.out); s.start(0, Math.random() * 2); return (O.L[k] = { s, a, b, g, v: 0 }); }
  function want(k, v, t = 2) { const l = O.L[k]; if (!l) return; if (Math.abs(l.v - v) < 1e-4) return; l.v = v; l.g.gain.setTargetAtTime(v, O.ctx.currentTime, t / 3); }
  // 🦗 セミの 声（録音）：bgm/semi_*.m4a を いる 時に 1度だけ 読みこんで くり返し、大きさで なめらかに 出し入れする
  const SEMI = { min: { v: 0 }, abura: { v: 0 }, nii: { v: 0 }, higu: { v: 0 }, tsuku: { v: 0 }, suzu: { v: 0 }, matsu: { v: 0 }, enma: { v: 0 }, kantan: { v: 0 }, kane: { v: 0 }, kutsu: { v: 0 }, kiri: { v: 0 } };
  function loadSemi(k) { const q = SEMI[k]; if (q.g || q.loading || !O.ctx || q.fail >= 3 || performance.now() < (q.at || 0)) return; q.loading = true;
    fetch((window.__otoBase || '') + `bgm/semi_${k}.m4a`).then(r => { if (!r.ok) throw new Error('http ' + r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((ok, ng) => O.ctx.decodeAudioData(ab, ok, ng)))
      .then(buf => { const s = O.ctx.createBufferSource(), g = O.ctx.createGain(); s.buffer = buf; s.loop = true; g.gain.value = 0;
        s.connect(g); g.connect(O.out); s.start(0, Math.random() * Math.max(1, buf.duration - 1)); q.g = g;
        if (q.v > 0) g.gain.setTargetAtTime(q.v, O.ctx.currentTime, 1.2); log('oto_semi_ok', { k, dur: +buf.duration.toFixed(1) }); })
      .catch(e => { q.loading = false; q.fail = (q.fail || 0) + 1; q.at = performance.now() + 15000; log('oto_err', { at: 'semi_' + k, n: q.fail, msg: String(e && e.message || e) }); }); }
  function wantSemi(m, t = 4) { for (const k in SEMI) { const q = SEMI[k], v = m[k] || 0; if (v > 0 && !q.g) loadSemi(k); if (Math.abs(q.v - v) < 1e-4) continue; q.v = v; if (q.g) q.g.gain.setTargetAtTime(v, O.ctx.currentTime, t / 3); } }
  // どの セミが いつ 鳴くか（旧暦の 月日・clk 0＝明け六つ 600＝暮れ六つ 900＝つぎの 明け六つ）。時期は 今の 暦の 表（目黒区・大場1982・research/edo-mushi.md）を 嘉永3年の 旧暦に 直した
  // ⚠ こちらの 決め：旧暦の 日の 切れ目・朝夕の 長さ・大きさ・重ね方
  function semi(m, d, clk) { const x = m * 100 + d, K = 0.45;
    if (x >= 601 && x <= 810 && (clk < 50 || clk >= 880 || clk >= 530 && clk < 635)) return { higu: 0.9 * K };   // C 朝と 日暮れ：ヒグラシ
    if (clk >= 600) return {};
    if (x >= 515 && x < 615) return { nii: 0.7 * K };                          // A 夏の はじめ
    if (x >= 615 && x < 715) return { abura: 0.55 * K, min: 0.6 * K };         // B 夏ざかり
    if (x >= 715 && x <= 825) return { tsuku: (clk < 300 ? 0.45 : 0.8) * K, min: 0.25 * K };   // D 夏の 終わり（昼すぎに いちばん 鳴く）
    return {}; }
  // 🦗 12/25 秋の 虫（夜）。時期：スズムシ 7月下〜9月末・エンマ 7〜10月・マツムシ 8〜10月・カネタタキ 8〜12月・クツワムシ 8〜9月（今の 暦・research/edo-mushi.md）を 嘉永3年の 旧暦に 直した（7/1＝8月8日・8/1＝9月6日・9/1＝10月5日・10/1＝11月4日）
  // ⚠ こちらの 決め：カンタンと キリギリスの 時期、夜の ふけかた、大きさ、重ね方（一度に 3つまで・主役は 1つ）
  const nami = (now, sec, ph) => 0.5 + 0.5 * Math.sin(now / 1000 / sec * 6.283 + ph);   // 鳴いたり 休んだり
  function aki(m, d, clk, now, w) { const x = m * 100 + d, K = 0.42;
    if (clk < 600) { if (w.road && x >= 520 && x < 801 && clk > 90 && clk < 500) return { kiri: 0.3 * K * (nami(now, 47, 0) > 0.35 ? 1 : 0) }; return {}; }   // 夏の 街道の 草むらの 昼：キリギリス（町なかの セミとは 重ねない）
    if (clk < 625 || clk > 888) return {};   // 日暮れの ヒグラシが 引いてから
    const fuke = clk > 780 ? 0.7 : 1, yoi = clk < 760;   // 夜ふけは しずかに
    if (w.niwa && x >= 801 && x <= 1015) return x <= 925 ? { kantan: 0.42 * K * fuke, kane: 0.28 * K } : { kane: 0.42 * K };   // 屋敷の 庭は しずかめ
    if (x >= 620 && x < 701) return { enma: 0.3 * K * fuke, suzu: 0.22 * K * nami(now, 53, 1) };   // 夏の 終わり：ぽつぽつ 鳴きはじめる
    if (x >= 701 && x <= 805) return { suzu: 0.6 * K * fuke, enma: 0.3 * K, ...(yoi && nami(now, 71, 2) > 0.45 ? { kutsu: (w.road ? 0.2 : 0.1) * K } : {}) };   // 秋の はじめ：スズムシが 主役・宵の口だけ 遠くで クツワムシ
    if (x >= 806 && x <= 905) return { matsu: 0.62 * K * fuke, enma: 0.3 * K, ...(x <= 825 ? { suzu: 0.22 * K } : {}) };   // 秋ざかり：マツムシが 主役
    if (x >= 906 && x <= 925) return { enma: 0.32 * K, kane: 0.34 * K, ...(x <= 915 ? { matsu: 0.25 * K } : {}) };   // 秋の 終わり
    if (x >= 926 && x <= 1025) return { kane: 0.42 * K };   // 冬の 入口：カネタタキ だけ
    return {}; }
  // 🎐 風鈴（物理モデル改良）：舌の 衝撃クリック（8ms）＋ 実際の 鋳鉄・真鍮・びいどろ風鈴の ように わずかに ずれた ペア倍音（うなり）＋ 強弱の ゆれ
  function ringOne(t0, vel) { const c = O.ctx, base = 2280 + (Math.random() - 0.5) * 260;
    // 1) 舌が ふちに 当たる 短い 衝撃音（金属／ガラスの コツッ）
    const cl = c.createBufferSource(), cf = c.createBiquadFilter(), cg = c.createGain();
    cl.buffer = O.noise; cf.type = 'bandpass'; cf.frequency.value = 5200 + Math.random() * 1400; cf.Q.value = 3.2;
    cg.gain.setValueAtTime(0.0001, t0); cg.gain.linearRampToValueAtTime(0.11 * vel, t0 + 0.0015); cg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.014);
    cl.connect(cf); cf.connect(cg); cg.connect(O.out); cl.start(t0, Math.random() * 2, 0.02);
    // 2) うなりを 持つ 二重モード倍音（[比率, 音量, 減衰秒, うなりHz]）
    const modes = [[1.0, 0.042, 2.7, 2.1], [2.01, 0.022, 1.5, 3.4], [2.756, 0.018, 1.05, 4.7], [4.07, 0.009, 0.52, 6.2], [5.43, 0.005, 0.24, 8.1]];
    const pan = c.createStereoPanner ? c.createStereoPanner() : null;
    const bus = c.createGain(); bus.gain.value = 1;
    if (pan) { pan.pan.value = (Math.random() - 0.5) * 0.5; bus.connect(pan); pan.connect(O.out); } else bus.connect(O.out);
    for (const [m, a, d, beat] of modes) {
      for (const sd of [-0.5, 0.5]) { const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = base * m + sd * beat;
        const amp = Math.max(0.0002, a * 0.6 * vel);
        g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(amp, t0 + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + d + 0.06); } } }
  function bell() { const t = O.ctx.currentTime, v = 0.65 + Math.random() * 0.4; ringOne(t, v);
    if (Math.random() < 0.45) ringOne(t + 0.16 + Math.random() * 0.14, v * 0.55); }   // 風で 2回 つづけて 揺れる ことも ある
  function init() { const B = G('BGM'); if (!B || !B.ctx || !B.vol) return false; O.ctx = B.ctx; O.out = O.ctx.createGain(); O.out.gain.value = 1; O.out.connect(B.vol); O.noise = noiseBuf(O.ctx);
    layer('rain', 300, 5200); layer('rainIn', 60, 700); layer('wind', 80, 420, 0.9);
    layer('mizu', 65, 580); layer('mizuLap', 520, 1450, 1.1);   // 水の 音：低い 流れ ＋ 舟ばたの ちゃぷちゃぷ帯域
    log('oto_init', { sr: O.ctx.sampleRate }); return true; }
  function tick() { try {
    const B = G('BGM'), St = G('S');
    if (!B || !B.on || !B.ctx || B.ctx.state !== 'running') return;
    if (!St || !St.day) { if (O.ctx) { for (const k of ['rain', 'rainIn', 'wind', 'mizu', 'mizuLap']) want(k, 0, 0.8); wantSemi({}, 0.8); O.last = ''; } return; }   // タイトルへ もどったら 音を しずめる
    if (!O.ctx && !init()) return;
    const w = (window.edoWhere && window.edoWhere()) || {}, ck = (window.edoClock && window.edoClock()) || {}, wx = has('weatherOf') ? G('weatherOf')(St.day) : 'sun', c = has('calOf') ? G('calOf')(St.day) : { m: 4, d: 1 };
    const title = document.getElementById('start') && document.getElementById('start').classList.contains('on'), work = document.getElementById('work') && document.getElementById('work').classList.contains('on');
    const quiet = title || work || w.room === 'yose' || w.room === 'shibai', inside = !!w.room && !document.body.classList.contains('inyard'), Nn = G('N'), soba = !!(Nn && Nn.k === '蕎麦屋'), night = !!ck.night || !!Nn;
    const rain = !quiet && wx === 'rain', wind = !quiet && !inside && wx === 'wind', mizu = !quiet && (w.ride === 'fune' || w.ride === 'umi'), niwa = document.body.classList.contains('inyard'), hare = !quiet && wx !== 'rain' && wx !== 'snow' && !w.ride, clk = ck.t || 0;
    let bugs = hare && !inside && !Nn && !w.road ? semi(c.m, c.d, clk) : {};
    if (hare && !Object.keys(bugs).length && (!inside || w.room === '_uchi')) { bugs = aki(c.m, c.d, clk, performance.now(), { road: w.road, niwa }); if (inside) for (const k in bugs) bugs[k] *= 0.3; }   // 家の 中では 遠く 聞こえる
    if (hare && w.road && !inside && !Nn && !Object.keys(bugs).length) bugs = semi(c.m, c.d, clk);
    const now = performance.now();
    want('rain', rain && !inside ? 0.032 : 0); want('rainIn', rain && inside ? 0.028 : 0);
    want('wind', wind ? 0.042 + 0.022 * Math.sin(now / 2300) * Math.sin(now / 5100) : 0, 1.2);
    want('mizu', mizu ? 0.055 + 0.022 * Math.sin(now / 1400) : 0, 0.8);
    want('mizuLap', mizu ? 0.028 + 0.018 * Math.max(0, Math.sin(now / 950 + 1.1)) : 0, 0.5);
    wantSemi(bugs);
    if (soba && !quiet && !inside && now > O.bellT) { bell(); O.bellT = now + 2600 + Math.random() * 4400; }
    const sig = [rain && (inside ? 'rainIn' : 'rain'), wind && 'wind', mizu && 'mizu', Object.keys(bugs).join('+'), soba && !inside && 'furin'].filter(Boolean).join(',');
    if (sig !== O.last) { log('oto', { on: sig || null, from: O.last || null, wx, m: c.m, night }); O.last = sig; }
  } catch (e) { if (!O.err) { O.err = 1; log('oto_err', { msg: String(e && e.message || e) }); } } }
  setInterval(tick, 250);
  window.__oto = O; O.SEMI = SEMI; O.semi = semi; O.aki = aki;
})();
