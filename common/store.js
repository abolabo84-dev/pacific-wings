// 🧹 12/2：どの ゲームも 開くたびに ログの 写し（yuujin…Log_日時）を 1本 ふやし、消して いたのは 江戸の 町だけ だった（11/29）。
//   同じ サイトの ゲームは 電話の 中の 入れもの（localStorage）を 分けあう。写しが たまると セーブが 入らなく なる
//   （11/25 の 夜、監督の 電話で 江戸の セーブが 通らなく なった）。ログは クラウドに 送って あるので、電話の 写しは 新しい 方から 5本だけ 残す。
// つかいかた（各ゲームの はじめの <script> より 前に 1行）：<script src="../common/store.js"></script>
//   YuStore.set(key, text) → true（入った）／ エラー（写しを ぜんぶ 消して もう一度 入れても だめだった）
// ponytail: 写しは 5本, クラウドに 届かない 回が 出たら「送れた ぶんだけ 消す」に
(function () {
  'use strict';
  var RX = /^yuujin[A-Za-z]*Log_/;
  function keys() {
    var a = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && RX.test(k)) a.push(k); } } catch (e) {}
    return a.sort(function (p, q) { return p.slice(p.indexOf('_')).localeCompare(q.slice(q.indexOf('_'))); });   // _ の あとが 日時＝古い 順
  }
  function prune(keep) {
    var ks = keys(), gone = ks.slice(0, Math.max(0, ks.length - keep));
    gone.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    return gone.length;
  }
  function set(k, v) {
    try { localStorage.setItem(k, v); return true; } catch (e) {}
    prune(0);   // いっぱい → ログの 写しを 消して もう一度（セーブの ほうが 大事）
    try { localStorage.setItem(k, v); return true; } catch (e2) { return e2; }
  }
  var gone = 0; try { gone = prune(5); } catch (e) {}
  window.YuStore = { keys: keys, prune: prune, set: set, gone: gone };
})();
