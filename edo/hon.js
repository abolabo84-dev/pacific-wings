// 📖 本（hon.js）— 12/16 監督 06:48〜06:50「本を書ける／本の種類…／本屋さんを作って／本を買える／家具に机を作って机で本を読んだり描いたり出来る」
// 12/16 パパ「OKそれでいこう」：机で書く → 日記（暮らし物）は 引き出しに しまう／ほかの 本は 版元に 持ちこめる（つくる 順番の 2）／本屋・貸本屋（順番の 3）
// この ファイルは 順番の 1：机で 書く・描く・引き出しで 読む。原典： ../../原本/1216_監督のSMS/書きおこし.md ／ 江戸の 出版の 下調べ：~/.claude/research/edo-shuppan.md
// ⚠ 本の 種類の 名前は 監督の ことば そのまま。12/16 17:21 監督「そう軍記物」→ パパ「軍記物と軍記俳句物に変えて」（もとは 兵記物・兵記俳句物。k は 保存に 入って いるので 変えない）
// 順番の 2（12/17）：本屋。12/16 監督 16:08「2ア」＝自分で 書いた 本は 本屋に ならぶ → パパ 12/17「きみのおすすめですすめて」
//   ・版元と 本屋は 1軒（江戸で 出た 絵入りの 本を 作る 版元＝地本問屋が そのまま 売る 店：edo-shuppan.md【辞典】）
//   ・日記（暮らし物）は 持ちこめない（江戸の 日記は 本に ならず 手書きの まま 残った ものが 中心：同【辞典】）→ 主人が やんわり 断る。説明は しない
//   ・持ちこんだ 本は かならず 出して もらえる・お金は もらわない（原稿料の 話は 俗説が 多い）。表に 作者の 名前（実名を 書かせる 触：同【辞典】）
//   ⚠ こちらの 決め：刷りあがるまで 3日・店の 本は 1冊 6文（「黄表紙 1冊 6文」は 典拠なしの 話 → ゲームの 決めと して 使う）・店の 本 6冊の 題と 中身と 作者の 名（ぜんぶ 作り話・作り名。昔の 本の 中身は 書かない）
//   ⚠ 版元が 刷る 費用を 出したかは 調べで「推定」どまり → 画面には 書かない
// 順番の 3（12/17）：貸本屋。パパ 12/17「貸本屋もすすめて」（12/16 の おすすめ「本屋では 買い、貸本屋からは 安く 借りる。自分の 本が 出た あとは、貸本屋が 背負って 町を 回る」）
//   ・貸本屋は 本を 背負って 得意先を 回った／楽しみの 本は 買うより 借りるのが ふつう／見料は 新刊で 売り値の 6分の1ほど（edo-shuppan.md【辞典】「一概には いえないが」）
//   ・机に むかうと 表で 声が する → 呼ぶと 背中の 本を 見せる。借りた 本は 引き出しに 入り、日が たつと 引き取られる（引き取りは 机に むかった ときに 分かる）
//   ⚠ こちらの 決め：毎日 来る（富くじ売りと 同じ）・1冊 1文（6文の 6分の1）・5日で 引き取り（調べは 15日。ゲームの 日の 進みに 合わせて 短く）・おくれても 何も 取られない・
//     貸本屋の 本 4冊の 題と 中身と 作者の 名（ぜんぶ 作り話・作り名。昔の 本や 有名な 計略の 話は 使わない）・自分の 本を 背負って いる という せりふ（売れゆきや 評判は 言わない）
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
    BOOK_MAX: 30, E_MAX: 12, LEN: 800, TITLE: 20, PX: 200, PRICE: 6, PUB_DAYS: 3, RENT: 1, RENT_DAYS: 5,
    STORE: [   // 店の 本（作り話）。id は 保存に 入るので 変えない
      { id: 's1', k: 'heiki', t: '霧の 峠の 合戦', by: '松風軒 岩男', b: 'むかし、霧の 深い 峠を はさんで、東の 国と 西の 国が にらみあって いた。\n東の 大将は 力じまんの 大男。西の 大将は 小がらだが 知恵が あった。\n夜明け前、西の 兵は たいまつを 木の えだに くくりつけ、山の 上に ずらりと ならべた。\n霧の むこうに 火の 列を 見た 東の 大将は「敵は 山ほど いるぞ」と 思いこみ、あわてて 兵を 引いた。\n朝に なって 霧が 晴れると、山の 上には 木と たいまつが あるばかり。\n西の 大将は 一本の 矢も はなたずに 峠を 守った という。' },
      { id: 's2', k: 'heiki', t: '橋の 上の 名のり', by: '竹林亭 虎丸', b: '大川に かかる 一本橋の まん中で、若武者が 馬を とめた。むこう岸には 敵の 軍勢。\n「われこそは 山里の 小太郎。腕に おぼえの ある 者は 出て こい」\n敵の 中から、白い ひげの 老武者が 進み出た。\n二人は 橋の 上で 槍を あわせる こと 三十合。日が かたむいても 勝負が つかない。\n老武者は 槍を おさめて 笑った。「みごとな 腕だ。きょうは ここまでに しよう」\n小太郎も 槍を 引いた。二人は たがいに 頭を 下げ、それぞれの 陣へ 帰って いった。' },
      { id: 's3', k: 'renai', t: '橋の たもとの かんざし', by: '花の家 小梅', b: 'お花見の 帰り、お糸は 橋の たもとで かんざしを 落とした。\nひろって くれたのは、紙問屋で はたらく 新吉 だった。\n「これ、あんたのだろう」\n新吉は それだけ 言うと、赤い 顔で 走って いった。\nつぎの 日から、お糸は 用も ないのに 橋を わたる ように なった。\n新吉も また、遠まわりを して 橋を 通る ように なった。\n二人が やっと ことばを かわしたのは、桜が すっかり 葉に なった ころ だった。' },
      { id: 's4', k: 'renai', t: '雨やどり', by: '夕立庵 雨蛙', b: '夕立に ふられて、お春は 茶店の のきに かけこんだ。\n先に 雨やどりを して いた 若い 大工が、だまって はしに よって くれた。\n雨は なかなか やまない。二人は ならんで 雨を 見て いた。\n「……よく ふるね」\n「……ほんとに」\nそれきり 話は つづかなかったが、雨が あがった とき、お春は なんだか 名ごりおしかった。\n大工は 道具箱を かついで 言った。「この 茶店、だんごが うまいんだ。また 来ると いい」\nお春は つぎの 日、だんごを 食べに 行った。' },
      { id: 's5', k: 'heikiku', t: 'いくさの 句', by: '朝霧軒 兜丸', b: '陣太鼓　朝霧 やぶる　鬨の 声\nかぶと ぬぐ　ひたいに 風の　すずしさよ\n勝ちいくさ　馬も いななく　夕日かな' },
      { id: 's6', k: 'renaiku', t: '恋の 句 あつめ', by: '川ばた亭 柳風', b: 'ふみを 書く　筆が ふるえて　墨 にじむ\nすれちがう　そでの 香りに　ふりかえる\n待つ 宵の　月は ゆっくり　のぼりけり' } ],
    KASHI: [   // 貸本屋が 背負って いる 本（作り話）。id は 保存に 入るので 変えない
      { id: 'k1', k: 'heiki', t: 'めし炊きの 手がら', by: '大風呂敷 包兵衛', b: '山の 上の とりでは、もう 十日も 敵に かこまれて いた。\n味方も 敵も、はらが へって 力が 出ない。\nめし炊きの 権助は、のこった みそを ぜんぶ 大なべに 入れて、ぐらぐらと 煮た。\nいい においが 風に のって、ふもとの 敵の 陣まで ながれて いった。\nやがて 敵の 兵が、槍の かわりに おわんを 持って、ぞろぞろと 坂を のぼって 来た。\n「一ぱい、分けて くれんか」\n権助は だまって 汁を よそった。敵も 味方も、ならんで 汁を すすった。\nはらが ふくれると、だれも 戦う 気が しなく なった。\nその 日の うちに、敵は 陣を たたんで 国へ 帰った という。' },
      { id: 'k2', k: 'heiki', t: '雪玉 合戦', by: '石ころ庵 ころ助', b: '雪の ふる 夜、山の 上の 見はり小屋に、足軽の 三吉が ひとり のこされた。\nふと 見ると、白い 着物の 敵が、坂を そろり そろりと のぼって 来る。\n味方を よぶ ひまは ない。三吉は 足もとの 雪を 丸めて、ごろりと ころがした。\n雪玉は ころがる うちに どんどん 大きく なり、家ほどに なって 坂を 下った。\n「うわあ、山が おちて くるぞ」\n敵は 雪まみれに なって、ふもとまで すべり おちた。\nけがを した 者は ひとりも いない。ただ、みんな くしゃみが 止まらなかった。\n朝に なって、殿さまは 三吉に ほうびの もちを 三つ くれた。' },
      { id: 'k3', k: 'renai', t: 'とどかない ふみ', by: '夜なべ堂 あくび', b: '筆屋の おちよは、魚屋の 三太に ふみを 書いた。けれど、はずかしくて 自分では わたせない。\nそこで、となりの 子に だんごを 一本 やって、とどけて もらう ことに した。\nところが 子どもは、まちがえて ご隠居の 家に とどけて しまった。\nご隠居は ふみを 読んで、「わしも まだまだ すてた もんじゃ ない」と 大よろこび。\nおちよが まっさおに なって いると、当の 三太が ひょっこり やって 来た。\n「ご隠居が、これは おまえ あての ふみだろうって。……すまねえ、おれは 字が 読めねえんだ。読んで くれねえか」\nおちよは 自分の 書いた ふみを、まっかな 顔で 読みあげる ことに なった。' },
      { id: 'k4', k: 'heikiku', t: '雪の 陣', by: 'ほたる庵 ともし', b: '雪の 朝　のろし ひとすじ　立ちのぼる\nたき火 して　敵も 味方も　手を かざす\n春を 待つ　よろいの 上に　雪 つもる' } ] };   // ⚠ 数は こちらの 決め（入れものを いっぱいに しない ため）
  const KD = k => H.KINDS.find(q => q.k === k) || H.KINDS[0];
  const st = () => { if (!S.hon) S.hon = { books: [], e: [] }; if (!S.hon.got) S.hon.got = []; if (!S.hon.rent) S.hon.rent = []; return S.hon; };   // got＝買った 店の 本の id／rent＝借りて いる 本 { id, d：引き取りの 日 }
  const SB = id => H.STORE.find(q => q.id === id) || H.KASHI.find(q => q.id === id);
  // 日が たった 貸本は 貸本屋が 引き取る（机に むかった ときと 引き出しを あけた ときに 見る）。引き取った 本を 返す
  const back = () => { const h = st(), out = h.rent.filter(r => S.day >= r.d); if (!out.length) return [];
    h.rent = h.rent.filter(r => S.day < r.d); logEvent('hon_back', { ids: out.map(r => r.id), day: S.day, left: h.rent.length }); save(); if (window.uchiRedraw) uchiRedraw();
    return out.map(r => SB(r.id)).filter(Boolean); };
  const ymd = day => { const c = calOf(day || 1); return `${c.m}月${c.d}日`; };
  const br = s => esc(s).replace(/\n/g, '<br>');
  // 🪞 本を 読む 札では 金の シルエットを 出さない（12/17：長い 文の 上に 自分の ふちが 重なって 読みにくかった。パパ 12/15「場面によっては 透けてない方が いい」。index.html の sheet() が 付ける 印 nosil を 足す だけ）
  const quiet = () => { const s = document.getElementById('sheet'); if (s) s.classList.add('nosil'); };
  let W = null;   // 書きかけ

  // ---- 机 ----
  H.desk = () => { const gone = back(), h = st(), any = h.books.length || h.e.length || h.got.length || h.rent.length; logEvent('hon_desk', { books: h.books.length, e: h.e.length, rent: h.rent.length, gone: gone.length });
    sheet(`<h2>📖 机</h2><p class="hint say">墨を すって、紙を ひろげた。${gone.length ? `<br>貸本屋が 寄って、${gone.map(q => `「${esc(q.t)}」`).join('')}を 引き取って いった。` : ''}<br>表で 声が する。「貸本屋で ござい」</p><div class="row">` +
      `<button onclick="HON.write()">✍ 本を 書く</button><button onclick="HON.draw()">🖌 絵を 描く</button>` +
      `<button ${any ? '' : 'disabled'} onclick="HON.drawer()">🗄 引き出しを あける${any ? '' : '（まだ 何も ない）'}</button><button onclick="HON.kashi()">🎒 貸本屋を 呼ぶ</button></div>${okBtn2}`); };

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
  H.drawer = () => { back(); const h = st(); logEvent('hon_drawer', { books: h.books.length, e: h.e.length, rent: h.rent.length });
    sheet(`<h2>🗄 引き出し</h2><div class="row">` +
      h.books.map(bk => `<button onclick="HON.read(${bk.id})">${KD(bk.k).e} ${esc(bk.t)}</button>`).join('') +
      h.got.map(SB).filter(Boolean).map(q => `<button onclick="HON.readS('${q.id}', 'drawer')">${KD(q.k).e} ${esc(q.t)}<br><span style="font-size:.82em;font-weight:normal;white-space:nowrap">${esc(q.by)} 作</span></button>`).join('') +
      h.rent.map(r => SB(r.id)).filter(Boolean).map(q => `<button onclick="HON.readS('${q.id}', 'drawer')">${KD(q.k).e} ${esc(q.t)}<br><span style="font-size:.82em;font-weight:normal;white-space:nowrap">${esc(q.by)} 作　借りて いる</span></button>`).join('') +
      h.e.map(p => `<button onclick="HON.look(${p.id})" style="padding:4px"><img src="${p.src}" alt="絵" style="width:64px;height:64px;display:block"></button>`).join('') +
      `<button onclick="HON.desk()">机に もどる</button></div>`); };
  H.read = id => { const bk = st().books.find(q => q.id === id); if (!bk) return H.drawer(); const q = KD(bk.k), p = bk.e != null && st().e.find(x => x.id === bk.e);
    logEvent('hon_read', { kind: bk.k, mine: 1 });
    sheet(`<h2>${q.e} ${esc(bk.t)}</h2><p class="hint">${q.n}・${ymd(bk.day)}・${esc(bk.by || '')} 作${bk.pub ? (S.day >= bk.pub ? '・本屋に ならんで いる' : '・本屋で 彫って いる') : ''}</p>` + (p ? `<img src="${p.src}" alt="絵" style="width:160px;height:160px;display:block;margin:6px auto;border:1px solid #c9a86a">` : '') +
      `<p class="hint say" style="${q.ku ? 'text-align:center' : ''}">${br(bk.b)}</p><div class="row"><button onclick="HON.drawer()">引き出しに もどす</button><button onclick="HON.tear(${bk.id})">🗑 やぶって 捨てる</button></div>`); quiet(); };
  H.look = id => { const p = st().e.find(x => x.id === id); if (!p) return H.drawer(); logEvent('hon_look', {});
    sheet(`<h2>🖼 絵</h2><img src="${p.src}" alt="絵" style="width:200px;height:200px;display:block;margin:6px auto;border:1px solid #c9a86a"><p class="hint">${ymd(p.day)}に 描いた</p><div class="row"><button onclick="HON.drawer()">引き出しに もどす</button><button onclick="HON.tear(${p.id}, 1)">🗑 やぶって 捨てる</button></div>`); };
  // 捨てるのは もう一度 聞いてから（書いた 物は 取りもどせない）
  H.tear = (id, pic) => sheet(`<h2>🗑 ほんとうに 捨てる？</h2><p class="hint">捨てた ものは もどって こない${!pic && (st().books.find(q => q.id === id) || {}).pub ? '。本屋の 棚からも なくなる' : ''}</p><div class="row two"><button onclick="HON.tear2(${id}, ${pic ? 1 : 0})">捨てる</button><button onclick="HON.${pic ? 'look' : 'read'}(${id})">やめる</button></div>`);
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

  // ---- 📚 本屋（順番の 2）：店の 本を 買う・書いた 本を 見せる（刷って 店に ならべて くれる）----
  const sub = t => `<br><span style="font-size:.82em;font-weight:normal;white-space:nowrap">${t}</span>`;   // 2行目：作者と 値段（12/17 1行だと「6／文」で 折れた）
  const mine = () => st().books.filter(bk => bk.pub && S.day >= bk.pub), carving = () => st().books.filter(bk => bk.pub && S.day < bk.pub);
  H.shop = () => { const h = st(), fresh = mine().filter(bk => !bk.seen), c = carving().length;
    fresh.forEach(bk => { bk.seen = 1; }); if (fresh.length) save();
    logEvent('honya', { mine: mine().length, carving: c, got: h.got.length, fresh: fresh.length });
    const say = fresh.length ? `主人「${esc(S.name)}さん、「${esc(fresh[0].t)}」が 刷りあがったよ。ほら、そこの 棚に ならんで いる」`
      : c ? '主人「あんたの 本は いま 彫って いる ところだ。もう 少し 待ちな」' : '主人「いらっしゃい。刷りたての 本が そろって いるよ」';
    sheet(`<h2>📚 本屋</h2><p class="hint say">${say}</p><p class="hint">いま 💰 ${S.mon}文</p><div class="row">` +
      `<button onclick="HON.shelf()">📚 棚の 本を 見る</button><button onclick="HON.bring()">✍ 書いた 本を 見せる</button></div>${okBtn2}`, 'shop'); };
  H.shelf = () => { const h = st();
    sheet(`<h2>📚 本屋の 棚</h2><p class="hint">いま 💰 ${S.mon}文</p><div class="row">` +
      mine().map(bk => `<button onclick="HON.readM(${bk.id})">${KD(bk.k).e} ${esc(bk.t)}${sub(`${esc(bk.by || S.name)} 作`)}</button>`).join('') +
      H.STORE.map(q => h.got.includes(q.id) ? `<button onclick="HON.readS('${q.id}', 'shelf')">${KD(q.k).e} ${esc(q.t)}${sub(`${esc(q.by)} 作　もう 買った`)}</button>`
        : `<button ${S.mon >= H.PRICE ? '' : 'disabled'} onclick="HON.buy('${q.id}')">${KD(q.k).e} ${esc(q.t)}${sub(`${esc(q.by)} 作　<span class="cost">${H.PRICE}文</span>`)}</button>`).join('') +
      `<button onclick="HON.shop()">もどる</button></div>`, 'shop'); };
  H.buy = id => { const q = SB(id), h = st(); if (!q || h.got.includes(id) || S.mon < H.PRICE) return H.shelf();
    S.mon -= H.PRICE; h.got.push(id); logEvent('hon_buy', { id, kind: q.k, mon: H.PRICE, left: S.mon, n: h.got.length });
    news(`${KD(q.k).e} 本屋で「${q.t}」を 買った（${H.PRICE}文）。`, 'good'); save(); if (window.refresh) refresh(); H.readS(id, 'shelf'); };
  // 店の 本を 読む（from：'shelf'＝本屋の 棚／'drawer'＝机の 引き出し）
  H.readS = (id, from) => { const q = SB(id), to = from === 'drawer' ? 'drawer' : from === 'kashi' ? 'kashi' : 'shelf';
    if (!q || (H.KASHI.includes(q) && !st().rent.some(r => r.id === id))) return H[to]();   // 引き取られた 貸本は 読めない
    const kd = KD(q.k);
    logEvent('hon_read', { kind: q.k, mine: 0, id, from });
    sheet(`<h2>${kd.e} ${esc(q.t)}</h2><p class="hint">${kd.n}・${esc(q.by)} 作</p><p class="hint say" style="${kd.ku ? 'text-align:center' : ''}">${br(q.b)}</p>` +
      `<div class="row"><button onclick="HON.${to}()">${to === 'drawer' ? '引き出しに もどす' : '本を とじる'}</button></div>`, to === 'shelf' ? 'shop' : undefined); quiet(); };
  // 棚に ならんだ 自分の 本
  H.readM = id => { const bk = st().books.find(q => q.id === id); if (!bk) return H.shelf(); const q = KD(bk.k), p = bk.e != null && st().e.find(x => x.id === bk.e);
    logEvent('hon_read', { kind: bk.k, mine: 1, from: 'shelf' });
    sheet(`<h2>${q.e} ${esc(bk.t)}</h2><p class="hint">${q.n}・${esc(bk.by || S.name)} 作</p>` + (p ? `<img src="${p.src}" alt="絵" style="width:160px;height:160px;display:block;margin:6px auto;border:1px solid #c9a86a">` : '') +
      `<p class="hint say" style="${q.ku ? 'text-align:center' : ''}">${br(bk.b)}</p><div class="row"><button onclick="HON.shelf()">本を とじる</button></div>`, 'shop'); quiet(); };
  H.bring = () => { const L = st().books.filter(bk => !bk.pub);
    if (!L.length) { logEvent('hon_bring', { n: 0 }); return sheet(`<h2>✍ 書いた 本を 見せる</h2><p class="hint say">主人「見せる ものが できたら 持って おいで。机に むかって、じっくり 書くと いい」</p><div class="row"><button onclick="HON.shop()">もどる</button></div>`, 'shop'); }
    logEvent('hon_bring', { n: L.length });
    sheet(`<h2>✍ どの 本を 見せる？</h2><div class="row">` + L.map(bk => `<button onclick="HON.bring2(${bk.id})">${KD(bk.k).e} ${esc(bk.t)}</button>`).join('') + `<button onclick="HON.shop()">もどる</button></div>`, 'shop'); };
  H.bring2 = id => { const bk = st().books.find(q => q.id === id); if (!bk || bk.pub) return H.bring(); const q = KD(bk.k);
    if (bk.k === 'kurashi') { logEvent('hon_pub_no', { kind: bk.k });
      return sheet(`<h2>${q.e} ${esc(bk.t)}</h2><p class="hint say">主人「こりゃあ 日記だね。日記は 人に 見せる もんじゃ ねえよ。引き出しに しまって おきな」</p><div class="row"><button onclick="HON.bring()">もどる</button></div>`, 'shop'); }
    bk.pub = S.day + H.PUB_DAYS; logEvent('hon_pub', { kind: bk.k, title: bk.t, len: bk.b.length, e: bk.e != null, day: S.day, ready: bk.pub }); save();
    sheet(`<h2>${q.e} ${esc(bk.t)}</h2><p class="hint say">主人「ほう、${q.n}かい。よし、うちで 出そう。彫師に 回すから、三日も すれば 刷りあがって 店に ならぶよ。表には「${esc(bk.by || S.name)} 作」と 入れて おく」</p><div class="row"><button onclick="HON.shop()">もどる</button></div>`, 'shop'); };
  // ---- 🎒 貸本屋（順番の 3）：机に むかって いると 表に 来る。背中の 本を 安く 借りる ----
  H.kashi = () => { back(); const h = st(), M = mine(), fresh = M.filter(bk => !bk.kseen);
    fresh.forEach(bk => { bk.kseen = 1; }); if (fresh.length) save();
    logEvent('kashihon', { rent: h.rent.length, mine: M.length, fresh: fresh.length, mon: S.mon });
    const say = fresh.length ? `貸本屋「${esc(S.name)}さんの「${esc(fresh[0].t)}」、あっしも 仕入れて 背負って いるよ。あちこちの 家へ 持って 回って いる」`
      : '貸本屋「へい、貸本屋で ござい。背中の 本は どれでも 一冊 一文。五日 たったら 引き取りに 来るよ」';
    sheet(`<h2>🎒 貸本屋</h2><p class="hint say">${say}</p><p class="hint">いま 💰 ${S.mon}文</p><div class="row">` +
      M.map(bk => `<button onclick="HON.kashiM(${bk.id})">${KD(bk.k).e} ${esc(bk.t)}${sub(`${esc(bk.by || S.name)} 作`)}</button>`).join('') +
      H.KASHI.map(q => h.rent.some(r => r.id === q.id) ? `<button onclick="HON.readS('${q.id}', 'kashi')">${KD(q.k).e} ${esc(q.t)}${sub(`${esc(q.by)} 作　いま 借りて いる`)}</button>`
        : `<button ${S.mon >= H.RENT ? '' : 'disabled'} onclick="HON.rent('${q.id}')">${KD(q.k).e} ${esc(q.t)}${sub(`${esc(q.by)} 作　<span class="cost">${H.RENT}文</span>`)}</button>`).join('') +
      `<button onclick="HON.desk()">机に もどる</button></div>`); };
  H.rent = id => { const q = H.KASHI.find(x => x.id === id), h = st(); if (!q || h.rent.some(r => r.id === id) || S.mon < H.RENT) return H.kashi();
    S.mon -= H.RENT; h.rent.push({ id, d: S.day + H.RENT_DAYS }); logEvent('hon_rent', { id, kind: q.k, mon: H.RENT, left: S.mon, due: S.day + H.RENT_DAYS, n: h.rent.length });
    news(`${KD(q.k).e} 貸本屋から「${q.t}」を 借りた（${H.RENT}文）。`, 'good'); save(); if (window.refresh) refresh(); if (window.uchiRedraw) uchiRedraw(); H.readS(id, 'kashi'); };
  // 貸本屋が 背負って いる 自分の 本（借りる 物では ない）
  H.kashiM = id => { const bk = st().books.find(q => q.id === id); if (!bk) return H.kashi(); logEvent('kashihon_mine', { kind: bk.k });
    sheet(`<h2>${KD(bk.k).e} ${esc(bk.t)}</h2><p class="hint say">貸本屋「こいつは ${esc(S.name)}さんの 本じゃ ねえか。書いた 当人が 借りる ことは ねえや」</p><div class="row"><button onclick="HON.kashi()">もどる</button></div>`); };
  H.has = () => !!(S && S.hon && (S.hon.books.length || (S.hon.got || []).length || (S.hon.rent || []).length));   // 机の 上に 本を 置くか（3Dの 見た目）
})();
