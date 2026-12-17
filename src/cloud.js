import { createClient } from '@supabase/supabase-js';

// Values come from the .env file (VITE_ variables are safe to expose: the anon key is public by design)
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export function startCloud() {
(async()=>{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K='ptm2_t',loc=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}};
const tid=n=>{let h=5381;for(const c of n)h=(h*33^c.charCodeAt(0))>>>0;return 't'+h.toString(36)};
const tst=t=>{const e=$('toast');if(e){e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2500)}};
const refresh=()=>{if(document.body.dataset.view==='home')$('vHome').click()};
const ok=async p=>{const r=await p;if(r.error)throw r.error;return r.data};
let sb=null,me=null,admin=false,uid=null,ready=false,busy=false,again=false,synced={},sys='Connecting…',lo0=0,dead=false;
const st0=document.createElement('style');st0.textContent='input[type=email],input[type=password]{width:100%;padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--bg)}';document.head.appendChild(st0);
const chip=document.createElement('div');chip.className='acct';document.querySelector('.top').appendChild(chip);
function paint(){const n=me?me.name||'You':'';chip.innerHTML=me?`<span class="av">${esc(n[0]||'?').toUpperCase()}</span><span class="nm">${esc(n)}</span><span class="rl ${admin?'ad':''}">${admin?'Admin':'Member'}</span><span class="sy">${esc(sys)}</span>${admin?'<button class="btn" id="admBtn" type="button">Admin panel</button>':''}<button class="btn" id="soBtn" type="button">Sign out</button>`:'';const b=$('admBtn');if(b)b.onclick=()=>openAdm();const s=$('soBtn');if(s)s.onclick=signOut}
paint();
async function signOut(){ready=false;try{await sb.auth.signOut()}catch(e){}['ptm2','ptm2_t','ptm2_ts','ptm2_uid','ptm2_ct'].forEach(k=>localStorage.removeItem(k));location.reload()}
/* Storage hook: every tournament save/delete is synced to the database */
const _si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){_si.apply(this,arguments);if(k===K)setTimeout(push,600)};
async function push(){if(!ready)return;if(busy){again=true;return}busy=true;sys='Syncing…';paint();
 try{const m=loc(),ts=JSON.parse(localStorage.getItem('ptm2_ts')||'{}');
  for(const n in m){const j=JSON.stringify(m[n]);if(synced[n]!==j){const t=Date.now();await ok(sb.from('tournaments').upsert({user_id:uid,name:n,state:j,updated_at:t},{onConflict:'user_id,name'}));synced[n]=j;ts[n]=t}}
  for(const n in synced)if(!(n in m)){await ok(sb.from('tournaments').delete().eq('user_id',uid).eq('name',n));delete synced[n]}
  _si.call(localStorage,'ptm2_ts',JSON.stringify(ts));sys='Synced'}catch(e){sys='Sync failed';tst('Cloud sync failed: '+(e.message||'check your connection'))}
 busy=false;paint();if(again){again=false;push()}}
async function pull(){const rows=await ok(sb.from('tournaments').select('name,state,updated_at').eq('user_id',uid)),m=loc(),ts=JSON.parse(localStorage.getItem('ptm2_ts')||'{}');
 rows.forEach(x=>{if(!x||!x.name)return;synced[x.name]=x.state;if(!(x.name in m)||(ts[x.name]&&x.updated_at>ts[x.name])){try{m[x.name]=JSON.parse(x.state);ts[x.name]=x.updated_at}catch(e){}}});
 _si.call(localStorage,K,JSON.stringify(m));_si.call(localStorage,'ptm2_ts',JSON.stringify(ts));if(dead)return;ready=true;try{tourSel()}catch(e){}refresh();await push()}
/* published standings (readable by everyone, writable by admins) */
let pubs=[];
function drawPubs(){const l=$('pList');$('pubS').style.display=pubs.length?'':'none';const pc=$('pubCount');if(pc)pc.textContent=pubs.length;
 l.innerHTML=pubs.map(p=>`<div class="tc"><div class="ti"><b>${esc(p.name)}</b><small>${(p.teams||0)} teams · by ${esc(p.by_name||'Admin')}</small></div><div class="ta"><button class="btn p" data-cp="${esc(p.id)}">Copy to mine</button></div></div>`).join('')}
