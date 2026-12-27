---
title: "chatmap — chat map (sample)"
lang: en
---

<style>


/* --- narrow screens (mobile) --- */
@media (max-width: 640px){
  .cg2-wrap{max-width:none;margin:0;padding:0 6px}
  .cg2-bar{}
  .cmx-row{}
  .cg2-feed{font-size:12.5px}
  .cg2-detail{font-size:13px}
  .cg2-zoom button{min-width:34px;min-height:34px}
  .cg2-transport{left:6px;right:6px;bottom:6px}
  #cmxSearchRow input,#cmxPeriodRow select{font-size:16px}
}
.cmc-wrap{box-sizing:border-box;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;color:var(--hatch-widget-text);max-width:760px;margin:0 auto}
.cmc-wrap *{box-sizing:border-box}
.cmc-head{display:flex;align-items:baseline;flex-wrap:wrap;margin:2px 0 4px}
.cmc-head .n{font-size:15px;font-weight:700}
.cmc-head .r{font-size:12px;color:var(--hatch-widget-muted)}
.cmc-legend{display:flex;flex-wrap:wrap;font-size:11.5px;color:var(--hatch-widget-muted);margin:0 0 12px}
.cmc-chip{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;vertical-align:-1px}
.cmc-sec{margin:0 0 14px}
.cmc-sec h3{font-size:13px;margin:0 0 8px;letter-spacing:.04em}
.cmc-sec h3 .cnt{color:var(--hatch-widget-muted);font-weight:400;font-size:12px;margin-left:6px}
.cmc-grid{overflow:hidden;margin:0 -5px}
.cmc-card{float:left;width:calc(50% - 10px);margin:0 5px 10px;box-sizing:border-box;border:1px solid var(--hatch-widget-border);border-radius:12px;padding:10px 12px;background:var(--hatch-widget-surface)}
.cmc-card:nth-child(2n+1){clear:left}
@media (min-width:760px){.cmc-card{width:calc(33.333% - 10px)}.cmc-card:nth-child(2n+1){clear:none}.cmc-card:nth-child(3n+1){clear:left}}
@supports (display:grid){.cmc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(218px,1fr));gap:10px;margin:0}.cmc-card{float:none;width:auto;margin:0}}
.cmc-card.arch{opacity:.55}
.cmc-card h4{margin:0 0 3px;font-size:13.5px;line-height:1.35}
.cmc-role{font-size:12.5px;margin:0 0 7px;line-height:1.5}
.cmc-meta{display:flex;flex-wrap:wrap;margin:0 0 7px}
.cmc-tag{font-size:10.5px;border:1px solid var(--hatch-widget-border);border-radius:999px;padding:0 7px;color:var(--hatch-widget-muted)}
.cmc-rels{list-style:none;margin:0;padding:0;border-top:1px solid var(--hatch-widget-border)}
.cmc-rels li{font-size:11.5px;color:var(--hatch-widget-muted);padding:4px 0 0;line-height:1.45}
.cmc-rels .who{color:var(--hatch-widget-text);font-weight:600}
.cmc-et{display:inline-block;font-size:10px;font-weight:700;border-radius:4px;padding:0 5px;margin-right:5px;vertical-align:1px}
.cmc-et.branch{background:var(--hatch-widget-surface-muted);color:var(--hatch-widget-muted)}
.cmc-et.hov{background:#ede9fe;color:#7c3aed}
.cmc-et.cron{background:#d1fae5;color:#047857}
.cmc-et.rel{background:var(--hatch-widget-surface-muted);color:var(--hatch-widget-muted)}
.cmc-tl{border:1px solid var(--hatch-widget-border);border-radius:12px;padding:8px 12px;background:var(--hatch-widget-surface)}
.cmc-tl h5{margin:2px 0 6px;font-size:12px;color:var(--hatch-widget-muted);letter-spacing:.06em}
.cmc-ev{font-size:12.5px;padding:3px 0}
.cmc-ev .d{font-weight:700;display:inline-block;min-width:80px}
.cmc-note{font-size:11.5px;color:var(--hatch-widget-muted);margin-top:8px}
.cmt-wrap{box-sizing:border-box;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--hatch-widget-text);max-width:760px;margin:0 auto}
.cmt-wrap *{box-sizing:border-box}
.cmt-tools{display:flex;align-items:center;margin:2px 0 10px;flex-wrap:wrap}
.cmt-tools button{border:1px solid var(--hatch-widget-border);background:var(--hatch-widget-surface);color:var(--hatch-widget-text);border-radius:999px;padding:4px 12px;font-size:12px;cursor:pointer;font-family:inherit}
.cmt-count{font-size:12px;color:var(--hatch-widget-muted)}
.cmt-tree{border:1px solid var(--hatch-widget-border);border-radius:12px;background:var(--hatch-widget-surface);padding:10px 12px;font-size:13px;line-height:1.9}
.cmt-root{font-weight:700}
.cmt-folder{margin-left:14px}
.cmt-folder>summary{cursor:pointer;list-style:none;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cmt-folder>summary::-webkit-details-marker{display:none}
.cmt-folder>summary .cnt{color:var(--hatch-widget-muted);font-weight:400;font-size:11.5px;margin-left:6px}
.cmt-nodes{margin-left:24px;border-left:1px solid var(--hatch-widget-border);padding-left:12px}
#cmtTree{margin-left:8px;border-left:1px solid var(--hatch-widget-border);padding-left:12px}
.cmt-node{display:block;width:100%;text-align:left;border:0;background:transparent;color:var(--hatch-widget-text);font:inherit;cursor:pointer;padding:0 4px;border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cmt-node:hover{background:var(--hatch-widget-surface-muted)}
.cmt-node.sel,.cmc-card.cmc-hit{background:#ffff00;color:#17181a}
.cmt-node .dt{color:var(--hatch-widget-muted);font-size:11.5px;margin-left:8px}
.cmt-node.arch{opacity:.5}
.cmt-node:focus-visible,.cmt-folder>summary:focus-visible{outline:2px solid var(--hatch-widget-accent,#151516);outline-offset:1px;border-radius:6px}
.cmt-note{font-size:11.5px;color:var(--hatch-widget-muted);margin-top:8px}
.cmc-legend>*{margin:0 14px 4px 0}
.cmc-ev .d{margin-right:10px}
.cmc-head>*{margin-right:10px}
.cmc-meta>*{margin:0 6px 6px 0}
.cmt-tools>*{margin-right:8px}



.cgnav-dd{position:relative;margin:0 0 8px}
.cgnav-dd>button{font:inherit;font-size:12.5px;cursor:pointer;background:var(--hatch-widget-surface);border:1px solid var(--hatch-widget-border);border-radius:999px;padding:5px 14px;color:var(--hatch-widget-text)}
.cgnav-menu{display:none;position:absolute;left:0;top:100%;margin-top:6px;width:320px;max-width:86vw;background:var(--hatch-widget-surface);border:1px solid var(--hatch-widget-border);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.18);overflow:hidden;z-index:30}
.cgnav-dd.open .cgnav-menu{display:block}
.cgnav-item{display:block;width:100%;text-align:left;font:inherit;font-size:12.5px;padding:8px 12px;border:0;border-bottom:1px solid var(--hatch-widget-border);background:transparent;color:var(--hatch-widget-text);cursor:pointer}
.cgnav-item:last-child{border-bottom:0}
.cgnav-item .cgnav-no{color:#b07d00;font-family:ui-monospace,Menlo,Consolas,monospace;margin-right:8px}
.cgnav-item .cgnav-nm{font-weight:600}
.cgnav-item .cgnav-ct{float:right;color:var(--hatch-widget-muted);font-size:11px;font-family:ui-monospace,Menlo,Consolas,monospace}
.cgnav-item.cur{background:#fdf1cd}
.cgnav-film{display:flex;align-items:stretch}
.cgnav-btn{flex:0 0 auto;align-self:center;width:30px;height:30px;border-radius:50%;border:1px solid var(--hatch-widget-border);background:var(--hatch-widget-surface);color:var(--hatch-widget-text);cursor:pointer;font-size:14px;line-height:1;padding:0;font-family:inherit}
.cgnav-btn:disabled{opacity:.35;cursor:default}
.cgnav-segs{flex:1 1 auto;display:flex;margin:0 10px;border:1px solid var(--hatch-widget-border);border-radius:8px;overflow:hidden}
.cgnav-seg{flex:1 1 0;padding:6px 4px 5px;text-align:center;cursor:pointer;border-right:1px solid var(--hatch-widget-border);background:var(--hatch-widget-surface);position:relative}
.cgnav-seg:last-child{border-right:0}
.cgnav-seg:before,.cgnav-seg:after{content:"";position:absolute;left:50%;margin-left:-7px;width:14px;height:3px;background:var(--hatch-widget-border);border-radius:2px}
.cgnav-seg:before{top:3px}
.cgnav-seg:after{bottom:3px}
.cgnav-sno{font-size:10.5px;color:#b07d00;font-family:ui-monospace,Menlo,Consolas,monospace}
.cgnav-snm{font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--hatch-widget-text)}
.cgnav-seg.cur{background:#e8a100}
.cgnav-seg.cur .cgnav-sno,.cgnav-seg.cur .cgnav-snm{color:#26241f}
.cgnav-seg.cur:before,.cgnav-seg.cur:after{background:rgba(38,36,31,.35)}
.cgnav-read{display:flex;align-items:center;justify-content:center;margin-top:7px;font-size:12.5px;color:var(--hatch-widget-muted);font-family:ui-monospace,Menlo,Consolas,monospace}
.cgnav-read>*{margin-right:22px}
.cgnav-read>*:last-child{margin-right:0}
.cgnav-read b{color:var(--hatch-widget-text);font-size:14px}
@media (max-width:640px){.cgnav-snm{font-size:10.5px}.cgnav-menu{width:280px}}
</style>

<div class="pg pg-chat-en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<div id="cmxRoot"><div class="cg2-bar cmx-bar3"><div class="cmx-row cmx-center"><span class="cg2-countwrap"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z"/></svg><span class="cg2-count" id="cg2Count"></span></span><span class="cmx-seg" role="group" aria-label="Switch view"><button type="button" id="cmxVGraph" class="cmx-on" aria-label="Graph"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><line x1="7" y1="17" x2="12" y2="7"/><line x1="12" y1="7" x2="17" y2="12"/><line x1="7" y1="17" x2="17" y2="12"/><circle cx="7" cy="17" r="2.4" fill="currentColor" stroke="none"/><circle cx="12" cy="7" r="2.4" fill="currentColor" stroke="none"/><circle cx="17" cy="12" r="2.4" fill="currentColor" stroke="none"/></svg></button><button type="button" id="cmxVCards" aria-label="Cards"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg></button><button type="button" id="cmxVTree" aria-label="Tree view"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M4 4v6a2 2 0 0 0 2 2h4"/><path d="M4 12v8"/><circle cx="4" cy="4" r="1.6" fill="currentColor" stroke="none"/><rect x="12" y="10" width="8" height="4" rx="1"/><rect x="12" y="18" width="8" height="4" rx="1" transform="translate(0,-2)"/></svg></button></span><span class="cmx-seg"><button type="button" id="cmxToneBtn" class="cmx-on" aria-label="Tone: standard (tap to switch)"><svg data-tone="std" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg data-tone="dark" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:none"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/></svg><svg data-tone="mono" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" style="display:none"><rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="14" width="16" height="6" fill="#ffff00"/></svg></button></span><span class="cmx-seg"><button type="button" id="cmxSearchBtn" aria-label="Search chats" aria-controls="cmxSearchRow" aria-expanded="false"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" style="display:block"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg></button></span><span class="cmx-seg"><button type="button" id="cmxArchBtn" class="cmx-on" aria-label="Show archived too" aria-pressed="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 13h4"/></svg></button></span><span class="cmx-seg"><button type="button" id="cmxHelpBtn" aria-label="How to use" aria-pressed="false" style="font-weight:700;font-size:14px">?</button></span><span class="cmx-seg" id="cmxBrowserSeg" style="display:none"><a id="cmxBrowserBtn" href="#" target="_blank" rel="noopener" aria-label="Open in browser"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></a></span><span class="cmx-seg" id="cmxNewChip" style="display:none"><button type="button" style="font-size:10px;padding-inline:6px" aria-controls="cmxNewPanel" aria-expanded="false"><span id="cmxNewLabel">NEW</span> <span id="cmxNewCount"></span></button></span><input type="checkbox" id="cg2Arch" checked hidden><span class="cg2-date" id="cg2Date"></span></div></div>
<div id="cmxBadgeRow"><button type="button" id="cmxPeriodBadge" aria-label="Period filter on (tap to open search)"><span id="cmxPeriodBadgeText"></span><span class="x" id="cmxPeriodBadgeClear" role="button" aria-label="Clear period filter">×</span></button></div>
<div id="cmxSearchRow" hidden>
  <input type="text" id="cmxSearchInput" aria-label="Search chats" placeholder="Search chats" autocomplete="off">
  <div id="cmxPeriodRow"><span>Period</span><select id="cmxFrom" aria-label="From"><option value="">From</option></select><span>〜</span><select id="cmxTo" aria-label="To"><option value="">To</option></select></div>
  <div id="cmxPeriodCount"></div>
  <div id="cmxSearchResults"></div>
</div>
<div id="cmxHelp" class="cmx-help" style="display:none"><div class="hrow"><span class="hic">▶</span><span>Replay from the start, in date order</span></div><div class="hrow"><span class="hic">―</span><span>Move the slider and only chats born by that day remain</span></div><div class="hrow"><span class="hic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><line x1="7" y1="17" x2="12" y2="7"/><line x1="12" y1="7" x2="17" y2="12"/><line x1="7" y1="17" x2="17" y2="12"/><circle cx="7" cy="17" r="2.4" fill="currentColor" stroke="none"/><circle cx="12" cy="7" r="2.4" fill="currentColor" stroke="none"/><circle cx="17" cy="12" r="2.4" fill="currentColor" stroke="none"/></svg></span><span>Tap a node for details, drag to move it</span></div><div class="hrow"><span class="hic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><line x1="7" y1="17" x2="12" y2="7"/><line x1="12" y1="7" x2="17" y2="12"/><line x1="7" y1="17" x2="17" y2="12"/><circle cx="7" cy="17" r="2.4" fill="currentColor" stroke="none"/><circle cx="12" cy="7" r="2.4" fill="currentColor" stroke="none"/><circle cx="17" cy="12" r="2.4" fill="currentColor" stroke="none"/></svg></span><span class="hic" style="flex-basis:18px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg></span><span>Switch between graph and cards</span></div><div class="hrow"><span class="hic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span><span class="hic" style="flex-basis:18px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/></svg></span><span>Tap to cycle the colour tone (standard, dark, mono; the layout does not move)</span></div><div class="hrow"><span class="hic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 13h4"/></svg></span><span>Show or hide archived chats</span></div><div class="hrow"><span class="hic">└</span><span>Tree view: fold and unfold clusters like folders. Pick a chat name for details</span></div><div class="hrow"><span class="hic">■</span><span>Mono tone: colour dropped, read by text and structure. The selected chat glows yellow</span></div><div class="hrow" id="cmxHelpBrowser" style="display:none"><span class="hic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><span>Open in browser</span></div><div class="hrow"><span class="hic">▾</span><span>Tap the date at top right to narrow to that day. The period filter stays after search closes; clear it with the badge</span></div><p class="hfoot">Dates are approximate, from conversation and work records.</p></div><div id="cmxHoverCard"><img alt=""><div class="t"></div><div class="r"></div></div><div id="viewGraph"><div class="cg2-wrap">
  <div class="cg2-legend">
    <span><span class="cg2-chip" style="background:#d97706"></span>Origin</span>
    <span><span class="cg2-chip" style="background:#3b82f6"></span>Devices</span>
    <span><span class="cg2-chip" style="background:#ef4444"></span>Making</span>
    <span><span class="cg2-chip" style="background:#10b981"></span>Ops and life</span>
    <span><span class="cg2-line"></span>Branch</span>
    <span><span class="cg2-line hov"></span>Handover</span>
    <span><span class="cg2-line cron"></span>Recurring</span>
    <span><span class="cg2-line rel"></span>Related</span>
  </div>
  <div class="cg2-stage"><svg id="cg2Svg" viewBox="0 0 720 470" role="img" aria-label="Chat relation graph (timeline-linked)">
    <defs>
      <marker id="cg2ArrV" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8b5cf6"></path></marker>
      <marker id="cg2ArrG" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#10b981"></path></marker>
    </defs>
    <g id="cg2Edges"></g>
    <g id="cg2Halo"></g>
    <g id="cg2Nodes"></g>
  </svg><div class="cg2-zoom"><button type="button" id="cg2ZoomIn" aria-label="Zoom in">+</button><button type="button" id="cg2ZoomOut" aria-label="Zoom out">−</button></div>
  <div class="cg2-transport"><button class="cg2-play" id="cg2Play" type="button" aria-label="Replay">▶</button><input class="cg2-slider cmx-sliderrow" id="cg2Slider" type="range" min="0" step="1" value="0"></div></div>
  <div class="cgnav"><div class="cgnav-dd" id="cgNavDd"><button type="button" id="cgNavDdBtn">Chapters — with counts ▾</button><div class="cgnav-menu" id="cgNavMenu"></div></div>
  <div class="cgnav-film"><button type="button" class="cgnav-btn" id="cgNavPrev" aria-label="Previous chapter">‹</button><div class="cgnav-segs" id="cgNavSegs"></div><button type="button" class="cgnav-btn" id="cgNavNext" aria-label="Next chapter">›</button></div>
  <div class="cgnav-read"><span>Chapter <b id="cgNavFrac">- / -</b></span><span id="cgNavName"></span><span>Zoom <b id="cgNavZoom">100%</b></span></div></div>
  <div class="cg2-detail" id="cmxNewPanel" style="display:none"></div>
  <div class="cg2-detail" id="cg2Detail" style="display:none"></div>
  <div class="cg2-feed"><h5>HISTORIC TIMELINE</h5><div id="cg2Feed"></div></div>
</div>
</div><div id="viewCards" style="display:none"><div class="cmc-wrap">
  <div class="cmc-head"><span class="n" id="cmcN"></span><span class="r" id="cmcR"></span></div>
  <div class="cmc-legend">
    <span><span class="cmc-chip" style="background:#d97706"></span>Origin</span>
    <span><span class="cmc-chip" style="background:#3b82f6"></span>Devices</span>
    <span><span class="cmc-chip" style="background:#ef4444"></span>Making</span>
    <span><span class="cmc-chip" style="background:#10b981"></span>Ops and life</span>
    <span><span class="cmc-et hov">Handover</span><span class="cmc-et cron">Recurring</span><span class="cmc-et branch">Branch</span><span class="cmc-et rel">Related</span></span>
  </div>
  <div id="cmcSecs"></div>
  <div class="cmc-tl"><h5>HISTORIC TIMELINE</h5><div id="cmcTl"></div></div>
</div>
</div><div id="viewTree" style="display:none"><div class="cmt-wrap">
  <div class="cmt-tools"><button type="button" id="cmtOpenAll">Unfold all</button><button type="button" id="cmtCloseAll">Fold all</button><span class="cmt-count" id="cmtCount"></span></div>
  <div class="cmt-tree"><div class="cmt-root">chats/</div><div id="cmtTree"></div></div>
  <div class="cg2-detail" id="cmtDetail" style="display:none"></div>
  <p class="cmt-note">Cluster = folder, chat = file. A view you can unfold from a folded state.</p>
</div>
</div></div>
</div>

<PageScript src="/page-js/chat-en.js" />
