---
title: "keifu has moved — its own repository and demo"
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
--font-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Monaco,"Cascadia Mono",Consolas,"Liberation Mono","Hiragino Kaku Gothic ProN",monospace}html[data-mode="dark"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13);color-scheme:dark}html[data-mode="system"]{color-scheme:light dark}@media (prefers-color-scheme:dark){html[data-mode="system"]{--color-bg:#151516;--color-fg:var(--color-gray100);--color-line:rgba(232,232,234,.22);--color-line-soft:rgba(232,232,234,.13)}}.pg-examples-keifu *{box-sizing:border-box}html{background-color:var(--color-bg);-webkit-font-smoothing:antialiased}::selection{background:var(--hl);color:#000}.pg-examples-keifu{background-color:var(--color-bg);color:var(--color-fg);font-family:var(--font-mono);font-size:13px;line-height:22px;margin:0;padding:40px}.pg-examples-keifu a{color:inherit}.pg-examples-keifu a:hover{background:var(--hl);color:#000;text-decoration:none}.pg-examples-keifu :focus-visible{outline:2px solid var(--color-fg);outline-offset:2px}.pg-examples-keifu .col{max-width:640px}.pg-examples-keifu .muted{color:var(--color-fg3)}.pg-examples-keifu .lockup{display:flex;align-items:center;gap:16px}.pg-examples-keifu .lockup .mark{flex:none;color:var(--color-fg)}.pg-examples-keifu .lockup .mark svg{height:40px;width:auto;display:block}.pg-examples-keifu .lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-examples-keifu h1{font-size:15px;margin:28px 0 6px}.pg-examples-keifu h2{font-size:13px;margin:30px 0 6px}.pg-examples-keifu p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere}.pg-examples-keifu .btn{display:inline-block;border:1px solid var(--color-fg);padding:6px 14px;text-decoration:none;margin:0 8px 8px 0}.pg-examples-keifu .btn:hover{background:var(--hl);color:#000;border-color:var(--hl)}.pg-examples-keifu .card{border:1px solid var(--color-line);padding:10px 14px;margin:0 0 10px}.pg-examples-keifu .card b{display:block}.pg-examples-keifu .card span{color:var(--color-fg3)}.pg-examples-keifu ul{padding-left:18px;margin:0 0 10px}.pg-examples-keifu footer{margin-top:44px;color:var(--color-fg3);border-top:1px solid var(--color-line-soft);padding-top:10px}.pg-examples-keifu button.btn{font:inherit;background:none;color:inherit;cursor:pointer}
</style>

<div class="pg pg-examples-keifu">
<div class="col">
<h1># keifu has moved</h1>
<p>The standalone viewer that used to be demonstrated on this page now lives in its own home. This page is kept as a signpost, because the old demo address was published (it was the homepage of an early npm release).</p>
<p><button class="btn" type="button" id="modeBtn">mode: system</button></p>
<div class="card"><b><a href="https://taisukey.github.io/keifu/demo.html" target="_blank" rel="noreferrer">Live demo</a></b><span>The full API console — layouts, themes, imports (Mermaid / DOT / timeline text) and exports, on keifu's own site.</span></div>
<div class="card"><b><a href="https://taisukey.github.io/keifu/edit.html" target="_blank" rel="noreferrer">Editor</a></b><span>Write text, get a graph: the text-editing tool page, with JSON / DOT export and share links.</span></div>
<div class="card"><b><a href="https://github.com/taisukey/keifu">GitHub — taisukey/keifu</a></b><span>The library itself: one zero-dependency file, its changelog and its accessibility statement.</span></div>
<div class="card"><b><a href="https://www.npmjs.com/package/@taisukey/keifu">npm — @taisukey/keifu</a></b><span>npm install @taisukey/keifu</span></div>
<p class="muted">keifu was extracted from chat-map on 2026-11-26 and moved into the standalone repository on 2026-11-27. chat-map still renders its maps with it.</p>
<p class="muted">← <a href="./">examples</a> · <a href="https://taisukey.github.io/chatmap/">chat-map</a> · <a href="https://studiotico.com">studiotico.com</a></p>
</div>
</div>

<PageScript src="/page-js/examples-keifu.js" />
