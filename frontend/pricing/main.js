import { startAnalytics, track, visitSource } from '../src/lib/analytics';
import { quotes } from './quotes';
import wide from './film/wide.mp4';
import tall from './film/tall.mp4';

startAnalytics();
// The app sends /pricing here; keep the address clean
if(location.pathname.endsWith('/index.html'))history.replaceState(null,'',location.pathname.slice(0,-10)+location.search+location.hash);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const API=(import.meta.env.VITE_API_URL??'').trim().replace(/\/+$/,''),opened=Date.now();
let priced=false;
const $=i=>document.getElementById(i),
P={gb:{c:'£',platform:7500,mobile:6500,wa:2400,website:1500,assistant:3500,dash:2200,plan:450,care:250,pay:600,app:4000,wax:1500,ai:1800,move:400,lang:500},
ng:{c:'₦',platform:6500000,mobile:4500000,wa:2200000,website:750000,assistant:2500000,dash:1300000,plan:200000,care:150000,pay:350000,app:2800000,wax:1400000,ai:1200000,move:200000,lang:250000}},
T={platform:['Web app',8],mobile:['Mobile app',8],wa:['WhatsApp automation',4],assistant:['AI assistant',4],website:['Website',2],dash:['Admin dashboard',3],plan:['Not sure yet',1]},
X={app:['Mobile app too',['platform'],4],wax:['WhatsApp automation too',['platform','mobile','website'],2],ai:['AI assistant too',['platform','mobile','website'],2],pay:['Online payments',['platform','mobile','website','wa'],0],lang:['Second language',['platform','mobile','website','wa','assistant'],0],move:['Move our old content',['platform','website'],0]};
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}
let s={t:'platform',x:[],b:'',c:zone=='Africa/Lagos'?'ng':'gb'};
const m=n=>P[s.c].c+n.toLocaleString('en-GB');
$('types').innerHTML=Object.entries(T).map(([k,v])=>`<label><input type="radio" name="t" id="t-${k}" value="${k}"><span>${v[0]}</span><b data-k="${k}"></b></label>`).join('');
$('extras').innerHTML=Object.entries(X).map(([k,v])=>`<label><input type="checkbox" id="x-${k}" value="${k}"><span>${v[0]}</span><b data-k="${k}" data-plus="+"></b></label>`).join('');
let text='',shown=null,ticking=0;
const ref=()=>visitSource()?`\n\nRef: ${visitSource()}`:'';
const Q=[['We post every day and nobody buys.','You pay with your time, and cannot tell which post brought anyone.','Each post leads to a page where people can pay, and your dashboard shows which one worked.','Website','website'],
['We answer the same twenty questions every day.','Your most experienced people are tied up repeating what is already written down.','WhatsApp answers from your own prices and hours, and passes the chat to your team when a person is needed.','WhatsApp automation','wa'],
['We copy the same data between three spreadsheets.','Hours go every week, and nobody is sure which version is right when a decision is due.','One record, one screen, and the report builds itself from it.','Admin dashboard','dash'],
['People email us for things they could do themselves.','Your team spends its day being a slow website: checking, booking, resending.','Members or customers sign in, book, pay and update their own details.','Web app','platform'],
['Our supplier went quiet and we can’t change our own system.','Every small change waits on someone who no longer answers. The risk grows each month.','We read the code, get you control of every account, and say honestly whether to keep it or rebuild.','Planning sprint','plan'],
['We have an idea and a board to convince.','A description gets opinions. Something they can click gets a decision.','In one week you have the screens, the risks and a fixed price to put in front of them.','Planning sprint','plan']];
$('pl').innerHTML=Q.map((x,j)=>`<button type="button" data-q="${j}">${x[0]}</button>`).join('');
const narrow=matchMedia('(max-width:900px)'),home=document.querySelector('.pb');
// On a phone the answer opens under the problem; on a wide screen it sits beside the list
function place(){narrow.matches?$('pl').querySelector(`[data-q="${s.q}"]`).after($('an')):home.append($('an'))}
function prob(i){s.q=i;const v=Q[i];$('pl').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i));$('an').innerHTML=`<div><b>What it is really costing</b><p>${v[1]}</p></div><div><b>What changes</b><p>${v[2]}</p></div><div><b>Where to start</b><p>${v[3]}, <span data-k="${v[4]}"></span></p></div><a class="btn r" target="_blank" rel="noopener" href="https://wa.me/2349168324043?text=${encodeURIComponent('Hello AirFns, this is our problem: '+v[0]+' We are ')+encodeURIComponent(ref())}">That is us. Message AirFns</a>`;place();draw()}
$('pl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const y=b.getBoundingClientRect().top;prob(+b.dataset.q);
if(narrow.matches)scrollBy({top:b.getBoundingClientRect().top-y,behavior:'instant'});
if(!calm)[...$('an').children].forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))};
narrow.addEventListener('change',place);
function draw(){const p=P[s.c],on=s.x.filter(k=>X[k][1].includes(s.t)),n=p[s.t]+on.reduce((a,k)=>a+p[k],0),one=s.t=='plan',wk=T[s.t][1]+on.reduce((a,k)=>a+X[k][2],0)+(one?' week':' weeks');
document.querySelectorAll('[data-k]').forEach(e=>e.textContent=(e.dataset.plus||'')+m(p[e.dataset.k]));document.querySelectorAll('[data-h]').forEach(e=>e.textContent=m(p[e.dataset.h]/2));
for(const k in P)$('c-'+k).checked=k==s.c;for(const k in T)$('t-'+k).checked=k==s.t;for(const k in X){$('x-'+k).disabled=!X[k][1].includes(s.t);$('x-'+k).checked=on.includes(k)}
total(n);$('wk').textContent=wk;$('depl').textContent=one?'Paid before it begins':'50% before work starts';$('dep').textContent=m(one?n:n/2);$('fin').hidden=one;$('end').textContent=m(n/2);$('live').textContent=`${m(n)}, ready in ${wk}`;
text=`Hello AirFns, I priced a project on your page.\n\nI need: ${one?'Planning sprint':T[s.t][0]}${on.length?'\nWith: '+on.map(k=>X[k][0]).join(', '):''}${s.b.trim()?'\nIt is for: '+s.b.trim():''}\nPrice shown: ${m(n)}, ready in ${wk}\n${one?`I understand the ${m(n)} is paid before it begins.`:`I understand 50% (${m(n/2)}) is paid before work starts and 50% before it goes live.`}${ref()}`;
$('wa').href='https://wa.me/2349168324043?text='+encodeURIComponent(text)}
$('quote').addEventListener('input',e=>{const t=e.target;if(t.name=='c')s.c=t.value;else if(t.type=='radio')s.t=t.value;else if(t.type=='checkbox')s.x=t.checked?[...s.x,t.value]:s.x.filter(k=>k!=t.value);else s.b=t.value;draw();if(!priced){priced=true;track('price_started',{need:s.t,country:s.c})}});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);track('quote_copied',{need:s.t,country:s.c});$('said').textContent='Copied. Paste it into an email to hello@airfnssoftwares.com'}catch{$('said').textContent='Copying is blocked here. Email hello@airfnssoftwares.com'}};
for(const a of document.querySelectorAll('[data-ask]'))a.href='https://wa.me/2349168324043?text='+encodeURIComponent(`Hello AirFns, I would like to ask about: ${a.dataset.ask}.`+ref());
for(const id of ['topwa','trustwa'])$(id).href='https://wa.me/2349168324043?text='+encodeURIComponent('Hello AirFns, I would like to talk about a project.'+ref());
$('topwa').target='_blank';$('topwa').rel='noopener';

