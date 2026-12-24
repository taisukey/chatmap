---
title: "chatmap — one JSON in, graph / cards / tree out"
lang: en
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
--font-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace}html[data-mode="dark"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13);color-scheme:dark}html[data-mode="system"]{color-scheme:light dark}@media (prefers-color-scheme:dark){html[data-mode="system"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13)}}.pg-index *{box-sizing:border-box}html{background-color:var(--color-bg);-webkit-font-smoothing:antialiased}::selection{background:var(--hl);color:#000}.pg-index{background-color:var(--color-bg);color:var(--color-fg);font-family:var(--font-mono);font-size:13px;line-height:22px;margin:0;padding:40px}.pg-index a{color:inherit}.pg-index a:hover{background:var(--hl);color:#000;text-decoration:none}.pg-index :focus-visible{outline:2px solid var(--color-fg);outline-offset:2px}.pg-index .col{max-width:640px}.pg-index .muted{color:var(--color-fg3)}.pg-index .lockup{display:flex;align-items:center;gap:16px}.pg-index .lockup .mark{flex:none;color:var(--color-fg)}.pg-index .lockup .mark svg{height:40px;width:auto;display:block}.pg-index .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-index h1{font-size:15px;margin:28px 0 6px}.pg-index h2{font-size:13px;margin:30px 0 6px}.pg-index p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}.pg-index .btn{display:inline-block;border:1px solid var(--color-fg);padding:6px 14px;text-decoration:none;margin:0 8px 8px 0}.pg-index .btn:hover{background:var(--hl);color:#000;border-color:var(--hl)}.pg-index .card{border:1px solid var(--color-line);padding:10px 14px;margin:0 0 10px}.pg-index .card b{display:block}.pg-index pre{border:1px solid var(--color-line);padding:10px 14px;overflow-x:auto;margin:0 0 10px}.pg-index .card span{color:var(--color-fg3)}.pg-index ul{padding-left:18px;margin:0 0 10px}.pg-index footer{margin-top:44px;color:var(--color-fg3);border-top:1px solid var(--color-line-soft);padding-top:10px}.pg-index button.btn{font:inherit;background:none;color:inherit;cursor:pointer}.pg-index .lockup .cursor{animation:kfblink--index 1.1s steps(1) infinite}@keyframes kfblink--index{50%{opacity:0}}.pg-index .lockup .typed{color:var(--color-fg3);font-weight:400}@media (prefers-reduced-motion: reduce){.pg-index .lockup .cursor{animation:none}}.pg-index footer.st-foot .ficons{display:inline-flex;align-items:center}.pg-index footer.st-foot .ficons a{color:inherit;opacity:.6;line-height:0;margin-right:15px}.pg-index footer.st-foot .ficons a:last-child{margin-right:0}.pg-index footer.st-foot .ficons a:hover{opacity:1;background:none}.pg-index footer.st-foot .ficons svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .frow{display:flex;align-items:center;margin-top:9px}.pg-index footer.st-foot .frow:first-child{margin-top:56px}.pg-index footer.st-foot .frow .mark{flex:none;color:inherit;margin-right:12px}.pg-index footer.st-foot .frow .mark svg{height:26px;width:auto;display:block}.pg-index footer.st-foot .ckglyph{flex:none;margin-right:12px;display:inline-flex;opacity:.6}.pg-index footer.st-foot .ckglyph svg{width:17px;height:17px;display:block}.pg-index footer.st-foot .muted{opacity:.65}@media (max-width:560px){.pg-index .lockup .word{white-space:normal}.pg-index .lockup{align-items:flex-start}}
</style>

<div class="pg pg-index">
<div class="col">
<a class="lockup" href="https://taisukey.github.io/" target="_blank" rel="noreferrer" aria-label="Studio Tico — Home" style="color:inherit;text-decoration:none">
          <span class="word">STUDIO&nbsp;TICO <span class="cursor" aria-hidden="true">█</span></span></a>
<p class="muted" style="margin-top:14px">An open-source tool from <a href="https://studiotico.com/">studiotico.com</a></p>
<picture><source media="(prefers-color-scheme: dark)" srcset="./public/images/logo-dark.svg"><img src="./public/images/logo-light.svg" alt="chatmap logo" width="88" height="88" style="display:block;margin:22px 0 2px"></picture>
<h1># chatmap</h1>
<p>One JSON in — graph, cards and tree out.
Zero dependencies, one HTML file.
JSON を渡せば、グラフ／カード／ツリー。依存ゼロ、単一 HTML。</p>
<p><a class="btn" href="examples/chat-en.html">Live demo (EN)</a><a class="btn" href="examples/chat-ja.html">ライブデモ（日本語）</a><a class="btn" href="examples/">Examples</a><button class="btn" type="button" id="modeBtn">mode: system</button></p>
<p><img src="./public/images/graph-en.png" alt="chatmap graph view — chats as nodes, relations as edges, on a timeline" style="max-width:100%;border:1px solid var(--color-line)"></p>
<p class="muted">The graph face. Drag to move, press play and watch it grow day by day. Cards and tree are one tap away in the live demo.</p>
<h2>## What it is</h2>
<p>A tiny viewer for relationship data — chats, parts, notes, anything with nodes and edges.
Feed it one JSON object and it renders three reading views of the same data:</p>
<ul>
<li>an interactive graph — drag, timeline playback, search, new-arrival highlight</li>
<li>cards, for scanning</li>
<li>a collapsible tree, for reading from a folded state</li>
</ul>
<p>No Node.js, no npm, no build step, no CDN, no tracking. Open the HTML file and it runs — even offline or from file://.</p>
<h2>## Data shape</h2>
<p>One object, swapped into the template:</p>
<pre>window.CM_DATA = {
  dates: ["2026-01-01", "2026-01-02"],   // the timeline axis
  nodes: [
    { id: "main", label: "Main chat", cluster: "hub", day: 0, role: "start" },
    { id: "side", label: "Side chat", cluster: "env", day: 1, role: "branch" }
  ],
  edges: [ { a: "main", b: "side", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "Side chat branched off" } ]
};</pre>
<p><code>day</code> is an index into <code>dates</code>; <code>a</code> / <code>b</code> are node ids; <code>t</code> is one of branch / handover / recurring / related. Clusters group nodes; day drives the timeline and the new-arrival highlight. That is the whole contract.</p>
<h2>## Get it</h2>
<ul>
<li><a href="https://github.com/taisukey/chatmap">GitHub repository</a> — templates, tests and README</li>
<li>Default template: <a href="https://github.com/taisukey/chatmap/blob/main/assets/chat-map-template-v23.html">assets/chat-map-template-v23.html</a> — download it, open it in a text editor, find <code>window.CM_DATA</code>, replace that one object with your data, save, double-click. Done.</li>
<li>Made by <a href="https://studiotico.com/">Studio Tico</a></li>
</ul>
</div>
</div>

<PageScript src="/page-js/index.js" />
