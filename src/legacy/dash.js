(function(){
const fmt=n=>Number.isInteger(n)?n:(Math.round(n*10)/10);
function dash(){
 const el=$("dash");if(!el)return;
 const ts=computed().filter(t=>String(t.n||"").trim());
 if(!ts.length){el.innerHTML='<div class="dhead"><div><small>Tournament dashboard</small><h1>'+esc(S.title||"Untitled")+'</h1></div></div><div class="panel empty"><b>No teams yet</b><br>Add teams in the box above, or open the Poster editor to paste a slot list.</div>';return}
 const m=isNaN(+S.kmult)?1:+S.kmult;
 const kills=ts.reduce((a,t)=>a+(+t.kills||0),0),tot=ts.reduce((a,t)=>a+t.tot,0);
 const mx=Math.max(1,...ts.map(t=>t.tot)),played=Math.max(0,...ts.map(t=>+t.mp||0));
 const by=k=>ts.slice().sort((a,b)=>(+b[k]||0)-(+a[k]||0))[0];
 const fr=by("kills"),wn=by("win"),pl=by("place");
 const top3=ts.slice(0,3),order=[1,0,2].filter(i=>top3[i]);
 const rows=ts.slice(0,16).map((t,i)=>{const pp=(+t.place||0)/mx*100,kp=(+t.kills||0)*m/mx*100;
  return `<div class="lr"><span class="rk">${i+1}</span><span class="nm" title="${esc(t.n)}">${esc(t.n)}</span><div class="bar"><i class="a" style="width:${pp}%"></i><i class="b" style="width:${kp}%"></i></div><span class="tt">${fmt(t.tot)}</span></div>`}).join("");
 const tr=ts.map((t,i)=>`<tr class="${i<3?'r'+(i+1):''}"><td><span class="rb">${i+1}</span></td><td>${esc(t.n)}</td><td>${t.mp||0}</td><td>${t.win||0}</td><td>${fmt(+t.place||0)}</td><td>${t.kills||0}</td><td class="tcell"><i style="width:${t.tot/mx*100}%"></i><b>${fmt(t.tot)}</b></td></tr>`).join("");
 const frag=ts.slice().sort((a,b)=>(+b.kills||0)-(+a.kills||0)).slice(0,5),mk=Math.max(1,+frag[0].kills||0);
 const fl=frag.map((t,i)=>`<div class="lr f"><span class="rk">${i+1}</span><span class="nm" title="${esc(t.n)}">${esc(t.n)}</span><div class="bar"><i class="b" style="width:${(+t.kills||0)/mk*100}%"></i></div><span class="tt">${t.kills||0}</span></div>`).join("");
 el.innerHTML=`
 <div class="dhead"><div><small>Tournament dashboard</small><h1>${esc(S.title||"Untitled")}</h1></div><button class="btn p" id="goEdit" type="button">Open poster editor</button></div>
 <div class="kpis">
  <div class="kpi"><small>Teams</small><b>${ts.length}</b><span>in this tournament</span></div>
  <div class="kpi lead"><small>Leader</small><b>${fmt(ts[0].tot)}</b><span>${esc(ts[0].n)}</span></div>
  <div class="kpi"><small>Total kills</small><b>${kills}</b><span>${m}× per kill</span></div>
  <div class="kpi"><small>Avg points</small><b>${fmt(tot/ts.length)}</b><span>per team</span></div>
  <div class="kpi"><small>Matches</small><b>${played||MN()||"–"}</b><span>played</span></div>
 </div>
 <div class="dgrid">
  <section class="panel"><h2>Points breakdown</h2>
   <div class="lg"><span><s style="background:var(--acc2)"></s>Placement</span><span><s style="background:var(--acc)"></s>Kills</span></div>
   <div class="lb">${rows}</div>${ts.length>16?`<div class="hint">Showing top 16 of ${ts.length}. Full list below.</div>`:""}</section>
  <div class="dside">
   <section class="panel"><h2>Top 3</h2><div class="pod">${order.map(i=>`<div class="pc p${i+1}"><em>#${i+1}</em><b>${esc(top3[i].n)}</b><strong>${fmt(top3[i].tot)}</strong></div>`).join("")}</div></section>
   <section class="panel"><h2>Highlights</h2><div class="hl">
    <div><span>Top fragger</span><b>${esc(fr.n)} · ${fr.kills||0} kills</b></div>
    <div><span>Most wins</span><b>${esc(wn.n)} · ${wn.win||0}</b></div>
    <div><span>Best placement pts</span><b>${esc(pl.n)} · ${fmt(+pl.place||0)}</b></div></div></section>
   <section class="panel"><h2>Top fraggers</h2><div class="lb">${fl}</div></section>
  </div>
 </div>
 <section class="panel"><h2>Full standings</h2><div class="tw"><table class="dt"><thead><tr><th>#</th><th>Team</th><th>MP</th><th>Win</th><th>Place</th><th>Kills</th><th>Total</th></tr></thead><tbody>${tr}</tbody></table></div></section>`;
 const g=$("goEdit");if(g)g.onclick=()=>view("edit")}
function quick(){const n=$("qName");if(document.activeElement!==n)n.value=S.title||"";
 $("qChips").innerHTML=S.teams.map((t,i)=>`<span class="chip"><span>${esc(t.n||"Team "+(i+1))}</span><button type="button" data-q="${i}" aria-label="Remove team">✕</button></span>`).join("")}
function addQ(){const f=$("qTeam"),v=f.value.trim();if(!v)return;S.teams.push({n:v.slice(0,40),mp:0,win:0,place:0,kills:0});teamList();render();f.value="";f.focus()}
$("qName").addEventListener("input",e=>{S.title=e.target.value;$("title").value=e.target.value;render()});
$("qTeam").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();addQ()}});
$("qAdd").onclick=addQ;
$("qChips").addEventListener("click",e=>{const i=e.target.dataset.q;if(i==null)return;S.teams.splice(+i,1);teamList();render()});
let cur='';
function tsave(n){n=String(n||'').trim().slice(0,60);if(!n)return false;const m=tourMap();if(cur&&cur!==n)delete m[cur];m[n]=JSON.parse(JSON.stringify(S));try{localStorage.setItem('ptm2_t',JSON.stringify(m));cur=n;tourSel(n);return true}catch(e){return false}}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function home(){const m=tourMap(),all=Object.keys(m),q=($('hSearch').value||'').trim().toLowerCase(),ks=all.filter(k=>k.toLowerCase().includes(q));
 $('sTour').textContent=all.length;$('sTeams').textContent=all.reduce((a,k)=>a+((m[k].teams||[]).length),0);
 $('hList').innerHTML=ks.length?ks.map(k=>{const tm=(m[k].teams||[]).map(t=>String(t.n||'').trim()).filter(Boolean),n=(m[k].teams||[]).length;
  return `<div class='tc'><div class='th'><span class='tav'>${esc(k[0]||'?').toUpperCase()}</span><div class='ti'><b title='${esc(k)}'>${esc(k)}</b><small>${n} team${n===1?'':'s'}</small></div></div><div class='tchips'>${tm.slice(0,3).map(x=>`<span>${esc(x)}</span>`).join('')}${tm.length>3?`<span class='mo'>+${tm.length-3}</span>`:''}${tm.length?'':`<span class='mo'>No teams yet</span>`}</div><div class='ta'><button class='btn p' data-open='${esc(k)}'>Open</button><button class='btn' data-rm='${esc(k)}'>Delete</button></div></div>`}).join(''):`<div class='empty'>${all.length?'No tournaments match your search.':'No saved tournaments yet. Create your first one above.'}</div>`}
