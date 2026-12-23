try{var m=localStorage.getItem("keifu-mode");if(m!=="light"&&m!=="dark")m="system";document.documentElement.setAttribute("data-mode",m);}catch(e){document.documentElement.setAttribute("data-mode","system");}
window.CM_DATA={"dates": ["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04", "2026-01-05", "2026-01-06", "2026-01-07", "2026-01-08"], "nodes": [{"id": "main", "label": "Main chat", "cluster": "hub", "day": 0, "role": "The starting point"}, {"id": "research", "label": "Research notes", "cluster": "env", "day": 1, "role": "Gathering and sorting links"}, {"id": "shopping", "label": "Shopping chat", "cluster": "ops", "day": 2, "role": "Comparing prices for daily goods"}, {"id": "project", "label": "Workshop project", "cluster": "mono", "day": 3, "role": "Designing a home-made gadget"}, {"id": "handover", "label": "Workshop (handover)", "cluster": "mono", "day": 4, "role": "Where the workshop project was handed over"}, {"id": "weekly", "label": "Weekly report", "cluster": "ops", "day": 5, "role": "Delivery inbox"}, {"id": "old", "label": "Old experiment chat", "cluster": "env", "day": 6, "role": "Finished experiment chat", "archived": true}, {"id": "travel", "label": "Trip plan", "cluster": "ops", "day": 7, "role": "Planning a weekend trip"}], "edges": [{"a": "main", "b": "research", "t": "branch", "day": 1, "note": "Branched for research"}, {"a": "main", "b": "shopping", "t": "branch", "day": 2, "note": "For price comparisons"}, {"a": "main", "b": "project", "t": "branch", "day": 3, "note": "Workshop topic gets its own chat"}, {"a": "project", "b": "handover", "t": "hov", "day": 4, "note": "Design notes handed over"}, {"a": "main", "b": "weekly", "t": "cron", "day": 5, "note": "Delivered every Monday"}, {"a": "main", "b": "old", "t": "branch", "day": 6, "note": "Branched for an experiment"}, {"a": "research", "b": "travel", "t": "rel", "day": 7, "note": "Research connects to the trip plan"}, {"a": "shopping", "b": "travel", "t": "rel", "day": 7, "note": "Shopping on the trip"}], "events": [{"day": 0, "text": "Starts from the Main chat", "node": "main"}, {"day": 1, "text": "Research notes branch", "node": "research", "quote": "For research, split the shelves first, then gather. I think it matters to keep it in a shape we can map later.", "src": "Zoom meeting ‘Weekly notes’ 2026-01-02 10:04:12", "who": "Me", "context": [{"who": "Other", "time": "10:03:41", "text": "The links are piling up. Where shall we put them?", "hit": false}, {"who": "Me", "time": "10:04:12", "text": "For research, split the shelves first, then gather. I think it matters to keep it in a shape we can map later.", "hit": true}, {"who": "Other", "time": "10:04:40", "text": "Split the shelves, yes. Three shelves to start.", "hit": false}]}, {"day": 2, "text": "Shopping chat branches", "node": "shopping"}, {"day": 3, "text": "Workshop project branches", "node": "project", "quote": "For the workshop project, the parts list is the core. Before drawings, let us decide how the parts connect.", "src": "Google Meet ‘Workshop kickoff’ 2026-01-04 14:31:45", "who": "Me", "context": [{"who": "Other", "time": "14:31:02", "text": "Shall we start from the drawings?", "hit": false}, {"who": "Me", "time": "14:31:45", "text": "For the workshop project, the parts list is the core. Before drawings, let us decide how the parts connect.", "hit": true}, {"who": "Other", "time": "14:32:10", "text": "Parts list first, then. I will start with the motor and battery.", "hit": false}]}, {"day": 4, "text": "Workshop notes handed over", "node": "handover"}, {"day": 5, "text": "Weekly report delivery begins", "node": "weekly", "quote": "I want the weekly report to arrive on its own. Not going to look for it; it should come to us.", "src": "Zoom meeting ‘Ops chat’ 2026-01-06 09:15:03", "who": "Me", "context": [{"who": "Other", "time": "09:14:20", "text": "The report: going to check every week is a bother.", "hit": false}, {"who": "Me", "time": "09:15:03", "text": "I want the weekly report to arrive on its own. Not going to look for it; it should come to us.", "hit": true}, {"who": "Other", "time": "09:15:31", "text": "Let us have it arrive on Monday morning.", "hit": false}]}, {"day": 6, "text": "Old experiment chat branches (archived later)", "node": "old"}, {"day": 7, "text": "Trip plan begins", "node": "travel", "quote": "For the trip plan, fix the dates first, then work backwards to stays and travel.", "src": "Google Meet ‘Trip plan’ 2026-01-08 20:42:37", "who": "Me", "context": [{"who": "Other", "time": "20:41:55", "text": "Too many places I want to go; I cannot decide.", "hit": false}, {"who": "Me", "time": "20:42:37", "text": "For the trip plan, fix the dates first, then work backwards to stays and travel.", "hit": true}, {"who": "Other", "time": "20:43:05", "text": "Working backwards from the dates, sounds good.", "hit": false}]}]};
(function(){
var DATA=window.CM_DATA;
var DATES=DATA.dates,NODES=DATA.nodes,EDGES=DATA.edges,EVENTS=DATA.events;
var COLORS={hub:"#d97706",env:"#3b82f6",mono:"#ef4444",ops:"#10b981"};
var MONO={hub:"#232327",env:"#55565e",mono:"#8a8b91",ops:"#a7a7ad"};
var CUR=COLORS;
window.CM_applyTone=function(tone){CUR=(tone==="mono")?MONO:COLORS;NODES.forEach(function(n){if(n.cel)n.cel.setAttribute("fill",CUR[n.cluster]||"#888");});};
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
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
NODES.forEach(function(n){var g=document.createElementNS(NS,"g");g.setAttribute("class","node"+(n.archived?" archived":""));var c=document.createElementNS(NS,"circle");c.setAttribute("r",R(n));c.setAttribute("fill",CUR[n.cluster]||"#888");n.cel=c;var t=document.createElementNS(NS,"text");t.setAttribute("text-anchor","middle");t.textContent=n.label;g.appendChild(c);g.appendChild(t);gN.appendChild(g);n.el=g;n.tel=t;
 g.addEventListener("pointerdown",function(ev){ev.preventDefault();drag=n;dragMoved=false;dragX=ev.clientX;dragY=ev.clientY;g.setPointerCapture(ev.pointerId);});
 g.addEventListener("click",function(ev){ev.stopPropagation();if(dragMoved){dragMoved=false;return;}select(n);});});
function render(){EDGES.forEach(function(e){e.el.setAttribute("x1",e.na.x);e.el.setAttribute("y1",e.na.y);e.el.setAttribute("x2",e.nb.x);e.el.setAttribute("y2",e.nb.y);});
 NODES.forEach(function(n){n.el.setAttribute("transform","translate("+n.x+","+n.y+")");n.tel.setAttribute("y",R(n)+15);});}
var frame=0;
function step(){frame++;
 for(var i=0;i<NODES.length;i++)for(var j=i+1;j<NODES.length;j++){var a=NODES[i],b=NODES[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy+0.01,d=Math.sqrt(d2),f=2600/d2;dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f;}
 EDGES.forEach(function(e){var a=e.na,b=e.nb,dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)+0.01,rest=e.t==="rel"?140:112,f=(d-rest)*0.02;dx/=d;dy/=d;a.vx+=dx*f*d*0.05;a.vy+=dy*f*d*0.05;b.vx-=dx*f*d*0.05;b.vy-=dy*f*d*0.05;});
 NODES.forEach(function(n){n.vx+=(W/2-n.x)*0.008;n.vy+=(H/2-n.y)*0.008;n.vx*=0.82;n.vy*=0.82;if(n!==drag){n.x+=n.vx;n.y+=n.vy;}n.x=Math.max(46,Math.min(W-46,n.x));n.y=Math.max(30,Math.min(H-42,n.y));});
 render();}
if(RM){while(frame<110)step();}else{requestAnimationFrame(function loop(){step();if(frame<110)requestAnimationFrame(loop);});}
var dragMoved=false,dragX=0,dragY=0;
svg.addEventListener("pointermove",function(ev){var r=svg.getBoundingClientRect();if(drag){if(Math.abs(ev.clientX-dragX)+Math.abs(ev.clientY-dragY)>4)dragMoved=true;drag.x=VB.x+(ev.clientX-r.left)*VB.w/r.width;drag.y=VB.y+(ev.clientY-r.top)*vbH()/r.height;render();return;}if(pan){if(Math.abs(ev.clientX-pan.x)+Math.abs(ev.clientY-pan.y)>4)panMoved=true;VB.x=pan.vx-(ev.clientX-pan.x)*VB.w/r.width;VB.y=pan.vy-(ev.clientY-pan.y)*vbH()/r.height;applyVB();}});
svg.addEventListener("pointerup",function(){drag=null;pan=null;});
svg.addEventListener("click",function(){if(panMoved){panMoved=false;return;}select(null);});
var LAST=DATES.length-1,cur=LAST,showArch=true;
var dateEl=document.getElementById("cg2Date"),countEl=document.getElementById("cg2Count"),slider=document.getElementById("cg2Slider"),feed=document.getElementById("cg2Feed");
slider.max=LAST;slider.value=LAST;
var NBY={};NODES.forEach(function(n){NBY[n.id]=n;});
function vaultName(){var ua=navigator.userAgent;var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);return (ios&&DATA.vaultIOS)?DATA.vaultIOS:DATA.vault;}function noteURL(n){if(!n||!DATA.vault)return null;if(window.self!==window.top||window.hatchWidget)return null;var p=n.note||((DATA.notesDir?DATA.notesDir+"/":"")+DATES[n.day]+" "+n.label+".md");return "obsidian://open?vault="+encodeURIComponent(vaultName())+"&file="+encodeURIComponent(p);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
EVENTS.forEach(function(ev){var d=document.createElement("div");d.className="cg2-ev"+(ev.quote?" has-quote":"");var u=ev.node?noteURL(NBY[ev.node]):null;var txt=u?'<a class="cmx-link" href="'+u+'">'+esc(ev.text)+' <span class="cmx-ext">↗</span></a>':esc(ev.text);d.innerHTML='<span class="d">'+DATES[ev.day]+"</span><span>"+txt+(ev.quote?'<span class="qmark">\u201c</span>':"")+"</span>";feed.appendChild(d);ev.el=d;if(ev.quote){d.onclick=function(){window.CMQ_open(ev);};}});
function halo(n){var c=document.createElementNS(NS,"circle");c.setAttribute("cx",n.x);c.setAttribute("cy",n.y);c.setAttribute("r",R(n));c.setAttribute("fill","none");c.setAttribute("stroke",CUR[n.cluster]||"#888");c.setAttribute("stroke-width","2");gH.appendChild(c);var r0=R(n),t0=null;
 function anim(ts){if(!t0)t0=ts;var p=(ts-t0)/600;if(p>=1){if(c.parentNode)c.parentNode.removeChild(c);return;}c.setAttribute("r",r0+p*26);c.setAttribute("opacity",1-p);requestAnimationFrame(anim);}requestAnimationFrame(anim);}
function togCls(el,c,on){var cur=el.getAttribute("class")||"";var has=(" "+cur+" ").indexOf(" "+c+" ")>=0;if(on&&!has)el.setAttribute("class",cur?cur+" "+c:c);else if(!on&&has)el.setAttribute("class",(" "+cur+" ").split(" "+c+" ").join(" ").replace(/^\s+|\s+$/g,""));}
function addCls(el,c){togCls(el,c,true);}function remCls(el,c){togCls(el,c,false);}
function setDay(d,animate){var prev=cur;cur=d;slider.value=d;dateEl.textContent=DATES[d];
 var cnt=0;NODES.forEach(function(n){var born=n.day<=d;if(born&&!(n.archived&&!showArch))cnt++;var hide=!born||(n.archived&&!showArch);togCls(n.el,"unborn",!born);n.el.style.display=hide?"none":"";if(animate&&!RM&&born&&n.day>prev)halo(n);});
 EDGES.forEach(function(e){var vis=e.day<=d&&e.na.day<=d&&e.nb.day<=d;togCls(e.el,"unborn",!vis);e.el.style.display=(vis&&!((e.na.archived||e.nb.archived)&&!showArch))?"":"none";});
 countEl.textContent=cnt;
 EVENTS.forEach(function(ev){togCls(ev.el,"past",ev.day<d);togCls(ev.el,"now",ev.day===d);});}
slider.addEventListener("input",function(){stopPlay();setDay(parseInt(slider.value,10),false);});
var timer=null;
function stopPlay(){if(timer){clearInterval(timer);timer=null;document.getElementById("cg2Play").textContent="▶";}}
document.getElementById("cg2Play").addEventListener("click",function(){stopPlay();if(RM){setDay(LAST,false);return;}setDay(0,false);var b=document.getElementById("cg2Play");b.textContent="■";timer=setInterval(function(){if(cur>=LAST){stopPlay();return;}setDay(cur+1,true);},750);});
document.getElementById("cg2Arch").addEventListener("change",function(ev){showArch=ev.target.checked;setDay(cur,false);});
window.CM_refreshCount=function(){setDay(cur,false);};
var detail=document.getElementById("cg2Detail");
function select(n){NODES.forEach(function(x){remCls(x.el,"sel");remCls(x.el,"dim");});EDGES.forEach(function(e){remCls(e.el,"dim");});
 if(!n){detail.style.display="none";detail.innerHTML="";return;}
 addCls(n.el,"sel");var neigh={};neigh[n.id]=1;
 EDGES.forEach(function(e){if(e.a===n.id)neigh[e.b]=1;if(e.b===n.id)neigh[e.a]=1;});
 NODES.forEach(function(x){if(!neigh[x.id])addCls(x.el,"dim");});
 EDGES.forEach(function(e){if(e.a!==n.id&&e.b!==n.id)addCls(e.el,"dim");});
 var items="";
 EDGES.forEach(function(e){var other=null,dir="";if(e.a===n.id){other=byId[e.b];dir=e.t==="rel"?"―":"→";}else if(e.b===n.id){other=byId[e.a];dir=e.t==="rel"?"―":"←";}
  if(other)items+="<li>"+esc(other.label)+" "+dir+" "+TNAME[e.t]+"（"+DATES[e.day]+"）"+(e.note?"："+esc(e.note):"")+"</li>";});
 detail.style.display="";detail.innerHTML="<h4>"+esc(n.label)+(n.archived?'<span class="cg2-tag">Archived</span>':"")+'</h4><p class="role">'+esc(n.role)+'</p><p class="role">Born: '+DATES[n.day]+"</p>"+(items?"<ul>"+items+"</ul>":"");}
window.CM_updateNew=function(seenDay,tone){
 var arrivals=NODES.filter(function(n){
  if(n.day<=seenDay){
   if(n.newMark){if(n.newMark.parentNode)n.newMark.parentNode.removeChild(n.newMark);n.newMark=null;}
   return false;
  }
  if(!n.newMark){
   var r=R(n)*0.7, mark=document.createElementNS(NS,"polygon");
   mark.setAttribute("class","cmx-newmark");
   mark.setAttribute("points",r+","+(-r-4)+" "+(r-4)+","+(-r+3)+" "+(r+4)+","+(-r+3));
   mark.setAttribute("pointer-events","none");
   n.el.appendChild(mark);n.newMark=mark;
  }
  n.newMark.setAttribute("fill",tone==="mono"?"#ffff00":COLORS[n.cluster]||"#888");
  return true;
 });
 return arrivals.sort(function(a,b){return a.day-b.day;});
};
window.CM_showNew=function(n){
 stopPlay();
 if(n.archived&&!showArch)document.getElementById("cmxArchBtn").click();
 if(n.day>cur)setDay(n.day,false);
 select(n);halo(n);
};
setDay(LAST,false);
})();
(function(){
var DATA=window.CM_DATA;
var DATES=DATA.dates,NODES=DATA.nodes,EDGES=DATA.edges,EVENTS=DATA.events;
var CL=[["hub","Origin","#d97706"],["env","Devices","#3b82f6"],["mono","Making","#ef4444"],["ops","Ops and life","#10b981"]];
var TNAME={branch:"Branch",hov:"Handover",cron:"Recurring",rel:"Related"};
var byId={};NODES.forEach(function(n){byId[n.id]=n;});
document.getElementById("cmcN").textContent="Chat "+NODES.length+"  items";
document.getElementById("cmcR").textContent=DATES[0]+" 〜 "+DATES[DATES.length-1];
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
var secs=document.getElementById("cmcSecs");
var cardsById=new Map(),cardHit,cardHitTimer;
CL.forEach(function(c){
  var list=NODES.filter(function(n){return n.cluster===c[0];}).sort(function(a,b){return a.day-b.day;});
  if(!list.length)return;
  var sec=document.createElement("div");sec.className="cmc-sec";
  var h=document.createElement("h3");
  h.innerHTML='<span class="cmc-chip" style="background:'+c[2]+'"></span>'+c[1]+'<span class="cnt" data-total="'+list.length+'" data-arch="'+list.filter(function(n){return n.archived;}).length+'">'+list.length+'  items</span>';
  sec.appendChild(h);
  var grid=document.createElement("div");grid.className="cmc-grid";
  list.forEach(function(n){
    var card=document.createElement("div");card.className="cmc-card"+(n.archived?" arch":"");
    card.setAttribute("data-nid",n.id);
    cardsById.set(n.id,card);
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
window.CM_cardGo=function(id){
  var card=cardsById.get(id);
  if(!card)return;
  clearTimeout(cardHitTimer);
  if(cardHit)cardHit.classList.remove("cmc-hit");
  cardHit=card;
  card.classList.add("cmc-hit");
  cardHitTimer=setTimeout(function(){card.classList.remove("cmc-hit");cardHit=null;},1200);
  // Wait for the search row to close before measuring the card's position.
  requestAnimationFrame(function(){card.scrollIntoView({block:"center"});});
};
function vaultName2(){var ua=navigator.userAgent;var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);return (ios&&DATA.vaultIOS)?DATA.vaultIOS:DATA.vault;}function noteURL2(n){if(!n||!DATA.vault)return null;if(window.self!==window.top||window.hatchWidget)return null;var p=n.note||((DATA.notesDir?DATA.notesDir+"/":"")+DATES[n.day]+" "+n.label+".md");return "obsidian://open?vault="+encodeURIComponent(vaultName2())+"&file="+encodeURIComponent(p);}
var tl=document.getElementById("cmcTl");
EVENTS.forEach(function(ev){
  var d=document.createElement("div");d.className="cmc-ev"+(ev.quote?" has-quote":"");
  var u2=ev.node?noteURL2(byId[ev.node]):null;var txt2=u2?'<a class="cmx-link" href="'+u2+'">'+esc(ev.text)+' <span class="cmx-ext">↗</span></a>':esc(ev.text);
  d.innerHTML='<span class="d">'+DATES[ev.day]+"</span><span>"+txt2+(ev.quote?'<span class="qmark">\u201c</span>':"")+"</span>";if(ev.quote){d.onclick=function(){window.CMQ_open(ev);};}
  tl.appendChild(d);
});
})();
(function(){
var DATA=window.CM_DATA;
var DATES=DATA.dates,NODES=DATA.nodes,EDGES=DATA.edges;
var CL=[["hub","Origin"],["env","Devices"],["mono","Making"],["ops","Ops and life"]];
var TNAME={branch:"Branch",hov:"Handover",cron:"Recurring",rel:"Related"};
var byId={};NODES.forEach(function(n){byId[n.id]=n;});
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
var tree=document.getElementById("cmtTree"),detail=document.getElementById("cmtDetail");
document.getElementById("cmtCount").textContent="Chat "+NODES.length+"  items / clusters  "+CL.length;
var folders=[],rowsById=new Map();
CL.forEach(function(c,ci){
  var list=NODES.filter(function(n){return n.cluster===c[0];}).sort(function(a,b){return a.day-b.day;});
  if(!list.length)return;
  var det=document.createElement("details");det.className="cmt-folder";det.open=(ci===0);
  var sum=document.createElement("summary");
  sum.innerHTML=(ci<CL.length-1?"├── ":"└── ")+c[0]+"/ "+esc(c[1])+'<span class="cnt" data-total="'+list.length+'" data-arch="'+list.filter(function(n){return n.archived;}).length+'">'+list.length+"  items</span>";
  det.appendChild(sum);
  var box=document.createElement("div");box.className="cmt-nodes";
  list.forEach(function(n,i){
    var b=document.createElement("button");b.type="button";b.className="cmt-node"+(n.archived?" arch":"");
    b.innerHTML=(i<list.length-1?"├── ":"└── ")+esc(n.label)+'<span class="dt">'+DATES[n.day]+"〜</span>";
    b.addEventListener("click",function(){
      [].forEach.call(tree.querySelectorAll(".cmt-node.sel"),function(x){x.classList.remove("sel");});
      b.classList.add("sel");
      var items="";
      EDGES.forEach(function(e){var other=null,dir="";if(e.a===n.id){other=byId[e.b];dir=e.t==="rel"?"―":"→";}else if(e.b===n.id){other=byId[e.a];dir=e.t==="rel"?"―":"←";}
        if(other)items+="<li>"+esc(other.label)+" "+dir+" "+TNAME[e.t]+"（"+DATES[e.day]+"）"+(e.note?"："+esc(e.note):"")+"</li>";});
      detail.style.display="";
      detail.innerHTML="<h4>"+esc(n.label)+(n.archived?'<span class="cg2-tag">Archived</span>':"")+'</h4><p class="role">'+esc(n.role)+'</p><p class="role">Born: '+DATES[n.day]+"</p>"+(items?"<ul>"+items+"</ul>":"");
    });
    rowsById.set(n.id,b);
    box.appendChild(b);
  });
  det.appendChild(box);tree.appendChild(det);folders.push(det);
});
window.CM_treeGo=function(id){
  var row=rowsById.get(id);
  if(!row)return;
  for(var parent=row.parentElement;parent;parent=parent.parentElement){
    if(parent.tagName==="DETAILS")parent.open=true;
  }
  row.click();
};
document.getElementById("cmtOpenAll").addEventListener("click",function(){folders.forEach(function(f){f.open=true;});});
document.getElementById("cmtCloseAll").addEventListener("click",function(){folders.forEach(function(f){f.open=false;});});
var aC=document.getElementById("cg2Arch");
function archVis(){[].forEach.call(tree.querySelectorAll(".cmt-node.arch"),function(el){el.style.display=aC.checked?"":"none";});}
aC.addEventListener("change",archVis);archVis();
})();
(function(){
function togCls(el,c,on){var cur=el.getAttribute("class")||"";var has=(" "+cur+" ").indexOf(" "+c+" ")>=0;if(on&&!has)el.setAttribute("class",cur?cur+" "+c:c);else if(!on&&has)el.setAttribute("class",(" "+cur+" ").split(" "+c+" ").join(" ").replace(/^\s+|\s+$/g,""));}
function addCls(el,c){togCls(el,c,true);}function remCls(el,c){togCls(el,c,false);}
var root=document.getElementById("cmxRoot");
var vg=document.getElementById("viewGraph"),vc=document.getElementById("viewCards"),vt=document.getElementById("viewTree");
var bG=document.getElementById("cmxVGraph"),bC=document.getElementById("cmxVCards"),bT=document.getElementById("cmxVTree");
var toneBtn=document.getElementById("cmxToneBtn");
var toneIcons=toneBtn.querySelectorAll("[data-tone]");
var toneOrder=["std","dark","mono"];
var toneLabels={std:"standard",dark:"dark",mono:"mono"};
var tctl=[document.getElementById("cg2Play"),document.getElementById("cg2Slider"),document.getElementById("cg2Date")];
var data=window.CM_DATA, LAST=data.dates.length-1;
var nodesById=new Map(data.nodes.map(function(n){return [n.id,n];}));
var st={view:"graph",tone:"std",seenDay:LAST,lastNew:[],lastSeen:LAST};
var hasSeenDay=false, arrivals=[], nextArrival=0;
var newChip=document.getElementById("cmxNewChip"),newCount=document.getElementById("cmxNewCount");
var newLabel=document.getElementById("cmxNewLabel"),newPanel=document.getElementById("cmxNewPanel");
var newButton=newChip.querySelector("button");
function closeNewPanel(){
  newPanel.style.display="none";
  newButton.setAttribute("aria-expanded","false");
}
function mergeState(s){
  st.view=s.view||st.view;
  if(toneOrder.indexOf(s.tone)>=0)st.tone=s.tone;
  if(Number.isInteger(s.seenDay)){
    if(s.seenDay!==st.seenDay)nextArrival=0;
    st.seenDay=s.seenDay;hasSeenDay=true;
  }
  if(Array.isArray(s.lastNew))st.lastNew=s.lastNew;
  if(Number.isInteger(s.lastSeen))st.lastSeen=s.lastSeen;
}
var bb=document.getElementById("cmxBrowserBtn"),bs=document.getElementById("cmxBrowserSeg"),hb2=document.getElementById("cmxHelpBrowser");
var emb=false;try{emb=(window.self!==window.top)||!!window.hatchWidget;}catch(e){emb=true;}
if(bb&&bs&&window.CM_DATA&&window.CM_DATA.browserUrl&&emb){bb.setAttribute("href",window.CM_DATA.browserUrl);bs.style.display="";if(hb2)hb2.style.display="";}
try{if(window.hatchWidget&&window.hatchWidget.getState){var s=window.hatchWidget.getState({view:"graph",tone:"std"});if(s)mergeState(s);}}catch(e){}
function save(){try{if(window.hatchWidget&&window.hatchWidget.setState)window.hatchWidget.setState({view:st.view,tone:st.tone,seenDay:st.seenDay,lastNew:st.lastNew,lastSeen:st.lastSeen});}catch(e){}}
function syncCounts(){
  var showArch=aC.checked;
  var vis=data.nodes.filter(function(n){return showArch||!n.archived;}).length;
  if(st.view!=="graph")document.getElementById("cg2Count").textContent=vis;
  var cmcN=document.getElementById("cmcN");if(cmcN)cmcN.textContent="Chat "+vis+"  items";
  var cmtCount=document.getElementById("cmtCount");
  if(cmtCount){var clus={};data.nodes.forEach(function(n){if(showArch||!n.archived)clus[n.cluster]=1;});cmtCount.textContent="Chat "+vis+"  items / clusters  "+Object.keys(clus).length;}
  [].forEach.call(document.querySelectorAll(".cmc-sec h3 .cnt,.cmt-folder>summary .cnt"),function(el){
    var total=Number(el.getAttribute("data-total")),arch=Number(el.getAttribute("data-arch"));
    el.textContent=(!showArch&&arch)?(total-arch)+" / "+total+"  items":total+"  items";
  });
}
function syncDateLabel(){
  var dateEl=document.getElementById("cg2Date");if(!dateEl)return;
  if(st.view==="graph"){
    dateEl.classList.remove("cmx-all");
    if(dateEl.dataset.saved){dateEl.textContent=dateEl.dataset.saved;delete dateEl.dataset.saved;}
  }else{
    if(!dateEl.dataset.saved)dateEl.dataset.saved=dateEl.textContent;
    dateEl.textContent="All dates";
    dateEl.classList.add("cmx-all");
  }
}
function apply(){
  var v=st.view;
  vg.style.display=v==="graph"?"":"none";vc.style.display=v==="cards"?"":"none";vt.style.display=v==="tree"?"":"none";
  togCls(bG,"cmx-on",v==="graph");togCls(bC,"cmx-on",v==="cards");togCls(bT,"cmx-on",v==="tree");
  tctl.forEach(function(el){if(el&&el.id!=="cg2Date")togCls(el,"cmx-off",v!=="graph");});
  if(v==="graph"&&window.CM_refreshCount)window.CM_refreshCount();
  syncCounts();syncDateLabel();syncBadge();
  togCls(root,"tone-dark",st.tone==="dark");
  togCls(root,"tone-mono",st.tone==="mono");
  [].forEach.call(toneIcons,function(icon){
    icon.style.display=icon.getAttribute("data-tone")===st.tone?"block":"none";
  });
  toneBtn.setAttribute("aria-label","Tone: "+toneLabels[st.tone]+" (tap to switch)");
  if(window.CM_applyTone)window.CM_applyTone(st.tone);
  arrivals=window.CM_updateNew(window.hatchWidget?st.seenDay:LAST,st.tone);
  var previous=!arrivals.length&&window.hatchWidget&&st.lastNew.length;
  newLabel.textContent=previous?"Previous":"NEW";
  newCount.textContent=previous?st.lastNew.length:arrivals.length;
  newChip.style.opacity=previous?".6":"";
  newChip.style.display=arrivals.length||previous?"":"none";
  if(!previous||v!=="graph")closeNewPanel();
}
function showNewNode(n){
  var switched=st.view!=="graph";
  if(switched){st.view="graph";apply();}
  window.CM_showNew(n);
  if(switched)save();
}
function toggleNewPanel(){
  if(newPanel.style.display!=="none"){closeNewPanel();return;}
  var switched=st.view!=="graph";
  if(switched){st.view="graph";apply();}
  var batch=st.lastNew.map(function(id){return nodesById.get(id);}).filter(Boolean);
  newPanel.textContent="";
  var heading=document.createElement("h4");
  heading.textContent="Previous new ("+batch.length+" items）";
  newPanel.appendChild(heading);
  batch.forEach(function(n){
    var row=document.createElement("button");
    row.type="button";row.className="cmt-node";
    row.textContent=n.label+" "+data.dates[n.day];
    row.addEventListener("click",function(){showNewNode(n);closeNewPanel();});
    newPanel.appendChild(row);
  });
  newPanel.style.display="";
  newButton.setAttribute("aria-expanded","true");
  if(switched)save();
}
newButton.addEventListener("click",function(){
  if(!arrivals.length){
    if(window.hatchWidget&&st.lastNew.length)toggleNewPanel();
    return;
  }
  if(nextArrival===arrivals.length){
    st.lastNew=arrivals.map(function(n){return n.id;});
    st.lastSeen=st.seenDay;
    st.seenDay=LAST;nextArrival=0;apply();save();
    return;
  }
  showNewNode(arrivals[nextArrival++]);
});
bG.addEventListener("click",function(){st.view="graph";apply();save();});
bC.addEventListener("click",function(){st.view="cards";apply();save();});
bT.addEventListener("click",function(){st.view="tree";apply();save();});
toneBtn.addEventListener("click",function(){
  st.tone=toneOrder[(toneOrder.indexOf(st.tone)+1)%toneOrder.length];
  apply();
  save();
});
var aB=document.getElementById("cmxArchBtn"),aC=document.getElementById("cg2Arch");
function archSync(){var on=aC.checked;togCls(aB,"cmx-on",on);aB.setAttribute("aria-pressed",on?"true":"false");}
aB.addEventListener("click",function(){aC.checked=!aC.checked;aC.dispatchEvent(new Event("change"));archSync();});
var searchBtn=document.getElementById("cmxSearchBtn"),searchRow=document.getElementById("cmxSearchRow");
var searchInput=document.getElementById("cmxSearchInput"),searchResults=document.getElementById("cmxSearchResults");
var searchNodes=data.nodes.slice().sort(function(a,b){return a.day-b.day;});
var fromSel=document.getElementById("cmxFrom"),toSel=document.getElementById("cmxTo"),periodCountEl=document.getElementById("cmxPeriodCount");
data.dates.forEach(function(dt,i){var o1=document.createElement("option");o1.value=i;o1.textContent=dt;fromSel.appendChild(o1);var o2=document.createElement("option");o2.value=i;o2.textContent=dt;toSel.appendChild(o2);});
var DAYIDX={};data.dates.forEach(function(dt,i){DAYIDX[dt]=i;});
function periodRange(){var f=fromSel.value===""?null:Number(fromSel.value),t=toSel.value===""?null:Number(toSel.value);if(f===null&&t===null)return null;var lo=f===null?0:f,hi=t===null?data.dates.length-1:t;if(lo>hi){var tmp=lo;lo=hi;hi=tmp;}return [lo,hi];}
var periodBadge=document.getElementById("cmxPeriodBadge"),periodBadgeText=document.getElementById("cmxPeriodBadgeText");
function syncBadge(){
  var pr=periodRange();
  var show=!!pr&&searchRow.hidden;
  document.getElementById("cmxBadgeRow").style.display=show?"block":"none";
  if(pr)periodBadgeText.textContent="Period "+data.dates[pr[0]]+(pr[0]===pr[1]?"":" 〜 "+data.dates[pr[1]]);
}
periodBadge.addEventListener("click",function(){setSearchOpen(true);});
document.getElementById("cmxPeriodBadgeClear").addEventListener("click",function(ev){ev.stopPropagation();clearPeriod();updateSearch();});
function applyPeriod(){
  var pr=periodRange();
  syncBadge();
  var rows=document.querySelectorAll(".cg2-ev,.cmc-ev");
  for(var i=0;i<rows.length;i++){var dEl=rows[i].querySelector(".d");var di=dEl?DAYIDX[dEl.textContent.trim()]:null;var out=pr&&di!=null&&(di<pr[0]||di>pr[1]);togCls(rows[i],"cmx-out",!!out);}
  if(!pr){periodCountEl.textContent="";return;}
  var ec=0;data.events.forEach(function(ev){if(ev.day>=pr[0]&&ev.day<=pr[1])ec++;});
  var nc=0;data.nodes.forEach(function(n){if(n.archived&&!aC.checked)return;if(n.day>=pr[0]&&n.day<=pr[1])nc++;});
  periodCountEl.textContent="In period ("+data.dates[pr[0]]+" 〜 "+data.dates[pr[1]]+"): events "+ec+"  items, chats  "+nc+"  items";
}
function clearPeriod(){fromSel.value="";toSel.value="";applyPeriod();}
fromSel.addEventListener("change",function(){applyPeriod();updateSearch();});
toSel.addEventListener("change",function(){applyPeriod();updateSearch();});
var dateEl2=document.getElementById("cg2Date");
if(dateEl2){dateEl2.title="Filter to this day";dateEl2.addEventListener("click",function(){if(st.view!=="graph")return;var di=DAYIDX[dateEl2.textContent.trim()];if(di==null)return;fromSel.value=di;toSel.value=di;applyPeriod();if(searchRow.hidden)setSearchOpen(true);updateSearch();});}
function setSearchOpen(open){
  searchRow.hidden=!open;
  togCls(searchBtn,"cmx-on",open);
  searchBtn.setAttribute("aria-expanded",String(open));
  if(open){searchInput.focus();syncBadge();return;}
  searchInput.value="";
  searchResults.textContent="";
  syncBadge();
  searchBtn.focus({preventScroll:true});
}
function updateSearch(){
  var query=searchInput.value.trim().toLowerCase();
  searchResults.textContent="";
  var pr=periodRange();
  if(!query&&!pr)return;
  var count=0,total=0,cap=query?8:40;
  for(var sni=0;sni<searchNodes.length;sni++){var node=searchNodes[sni];
    if(node.archived&&!aC.checked)continue;
    if(pr&&(node.day<pr[0]||node.day>pr[1]))continue;
    if(query&&![node.label,node.role,node.id].some(function(value){return value.toLowerCase().indexOf(query)>=0;}))continue;
    total++;
    if(count>=cap)continue;
    var result=document.createElement("button"),label=document.createElement("span"),date=document.createElement("time");
    result.type="button";
    label.textContent=node.label;
    date.textContent=data.dates[node.day];
    result.appendChild(label);
    result.appendChild(date);
    result.addEventListener("click",function(){
      if(st.view==="cards")window.CM_cardGo(node.id);
      else if(st.view==="tree")window.CM_treeGo(node.id);
      else window.CM_showNew(node);
      setSearchOpen(false);
    });
    searchResults.appendChild(result);
    count++;
  }
  if(total>count){
    var more=document.createElement("span");more.className="cmx-more";
    more.textContent="and "+(total-count)+"  items";
    searchResults.appendChild(more);
  }
}
searchBtn.addEventListener("click",function(){setSearchOpen(searchRow.hidden);});
searchInput.addEventListener("input",updateSearch);
searchInput.addEventListener("keydown",function(ev){
  if(ev.key==="Escape"){ev.stopPropagation();setSearchOpen(false);}
});
aC.addEventListener("change",function(){applyPeriod();updateSearch();syncCounts();syncDateLabel();});
archSync();
var hB=document.getElementById("cmxHelpBtn"),hP=document.getElementById("cmxHelp");
hB.addEventListener("click",function(){var open=hP.style.display==="none";hP.style.display=open?"":"none";togCls(hB,"cmx-on",open);hB.setAttribute("aria-pressed",open?"true":"false");});
if(window.hatchWidget&&window.addEventListener){window.addEventListener("keydown",function(ev){if(ev.key==="Escape")closeNewPanel();});window.addEventListener("hatch-widget-state",function(ev){if(ev.detail&&ev.detail.state){mergeState(ev.detail.state);apply();}});}
apply();
if(window.hatchWidget&&!hasSeenDay)save();
})();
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
  document.getElementById("cmqSrc").textContent="Source: "+(ev.src||"")+" · Quote  "+(cur+1)+" / "+quotes.length;
  dr.className="open";
  if(dr.scrollIntoView)dr.scrollIntoView();
};
document.getElementById("cmqClose").onclick=function(){document.getElementById("cmqDrawer").className="";};
document.getElementById("cmqPrev").onclick=function(){if(quotes.length)window.CMQ_open(quotes[(cur-1+quotes.length)%quotes.length]);};
document.getElementById("cmqNext").onclick=function(){if(quotes.length)window.CMQ_open(quotes[(cur+1)%quotes.length]);};
document.getElementById("cmqOrig").onclick=function(){
  document.getElementById("cmqSrc").textContent="The source link is not connected in this prototype (in the real thing it jumps to that moment in the transcript)";};
/* utterance-level search chips */
var input=document.getElementById("cmxSearchInput"),results=document.getElementById("cmxSearchResults");
var hits=document.createElement("div");hits.id="cmqSearchHits";
results.parentNode.insertBefore(hits,results.nextSibling);
function updateHits(){
  var q=input.value.replace(/^\s+|\s+$/g,"").toLowerCase();hits.innerHTML="";
  if(!q)return;
  for(var i=0;i<quotes.length;i++){(function(ev){
    var rows=ev.context||[{who:ev.who||"",time:"",text:ev.quote,hit:true}];
    for(var j=0;j<rows.length;j++){var r=rows[j];
      if(r.text.toLowerCase().indexOf(q)>=0){
        var b=document.createElement("button");b.type="button";
        b.innerHTML='<span class="who">Utterance  '+DATES[ev.day]+" "+esc(r.who)+"</span>"+esc(r.text);
        b.onclick=function(){window.CMQ_open(ev);};
        hits.appendChild(b);
      }}
  })(quotes[i]);}
}
input.addEventListener("input",updateHits);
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