// Links can open the page on one service and currency: /pricing/?need=website&c=ng
const link=new URLSearchParams(location.search);
if(Object.hasOwn(T,link.get('need')??''))s.t=link.get('need');
if(Object.hasOwn(P,link.get('c')??''))s.c=link.get('c');
prob(0);

// The total counts to its new value; halves and weeks change at once
function total(n){const out=$('sum'),from=shown,sign=P[s.c].c;out.style.setProperty('--n',m(n).length);cancelAnimationFrame(ticking);
if(calm||!from||from.c!=sign||from.n==n||document.hidden){out.textContent=m(n);shown={n,c:sign};return}
const t0=performance.now(),step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/420)),v=Math.round((from.n+(n-from.n)*(1-(1-k)**4))/10)*10;shown={n:k<1?v:n,c:sign};out.textContent=m(shown.n);if(k<1)ticking=requestAnimationFrame(step)};ticking=requestAnimationFrame(step)}

// Every WhatsApp button, counted with where on the page it was pressed
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="wa.me/"]');if(a)track('whatsapp_click',{from:a.id||a.closest('section')?.id||'page',need:s.t,country:s.c})});

// Client quotes: only real, filled-in words are shown
const said=quotes.filter(q=>q.words.trim());
for(const q of said){const f=document.createElement('figure'),b=document.createElement('blockquote'),c=document.createElement('figcaption'),n=document.createElement('b'),a=document.createElement('a');
b.textContent=`“${q.words.trim()}”`;n.textContent=q.name;a.textContent=q.project;a.href=q.url;a.target='_blank';a.rel='noopener';f.dataset.r='';c.append(n,a);f.append(b,c);$('say').append(f)}
$('say').hidden=!said.length;