$('hSearch').addEventListener('input',home);
function openT(k){const m=tourMap();if(!m[k])return;S=Object.assign(JSON.parse(JSON.stringify(SAMPLE)),JSON.parse(JSON.stringify(m[k])));cur=k;init();view('dash')}
function createT(){const n=$('hName').value.trim().slice(0,60);if(!n){$('hName').focus();toast('Enter a tournament name');return}
 if(tourMap()[n]){openT(n);toast('Opened existing tournament');return}
 S=Object.assign(JSON.parse(JSON.stringify(SAMPLE)),{title:n,teams:[]});cur='';if(!tsave(n))toast('Could not save in this browser');init();$('hName').value='';view('dash');setTimeout(()=>$('qTeam').focus(),50)}
$('hCreate').onclick=createT;
$('hName').addEventListener('keydown',e=>{if(e.key==='Enter')createT()});
$('hList').addEventListener('click',e=>{const o=e.target.dataset.open,r=e.target.dataset.rm;
 if(o!=null)openT(o);
 if(r!=null){const b=e.target;if(b.dataset.arm){const m=tourMap();delete m[r];try{localStorage.setItem('ptm2_t',JSON.stringify(m))}catch(x){}if(cur===r)cur='';tourSel();home();toast('Deleted')}else{b.dataset.arm='1';b.textContent='Confirm?';setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='Delete'}},3000)}}});
$('vSave').onclick=()=>{const n=String(S.title||'').trim();if(!n){toast('Enter a tournament name first');return}toast(tsave(n)?'Tournament saved':'Not enough browser storage')};
$('vHome').onclick=()=>view('home');
document.querySelector('.logo').onclick=()=>view('home');
let _at;function auto(){$('curName').textContent=S.title||'Untitled';clearTimeout(_at);_at=setTimeout(()=>{if(!cur)return;const m=tourMap();if(m[cur]){m[cur]=JSON.parse(JSON.stringify(S));try{localStorage.setItem('ptm2_t',JSON.stringify(m))}catch(e){}}},700)}
window.dash=dash;
const _save=save;save=function(){_save.apply(this,arguments);try{dash();quick();auto()}catch(e){}};
function view(v){document.body.dataset.view=v;$("vHome").setAttribute("aria-selected",v==="home");$("vDash").setAttribute("aria-selected",v==="dash");$("vEdit").setAttribute("aria-selected",v==="edit");if(v==="home")home();
 try{sessionStorage.setItem("ptm_v",v)}catch(e){}
 if(v==="edit")requestAnimationFrame(()=>{try{fit()}catch(e){}});scrollTo(0,0)}
$("vDash").onclick=()=>view("dash");$("vEdit").onclick=()=>view("edit");
/* group editor panels into tabs */
const P=[...document.querySelectorAll(".ctrl>.panel")];
const G=[["Design",[0,1,2,8]],["Scoring",[3,4]],["Teams",[5]],["Save",[6,7]]];
const bar=document.createElement("div");bar.className="tabs";bar.setAttribute("role","tablist");
function tab(i){[...bar.children].forEach((b,j)=>b.setAttribute("aria-selected",j===i));P.forEach((p,k)=>p.classList.toggle("hide",!G[i][1].includes(k)))}
G.forEach((g,i)=>{const b=document.createElement("button");b.textContent=g[0];b.type="button";b.setAttribute("role","tab");b.onclick=()=>tab(i);bar.appendChild(b)});
document.querySelector(".ctrl").prepend(bar);tab(0);
let v="home";
view(v);dash();quick();home();
})();
