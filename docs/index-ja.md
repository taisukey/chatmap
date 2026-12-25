---
title: "chatmap — 1つの JSON から、グラフ／カード／ツリー"
lang: ja
---

<style>
:root{color-scheme:light;
--color-gray:#8e8e95;
--color-gray100:#e8e8ea;
--color-gray980:#070708;
--color-bg:#f7f7f8;
--color-fg:var(--color-gray980);
--color-fg3:var(--color-gray);
--color-line:rgba(7,7,8,.22);
--color-line-soft:rgba(7,7,8,.13);
--hl:#ffff00;
--font-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace}html.dark{--color-bg:#151516;--color-fg:var(--color-gray100);--color-fg3:#9a9aa0;--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13);color-scheme:dark}html.dark{--color-bg:#151516;--color-fg:var(--color-gray100);--color-fg3:#9a9aa0;--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13)}.pg-index *{box-sizing:border-box}html{background-color:var(--color-bg);-webkit-font-smoothing:antialiased}::selection{background:var(--hl);color:#000}.pg-index{background-color:var(--color-bg);color:var(--color-fg);font-family:var(--font-mono);font-size:13px;line-height:22px;margin:0;padding:40px}.pg-index a{color:inherit}.pg-index a:hover{background:var(--hl);color:#000;text-decoration:none}.pg-index :focus-visible{outline:2px solid var(--color-fg);outline-offset:2px}.pg-index .col{max-width:640px}.pg-index .muted{color:var(--color-fg3)}.pg-index .lockup{display:flex;align-items:center;gap:16px}.pg-index .lockup .mark{flex:none;color:var(--color-fg)}.pg-index .lockup .mark svg{height:40px;width:auto;display:block}.pg-index .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-index h1{font-size:15px;margin:28px 0 6px}.pg-index h2{font-size:13px;margin:30px 0 6px}.pg-index p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}.pg-index .btn{display:inline-block;border:1px solid var(--color-fg);padding:6px 14px;text-decoration:none;margin:0 8px 8px 0}.pg-index .btn:hover{background:var(--hl);color:#000;border-color:var(--hl)}.pg-index .card{border:1px solid var(--color-line);padding:10px 14px;margin:0 0 10px}.pg-index .card b{display:block}.pg-index pre{border:1px solid var(--color-line);padding:10px 14px;overflow-x:auto;margin:0 0 10px}.pg-index .card span{color:var(--color-fg3)}.pg-index ul{padding-left:18px;margin:0 0 10px}.pg-index footer{margin-top:44px;color:var(--color-fg3);border-top:1px solid var(--color-line-soft);padding-top:10px}.pg-index .lockup .cursor{animation:kfblink--index 1.1s steps(1) infinite}@keyframes kfblink--index{50%{opacity:0}}.pg-index .lockup .typed{color:var(--color-fg3);font-weight:400}@media (prefers-reduced-motion: reduce){.pg-index .lockup .cursor{animation:none}}.pg-index footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-index footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-index footer.st-foot .ficons a:last-child{margin-right:0}.pg-index footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-index footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-index footer.st-foot .frow:first-child{margin-top:56px}.pg-index footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-index footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-index footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-index footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .muted{opacity:.65}@media (max-width:560px){.pg-index .lockup .word{white-space:normal}.pg-index .lockup{align-items:flex-start}}

.pg-index .kflogo-l,.pg-index .kflogo-d{display:block}.pg-index .kflogo-d{display:none}html.dark .pg-index .kflogo-l{display:none}html.dark .pg-index .kflogo-d{display:block}
</style>

<div class="pg pg-index">
<div class="col">
<p class="muted" style="margin-top:14px">studiotico.com が公開するオープンソースの道具です</p>
<img class="kflogo-l" src="./public/images/logo-light.svg" alt="chatmap ロゴ" width="88" height="88" style="margin:22px 0 2px"><img class="kflogo-d" src="./public/images/logo-dark.svg" alt="chatmap ロゴ" width="88" height="88" style="margin:22px 0 2px" aria-hidden="true">
<h1># chatmap</h1>
<p>1つの JSON を渡せば、グラフ／カード／ツリー。
依存ゼロ、単一 HTML。
One JSON in — graph, cards and tree out. Zero dependencies, one HTML file.</p>
<p><a class="btn" href="examples/chat-ja.html">ライブデモ（日本語）</a><a class="btn" href="examples/chat-en.html">Live demo (EN)</a><a class="btn" href="examples/index-ja.html">作例一覧</a></p>
<p><img src="./public/images/graph-ja.png" alt="chatmap のグラフ表示 — チャットをノードに、関係を辺に、時系列に並べた図" style="max-width:100%;border:1px solid var(--color-line)"></p>
<p class="muted">グラフの顔。ドラッグで動かせて、再生を押すと日ごとに育ちます。カードとツリーはライブデモで1タップです。</p>
<h2>## これは何か</h2>
<p>関係データのための小さなビューアです——チャット、部品、メモ、ノードと辺で書ける物なら何でも。
1つの JSON オブジェクトを渡すと、同じデータを3つの読み方で描きます：</p>
<ul>
<li>対話できるグラフ——ドラッグ、時系列の再生、検索、新着の強調</li>
<li>カード——ざっと眺める読み方</li>
<li>折りたためるツリー——畳んだ状態から読む読み方</li>
</ul>
<p>Node.js も、npm も、組み立ても、CDN も、追跡もありません。HTML ファイルを開けば動きます——オフラインでも、file:// からでも。</p>
<h2>## データの形</h2>
<p>オブジェクト1つを、テンプレートへ差し替えるだけです：</p>
<pre>window.CM_DATA = {
  dates: ["2026-01-01", "2026-01-02"],   // 時系列の軸
  nodes: [
    { id: "main", label: "メインのチャット", cluster: "hub", day: 0, role: "start" },
    { id: "side", label: "サイドのチャット", cluster: "env", day: 1, role: "branch" }
  ],
  edges: [ { a: "main", b: "side", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "サイドのチャットが分岐した" } ]
};</pre>
<p><code>day</code> は <code>dates</code> への添え字、<code>a</code>／<code>b</code> はノードの id、<code>t</code> は branch／handover／recurring／related のどれかです。クラスタがノードをまとめ、day が時系列と新着の強調を動かします。約束はこれだけです。</p>
<h2>## 入手</h2>
<ul>
<li><a href="https://github.com/taisukey/chatmap">GitHub リポジトリ</a>——テンプレート、テスト、README</li>
<li>既定のテンプレート：<a href="https://github.com/taisukey/chatmap/blob/main/assets/chat-map-template-v23.html">assets/chat-map-template-v23.html</a>——ダウンロードしてテキストエディタで開き、<code>window.CM_DATA</code> を探して、その1オブジェクトを自分のデータに差し替え、保存してダブルクリック。それで終わりです。</li>
<li>作り手は <a href="https://studiotico.com/">Studio Tico</a></li>
</ul>
</div>
</div>

<PageScript src="/page-js/index.js" />
