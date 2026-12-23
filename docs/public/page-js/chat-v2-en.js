window.CM_DATA={"dates": ["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04", "2026-01-05", "2026-01-06", "2026-01-07", "2026-01-08"], "nodes": [{"id": "main", "label": "Main chat", "cluster": "hub", "day": 0, "role": "Starting point for everything"}, {"id": "research", "label": "Research notes", "cluster": "env", "day": 1, "role": "Collecting links and references"}, {"id": "shopping", "label": "Shopping advice", "cluster": "ops", "day": 2, "role": "Comparing prices for household goods"}, {"id": "project", "label": "Maker project", "cluster": "mono", "day": 3, "role": "Designing a DIY gadget"}, {"id": "handover", "label": "Maker project (handed over)", "cluster": "mono", "day": 4, "role": "Took over the maker project"}, {"id": "weekly", "label": "Weekly report", "cluster": "ops", "day": 5, "role": "Receives the scheduled digest"}, {"id": "old", "label": "Old experiment", "cluster": "env", "day": 6, "role": "A finished experiment", "archived": true}, {"id": "travel", "label": "Trip planning", "cluster": "ops", "day": 7, "role": "Planning a weekend trip"}], "edges": [{"a": "main", "b": "research", "t": "branch", "day": 1, "note": "Split off for research"}, {"a": "main", "b": "shopping", "t": "branch", "day": 2, "note": "A place for price comparisons"}, {"a": "main", "b": "project", "t": "branch", "day": 3, "note": "Making talk gets its own thread"}, {"a": "project", "b": "handover", "t": "hov", "day": 4, "note": "Design files handed over"}, {"a": "main", "b": "weekly", "t": "cron", "day": 5, "note": "Delivered every Monday"}, {"a": "main", "b": "old", "t": "branch", "day": 6, "note": "Split off for an experiment"}, {"a": "research", "b": "travel", "t": "rel", "day": 7, "note": "Research feeds the trip plan"}, {"a": "shopping", "b": "travel", "t": "rel", "day": 7, "note": "Shopping questions for the trip"}], "events": [{"day": 0, "text": "Main chat begins", "node": "main"}, {"day": 1, "text": "Research notes branches off", "node": "research"}, {"day": 2, "text": "Shopping advice branches off", "node": "shopping"}, {"day": 3, "text": "Maker project branches off", "node": "project"}, {"day": 4, "text": "Maker project files are handed over", "node": "handover"}, {"day": 5, "text": "Weekly report deliveries begin", "node": "weekly"}, {"day": 6, "text": "Old experiment branches off (archived later)", "node": "old"}, {"day": 7, "text": "Trip planning begins", "node": "travel"}]};
(function(){
var DATA=window.CM_DATA;
var DATES=DATA.dates,NODES=DATA.nodes,EDGES=DATA.edges,EVENTS=DATA.events;
var COLORS={hub:"#d97706",env:"#3b82f6",mono:"#ef4444",ops:"#10b981"};
var TNAME={branch:"Branch",hov:"Handover",cron:"Recurring",rel:"Related"};
var NS="http://www.w3.org/2000/svg";
var svg=document.getElementById("cg2Svg"),gE=document.getElementById("cg2Edges"),gN=document.getElementById("cg2Nodes"),gH=document.getElementById("cg2Halo");
var W=720,H=470,byId={},deg={};

var VB={x:0,y:0,w:W};
function vbH(){return VB.w*H/W;}
var zinB=document.getElementById("cg2ZoomIn"),zoutB=document.getElementById("cg2ZoomOut");
function applyVB(){svg.setAttribute("viewBox",VB.x+" "+VB.y+" "+VB.w+" "+vbH());if(zinB){zinB.disabled=VB.w<=W/6+0.01;zoutB.disabled=VB.w>=W-0.01;}}
function zoomAt(cx,cy,f){var nw=Math.min(W,Math.max(W/6,VB.w*f)),s=nw/VB.w;VB.x=cx-(cx-VB.x)*s;VB.y=cy-(cy-VB.y)*s;VB.w=nw;applyVB();}
if(zinB){zinB.addEventListener("click",function(){zoomAt(VB.x+VB.w/2,VB.y+vbH()/2,0.8);});zoutB.addEventListener("click",function(){zoomAt(VB.x+VB.w/2,VB.y+vbH()/2,1.25);});}
svg.addEventListener("wheel",function(ev){ev.preventDefault();var r=svg.getBoundingClientRect();zoomAt(VB.x+(ev.clientX-r.left)*VB.w/r.width,VB.y+(ev.clientY-r.top)*vbH()/r.height,ev.deltaY>0?1.12:0.89);},{passive:false});
var pan=null,panMoved=false;
/* Pointer Events bridge for browsers without them (Safari before iOS 13,
   older Android): translates touch and mouse input into the pointer
   events the handlers below already use. Inert where PointerEvent
   exists. A vertical swipe starting on the background yields to page
   scroll; a touch on a node claims its gesture at once. A second
   finger turns the gesture into a pinch zoom around its midpoint. */
(function(){
if(window.PointerEvent)return;
if(window.Element&&!Element.prototype.setPointerCapture){Element.prototype.setPointerCapture=function(){};Element.prototype.releasePointerCapture=function(){};}
function fire(target,type,x,y,id){var ev=document.createEvent("Event");ev.initEvent(type,true,true);ev.clientX=x;ev.clientY=y;ev.pointerId=id;target.dispatchEvent(ev);}
function isNode(t){while(t&&t!==svg){if(t.getAttribute&&(" "+(t.getAttribute("class")||"")+" ").indexOf(" node ")>=0)return true;t=t.parentNode;}return false;}
var track=null,pinch=null,pts={};
function svgPt(cx,cy){var r=svg.getBoundingClientRect();return {x:VB.x+(cx-r.left)*VB.w/r.width,y:VB.y+(cy-r.top)*vbH()/r.height};}
document.addEventListener("touchstart",function(e){
 var i,t;
 for(i=0;i<e.changedTouches.length;i++){t=e.changedTouches[i];if(svg.contains(t.target))pts[t.identifier]={x:t.clientX,y:t.clientY};}
 if(pinch)return;
 if(track){
  var ids=Object.keys(pts);if(ids.length<2)return;
  var a=pts[ids[0]],b=pts[ids[1]],last=pts[track.id]||track;
  if(track.claimed)fire(track.target,"pointerup",last.x,last.y,track.id);
  var mid=svgPt((a.x+b.x)/2,(a.y+b.y)/2);
  pinch={d0:Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y))||1,cx:mid.x,cy:mid.y,vb:{x:VB.x,y:VB.y,w:VB.w}};
  e.preventDefault();return;
 }
 t=e.changedTouches[0];if(!t||!svg.contains(t.target))return;
 track={id:t.identifier,target:t.target,x:t.clientX,y:t.clientY,claimed:false};
 if(isNode(t.target)){e.preventDefault();fire(t.target,"pointerdown",t.clientX,t.clientY,t.identifier);track.claimed=true;}
},{passive:false});
document.addEventListener("touchmove",function(e){
 var i,t;
 for(i=0;i<e.changedTouches.length;i++){t=e.changedTouches[i];if(pts[t.identifier]){pts[t.identifier].x=t.clientX;pts[t.identifier].y=t.clientY;}}
 if(pinch){
  var ids=Object.keys(pts);if(ids.length<2)return;
  var a=pts[ids[0]],b=pts[ids[1]],d=Math.sqrt((a.x-b.x)*(a.x-b.x)+(a.y-b.y)*(a.y-b.y))||1;
  VB.x=pinch.vb.x;VB.y=pinch.vb.y;VB.w=pinch.vb.w;zoomAt(pinch.cx,pinch.cy,pinch.d0/d);
  e.preventDefault();return;
 }
 if(!track)return;t=null;for(i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===track.id)t=e.changedTouches[i];
 if(!t)return;
 if(!track.claimed){
  var dx=t.clientX-track.x,dy=t.clientY-track.y;
  if(Math.abs(dx)+Math.abs(dy)<8)return;
  if(Math.abs(dy)>Math.abs(dx)){track=null;return;}
  track.claimed=true;fire(track.target,"pointerdown",track.x,track.y,track.id);
 }
 e.preventDefault();fire(track.target,"pointermove",t.clientX,t.clientY,track.id);
},{passive:false});
function tend(e){
 var i;for(i=0;i<e.changedTouches.length;i++)delete pts[e.changedTouches[i].identifier];
 if(pinch){if(Object.keys(pts).length<2){pinch=null;track=null;}return;}
 if(!track)return;var t=null;for(i=0;i<e.changedTouches.length;i++)if(e.changedTouches[i].identifier===track.id)t=e.changedTouches[i];
 if(!t)return;
 if(!track.claimed)fire(track.target,"pointerdown",t.clientX,t.clientY,track.id);
 fire(track.target,"pointerup",t.clientX,t.clientY,track.id);track=null;
}
document.addEventListener("touchend",tend);document.addEventListener("touchcancel",tend);
var mtrack=null;
document.addEventListener("mousedown",function(e){if(mtrack||!svg.contains(e.target))return;mtrack={target:e.target};fire(e.target,"pointerdown",e.clientX,e.clientY,"mouse");});
document.addEventListener("mousemove",function(e){if(mtrack)fire(mtrack.target,"pointermove",e.clientX,e.clientY,"mouse");});
document.addEventListener("mouseup",function(e){if(mtrack){fire(mtrack.target,"pointerup",e.clientX,e.clientY,"mouse");mtrack=null;}});
})();
svg.addEventListener("pointerdown",function(ev){if(drag)return;pan={x:ev.clientX,y:ev.clientY,vx:VB.x,vy:VB.y};panMoved=false;});
applyVB();
if(window.matchMedia&&matchMedia("(max-width: 640px)").matches){VB.w=460;VB.x=(W-VB.w)/2;VB.y=(H-VB.w*H/W)/2;applyVB();}
NODES.forEach(function(n,i){var ang=i/Math.max(1,NODES.length)*Math.PI*2;n.x=W/2+Math.cos(ang)*195;n.y=H/2+Math.sin(ang)*150;n.vx=0;n.vy=0;byId[n.id]=n;deg[n.id]=0;});
EDGES.forEach(function(e){deg[e.a]++;deg[e.b]++;e.na=byId[e.a];e.nb=byId[e.b];});
function R(n){return 13+Math.min(10,deg[n.id]*1.4);}
EDGES.forEach(function(e){var l=document.createElementNS(NS,"line");l.setAttribute("class","edge "+(e.t==="branch"?"":e.t));if(e.t==="hov")l.setAttribute("marker-end","url(#cg2ArrV)");if(e.t==="cron")l.setAttribute("marker-end","url(#cg2ArrG)");gE.appendChild(l);e.el=l;});
var drag=null;
NODES.forEach(function(n){var g=document.createElementNS(NS,"g");g.setAttribute("class","node"+(n.archived?" archived":""));var c=document.createElementNS(NS,"circle");c.setAttribute("r",R(n));c.setAttribute("fill",COLORS[n.cluster]||"#888");var t=document.createElementNS(NS,"text");t.setAttribute("text-anchor","middle");t.textContent=n.label;g.appendChild(c);g.appendChild(t);gN.appendChild(g);n.el=g;n.tel=t;
 g.addEventListener("pointerdown",function(ev){ev.preventDefault();drag=n;g.setPointerCapture(ev.pointerId);});
 g.addEventListener("click",function(ev){ev.stopPropagation();select(n);});});
