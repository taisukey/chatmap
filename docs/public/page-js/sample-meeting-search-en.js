try{var m=localStorage.getItem("keifu-mode");if(m!=="light"&&m!=="dark")m="system";document.documentElement.setAttribute("data-mode",m);}catch(e){document.documentElement.setAttribute("data-mode","system");}
/* 引用ドロワー — Phase 2（sample-quote-drawer.html）の実装をそのまま */
(function(){
var DATA=window.CM_DATA,DATES=DATA.dates;
var quotes=[];for(var i=0;i<DATA.events.length;i++){if(DATA.events[i].quote)quotes.push(DATA.events[i]);}
var cur=-1;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
window.CMQ_open=function(ev){
  cur=quotes.indexOf(ev);if(cur<0)cur=0;
  var dr=document.getElementById("cmqDrawer");
  document.getElementById("cmqHead").textContent=DATES[ev.day]+" · "+ev.text;
  var rows=ev.context||[{who:ev.who||"",time:"",text:ev.quote,hit:true}];
  var html="";
  for(var j=0;j<rows.length;j++){var r=rows[j];
    html+='<p class="cmq-utt'+(r.hit?" hit":"")+'"><span class="who">'+esc(r.who)+(r.time?" "+esc(r.time):"")+"</span>"+esc(r.text)+"</p>";}
  document.getElementById("cmqCtx").innerHTML=html;
  document.getElementById("cmqSrc").textContent="Source: "+(ev.src||"")+" · Quote "+(cur+1)+" / "+quotes.length;
  dr.className="open";
  if(dr.scrollIntoView)dr.scrollIntoView();
};
document.getElementById("cmqClose").onclick=function(){document.getElementById("cmqDrawer").className="";};
document.getElementById("cmqPrev").onclick=function(){if(quotes.length)window.CMQ_open(quotes[(cur-1+quotes.length)%quotes.length]);};
document.getElementById("cmqNext").onclick=function(){if(quotes.length)window.CMQ_open(quotes[(cur+1)%quotes.length]);};
document.getElementById("cmqOrig").onclick=function(){
  document.getElementById("cmqSrc").textContent="The source link is not connected in this prototype. In the real thing it jumps to that moment in the transcript.";};
})();
/* 横断検索 — Phase 3 の足し分。検索単位は発話（context の各行、uid で指す） */
(function(){
var DATA=window.CM_DATA;
var MBY={};DATA.meetings.forEach(function(m){MBY[m.id]=m;});
var MIDX={};DATA.meetings.forEach(function(m,i){MIDX[m.id]=i;});
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
/* 会議台帳の表示 */
var mh="";DATA.meetings.forEach(function(m){mh+='<div><span class="d">'+esc(m.date)+'</span>'+esc(m.title)+' ('+esc(m.service)+')</div>';});
document.getElementById("cm3Meetings").innerHTML=mh;
/* 発話の一覧（全会議・全 context 行） */
var utts=[];
DATA.events.forEach(function(ev){
  (ev.context||[]).forEach(function(r){utts.push({ev:ev,row:r,mid:ev.mid,date:MBY[ev.mid].date});});
});
var input=document.getElementById("cm3Query"),hitsEl=document.getElementById("cm3Hits"),countEl=document.getElementById("cm3Count");
var guideEl=document.getElementById("cm3Guide");
var modeEl=document.getElementById("cm3Mode");
var rowByUid={};
var hlBtn=null,litUid=null,pinUid=null;
function lightRow(uid){
  if(hlBtn){hlBtn.className=hlBtn.className.replace(/ ?hl/g,"");hlBtn=null;}
  litUid=uid||null;
  var b=uid?rowByUid[uid]:null;
  if(b){b.className=(b.className?b.className+" ":"")+"hl";hlBtn=b;}
}
var sortMode="sim";
var lastScored=[];
var hasQuery=false;
var curVec=false;
var gate=0.5;
var blend=100;
var tFrom=0,tTo=DATA.meetings.length-1;
var speakersSel={};
var gateRange=document.getElementById("cm3GateRange"),gateLabel=document.getElementById("cm3GateLabel");
var bandEl=document.getElementById("cm3Band"),bandGate=document.getElementById("cm3BandGate");
function recomp(){for(var i=0;i<lastScored.length;i++){var s=lastScored[i];s.comp=(blend/100)*s.sem+(1-blend/100)*(s.kw?1:0);}}
function timeOk(s){var ix=MIDX[s.mid];return ix>=tFrom&&ix<=tTo;}
function anySpeakerSel(){for(var k in speakersSel){if(speakersSel[k])return true;}return false;}
function speakerOk(s){return !anySpeakerSel()||!!speakersSel[s.row.who];}
function guideText(pool){
  if(!pool)return "The period and speaker filters leave nothing to search. Loosen one of them to bring utterances back.";
  var comps=[];
  for(var i=0;i<lastScored.length;i++){var s=lastScored[i];if(timeOk(s)&&speakerOk(s))comps.push(s.comp);}
  comps.sort(function(a,b){return b-a;});
  var n=Math.min(5,comps.length),g=Math.floor(comps[n-1]*100)/100;
  if(g<0.30)return "Even with the gate at its lowest (0.30), nothing comes back. Try different search words.";
  var c=0;for(var j=0;j<comps.length;j++){if(comps[j]>=g)c++;}
  return "Lower the gate to "+g.toFixed(2)+" and "+c+" come back.";
}
function render(){
  recomp();
  hitsEl.innerHTML="";
  rowByUid={};hlBtn=null;litUid=null;pinUid=null;
  var list=[],pool=0;
  for(var i=0;i<lastScored.length;i++){var s=lastScored[i];
    if(!timeOk(s)||!speakerOk(s))continue;
    pool++;
    if(s.comp>=gate||s.kw)list.push(s);}
  if(sortMode==="sim"){list.sort(function(a,b){return b.comp-a.comp;});}
  else{list.sort(function(a,b){if(a.date!==b.date)return a.date<b.date?1:-1;return a.row.time<b.row.time?1:-1;});}
  if(!hasQuery){countEl.textContent="";guideEl.textContent="";modeEl.textContent="";}
  else if(list.length){countEl.textContent=list.length+" hits ("+(pool<utts.length?("pool of "+pool+" / "):"")+"of "+utts.length+" utterances)";guideEl.textContent="";}
  else{countEl.textContent="0 hits";guideEl.textContent=guideText(pool);}
modeEl.textContent=hasQuery?((curVec&&blend>0)?"This text has a real vector — searching by meaning":"No real vector for this text — matching text only"):"";
  gateLabel.textContent="Gate "+gate.toFixed(2)+(hasQuery?(" → "+list.length+" in / "+(pool-list.length)+" out"):"");
  list.forEach(function(h){
    var b=document.createElement("button");b.type="button";
    rowByUid[h.row.uid]=b;
    var badges="";
    if(h.comp>=gate)badges+='<span class="badge">similarity '+Math.round(h.comp*100)+'%</span>';
    if(h.kw)badges+='<span class="badge">text match</span>';
    b.innerHTML='<span class="who">'+esc(MBY[h.mid].title)+' '+esc(h.date)+' '+esc(h.row.time)+' '+esc(h.row.who)+'</span>'+esc(h.row.text)+badges;
    b.onclick=function(){
      h.ev.context.forEach(function(r){r.hit=(r.uid===h.row.uid);});
      window.CMQ_open(h.ev);
    };
    hitsEl.appendChild(b);
  });
}
function drawBand(){
  recomp();
  var dots=bandEl.querySelectorAll(".dot");
  for(var i=dots.length-1;i>=0;i--)bandEl.removeChild(dots[i]);
  bandGate.style.left=((gate-0.30)/0.60*100)+"%";
  for(var j=0;j<lastScored.length;j++){
    if(!timeOk(lastScored[j]))continue;
    var sc=lastScored[j].comp;
    var x=(sc-0.30)/0.60;if(x<0)x=0;if(x>1)x=1;
    var d=document.createElement("span");
    d.className="dot"+(sc>=gate?"":" below");
    d.style.left=(x*100)+"%";
    d.style.top=(j%2?8:3)+"px";
    (function(item,dot){
      dot.onmouseover=function(){lightRow(item.row.uid);};
      dot.onmouseout=function(){if(litUid===item.row.uid&&pinUid!==item.row.uid)lightRow(null);};
      dot.onclick=function(){pinUid=item.row.uid;lightRow(item.row.uid);var b=rowByUid[item.row.uid];if(b&&b.scrollIntoView)b.scrollIntoView();};
    })(lastScored[j],d);
    bandEl.appendChild(d);
  }
}
function update(){
  var q=input.value.replace(/^\s+|\s+$/g,"");
  lastScored=[];
  hasQuery=!!q;
  if(!q){curVec=false;renderSpeakers();render();drawBand();return;}
  var qv=window.CM_EMBED.embedQuery(q);
  curVec=false;for(var vi=0;vi<qv.length;vi++){if(qv[vi]!==0){curVec=true;break;}}
  utts.forEach(function(u){
    var vec=window.CM_EMBED_INDEX[u.row.uid];
    var score=vec?window.CM_EMBED.cosine(qv,vec):0;
    var kw=u.row.text.indexOf(q)>=0;
    lastScored.push({ev:u.ev,row:u.row,mid:u.mid,date:u.date,sem:score,comp:score,kw:kw});
  });
  renderSpeakers();
  render();
  drawBand();
}
input.addEventListener("input",update);
var chips=document.querySelectorAll(".cm3-chip");
for(var i=0;i<chips.length;i++){chips[i].onclick=function(){input.value=this.textContent;update();input.focus();};}
document.getElementById("cm3SortSim").onclick=function(){sortMode="sim";this.className="on";document.getElementById("cm3SortDate").className="";render();};
document.getElementById("cm3SortDate").onclick=function(){sortMode="date";this.className="on";document.getElementById("cm3SortSim").className="";render();};
function onGate(){gate=parseFloat(gateRange.value);render();drawBand();}
gateRange.addEventListener("input",onGate);
gateRange.addEventListener("change",onGate);
/* 話者の札 — 押すとその話者だけに絞る（複数可、再押下で解除） */
var speakerList=[];
utts.forEach(function(u){if(speakerList.indexOf(u.row.who)<0)speakerList.push(u.row.who);});
var speakersEl=document.getElementById("cm3Speakers");
function renderSpeakers(){
  var counts={},i;
  if(hasQuery){for(i=0;i<lastScored.length;i++){if(timeOk(lastScored[i]))counts[lastScored[i].row.who]=(counts[lastScored[i].row.who]||0)+1;}}
  else{for(i=0;i<utts.length;i++){if(timeOk(utts[i]))counts[utts[i].row.who]=(counts[utts[i].row.who]||0)+1;}}
  speakersEl.innerHTML="";
  speakerList.forEach(function(who){
    var b=document.createElement("button");b.type="button";
    b.textContent=who+" ("+(counts[who]||0)+")";
    if(speakersSel[who])b.className="on";
    b.onclick=function(){if(speakersSel[who])delete speakersSel[who];else speakersSel[who]=true;renderSpeakers();render();};
    speakersEl.appendChild(b);
  });
}
/* 意味⇄文字のブレンドツマミ — 合成スコア＝意味×配合＋文字一致（1.0／0）×残り */
var blendRange=document.getElementById("cm3BlendRange"),blendLabel=document.getElementById("cm3BlendLabel");
function onBlend(){blend=parseInt(blendRange.value,10);blendLabel.textContent="Meaning "+blend+"% / Text "+(100-blend)+"%";render();drawBand();}
blendRange.addEventListener("input",onBlend);
blendRange.addEventListener("change",onBlend);
/* 時間の門 — 年表の両端ツマミで期間を挟む */
var tFromEl=document.getElementById("cm3TimeFrom"),tToEl=document.getElementById("cm3TimeTo");
tFromEl.max=DATA.meetings.length-1;tToEl.max=DATA.meetings.length-1;
function tPos(i){var n=DATA.meetings.length;return n<=1?50:(4+i*(92/(n-1)));}
var marksEl=document.getElementById("cm3TimeMarks");
DATA.meetings.forEach(function(m,i){
  var tick=document.createElement("span");tick.className="tg-tick";tick.style.left=tPos(i)+"%";marksEl.appendChild(tick);
  var lab=document.createElement("span");lab.className="tg-lab";lab.style.left=tPos(i)+"%";lab.textContent=m.date;if(i===0){lab.style.transform="translateX(-8%)";lab.style.webkitTransform="translateX(-8%)";}if(i===DATA.meetings.length-1){lab.style.transform="translateX(-92%)";lab.style.webkitTransform="translateX(-92%)";}marksEl.appendChild(lab);
});
function drawTime(){
  var hl=document.getElementById("cm3TimeHl");
  hl.style.left=tPos(tFrom)+"%";hl.style.width=(tPos(tTo)-tPos(tFrom))+"%";
  document.getElementById("cm3TimeLabel").textContent="Period: "+DATA.meetings[tFrom].date+" \u2013 "+DATA.meetings[tTo].date+((tFrom===0&&tTo===DATA.meetings.length-1)?" (all meetings)":"");
}
function onTime(){
  var f=parseInt(tFromEl.value,10),t=parseInt(tToEl.value,10);
  if(f>t){if(this===tFromEl){t=f;tToEl.value=t;}else{f=t;tFromEl.value=f;}}
  tFrom=f;tTo=t;drawTime();renderSpeakers();render();drawBand();
}
tFromEl.addEventListener("input",onTime);
tFromEl.addEventListener("change",onTime);
tToEl.addEventListener("input",onTime);
tToEl.addEventListener("change",onTime);
drawTime();
renderSpeakers();
render();
drawBand();
})();
(function () {
  var lock = document.querySelector(".lockup");
  if (!lock) return;
  var t = lock.querySelector(".typed");
  if (!t) return;
  var MSG = " makes small things better.", timer = null;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function type() {
    var i = 0; clearInterval(timer);
    if (reduced) { t.textContent = MSG; return; }
    timer = setInterval(function () { i++; t.textContent = MSG.slice(0, i); if (i >= MSG.length) clearInterval(timer); }, 55);
  }
  function erase() {
    var i = t.textContent.length; clearInterval(timer);
    if (reduced) { t.textContent = ""; return; }
    timer = setInterval(function () { i--; t.textContent = MSG.slice(0, Math.max(i, 0)); if (i <= 0) { clearInterval(timer); t.textContent = ""; } }, 14);
  }
  lock.addEventListener("mouseenter", type);
  lock.addEventListener("mouseleave", erase);
})();
(function () {
  var KEY = "keifu-mode", ORDER = ["system", "light", "dark"];
  var btn = document.getElementById("modeBtn");
  if (!btn) return;
  function apply(m) {
    document.documentElement.setAttribute("data-mode", m);
    btn.textContent = "mode: " + m;
  }
  var cur = "system";
  try { cur = localStorage.getItem(KEY) || "system"; } catch (e) {}
  if (ORDER.indexOf(cur) < 0) cur = "system";
  apply(cur);
  btn.addEventListener("click", function () {
    cur = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
    try { localStorage.setItem(KEY, cur); } catch (e) {}
    apply(cur);
  });
})();
