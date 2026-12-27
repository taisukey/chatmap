---
title: "chat-map v1 capture"
lang: en
---

<style>
:root{--hatch-widget-bg:#ffffff;--hatch-widget-surface:#f4f4f6;--hatch-widget-surface-muted:#ececf0;--hatch-widget-text:#17171c;--hatch-widget-muted:#6d6d78;--hatch-widget-border:#e0e0e6;--hatch-widget-accent:#151516;--hatch-widget-on-accent:#ffffff;--hatch-widget-focus:#151516;--hatch-widget-shadow:0 1px 4px rgba(0,0,0,.08)}.pg-chat-v1-en{margin:0;padding:18px;background:#ffffff}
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