function render(){EDGES.forEach(function(e){e.el.setAttribute("x1",e.na.x);e.el.setAttribute("y1",e.na.y);e.el.setAttribute("x2",e.nb.x);e.el.setAttribute("y2",e.nb.y);});
 NODES.forEach(function(n){n.el.setAttribute("transform","translate("+n.x+","+n.y+")");n.tel.setAttribute("y",R(n)+15);});}
var frame=0;
function step(){frame++;
 for(var i=0;i<NODES.length;i++)for(var j=i+1;j<NODES.length;j++){var a=NODES[i],b=NODES[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy+0.01,d=Math.sqrt(d2),f=2600/d2;dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f;}
 EDGES.forEach(function(e){var a=e.na,b=e.nb,dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)+0.01,rest=e.t==="rel"?140:112,f=(d-rest)*0.02;dx/=d;dy/=d;a.vx+=dx*f*d*0.05;a.vy+=dy*f*d*0.05;b.vx-=dx*f*d*0.05;b.vy-=dy*f*d*0.05;});
 NODES.forEach(function(n){n.vx+=(W/2-n.x)*0.008;n.vy+=(H/2-n.y)*0.008;n.vx*=0.82;n.vy*=0.82;if(n!==drag){n.x+=n.vx;n.y+=n.vy;}n.x=Math.max(46,Math.min(W-46,n.x));n.y=Math.max(30,Math.min(H-42,n.y));});
 render();if(frame<110)requestAnimationFrame(step);}