$('pList').addEventListener('click',e=>{const p=pubs.find(x=>x.id===e.target.dataset.cp);if(!p)return;const m=loc();let n=p.name+' (copy)';m[n]=JSON.parse(p.state);_si.call(localStorage,K,JSON.stringify(m));setTimeout(push,100);tst('Copied to your tournaments');refresh()});
/* admin panel */
const ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="md" role="dialog" aria-label="Admin panel"><div style="display:flex;justify-content:space-between;align-items:start"><div><h2>Admin panel</h2><p class="sub">Manage published standings, users and workspace branding.</p></div><button class="btn" id="admX" type="button">Close</button></div><div class="mt" role="tablist"><button role="tab" data-t="o" aria-selected="true">Overview</button><button role="tab" data-t="p" aria-selected="false">Publishing</button><button role="tab" data-t="u" aria-selected="false">Users</button><button role="tab" data-t="b" aria-selected="false">Branding</button></div><div id="admB"></div></div>';document.body.appendChild(ov);
let tab='o',site={},usrs=[];
ov.onclick=e=>{if(e.target===ov||e.target.id==='admX')ov.classList.remove('on');const t=e.target.dataset.t;if(t){tab=t;admDraw()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('on')});
function openAdm(){ov.classList.add('on');admDraw()}
function admDraw(){ov.querySelectorAll('.mt button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));const B=$('admB'),m=loc(),ks=Object.keys(m);
 if(tab==='o')B.innerHTML=`<div class="kp"><div><b>${ks.length}</b><span>My tournaments</span></div><div><b>${pubs.length}</b><span>Published</span></div><div><b>${esc(sys)}</b><span>Database</span></div></div><div class="ar"><div><b>${esc(me.name||'You')}</b><small>${esc(me.email||'')} · Admin</small></div></div><p class="sub" style="margin-top:12px">Anyone can sign up and keeps their own private tournaments. Only admins can publish standings, manage users or change branding.</p>`;
 if(tab==='p')B.innerHTML=`<h2 style="font-size:15px">Publish from my tournaments</h2>${ks.map(k=>`<div class="ar"><div><b>${esc(k)}</b><small>${(m[k].teams||[]).length} teams</small></div><button class="btn p" data-pub="${esc(k)}">Publish</button></div>`).join('')||'<p class="sub">No tournaments yet.</p>'}<h2 style="font-size:15px;margin-top:18px">Published</h2>${pubs.map(p=>`<div class="ar"><div><b>${esc(p.name)}</b><small>by ${esc(p.by_name||'Admin')}</small></div><button class="btn" data-unp="${esc(p.id)}">Unpublish</button></div>`).join('')||'<p class="sub">Nothing published.</p>'}`;
 if(tab==='u')B.innerHTML=`<p class="sub">Everyone who has signed up appears here. Kicked users lose access to saving immediately.</p>${usrs.sort((a,b)=>(b.seen||0)-(a.seen||0)).map(u=>{const k=u.blocked;return `<div class="ar"><div><b>${esc(u.name||'User')}${k?' · <span style="color:var(--acc)">Kicked</span>':''}</b><small>${esc(u.email||'')}<br>${Date.now()-(u.seen||0)<90000?'<span style="color:#1a9e4b">● Online now</span> · ':''}${u.is_admin?'Admin':'Member'} · last seen ${esc(new Date(u.seen||0).toLocaleString())}<br>${u.tournaments||0} tournaments · ${u.teams||0} teams · ${u.posters||0} posters · ${Math.round(u.mins||0)} min · ${u.sessions||1} visits${u.want==='admin'&&!u.is_admin?' · <b style="color:var(--acc)">Requested admin</b>':''}</small></div>${u.is_admin?'':k?`<button class="btn" data-ubk="${esc(u.id)}">Restore</button>`:`${u.want==='admin'?`<button class="btn" data-mka="${esc(u.id)}">Make admin</button> `:''}<button class="btn" data-lo="${esc(u.id)}">Log out</button> <button class="btn p" data-blk="${esc(u.id)}">Kick</button>`}</div>`}).join('')||'<p class="sub">No users yet.</p>'}`;
 if(tab==='b')B.innerHTML=`<label>Organization name</label><input type="text" id="bOrg" maxlength="30" value="${esc(site.org||'')}" placeholder="Point Table"><label>Accent color</label><input type="color" id="bAcc" value="${esc(site.accent||'#d6102a')}"><button class="btn p" id="bSave" type="button" style="margin-top:12px">Save branding</button>`}
$('admB').addEventListener('click',async e=>{const d=e.target.dataset;try{
 if(d.pub){const m=loc()[d.pub];await ok(sb.from('published').upsert({id:tid(d.pub),name:d.pub,state:JSON.stringify(m),teams:(m.teams||[]).length,by_name:me.name||'Admin',updated_at:Date.now()}));tst('Published');await loadPubs()}
 if(d.lo){await ok(sb.from('profiles').update({logout_at:Date.now()}).eq('id',d.lo));tst('User logged out')}
 if(d.blk){await ok(sb.from('profiles').update({blocked:true}).eq('id',d.blk));tst('User kicked');await loadUsers()}
 if(d.ubk){await ok(sb.from('profiles').update({blocked:false}).eq('id',d.ubk));tst('User restored');await loadUsers()}
 if(d.mka){await ok(sb.from('profiles').update({is_admin:true}).eq('id',d.mka));tst('User is now an admin');await loadUsers()}
 if(d.unp){await ok(sb.from('published').delete().eq('id',d.unp));tst('Unpublished');await loadPubs()}
 if(e.target.id==='bSave'){await ok(sb.from('site_config').upsert({id:1,org:$('bOrg').value.trim(),accent:$('bAcc').value}));tst('Branding saved');await loadSite()}}catch(x){tst('Action failed: '+(x.message||'admin access required'))}});
function brand(){if(site.accent)document.documentElement.style.setProperty('--acc',site.accent);const l=document.querySelector('.logo');if(l&&site.org)l.innerHTML='<i>▦</i>'+esc(site.org)}
/* data loaders */
async function loadPubs(){try{pubs=await ok(sb.from('published').select('*').order('updated_at',{ascending:false}));drawPubs();if(ov.classList.contains('on'))admDraw()}catch(e){}}
async function loadSite(){try{site=(await ok(sb.from('site_config').select('*').eq('id',1).maybeSingle()))||{};brand()}catch(e){}}
async function loadUsers(){if(!admin)return;try{usrs=await ok(sb.from('profiles').select('*'));if(ov.classList.contains('on'))admDraw()}catch(e){}}
/* modals */
function modal(html,z){const g=document.createElement('div');g.className='ov on';g.style.zIndex=z||9998;g.innerHTML='<div class="md" style="width:min(420px,100%);text-align:center">'+html+'</div>';document.body.appendChild(g);return g}
function loginGate(){return new Promise(res=>{let mode='in';document.body.dataset.auth='gate';const sp=$('splash');if(sp)sp.remove();
 const g=document.createElement('div');g.id='authGate';document.body.appendChild(g);
 const draw=(msg)=>{g.innerHTML=`<div class="ag-brand"><div class="logo"><i>▦</i>${esc(site.org||'Point Table')}</div><h1>Run your standings.<br>Export poster-ready tables.</h1><p>Tournament points, live dashboards and ready-to-post designs for your esports community.</p><ul><li>Auto-sorted standings and match results</li><li>Dashboards with leaders, top fraggers and breakdowns</li><li>Your tournaments saved to your account on every device</li></ul></div>
 <div class="ag-form"><div class="ag-card"><h2>${mode==='in'?'Welcome back':'Create your account'}</h2><p class="sub">${mode==='in'?'Sign in to open your tournaments.':'It takes a few seconds.'}</p>
 <button class="btn ag-g" id="lgG" type="button"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>Continue with Google</button><div class="ag-or"><span>or with email</span></div>
 ${mode==='up'?'<input type="text" id="lgN" placeholder="Your name" maxlength="30" autocomplete="name">':''}<input type="email" id="lgE" placeholder="Email" autocomplete="email"><input type="password" id="lgP" placeholder="Password (min 6 characters)" autocomplete="${mode==='in'?'current-password':'new-password'}">
 ${mode==='up'?'<label class="ag-chk"><input type="checkbox" id="lgA"> Request admin access (an admin must approve)</label>':''}
 <p class="sub" id="lgM" role="status" style="min-height:20px;margin:6px 0">${esc(msg||'')}</p><button class="btn p" id="lgGo" type="button" style="width:100%">${mode==='in'?'Sign in':'Create account'}</button><button class="ag-sw" id="lgSw" type="button">${mode==='in'?'New here? Create an account':'Have an account? Sign in'}</button></div></div>`;const e=$('lgE');if(e)e.focus()};
 draw();let working=false;
 const go=async()=>{if(working)return;const email=$('lgE').value.trim(),password=$('lgP').value,M=$('lgM'),B=$('lgGo');if(!email||!password){M.textContent='Enter your email and password.';return}
  working=true;B.disabled=true;M.textContent='Please wait…';
  try{if(mode==='in'){const {data,error}=await sb.auth.signInWithPassword({email,password});if(error){M.textContent=error.message;return}g.remove();res(data.session)}
  else{const name=($('lgN').value||'').trim()||email.split('@')[0],want=$('lgA').checked?'admin':'user';const {data,error}=await sb.auth.signUp({email,password,options:{data:{name,want}}});if(error){M.textContent=error.message;return}
   if(data.session){g.remove();res(data.session)}else{mode='in';draw('Check your email to confirm your account, then sign in.')}}}
  finally{working=false;const b=$('lgGo');if(b)b.disabled=false}};
 g.onclick=async e=>{const t=e.target.closest('button'),id=t&&t.id;if(id==='lgGo')go();if(id==='lgSw'){mode=mode==='in'?'up':'in';draw()}
  if(id==='lgG'){const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)$('lgM').textContent=error.message}};
 g.addEventListener('keydown',e=>{if(e.key==='Enter')go()})})}
