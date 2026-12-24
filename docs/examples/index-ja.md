---
title: "chatmap — 作例一覧"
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
--font-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace}html[data-mode="dark"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13);color-scheme:dark}html[data-mode="system"]{color-scheme:light dark}@media (prefers-color-scheme:dark){html[data-mode="system"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13)}}.pg-examples-index *{box-sizing:border-box}html{background-color:var(--color-bg);-webkit-font-smoothing:antialiased}::selection{background:var(--hl);color:#000}.pg-examples-index{background-color:var(--color-bg);color:var(--color-fg);font-family:var(--font-mono);font-size:13px;line-height:22px;margin:0;padding:40px}.pg-examples-index a{color:inherit}.pg-examples-index a:hover{background:var(--hl);color:#000;text-decoration:none}.pg-examples-index :focus-visible{outline:2px solid var(--color-fg);outline-offset:2px}.pg-examples-index .col{max-width:640px}.pg-examples-index .muted{color:var(--color-fg3)}.pg-examples-index .lockup{display:flex;align-items:center;gap:16px}.pg-examples-index .lockup .mark{flex:none;color:var(--color-fg)}.pg-examples-index .lockup .mark svg{height:40px;width:auto;display:block}.pg-examples-index .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-examples-index h1{font-size:15px;margin:28px 0 6px}.pg-examples-index h2{font-size:13px;margin:30px 0 6px}.pg-examples-index p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}.pg-examples-index .btn{display:inline-block;border:1px solid var(--color-fg);padding:6px 14px;text-decoration:none;margin:0 8px 8px 0}.pg-examples-index .btn:hover{background:var(--hl);color:#000;border-color:var(--hl)}.pg-examples-index .card{border:1px solid var(--color-line);padding:10px 14px;margin:0 0 10px}.pg-examples-index .card b{display:block}.pg-examples-index .card span{color:var(--color-fg3)}.pg-examples-index ul{padding-left:18px;margin:0 0 10px}.pg-examples-index footer{margin-top:44px;color:var(--color-fg3);border-top:1px solid var(--color-line-soft);padding-top:10px}.pg-examples-index button.btn{font:inherit;background:none;color:inherit;cursor:pointer}.pg-examples-index .lockup .cursor{animation:kfblink--examples-index 1.1s steps(1) infinite}@keyframes kfblink--examples-index{50%{opacity:0}}.pg-examples-index .lockup .typed{color:var(--color-fg3);font-weight:400}@media (prefers-reduced-motion: reduce){.pg-examples-index .lockup .cursor{animation:none}}.pg-examples-index footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-examples-index footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-examples-index footer.st-foot .ficons a:last-child{margin-right:0}.pg-examples-index footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-examples-index footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-examples-index footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-examples-index footer.st-foot .frow:first-child{margin-top:56px}.pg-examples-index footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-examples-index footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-examples-index footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-examples-index footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-examples-index footer.st-foot .muted{opacity:.65}@media (max-width:560px){.pg-examples-index .lockup .word{white-space:normal}.pg-examples-index .lockup{align-items:flex-start}}
</style>

<div class="pg pg-examples-index">
<div class="col">
<div class="lockup">
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span></span></div>
<p class="muted" style="margin-top:14px"><a href="https://studiotico.com/">studiotico.com</a> から公開している、オープンソースの道具です</p>
<h1># 作例一覧</h1>
<p>作例はどれも、テンプレートそのままにデータだけ差し替えたものです。</p>
<p><button class="btn" type="button" id="modeBtn">mode: system</button></p>
<h2>## まずここから — 現行テンプレート（v2.3）</h2>
<div class="card"><b><a href="chat-ja.html">チャット地図 — サンプル（日本語）</a></b><span>8件のチャット／4クラスタ。グラフ・カード・ツリー表示、タイムライン再生、検索、トーン切替。</span></div>
<div class="card"><b><a href="bom-ja.html">部品表 — サンプル（日本語）</a></b><span>同じビューアで部品表を読む作例。案件 → ENG-000 → PST-201 → サークリップ、辺に数量（×2）、詳細に使われる場所。Partline の実 BOM 表示が手本。</span></div>
<h2>## 旧テンプレート</h2>
<p>旧世代テンプレートで同じデータを読む作例（ズームと橋渡しは全世代共通）。</p>
<div class="card"><b><a href="chat-v2-ja.html">チャット地図 — v2 テンプレート（日本語）</a></b><span>v2 テンプレート：グラフとカード、タイムライン再生。</span></div>
<div class="card"><b><a href="bom-v2-ja.html">部品表 — v2 テンプレート（日本語）</a></b><span>部品表の v2 テンプレート版。</span></div>
<div class="card"><b><a href="chat-v1-ja.html">チャット地図 — v1 テンプレート（日本語）</a> · <a href="bom-v1-ja.html">部品表 — v1（日本語）</a></b><span>初代の小型テンプレート。UI が日本語のため、v1 の作例は日本語のみ。</span></div>
<p><a href="../">← トップへ戻る</a></p>
</div>
</div>

<PageScript src="/page-js/examples-index.js" />