requestAnimationFrame(step);
svg.addEventListener("pointermove",function(ev){var r=svg.getBoundingClientRect();if(drag){drag.x=VB.x+(ev.clientX-r.left)*VB.w/r.width;drag.y=VB.y+(ev.clientY-r.top)*vbH()/r.height;render();return;}if(pan){if(Math.abs(ev.clientX-pan.x)+Math.abs(ev.clientY-pan.y)>4)panMoved=true;VB.x=pan.vx-(ev.clientX-pan.x)*VB.w/r.width;VB.y=pan.vy-(ev.clientY-pan.y)*vbH()/r.height;applyVB();}});
svg.addEventListener("pointerup",function(){drag=null;pan=null;});
svg.addEventListener("click",function(){if(panMoved){panMoved=false;return;}select(null);});
var LAST=DATES.length-1,cur=LAST,showArch=true;
var dateEl=document.getElementById("cg2Date"),countEl=document.getElementById("cg2Count"),slider=document.getElementById("cg2Slider"),feed=document.getElementById("cg2Feed");
slider.max=LAST;slider.value=LAST;
var NBY={};NODES.forEach(function(n){NBY[n.id]=n;});
function noteURL(n){if(!n||!DATA.vault)return null;if(window.self!==window.top||window.hatchWidget)return null;var p=n.note||((DATA.notesDir?DATA.notesDir+"/":"")+DATES[n.day]+" "+n.label+".md");return "obsidian://open?vault="+encodeURIComponent(DATA.vault)+"&file="+encodeURIComponent(p);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
EVENTS.forEach(function(ev){var d=document.createElement("div");d.className="cg2-ev";var u=ev.node?noteURL(NBY[ev.node]):null;var txt=u?'<a class="cmx-link" href="'+u+'">'+esc(ev.text)+' <span class="cmx-ext">↗</span></a>':esc(ev.text);d.innerHTML='<span class="d">'+DATES[ev.day]+"</span><span>"+txt+"</span>";feed.appendChild(d);ev.el=d;});
function halo(n){var c=document.createElementNS(NS,"circle");c.setAttribute("cx",n.x);c.setAttribute("cy",n.y);c.setAttribute("r",R(n));c.setAttribute("fill","none");c.setAttribute("stroke",COLORS[n.cluster]||"#888");c.setAttribute("stroke-width","2");gH.appendChild(c);var r0=R(n),t0=null;
 function anim(ts){if(!t0)t0=ts;var p=(ts-t0)/600;if(p>=1){c.remove();return;}c.setAttribute("r",r0+p*26);c.setAttribute("opacity",1-p);requestAnimationFrame(anim);}requestAnimationFrame(anim);}
function setDay(d,animate){var prev=cur;cur=d;slider.value=d;dateEl.textContent=DATES[d];
 var cnt=0;NODES.forEach(function(n){var born=n.day<=d;if(born)cnt++;var hide=!born||(n.archived&&!showArch);n.el.classList.toggle("unborn",!born);n.el.style.display=hide?"none":"";if(animate&&born&&n.day>prev)halo(n);});
 EDGES.forEach(function(e){var vis=e.day<=d&&e.na.day<=d&&e.nb.day<=d;e.el.classList.toggle("unborn",!vis);e.el.style.display=(vis&&!((e.na.archived||e.nb.archived)&&!showArch))?"":"none";});
 countEl.textContent=cnt;
 EVENTS.forEach(function(ev){ev.el.classList.toggle("past",ev.day<d);ev.el.classList.toggle("now",ev.day===d);});}
slider.addEventListener("input",function(){stopPlay();setDay(parseInt(slider.value,10),false);});
var timer=null;
function stopPlay(){if(timer){clearInterval(timer);timer=null;document.getElementById("cg2Play").textContent="▶";}}
document.getElementById("cg2Play").addEventListener("click",function(){stopPlay();setDay(0,false);var b=document.getElementById("cg2Play");b.textContent="■";timer=setInterval(function(){if(cur>=LAST){stopPlay();return;}setDay(cur+1,true);},750);});
document.getElementById("cg2Arch").addEventListener("change",function(ev){showArch=ev.target.checked;setDay(cur,false);});
var detail=document.getElementById("cg2Detail");
function select(n){NODES.forEach(function(x){x.el.classList.remove("sel","dim");});EDGES.forEach(function(e){e.el.classList.remove("dim");});
 if(!n){detail.style.display="none";detail.innerHTML="";return;}
 n.el.classList.add("sel");var neigh={};neigh[n.id]=1;
 EDGES.forEach(function(e){if(e.a===n.id)neigh[e.b]=1;if(e.b===n.id)neigh[e.a]=1;});
 NODES.forEach(function(x){if(!neigh[x.id])x.el.classList.add("dim");});
 EDGES.forEach(function(e){if(e.a!==n.id&&e.b!==n.id)e.el.classList.add("dim");});
 var items="";
 EDGES.forEach(function(e){var other=null,dir="";if(e.a===n.id){other=byId[e.b];dir=e.t==="rel"?"―":"→";}else if(e.b===n.id){other=byId[e.a];dir=e.t==="rel"?"―":"←";}
  if(other)items+="<li>"+esc(other.label)+" "+dir+" "+TNAME[e.t]+"（"+DATES[e.day]+"）"+(e.note?"："+esc(e.note):"")+"</li>";});
 detail.style.display="";detail.innerHTML="<h4>"+esc(n.label)+(n.archived?'<span class="cg2-tag">Archived</span>':"")+'</h4><p class="role">'+esc(n.role)+'</p><p class="role">Born: '+DATES[n.day]+"</p>"+(items?"<ul>"+items+"</ul>":"");}
setDay(LAST,false);
})();
(function(){
var DATA=window.CM_DATA;
var DATES=DATA.dates,NODES=DATA.nodes,EDGES=DATA.edges,EVENTS=DATA.events;
var CL=[["hub","Origin","#d97706"],["env","Devices & environment","#3b82f6"],["mono","Making","#ef4444"],["ops","Daily life & ops","#10b981"]];
var TNAME={branch:"Branch",hov:"Handover",cron:"Recurring",rel:"Related"};
var byId={};NODES.forEach(function(n){byId[n.id]=n;});
document.getElementById("cmcN").textContent=NODES.length+" chats";
document.getElementById("cmcR").textContent=DATES[0]+" 〜 "+DATES[DATES.length-1];
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
var secs=document.getElementById("cmcSecs");
CL.forEach(function(c){
  var list=NODES.filter(function(n){return n.cluster===c[0];}).sort(function(a,b){return a.day-b.day;});
  if(!list.length)return;
  var sec=document.createElement("div");sec.className="cmc-sec";
  var h=document.createElement("h3");
  h.innerHTML='<span class="cmc-chip" style="background:'+c[2]+'"></span>'+c[1]+'<span class="cnt">'+list.length+'</span>';
  sec.appendChild(h);
  var grid=document.createElement("div");grid.className="cmc-grid";
  list.forEach(function(n){
    var card=document.createElement("div");card.className="cmc-card"+(n.archived?" arch":"");
    var rels="";
    EDGES.forEach(function(e){
      var other=null,dir="";
      if(e.a===n.id){other=byId[e.b];dir=e.t==="rel"?"―":"→";}
      else if(e.b===n.id){other=byId[e.a];dir=e.t==="rel"?"―":"←";}
      if(other)rels+='<li><span class="cmc-et '+e.t+'">'+TNAME[e.t]+"</span>"+dir+' <span class="who">'+esc(other.label)+"</span>（"+DATES[e.day]+"）"+(e.note?"："+esc(e.note):"")+"</li>";
    });
    card.innerHTML="<h4>"+esc(n.label)+'</h4><p class="cmc-role">'+esc(n.role)+'</p><div class="cmc-meta"><span class="cmc-tag">'+DATES[n.day]+"〜</span>"+(n.archived?'<span class="cmc-tag">Archived</span>':"")+"</div>"+(rels?'<ul class="cmc-rels">'+rels+"</ul>":"");
    grid.appendChild(card);
  });
  sec.appendChild(grid);secs.appendChild(sec);
});
function noteURL2(n){if(!n||!DATA.vault)return null;if(window.self!==window.top||window.hatchWidget)return null;var p=n.note||((DATA.notesDir?DATA.notesDir+"/":"")+DATES[n.day]+" "+n.label+".md");return "obsidian://open?vault="+encodeURIComponent(DATA.vault)+"&file="+encodeURIComponent(p);}
var tl=document.getElementById("cmcTl");
EVENTS.forEach(function(ev){
  var d=document.createElement("div");d.className="cmc-ev";
  var u2=ev.node?noteURL2(byId[ev.node]):null;var txt2=u2?'<a class="cmx-link" href="'+u2+'">'+esc(ev.text)+' <span class="cmx-ext">↗</span></a>':esc(ev.text);
  d.innerHTML='<span class="d">'+DATES[ev.day]+"</span><span>"+txt2+"</span>";
  tl.appendChild(d);
});
})();
(function(){
var root=document.getElementById("cmxRoot");
var vg=document.getElementById("viewGraph"),vc=document.getElementById("viewCards");
var bG=document.getElementById("cmxVGraph"),bC=document.getElementById("cmxVCards");
var bS=document.getElementById("cmxTStd"),bM=document.getElementById("cmxTDark");
var tctl=[document.getElementById("cg2Play"),document.getElementById("cg2Slider"),document.getElementById("cg2Date")];
var st={view:"graph",tone:"std"};
try{if(window.hatchWidget&&window.hatchWidget.getState){var s=window.hatchWidget.getState({view:"graph",tone:"std"});if(s&&(s.view||s.tone))st={view:s.view||"graph",tone:s.tone||"std"};}}catch(e){}
function save(){try{if(window.hatchWidget&&window.hatchWidget.setState)window.hatchWidget.setState(st);}catch(e){}}
function apply(){
  var cards=st.view==="cards";
  vg.style.display=cards?"none":"";vc.style.display=cards?"":"none";
  bG.classList.toggle("cmx-on",!cards);bC.classList.toggle("cmx-on",cards);
  tctl.forEach(function(el){if(el)el.classList.toggle("cmx-off",cards);});
  var dark=st.tone==="dark";
  root.classList.toggle("tone-dark",dark);
  bS.classList.toggle("cmx-on",!dark);bM.classList.toggle("cmx-on",dark);
}
bG.addEventListener("click",function(){st.view="graph";apply();save();});
bC.addEventListener("click",function(){st.view="cards";apply();save();});
bS.addEventListener("click",function(){st.tone="std";apply();save();});
bM.addEventListener("click",function(){st.tone="dark";apply();save();});
var aB=document.getElementById("cmxArchBtn"),aC=document.getElementById("cg2Arch");
function archSync(){var on=aC.checked;aB.classList.toggle("cmx-on",on);aB.setAttribute("aria-pressed",on?"true":"false");}
aB.addEventListener("click",function(){aC.checked=!aC.checked;aC.dispatchEvent(new Event("change"));archSync();});
archSync();
var hB=document.getElementById("cmxHelpBtn"),hP=document.getElementById("cmxHelp");
hB.addEventListener("click",function(){var open=hP.style.display==="none";hP.style.display=open?"":"none";hB.classList.toggle("cmx-on",open);hB.setAttribute("aria-pressed",open?"true":"false");});
if(window.hatchWidget&&window.addEventListener){window.addEventListener("hatch-widget-state",function(ev){if(ev.detail&&ev.detail.state&&(ev.detail.state.view||ev.detail.state.tone)){st={view:ev.detail.state.view||st.view,tone:ev.detail.state.tone||st.tone};apply();}});}
apply();
})();
