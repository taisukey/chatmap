---
title: "chat-map v1 capture"
lang: en
---

<style>
:root{--hatch-widget-bg:#ffffff;--hatch-widget-surface:#f4f4f6;--hatch-widget-surface-muted:#ececf0;--hatch-widget-text:#17171c;--hatch-widget-muted:#6d6d78;--hatch-widget-border:#e0e0e6;--hatch-widget-accent:#151516;--hatch-widget-on-accent:#ffffff;--hatch-widget-focus:#151516;--hatch-widget-shadow:0 1px 4px rgba(0,0,0,.08)}.pg-chat-v1-en{margin:0;padding:18px;background:#ffffff}
.pg-chat-v1-en .cg2-wrap{box-sizing:border-box;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;color:var(--hatch-widget-text);max-width:760px;margin:0 auto}.pg-chat-v1-en .cg2-wrap *{box-sizing:border-box}.pg-chat-v1-en .cg2-bar{font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;display:flex;align-items:center;gap:10px;margin:2px 0 8px;flex-wrap:wrap}.pg-chat-v1-en .cg2-play{font-family:inherit;border:1px solid var(--hatch-widget-border);background:var(--hatch-widget-surface);color:var(--hatch-widget-text);border-radius:999px;padding:5px 14px;font-size:13px;cursor:pointer}.pg-chat-v1-en .cg2-date{font-size:14px;font-weight:700;min-width:118px;margin-left:auto}.pg-chat-v1-en .cg2-count{font-size:12px;color:var(--hatch-widget-muted)}.pg-chat-v1-en .cg2-slider{flex:1;min-width:140px;accent-color:var(--hatch-widget-accent,#151516)}.pg-chat-v1-en .cg2-legend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--hatch-widget-muted);margin:0 0 8px}.pg-chat-v1-en .cg2-chip{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;vertical-align:-1px}.pg-chat-v1-en .cg2-line{display:inline-block;width:18px;border-top:2px solid var(--hatch-widget-muted);margin-right:4px;vertical-align:middle}.pg-chat-v1-en .cg2-line.hov{border-top:2px solid #8b5cf6}.pg-chat-v1-en .cg2-line.cron{border-top:2px dashed #10b981}.pg-chat-v1-en .cg2-line.rel{border-top:2px dotted var(--hatch-widget-muted)}.pg-chat-v1-en #cg2Svg{width:100%;height:auto;display:block;background:var(--hatch-widget-surface);border:1px solid var(--hatch-widget-border);border-radius:12px;touch-action:none}.pg-chat-v1-en #cg2Svg text{fill:var(--hatch-widget-text);font-size:11px;font-weight:600;pointer-events:none}.pg-chat-v1-en #cg2Svg .edge{stroke:var(--hatch-widget-muted);stroke-width:1.4}.pg-chat-v1-en #cg2Svg .edge.hov{stroke:#8b5cf6;stroke-width:1.8}.pg-chat-v1-en #cg2Svg .edge.cron{stroke:#10b981;stroke-width:1.6;stroke-dasharray:6 4}.pg-chat-v1-en #cg2Svg .edge.rel{stroke:var(--hatch-widget-muted);stroke-width:1.1;stroke-dasharray:2 4}.pg-chat-v1-en #cg2Svg .node{cursor:grab;transition:opacity .35s}.pg-chat-v1-en #cg2Svg .node circle{stroke:var(--hatch-widget-bg);stroke-width:2}.pg-chat-v1-en #cg2Svg .node.archived{opacity:.45}.pg-chat-v1-en #cg2Svg .node.unborn{opacity:0;pointer-events:none}.pg-chat-v1-en #cg2Svg .edge.unborn{opacity:0}.pg-chat-v1-en #cg2Svg .node.dim{opacity:.12}.pg-chat-v1-en #cg2Svg .edge.dim{opacity:.08}.pg-chat-v1-en #cg2Svg .node.sel circle{stroke:var(--hatch-widget-text);stroke-width:3}.pg-chat-v1-en .cg2-detail{font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;margin-top:10px;border:1px solid var(--hatch-widget-border);border-radius:12px;padding:10px 12px;background:var(--hatch-widget-surface)}.pg-chat-v1-en .cg2-detail h4{margin:0 0 4px;font-size:14px}.pg-chat-v1-en .cg2-detail .role{font-size:13px;margin:0 0 6px}.pg-chat-v1-en .cg2-detail ul{margin:4px 0 0;padding-left:18px;font-size:12.5px;color:var(--hatch-widget-muted)}.pg-chat-v1-en .cg2-detail .hint{font-size:12.5px;color:var(--hatch-widget-muted);margin:0}.pg-chat-v1-en .cg2-tag{display:inline-block;font-size:11px;border:1px solid var(--hatch-widget-border);border-radius:999px;padding:1px 8px;margin-left:6px;color:var(--hatch-widget-muted);vertical-align:2px}.pg-chat-v1-en .cg2-feed{font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;margin-top:10px;border:1px solid var(--hatch-widget-border);border-radius:12px;padding:8px 12px;background:var(--hatch-widget-surface)}.pg-chat-v1-en .cg2-feed h5{margin:2px 0 6px;font-size:12px;color:var(--hatch-widget-muted);letter-spacing:.06em}.pg-chat-v1-en .cg2-ev{display:flex;gap:10px;font-size:12.5px;padding:4px 6px;border-radius:8px;opacity:.35}.pg-chat-v1-en .cg2-ev .d{font-weight:700;min-width:76px}.pg-chat-v1-en .cg2-ev.past{opacity:1}.pg-chat-v1-en .cg2-ev.now{opacity:1;background:var(--hatch-widget-surface-muted);outline:1px solid var(--hatch-widget-accent,#151516)}.pg-chat-v1-en .cg2-toggle{display:block;margin-top:8px;font-size:12.5px;color:var(--hatch-widget-muted)}.pg-chat-v1-en .cg2-note{font-size:11.5px;color:var(--hatch-widget-muted);margin-top:6px}.pg-chat-v1-en .cg2-stage{position:relative}.pg-chat-v1-en #cg2Svg{touch-action:none}.pg-chat-v1-en .cg2-zoom{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:4px;z-index:5}.pg-chat-v1-en .cg2-zoom button{font:inherit;width:28px;height:28px;line-height:1;padding:0;border:1px solid var(--hatch-widget-border,#8886);border-radius:6px;background:var(--hatch-widget-surface,#fff);color:var(--hatch-widget-text,inherit);cursor:pointer}.pg-chat-v1-en .cg2-transport{position:absolute;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:12px;background:var(--hatch-widget-surface);border:1px solid var(--hatch-widget-border);border-radius:999px;padding:6px 14px 6px 8px;opacity:.97}.pg-chat-v1-en .cg2-transport .cg2-slider{flex:1;min-width:0}.pg-chat-v1-en .cg2-zoom button:disabled{opacity:.35;cursor:default}@media (max-width: 640px){.pg-chat-v1-en .cg2-wrap{max-width:none;margin:0;padding:0 6px}.pg-chat-v1-en .cg2-bar{gap:6px}.pg-chat-v1-en .cmx-row{gap:6px}.pg-chat-v1-en .cg2-feed{font-size:12.5px}.pg-chat-v1-en .cg2-detail{font-size:13px}.pg-chat-v1-en .cg2-zoom button{min-width:34px;min-height:34px}.pg-chat-v1-en .cg2-transport{left:6px;right:6px;bottom:6px}.pg-chat-v1-en #cmxSearchRow input{font-size:16px}}
</style>

<div class="pg pg-chat-v1-en">
<!-- chat-map template: replace the DATA object in the script with the gathered
     threads (nodes), relations (edges) and timeline events, then present as an
     HTML widget. Node: {id,label,cluster,day,archived?,role}
     Edge: {a,b,t:"branch"|"hov"|"cron"|"rel",day,note}
     Event: {day,text}  -- day is an index into DATA.dates -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<div class="cg2-wrap">
  <div class="cg2-bar">
    <span class="cg2-count" id="cg2Count"></span>
    <span class="cg2-date" id="cg2Date"></span>
  </div>
  <div class="cg2-legend">
    <span><span class="cg2-chip" style="background:#d97706"></span>Origin</span>
    <span><span class="cg2-chip" style="background:#3b82f6"></span>Devices & environment</span>
    <span><span class="cg2-chip" style="background:#ef4444"></span>Making</span>
    <span><span class="cg2-chip" style="background:#10b981"></span>Daily life & ops</span>
    <span><span class="cg2-line"></span>Branch</span>
    <span><span class="cg2-line hov"></span>Handover</span>
    <span><span class="cg2-line cron"></span>Recurring</span>
    <span><span class="cg2-line rel"></span>Related</span>
  </div>
  <div class="cg2-stage"><svg id="cg2Svg" viewBox="0 0 720 470" role="img" aria-label="Chat relationship graph (linked to the timeline)">
    <defs>
      <marker id="cg2ArrV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8b5cf6"></path></marker>
      <marker id="cg2ArrG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#10b981"></path></marker>
    </defs>
    <g id="cg2Edges"></g>
    <g id="cg2Halo"></g>
    <g id="cg2Nodes"></g>
  </svg><div class="cg2-zoom"><button type="button" id="cg2ZoomIn" aria-label="Zoom in">+</button><button type="button" id="cg2ZoomOut" aria-label="Zoom out">−</button></div>
  <div class="cg2-transport"><button class="cg2-play" id="cg2Play" type="button">▶ Play from the beginning</button><input class="cg2-slider" id="cg2Slider" type="range" min="0" step="1" value="0"></div></div>
  <div class="cg2-detail" id="cg2Detail"><p class="hint">Move the slider to keep only the chats born by that day. Tap a node for details, drag to move it.</p></div>
  <div class="cg2-feed"><h5>HISTORIC TIMELINE</h5><div id="cg2Feed"></div></div>
  <label class="cg2-toggle"><input type="checkbox" id="cg2Arch" checked> Show archived chats too</label>
  <p class="cg2-note">Dates are estimates based on conversation and work records (branch day = the day the chat really got going).</p>
</div>
</div>

<PageScript src="/page-js/chat-v1-en.js" />