function fatal(t,d){document.body.dataset.auth='gate';const sp=$('splash');if(sp)sp.remove();const g=document.createElement('div');g.id='authGate';g.innerHTML=`<div class="ag-form" style="grid-column:1/-1"><div class="ag-card" style="text-align:center"><h2>${esc(t)}</h2><p class="sub">${esc(d)}</p><button class="btn p" type="button" onclick="location.reload()">Try again</button></div></div>`;document.body.appendChild(g)}
function lock(){ready=false;dead=true;document.body.dataset.auth='gate';modal('<h2>Access removed</h2><p class="sub">An admin has removed your access to this workspace.</p><button class="btn p" type="button" onclick="location.reload()">Back</button>',9999)}
function forced(){ready=false;dead=true;document.body.dataset.auth='gate';sb.auth.signOut().finally(()=>{const g=modal('<h2>You were logged out</h2><p class="sub">An admin ended your session.</p><button class="btn p" type="button">Sign in again</button>',9999);g.querySelector('button').onclick=()=>location.reload()})}
function watch(p){if(!p||admin)return;if(p.blocked)lock();else if((p.logout_at||0)>lo0){lo0=p.logout_at;forced()}}
/* ---------- start ---------- */
if(!SUPABASE_URL||!SUPABASE_ANON_KEY){fatal('Setup needed','Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file, then restart.');return}
sb=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
let session=null;
try{({data:{session}}=await sb.auth.getSession())}catch(e){}
if(!session){loadSite();session=await loginGate()}
const u=session.user;uid=u.id;
const nm=(u.user_metadata&&(u.user_metadata.name||u.user_metadata.full_name))||(u.email||'User').split('@')[0];
const prev=localStorage.getItem('ptm2_uid');
if(prev&&prev!==uid){['ptm2','ptm2_t','ptm2_ts','ptm2_ct'].forEach(k=>localStorage.removeItem(k));localStorage.setItem('ptm2_uid',uid);location.reload();return}
localStorage.setItem('ptm2_uid',uid);
/* show the app right away; everything below loads in the background */
me={name:nm,email:u.email};sys='Syncing…';paint();
{const sp=$('splash');if(sp)sp.remove();document.body.dataset.auth='ok';try{tourSel()}catch(e){}refresh()}
try{
 const wantMeta=(u.user_metadata&&u.user_metadata.want)||'user';
 const getPr=async()=>{let pr=await ok(sb.from('profiles').select('*').eq('id',uid).maybeSingle());
  if(!pr){await ok(sb.from('profiles').upsert({id:uid,email:u.email,name:nm,want:wantMeta},{onConflict:'id'}));pr=await ok(sb.from('profiles').select('*').eq('id',uid).single())}return pr};
 const [pr]=await Promise.all([getPr(),loadPubs(),loadSite(),pull().catch(e=>{sys='Sync failed';paint();tst('Could not load your tournaments: '+(e.message||e))})]);
 admin=!!pr.is_admin;me={name:pr.name||nm,email:u.email};lo0=pr.logout_at||0;
 if(pr.blocked&&!admin){lock();return}
 paint();
 let P=pr.posters||0,M=pr.mins||0;
 const cnt=()=>{const m=loc(),k=Object.keys(m);return{tournaments:k.length,teams:k.reduce((a,n)=>a+((m[n].teams||[]).length),0)}};
 ok(sb.from('profiles').update(Object.assign({want:pr.want||(admin?'admin':wantMeta),seen:Date.now(),sessions:(pr.sessions||0)+1},cnt())).eq('id',uid)).catch(()=>{});
 document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[download]');if(a&&/\.png$/i.test(a.download||'')){P++;sb.from('profiles').update({posters:P}).eq('id',uid).then(()=>{})}});
 const beat=async()=>{if(document.hidden)return;M+=0.5;try{await ok(sb.from('profiles').update(Object.assign({seen:Date.now(),mins:M,posters:P},cnt())).eq('id',uid))}catch(e){}
  try{watch(await ok(sb.from('profiles').select('blocked,logout_at').eq('id',uid).maybeSingle()))}catch(e){}if(admin)loadUsers()};
 setInterval(beat,30000);
 sb.channel('ptm-live')
  .on('postgres_changes',{event:'*',schema:'public',table:'published'},loadPubs)
  .on('postgres_changes',{event:'*',schema:'public',table:'site_config'},loadSite)
  .on('postgres_changes',{event:'*',schema:'public',table:'profiles'},async()=>{try{watch(await ok(sb.from('profiles').select('blocked,logout_at').eq('id',uid).maybeSingle()))}catch(e){}loadUsers()})
  .subscribe();
 loadUsers()}catch(e){sys='Offline';paint();tst('Could not reach Supabase: '+(e.message||e))}
})();
}
