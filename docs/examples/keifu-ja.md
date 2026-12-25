---
title: "keifu は引っ越しました — 専用のリポジトリとデモ"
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
--font-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace}html.dark{--color-bg:#151516;--color-fg:var(--color-gray100);--color-fg3:#9a9aa0;--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13);color-scheme:dark}html.dark{--color-bg:#151516;--color-fg:var(--color-gray100);--color-fg3:#9a9aa0;--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13)}.pg-examples-keifu-ja *{box-sizing:border-box}html{background-color:var(--color-bg);-webkit-font-smoothing:antialiased}::selection{background:var(--hl);color:#000}.pg-examples-keifu-ja{background-color:var(--color-bg);color:var(--color-fg);font-family:var(--font-mono);font-size:13px;line-height:22px;margin:0;padding:40px}.pg-examples-keifu-ja a{color:inherit}.pg-examples-keifu-ja a:hover{background:var(--hl);color:#000;text-decoration:none}.pg-examples-keifu-ja :focus-visible{outline:2px solid var(--color-fg);outline-offset:2px}.pg-examples-keifu-ja .col{max-width:640px}.pg-examples-keifu-ja .muted{color:var(--color-fg3)}.pg-examples-keifu-ja .lockup{display:flex;align-items:center;gap:16px}.pg-examples-keifu-ja .lockup .mark{flex:none;color:var(--color-fg)}.pg-examples-keifu-ja .lockup .mark svg{height:40px;width:auto;display:block}.pg-examples-keifu-ja .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-examples-keifu-ja h1{font-size:15px;margin:28px 0 6px}.pg-examples-keifu-ja h2{font-size:13px;margin:30px 0 6px}.pg-examples-keifu-ja p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}.pg-examples-keifu-ja .btn{display:inline-block;border:1px solid var(--color-fg);padding:6px 14px;text-decoration:none;margin:0 8px 8px 0}.pg-examples-keifu-ja .btn:hover{background:var(--hl);color:#000;border-color:var(--hl)}.pg-examples-keifu-ja .card{border:1px solid var(--color-line);padding:10px 14px;margin:0 0 10px}.pg-examples-keifu-ja .card b{display:block}.pg-examples-keifu-ja .card span{color:var(--color-fg3)}.pg-examples-keifu-ja ul{padding-left:18px;margin:0 0 10px}.pg-examples-keifu-ja footer{margin-top:44px;color:var(--color-fg3);border-top:1px solid var(--color-line-soft);padding-top:10px}
</style>

<div class="pg pg-examples-keifu-ja">
<div class="col">
<h1># keifu は引っ越しました</h1>
<p>このページで実演していた単独ビューアは、専用の置き場へ移りました。このページは道しるべとして残してあります（旧デモのアドレスは、初期の npm リリースのホームページとして公開されていたため）。</p>

<div class="card"><b><a href="https://taisukey.github.io/keifu/demo.html" target="_blank" rel="noreferrer">ライブデモ</a></b><span>keifu 自身のサイトにある、API の全部入りコンソール——レイアウト、テーマ、読み込み（Mermaid／DOT／タイムライン記法）と書き出し。</span></div>
<div class="card"><b><a href="https://taisukey.github.io/keifu/edit.html" target="_blank" rel="noreferrer">エディタ</a></b><span>テキストを書けばグラフになる、編集の道具ページ。JSON／DOT の書き出しと共有リンク付き。</span></div>
<div class="card"><b><a href="https://github.com/taisukey/keifu">GitHub — taisukey/keifu</a></b><span>ライブラリそのもの：依存ゼロの単一ファイル、変更履歴とアクセシビリティ声明。</span></div>
<div class="card"><b><a href="https://www.npmjs.com/package/@taisukey/keifu">npm — @taisukey/keifu</a></b><span>npm install @taisukey/keifu</span></div>
<p class="muted">keifu は 2026-11-26 に chat-map から切り出され、2026-11-27 に単独リポジトリへ移りました。chat-map は今も keifu で地図を描いています。</p>
<p class="muted">← <a href="./index-ja.html">作例一覧</a> · <a href="https://taisukey.github.io/chatmap/index-ja.html">chat-map</a> · <a href="https://studiotico.com">studiotico.com</a></p>
</div>
</div>

<PageScript src="/page-js/examples-keifu.js" />