// Free website check: goes through the same contact API as the main site
$('checkform').addEventListener('submit',async e=>{e.preventDefault();
const form=e.target,f=Object.fromEntries(new FormData(form)),btn=form.querySelector('button'),site=f.site.trim(),out=$('checksaid');
btn.disabled=true;out.textContent='Sending...';
try{const r=await fetch(`${API}/api/contact`,{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(75000),
body:JSON.stringify({name:f.name.trim(),email:f.email.trim(),subject:`Free website check: ${site}`,message:`Please check this website: ${site}\nCame from: ${visitSource()||'not known'}`,website:f.website,_t:opened})});
const d=await r.json().catch(()=>null);
if(!r.ok||!d?.success)throw new Error(Object.values(d?.details??{}).flat()[0]||d?.error||'');
track('check_requested');form.reset();out.textContent='Sent. We will open your site and email you the list.'}
catch(x){out.textContent=(x.name=='Error'&&x.message)||'That did not send. Please email hello@airfnssoftwares.com or use WhatsApp.'}
btn.disabled=false});

// "Price this" opens the builder on that service
document.querySelectorAll('[data-need]').forEach(a=>a.addEventListener('click',()=>{s.t=a.dataset.need;s.x=[];draw();track('part_priced',{need:s.t})}));

// Services: on wide screens the picture sits beside the list and follows the open or hovered row
const rows=[...document.querySelectorAll('#parts details')],stage=$('stage');
for(const d of rows){const f=document.createElement('div'),img=new Image();f.className='f-'+d.dataset.img;img.alt='';img.loading='lazy';img.src=d.querySelector('img').src;f.append(img);stage.append(f)}
function show(i){const next=stage.children[i],now=stage.querySelector('.now');if(next==now)return;stage.querySelector('.was')?.classList.remove('was');now?.classList.replace('now','was');next.classList.remove('was');next.getBoundingClientRect();next.classList.add('now')}
show(0);document.documentElement.classList.add('live');
rows.forEach((d,i)=>{d.addEventListener('toggle',()=>{if(d.open){show(i);rows.forEach(o=>{if(o!=d)o.open=false})}});
d.addEventListener('pointerenter',e=>{if(e.pointerType=='mouse')show(i)})});
document.querySelector('#parts .list').addEventListener('pointerleave',()=>{const i=rows.findIndex(d=>d.open);if(i>=0)show(i)});

// The film: loads only when it is near the screen, pauses when it is not, and can always be stopped
const reel=$('reel'),reelbtn=$('reelbtn');let stopped=calm||navigator.connection?.saveData===true;
const play=()=>{if(!reel.src){reel.src=matchMedia('(max-width:720px)').matches?tall:wide;reel.currentTime=3}reel.play().catch(x=>{if(x.name=='NotAllowedError'){stopped=true;label()}})};
const label=()=>{reelbtn.ariaLabel=stopped?'Play film':'Pause film';reelbtn.classList.toggle('off',stopped)};
reel.addEventListener('playing',()=>reel.classList.add('on'));reelbtn.hidden=false;label();
reelbtn.onclick=()=>{stopped=!stopped;if(stopped)reel.pause();else{play();track('film_played')}label()};
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!stopped)play();else reel.pause()},{rootMargin:'100px'}).observe($('film'));

// Work: each live site scrolls inside its frame while its panel is pinned
if(!calm){const pins=[...document.querySelectorAll('.pin')].map(p=>({p,img:p.querySelector('img'),w:p.querySelector('.win')}));let due=false;
const move=()=>{due=false;const h=innerHeight;for(const {p,img,w} of pins){const b=p.getBoundingClientRect();if(b.top>h||b.bottom<0)continue;
const k=Math.min(1,Math.max(0,(h*.25-b.top)/(h*.9)));img.style.transform=`translate3d(0,${-k*Math.max(0,Math.min(img.offsetHeight-w.offsetHeight,w.offsetHeight*2.2))}px,0)`}};
addEventListener('scroll',()=>{if(!due){due=true;requestAnimationFrame(move)}},{passive:true});addEventListener('resize',move);move()}

// Reveal each part once, in the manner that suits it
const reveal=(kind,q)=>document.querySelectorAll(q).forEach(x=>x.dataset.r=kind);
reveal('title','section h2');reveal('side','#pl button,#skip dt');reveal('bar','.st .bar,.rest dl>div,.face .btn');
reveal('up','.hd p,.an,.list details,.note,.intro p,.opts fieldset,.total,.act,.tr .lead,.proof>div,.tr>.btn,#say figure,.st .tx,.rules p,#skip dd,#check .lead,#check li,#checkform>*:not(.hp),.qs details,#close .under>*,footer .big');
reveal('photo','.us');
document.querySelectorAll('[data-r]').forEach(x=>x.style.setProperty('--i',Math.min([...x.parentElement.children].filter(y=>'r' in y.dataset).indexOf(x),5)));
const seen=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}},{rootMargin:'0px 0px -7% 0px'});
document.querySelectorAll('[data-r]').forEach(x=>seen.observe(x));
window.pageReady=true;
